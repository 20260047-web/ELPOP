/* ===== إعدادات اللعبة ===== */
const WIN_SCORE = 10;       // أول واحد يوصل لـ 10 يكسب
const POINTS = 2;           // كل إجابة صح = نقطتين
const TIMER_SECONDS = 30;   // وقت السؤال

/* ===== الكروت: عدّل أو زوّد براحتك ===== */
const QUESTIONS = [
  { q: "ما هي عاصمة أستراليا؟", a: "كانبرا" },
  { q: "كم عدد أضلاع المسدس؟", a: "6" },
  { q: "ما هو أكبر كوكب في المجموعة الشمسية؟", a: "المشتري" },
  { q: "من هو مخترع المصباح الكهربائي؟", a: "توماس إديسون" },
  { q: "ما هو أطول نهر في أفريقيا؟", a: "نهر النيل" },
  { q: "كم عدد لاعبي فريق كرة القدم داخل الملعب؟", a: "11 لاعب" },
  { q: "ما هو أسرع حيوان بري؟", a: "الفهد" },
  { q: "في أي عام قامت ثورة يوليو في مصر؟", a: "1952" },
  { q: "ما هي أصغر قارة في العالم؟", a: "أستراليا" },
  { q: "ما هو العنصر الكيميائي الذي رمزه Au؟", a: "الذهب" },
  { q: "كم يوم في السنة الكبيسة؟", a: "366 يوم" },
  { q: "ما هو أكبر محيط في العالم؟", a: "المحيط الهادئ" },
  { q: "من رسم لوحة الموناليزا؟", a: "ليوناردو دا فينشي" },
  { q: "ما هي عاصمة اليابان؟", a: "طوكيو" },
  { q: "كم عدد ألوان قوس قزح؟", a: "7 ألوان" },
  { q: "ما هو الحيوان الملقب بسفينة الصحراء؟", a: "الجمل" },
  { q: "كم ثانية في الساعة الواحدة؟", a: "3600 ثانية" },
  { q: "أي دولة فازت بكأس العالم 2022؟", a: "الأرجنتين" },
  { q: "ما هو أكبر عضو في جسم الإنسان؟", a: "الجلد" },
  { q: "ما هو الغاز الذي نتنفسه ونحتاجه للحياة؟", a: "الأكسجين" },
  { q: "كم عدد سور القرآن الكريم؟", a: "114 سورة" },
  { q: "ما هي أصغر دولة في العالم مساحةً؟", a: "الفاتيكان" },
  { q: "من هو الملقب بأمير الشعراء؟", a: "أحمد شوقي" },
  { q: "كم ناتج 12 × 12؟", a: "144" },
  { q: "ما هو أعلى جبل في العالم؟", a: "إيفرست" },
  { q: "كم عدد عظام جسم الإنسان البالغ؟", a: "206 عظمة" },
  { q: "ما هي عاصمة المغرب؟", a: "الرباط" },
  { q: "ما هو أقرب كوكب إلى الشمس؟", a: "عطارد" },
  { q: "كم عدد قلوب الأخطبوط؟", a: "3 قلوب" },
  { q: "ما هي عاصمة كندا؟", a: "أوتاوا" },
  { q: "ما هي عاصمة البرازيل؟", a: "برازيليا" },
  { q: "ما هي عاصمة تركيا؟", a: "أنقرة" },
  { q: "ما هي عاصمة السعودية؟", a: "الرياض" },
  { q: "ما هي عاصمة الجزائر؟", a: "الجزائر" },
  { q: "ما هي عاصمة الأردن؟", a: "عمّان" },
  { q: "ما هي عاصمة ألمانيا؟", a: "برلين" },
  { q: "ما هي عاصمة إيطاليا؟", a: "روما" },
  { q: "ما هي عاصمة إسبانيا؟", a: "مدريد" },
  { q: "ما هي عاصمة الإمارات؟", a: "أبوظبي" },
  { q: "ما هي عاصمة العراق؟", a: "بغداد" },
  { q: "ما هي عاصمة السودان؟", a: "الخرطوم" },
  { q: "ما هي عاصمة لبنان؟", a: "بيروت" },
  { q: "ما هي أكبر دولة في العالم مساحةً؟", a: "روسيا" },
  { q: "ما هي أكبر قارة في العالم؟", a: "آسيا" },
  { q: "ما هي أكبر صحراء حارة في العالم؟", a: "الصحراء الكبرى" },
  { q: "ما هي أكبر دولة عربية مساحةً؟", a: "الجزائر" },
  { q: "أي دولة تُلقّب بأرض الشمس المشرقة؟", a: "اليابان" },
  { q: "في أي دولة يقع برج إيفل؟", a: "فرنسا" },
  { q: "في أي دولة يقع برج بيزا المائل؟", a: "إيطاليا" },
  { q: "كم عدد القارات في العالم؟", a: "7 قارات" },
  { q: "ما هي المدينة التي تُلقّب بمدينة الضباب؟", a: "لندن" },
  { q: "ما هي المدينة التي تُلقّب بمدينة النور؟", a: "باريس" },
  { q: "ما هو الكوكب الأحمر؟", a: "المريخ" },
  { q: "أي كوكب مشهور بحلقاته؟", a: "زحل" },
  { q: "ما هو الغاز الأكثر وجودًا في الهواء الذي نتنفسه؟", a: "النيتروجين" },
  { q: "عند أي درجة مئوية يغلي الماء؟", a: "100 درجة" },
  { q: "ما هو الرمز الكيميائي للماء؟", a: "H2O" },
  { q: "كم عدد أسنان الإنسان البالغ؟", a: "32 سنًّا" },
  { q: "ما هو أكبر حيوان في العالم؟", a: "الحوت الأزرق" },
  { q: "ما هي وحدة قياس القوة؟", a: "النيوتن" },
  { q: "كم عدد كواكب المجموعة الشمسية؟", a: "8 كواكب" },
  { q: "ما هو المعدن الذي يكون سائلًا في درجة حرارة الغرفة؟", a: "الزئبق" },
  { q: "ما هو العنصر الذي رمزه Fe؟", a: "الحديد" },
  { q: "ما هي أصلب مادة طبيعية؟", a: "الألماس" },
  { q: "من هو العالم الذي اكتشف الجاذبية؟", a: "إسحاق نيوتن" },
  { q: "من هو صاحب نظرية النسبية؟", a: "ألبرت أينشتاين" },
  { q: "ما هو الحيوان الملقّب بملك الغابة؟", a: "الأسد" },
  { q: "ما هو الطائر الذي لا يطير ويعيش في القطب الجنوبي؟", a: "البطريق" },
  { q: "من هو أول رئيس لمصر؟", a: "محمد نجيب" },
  { q: "من بنى الهرم الأكبر في الجيزة؟", a: "الملك خوفو" },
  { q: "أي فرعون اكتُشفت مقبرته كاملة عام 1922؟", a: "توت عنخ آمون" },
  { q: "ما هي لغة الكتابة عند قدماء المصريين؟", a: "الهيروغليفية" },
  { q: "في أي عام بدأت الحرب العالمية الأولى؟", a: "1914" },
  { q: "في أي عام انتهت الحرب العالمية الثانية؟", a: "1945" },
  { q: "من هو أول إنسان مشى على سطح القمر؟", a: "نيل أرمسترونج" },
  { q: "في أي عام قامت ثورة 25 يناير؟", a: "2011" },
  { q: "في أي عام كانت حرب أكتوبر؟", a: "1973" },
  { q: "في أي عام افتُتحت قناة السويس؟", a: "1869" },
  { q: "كم عدد لاعبي فريق كرة السلة داخل الملعب؟", a: "5 لاعبين" },
  { q: "كم دقيقة مدة المباراة الرسمية في كرة القدم؟", a: "90 دقيقة" },
  { q: "كم حلقة في شعار الألعاب الأولمبية؟", a: "5 حلقات" },
  { q: "في أي دولة أقيمت أول دورة ألعاب أولمبية حديثة عام 1896؟", a: "اليونان" },
  { q: "من هو اللاعب المصري الملقّب بالفرعون المصري؟", a: "محمد صلاح" },
  { q: "كم عدد لاعبي فريق كرة اليد داخل الملعب؟", a: "7 لاعبين" },
  { q: "كم مربعًا في رقعة الشطرنج؟", a: "64 مربعًا" },
  { q: "كم قطعة مع كل لاعب في بداية الشطرنج؟", a: "16 قطعة" },
  { q: "كم عدد حروف اللغة العربية؟", a: "28 حرفًا" },
  { q: "ما هي اللغة الرسمية في البرازيل؟", a: "البرتغالية" },
  { q: "كم دقيقة في اليوم الواحد؟", a: "1440 دقيقة" },
  { q: "كم ناتج 15 × 15؟", a: "225" },
  { q: "كم ناتج 7 × 8؟", a: "56" },
  { q: "ما هو الجذر التربيعي للعدد 144؟", a: "12" },
  { q: "كم وجهًا للمكعب؟", a: "6 أوجه" },
  { q: "كم مجموع زوايا المثلث؟", a: "180 درجة" },
  { q: "كم عدد أركان الإسلام؟", a: "5 أركان" },
  { q: "ما هي أطول سورة في القرآن الكريم؟", a: "سورة البقرة" },
  { q: "ما هي أقصر سورة في القرآن الكريم؟", a: "سورة الكوثر" },
  { q: "من هو النبي الذي ابتلعه الحوت؟", a: "يونس عليه السلام" },
  { q: "ما هو الشهر الذي يصوم فيه المسلمون؟", a: "رمضان" },
  { q: "ما اسم الأسد في فيلم الأسد الملك؟", a: "سيمبا" },
  { q: "من هو مبتكر شخصية ميكي ماوس؟", a: "والت ديزني" },
  { q: "ما اسم كلب ميكي ماوس؟", a: "بلوتو" },
  { q: "ما اسم السبّاك الشهير بقبعته الحمراء في ألعاب الفيديو؟", a: "ماريو" },
  { q: "ما هو التطبيق الذي شعاره شبح أبيض على خلفية صفراء؟", a: "سناب شات" },
  { q: "أي شركة تصنع هاتف آيفون؟", a: "آبل" },
  { q: "ما هو الاسم الحقيقي للرجل العنكبوت؟", a: "بيتر باركر" }
];

const RIDDLES = [
  { q: "شيء كلما أخذت منه كبر، ما هو؟", a: "الحفرة" },
  { q: "له أسنان ولا يعض، ما هو؟", a: "المشط" },
  { q: "أمشي بلا أرجل وأبكي بلا عيون، ما أنا؟", a: "السحاب" },
  { q: "شيء يكتب ولا يقرأ، ما هو؟", a: "القلم" },
  { q: "ما الشيء الذي يسمع بلا أذن ويتكلم بلا لسان؟", a: "الصدى" },
  { q: "بيت ليس له أبواب ولا نوافذ، ما هو؟", a: "بيت الشعر" },
  { q: "ما هو الشيء الذي لا يمشي إلا بالضرب؟", a: "المسمار" },
  { q: "ما هو الشيء الذي له مفاتيح ولكنه لا يفتح أي باب؟", a: "البيانو أو لوحة المفاتيح" },
  { q: "ما هو الشيء الذي كلما جفّ ازداد بللًا؟", a: "المنشفة" },
  { q: "ما الشيء الذي يمكنك كسره دون أن تلمسه؟", a: "الوعد" },
  { q: "ما هو الشيء الذي له رقبة وليس له رأس؟", a: "الزجاجة" },
  { q: "ما هو الحرف الموجود في وسط كلمة باريس؟", a: "حرف الراء" },
  { q: "ما هو الشيء الذي يكون أمامك دائمًا ولا تستطيع رؤيته؟", a: "المستقبل" },
  { q: "عندي مدن بلا بيوت، وجبال بلا أشجار، وماء بلا أسماك، ما أنا؟", a: "الخريطة" },
  { q: "له أربع أرجل ولا يمشي، ما هو؟", a: "الكرسي أو الطاولة" },
  { q: "ما هو الشيء الذي يسافر حول العالم وهو ثابت في مكانه؟", a: "الطابع البريدي" },
  { q: "ما هو الشيء الذي كلما زاد نقص؟", a: "العمر" },
  { q: "ما هو الحرف الموجود في منتصف كلمة الشهر؟", a: "حرف الهاء" },
  { q: "ما هو الشيء الذي له عين واحدة ولا يرى؟", a: "الإبرة" },
  { q: "ما هو الشيء الذي يكون أخضر في الأرض، وأسود في السوق، وأحمر في البيت؟", a: "الشاي" },
  { q: "ما هو الشيء الذي ترميه عندما تحتاجه، وتجمعه عندما لا تحتاجه؟", a: "المرساة" },
  { q: "ما هو الشيء الذي إذا لمسته صاح؟", a: "الجرس" },
  { q: "ما هو الشيء الذي تملكه لكن الآخرين يستخدمونه أكثر منك؟", a: "اسمك" },
  { q: "ما هي الأشياء التي لا يمكن أن تأكلها في وجبة الإفطار؟", a: "الغداء والعشاء" },
  { q: "ما هو الشيء الذي يدخل الماء ولا يبتل؟", a: "الضوء" },
  { q: "ما هو الشيء الذي كلما زاد قلّ ما تراه؟", a: "الظلام" },
  { q: "ما هو الشيء الذي له وجه ولا يضحك، وله يدان ولا يصافح؟", a: "الساعة" },
  { q: "ما هو الشيء الذي ينكسر بمجرد أن تنطق اسمه؟", a: "الصمت" },
  { q: "ما هو الشيء الذي تسمعه ولا تراه؟", a: "الصوت" },
  { q: "ما هو الشيء الذي يزداد كلما تشاركته مع الآخرين؟", a: "السعادة" },
  { q: "ما هو الشيء الذي يقتله الناس وهو لا يموت؟", a: "الوقت" },
  { q: "ما هو الشيء الذي له أوراق وليس شجرة؟", a: "الكتاب" },
  { q: "ما هو الشيء الذي يأكل ولا يشبع، ويموت إذا شرب؟", a: "النار" },
  { q: "ما هو الشيء الذي له قلب ولا ينبض؟", a: "الخس" },
  { q: "ما هو الشيء الذي لا تستطيع استخدامه قبل أن تكسره؟", a: "البيضة" },
  { q: "ما هو الشيء الذي إذا نظرت إليه رأيت نفسك؟", a: "المرآة" },
  { q: "ما هو الشيء الذي تطرق عليه ولا يغضب؟", a: "الباب" },
  { q: "ما هو الشيء الذي يتبعك أينما ذهبت ويختفي في الظلام؟", a: "الظل" },
  { q: "ما هو الشيء الذي يذوب وهو يضيء للآخرين؟", a: "الشمعة" },
  { q: "كم مرة يمكنك أن تطرح العدد 5 من العدد 25؟", a: "مرة واحدة، لأن الناتج بعدها يصبح 20" },
  { q: "عندك 3 تفاحات وأخذت منها 2، كم تفاحة معك؟", a: "2، وهما اللتان أخذتهما" },
  { q: "ما هو الشيء الذي ليس له بداية ولا نهاية؟", a: "الدائرة" },
  { q: "ما هو الشيء الذي تمسكه دون أن تلمسه؟", a: "النَّفَس" },
  { q: "ما هو الشيء الذي لا تراه لكنه يحرك الأشجار؟", a: "الهواء" },
  { q: "ما هو الشيء الذي فيه ثقوب كثيرة ومع ذلك يحتفظ بالماء؟", a: "الإسفنجة" },
  { q: "ما هو الشيء الذي يربط بين ضفتين دون أن يتحرك؟", a: "الجسر" },
  { q: "ما هو الحيوان الذي ينام وعيناه مفتوحتان؟", a: "السمكة" },
  { q: "ما هي الأشياء المضيئة التي لا تراها في النهار؟", a: "النجوم" }
];

const HOKMS = [
  "قلّد صوت حيوان يختاره الفايز لمدة 10 ثواني.",
  "احكي موقف محرج حصل لك قبل كده.",
  "اتكلم بصوت طفل صغير لمدة دقيقة كاملة.",
  "اعمل 10 تمارين ضغط.",
  "مثّل مشهد درامي من فيلم، والباقي يخمّنوا اسم الفيلم.",
  "قلّد واحد من الموجودين، والباقي يخمّنوا مين.",
  "ارقص رقصة يختارها الفايز لمدة 20 ثانية.",
  "اتكلم بلهجة غير لهجتك لمدة 3 دقايق.",
  "قول حروف الأبجدية بالعكس من غير ما تغلط.",
  "اعمل إعلان تجاري لأي حاجة موجودة قدامك في 30 ثانية.",
  "مدح الفايز بقصيدة ارتجالية من 4 جمل.",
  "امشي زي البطريق لحد آخر الأوضة وارجع.",
  "قول 5 حاجات حلوة في الفايز.",
  "اتكلم 30 ثانية من غير ما تقول كلمة \"أنا\".",
  "اعمل تعليق رياضي على واحد وهو بيعمل حاجة عادية.",
  "كن خادم الفايز لمدة 3 دقايق (جيب له مية وخدمه).",
  "غنّي أغنية بصوت أوبرا.",
  "اعمل أغرب وش تقدر عليه وخلّي الكل يصوّره.",
  "قول اسم 10 دول تبدأ بحرف يختاره الفايز في 20 ثانية.",
  "اتكلم وإنت ماسك مناخيرك لمدة دقيقة.",
  "اقرأ جملة يختارها الفايز بصوت مذيع نشرة أخبار.",
  "قلّد مشية واحد من الموجودين، والباقي يخمّنوا مين هو.",
  "اتكلم بالهمس لمدة دقيقة كاملة.",
  "غنّي مقطع من أي أغنية وإنت ماسك مكنسة أو أي حاجة مكان الميكروفون.",
  "احكي نكتة، ولو محدش ضحك احكي واحدة تانية.",
  "اشرح قصة فيلم معروف في 20 ثانية، والباقي يخمّنوا اسمه.",
  "مثّل إنك روبوت لمدة دقيقة، وكل ردودك بصوت آلي.",
  "قول اسم أكلة لكل حرف من حروف اسم الفايز.",
  "قف على رجل واحدة وعدّ من 1 لـ 20.",
  "اتكلم لمدة 30 ثانية وإنت مبتسم طول الوقت، ولو الابتسامة اختفت ابدأ من الأول.",
  "احكي آخر الأخبار للحيطة كأنها صاحبك المقرّب.",
  "مثّل مشهد بينك وبين الفايز: إنت زبون وهو بائع.",
  "تحرك لمدة 30 ثانية كأنك عجوز بيمشي ببطء.",
  "ارسم وش الفايز على ورقة وإنت مغمض عينيك، وورّيه للكل.",
  "اتكلم عن نفسك بصيغة الغايب لمدة 30 ثانية (هو بيحب.. هو بيعمل..).",
  "اعمل تحية رياضية مضحكة للفايز.",
  "قول جملة من اختيار الفايز بصوت شخصية كرتونية.",
  "علّق على واحد وهو بيشرب مية كأنك معلّق مباراة كرة قدم.",
  "اعمل أحزن وش عندك وقول أنا خسرت بإحساس درامي.",
  "اعمل خطبة قصيرة وإنت بتسلّم جايزة وهمية للفايز.",
  "قول جملة مشهورة من فيلم بإحساس مبالغ فيه.",
  "عدّ من 1 لـ 10 بالإنجليزي وبعدين بالعكس بأسرع ما تقدر.",
  "قلّد صوت مذيع إعلانات وقدّم الفايز كأنه منتج جديد.",
  "اتكلم 30 ثانية من غير ما تقول كلمة لا.",
  "اعمل صوت أي ماكينة (غسالة، سيارة، طيارة) والباقي يخمّنوا إيه هي.",
  "مثّل إنك بتطبخ أكلة معينة من غير كلام، والباقي يخمّنوا إيه هي.",
  "اعمل رقصة بطيئة جدًا كأنك في فيلم سينمائي لمدة 20 ثانية.",
  "قول أسماء 5 أفلام في 10 ثواني.",
  "اتكلم وإنت بتمثّل البكاء عشان فاتك الأتوبيس.",
  "ابدأ كل جملة تقولها بكلمة يا جماعة لمدة دقيقة."
];

/* ===== أدوات مساعدة ===== */
const $ = (id) => document.getElementById(id);

function h(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function show(id) {
  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
  $(id).classList.add("active");
  window.scrollTo(0, 0);
}

/* رموز الكروت وألوانها */
const SUITS = {
  q: { glyph: "♦", color: "var(--teal)" },
  r: { glyph: "♣", color: "var(--violet)" },
  h: { glyph: "♥", color: "var(--coral)" }
};
const UNIT_COLORS = ["var(--coral)", "var(--teal)", "var(--sun)", "var(--violet)", "var(--orange)"];

/* بناء كارت بالشكل الورقي: kind = q (سؤال) أو r (لغز) أو h (حكم) */
function makeCard(kind, label) {
  const s = SUITS[kind];
  const card = h("div", "pcard");
  card.style.setProperty("--c", s.color);
  card.appendChild(h("span", "corner tl", s.glyph));
  card.appendChild(h("span", "corner br", s.glyph));
  card.appendChild(h("span", "tag", label));
  return card;
}

/* ===== حالة اللعبة ===== */
const state = {
  mode: "solo",     // solo = فردي (كل واحد لنفسه) ، teams = فرق
  names: [],
  units: [],        // كل عنصر: { label, members, score, color }
  deck: [],
  hokmDeck: [],
  timer: null
};

/* ===== شاشة الترحيب ===== */
document.querySelectorAll(".fan-card").forEach((c) => {
  c.addEventListener("click", () => c.classList.toggle("flipped"));
});
$("ctaStart").addEventListener("click", () => show("screen-setup"));
$("backHome").addEventListener("click", () => show("screen-home"));

/* ===== شاشة الإعداد ===== */
function playerTotal() {
  if (state.mode === "solo") return parseInt($("soloCount").value, 10);
  return parseInt($("teamCount").value, 10) * parseInt($("teamSize").value, 10);
}

function renderNameInputs() {
  const box = $("nameInputs");
  const old = Array.from(box.querySelectorAll("input")).map((i) => i.value);
  box.replaceChildren();
  const total = playerTotal();
  for (let i = 0; i < total; i++) {
    const inp = h("input");
    inp.type = "text";
    inp.maxLength = 20;
    inp.placeholder = "اسم اللاعب " + (i + 1);
    inp.value = old[i] || "";
    box.appendChild(inp);
  }
}

document.querySelectorAll(".mode-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.mode = btn.dataset.mode;
    document.querySelectorAll(".mode-btn").forEach((b) => b.classList.toggle("active", b === btn));
    $("soloRow").classList.toggle("hidden", state.mode !== "solo");
    $("teamRow").classList.toggle("hidden", state.mode !== "teams");
    $("setupError").textContent = "";
    renderNameInputs();
  });
});

["soloCount", "teamCount", "teamSize"].forEach((id) => $(id).addEventListener("change", renderNameInputs));

$("startBtn").addEventListener("click", () => {
  const names = Array.from($("nameInputs").querySelectorAll("input")).map((i) => i.value.trim());
  if (names.some((n) => !n)) {
    $("setupError").textContent = "اكتب أسماء كل اللاعبين الأول.";
    return;
  }
  if (new Set(names).size !== names.length) {
    $("setupError").textContent = "في اسمين متكررين، غيّر واحد منهم.";
    return;
  }
  $("setupError").textContent = "";
  state.names = names;
  buildUnits();
  if (state.mode === "solo") {
    startGame();
  } else {
    renderDraw();
    show("screen-draw");
  }
});

/* بناء اللاعبين أو الفرق (القرعة العشوائية) */
function buildUnits() {
  if (state.mode === "solo") {
    state.units = state.names.map((n, i) => ({
      label: n, members: [n], score: 0, color: UNIT_COLORS[i % UNIT_COLORS.length]
    }));
  } else {
    const mixed = shuffle(state.names);
    state.units = [];
    const size = parseInt($("teamSize").value, 10);
    for (let i = 0; i < mixed.length; i += size) {
      const idx = i / size;
      state.units.push({
        label: "فريق " + (idx + 1),
        members: mixed.slice(i, i + size),
        score: 0,
        color: UNIT_COLORS[idx % UNIT_COLORS.length]
      });
    }
  }
}

/* ===== شاشة القرعة ===== */
function renderDraw() {
  const list = $("teamsList");
  list.replaceChildren();
  state.units.forEach((u, i) => {
    const c = h("div", "team-card");
    c.style.setProperty("--c", u.color);
    c.style.animationDelay = i * 0.18 + "s";
    c.appendChild(h("strong", "display", u.label));
    u.members.forEach((n) => c.appendChild(h("span", "chip", n)));
    list.appendChild(c);
  });
}

$("redrawBtn").addEventListener("click", () => {
  buildUnits();
  renderDraw();
});

$("playBtn").addEventListener("click", startGame);

/* ===== اللعب ===== */
function startGame() {
  state.deck = [];
  renderScoreboard();
  renderIdle();
  show("screen-game");
}

function renderScoreboard() {
  const sb = $("scoreboard");
  sb.replaceChildren();
  state.units.forEach((u) => {
    const item = h("div", "score-item");
    item.style.setProperty("--c", u.color);
    const top = h("div", "score-top");
    const nameBox = h("div");
    nameBox.appendChild(h("div", "score-name display", u.label));
    if (state.mode === "teams") nameBox.appendChild(h("div", "score-members", u.members.join(" + ")));
    top.appendChild(nameBox);
    top.appendChild(h("div", "score-num display", String(u.score)));
    item.appendChild(top);
    const bar = h("div", "bar");
    const fill = h("span");
    fill.style.width = Math.min(100, (u.score / WIN_SCORE) * 100) + "%";
    bar.appendChild(fill);
    item.appendChild(bar);
    sb.appendChild(item);
  });
}

/* ذاكرة الكروت اللي طلعت قبل كده (محفوظة على موبايل اللاعب) */
const SEEN_KEY = "elpop_seen_v1";
function loadSeen() {
  try { return new Set(JSON.parse(localStorage.getItem(SEEN_KEY) || "[]")); } catch (e) { return new Set(); }
}
function saveSeen(set) {
  try { localStorage.setItem(SEEN_KEY, JSON.stringify([...set])); } catch (e) { /* مش مشكلة لو مش متاح */ }
}

function nextCard() {
  if (state.deck.length === 0) {
    const all = [
      ...QUESTIONS.map((c) => ({ ...c, type: "سؤال", cls: "q" })),
      ...RIDDLES.map((c) => ({ ...c, type: "لغز", cls: "r" }))
    ];
    const seen = loadSeen();
    let fresh = all.filter((c) => !seen.has(c.q));
    if (fresh.length === 0) {   // خلّصت كل الكروت: نبدأ من الأول
      saveSeen(new Set());
      fresh = all;
    }
    state.deck = shuffle(fresh);
  }
  const card = state.deck.pop();
  const seen = loadSeen();
  seen.add(card.q);
  saveSeen(seen);
  return card;
}

function stopTimer() {
  if (state.timer) {
    clearInterval(state.timer);
    state.timer = null;
  }
}

function renderIdle() {
  stopTimer();
  const area = $("cardArea");
  area.replaceChildren();
  const back = h("div", "pcard back");
  back.appendChild(h("div", "back-mark display", "ELPOP"));
  area.appendChild(back);
  const btn = h("button", "primary", "اسحب كارت");
  btn.type = "button";
  btn.addEventListener("click", drawCard);
  area.appendChild(btn);
}

function drawCard() {
  const card = nextCard();
  const area = $("cardArea");
  area.replaceChildren();

  const face = makeCard(card.cls, card.type);
  face.classList.add("deal");
  face.appendChild(h("div", "card-text", card.q));

  const wrap = h("div", "timerwrap");
  const bar = h("div", "tbar");
  const fill = h("span");
  bar.appendChild(fill);
  const num = h("div", "tnum", String(TIMER_SECONDS));
  wrap.appendChild(bar);
  wrap.appendChild(num);
  face.appendChild(wrap);
  area.appendChild(face);

  startTimer(num, fill);

  const reveal = h("button", "primary", "اعرض الإجابة");
  reveal.type = "button";
  reveal.addEventListener("click", () => revealAnswer(card, face, wrap, reveal));
  area.appendChild(reveal);
}

function startTimer(numEl, fillEl) {
  stopTimer();
  let t = TIMER_SECONDS;
  state.timer = setInterval(() => {
    t--;
    fillEl.style.width = Math.max(0, (t / TIMER_SECONDS) * 100) + "%";
    if (t <= 0) {
      stopTimer();
      numEl.textContent = "خلص الوقت";
      numEl.classList.add("late");
      if (navigator.vibrate) navigator.vibrate(300);
      return;
    }
    numEl.textContent = String(t);
    if (t <= 5) numEl.classList.add("late");
  }, 1000);
}

function revealAnswer(card, face, timerWrap, revealBtn) {
  stopTimer();
  timerWrap.remove();
  revealBtn.remove();
  face.appendChild(h("div", "answer", "الإجابة: " + card.a));

  const area = $("cardArea");
  area.appendChild(h("div", "award-title", "مين جاوب صح؟ (+" + POINTS + " نقطة)"));
  state.units.forEach((u, i) => {
    const b = h("button", "award-btn display", u.label);
    b.type = "button";
    b.style.setProperty("--c", u.color);
    if (state.mode === "teams") b.appendChild(h("small", "", u.members.join(" + ")));
    b.addEventListener("click", () => award(i));
    area.appendChild(b);
  });
  const none = h("button", "award-btn none", "محدش جاوب صح");
  none.type = "button";
  none.addEventListener("click", renderIdle);
  area.appendChild(none);
}

function award(i) {
  state.units[i].score += POINTS;
  renderScoreboard();
  const numEl = document.querySelectorAll("#scoreboard .score-num")[i];
  if (numEl) numEl.classList.add("bump");
  if (state.units[i].score >= WIN_SCORE) {
    endGame(i);
  } else {
    renderIdle();
  }
}

/* ===== الفوز والحكم ===== */
function nextHokm() {
  if (state.hokmDeck.length === 0) state.hokmDeck = shuffle(HOKMS);
  return state.hokmDeck.pop();
}

function confetti() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const colors = ["#FF4F8B", "#FFD23F", "#22D3BE", "#9B7BFF", "#FF8A3D"];
  const layer = h("div", "confetti");
  for (let i = 0; i < 70; i++) {
    const p = h("i");
    p.style.left = Math.random() * 100 + "%";
    p.style.background = colors[i % colors.length];
    p.style.animationDelay = Math.random() * 0.8 + "s";
    p.style.animationDuration = 2.2 + Math.random() * 2 + "s";
    p.style.setProperty("--dx", Math.random() * 160 - 80 + "px");
    layer.appendChild(p);
  }
  document.body.appendChild(layer);
  setTimeout(() => layer.remove(), 5200);
}

function endGame(winnerIdx) {
  stopTimer();
  const winner = state.units[winnerIdx];
  const box = $("winArea");
  box.replaceChildren();
  const wrap = h("div", "win-box");
  wrap.appendChild(h("div", "win-label", "الفايز"));
  wrap.appendChild(h("div", "win-name display", winner.label));
  if (state.mode === "teams") wrap.appendChild(h("div", "win-members", winner.members.join(" + ")));
  box.appendChild(wrap);

  const others = state.units.map((u, i) => ({ u, i })).filter((x) => x.i !== winnerIdx);

  if (others.length === 1) {
    showHokm(box, others[0].u);
  } else {
    box.appendChild(h("div", "loser-line", "اختار مين اللي هينفذ الحكم:"));
    others.forEach(({ u }) => {
      const b = h("button", "pick-btn display", u.label + (state.mode === "teams" ? " (" + u.members.join(" + ") + ")" : ""));
      b.type = "button";
      b.style.setProperty("--c", u.color);
      b.addEventListener("click", () => {
        box.replaceChildren(wrap);
        showHokm(box, u);
      });
      box.appendChild(b);
    });
  }
  show("screen-win");
  confetti();
}

function showHokm(box, loser) {
  box.appendChild(h("div", "loser-line", "الحكم على: " + loser.label + (state.mode === "teams" ? " (" + loser.members.join(" + ") + ")" : "")));
  const card = makeCard("h", "كارت حكم");
  card.classList.add("deal");
  const text = h("div", "card-text", nextHokm());
  card.appendChild(text);
  box.appendChild(card);

  const again = h("button", "secondary", "كارت حكم تاني");
  again.type = "button";
  again.addEventListener("click", () => {
    text.textContent = nextHokm();
    card.classList.remove("deal");
    void card.offsetWidth;
    card.classList.add("deal");
  });
  box.appendChild(again);

  const row = h("div", "row win-actions");
  const same = h("button", "primary", "العب تاني بنفس الأسماء");
  same.type = "button";
  same.addEventListener("click", () => {
    buildUnits();
    if (state.mode === "teams") {
      renderDraw();
      show("screen-draw");
    } else {
      startGame();
    }
  });
  const fresh = h("button", "secondary", "لعبة جديدة");
  fresh.type = "button";
  fresh.addEventListener("click", () => show("screen-home"));
  row.appendChild(same);
  row.appendChild(fresh);
  box.appendChild(row);
}

/* ===== تثبيت اللعبة كتطبيق (PWA) ===== */
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}
let installEvent = null;
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  installEvent = e;
  $("installBtn").classList.remove("hidden");
});
$("installBtn").addEventListener("click", async () => {
  if (!installEvent) return;
  installEvent.prompt();
  await installEvent.userChoice;
  installEvent = null;
  $("installBtn").classList.add("hidden");
});
window.addEventListener("appinstalled", () => $("installBtn").classList.add("hidden"));

/* ===== بداية الصفحة ===== */
renderNameInputs();
