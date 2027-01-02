package at.stefl.funkelei

import android.content.Context
import android.speech.tts.TextToSpeech
import android.speech.tts.UtteranceProgressListener
import java.util.Locale
import org.json.JSONArray
import org.json.JSONObject

/**
 * Reads aloud with the speech of the system. [tell] gets "start", "end" or "error" and the number
 * of the text.
 */
class Speech(context: Context, private val tell: (event: String, id: String) -> Unit) {
    private enum class State {
        STARTING,
        READY,
        BROKEN,
    }

    @Volatile private var state = State.STARTING

    /** A text that came before the speech was ready. */
    private var waiting: (() -> Unit)? = null

    private val tts: TextToSpeech = TextToSpeech(context.applicationContext, ::onInit)

    private fun onInit(status: Int) {
        state = if (status == TextToSpeech.SUCCESS) State.READY else State.BROKEN
        waiting?.invoke()
        waiting = null
    }

    private val listener =
        object : UtteranceProgressListener() {
            override fun onStart(id: String) = tell("start", id)

            override fun onDone(id: String) = tell("end", id)

            @Deprecated("Deprecated in Java") override fun onError(id: String) = tell("error", id)

            override fun onError(id: String, code: Int) = tell("error", id)
        }

    /**
     * The voices on the device, in the shape of the SpeechSynthesisVoice of a browser. Not the ones
     * that send the text to a server: nothing leaves the device (web/privacy-en.html).
     */
    fun voices(): String {
        val list = JSONArray()
        if (state != State.READY) return list.toString()
        // The system throws if its speech has just stopped.
        val (voices, standard) =
            runCatching { tts.voices.orEmpty() to tts.defaultVoice?.name }
                .getOrDefault(emptySet<android.speech.tts.Voice>() to null)
        for (voice in voices) {
            if (TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED in voice.features.orEmpty()) continue
            if (voice.isNetworkConnectionRequired) continue
            list.put(
                JSONObject()
                    .put("name", voice.name)
                    .put("voiceURI", voice.name)
                    .put("lang", voice.locale.toLanguageTag())
                    .put("localService", true)
                    .put("default", voice.name == standard)
            )
        }
        return list.toString()
    }

    fun speak(id: String, text: String, language: String, voice: String, rate: Float) {
        when (state) {
            State.STARTING -> waiting = { speak(id, text, language, voice, rate) }
            State.BROKEN -> tell("error", id)
            State.READY -> {
                // As in voices(): the speech can have just stopped.
                val accepted = runCatching {
                    tts.setOnUtteranceProgressListener(listener)
                    val known = tts.setLanguage(Locale.forLanguageTag(language))
                    tts.voices?.find { it.name == voice }?.let { tts.voice = it }
                    tts.setSpeechRate(rate)
                    known >= TextToSpeech.LANG_AVAILABLE &&
                        tts.voice?.isNetworkConnectionRequired != true &&
                        tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, id) == TextToSpeech.SUCCESS
                }
                    .getOrDefault(false)
                if (!accepted) tell("error", id)
            }
        }
    }

    fun stop() {
        waiting = null
        if (state == State.READY) tts.stop()
    }

    fun close() = tts.shutdown()
}
