package com.motivanest

import android.content.ClipData
import android.content.ClipboardManager
import android.content.Context
import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod

class MotivaNestNativeModule(
  reactContext: ReactApplicationContext,
) : ReactContextBaseJavaModule(reactContext) {
  private val preferences by lazy {
    reactApplicationContext.getSharedPreferences("motivanest_preferences", Context.MODE_PRIVATE)
  }

  override fun getName() = "MotivaNestNative"

  @ReactMethod
  fun copyText(text: String, promise: Promise) {
    try {
      val clipboard =
        reactApplicationContext.getSystemService(Context.CLIPBOARD_SERVICE) as ClipboardManager
      clipboard.setPrimaryClip(ClipData.newPlainText("MotivaNest quote", text))
      promise.resolve(true)
    } catch (error: Exception) {
      promise.reject("CLIPBOARD_COPY_FAILED", "Couldn't copy this quote.", error)
    }
  }

  @ReactMethod
  fun loadAppearance(promise: Promise) {
    try {
      val savedTheme = preferences.getString("theme", "light")
      val savedFontSize = preferences.getString("fontSize", "default")
      val legacyFontSizes = mapOf("small" to "90", "default" to "100", "large" to "120")
      val fontSize = legacyFontSizes[savedFontSize] ?: savedFontSize
      val parsedFontSize = fontSize?.toIntOrNull()
      val validFontSize =
        if (parsedFontSize != null && parsedFontSize in 80..160 && parsedFontSize % 5 == 0) {
          parsedFontSize.toString()
        } else {
          "100"
        }
      val result = Arguments.createMap().apply {
        putString("theme", if (savedTheme == "dark") "dark" else "light")
        putString("fontSize", validFontSize)
        putBoolean("compactCards", preferences.getBoolean("compactCards", false))
        putBoolean("showDailyTip", preferences.getBoolean("showDailyTip", true))
      }
      promise.resolve(result)
    } catch (error: Exception) {
      promise.reject("APPEARANCE_LOAD_FAILED", "Couldn't load appearance settings.", error)
    }
  }

  @ReactMethod
  fun saveAppearance(
    theme: String,
    fontSize: String,
    compactCards: Boolean,
    showDailyTip: Boolean,
    promise: Promise,
  ) {
    val parsedFontSize = fontSize.toIntOrNull()
    if (
      theme !in setOf("light", "dark") ||
      parsedFontSize == null ||
      parsedFontSize !in 80..160 ||
      parsedFontSize % 5 != 0
    ) {
      promise.reject("INVALID_APPEARANCE", "The selected appearance setting is invalid.")
      return
    }

    try {
      val saved = preferences.edit()
        .putString("theme", theme)
        .putString("fontSize", parsedFontSize.toString())
        .putBoolean("compactCards", compactCards)
        .putBoolean("showDailyTip", showDailyTip)
        .commit()
      if (saved) {
        promise.resolve(true)
      } else {
        promise.reject("APPEARANCE_SAVE_FAILED", "Couldn't save appearance settings.")
      }
    } catch (error: Exception) {
      promise.reject("APPEARANCE_SAVE_FAILED", "Couldn't save appearance settings.", error)
    }
  }
}
