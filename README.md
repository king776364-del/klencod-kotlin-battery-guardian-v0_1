# حارس البطارية

واجهة أولية عربية RTL لتطبيق إدارة البطارية، مع طبقة Android أصلية بـ Kotlin مضافة داخل مجلد `android/`.

## ما تم تنفيذه

- واجهة Vite محلية للعرض والتجربة.
- قارئ Android حقيقي عبر `BatteryManager` و`ACTION_BATTERY_CHANGED`.
- قراءة النسبة، حالة الشحن، مصدر الشحن، الحرارة، الجهد، التيار، عداد الشحن، الصحة، وتقنية البطارية.
- تكامل Shizuku API فعلي: فحص اتصال Binder، فحص الإذن، طلب الإذن، وتمييز تشغيل Shizuku بصلاحية ADB أو Root عبر UID.
- مزود `ShizukuProvider` في `AndroidManifest.xml`.
- لا يتم تنفيذ أوامر تعديل للنظام تلقائيًا؛ الكود الحالي يقرأ الحالة ويجهز طبقة الصلاحيات بأمان.

## تشغيل واجهة العرض

```bash
pnpm install
pnpm dev
```

## بناء تطبيق Android

افتح المجلد `android/` في Android Studio بعد تثبيت Android SDK وGradle/Android Gradle Plugin المتوافقين. هذه البيئة لا تحتوي على Android SDK، لذلك لم يتم ادعاء إنشاء APK هنا.

الاعتماديات الأساسية في `android/app/build.gradle.kts`:

```kotlin
implementation("dev.rikka.shizuku:api:13.1.5")
implementation("dev.rikka.shizuku:provider:13.1.5")
```

بعد تثبيت Shizuku على الهاتف، شغّله عبر Wireless Debugging أو Root، ثم افتح التطبيق واضغط «طلب إذن Shizuku». سيعرض التطبيق مصدر الصلاحية: ADB أو Root.

## الملفات المهمة

- `android/app/src/main/java/com/batteryguardian/app/BatteryReader.kt`: قراءة حالة البطارية الحقيقية.
- `android/app/src/main/java/com/batteryguardian/app/ShizukuBridge.kt`: فحص Shizuku وطلب الإذن.
- `android/app/src/main/java/com/batteryguardian/app/MainActivity.kt`: شاشة Android تجريبية تربط المكونات.
- `android/app/src/main/AndroidManifest.xml`: تعريف ShizukuProvider والصلاحيات.

## حدود مهمة

- قراءة البطارية لا تحتاج Root أو Shizuku.
- Shizuku لا يضيف شحنًا سريعًا غير مدعوم من العتاد.
- حد الشحن عند 80% ليس API موحدًا في Android؛ يعتمد على الشركة والنواة ومسار sysfs أو واجهة OEM، لذلك لم أضف أمرًا عشوائيًا قد يسبب ضررًا.
- إحصائيات استهلاك التطبيقات التفصيلية تحتاج طبقة إضافية عبر `UsageStatsManager` وواجهات مسموحة حسب إصدار Android.
- يجب اختبار أوامر أي تعديل للنظام على طراز الهاتف المستهدف أولًا، مع وضع قراءة فقط كافتراضي.

المراجع: [Shizuku API](https://github.com/RikkaApps/Shizuku-API)، [BatteryManager](https://developer.android.com/reference/android/os/BatteryManager)، [مراقبة البطارية في Android](https://developer.android.com/training/monitoring-device-state/battery-monitoring).
