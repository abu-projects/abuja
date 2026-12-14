# مكتبة حركات Abuja | Reify

[المعاينة المحلية](http://127.0.0.1:5186/reify.html) · [اختبار المقاسات](http://127.0.0.1:5186/motion.html#reify) · [المصدر](https://reify.framer.ai/)

اختر المشهد واسحب شريط التقدم في الاتجاهين. «تجميد الوقت» يوقف الدوران والطفو والشريط المستمر مع بقاء السكرول متاحًا. افتح «تفاصيل الحركات» واضغط اسم الطبقة للانتقال إلى منتصف نطاقها. لو طلبت «بوابة الأدوات» مثلًا، استخدم مشهد tools بطبقاته 56–73.

[خريطة التطبيق الفعلي في صفحات Abuja](abuja.ar.md)

## مراجعة الحركة

«عرض كامل» يحسب الحركة بارتفاع النافذة كله. حرّك المؤشر لأعلى لإظهار الأدوات أو اضغط Escape للرجوع. في «تفاصيل الحركات» اختر المرحلة ثم البداية أو المنتصف أو النهاية. الانتقال المباشر يعرض الوضع المستقر. استخدم السكرول لتقييم التباطؤ والرجوع. رابط «الأصل» يشير إلى علامة في القسم المقابل، ولا يزامن السكرول بين التبويبين.

قارنت بيانات الحركة المستخرجة من الصفحة المحفوظة بقيم المكتبة على أربعة مقاسات. تطابقت الخصائص وعلامات التشغيل والعتبات في 121 حالة على الشاشة الواسعة و121 على الديسكتوب و120 على التابلت و106 على الهاتف. تشترك المقاسات في كثير من الحركات. راجعت أيضًا مدد 18 حلقة. هذه مقارنة بيانات ولا تثبت تطابق العرض في المتصفح.

| المشهد | ما تمت مراجعته | اقتراح Abuja |
|---|---|---|
| الهيرو | فصل تلاشي المؤشر عن النص والموجة، وتتابع الفرد ثم التفاصيل على مسافتين كل منهما نصف شاشة | جهاز واحد ينقسم إلى ثلاث شاشات في الموبايل والويب أب |
| القراءة | قطر 776 بكسل عند اتساع المساحة وخطوات مرنة على التابلت | جملة لكل فئة في «لمن نعمل» |
| المزايا | دخول الحاوية بعد عنوان بطول شاشة | مزايا الخدمة تستقر بعد التجمع |
| الميزانية | حركة الحاوية وسمك الخطوط وتتابع الأزواج | تحديثات ومراقبة وصيانة حول المنتج |
| الأدوات | أزواج متقابلة كل 45 درجة وفتح على مسافة شاشتين | أيقونات الأدوات حول وصف التخصص |
| الرسم | دخول الرسم وحجم المجسمات وترتيب البطاقات عموديًا على الهاتف | مسار مراحل العمل |
| الشعارات | إلغاء دخول إضافي من أسفل وتعديل الشبكة | مشاريع البورتفوليو الإضافية |
| الآراء | تثبيت الشريط مع العنوان في نفس الحاوية | اقتباسات حقيقية عند توافرها |
| الهاتف | أبعاد الشاشة وموضع الثبات وربط التمويه بعلامته | عرض بيانات مشروع داخل الجهاز |
| الفوتر | فصل حركة الروابط عن المحتوى | إظهار زر التواصل مع تثبيت النموذج |

تظل المعاينة المنفصلة تقريبية في تداخل الأقسام، وحجم الرسومات، وتوزيع بطاقات الميزانية على الشاشات الصغيرة، وشدة التمويه، وتزامن بداية الدوران مع دخول الصفحة. لم يكتمل اختبار Chrome البصري المتزامن.

## طريقة القراءة

تحليل ساكن لتعريفات Framer المنشورة ومواضع علامات السكرول في CSS. يحفظ [سجل الطبقات](../../../src/anim/reify/tracks.json) المسار والخصائص والبدائل، ويحفظ [سجل المقاسات](../../../src/anim/reify/geometry.json) أبعاد المرجع. بيانات REA مرتبطة بالمعرّف `ev_c5af963373fd321a23e10b2f9bc10053f37ec38ff9b853f47d309ba5616add87`.

القيم تحت كل مشهد هي حركة الطبقات المحلية قبل تركيبها على حركة الأب. x وy بالبكسل والدوران بالدرجات. نقرأ السهم من اليسار لليمين عند النزول والعكس عند الصعود. مدة السكرول تتوقف على سرعة المستخدم. أرقام النطاق محسوبة بالبكسل داخل مشهد منفصل بارتفاع 700 وعرض 1440 أو 390. اختلاف موضع البداية عن الصفحة الأصلية سببه فصل المشاهد وإتاحة أول وآخر الحركة. تعرض المعاينة الأرقام بالمقاس الفعلي. المقاسات تبدأ من 810 للتابلت و1200 للديسكتوب و2400 للشاشة الواسعة.

الأرقام الثابتة للحركة والتكرار من المرجع. ترتيب العرض والأيقونات والتخطيط والعناصر البديلة ودخول الحاويات والتمويه ومحاكاة الزنبرك تقريبية. لا توجد مقارنة بصرية إطارًا بإطار. [مصادر الصور](assets.json) للمعاينة المحلية فقط. صفحات الموقع لا تستورد أمثلة المعاينة.

## الحركات المشتركة

- يستخدم المرجع Framer Motion مع Lenis 1.1.9 للتمرير السلس. المعاينة تستخدم Lenis بمدة ثانية ومحركًا محليًا يقرأ القيم. لا يلزم تشغيل حزمة Framer المنسوخة. أرقام الزنبرك بالترتيب هي الكتلة والصلابة والتخميد.
- المؤشر يكبر من 24 إلى 84 مع مزج الألوان وزنبرك 1/400/30. عند التحويم على الزر ينزاح النص ويدخل سهم من اليمين. مرجع الزر 1/500/60 والمحاكاة هنا بانتقال CSS.
- شريط الآراء يتحرك 25 بكسل في الثانية ويتوقف عند التحويم. في وضع الهاتف يتحرك 50 وينخفض للنصف. اللفات الزمنية مستقلة عن عكس السكرول. في mirror تستغرق العودة مدة الذهاب نفسها.

## [حركة الهيرو والكروت](http://127.0.0.1:5186/reify.html#hero) · hero

العنوان والوصف في المنتصف. الكارت تحتهم فوق الموجة، يستقيم ويتثبت. الجانبان يخرجان من خلفه ثم تنزل التفاصيل تحت كل كارت ويظهر الزر.

Hero · 14 طبقة

| الرقم والعنصر | ديسكتوب | موبايل |
|---|---|---|
| 0 · Heading Stack | home [0→349] · opacity 1→0 · spring 1/300/60 | نفس القيم |
| 1 · Hero Content | home [0→349] · opacity 1→0 · spring 1/300/60 | نفس القيم |
| 2 · wave-graphic-element-01 | home [0→349] · opacity 1→0 · spring 1/300/60 | نفس القيم |
| 3 · Card Stack | home [0→349] · rotate -90→0 · rotateY 35→0 · y 0→296 · spring 1/300/60 | نفس القيم |
| 4 · Elite | release-cards-stack [849→1199] · scale 0.9→1 · x 0→384 · spring 1/300/60 | release-cards-stack [819→1169] · y 0→-160 · spring 1/300/60 |
| 5 · Elite Details | release-cards-details [1199→1549] · y 0→200 · spring 1/300/60 | — |
| 6 · Elite | — | release-cards-stack [819→1169] · opacity 1→0 · spring 1/300/60 |
| 7 · Plus | release-cards-stack [849→1199] · scale 0.9→1 · x 0→-384 · spring 1/300/60 | — |
| 8 · Plus Details | release-cards-details [1199→1549] · y 0→200 · spring 1/300/60 | — |
| 9 · Plus | — | release-cards-stack [819→1169] · opacity 1→0 · spring 1/300/60 |
| 10 · Core | — | release-cards-stack [819→1169] · y 0→160 · spring 1/300/60 |
| 11 · Core Details | release-cards-details [1199→1549] · y 0→200 · spring 1/300/60 | — |
| 12 · Core | — | release-cards-stack [819→1169] · opacity 1→0 · spring 1/300/60 |
| 13 · Card Stack | release-cards-details [1199→1549] · opacity 0→1 · y 200→0 · spring 1/300/60 | release-cards-details [1169→1519] · opacity 0→1 · y -200→0 · spring 1/300/60 |

- تابلت · 4 · release-cards-stack [849→1199] · y 0→-180 · spring 1/300/60
- شاشة واسعة · 4 · release-cards-stack [1089→1439] · scale 0.9→1 · x 0→384 · spring 1/300/60
- تابلت · 5 · مثل الموبايل
- شاشة واسعة · 5 · release-cards-details [1439→1789] · y 0→240 · spring 1/300/60
- تابلت · 6 · release-cards-stack [849→1199] · opacity 1→0 · spring 1/300/60
- تابلت · 7 · مثل الموبايل
- شاشة واسعة · 7 · release-cards-stack [1089→1439] · scale 0.9→1 · x 0→-384 · spring 1/300/60
- تابلت · 8 · مثل الموبايل
- شاشة واسعة · 8 · release-cards-details [1439→1789] · y 0→240 · spring 1/300/60
- تابلت · 9 · release-cards-stack [849→1199] · opacity 1→0 · spring 1/300/60
- تابلت · 10 · release-cards-stack [849→1199] · y 0→180 · spring 1/300/60
- تابلت · 11 · مثل الموبايل
- شاشة واسعة · 11 · release-cards-details [1439→1789] · y 0→240 · spring 1/300/60
- تابلت · 12 · release-cards-stack [849→1199] · opacity 1→0 · spring 1/300/60
- تابلت · 13 · release-cards-details [1199→1549] · opacity 0→1 · y -200→0 · spring 1/300/60
- شاشة واسعة · 13 · release-cards-details [1439→1789] · opacity 0→1 · y 280→80 · spring 1/300/60

## [دائرة القراءة](http://127.0.0.1:5186/reify.html#reading) · reading

حلقتان تدوران في اتجاهين عكسيين. السكرول يضيف لفة ويغيّر السطر المضيء بين خمس حالات، ثم يصغر النص.

About · 4 طبقة

| الرقم والعنصر | ديسكتوب | موبايل |
|---|---|---|
| 14 · Circle-01 | circle-rotate-section [0→2400] · rotate 0→-360 · spring 1/300/60 · loop 48s rotate -360 | circle-rotate-section [0→3200] · rotate 0→-360 · spring 1/300/60 · loop 48s rotate -360 |
| 15 · Circle-00 | circle-rotate-section [0→2400] · rotate 0→360 · spring 1/300/60 · loop 48s rotate 360 | circle-rotate-section [0→3200] · rotate 0→360 · spring 1/300/60 · loop 48s rotate 360 |
| 16 · About content | about-last [2000→2400] · opacity 1→0.8 · scale 1→0.8 · spring 1/300/60 | نفس القيم |
| 17 · About content | about-first #1 → about-00 #1 → about-01 #2 → about-02 #3 → about-03 #4 → about-04 #5 → about-last #1 | نفس القيم |

- تابلت · 14 · circle-rotate-section [0→3300] · rotate 0→-360 · spring 1/300/60 · loop 48s rotate -360
- شاشة واسعة · 14 · circle-rotate-section [0→2800] · rotate 0→-360 · spring 1/300/60 · loop 48s rotate -360
- تابلت · 15 · circle-rotate-section [0→3300] · rotate 0→360 · spring 1/300/60 · loop 48s rotate 360
- شاشة واسعة · 15 · circle-rotate-section [0→2800] · rotate 0→360 · spring 1/300/60 · loop 48s rotate 360

- تابلت · مدة كل خطوة قراءة تساوي ارتفاع الشاشة. عند ارتفاع 700 تكون حركة الطبقة 16 بين 3499 و4199 بكسل.

## [تجمّع المميزات](http://127.0.0.1:5186/reify.html#features) · features

يختفي العنوان وتقترب خمس بطاقات من أماكنها من اتجاهات مختلفة. المجسمات تطفو والموجة تنكمش داخل البطاقة.

Features Section · 11 طبقة

| الرقم والعنصر | ديسكتوب | موبايل |
|---|---|---|
| 18 · Heading | features-hero-background-00 [0→1260] · opacity 1→0 · scale 1→0.9 · spring 1/300/60 | features-hero-background-00 [0→700] · opacity 1→0 · scale 1→0.9 · spring 1/300/60 |
| 19 · Features | features-blank [1820→2520] · opacity 1→0.5 · spring 1/300/60 | — |
| 20 · Left Card | features-cards-00 [1260→1820] · x -48→0 · y -48→0 · spring 1/300/60 | — |
| 21 · Midle Card | features-cards-00 [1260→1820] · y -48→0 · spring 1/300/60 | — |
| 22 · Ball_001 | features-cards-00 [1260→1820] · y 48→0 · spring 1/300/60 · mirror 8s y 24 | mirror 8s y 24 |
| 23 · Right Card | features-cards-00 [1260→1820] · x 48→0 · y -48→0 · spring 1/300/60 | — |
| 24 · $3D_wave_001 | features-cards-00 [1260→1820] · scale 1.6→1 · x -120→0 · spring 1/300/60 | features-cards-00 [700→2284] · scale 1.6→1 · x -120→0 · spring 1/300/60 |
| 25 · Left Card | features-cards-00 [1260→1820] · x -48→0 · y 48→0 · spring 1/300/60 | — |
| 26 · Ball_001 | features-cards-00 [1260→1820] · x 48→0 · y -48→0 · spring 1/300/60 · mirror 8s y 24 | features-cards-00 [700→2284] · x 48→0 · y -48→0 · spring 1/300/60 · mirror 8s y 24 |
| 27 · Right Card | features-cards-00 [1260→1820] · x 48→0 · y 48→0 · spring 1/300/60 | — |
| 28 · Ball_001 | features-cards-00 [1260→1820] · x -48→0 · y -48→0 · spring 1/300/60 · mirror 8s y 24 | mirror 8s y 24 |

- تابلت · 18 · مثل الموبايل
- تابلت · 19 · features-blank [1260→1960] · opacity 1→0.5 · spring 1/300/60
- تابلت · 20 · features-cards-00 [350→910] · x -48→0 · y -48→0 · spring 1/300/60
- تابلت · 21 · features-cards-00 [350→910] · y -48→0 · spring 1/300/60
- تابلت · 22 · features-cards-00 [350→910] · y 48→0 · spring 1/300/60 · mirror 8s y 36
- تابلت · 23 · features-cards-00 [350→910] · x 48→0 · y -48→0 · spring 1/300/60
- تابلت · 24 · features-cards-00 [350→910] · scale 1.6→1 · x -120→0 · spring 1/300/60
- تابلت · 25 · features-cards-00 [350→910] · x -48→0 · y 48→0 · spring 1/300/60
- تابلت · 26 · features-cards-00 [350→910] · x 48→0 · y -48→0 · spring 1/300/60 · mirror 8s y 36
- تابلت · 27 · features-cards-00 [350→910] · x 48→0 · y 48→0 · spring 1/300/60
- تابلت · 28 · features-cards-00 [350→910] · x -48→0 · y -48→0 · spring 1/300/60 · mirror 8s y 36

## [المجسّم والخطوط](http://127.0.0.1:5186/reify.html#budget) · budget

تكبر الكرة وتظهر ثلاثة أزواج من الخطوط والبطاقات بالتتابع. تنكمش الخطوط عند ظهور كل زوج ثم يصغر المجسم.

Budgeting Tools Section · 27 طبقة

| الرقم والعنصر | ديسكتوب | موبايل |
|---|---|---|
| 29 · Heading | budgeting-tools-background-01 [0→1260] · opacity 1→0 · scale 1→0.9 · spring 1/300/60 | budgeting-tools-background-01 [0→1400] · opacity 1→0 · scale 1→0.9 · spring 1/300/60 |
| 30 · 3D element Stack | 3D Budgeting Tools [1260→1820] · scale 0.8→1 · spring 1/300/60 | — |
| 31 · 3D-Element | Budgeting Scale Down [3080→4200] · scale 1→0.8 · spring 1/300/60 | 3D Budgeting Tools [1400→2100] · y 120→-120 · spring 1/300/60 |
| 32 · 3D-element-03 | mirror 8s rotate 5 y 24 | mirror 8s rotate 5 |
| 33 · Expense Tracking | — | نفس القيم |
| 34 · Line | budgeting-card-01 [2520→2590] · opacity 1→0 · scale 1→0 · spring 1/300/60 | budgeting-card-01 [3150→3850] · opacity 1→0 · scale 1→0 · spring 1/300/60 |
| 35 · Line | budgeting-line-01 [2170→2520] · opacity 0→1 · x 100→0 · spring 1/300/60 | budgeting-line-01 [2450→3150] · opacity 0→1 · x 100→0 · spring 1/300/60 |
| 36 · Expense Tracking | budgeting-card-01 [2520→2590] · opacity 0→1 · scale 0.5→1 · spring 1/300/60 | — |
| 37 · Goal Setting | — | نفس القيم |
| 38 · Line | budgeting-card-01 [2520→2590] · opacity 1→0 · scale 1→0 · spring 1/300/60 | budgeting-card-01 [3150→3850] · opacity 1→0 · scale 1→0 · spring 1/300/60 |
| 39 · Line | budgeting-line-01 [2170→2520] · opacity 0→1 · x -100→0 · spring 1/300/60 | budgeting-line-01 [2450→3150] · opacity 0→1 · x -100→0 · spring 1/300/60 |
| 40 · Goal Setting | budgeting-card-01 [2520→2590] · opacity 0→1 · scale 0.5→1 · spring 1/300/60 | — |
| 41 · Smart Budget Planner | — | نفس القيم |
| 42 · Line | budgeting-card-02 [2940→3010] · opacity 1→0 · scale 1→0 · spring 1/300/60 | budgeting-card-02 [4550→5250] · opacity 1→0 · scale 1→0 · spring 1/300/60 |
| 43 · Line | budgeting-line-02 [2590→2940] · opacity 0→1 · x 100→0 · spring 1/300/60 | budgeting-line-02 [3850→4550] · opacity 0→1 · x 100→0 · spring 1/300/60 |
| 44 · Smart Budget Planner | budgeting-card-02 [2940→3010] · opacity 0→1 · scale 0.5→1 · spring 1/300/60 | — |
| 45 · Transaction Categorization | — | نفس القيم |
| 46 · Line | budgeting-card-02 [2940→3010] · opacity 1→0 · scale 1→0 · spring 1/300/60 | budgeting-card-02 [4550→5250] · opacity 1→0 · scale 1→0 · spring 1/300/60 |
| 47 · Line | budgeting-line-02 [2590→2940] · opacity 0→1 · x -100→0 · spring 1/300/60 | budgeting-line-02 [3850→4550] · opacity 0→1 · x -100→0 · spring 1/300/60 |
| 48 · Goal Setting | budgeting-card-02 [2940→3010] · opacity 0→1 · scale 0.5→1 · spring 1/300/60 | — |
| 49 · Financial Insights | — | نفس القيم |
| 50 · Line | budgeting-card-03 [3360→3430] · opacity 1→0 · scale 1→0 · spring 1/300/60 | budgeting-card-03 [5950→6650] · opacity 1→0 · scale 1→0 · spring 1/300/60 |
| 51 · Line | budgeting-line-03 [3010→3360] · opacity 0→1 · x 100→0 · spring 1/300/60 | budgeting-line-03 [5250→5950] · opacity 0→1 · x 100→0 · spring 1/300/60 |
| 52 · Financial Insights | budgeting-card-03 [3360→3430] · opacity 0→1 · scale 0.5→1 · spring 1/300/60 | — |
| 53 · Line | budgeting-card-03 [3360→3430] · opacity 1→0 · scale 1→0 · spring 1/300/60 | budgeting-card-03 [5950→6650] · opacity 1→0 · scale 1→0 · spring 1/300/60 |
| 54 · Line | budgeting-line-03 [3010→3360] · opacity 0→1 · x -100→0 · spring 1/300/60 | budgeting-line-03 [5250→5950] · opacity 0→1 · x -100→0 · spring 1/300/60 |
| 55 · Budget Alerts | budgeting-card-03 [3360→3430] · opacity 0→1 · scale 0.5→1 · spring 1/300/60 | — |

- تابلت · 29 · budgeting-tools-background-01 [0→700] · opacity 1→0 · scale 1→0.9 · spring 1/300/60
- تابلت · 30 · مثل الموبايل
- تابلت · 31 · Budgeting Scale Down [4550→5670] · scale 1→0.8 · spring 1/300/60
- تابلت · 32 · Budgeting Scale Down [4550→5670] · opacity 1→0.6 · scale 1→0.8 · spring 1/300/60 · mirror 8s rotate 5 y 24
- تابلت · 33 · budgeting-line-01 [1260→1960] · opacity 1→0 · spring 1/300/60
- تابلت · 34 · budgeting-card-01 [1960→2660] · opacity 1→0 · scale 1→0 · spring 1/300/60
- تابلت · 35 · budgeting-line-01 [1260→1960] · opacity 0→1 · x 100→0 · spring 1/300/60
- تابلت · 36 · مثل الموبايل
- تابلت · 37 · budgeting-card-01 [1960→2660] · opacity 1→0 · spring 1/300/60
- تابلت · 38 · budgeting-card-01 [1960→2660] · opacity 1→0 · scale 1→0 · spring 1/300/60
- تابلت · 39 · budgeting-line-01 [1260→1960] · opacity 0→1 · x -100→0 · spring 1/300/60
- تابلت · 40 · مثل الموبايل
- تابلت · 41 · budgeting-line-02 [2660→3360] · opacity 1→0 · spring 1/300/60
- تابلت · 42 · budgeting-card-02 [3360→4060] · opacity 1→0 · scale 1→0 · spring 1/300/60
- تابلت · 43 · budgeting-line-02 [2660→3360] · opacity 0→1 · x 100→0 · spring 1/300/60
- تابلت · 44 · مثل الموبايل
- تابلت · 45 · budgeting-card-02 [3360→4060] · opacity 1→0 · spring 1/300/60
- تابلت · 46 · budgeting-card-02 [3360→4060] · opacity 1→0 · scale 1→0 · spring 1/300/60
- تابلت · 47 · budgeting-line-02 [2660→3360] · opacity 0→1 · x -100→0 · spring 1/300/60
- تابلت · 48 · مثل الموبايل
- تابلت · 49 · budgeting-line-03 [4060→4760] · opacity 1→0 · spring 1/300/60
- تابلت · 50 · budgeting-card-03 [4760→4900] · opacity 1→0 · scale 1→0 · spring 1/300/60
- تابلت · 51 · budgeting-line-03 [4060→4760] · opacity 0→1 · x 100→0 · spring 1/300/60
- تابلت · 52 · مثل الموبايل
- تابلت · 53 · budgeting-card-03 [4760→4900] · opacity 1→0 · scale 1→0 · spring 1/300/60
- تابلت · 54 · budgeting-line-03 [4060→4760] · opacity 0→1 · x -100→0 · spring 1/300/60
- تابلت · 55 · مثل الموبايل

## [بوابة الأدوات](http://127.0.0.1:5186/reify.html#tools) · tools

الدرع يصغر ويضيء. ينفتح الخطان من المنتصف ويظهر النص. ثماني أيقونات تدور حوله وتعكس دورانها لتظل مستقيمة. الرجوع يقفل البوابة.

Security Section · 18 طبقة

| الرقم والعنصر | ديسكتوب | موبايل |
|---|---|---|
| 56 · Heading | security-background-01 [0→700] · opacity 1→0 · scale 1→0.9 · spring 1/300/60 | نفس القيم |
| 57 · Behind Shield | open-walls-00 [1547→1554] · opacity 0→1 · scale 0.8→1 · spring 1/300/60 | open-walls-00 [1547→1548] · opacity 0→1 · scale 0.8→1 · spring 1/300/60 |
| 58 · Security Icons Rotation | open-walls-01 [1554→2954] · rotate 0→90 · loop 120s rotate 360 | open-walls-01 [1548→3648] · rotate 0→90 · loop 120s rotate 360 |
| 59 · Fingerprint | open-walls-01 [1554→2954] · rotate 0→-90 · loop 120s rotate -360 | open-walls-01 [1548→3648] · rotate 0→-90 · loop 120s rotate -360 |
| 60 · Shield | open-walls-01 [1554→2954] · rotate 0→-90 · loop 120s rotate -360 | open-walls-01 [1548→3648] · rotate 0→-90 · loop 120s rotate -360 |
| 61 · Vault | open-walls-01 [1554→2954] · rotate 0→-90 · loop 120s rotate -360 | open-walls-01 [1548→3648] · rotate 0→-90 · loop 120s rotate -360 |
| 62 · Lock Simple | open-walls-01 [1554→2954] · rotate 0→-90 · loop 120s rotate -360 | open-walls-01 [1548→3648] · rotate 0→-90 · loop 120s rotate -360 |
| 63 · Password | open-walls-01 [1554→2954] · rotate 0→-90 · loop 120s rotate -360 | open-walls-01 [1548→3648] · rotate 0→-90 · loop 120s rotate -360 |
| 64 · Key | open-walls-01 [1554→2954] · rotate 0→-90 · loop 120s rotate -360 | open-walls-01 [1548→3648] · rotate 0→-90 · loop 120s rotate -360 |
| 65 · Wall | open-walls-01 [1554→2954] · rotate 0→-90 · loop 120s rotate -360 | open-walls-01 [1548→3648] · rotate 0→-90 · loop 120s rotate -360 |
| 66 · User Focus | open-walls-01 [1554→2954] · rotate 0→-90 · loop 120s rotate -360 | open-walls-01 [1548→3648] · rotate 0→-90 · loop 120s rotate -360 |
| 67 · Left Side | open-walls-01 [1554→2954] · x 0→-1200 · spring 1/300/60 | open-walls-01 [1548→3648] · x 0→-820 · spring 1/300/60 |
| 68 · Line | shield-00 [350→770] · scale 0.5→1 · spring 1/300/60 | نفس القيم |
| 69 · Shield-000-0 | shield-000 [1120→1190] · scale 1→1.1 | نفس القيم |
| 70 · Shield-00-0 | shield-00 [350→770] · scale 2→1 · spring 1/300/60 | نفس القيم |
| 71 · Shield-fill | shield-fill [1190→1197] · opacity 0→1 | نفس القيم |
| 72 · Right Side | open-walls-01 [1554→2954] · x 0→1200 · spring 1/300/60 | open-walls-01 [1548→3648] · x 0→820 · spring 1/300/60 |
| 73 · Line | shield-00 [350→770] · scale 0.5→1 · spring 1/300/60 | نفس القيم |


## [الموجة وثلاث بطاقات](http://127.0.0.1:5186/reify.html#chart) · chart

ينكشف الرسم من اليسار. تدور المجسمات وتظهر البطاقات الثلاث بالتتابع فوق الموجة ثم يخفت الرسم.

Trading Section · 10 طبقة

| الرقم والعنصر | ديسكتوب | موبايل |
|---|---|---|
| 74 · Heading | trading-chart-00 [349→1049] · opacity 1→0 · scale 1→0.9 · spring 1/300/60 | نفس القيم |
| 75 · Chart | trading-outro [1049→2169] · opacity 1→0.2 | نفس القيم |
| 76 · Chart Reveal | trading-chart-00 [699→1399] · x 0→2400 · spring 1/300/60 | نفس القيم |
| 77 · Cards Stack | trading-outro [1049→2169] · spring 1/300/60 | نفس القيم |
| 78 · Stocks Stack | trading-chart-1 [874→1049] · opacity 0→1 · scale 0.5→1 · spring 1/300/60 | نفس القيم |
| 79 · $3D_element_01 | trading-chart-1 [874→1049] · rotate 240→0 · scale 0.5→1 · y 240→0 · spring 1/300/60 · mirror 8s rotate 5 y -24 | نفس القيم |
| 80 · Commodities Stack | trading-chart-2 [1049→1224] · opacity 0→1 · scale 0.5→1 · spring 1/300/60 | نفس القيم |
| 81 · $3D_element_02 | trading-chart-1 [874→1049] · rotate 240→0 · scale 0.5→1 · y 240→0 · spring 1/300/60 · mirror 7s rotate 5 y -24 | نفس القيم |
| 82 · Crypto Stack | trading-chart-3 [1224→1399] · opacity 0→1 · scale 0.5→1 · spring 1/300/60 | نفس القيم |
| 83 · $3D_element_03 | trading-chart-1 [874→1049] · rotate 240→0 · scale 0.5→1 · y 240→0 · spring 1/300/60 · mirror 9s rotate 5 y -24 | نفس القيم |


## [شبكة الشعارات](http://127.0.0.1:5186/reify.html#logos) · logos

خطان أفقيان وخطان رأسيان يظهرون في المركز ثم يتباعدون، وتكبر الشعارات الستة داخل الشبكة.

Clients Section · 11 طبقة

| الرقم والعنصر | ديسكتوب | موبايل |
|---|---|---|
| 84 · Heading | clients-background [0→700] · opacity 1→0 · scale 1→0.9 · spring 1/300/60 | نفس القيم |
| 85 · Content | clients-outro [1750→2450] · opacity 1→0.9 · scale 1→0.9 · spring 1/300/60 | نفس القيم |
| 86 · Clients Logos | clients-reveal [1400→1750] · opacity 0→1 · scale 0.4→1 · spring 1/300/60 | نفس القيم |
| 87 · Line-Vertical-Left | moving-lines [1050→1750] · x 0→-600 · spring 1/300/60 | moving-lines [1050→1750] · x 0→-140 · spring 1/300/60 |
| 88 · Line | clients-background-lines [525→700] · opacity 0→1 · scale 0.2→1 · spring 1/300/60 | نفس القيم |
| 89 · Line-Vertical-Right | moving-lines [1050→1750] · x 0→600 · spring 1/300/60 | moving-lines [1050→1750] · x 0→140 · spring 1/300/60 |
| 90 · Line | clients-background-lines [525→700] · opacity 0→1 · scale 0.2→1 · spring 1/300/60 | نفس القيم |
| 91 · Line-Horizontal-Top | moving-lines [1050→1750] · y 0→-300 · spring 1/300/60 | moving-lines [1050→1750] · y 0→-324 · spring 1/300/60 |
| 92 · Line | clients-background-lines [525→700] · opacity 0→1 · scale 0.2→1 · spring 1/300/60 | نفس القيم |
| 93 · Line-Horizontal-Bottom | moving-lines [1050→1750] · y 0→300 · spring 1/300/60 | moving-lines [1050→1750] · y 0→420 · spring 1/300/60 |
| 94 · Line | clients-background-lines [525→700] · opacity 0→1 · scale 0.2→1 · spring 1/300/60 | نفس القيم |


## [شريط الآراء](http://127.0.0.1:5186/reify.html#reviews) · reviews

يتلاشى العنوان وينكشف الشريط المتحرك مع نزول الظل. مرّر المؤشر فوق الشريط لاختبار توقفه.

Testimonials Section · 3 طبقة

| الرقم والعنصر | ديسكتوب | موبايل |
|---|---|---|
| 95 · Heading | testimonials-tickers [0→350] · opacity 1→0 · scale 1→0.9 · spring 1/300/60 | testimonials-tickers [769→1889] · opacity 1→0 · scale 1→0.9 · spring 1/300/60 |
| 96 · Testimonials Section | testimonials-tickers [0→350] · opacity 0→1 · spring 1/300/60 | testimonials-tickers [769→1889] · opacity 0→1 · spring 1/300/60 |
| 97 · Shadow | ticker-shadow [350→1470] · y 0→1200 · spring 1/300/60 | ticker-shadow [1889→3009] · y 0→1200 · spring 1/300/60 |


## [تجميع شاشة الموبايل](http://127.0.0.1:5186/reify.html#phone) · phone

تدخل الصورة والأزرار والرصيد والعمليات من اتجاهات مختلفة. يصغر الجهاز ويرتفع، يتحرك الرسم، ثم تظهر أزرار التحميل.

App Section · 31 طبقة

| الرقم والعنصر | ديسكتوب | موبايل |
|---|---|---|
| 98 · Heading | app-background [0→700] · opacity 1→0 · scale 1→0.9 · spring 1/300/60 | نفس القيم |
| 99 · Phone Main | app-scroll-section-01 [735→1155] · scale 1→0.8 · y 0→-180 · spring 1/300/60 | — |
| 100 · Phone | — | app-background [0→700] · scale 0.6→0.6 |
| 101 · App Screen Content | app-scroll-section-00 [700→735] · opacity 0→1 · spring 1/300/60 | نفس القيم |
| 102 · Profile | app-scroll-section-01 [735→1155] · opacity 0.5→1 · rotate -5→0 · scale 0.8→1 · x 70→0 · y -160→0 · spring 1/300/60 | نفس القيم |
| 103 · Search | app-scroll-section-01 [735→1155] · opacity 0.8→1 · rotate 25→0 · scale 0.8→1 · x 180→0 · y -20→0 · spring 1/300/60 | نفس القيم |
| 104 · QR | app-scroll-section-01 [735→1155] · opacity 0.8→1 · rotate -35→0 · scale 0.8→1 · x 160→0 · y 20→0 · spring 1/300/60 | نفس القيم |
| 105 · Bell | app-scroll-section-01 [735→1155] · opacity 0.8→1 · rotate 30→0 · scale 0.8→1 · x 100→0 · y -80→0 · spring 1/300/60 | نفس القيم |
| 106 · Wallet | app-scroll-section-01 [735→1155] · opacity 0.5→1 · rotate -10→0 · scale 0.6→1 · x -120→0 · spring 1/300/60 | نفس القيم |
| 107 · Stocks | app-scroll-section-01 [735→1155] · opacity 0.5→1 · rotate -5→0 · scale 0.6→1 · x 320→0 · y 50→0 · spring 1/300/60 | نفس القيم |
| 108 · Crypto | app-scroll-section-01 [735→1155] · opacity 0.5→1 · rotate 5→0 · scale 0.6→1 · x 220→0 · y 90→0 · spring 1/300/60 | نفس القيم |
| 109 · News | app-scroll-section-01 [735→1155] · opacity 0.5→1 · rotate -10→0 · scale 0.6→1 · x 160→0 · y 110→0 · spring 1/300/60 | نفس القيم |
| 110 · Ballance Card | app-scroll-section-01 [735→1155] · opacity 0.5→1 · rotate 5→0 · scale 0.6→1 · x -360→0 · spring 1/300/60 | نفس القيم |
| 111 · Chart stack | app-scroll-section-02 [1155→1295] · x 0→-68 · spring 1/300/60 | نفس القيم |
| 112 · Add | app-scroll-section-01 [735→1155] · opacity 0.5→1 · rotate -5→0 · scale 0.6→1 · x -140→0 · y -10→0 · spring 1/300/60 | نفس القيم |
| 113 · Send | app-scroll-section-01 [735→1155] · opacity 0.5→1 · rotate -10→0 · scale 0.6→1 · x 280→0 · y -20→0 · spring 1/300/60 | نفس القيم |
| 114 · More | app-scroll-section-01 [735→1155] · opacity 0.5→1 · rotate 10→0 · scale 0.6→1 · x 230→0 · y -60→0 · spring 1/300/60 | نفس القيم |
| 115 · Transactions Heading | app-scroll-section-01 [735→1155] · opacity 0.5→1 · rotate 10→0 · scale 0.6→1 · x -160→0 · y 30→0 · spring 1/300/60 | نفس القيم |
| 116 · View All | app-scroll-section-01 [735→1155] · opacity 0.5→1 · rotate -10→0 · scale 0.6→1 · x 150→0 · y 20→0 · spring 1/300/60 | نفس القيم |
| 117 · Operation | app-scroll-section-01 [735→1155] · opacity 0.5→1 · rotate -5→0 · scale 0.6→1 · x -240→0 · y 30→0 · spring 1/300/60 | نفس القيم |
| 118 · Amount | app-scroll-section-01 [735→1155] · opacity 0.5→1 · rotate 10→0 · scale 0.6→1 · x 160→0 · y 30→0 · spring 1/300/60 | نفس القيم |
| 119 · Operation | app-scroll-section-01 [735→1155] · opacity 0.5→1 · rotate 10→0 · scale 0.6→1 · x -180→0 · y 45→0 · spring 1/300/60 | نفس القيم |
| 120 · Amount | app-scroll-section-01 [735→1155] · opacity 0.5→1 · rotate -10→0 · scale 0.6→1 · x 200→0 · spring 1/300/60 | نفس القيم |
| 121 · Operation | app-scroll-section-01 [735→1155] · opacity 0.5→1 · rotate -10→0 · scale 0.6→1 · x -200→0 · y 60→0 · spring 1/300/60 | نفس القيم |
| 122 · Amount | app-scroll-section-01 [735→1155] · opacity 0.5→1 · rotate 5→0 · scale 0.6→1 · x 140→0 · y 50→0 · spring 1/300/60 | نفس القيم |
| 123 · Iphone 15 - Botom Bar | app-scroll-section-01 [735→1155] · opacity 0.5→1 · rotate -5→0 · scale 0.8→1 · y 120→0 · spring 1/300/60 | نفس القيم |
| 124 · Phone | app-scroll-section-00 [700→735] · opacity 1→0 · spring 1/300/60 | نفس القيم |
| 125 · Download Buttons | app-scroll-download [1575→1610] · opacity 0→1 · scale 0.9→1 · spring 1/300/60 | نفس القيم |
| 126 · App Store | app-scroll-download [1575→1610] · opacity 0→1 · scale 0.9→1 · spring 1/300/60 | نفس القيم |
| 127 · Google Play | app-scroll-download [1575→1610] · opacity 0→1 · scale 0.9→1 · spring 1/300/60 | نفس القيم |
| 128 · Download | app-scroll-download [1575→1610] · opacity 0→1 · scale 0.9→1 · spring 1/300/60 | نفس القيم |


## [ظهور الفوتر](http://127.0.0.1:5186/reify.html#footer) · footer

ترتفع الموجة ويكبر المحتوى وتظهر عناصر الاشتراك والروابط معاً. الموجة الداخلية تستقيم عند دخولها.

Footer · 5 طبقة

| الرقم والعنصر | ديسكتوب | موبايل |
|---|---|---|
| 129 · wave-graphic-element-01 | footer-reveal-elements [0→350] · opacity 0→1 · y 240→0 · spring 1/300/60 | footer-reveal-elements [0→1] · opacity 0→1 · y 240→0 · spring 1/300/60 |
| 130 · Content | footer-reveal-elements [350→700] · opacity 0→1 · scale 0.5→1 · spring 1/300/60 | footer-reveal-elements [350→351] · opacity 0→1 · scale 0.5→1 · spring 1/300/60 |
| 131 · Midle Content | footer-reveal-elements [350→700] · opacity 0→1 · scale 0.5→1 · spring 1/300/60 | footer-reveal-elements [350→351] · opacity 0→1 · scale 0.5→1 · spring 1/300/60 |
| 132 · $3D_wave_001 | 50% in view · rotate 5→0 · scale 1.2→1 · spring 1/100/30 | نفس القيم |
| 133 · Content | footer-reveal-elements [350→700] · opacity 0→1 · scale 0.5→1 · spring 1/300/60 | footer-reveal-elements [350→351] · opacity 0→1 · scale 0.5→1 · spring 1/300/60 |


## تركيب مشهد لاحقًا

اربط عناصر التصميم بأرقام data-track مع الحفاظ على تداخل الآباء والأبناء في [الأمثلة](../../../src/anim/reify/examples.js). ثبّت الحاوية الداخلية بطول الشاشة واجعل ارتفاع القسم الخارجي مساويًا لارتفاع الشاشة زائد layout.end. مرّر مسافة السكرول من بداية القسم، والوقت والفاصل بين الإطارات بالثواني. أعد القياس عند تغيير الأبعاد. عند القفز مباشرة لموضع محدد مرّر null للفاصل.

```js
import { createScene } from './src/anim/reify/player.js';
const player = createScene(stage, 'tools');
const layout = player.resize(stage.clientWidth, stage.clientHeight);
player.seek(layout.end * 0.5, 0, null);
// On unmount
player.destroy();
```

التشغيل المحلي عبر `npm run dev -- --port 5186`. ملفات المشغل والمعاينة داخل src/anim/reify. اختبارات الرجوع والحركة والمقاسات في tests/reify-motion.test.js.
