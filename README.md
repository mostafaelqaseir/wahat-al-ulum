<div align="center">

![واحة العلوم الإسلامية](assets/share-3.jpg)

# واحة العلوم الإسلامية · Islamic Sciences Oasis

[**فتح التطبيق ↗**](https://mostafaelqaseir.github.io/wahat-al-ulum/) · [English](#english)

</div>

<div dir="rtl">

تطبيق ويب واحد مستقل للقرآن والحديث والعقيدة والتوحيد. كل الأقسام تعمل داخله، ولا تنقلك البطاقات إلى تطبيق آخر.

| القسم | ما فيه |
| --- | --- |
| القرآن وعلومه | السور والأجزاء، ألوان التجويد وأحكامه، سبعة تفاسير، كتب الإعراب، تلاوة آية بآية تتابع النص، صور مصحف المدينة، دروس مسموعة |
| الحديث وعلومه | الكتب الستة بكتبها، سند كل حديث ورحلته، شجرة الرواية ومدارات الرواة، تراجم الرواة، المصطلح، شرح الأربعين النووية |
| العقيدة | متن الطحاوية كاملًا وفهرس كتب العقيدة |
| التوحيد | كتاب التوحيد بأبوابه ومسائله |
| المكتبة | فهرس ٣٬٥٨٣ كتابًا من الشاملة |

**تسجيلات الحديث:** قراءة بشرية من Internet Archive: البخاري ملف لكل حديث (`Sahih_Bukhari_Hadith`)، وبقية الستة ملف لكل كتاب (`hadeethnabawi`). الربط في `assets/data/audio.json`، وبني آليًا بمقارنة طول التسجيل بطول النص. **القرآن تدبر وعمل:** شرح د. ماهر الفحل صفحة صفحة (`islami-438_202504`، الربط في `assets/data/tadabbur.json`)، وروابط إلى النص والتسجيل الرسمي في altadabbur.com. نص الكتاب محفوظ الحقوق فلم يُنسخ.

**البحث:** شامل في كل الأقسام، بالكتابة أو بالصوت. إن لم توجد العبارة بلفظها عُرض الأقرب إليها.

**الحركة:** بوابة افتتاح يُكتب فيها الاسم ثم تنفتح، وشجرة الرواية، ومدارات الرواة، ورحلة الحديث راويًا بعد راوٍ. لا موسيقى. تتوقف مع إعداد تقليل الحركة في الجهاز أو من الإعدادات.

**المحفوظات:** تُحفظ في متصفحك، ويمكن تصديرها واستيرادها.

**دون اتصال:** ما فتحته من قبل يبقى متاحًا. التلاوات والتفاسير والإعراب وصور المصحف تحتاج إلى الإنترنت.

> التطبيق وسيلة قراءة وبحث، ولم يراجعه متخصص. الأسانيد مستخرجة آليًا. ارجع إلى المطبوع وأهل العلم في النقل والفتوى.

</div>

![لقطات من التطبيق](assets/screens.jpg)

## English

A single, self-contained Arabic web app for the Quran, the six Hadith collections, creed and tawhid. Every section runs inside this repository, with no jump to another app. It offers text and voice search with near-match results, tajweed colours, verse-by-verse recitation, hadith chains, narrator biographies, bookmarks and offline access to anything already opened. No build step, no accounts and no tracking.

Hadith chains are extracted automatically and have not been reviewed by a specialist.

## الملفات · Structure

| Path | الوظيفة · Role |
| --- | --- |
| `index.html` | صفحة التطبيق · App page |
| `assets/css/app.css` | التخطيط والأساس · Layout base |
| `assets/css/clay.css` · `assets/js/clay.js` | مظهر الطين ومُبدّل الألوان · Claymorphism look |
| `assets/css/themes.css` | سبع عشرة لوحة ألوان · Color palettes |
| `CLAYMORPHISM-DESIGN-SYSTEM.md` | مرجع مظهر الطين · Clay reference |
| `assets/js/app.js` | التنقل والرئيسية والبحث والمحفوظات · Routing, home, search, saved |
| `assets/js/quran.js` · `hadith.js` · `creed.js` | الأقسام · Sections |
| `assets/js/voice.js` | القراءة والبحث بالصوت · Speech |
| `assets/js/viz.js` | الشجرة والمدارات · Tree and orbits |
| `assets/data/` | النصوص والفهارس · Texts and indexes |
| `sw.js` | العمل دون اتصال · Offline cache |
| `tools/check.py` | فحص البيانات · Data checks |
| `APPLE-UI-INSTRUCTIONS.md` | دليل التصميم · Design rules |

```sh
python3 tools/check.py
python3 -m http.server 8000
```

عند تغيير ملفات `assets/data` ارفع رقم `DATA` في `sw.js` حتى تصل النسخة الجديدة إلى من فتح التطبيق من قبل.

## المصادر · Sources

- الحديث: [hadith-api](https://github.com/fawazahmed0/hadith-api) و[hadith-json](https://github.com/AhmedBaset/hadith-json)
- «تقريب التهذيب» والطحاوية وكتاب التوحيد: [OpenITI](https://github.com/OpenITI)، برخصة CC BY-NC-SA 4.0
- التفسير: [Quran.com](https://quran.com) · الإعراب: [Quranpedia](https://quranpedia.net) · التلاوة: [EveryAyah](https://everyayah.com)
- المتون: [mutoon-api](https://github.com/Shk199/mutoon-api) مع مقارنة بنصوص OpenITI · قراءاتها وشروحها من [Internet Archive](https://archive.org)
- كتب الشيخ طارق عوض الله: [المكتبة الوقفية](https://waqfeya.net)، و[لغة المحدث](https://archive.org/details/hussien.abdelrazek-logat.elmohadeth.pdf)، و[نسختها المسموعة](https://www.youtube.com/watch?v=CdrGP7haHmo)
- قاعدة الإضافة: كل ما يُضاف يكون مقروءًا ومسموعًا.
- فهرس الكتب: [المكتبة الشاملة](https://shamela.ws) · خط [Amiri Quran](https://github.com/aliftype/amiri) و[IBM Plex Sans Arabic](https://github.com/IBM/plex) برخصة OFL
- تبقى حقوق التسجيلات والطبعات المرتبطة لأصحابها.

## بطاقة المشاركة والصوت الطبيعي

`assets/js/card.js` يرسم الآية أو الحديث صورة للإرسال. `assets/js/voice.js` يقرأ بصوت «كريم» المفتوح، وتراخيص المحرك والنموذج في `assets/tts/README.md`. الملفان مشتركان مع مستودعي `quran` و`wahat-al-hadith`، فانسخهما إليهما بعد أي تعديل.
