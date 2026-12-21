# سوگنا | Sougna

سوق إلكتروني عراقي متعدد التجار يدعم العربية والكوردية والإنكليزية.

## التشغيل محلياً

افتح [index.html](./index.html) عبر خادم ويب، مثلاً:

```powershell
python -m http.server 8080
```

ثم افتح `http://localhost:8080`.

## الصور والأيقونة

أيقونة التطبيق هي `icon.svg`. صور المنتجات في `assets/` أمثلة مرئية من Unsplash فقط؛ ويمكن للتاجر رفع صور منتجاته الحقيقية من لوحة التاجر.

## النشر على GitHub Pages

1. أنشئ مستودعاً وارفع محتويات هذا المجلد.
2. ادخل إلى `Settings` ثم `Pages`.
3. اختر `Deploy from a branch`.
4. اختر الفرع `main` والمجلد `/ (root)`.
5. احفظ وانتظر الرابط الذي ينشره GitHub Pages.

## تطبيق متجر Google Play

هذا المشروع PWA ويمكن نشره كتطبيق Android عبر Trusted Web Activity (TWA). يحتاج حساب Google Play وسلسلة توقيع خاصة، ومجال HTTPS مثبتاً على GitHub Pages. لا يُنشر على Play Store مباشرة من ملفات الويب؛ يلزم إنشاء مشروع Android وإكمال التحقق الرقمي بالموقع.
