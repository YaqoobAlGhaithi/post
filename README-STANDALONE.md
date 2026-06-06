# 🚀 Social Post Pro - تطبيق مستقل بدون خادم

## ✨ مميزات هذه النسخة:

✅ **بدون مفاتيح API** - لا تحتاج إلى أي مفاتيح أو إنترنت  
✅ **معالجة محلية** - كل شيء يعمل على جهازك فقط  
✅ **تطبيق APK مستقل** - يعمل على أي هاتف أندرويد  
✅ **بدون خادم** - لا داعي لتشغيل أي خادم  
✅ **سريع جداً** - لا انتظار استدعاءات API  

---

## 📱 التثبيت والبناء:

### 1. استنساخ المستودع:
```bash
git clone https://github.com/YaqoobAlGhaithi/Social-Post.git
cd Social-Post
```

### 2. تثبيت الاعتماديات:
```bash
npm install
```

### 3. بناء الويب:
```bash
npm run build
```

### 4. مزامنة Capacitor:
```bash
npx cap sync android
```

### 5. بناء APK:
```bash
cd android
./gradlew assembleDebug
```

### 6. ملف APK النهائي:
```
android/app/build/outputs/apk/debug/app-debug.apk
```

---

## 🎯 الميزات المتاحة:

### تحسين المنشورات:
- ✨ استبدال الكلمات الضعيفة بكلمات قوية
- 🎭 تطبيق نبرات صوتية مختلفة
- #️⃣ إضافة هاشتاجات ذكية
- 📱 تحسين حسب المنصة (Instagram, LinkedIn, Twitter, Facebook)
- 🌐 دعم لغات متعددة (العربية، الإنجليزية، الفرنسية)

### توليد الصور:
- 🎨 تصميم صور احترافية محلياً
- 🎨 أنماط متعددة (Gradient, Geometric, Minimal, Pattern)
- 🎨 ألوان قابلة للتخصيص

---

## 📂 هيكل المشروع:

```
src/
├── services/
│   ├── improverService.ts    # خدمة تحسين المنشورات
│   └── imageGeneratorService.ts  # خدمة توليد الصور
├── hooks/
│   └── useImprover.ts        # Hook لإدارة الحالة
├── components/
│   ├── improver/
│   ├── support/
│   └── layout/
├── App.tsx
└── main.tsx
```

---

## 🛠️ المتطلبات:

- **Node.js** (v16+)
- **Java JDK** (17+)
- **Android SDK**
- **Gradle**

---

## 💡 ملاحظات مهمة:

1. **بدون إنترنت**: التطبيق يعمل بدون اتصال إنترنت تماماً
2. **معالجة سريعة**: جميع العمليات تتم فوراً محلياً
3. **خصوصية عالية**: بيانتك لا تغادر جهازك أبداً
4. **حجم صغير**: حجم التطبيق أقل من 50 MB

---

## 🐛 استكشاف الأخطاء:

### الخطأ: Gradle error
```bash
# تأكد من تعيين المتغيرات:
export JAVA_HOME=/path/to/jdk
export ANDROID_HOME=$HOME/android-sdk
```

### الخطأ: Build failed
```bash
# نظف وأعد بناء:
./gradlew clean
./gradlew assembleDebug
```

---

## 📧 الدعم:

للمساعدة أو الأسئلة:
- **البريد**: yqwbalghythy69@gmail.com
- **GitHub**: YaqoobAlGhaithi

---

© 2025 Yaqoob AlGhaithi. جميع الحقوق محفوظة.
