package com.identixia.facesdk.cordova

import com.identixia.facesdk.FaceEngineHost
import org.apache.cordova.CallbackContext
import org.apache.cordova.CordovaPlugin
import org.json.JSONArray
import org.json.JSONObject

class IdentixiaFaceSdkCordova : CordovaPlugin() {
    private lateinit var host: FaceEngineHost

    override fun pluginInitialize() {
        host = FaceEngineHost(cordova.activity.applicationContext)
    }

    override fun execute(action: String, rawArgs: JSONArray, callback: CallbackContext): Boolean {
        if (action != "call") {
            callback.error("Unknown action: $action")
            return false
        }
        cordova.threadPool.execute {
            try {
                val envelope = rawArgs.getJSONObject(0)
                val method = envelope.getString("method")
                val paramsJson = envelope.optJSONObject("params") ?: JSONObject()
                val args = jsonToMap(paramsJson)
                val result = host.handle(method, args)
                callback.success(wrapResult(result))
            } catch (t: Throwable) {
                callback.error(t.message ?: "Engine error")
            }
        }
        return true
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
}