# نظام تصميم Claymorphism الاحترافي | MADAR Design System

**الإصدار:** 1.0 · 30 ديسمبر 2026  
**اللغة:** عربي مع مصطلحات CSS/UX الإنجليزية  
**الغرض:** مرجع تصميم مستقل يمكن تطبيقه في أي مشروع، وليس نسخة من بيانات لوحة مَدار أو منطق إدارة العقارات.  
**المعاينة الأصلية:** [لوحة مَدار](https://madar-clay-dashboard.outgoingmalt256.chatgpt.site)  
**النطاق:** Dashboards، ERP، تطبيقات أعمال، صفحات إدارة، مواقع ويب متجاوبة، وتطبيقات هاتف.

> تم استخراج المواصفات والألوان الثمانية الأصلية من كود لوحة مَدار المنشورة، مع إضافة تسع لوحات ألوان مقترحة للاستخدام في المشاريع الجديدة. الإضافات مقترحات داخل هذا الملف، وليست تعديلات منشورة على مَدار. لم أستطع معاينة فيديو تيك توك الأصلي؛ المرجع العملي هنا هو التصميم المنفذ نفسه.

## 1. موجز تنفيذي للمصمم أو لوكيل الذكاء الاصطناعي

صمّم واجهة أعمال احترافية حديثة بأسلوب **Claymorphism**: عناصر تبدو كأنها أجسام مصنوعة من الطين المصقول أو البلاستيك المطفي الناعم، مع حجم بصري ثلاثي الأبعاد يتحقق من خلال ظلال خارجية ناعمة وظلال داخلية مزدوجة، وزوايا كبيرة مستديرة. حافظ على ترتيب منطقي ونص واضح وتباين جيد. لا تستخدم هذا الأثر لإخفاء المعلومات أو المبالغة في الزينة.

- استخدم أي محتوى حقيقي يقدمه صاحب المشروع، ولا تنسخ أسماء المشاريع أو البيانات الافتراضية من لوحة مَدار.
- طبّق النظام على الواجهة كاملة: Header، Sidebar، cards، graphs، buttons، forms، badges، tables، dialogs.
- الواجهة العربية تبدأ بـ `lang="ar" dir="rtl"`، والإنجليزية بـ `lang="en" dir="ltr"`. استخدم CSS logical properties للاتجاهين.
- البداية الموصى بها للشركات: **الكحلي**؛ عند الرغبة في مظهر أكثر نقاءً استخدم **الأبيض الحليبي** أو **العاجي الفاتح**. يمكن توفير مفتاح ألوان يغيّر كل رموز النظام فورياً ويحفظ الاختيار محلياً.

## 2. الفرق عن الأنماط الأخرى

| النمط | الإحساس المرئي | القاعدة هنا |
|---|---|---|
| Claymorphism | كتلة بارزة، ناعمة، لها سمك | ظلال داخلية وخارجية، لون مطفي، زوايا دائرية |
| Neumorphism | سطح واحد يبدو محفوراً أو مرتفعاً | نستفيد من عناصره المحفورة للـ inputs فقط |
| Glassmorphism | زجاج شفاف وخلفية مموهة | لا تعتمد على الشفافية أو blur لخلفيات المحتوى |
| Flat design | عناصر مسطحة وحدود بسيطة | استخدم بساطته للرموز والنصوص، وليس للبطاقات الأساسية |

### قواعد لا تتغير مع اللون

- مصدر الإضاءة البصري من أعلى يسار الشاشة: ظل فاتح في الأعلى، وظل أغمق في الأسفل واليمين. لا تعكس اتجاه الإضاءة لمجرد أن اللغة عربية.
- البطاقة البارزة: ظل خارجي واحد للعمق + ظل داخلي مضيء وآخر داكن لإظهار السماكة.
- السطح المحفور: ظلال داخلية فقط. مناسب لعنصر إدخال أو شريط تقدم أو خلفية segmented control.
- الألوان غير الصارخة هي الافتراضية المهنية؛ الأصفر الفاقع والتركواز والأزرق الملكي خيارات اختيارية، مع نص داكن على الأسطح الفاتحة.
- لا تستخدم حدوداً داكنة سميكة أو تدرجات قوس قزح أو ظلالاً سوداء حادة أو خطوطاً صغيرة جداً. ليس كل عنصر يحتاج تأثير clay.

## 3. مقاسات التصميم (Design Tokens: spacing, sizing, type)

| العنصر | قيمة اللوحة المرجعية | توصية قابلة لإعادة الاستخدام |
|---|---:|---|
| أقصى عرض للإطار المكتبي | 1550px | 1440–1600px حسب البيانات |
| Desktop sidebar | 220px | 220–248px، Sticky |
| هوامش الشاشة | 29px desktop | 24–32px desktop، 12–16px mobile |
| الفاصل بين المناطق | 26px | 24–28px |
| الفاصل بين البطاقات | 16px | 12–20px |
| بطاقة المؤشر | radius 27px، padding 19px | radius 24–28px |
| اللوحة الرئيسية/hero | radius 32px، padding 27×31px | 28–34px |
| بطاقات فرعية | radius 23px، padding 19px | 20–24px |
| زر | radius 15px | 12–16px، ارتفاع تفاعلي 44px على الأقل للجوال |
| رف الأيقونة | 40×40px، radius 14px | 38–48px |
| مؤشر التقدم | 12px، radius 20px | 10–14px |
| العنوان الرئيسي | clamp(24px, 3vw, 38px) | وزن 700–800 |
| العناوين الفرعية | 18–20px | وزن 600–700 |
| أرقام KPI | clamp(26px, 2.75vw, 35px) | أرقام كبيرة، وزن 800 |
| النص الأساسي | 16px | 16px؛ لا تقل التسميات الهامة عن 14px |
| النص الثانوي | 12–14px | 14px قدر الإمكان، 12px للبيانات الوصفية فقط |

**الخط:** في المثال الأصلي Segoe UI، Tahoma، Arial. للمشاريع العربية الجديدة يمكن استعمال IBM Plex Sans Arabic أو Noto Sans Arabic عند توفر الخط وترخيصه؛ لا تعتمد على تحميل خارجي غير ضروري. للأرقام استخدم `font-variant-numeric: tabular-nums`. عناوين عربية قصيرة، ومن الأفضل عدم ضغط الحروف العربية بـ letter-spacing.

### Responsive layout

- ≥ 1080px: sidebar + grid من 4 بطاقات KPI، ومخططان بجوار بعضهما.
- 820–1079px: sidebar أضيق (175px) مع بطاقات متناسقة.
- ≤ 820px: sidebar تتحول إلى شريط علوي، وKPI تصبح عمودين.
- ≤ 550px: المخططات وبطاقات التفاصيل في عمود واحد، واختيار الألوان في شبكة من 4 أعمدة؛ الأزرار والنصوص قابلة للمس والقراءة.
- المدخلات والجداول الطويلة يجب ألا تسبب horizontal overflow للصفحة؛ يمكن تمرير الجدول ذاته عند الحاجة.
- اختبر 390px و430px و768px و1440px. احترم `prefers-reduced-motion` وأوقف الحركات الزائدة.

## 4. نظام الألوان (Color palettes)

كل Palette تحتوي على ألوان وظيفية كاملة، وليست لوناً واحداً فقط. الـ theme يحدد الخلفيات، الألوان الرئيسية، النص، البطاقات، الرسوم البيانية، حالة التقدم، الأيقونات، الظلال وألوان الـ illustration. اللون السعودي هنا قيمة تصميمية أساسية #006C35 وليس ادعاءً عن مواصفة طباعة رسمية.

| ID | الاسم | خلفية | اللون الأساسي | Hero (بداية) | سطح البطاقة | الوصف |
|---|---|---|---|---|---|---|
| `emerald` | زمردي | `#E7EEEA` | `#216C58` | `#1E5C4D` | `#D6E9DF` | أساسي حيادي راقٍ، أخضر مائل للتركواز (المنشور) |
| `navy` | كحلي | `#E6EBF0` | `#315F95` | `#253B5C` | `#CEDDED` | التوصية للشركات والمؤسسات ولوحات الإدارة (المنشور) |
| `copper` | نحاسي | `#F1E8DF` | `#A4573E` | `#8E4F39` | `#F0D5C5` | هوية دافئة وطابع معماري (المنشور) |
| `ivory` | عاجي أصلي | `#ECEAE5` | `#606C68` | `#FDFDFA` | `#FFFDF8` | مطابق للنسخة المنشورة الحالية (المنشور) |
| `beige` | بيج رملي أصلي | `#EEE4D5` | `#927347` | `#EAD6B0` | `#EDDCC1` | مطابق للنسخة المنشورة الحالية (المنشور) |
| `yellow` | أصفر فاقع | `#F3F0DC` | `#B88800` | `#FFF064` | `#FFEB77` | لون حيوي قوي مع نص داكن (المنشور) |
| `turquoise` | تركواز | `#E4F1F0` | `#078E96` | `#49D3CF` | `#C5EFED` | لون منعش واضح مع نص داكن (المنشور) |
| `saudi` | أخضر سعودي | `#E8F0E8` | `#006C35` | `#004D29` | `#D1EACF` | اللون الأساسي #006C35، أخضر مختلف عن الزمردي (المنشور) |
| `ivory-light` | عاجي فاتح جداً | `#F3F1E9` | `#737D70` | `#FFFFFF` | `#FFFDF9` | أبيض دافئ أقرب للبياض، دون اصفرار قوي (جديد مقترح) |
| `milk-white` | أبيض حليبي | `#F3F5F6` | `#64778A` | `#FFFFFF` | `#FFFFFF` | أبيض صافي #FFFFFF مع خلفية رمادية باردة خفيفة وظلال بارزة (جديد مقترح) |
| `beige-light` | بيج فاتح كريمي | `#F3EADB` | `#A38A62` | `#FFF3DE` | `#F8E9CD` | بيج هادئ أفتح من الرملي (جديد مقترح) |
| `greige` | بيج حجري / Greige | `#EDEAE4` | `#837B6C` | `#E6DFD3` | `#E5DED2` | بيج رمادي غير مصفر، مناسب للشركات (جديد مقترح) |
| `petrol` | أزرق بترولي | `#E3EDEF` | `#176476` | `#153F4E` | `#C9E4E9` | أنيق ومختلف عن الكحلي (جديد مقترح) |
| `royal-blue` | أزرق ملكي | `#E7EDF9` | `#315DCC` | `#24429E` | `#D6E3FC` | أوضح وأكثر حيوية من الكحلي (جديد مقترح) |
| `burgundy` | عنابي | `#F0E7E9` | `#913B56` | `#68263C` | `#EFD6DF` | راقي ومميز للمؤسسات (جديد مقترح) |
| `olive` | زيتوني | `#EAEDE2` | `#687B37` | `#46572B` | `#E3EBCA` | هادئ وطبيعي (جديد مقترح) |
| `dusty-rose` | وردي مطفأ | `#F2E9EB` | `#AF7188` | `#8C5268` | `#EFDCE4` | دافئ وغير طفولي (جديد مقترح) |

### المقترحات الخاصة بالأبيض والبيج

- **Ivory:** العاجي الأصلي موجود كما هو؛ **Ivory Light** نسخة أفتح، أكثر قرباً إلى الأبيض مع نغمة دافئة بسيطة.
- **Milk White:** أبيض حليبي `#FFFFFF` للـ cards والـ Hero، وتباين الظلال بدلاً من التلوين المفرط. الخلفية `#F3F5F6` حتى لا تختفي حواف البطاقات على الأبيض.
- **Beige Sand:** البيج الأصلي الرملي؛ **Beige Light** كريمي فاتح وأخف؛ **Greige** بيج حجري رمادي، أكثر رصانة، خصوصاً لواجهات الشركات.
- اختر مجموعة ألوان واحدة لكل واجهة، ولا تخلط لوحات كاملة مختلفة داخل صفحة واحدة. يمكن استخدام لون accent ثانوي محدود للإشارات.

### معجم رموز CSS

| الرمز | الاستخدام |
|---|---|
| `--bg`, `--surface`, `--panel` | خلفية الصفحة، شريط الأدوات، اللوحات |
| `--ink`, `--muted` | النص الأساسي والنص الوصفي |
| `--accent`, `--accentdeep`, `--accentsoft`, `--accentmid` | التحكم، النص على السطح الملوّن، الخلفية الملوّنة ووسط التدرج |
| `--hero1/2/3`, `--heroInk`, `--heroMuted` | تدرج البانر ونصه المقروء |
| `--card1/2/3/4` | خيارات بطاقات KPI، لا تفترض أن لون البطاقة يدل دائماً على حالة |
| `--secondary`, `--secondaryDark` | لون ثانوي ورمزه النصي |
| `--warning`, `--warningDark` | إشارة التحذير ونصها |
| `--cool`, `--coolDark` | لون بارد مساعد ونصه |
| `--divider`, `--project1/2`, `--track`, `--segment` | خطوط الرسم، البطاقات الفرعية، مسار التقدم، عناصر التحكم |
| `--art1/2/3`, `--artFace1/2/3` | الأجسام الثلاثية الأبعاد، الأوجه الداخلية والظلال الملونة |
| `--shadow`, `--clay` | ظل اللوحات، وتأثير البطاقات الطينية |

## 5. جميع رموز الألوان الكاملة (CSS جاهز للنسخ)

ضع الكتلة التالية في ملف مثل `themes.css`، واستعمل `html[data-theme="navy"]` كبداية. يوجد fallback زمردي عند غياب theme. أول 8 لوحات مستخرجة من التصميم المنشور؛ 9 لوحات إضافية مقترحة. لا توجد بيانات أعمال في الكود.

```css
/* زمردي | emerald */
:root, :root[data-theme="emerald"] {
  --bg: #e7eeea;
  --surface: #f4f7f4;
  --panel: #f6f8f5;
  --ink: #233830;
  --muted: #546960;
  --accent: #216c58;
  --accentdeep: #104d40;
  --accentsoft: #c4e4d7;
  --accentmid: #79bda5;
  --hero1: #1e5c4d;
  --hero2: #327c68;
  --hero3: #48907a;
  --heroInk: #f8fcf8;
  --heroMuted: #e3f0e9;
  --card1: #d6e9df;
  --card2: #e8dfca;
  --card3: #efd8c6;
  --card4: #d8e6eb;
  --secondary: #b18e59;
  --secondaryDark: #694b1c;
  --warning: #dfa37c;
  --warningDark: #85492e;
  --cool: #9ebcca;
  --coolDark: #375c69;
  --divider: #cddbd3;
  --project1: #e9f1ec;
  --project2: #e9eeef;
  --track: #d3dfd8;
  --segment: #e0e8e1;
  --art1: #d9eee4;
  --art2: #f3e0c3;
  --art3: #bad5d1;
  --artFace1: #7cb3a1;
  --artFace2: #c2a370;
  --artFace3: #709c93;
  --shadow: 9px 11px 23px #829b8b35,-8px -8px 23px #ffffffd5;
  --clay: 8px 11px 22px #52736335,inset 4px 5px 9px #ffffff91,inset -5px -6px 11px #234e3a21;
}

/* كحلي | navy */
:root[data-theme="navy"] {
  --bg: #e6ebf0;
  --surface: #f3f6fa;
  --panel: #f7f9fc;
  --ink: #28384d;
  --muted: #53667e;
  --accent: #315f95;
  --accentdeep: #24466f;
  --accentsoft: #d0ddeb;
  --accentmid: #8eaccb;
  --hero1: #253b5c;
  --hero2: #38567d;
  --hero3: #466c98;
  --heroInk: #f7fbff;
  --heroMuted: #e0eaf7;
  --card1: #cedded;
  --card2: #d6e3df;
  --card3: #eadbbf;
  --card4: #dce5ed;
  --secondary: #93b9a8;
  --secondaryDark: #315f51;
  --warning: #d7ad69;
  --warningDark: #79571e;
  --cool: #a5bed2;
  --coolDark: #375f86;
  --divider: #d4deea;
  --project1: #e7edf4;
  --project2: #e6efee;
  --track: #d0dbe7;
  --segment: #e1e8f0;
  --art1: #e0e9f8;
  --art2: #e8cda6;
  --art3: #c3d9d3;
  --artFace1: #92afd1;
  --artFace2: #c09c63;
  --artFace3: #7eaa99;
  --shadow: 9px 11px 23px #758ca63a,-8px -8px 23px #ffffffcf;
  --clay: 8px 11px 22px #4c6f9d31,inset 4px 5px 9px #ffffff94,inset -5px -6px 11px #344e7d24;
}

/* نحاسي | copper */
:root[data-theme="copper"] {
  --bg: #f1e8df;
  --surface: #f9f3eb;
  --panel: #fcf7f1;
  --ink: #43362f;
  --muted: #756254;
  --accent: #a4573e;
  --accentdeep: #773e2b;
  --accentsoft: #f0d3c0;
  --accentmid: #d89e84;
  --hero1: #8e4f39;
  --hero2: #a8654c;
  --hero3: #b57d63;
  --heroInk: #fffaf5;
  --heroMuted: #f8ebdf;
  --card1: #f0d5c5;
  --card2: #e4dfcb;
  --card3: #e5d9c4;
  --card4: #d6e3df;
  --secondary: #a4ab83;
  --secondaryDark: #586543;
  --warning: #d89e79;
  --warningDark: #87482e;
  --cool: #8caaa7;
  --coolDark: #365f61;
  --divider: #dfd1c4;
  --project1: #f4e9df;
  --project2: #edf0e5;
  --track: #e2d4c8;
  --segment: #eee2d7;
  --art1: #f5ddc9;
  --art2: #f6e8ca;
  --art3: #d4e1d9;
  --artFace1: #cb9a81;
  --artFace2: #b9a478;
  --artFace3: #9ebbb1;
  --shadow: 9px 11px 23px #b99a8140,-8px -8px 23px #ffffffcf;
  --clay: 8px 11px 22px #91664c35,inset 4px 5px 9px #ffffff94,inset -5px -6px 11px #8a53362b;
}

/* عاجي أصلي | ivory */
:root[data-theme="ivory"] {
  --bg: #eceae5;
  --surface: #fbfaf6;
  --panel: #fffefa;
  --ink: #353a39;
  --muted: #626762;
  --accent: #606c68;
  --accentdeep: #424b47;
  --accentsoft: #e5e8e2;
  --accentmid: #a4b4ab;
  --hero1: #fdfdfa;
  --hero2: #f3f0e6;
  --hero3: #e8e4d9;
  --heroInk: #303b37;
  --heroMuted: #58635f;
  --card1: #fffdf8;
  --card2: #f2efe6;
  --card3: #f6eee7;
  --card4: #eff2ee;
  --secondary: #b7a98a;
  --secondaryDark: #60543a;
  --warning: #d0af93;
  --warningDark: #79513e;
  --cool: #acbfbb;
  --coolDark: #44635a;
  --divider: #dcded6;
  --project1: #f7f5ef;
  --project2: #f2f4ef;
  --track: #e3e3db;
  --segment: #eeeee7;
  --art1: #f7f8f1;
  --art2: #e8d9be;
  --art3: #dce9e2;
  --artFace1: #a8ada3;
  --artFace2: #c1ac87;
  --artFace3: #92aba0;
  --shadow: 9px 11px 23px #938d773a,-8px -8px 22px #fff;
  --clay: 8px 12px 23px #938d7734,inset 4px 5px 9px #fff,inset -5px -5px 12px #c8c1b22e;
}

/* بيج رملي أصلي | beige */
:root[data-theme="beige"] {
  --bg: #eee4d5;
  --surface: #f9f3e8;
  --panel: #fcf7ee;
  --ink: #463d2f;
  --muted: #746554;
  --accent: #927347;
  --accentdeep: #634b2d;
  --accentsoft: #e8d7b7;
  --accentmid: #c9aa78;
  --hero1: #ead6b0;
  --hero2: #d5b78c;
  --hero3: #c9a574;
  --heroInk: #3c2f20;
  --heroMuted: #55412e;
  --card1: #eddcc1;
  --card2: #e1d6bc;
  --card3: #f0d5c1;
  --card4: #e1e5dc;
  --secondary: #b2b793;
  --secondaryDark: #555d3a;
  --warning: #d8a37e;
  --warningDark: #81482f;
  --cool: #a5bcb2;
  --coolDark: #48685d;
  --divider: #ddd1be;
  --project1: #f5ecda;
  --project2: #eef0e7;
  --track: #e2d5bf;
  --segment: #eddfcb;
  --art1: #faebcc;
  --art2: #f4dbb4;
  --art3: #d6e2d9;
  --artFace1: #baa16e;
  --artFace2: #c6a375;
  --artFace3: #97ad9e;
  --shadow: 9px 11px 23px #9d81603a,-8px -8px 22px #fffcf5;
  --clay: 8px 12px 23px #9d816032,inset 4px 5px 9px #fff9,inset -5px -5px 12px #ad8f6228;
}

/* أصفر فاقع | yellow */
:root[data-theme="yellow"] {
  --bg: #f3f0dc;
  --surface: #fffdf0;
  --panel: #fffefa;
  --ink: #39331e;
  --muted: #6f633e;
  --accent: #b88800;
  --accentdeep: #765600;
  --accentsoft: #ffe77d;
  --accentmid: #efca22;
  --hero1: #fff064;
  --hero2: #ffdf00;
  --hero3: #ffd200;
  --heroInk: #3b3000;
  --heroMuted: #514200;
  --card1: #ffeb77;
  --card2: #f5e3a6;
  --card3: #f4d3b3;
  --card4: #e6e9dd;
  --secondary: #a3b889;
  --secondaryDark: #4d623b;
  --warning: #e5a67b;
  --warningDark: #80462c;
  --cool: #9bbfb8;
  --coolDark: #366761;
  --divider: #e5dfb6;
  --project1: #fff2ba;
  --project2: #edf1df;
  --track: #ede4b8;
  --segment: #f6edba;
  --art1: #fff8d4;
  --art2: #f3d6a1;
  --art3: #dbece0;
  --artFace1: #c7aa42;
  --artFace2: #ceaa62;
  --artFace3: #9fbfa6;
  --shadow: 9px 11px 23px #a1913038,-8px -8px 22px #fffff3;
  --clay: 8px 12px 23px #aa952c33,inset 4px 5px 9px #fff9,inset -5px -5px 12px #9c771f26;
}

/* تركواز | turquoise */
:root[data-theme="turquoise"] {
  --bg: #e4f1f0;
  --surface: #f4fbfa;
  --panel: #fbfefd;
  --ink: #173e42;
  --muted: #4a6b6f;
  --accent: #078e96;
  --accentdeep: #075a64;
  --accentsoft: #bdebe8;
  --accentmid: #63cdcc;
  --hero1: #49d3cf;
  --hero2: #23c6c4;
  --hero3: #12b6b7;
  --heroInk: #073e43;
  --heroMuted: #164f53;
  --card1: #c5efed;
  --card2: #e4e9cc;
  --card3: #f3d5c4;
  --card4: #d6e9f5;
  --secondary: #a8be8a;
  --secondaryDark: #4e663b;
  --warning: #e6ad90;
  --warningDark: #84472e;
  --cool: #91b9d6;
  --coolDark: #366382;
  --divider: #cbdedb;
  --project1: #e6f4f3;
  --project2: #eaf1f8;
  --track: #cde6e2;
  --segment: #dceeea;
  --art1: #f1fbf6;
  --art2: #f7dfb9;
  --art3: #bceae8;
  --artFace1: #86c9bd;
  --artFace2: #c9ac73;
  --artFace3: #64b9b9;
  --shadow: 9px 11px 23px #7ba8a23d,-8px -8px 22px #fff;
  --clay: 8px 12px 23px #3c95933d,inset 4px 5px 9px #fff9,inset -5px -5px 12px #166f7228;
}

/* أخضر سعودي | saudi */
:root[data-theme="saudi"] {
  --bg: #e8f0e8;
  --surface: #f4f8f4;
  --panel: #fcfefb;
  --ink: #1c3927;
  --muted: #506753;
  --accent: #006c35;
  --accentdeep: #004a25;
  --accentsoft: #cae7cb;
  --accentmid: #72bc82;
  --hero1: #004d29;
  --hero2: #006c35;
  --hero3: #168747;
  --heroInk: #f9fff8;
  --heroMuted: #dcf4df;
  --card1: #d1eacf;
  --card2: #e9e3c9;
  --card3: #f1d9c9;
  --card4: #dce9e5;
  --secondary: #a7bc8d;
  --secondaryDark: #4c6338;
  --warning: #e0a787;
  --warningDark: #84452e;
  --cool: #a3c4b8;
  --coolDark: #466b5a;
  --divider: #cddfcc;
  --project1: #e9f3e8;
  --project2: #eff2ea;
  --track: #d3e3cf;
  --segment: #e0ecdf;
  --art1: #e5f6e3;
  --art2: #f1e3c2;
  --art3: #c9e6d2;
  --artFace1: #8cc698;
  --artFace2: #c3ae7a;
  --artFace3: #7cba92;
  --shadow: 9px 11px 23px #78967c35,-8px -8px 22px #fff;
  --clay: 8px 12px 23px #467d4a32,inset 4px 5px 9px #fff9,inset -5px -5px 12px #2c733524;
}

/* عاجي فاتح جداً | ivory-light */
:root[data-theme="ivory-light"] {
  --bg: #f3f1e9;
  --surface: #fffdf8;
  --panel: #fffefa;
  --ink: #30372f;
  --muted: #5b6055;
  --accent: #737d70;
  --accentdeep: #414a3c;
  --accentsoft: #e7ebe0;
  --accentmid: #a4b49d;
  --hero1: #ffffff;
  --hero2: #fdfbf3;
  --hero3: #f5f0e2;
  --heroInk: #28332c;
  --heroMuted: #555f53;
  --card1: #fffdf9;
  --card2: #f8f4e9;
  --card3: #f5eee7;
  --card4: #f0f5ed;
  --secondary: #b9ab87;
  --secondaryDark: #615838;
  --warning: #d0b098;
  --warningDark: #79513d;
  --cool: #b1c4b6;
  --coolDark: #3f6353;
  --divider: #e5e4db;
  --project1: #faf8ee;
  --project2: #f4f7ee;
  --track: #e6e5dc;
  --segment: #f0f0e6;
  --art1: #fffffb;
  --art2: #f4e6c9;
  --art3: #e4f0e4;
  --artFace1: #b9bcb1;
  --artFace2: #c7ad80;
  --artFace3: #a0bcab;
  --shadow: 9px 11px 23px #8c8b7736, -8px -8px 22px #ffffffc9;
  --clay: 8px 12px 23px #8c8b7738, inset 4px 5px 9px #ffffff8f, inset -5px -6px 11px #8c8b7724;
}

/* أبيض حليبي | milk-white */
:root[data-theme="milk-white"] {
  --bg: #f3f5f6;
  --surface: #ffffff;
  --panel: #ffffff;
  --ink: #28323a;
  --muted: #53616a;
  --accent: #64778a;
  --accentdeep: #3e5060;
  --accentsoft: #e6edf2;
  --accentmid: #a6b9c8;
  --hero1: #ffffff;
  --hero2: #ffffff;
  --hero3: #f7f9fa;
  --heroInk: #25323c;
  --heroMuted: #52616c;
  --card1: #ffffff;
  --card2: #f7f9fa;
  --card3: #f5f7f8;
  --card4: #f8fafb;
  --secondary: #aab7bb;
  --secondaryDark: #465960;
  --warning: #d3b4ae;
  --warningDark: #774c43;
  --cool: #a3bfcf;
  --coolDark: #3d6073;
  --divider: #e1e6e9;
  --project1: #fafbfc;
  --project2: #f6f9fa;
  --track: #e0e6eb;
  --segment: #edf2f5;
  --art1: #ffffff;
  --art2: #f7f8f8;
  --art3: #e8f0f4;
  --artFace1: #b8c3cb;
  --artFace2: #b8c3c5;
  --artFace3: #a1bcc8;
  --shadow: 9px 11px 23px #8c9ca736, -8px -8px 22px #ffffffc9;
  --clay: 8px 12px 23px #8c9ca738, inset 4px 5px 9px #ffffff8f, inset -5px -6px 11px #8c9ca724;
}

/* بيج فاتح كريمي | beige-light */
:root[data-theme="beige-light"] {
  --bg: #f3eadb;
  --surface: #fffaf1;
  --panel: #fffcf6;
  --ink: #44382c;
  --muted: #685744;
  --accent: #a38a62;
  --accentdeep: #644b30;
  --accentsoft: #f0dfc3;
  --accentmid: #cfb48d;
  --hero1: #fff3de;
  --hero2: #f4e3c7;
  --hero3: #e7d1ad;
  --heroInk: #3f3224;
  --heroMuted: #624f39;
  --card1: #f8e9cd;
  --card2: #eee5d2;
  --card3: #f8dfce;
  --card4: #e7ede1;
  --secondary: #b1b795;
  --secondaryDark: #52603d;
  --warning: #d7a88d;
  --warningDark: #7b4930;
  --cool: #a8bfb2;
  --coolDark: #466358;
  --divider: #e7dac4;
  --project1: #f8eee0;
  --project2: #f1f2e9;
  --track: #e6d9c1;
  --segment: #f1e7d5;
  --art1: #faf0da;
  --art2: #edcca0;
  --art3: #e2e9d9;
  --artFace1: #bca77e;
  --artFace2: #c8a274;
  --artFace3: #9bb6a4;
  --shadow: 9px 11px 23px #ab8d6936, -8px -8px 22px #ffffffc9;
  --clay: 8px 12px 23px #ab8d6938, inset 4px 5px 9px #ffffff8f, inset -5px -6px 11px #ab8d6924;
}

/* بيج حجري / Greige | greige */
:root[data-theme="greige"] {
  --bg: #edeae4;
  --surface: #f7f5f1;
  --panel: #faf9f6;
  --ink: #383630;
  --muted: #635e55;
  --accent: #837b6c;
  --accentdeep: #514a40;
  --accentsoft: #e1dbd0;
  --accentmid: #b0a28f;
  --hero1: #e6dfd3;
  --hero2: #d8cec0;
  --hero3: #c8bbab;
  --heroInk: #39332b;
  --heroMuted: #52483e;
  --card1: #e5ded2;
  --card2: #e0e2d9;
  --card3: #e9d8ce;
  --card4: #dce4e5;
  --secondary: #aab39d;
  --secondaryDark: #4b5b45;
  --warning: #d2a696;
  --warningDark: #784d3d;
  --cool: #a1b7bb;
  --coolDark: #435e63;
  --divider: #dcd5ca;
  --project1: #f1ede6;
  --project2: #ebefeb;
  --track: #ded7cd;
  --segment: #e9e4da;
  --art1: #f2eee7;
  --art2: #e2d0b2;
  --art3: #d6e2db;
  --artFace1: #b4a695;
  --artFace2: #bc9e74;
  --artFace3: #95b2a5;
  --shadow: 9px 11px 23px #8e817536, -8px -8px 22px #ffffffc9;
  --clay: 8px 12px 23px #8e817538, inset 4px 5px 9px #ffffff8f, inset -5px -6px 11px #8e817524;
}

/* أزرق بترولي | petrol */
:root[data-theme="petrol"] {
  --bg: #e3edef;
  --surface: #f3f8f9;
  --panel: #fbfdfd;
  --ink: #1c3b44;
  --muted: #4d6671;
  --accent: #176476;
  --accentdeep: #124655;
  --accentsoft: #c5e2e7;
  --accentmid: #7dbac8;
  --hero1: #153f4e;
  --hero2: #225e6f;
  --hero3: #2d6f7e;
  --heroInk: #f4ffff;
  --heroMuted: #dbedf2;
  --card1: #c9e4e9;
  --card2: #e1e9d6;
  --card3: #eedac8;
  --card4: #d8e5ef;
  --secondary: #9bb88e;
  --secondaryDark: #4d6743;
  --warning: #dfa58a;
  --warningDark: #83462e;
  --cool: #9bbcd2;
  --coolDark: #3d647f;
  --divider: #c9dce0;
  --project1: #e7f2f3;
  --project2: #e9f0f6;
  --track: #cedfe2;
  --segment: #dfedf0;
  --art1: #d9f0f1;
  --art2: #f3ddbe;
  --art3: #c9e6e8;
  --artFace1: #83bac5;
  --artFace2: #c3a273;
  --artFace3: #81b9bf;
  --shadow: 9px 11px 23px #6998a336, -8px -8px 22px #ffffffc9;
  --clay: 8px 12px 23px #6998a338, inset 4px 5px 9px #ffffff8f, inset -5px -6px 11px #6998a324;
}

/* أزرق ملكي | royal-blue */
:root[data-theme="royal-blue"] {
  --bg: #e7edf9;
  --surface: #f6f8fe;
  --panel: #fcfdff;
  --ink: #25344c;
  --muted: #52647e;
  --accent: #315dcc;
  --accentdeep: #1e4395;
  --accentsoft: #cfddfc;
  --accentmid: #88a7e9;
  --hero1: #24429e;
  --hero2: #315dcc;
  --hero3: #3f60d0;
  --heroInk: #ffffff;
  --heroMuted: #e4edff;
  --card1: #d6e3fc;
  --card2: #daeadd;
  --card3: #efdfc5;
  --card4: #dce7f8;
  --secondary: #9bc5a4;
  --secondaryDark: #426b49;
  --warning: #dfaa75;
  --warningDark: #815022;
  --cool: #a0bae5;
  --coolDark: #3d6290;
  --divider: #d5e0f4;
  --project1: #e8effc;
  --project2: #eaf2ec;
  --track: #d5e0ef;
  --segment: #e4ebf8;
  --art1: #e8efff;
  --art2: #f5dfb7;
  --art3: #d4ebe3;
  --artFace1: #8fabe3;
  --artFace2: #ccac78;
  --artFace3: #90bcaa;
  --shadow: 9px 11px 23px #7793c636, -8px -8px 22px #ffffffc9;
  --clay: 8px 12px 23px #7793c638, inset 4px 5px 9px #ffffff8f, inset -5px -6px 11px #7793c624;
}

/* عنابي | burgundy */
:root[data-theme="burgundy"] {
  --bg: #f0e7e9;
  --surface: #faf5f6;
  --panel: #fefafb;
  --ink: #432d36;
  --muted: #735b65;
  --accent: #913b56;
  --accentdeep: #6d243c;
  --accentsoft: #efd4dd;
  --accentmid: #cc92a5;
  --hero1: #68263c;
  --hero2: #863951;
  --hero3: #a24d66;
  --heroInk: #fff8fa;
  --heroMuted: #f5e6ec;
  --card1: #efd6df;
  --card2: #eee1ca;
  --card3: #f0d4c9;
  --card4: #dce7e7;
  --secondary: #b0bf9f;
  --secondaryDark: #526543;
  --warning: #e2a49a;
  --warningDark: #864a40;
  --cool: #91b6bd;
  --coolDark: #3c666e;
  --divider: #e3d1d8;
  --project1: #f4e9ed;
  --project2: #eef3ed;
  --track: #e8d9df;
  --segment: #eee1e7;
  --art1: #f7dfe7;
  --art2: #f7e7ca;
  --art3: #d8ebea;
  --artFace1: #cf96aa;
  --artFace2: #bdab80;
  --artFace3: #9ebcb9;
  --shadow: 9px 11px 23px #a1788536, -8px -8px 22px #ffffffc9;
  --clay: 8px 12px 23px #a1788538, inset 4px 5px 9px #ffffff8f, inset -5px -6px 11px #a1788524;
}

/* زيتوني | olive */
:root[data-theme="olive"] {
  --bg: #eaede2;
  --surface: #f8f9ef;
  --panel: #fcfdf6;
  --ink: #343d29;
  --muted: #5d6750;
  --accent: #687b37;
  --accentdeep: #485922;
  --accentsoft: #dce7bf;
  --accentmid: #b1c27a;
  --hero1: #46572b;
  --hero2: #606f38;
  --hero3: #606e38;
  --heroInk: #fffff5;
  --heroMuted: #edf1d9;
  --card1: #e3ebca;
  --card2: #eadfc5;
  --card3: #efd5be;
  --card4: #d9e5d8;
  --secondary: #c1b47a;
  --secondaryDark: #665b2c;
  --warning: #daa17b;
  --warningDark: #754827;
  --cool: #9dbbac;
  --coolDark: #466b59;
  --divider: #dbe0cb;
  --project1: #f0f3e5;
  --project2: #edf1e7;
  --track: #dce3c9;
  --segment: #e7ecd8;
  --art1: #ecf3d6;
  --art2: #f4dfbe;
  --art3: #d5e7d1;
  --artFace1: #b2c18b;
  --artFace2: #c0a574;
  --artFace3: #96b99e;
  --shadow: 9px 11px 23px #8c9b7036, -8px -8px 22px #ffffffc9;
  --clay: 8px 12px 23px #8c9b7038, inset 4px 5px 9px #ffffff8f, inset -5px -6px 11px #8c9b7024;
}

/* وردي مطفأ | dusty-rose */
:root[data-theme="dusty-rose"] {
  --bg: #f2e9eb;
  --surface: #fbf5f6;
  --panel: #fffafb;
  --ink: #4b3941;
  --muted: #735f69;
  --accent: #af7188;
  --accentdeep: #784055;
  --accentsoft: #efd6df;
  --accentmid: #d3a1b1;
  --hero1: #8c5268;
  --hero2: #8d5c6e;
  --hero3: #8c606e;
  --heroInk: #fff8fa;
  --heroMuted: #ffedf4;
  --card1: #efdce4;
  --card2: #eee4d0;
  --card3: #f5dcce;
  --card4: #dee9e6;
  --secondary: #b6be9d;
  --secondaryDark: #536044;
  --warning: #e7b19c;
  --warningDark: #844e3f;
  --cool: #9cbeaF;
  --coolDark: #436e60;
  --divider: #e5d7da;
  --project1: #f6eaf0;
  --project2: #eff4ee;
  --track: #e9dde1;
  --segment: #f1e4eb;
  --art1: #f6dce7;
  --art2: #f7e9cb;
  --art3: #dceee5;
  --artFace1: #d3a1b1;
  --artFace2: #c4ad80;
  --artFace3: #a0bfae;
  --shadow: 9px 11px 23px #b68d9a36, -8px -8px 22px #ffffffc9;
  --clay: 8px 12px 23px #b68d9a38, inset 4px 5px 9px #ffffff8f, inset -5px -6px 11px #b68d9a24;
}

```

### تحسين التباين في النسخة القابلة لإعادة الاستخدام

حافظنا على القيم المنشورة الأصلية أعلاه لأغراض التوثيق. عند إنشاء **مشروع جديد** استخدم التصحيح الاختياري التالي بعد كتلة الثيمات، لأن بعض نقاط تدرجات الزمردي والنحاسي الأصلية أقل من هدف التباين مع الأبيض. هذا التصحيح لا يغير المشروع الأصلي؛ يغمّق نهاية التدرج قليلاً ويزيد وضوح وصف الـ Hero.

```css
:root[data-theme="emerald"] { --hero3: #316e5a; --hero2: #2c6e5c; --heroMuted: #f4faf7; }
:root[data-theme="copper"] { --hero3: #94543f; --hero2: #93533f; --heroMuted: #fff6f1; }
:root[data-theme="saudi"] { --hero3: #08753d; --heroMuted: #f6fff7; }
```

لاحظ أن جدول الفحص في القسم 9 يعكس اللوحات الأصلية قبل التصحيح الاختياري.

## 6. CSS الأساسي للمكونات (لا يعتمد على محتوى معين)

هذه كتلة مستقلة توضح كيفية استهلاك الرموز السابقة في مشروع جديد. يمكن نقلها كما هي إلى HTML أو دمجها في React / Vue / Angular / Odoo أو غيرها. في التطبيقات الكبيرة قسّمها حسب المكونات.

```css
:root {
  --radius-xl: 32px;
  --radius-lg: 27px;
  --radius-md: 20px;
  --radius-sm: 14px;
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-8: 32px;
  --font-ui: "Segoe UI", Tahoma, Arial, sans-serif;
}
* { box-sizing: border-box; }
body {
  margin: 0; font-family: var(--font-ui); color: var(--ink);
  background: radial-gradient(ellipse at 83% 7%, var(--surface), transparent 45%), var(--bg);
  font-size: 16px; line-height: 1.5;
}
button, input, select { font: inherit; color: inherit; }
button { cursor: pointer; border: 0; }
:focus-visible { outline: 3px solid var(--accent); outline-offset: 3px; }
.app-shell {
  display: grid; grid-template-columns: 220px minmax(0,1fr);
  gap: 26px; padding: 29px; max-width: 1550px; margin-inline: auto;
}
.sidebar {
  background: var(--surface); border-radius: var(--radius-xl);
  box-shadow: var(--shadow), inset 1px 1px 2px #ffffff;
  padding: 22px 16px; position: sticky; top: 29px; align-self: start;
}
.sidebar a {
  display: flex; min-height: 44px; align-items: center; gap: 12px;
  color: var(--muted); border-radius: 18px; padding: 12px; text-decoration: none;
}
.sidebar a[aria-current="page"] {
  color: var(--accentdeep); background: var(--accentsoft); box-shadow: var(--clay);
  font-weight: 700;
}
.view { min-width: 0; }
.h1 { font-size: clamp(24px,3vw,38px); line-height: 1.25; margin: 0; font-weight: 800; }
.clay-hero {
  background: linear-gradient(125deg,var(--hero1),var(--hero2) 75%,var(--hero3));
  color: var(--heroInk); border-radius: var(--radius-xl);
  padding: 27px 31px; box-shadow: var(--clay); overflow: hidden;
}
.clay-hero p { color: var(--heroMuted); }
.clay-panel {
  min-width: 0; border-radius: var(--radius-lg); background: var(--panel);
  padding: 21px; box-shadow: var(--shadow), inset 1px 1px 2px #ffffffbc;
}
.kpi-grid {
  display: grid; grid-template-columns: repeat(4,minmax(0,1fr)); gap: 16px;
}
.clay-card {
  background: var(--card1); padding: 19px; border-radius: var(--radius-lg);
  box-shadow: var(--clay); min-height: 145px; color: var(--ink);
}
.clay-card[data-tone="2"] { background: var(--card2); }
.clay-card[data-tone="3"] { background: var(--card3); }
.clay-card[data-tone="4"] { background: var(--card4); }
.kpi-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
.kpi-label { font-weight: 600; font-size: 14px; color: var(--muted); }
.kpi-number {
  font-size: clamp(26px,3vw,35px); font-weight: 800;
  font-variant-numeric: tabular-nums; line-height: 1.25; margin-block: 12px 4px;
}
.metric-icon {
  display: inline-grid; place-items: center; width: 42px; height: 42px;
  border-radius: var(--radius-sm); background: #ffffff75; color: var(--accentdeep);
  box-shadow: 3px 4px 9px #253b3a18, inset 2px 3px 5px #ffffffb0;
}
.clay-button {
  display: inline-flex; align-items: center; justify-content: center;
  min-height: 44px; border-radius: 15px; padding: 10px 17px;
  background: var(--accentsoft); color: var(--accentdeep);
  box-shadow: var(--clay); font-weight: 700;
  transition: transform .15s ease, box-shadow .15s ease;
}
.clay-button:hover { transform: translateY(-2px); }
.clay-button:active { transform: translateY(1px); box-shadow: inset 3px 3px 7px #263b3532; }
.clay-hero .clay-button { background: var(--panel); color: var(--accentdeep); }
.clay-input {
  width: 100%; min-height: 44px; padding: 10px 14px; border: 1px solid transparent;
  background: var(--surface); color: var(--ink); border-radius: 15px;
  box-shadow: inset 3px 3px 7px #52685a25, inset -3px -3px 7px #ffffffb3;
}
.clay-input::placeholder { color: var(--muted); }
.segmented {
  display: flex; flex-wrap: wrap; gap: 4px; padding: 5px;
  background: var(--segment); border-radius: 14px;
  box-shadow: inset 2px 2px 5px #52685a25, inset -2px -2px 5px #ffffffbc;
}
.segmented button {
  min-height: 40px; padding: 7px 12px; background: transparent;
  color: var(--muted); border-radius: 10px;
}
.segmented button[aria-pressed="true"] {
  background: var(--accentsoft); color: var(--accentdeep);
  box-shadow: 3px 3px 7px #52685a25, inset 1px 1px 3px #ffffffb0; font-weight: 700;
}
.progress {
  padding: 2px; height: 12px; border-radius: 20px; background: var(--track);
  box-shadow: inset 2px 3px 5px #52685a35, inset -2px -2px 4px #ffffffaa;
}
.progress > span {
  display: block; height: 100%; border-radius: 20px;
  background: var(--accentmid); box-shadow: inset 2px 2px 3px #ffffff8c;
  transition: width .3s ease;
}
.analytics-grid { display: grid; grid-template-columns: 1.55fr 1fr; gap: 17px; }
.chart-bar {
  border-radius: 9px 9px 5px 5px;
  background: linear-gradient(100deg,var(--accentmid),var(--accent));
  box-shadow: 3px 4px 7px #4264502c, inset 3px 3px 5px #ffffff70,
              inset -3px -3px 6px #233c362e;
}
.chart-bar[data-series="plan"] {
  background: linear-gradient(100deg,var(--card2),var(--secondary));
}
.clay-donut {
  width: 164px; aspect-ratio: 1; border-radius: 50%;
  /* المرئيات تعتمد على قيم البيانات، النسب التالية فقط مثال هندسي */
  background: conic-gradient(var(--accentmid) 0% 50%,var(--secondary) 50% 75%,var(--warning) 75% 100%);
  box-shadow: var(--clay); display: grid; place-items: center;
}
.clay-donut > span {
  width: 112px; aspect-ratio: 1; border-radius: 50%; background: var(--panel);
  box-shadow: inset 4px 4px 8px #6b7c712b, inset -4px -4px 8px #fff;
  display: grid; place-items: center; font-weight: 800;
}
.clay-table { width: 100%; border-collapse: separate; border-spacing: 0; text-align: start; }
.clay-table th { background: var(--segment); font-weight: 700; }
.clay-table th, .clay-table td {
  font-size: 14px; padding: 13px 15px; text-align: start;
  border-bottom: 1px solid var(--divider);
}
.clay-table tr:nth-child(even) td { background: var(--surface); }
.clay-table tr:hover td { background: var(--accentsoft); }
.table-wrap { overflow-x: auto; border-radius: var(--radius-md); }

/* Keep real status meaning stable across palettes. */
.status-badge {
  display: inline-flex; align-items: center; gap: 6px;
  min-height: 28px; padding: 5px 10px; border-radius: 10px; font-size: 13px; font-weight: 700;
}
.status-badge[data-status="ok"] { background: #d8eddf; color: #246044; }
.status-badge[data-status="pending"] { background: #f1e8ca; color: #725718; }
.status-badge[data-status="late"] { background: #f6dcd4; color: #813e2e; }
.status-badge[data-status="neutral"] { background: var(--segment); color: var(--ink); }

@media(max-width:1080px) {
  .app-shell { grid-template-columns:175px minmax(0,1fr); padding:22px; gap:18px; }
}
@media(max-width:820px) {
  .app-shell { display:block; padding:16px; }
  .sidebar { position:static; display:flex; overflow:auto; padding:10px 13px; margin-block-end:18px; }
  .kpi-grid { grid-template-columns:repeat(2,minmax(0,1fr)); gap:13px; }
}
@media(max-width:550px) {
  .app-shell { padding:15px 12px; }
  .clay-hero { border-radius:26px; padding:20px 17px; }
  .analytics-grid { grid-template-columns:1fr; }
  .clay-panel, .clay-card { padding:16px; }
}
@media(prefers-reduced-motion:reduce) {
  *, *::before, *::after { scroll-behavior:auto!important; transition:none!important; animation:none!important; }
}
```

## 7. استخدام المكونات وتبديل الثيم

مثال HTML مصغر لتطبيق التأثير، دون بيانات من لوحة مَدار. استخدم قائمة select أو شبكة swatches عند كثرة الألوان، مع تسمية واضحة بدلاً من الاعتماد على اللون فقط.

```html
<html lang="ar" dir="rtl" data-theme="navy">
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <link rel="stylesheet" href="themes.css">
    <link rel="stylesheet" href="components.css">
  </head>
  <body>
    <div class="app-shell">
      <nav class="sidebar" aria-label="القائمة">
        <a href="#overview" aria-current="page">نظرة عامة</a>
        <a href="#summary">المؤشرات</a>
      </nav>
      <main class="view" id="overview">
        <label for="theme-selector">لوحة الألوان</label>
        <select class="clay-input" id="theme-selector" aria-label="لوحة الألوان">
          <option value="emerald">زمردي</option>
          <option value="navy">كحلي</option>
          <option value="copper">نحاسي</option>
          <option value="ivory">عاجي أصلي</option>
          <option value="beige">بيج رملي أصلي</option>
          <option value="yellow">أصفر فاقع</option>
          <option value="turquoise">تركواز</option>
          <option value="saudi">أخضر سعودي</option>
          <option value="ivory-light">عاجي فاتح جداً</option>
          <option value="milk-white">أبيض حليبي</option>
          <option value="beige-light">بيج فاتح كريمي</option>
          <option value="greige">بيج حجري / Greige</option>
          <option value="petrol">أزرق بترولي</option>
          <option value="royal-blue">أزرق ملكي</option>
          <option value="burgundy">عنابي</option>
          <option value="olive">زيتوني</option>
          <option value="dusty-rose">وردي مطفأ</option>

        </select>
        <section class="clay-hero">
          <h1 class="h1">عنوان الواجهة</h1>
          <p>شرح مختصر للهدف من هذه الصفحة.</p>
          <button type="button" class="clay-button">إجراء رئيسي</button>
        </section>
        <section id="summary" class="kpi-grid" aria-label="المؤشرات">
          <article class="clay-card" data-tone="1">
            <div class="kpi-head">
              <span class="kpi-label">اسم المؤشر</span>
              <span class="metric-icon" aria-hidden="true">◎</span>
            </div>
            <p class="kpi-number">—</p>
            <small>وصف موجز للمؤشر</small>
          </article>
          <!-- أضف البطاقات اللازمة فقط بناءً على احتياجات المستخدم. -->
        </section>
      </main>
    </div>
    <script src="theme.js"></script>
  </body>
</html>
```

JavaScript للتبديل والحفظ المحلي، دون API أو Backend:

```js
const THEMES = new Set([
  "emerald", "navy", "copper", "ivory", "beige", "yellow", "turquoise", "saudi", "ivory-light", "milk-white", "beige-light", "greige", "petrol", "royal-blue", "burgundy", "olive", "dusty-rose"

]);
const storageKey = "clay-design-theme";
const root = document.documentElement;
const selector = document.querySelector("#theme-selector");

function applyTheme(value) {
  const theme = THEMES.has(value) ? value : "navy";
  root.dataset.theme = theme;
  if (selector) selector.value = theme;
  document.querySelectorAll("[data-theme-choice]").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.themeChoice === theme));
  });
  try { localStorage.setItem(storageKey, theme); } catch {}
}

let initial = "navy";
try { initial = localStorage.getItem(storageKey) || initial; } catch {}
applyTheme(initial);

selector?.addEventListener("change", event => applyTheme(event.target.value));
document.querySelectorAll("[data-theme-choice]").forEach(button => {
  button.addEventListener("click", () => applyTheme(button.dataset.themeChoice));
});
```

- في React/Vue اجعل `theme` حالة مشتركة على مستوى التطبيق، وحدّث document root أو الـ provider؛ لا تستبدل كل component على حدة.
- لا تجعل تغيير theme يمحو البيانات أو الفلاتر أو موضع التمرير. يتغير CSS فقط.
- لا تستخدم `localStorage` لأسرار أو بيانات خاصة؛ هنا يُحفظ اسم اللون فقط.
- إذا كان التطبيق يدعم إعدادات مشتركة عبر الأجهزة، فهذا اختيار إضافي يتطلب تخزيناً موثوقاً وحساباً، وليس جزءاً من هذا المرجع.

## 8. الرسوم والأيقونات والـ illustrations

- استخدم SVG أيقونات line stroke بعرض 1.5–1.8px، حجم 20–24px، وحواف مستديرة. ضع الأيقونات داخل مكعبات clay ناعمة وليس مربعات مسطحة.
- Bar charts: أعمدة مستديرة بظلال داخلية لطيفة؛ ارتفاع العمود يمثل القيمة الحقيقية ولا يتغير بفعل التحسين البصري. أضف محاور ووحدات واضحة وLegend. استخدم `title` أو tooltip قابل للمس والقراءة.
- Donut charts: استخدم حلقة سميكة مجسمة وتأثير محفور في مركزها. النص في المركز يعرض القيمة الفعلية لا رقماً جمالياً.
- الحالات والإشارات: اكتب الكلمات بجانب الألوان، مثل «مكتمل» و«متأخر». لا تعتمد على الأحمر والأخضر فقط، خاصة لضعف تمييز الألوان.
- Illustrations: لا تستخدم صور المباني في مشاريع أخرى إلا إذا كانت تخدم الغرض. ابنِ أشكالاً هندسية بسيطة بـ CSS أو SVG؛ زوايا 12–18px، مجسم مرتكز على قاعدة ملساء، وجه جانبي أغمق وظل اتصال خفيف. أبقِ الصور الوظيفية جزءاً من الهدف لا زينة زائدة.

## 9. قواعد الجودة والاختبار

- اعرض الشكل على هاتف (390px أو 430px) وعلى شاشة مكتبية. تحقق من عدم تداخل النص مع الرسم في الـ hero، ووضوح الأيقونات، وعدم خروج العنصر عن الشاشة.
- افحص النص الأساسي والثانوي على خلفيته الفعلية، لا على الأبيض فقط. استهدف contrast لا يقل عن 4.5:1 للنص العادي. النتيجة التالية مجرد فحص للألوان الصلبة الرئيسية، وليست شهادة توافق للواجهة الكاملة؛ التدرجات والظلال والعناصر الصغيرة تحتاج اختباراً بصرياً إضافياً.

| Theme | أقل تباين نص أساسي على الخلفيات والبطاقات | أقل تباين نص عنوان Hero على نقاط التدرج |
|---|---:|---:|
| `emerald` | 9.11:1 | 3.66:1 |
| `navy` | 8.62:1 | 5.23:1 |
| `copper` | 8.32:1 | 3.33:1 |
| `ivory` | 9.62:1 | 9.15:1 |
| `beige` | 7.39:1 | 5.63:1 |
| `yellow` | 8.89:1 | 9.00:1 |
| `turquoise` | 8.38:1 | 4.72:1 |
| `saudi` | 9.32:1 | 4.51:1 |
| `ivory-light` | 10.66:1 | 11.53:1 |
| `milk-white` | 11.95:1 | 12.43:1 |
| `beige-light` | 8.90:1 | 8.34:1 |
| `greige` | 8.73:1 | 6.63:1 |
| `petrol` | 8.81:1 | 5.59:1 |
| `royal-blue` | 9.58:1 | 5.53:1 |
| `burgundy` | 8.98:1 | 5.29:1 |
| `olive` | 8.09:1 | 5.45:1 |
| `dusty-rose` | 8.17:1 | 5.00:1 |


- راقب ألوان `--muted` أمام الأسطح الملونة وتأكد من تباين التسميات الصغيرة، ويمكن تغميقها محلياً إذا لم تكن مقروءة.
- تحقق من hover / active / focus / keyboard، وأن تغيير الثيم يحدّث الخلفيات والأزرار والرسوم والبادجات في نفس الوقت.
- جرّب تبديل كل لوحة ألوان ثم إعادة تحميل الصفحة؛ تأكد من بقاء الاختيار ومن عدم تغير محتوى البيانات.
- حافظ على الأرقام والوحدات والفلترة وإمكانية الوصول عند إعادة التصميم. لا تستخدم رقمياً لوناً لتغيير معنى حالة أو رسم.
- تجنّب ظلالاً كثيرة لأعداد ضخمة من الصفوف؛ استخدم clay للعناصر الهرمية الرئيسية فقط والجداول نظيفة. يحافظ ذلك على الأداء.
- احتفظ بلون أساسي مع لون أو لونين مساعدين؛ تجنّب التشتت البصري في واجهات الأعمال.
- الألوان الأصلية الثمانية جرى اختبار تبديلها في نموذج مَدار، والثيمات التسعة الإضافية تمت صياغتها كرموز تصميم وفحص ألوانها الصلبة برمجياً، ولم تُختبر بعد كواجهة منشورة. نتائج التطبيق تعتمد على المشروع والمحتوى.

## 10. Prompt جاهز لإعادة الاستخدام مع ChatGPT / Claude / Codex

انسخ التعليمات التالية وأرفق هذا الملف، ثم اطلب تنفيذ الصفحة أو تعديل مشروعك القائم:

> استخدم نظام التصميم المرفق CLAYMORPHISM-DESIGN-SYSTEM.md باعتباره مرجعاً ملزماً للهوية البصرية. أريد تطبيق Claymorphism احترافياً ببطاقات ثلاثية الأبعاد ناعمة، حواف مستديرة، ظلال داخلية وخارجية متوازنة، خط عربي واضح، وتباين مرتفع. اختر الكحلي مبدئياً، وأضف مُبدّل ألوان يدعم جميع لوحات الألوان الموجودة في القسم 5، بما فيها العاجي الفاتح والأبيض الحليبي والبيج الرملي والفاتح والحجري. لا تنسخ لوحة مَدار نفسها ولا تستعمل بياناتها، بل طبّق قواعد التصميم على محتوى مشروعي الحقيقي. حافظ على وظائف المشروع الحالية، وطبّق الألوان على كل المكونات والرسوم البيانية. تأكد من أن العربية RTL والواجهة متجاوبة مع الهاتف والحاسوب. قبل التسليم، اختبر تغيير الثيم، حفظه عند إعادة التحميل، الفلاتر والوظائف الأصلية، وعرض الواجهة بأحجام شاشة مختلفة. أعطني نسخة قابلة للتشغيل ومعاينة مرئية، ولا أريد مجرد وصف أو mockup ثابت.

### English prompt

> Use the attached CLAYMORPHISM-DESIGN-SYSTEM.md as the visual design specification. Apply professional claymorphism with pillowy rounded surfaces, soft external and internal shadows, restrained colors, and readable typography. Start with Navy and include all the documented palettes, including Milk White, Ivory Light, and the three beige variants. Do not copy the Madar dashboard data or domain; preserve my application's existing functionality and content. Implement responsive layouts, RTL/LTR support, keyboard-accessible components, charts, and a persistent theme selector. Validate the actual rendered UI and interactions before delivery.

---

**نهاية المرجع.** هذا المستند قابل لإعادة الاستخدام لأي مجال. اجعل محتوى المشروع منفصلاً عن رموز التصميم كي يمكن تبديل الألوان دون تغيير وظائفه.
