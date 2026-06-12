# دليل النشر السريع ⚡

## قبل البدء

تأكد من تثبيت:
- ✅ Node.js من https://nodejs.org
- ✅ npm (يأتي مع Node.js)

## خطوات النشر على Vercel

### الطريقة 1️⃣: استخدام Vercel CLI (الأسهل)

```bash
# 1. افتح Terminal
# 2. اذهب للمشروع
cd exam-platform

# 3. ثبّت Vercel (مرة واحدة فقط)
npm install -g vercel

# 4. شغّل Vercel
vercel

# 5. اتبع التعليمات:
# - اختر "Yes" للتسجيل/تسجيل الدخول
# - اختر "Yes" لربط المشروع الحالي
# - اختر "N" لـ "Overwrite"
```

**النتيجة:** موقعك سيكون حي على الإنترنت! 🎉

### الطريقة 2️⃣: استخدام GitHub (متقدم)

```bash
# 1. رفع على GitHub
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/exam-platform.git
git push -u origin main

# 2. اذهب https://vercel.com
# 3. اختر "Import Project"
# 4. اختر مشروعك من GitHub
# 5. اضغط Deploy
```

## اختبار المشروع محلياً

```bash
# تشغيل التطبيق
npm start

# سيفتح تلقائياً على
# http://localhost:3000
```

## استكشاف الأخطاء

### خطأ: npm not found
- ثبّت Node.js من https://nodejs.org
- أعد فتح Terminal

### خطأ: Cannot find module
```bash
# شغّل هذا الأمر
npm install
```

### البناء بطيء جداً
- تأكد من اتصالك بالإنترنت
- حاول مرة أخرى بعد قليل

## إذا نجح كل شيء ✅

ستحصل على رابط مثل:
```
https://exam-platform-xxxxx.vercel.app
```

شارك الرابط مع الآخرين! 🚀

---

**تحتاج مساعدة؟**
- اقرأ README.md
- تحقق من الأخطاء بعناية
- حاول مرة أخرى
