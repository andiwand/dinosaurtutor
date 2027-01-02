package at.stefl.funkelei

import android.annotation.SuppressLint
import android.content.ActivityNotFoundException
import android.content.ComponentName
import android.content.Intent
import android.content.pm.PackageManager
import android.content.res.Configuration
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.view.ViewGroup.LayoutParams
import android.view.WindowManager
import android.webkit.RenderProcessGoneDetail
import android.webkit.ValueCallback
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.FrameLayout
import android.widget.Toast
import androidx.activity.ComponentActivity
import androidx.activity.OnBackPressedCallback
import androidx.activity.SystemBarStyle
import androidx.activity.enableEdgeToEdge
import androidx.activity.result.contract.ActivityResultContracts.CreateDocument
import androidx.activity.result.contract.ActivityResultContracts.GetContent
import androidx.core.content.FileProvider
import androidx.core.graphics.ColorUtils
import androidx.core.graphics.Insets
import androidx.core.graphics.toColorInt
import androidx.core.view.ViewCompat
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat
import androidx.webkit.WebViewAssetLoader
import java.io.File
import java.io.IOException

/** Shows the game of web/ in a web view. What only the system can do is in [Bridge]. */
class MainActivity : ComponentActivity() {
    private lateinit var root: FrameLayout
    private lateinit var web: WebView
    private lateinit var speech: Speech
    private var covered = Insets.NONE
    private var topColor = "#000000"

    /** What the current kid plays with, once the game has told. */
    var theme: String? = null

    /**
     * What [askWhereToSave] copies once the user has chosen a place. A file, because the system may
     * end the app meanwhile.
     */
    private val textToSave by lazy { File(cacheDir, "backup.json") }
    private val askWhereToSave =
        registerForActivityResult(CreateDocument("application/json")) { uri ->
            if (uri != null)
                try {
                    contentResolver.openOutputStream(uri, "wt")!!.use { to ->
                        textToSave.inputStream().use { it.copyTo(to) }
                    }
                } catch (_: Exception) { // the place can be any app, with any error
                    tell(R.string.not_saved)
                }
            textToSave.delete()
        }

    private var chosenFile: ValueCallback<Array<Uri>>? = null
    private val askForFile =
        registerForActivityResult(GetContent()) { uri ->
            chosenFile?.onReceiveValue(uri?.let { arrayOf(it) })
            chosenFile = null
        }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        val darkBars = SystemBarStyle.dark(android.graphics.Color.TRANSPARENT)
        enableEdgeToEdge(darkBars, darkBars)
        super.onCreate(savedInstanceState)

        web = WebView(this)
        root = FrameLayout(this)
        root.addView(web, LayoutParams.MATCH_PARENT, LayoutParams.MATCH_PARENT)
        setContentView(root)
        // The page reaches the edges of the screen, also beside a notch, and keeps its
        // buttons clear of what covers it. Only the keyboard makes it smaller.
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R)
            window.attributes.layoutInDisplayCutoutMode =
                WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_ALWAYS
        else
            window.attributes.layoutInDisplayCutoutMode =
                WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES
        ViewCompat.setOnApplyWindowInsetsListener(root) { view, insets ->
            view.setPadding(0, 0, 0, insets.getInsets(WindowInsetsCompat.Type.ime()).bottom)
            val keyboard = insets.isVisible(WindowInsetsCompat.Type.ime())
            covered =
                insets
                    .getInsets(
                        WindowInsetsCompat.Type.systemBars() or
                            WindowInsetsCompat.Type.displayCutout()
                    )
                    .let { if (keyboard) Insets.of(it.left, it.top, it.right, 0) else it }
            tellInsets()
            WindowInsetsCompat.CONSUMED
        }

        showClock(resources.configuration)

        speech =
            Speech(this) { event, id ->
                web.post { web.evaluateJavascript("funkeleiSpeech('$event', '$id')", null) }
            }
        WebView.setWebContentsDebuggingEnabled(BuildConfig.DEBUG)
        web.settings.apply {
            javaScriptEnabled = true
            domStorageEnabled = true
            allowFileAccess = false // the bundled files stay readable
            allowContentAccess = true // for the backup that a parent picks
        }
        web.addJavascriptInterface(Bridge(this, speech), "FunkeleiAndroid")
        web.webViewClient = Client()
        web.webChromeClient = Chrome()
        onBackPressedDispatcher.addCallback(this, goBack)
        web.loadUrl(START_PAGE)
    }

    override fun onConfigurationChanged(newConfig: Configuration) {
        super.onConfigurationChanged(newConfig)
        showClock(newConfig)
        // turning the phone resets the colour of the clock
        root.post { showTopColor(topColor) }
    }

    /** A phone on its side has no clock, as on an iPhone: there is little room, half of it dark. */
    private fun showClock(configuration: Configuration) {
        val bars = WindowInsetsCompat.Type.statusBars()
        val lyingPhone =
            configuration.orientation == Configuration.ORIENTATION_LANDSCAPE &&
                configuration.smallestScreenWidthDp < 600
        WindowCompat.getInsetsController(window, root).apply {
            systemBarsBehavior = WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
            if (lyingPhone) hide(bars) else show(bars)
        }
    }

    private val goBack =
        object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                web.evaluateJavascript("funkeleiBack()") { if (it != "true") moveTaskToBack(true) }
            }
        }

    override fun onPause() {
        super.onPause()
        web.onPause()
    }

    override fun onResume() {
        super.onResume()
        web.onResume()
    }

    override fun onStop() {
        super.onStop()
        showTheme()
    }

    /**
     * The launcher shows the icon and the name of the theme. Only when the game is out of sight,
     * because some launchers start anew with it.
     */
    private fun showTheme() {
        val unicorn = (theme ?: return) == "uni"
        fun set(alias: String, state: Int) =
            packageManager.setComponentEnabledSetting(
                ComponentName(this, "at.stefl.funkelei.$alias"),
                state,
                PackageManager.DONT_KILL_APP,
            )
        // First the new one, so that there is always one.
        if (unicorn) {
            set("Unicorn", PackageManager.COMPONENT_ENABLED_STATE_ENABLED)
            set("Dino", PackageManager.COMPONENT_ENABLED_STATE_DISABLED)
        } else {
            set("Dino", PackageManager.COMPONENT_ENABLED_STATE_DEFAULT)
            set("Unicorn", PackageManager.COMPONENT_ENABLED_STATE_DEFAULT)
        }
    }

    override fun onDestroy() {
        speech.close()
        root.removeView(web)
        web.destroy()
        super.onDestroy()
    }

    fun saveFile(name: String, text: String) {
        try {
            textToSave.writeText(text)
            askWhereToSave.launch(name)
        } catch (_: IOException) {
            tell(R.string.not_saved)
        } catch (_: ActivityNotFoundException) {
            tell(R.string.no_file_app)
        }
    }

    fun openWorksheets() {
        val file = File(cacheDir, "worksheets/$WORKSHEETS")
        try {
            file.parentFile?.mkdirs()
            assets.open(WORKSHEETS).use { from -> file.outputStream().use { from.copyTo(it) } }
            val uri = FileProvider.getUriForFile(this, "$packageName.files", file)
            startActivity(
                Intent(Intent.ACTION_VIEW)
                    .setDataAndType(uri, "application/pdf")
                    .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
            )
        } catch (_: ActivityNotFoundException) {
            tell(R.string.no_pdf_viewer)
        } catch (_: IOException) {
            tell(R.string.not_saved)
        }
    }

    private fun tell(text: Int) = Toast.makeText(this, text, Toast.LENGTH_LONG).show()

    /** What the notch and the bars cover, for the safe-area variables of web/style.css. */
    fun tellInsets() {
        val density = resources.displayMetrics.density
        val sizes =
            listOf(covered.top, covered.right, covered.bottom, covered.left).joinToString {
                (it / density).toString()
            }
        web.evaluateJavascript("window.funkeleiInsets?.($sizes)", null)
    }

    /** The clock is dark on a bright sky. The panel at the bottom is always dark. */
    fun showTopColor(css: String) {
        topColor = css
        WindowCompat.getInsetsController(window, root).apply {
            isAppearanceLightStatusBars = ColorUtils.calculateLuminance(css.toColorInt()) > 0.2
            isAppearanceLightNavigationBars = false
        }
    }

    private inner class Client : WebViewClient() {
        private val loader =
            WebViewAssetLoader.Builder()
                .addPathHandler("/", WebViewAssetLoader.AssetsPathHandler(this@MainActivity))
                .build()

        override fun shouldInterceptRequest(
            view: WebView,
            request: WebResourceRequest,
        ): WebResourceResponse? =
            if (BuildConfig.USE_LOADER) loader.shouldInterceptRequest(request.url) else null

        /** Only what is in the app opens: the game and its privacy page. */
        override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest) =
            !request.url.toString().startsWith(START_PAGE.substringBeforeLast('/') + "/")

        /**
         * Android may end the page's process to free memory: start again with the saved progress.
         */
        override fun onRenderProcessGone(view: WebView, detail: RenderProcessGoneDetail): Boolean {
            recreate()
            return true
        }
    }

    private inner class Chrome : WebChromeClient() {
        override fun onShowFileChooser(
            view: WebView,
            callback: ValueCallback<Array<Uri>>,
            params: FileChooserParams,
        ): Boolean {
            chosenFile?.onReceiveValue(null)
            chosenFile = callback
            // Not only JSON: some apps do not know the type of a backup. The game checks the file.
            try {
                askForFile.launch("*/*")
            } catch (_: ActivityNotFoundException) {
                tell(R.string.no_file_app)
                callback.onReceiveValue(null)
                chosenFile = null
            }
            return true
        }
    }

    private companion object {
        const val FILE_PAGE = "file:///android_asset/index.html"
        const val LOADER_PAGE = "https://${WebViewAssetLoader.DEFAULT_DOMAIN}/index.html"
        val START_PAGE = if (BuildConfig.USE_LOADER) LOADER_PAGE else FILE_PAGE
        const val WORKSHEETS = "arbeitsblaetter.pdf"
    }
}
