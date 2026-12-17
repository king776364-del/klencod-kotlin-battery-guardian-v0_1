package com.batteryguardian.app

import android.os.Bundle
import android.widget.Button
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.TextView
import androidx.appcompat.app.AppCompatActivity
import rikka.shizuku.Shizuku

class MainActivity : AppCompatActivity() {
    private val batteryReader by lazy { BatteryReader(this) }
    private val shizuku by lazy { ShizukuBridge() }
    private lateinit var statusView: TextView
    private lateinit var shizukuView: TextView

    private val permissionListener = Shizuku.OnRequestPermissionResultListener { requestCode, _ ->
        if (requestCode == ShizukuBridge.REQUEST_CODE) refreshShizuku()
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        title = "حارس البطارية"
        Shizuku.addRequestPermissionResultListener(permissionListener)
        Shizuku.addBinderReceivedListener { refreshShizuku() }
        Shizuku.addBinderDeadListener { refreshShizuku() }
        setContentView(buildView())
        refreshBattery()
        refreshShizuku()
    }

    override fun onDestroy() {
        Shizuku.removeRequestPermissionResultListener(permissionListener)
        super.onDestroy()
    }

    private fun buildView(): ScrollView {
        val content = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(32, 32, 32, 32)
            textDirection = TextView.TEXT_DIRECTION_RTL
        }
        val title = TextView(this).apply { text = "حارس البطارية\nقراءة حقيقية من Android"; textSize = 24f }
        statusView = TextView(this).apply { textSize = 18f; setPadding(0, 32, 0, 24) }
        val refresh = Button(this).apply { text = "تحديث حالة البطارية"; setOnClickListener { refreshBattery() } }
        shizukuView = TextView(this).apply { textSize = 16f; setPadding(0, 30, 0, 14) }
        val request = Button(this).apply { text = "طلب إذن Shizuku"; setOnClickListener { shizuku.requestPermission(); refreshShizuku() } }
        val note = TextView(this).apply {
            text = "ملاحظة: قراءة البطارية تعمل بدون Root. Shizuku لا يضيف شحنًا سريعًا ولا يضمن إيقاف الشحن عند 80%؛ هذه الميزات تعتمد على دعم الجهاز."
            textSize = 13f; setPadding(0, 30, 0, 0)
        }
        content.addView(title); content.addView(statusView); content.addView(refresh); content.addView(shizukuView); content.addView(request); content.addView(note)
        return ScrollView(this).apply { addView(content) }
    }

    private fun refreshBattery() {
        val b = runCatching { batteryReader.read() }.getOrNull() ?: run {
            statusView.text = "تعذر قراءة حالة البطارية"; return
        }
        val current = b.currentMa?.let { "$it mA" } ?: "غير متاح"
        val counter = b.chargeCounterMah?.let { "$it mAh" } ?: "غير متاح"
        statusView.text = "البطارية: ${b.percent}%\n" +
            "الشحن: ${if (b.isCharging) "قيد الشحن (${b.chargingSource})" else "غير متصل"}\n" +
            "الصحة: ${b.health}\n" +
            "الحرارة: ${b.temperatureC?.let { "%.1f°C".format(it) } ?: "غير متاح"}\n" +
            "الجهد: ${b.voltageV?.let { "%.2f V".format(it) } ?: "غير متاح"}\n" +
            "التيار: $current\n" +
            "عداد الشحن: $counter\n" +
            "التقنية: ${b.technology ?: "غير متاحة"}"
    }

    private fun refreshShizuku() { if (::shizukuView.isInitialized) shizukuView.text = "Shizuku: ${shizuku.privilegeSource()}" }
}
