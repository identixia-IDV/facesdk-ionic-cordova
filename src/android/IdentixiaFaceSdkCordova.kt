package com.identixia.facesdk.cordova

import android.content.Intent
import android.util.Base64
import com.identixia.facesdk.FaceEngineHost
import com.identixia.facesdk.ui.flows.FaceFlowActivity
import org.apache.cordova.CallbackContext
import org.apache.cordova.CordovaPlugin
import org.json.JSONArray
import org.json.JSONObject
import java.io.File

class IdentixiaFaceSdkCordova : CordovaPlugin() {
    private lateinit var host: FaceEngineHost
    private var pendingFlowCallback: CallbackContext? = null

    override fun pluginInitialize() {
        host = FaceEngineHost(cordova.activity.applicationContext)
    }

    override fun execute(action: String, rawArgs: JSONArray, callback: CallbackContext): Boolean {
        if (action != "call") {
            callback.error("Unknown action: $action")
            return false
        }

        val envelope = rawArgs.optJSONObject(0) ?: JSONObject()
        val method = envelope.optString("method", "")
        val paramsJson = envelope.optJSONObject("params") ?: JSONObject()

        // A ready-made UI flow is an activity: it starts on the UI thread and its outcome
        // arrives in onActivityResult, so it never goes through the thread pool.
        if (method in FLOW_METHODS) {
            startFlow(method, paramsJson, callback)
            return true
        }

        cordova.threadPool.execute {
            try {
                val result = host.handle(method, jsonToMap(paramsJson))
                callback.success(wrapResult(result))
            } catch (t: Throwable) {
                callback.error(t.message ?: "Engine error")
            }
        }
        return true
    }

    // ---- ready-made native UI flows ---------------------------------------

    /**
     * Launch one of the SDK's ready-made flows. The Compose UI lives in facesdk-ui, so an
     * Ionic app shows exactly the screen the native sample shows.
     */
    private fun startFlow(method: String, params: JSONObject, callback: CallbackContext) {
        if (pendingFlowCallback != null) {
            callback.error("Another flow is already running")
            return
        }

        val flow = when (method) {
            "startLivenessFlow" -> FaceFlowActivity.FLOW_LIVENESS
            "startActiveLivenessFlow" -> FaceFlowActivity.FLOW_ACTIVE_LIVENESS
            "startVerificationFlow" -> FaceFlowActivity.FLOW_VERIFICATION
            else -> FaceFlowActivity.FLOW_CAPTURE
        }

        pendingFlowCallback = callback
        try {
            val intent = FaceFlowActivity.intent(cordova.activity, flow, params.toString())
            cordova.setActivityResultCallback(this)
            cordova.activity.startActivityForResult(intent, FLOW_REQUEST)
        } catch (t: Throwable) {
            pendingFlowCallback = null
            callback.error(t.message ?: "Could not start the flow")
        }
    }

    override fun onActivityResult(requestCode: Int, resultCode: Int, intent: Intent?) {
        if (requestCode != FLOW_REQUEST) {
            super.onActivityResult(requestCode, resultCode, intent)
            return
        }
        val pending = pendingFlowCallback ?: return
        pendingFlowCallback = null

        val raw = intent?.getStringExtra(FaceFlowActivity.EXTRA_OUTCOME)
        val payload = if (raw.isNullOrBlank()) {
            JSONObject().put("status", "cancelled").toString()
        } else {
            runCatching { inlineCapturedImage(raw) }.getOrDefault(raw)
        }
        pending.success(JSONObject().put("value", payload))
    }

    /**
     * The capture flow hands back a file path so a full-resolution frame never crosses a
     * Binder transaction. The web layer wants bytes, so swap it for base64 and drop the file.
     */
    private fun inlineCapturedImage(outcomeJson: String): String {
        val obj = JSONObject(outcomeJson)
        val value = obj.optJSONObject("value") ?: return outcomeJson
        val path = value.optString("imagePath", "")
        if (path.isBlank()) return outcomeJson
        val file = File(path)
        if (!file.exists()) return outcomeJson
        value.put("imageBase64", Base64.encodeToString(file.readBytes(), Base64.NO_WRAP))
        value.remove("imagePath")
        file.delete()
        return obj.put("value", value).toString()
    }

    private fun jsonToMap(json: JSONObject): Map<String, Any?> {
        val out = mutableMapOf<String, Any?>()
        json.keys().forEach { key ->
            val v = json.opt(key)
            out[key] = if (v == JSONObject.NULL) null else v
        }
        return out
    }

    private fun wrapResult(result: Any?): JSONObject = when (result) {
        null -> JSONObject()
        is Map<*, *> -> JSONObject(result)
        is List<*> -> JSONObject().put("value", JSONArray(result))
        is Number, is Boolean -> JSONObject().put("value", result)
        is String -> JSONObject().put("value", result)
        else -> JSONObject().put("value", result.toString())
    }

    private companion object {
        const val FLOW_REQUEST = 0x1DEA

        val FLOW_METHODS = setOf(
            "startCaptureFlow",
            "startLivenessFlow",
            "startActiveLivenessFlow",
            "startVerificationFlow",
        )
    }
}
