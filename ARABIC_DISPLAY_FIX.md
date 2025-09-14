# إصلاح مشكلة عرض الأحداث بالعربية

## 🔍 المشكلة
الأحداث تظهر بالإنجليزية فقط حتى لو كانت اللغة العربية مختارة.

## ✅ الحل

### 1. تأكد من أن الملف الصحيح مستخدم
```typescript
// في App.tsx يجب أن يكون:
import calendarData from './calendar_individual_arabic.json';
```

### 2. تأكد من وجود دالة getEventText
```typescript
const getEventText = (event: any) => {
  if (language === 'ar' && event['event-ar'] && event['event-ar'].trim() !== '') {
    return event['event-ar'];
  }
  return event.event;
};
```

### 3. تأكد من استخدام الدالة في جميع الأماكن
```typescript
// في عرض الأحداث:
<h4 className="event-title">{getEventText(event)}</h4>

// في الأحداث القادمة:
<h4 className="upcoming-event-title">{getEventText(event)}</h4>

// في نتائج البحث:
<h4 className="search-event-title">{getEventText(event)}</h4>
```

## 🚀 خطوات الإصلاح

### إذا كانت الأحداث لا تزال تظهر بالإنجليزية:

#### 1. إعادة تشغيل خادم التطوير
```bash
# أوقف الخادم (Ctrl+C)
# ثم أعد تشغيله:
npm start
```

#### 2. مسح cache المتصفح
- اضغط `Ctrl+Shift+R` (Windows/Linux) أو `Cmd+Shift+R` (Mac)
- أو افتح Developer Tools واختر "Empty Cache and Hard Reload"

#### 3. التحقق من البيانات
```bash
# تشغيل اختبار الترجمات:
python test_translations.py
```

## 📊 إحصائيات الترجمات الحالية

- **إجمالي الإدخالات**: 365
- **الأحداث المترجمة**: 68 حدث
- **الأحداث بالإنجليزية فقط**: 297 (معظمها أيام الأسبوع)

## 🎯 أمثلة على الترجمات المتوفرة

| الإنجليزية | العربية |
|------------|---------|
| Classes commence | تبدأ الدروس |
| Academic preparation | التحضير الأكاديمي |
| Prophet's birth day | عيد ميلاد النبي |
| Withdraw with refund ends | انتهاء الانسحاب مع استرداد الرسوم |
| Public holiday Weekend | عطلة عامة في نهاية الأسبوع |
| All faculty return to campus | جميع أعضاء هيئة التدريس يعودون إلى الحرم الجامعي |
| Repeat exams period | فترة الامتحانات التكميلية |

## 🔧 استكشاف الأخطاء

### إذا لم تعمل الترجمات:

1. **تحقق من console المتصفح**:
   - افتح Developer Tools (F12)
   - اذهب إلى Console
   - ابحث عن أخطاء JavaScript

2. **تحقق من Network tab**:
   - تأكد من تحميل `calendar_individual_arabic.json`
   - تحقق من status code (يجب أن يكون 200)

3. **تحقق من البيانات**:
   ```bash
   python test_translations.py
   ```

## 🎉 النتيجة المتوقعة

بعد تطبيق الإصلاحات:
- ✅ الأحداث تظهر بالعربية عند اختيار اللغة العربية
- ✅ الأحداث تظهر بالإنجليزية عند اختيار اللغة الإنجليزية
- ✅ التبديل بين اللغات يعمل بسلاسة
- ✅ البحث يعمل باللغة المختارة

## 📞 إذا استمرت المشكلة

إذا كانت الأحداث لا تزال تظهر بالإنجليزية:

1. تأكد من إعادة تشغيل الخادم
2. مسح cache المتصفح
3. التحقق من أن `calendar_individual_arabic.json` موجود ويحتوي على الترجمات
4. التحقق من console المتصفح للأخطاء
