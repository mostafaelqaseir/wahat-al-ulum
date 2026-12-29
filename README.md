<div align="center">

![واحة العلوم الإسلامية • Islamic Sciences Oasis](assets/share.jpg)

# واحة العلوم الإسلامية · Islamic Sciences Oasis

[**فتح التطبيق ↗**](https://mostafaelqaseir.github.io/wahat-al-ulum/)　 ·　 [English](#english)　 ·　 [الهيكل · Structure](#structure)

</div>

<div dir="rtl">

## نظرة عامة

تطبيق مستقل يجمع أربعة مسارات. تظهر في البداية زخرفة متحركة وآخر الآية ١١٤ من سورة طه. اضغط «دخول الواحة» أو فعّل تقليل الحركة لتخطي المقدمة.

- [القرآن وعلومه](https://mostafaelqaseir.github.io/wahat-al-ulum/quran.html) · المصحف والتلاوة والتفسير والإعراب والتجويد.
- [الحديث وعلومه](https://mostafaelqaseir.github.io/wahat-al-ulum/hadith.html) · الكتب الستة وشجرة الرواة والشروح.
- [العقيدة](https://mostafaelqaseir.github.io/wahat-al-ulum/#aqida) · الطحاوية و٨٠٨ مداخل.
- [التوحيد](https://mostafaelqaseir.github.io/wahat-al-ulum/#tawhid) · متن مقروء ومسموع و٦٠ عنوانًا ضمن العقيدة.

توجد نسختان محليتان للمصحف والحديث ولا تتزامنان تلقائيًا مع المستودعات الأصلية. يحتاج تشغيل التسجيلات وبعض النصوص إلى الإنترنت. لا تتوفر صوتيات لكل الكتب. راجع الشروح والأسانيد المرتبطة آليًا قبل الاستشهاد.

افتح **المكتبة الشاملة** وجرّب البحث عن «ابن حجر». يمكنك اختيار قسم ثم الضغط على عنوان لقراءة الكتاب في موقعه الأصلي. يضم الفهرس ٣٬٥٨٣ مدخلًا للعناوين والمؤلفين، ويُحمّل عند فتحه فقط. البحث في نصوص الكتب متاح عبر رابط الشاملة.

يشارك زر **مشاركة التطبيق** وصفًا ورابطًا، وينسخهما عند غياب المشاركة الأصلية. معاينة الصورة تعتمد على التطبيق المستقبِل.

</div>

<p align="center"><img src="assets/screens.jpg" width="760" alt="المقدمة والمسارات • Intro and pathways"></p>

## English

A standalone Arabic app with an animated, skippable welcome screen. Reduced motion bypasses the intro. The Quran and Hadith modules load locally on demand and do not automatically sync with their original projects. Creed and Tawhid feature selected readings and audio. The 60 Tawhid titles are a subset of 808 creed entries. Some texts and recordings require external services. Verify automatically matched explanations and narrator chains before citation.

Open **المكتبة الشاملة** and try `ابن حجر`. Filter by category or author. The 3,583-entry title index loads on demand. Full texts open on Shamela. **مشاركة التطبيق** shares the app description and URL or copies them. Link previews depend on the receiving client.

## Structure

| Path | الوظيفة | Responsibility |
| --- | --- | --- |
| `index.html` | المقدمة والبطاقات والعقيدة والتوحيد | Intro, four paths and catalogue |
| quran.html | المصحف | Local Quran module |
| hadith.html | الحديث | Local Hadith module |
| tools/check.py | التحقق من الفهارس والروابط | Local validation |
| assets/quran.json · assets/hadith.json | فهارس المسارات | Module catalogues |
| `assets/library.js` | فلترة الفهرس ومشاركة التطبيق | Catalogue filters and share controls |
| `assets/shamela.json` | القسم ومعرّف الكتاب والعنوان والمؤلف | Category ID, book ID, title, author |
| `assets/share.jpg` | غلاف معاينة الرابط | Social preview, 1200 × 630 |
| `assets/screens.jpg` | لقطات من واجهة الهاتف | Mobile screenshots |


### التشغيل والتحديث · Run and maintain

```sh
python3 tools/check.py
python3 -m http.server 8000
```

من جذر المشروع افتح [النسخة المحلية](http://localhost:8000/). حدّث الفهرس من أقسام الشاملة مع الحفاظ على ترتيب الحقول ومعرّفات الكتب. اختبر البحث والمشاركة على هاتف قبل النشر.

Serve the repository root and open [localhost](http://localhost:8000/). No build or API key is required. Refresh the catalogue from the relevant categories, preserve IDs and field order, then test search and sharing. GitHub Pages serves the root of `main`.

### المصادر · Sources

[العقيدة](https://shamela.ws/category/1) · [التفسير](https://shamela.ws/category/3) · [علوم القرآن](https://shamela.ws/category/4) · [القراءات](https://shamela.ws/category/5) · [السنة](https://shamela.ws/category/6) · [الشروح](https://shamela.ws/category/7) · [التخريج](https://shamela.ws/category/8) · [العلل](https://shamela.ws/category/9) · [علوم الحديث](https://shamela.ws/category/10)

الفهرس لقطة ثابتة من العناوين، ولا يشمل ترخيصًا لإعادة نشر الكتب أو التسجيلات.  
This catalogue is a static snapshot. Linked editions and recordings retain their respective rights.

[Quran](https://mostafaelqaseir.github.io/quran/) · [Hadith](https://mostafaelqaseir.github.io/wahat-al-hadith/) · [Oasis](https://mostafaelqaseir.github.io/wahat-al-ulum/)

