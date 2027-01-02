package at.stefl.funkelei

import android.util.AtomicFile
import android.webkit.JavascriptInterface
import java.io.File
import java.io.FileNotFoundException
import java.io.IOException

/**
 * What the game can call, as `FunkeleiAndroid` in web/js/native.js. The calls do not come on the
 * main thread.
 */
class Bridge(private val activity: MainActivity, private val speech: Speech) {
    private val progress = AtomicFile(File(activity.filesDir, "progress.json"))

    /** The copy of the progress, or an empty text. */
    @JavascriptInterface
    fun saved(): String =
        try {
            progress.readFully().decodeToString()
        } catch (_: FileNotFoundException) {
            ""
        }

    @JavascriptInterface
    fun store(json: String) {
        // Without space the copy stays as it was; the page then keeps its own, which is newer.
        try {
            val out = progress.startWrite()
            try {
                out.write(json.toByteArray())
                progress.finishWrite(out)
            } catch (e: IOException) {
                progress.failWrite(out)
            }
        } catch (_: IOException) {}
    }

    @JavascriptInterface
    fun saveFile(name: String, text: String) = activity.runOnUiThread {
        activity.saveFile(name, text)
    }

    @JavascriptInterface fun openWorksheets() = activity.runOnUiThread { activity.openWorksheets() }

    @JavascriptInterface
    fun topColor(css: String) = activity.runOnUiThread { activity.showTopColor(css) }

    @JavascriptInterface fun theme(name: String) = activity.runOnUiThread { activity.theme = name }

    @JavascriptInterface fun askForInsets() = activity.runOnUiThread { activity.tellInsets() }

    @JavascriptInterface fun voices(): String = speech.voices()

    @JavascriptInterface
    fun speak(id: String, text: String, language: String, voice: String, rate: Float) =
        activity.runOnUiThread {
            speech.speak(id, text, language, voice, rate)
        }

    @JavascriptInterface fun stopSpeaking() = activity.runOnUiThread { speech.stop() }
}
