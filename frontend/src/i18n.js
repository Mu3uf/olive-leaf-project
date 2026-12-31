// All site text in English and Arabic. Add a language by adding another key to each object.

const INFO_EN = {
  "Dasineura oleae": {
    about: "The larvae feed on the internal leaf tissues, causing swellings and galls on leaves, young shoots, and flowers. This leads to tissue damage, leaf deformation, and reduced plant functions. Each gall contains one larva. This is an insect pest, not a fungal or bacterial disease.",
    solutions: [
      ["Removing infected parts", "Cut off leaves and branches that show swellings or damage."],
      ["Disposing of infected parts", "Collect and destroy infected leaves and branches to reduce the spread of the insect."],
      ["Regular inspection", "Check olive trees regularly to find the insect early, especially on young leaves and new branches."],
      ["Protecting beneficial insects", "Protect natural insects that help reduce the number of pests."],
      ["Using suitable pesticides", "Apply approved insecticides when necessary and under the guidance of an agricultural expert."],
      ["Early treatment", "Start treatment early, before the larvae enter the leaf tissues, because they become harder to control later."],
    ],
  },
  "Prays oleae": {
    about: "The larvae attack different parts of the olive tree, including leaves, flowers, and fruits. They cause damage by feeding on leaf tissues, destroying flower buds, and entering young olive fruits. This can lead to reduced flowering, premature fruit drop, and significant crop losses.",
    solutions: [
      ["Removing infected parts", "Remove damaged leaves, flowers, and fallen fruits to reduce the spread of the insect."],
      ["Regular inspection", "Check olive trees regularly, especially during flowering and fruit development."],
      ["Collecting fallen fruits", "Collect and remove fallen olive fruits to reduce the number of insects."],
      ["Protecting beneficial insects", "Protect natural insects that help control the olive moth."],
      ["Using suitable pesticides", "Apply approved insecticides when necessary and under the guidance of an agricultural expert."],
      ["Early treatment", "Control the insect during its early stages, before the larvae enter the fruits, because they become harder to reach later."],
    ],
  },
  nutrient_deficiency: {
    about: "Nutrient deficiency happens when olive trees do not get enough important nutrients from the soil, such as nitrogen, potassium, iron, and phosphorus. These nutrients are needed for healthy growth and fruit production. A lack of nutrients can cause yellow leaves, weak branches, slow growth, and poor flowering. It can also reduce the number and size of olive fruits. If the problem continues for a long time, the tree may become weak and produce fewer olives. Providing the tree with the right fertilizers can help improve its health and growth.",
    solutions: [
      ["Using suitable fertilizers", "Add the right fertilizers to provide olive trees with the nutrients they need."],
      ["Soil testing", "Test the soil to identify which nutrients are missing."],
      ["Regular fertilization", "Apply fertilizers at the correct time and in suitable amounts to support healthy tree growth."],
      ["Adding organic matter", "Use natural fertilizers such as compost to improve soil quality and provide nutrients."],
      ["Leaf spraying", "Apply suitable nutrient sprays to the leaves when the tree needs quick nutrient support."],
      ["Regular monitoring", "Check the leaves and branches regularly to notice signs of nutrient deficiency early."],
    ],
  },
  Salinity: {
    about: "Soil salinity happens when too much salt builds up in the soil. High salt levels make it difficult for olive trees to absorb enough water and nutrients. This can cause the edges and tips of the leaves to turn brown and dry. In severe cases, the brown areas may spread across the leaves, causing them to dry out and fall off. High salinity can also cause weak growth, damage to the roots, and a decrease in olive fruit production. If the problem continues for a long time, it can affect the overall health of the tree.",
    solutions: [
      ["Soil washing", "Use enough water to wash away extra salts from the soil, while making sure the water can drain properly."],
      ["Improving soil drainage", "Make sure water does not collect around the tree roots, as poor drainage can increase salinity problems."],
      ["Using suitable irrigation water", "Use water with low salt levels to prevent more salt from building up in the soil."],
      ["Adding organic matter", "Add natural fertilizers, such as compost, to improve soil quality and help the soil hold water."],
      ["Using agricultural gypsum", "Add gypsum when needed, especially in soil with high sodium levels, based on soil test results."],
      ["Testing soil and water", "Test the soil and irrigation water regularly to check salt levels and choose the right treatment."],
    ],
  },
  Healthy: {
    about: "A healthy olive leaf is green on the upper side and silver-gray on the lower side. It has a long, narrow shape and a smooth surface. The leaf should be free from brown spots, holes, yellow areas, and damage. Healthy leaves help the olive tree grow properly, produce food, and maintain good fruit production.",
  },
};

const INFO_AR = {
  "Dasineura oleae": {
    about: "تتغذى اليرقات على أنسجة الورقة من الداخل، فتسبب انتفاخات وأورماً على الأوراق والأفرع الغضة والأزهار. يؤدي ذلك إلى تلف الأنسجة وتشوه الأوراق وضعف وظائف النبات. يحتوي كل ورم على يرقة واحدة. وهي آفة حشرية وليست مرضاً فطرياً أو بكتيرياً.",
    solutions: [
      ["إزالة الأجزاء المصابة", "قصّ الأوراق والأفرع التي تظهر عليها انتفاخات أو تلف."],
      ["التخلص من الأجزاء المصابة", "اجمع الأوراق والأفرع المصابة وأتلفها للحد من انتشار الحشرة."],
      ["الفحص المنتظم", "افحص أشجار الزيتون بانتظام لاكتشاف الحشرة مبكراً، خاصة على الأوراق الصغيرة والأفرع الجديدة."],
      ["حماية الحشرات النافعة", "حافظ على الحشرات الطبيعية التي تساعد في تقليل أعداد الآفات."],
      ["استخدام المبيدات المناسبة", "استخدم مبيدات حشرية معتمدة عند الحاجة وتحت إشراف خبير زراعي."],
      ["العلاج المبكر", "ابدأ العلاج مبكراً قبل أن تدخل اليرقات أنسجة الورقة، لأن السيطرة عليها تصبح أصعب لاحقاً."],
    ],
  },
  "Prays oleae": {
    about: "تهاجم اليرقات أجزاء مختلفة من شجرة الزيتون، منها الأوراق والأزهار والثمار. وتسبب الضرر بالتغذي على أنسجة الأوراق وإتلاف براعم الأزهار ودخول ثمار الزيتون الصغيرة. قد يؤدي ذلك إلى قلة الإزهار وتساقط الثمار مبكراً وخسائر كبيرة في المحصول.",
    solutions: [
      ["إزالة الأجزاء المصابة", "أزل الأوراق والأزهار المتضررة والثمار المتساقطة للحد من انتشار الحشرة."],
      ["الفحص المنتظم", "افحص الأشجار بانتظام، خاصة أثناء الإزهار ونمو الثمار."],
      ["جمع الثمار المتساقطة", "اجمع الثمار المتساقطة وأزلها لتقليل أعداد الحشرات."],
      ["حماية الحشرات النافعة", "حافظ على الحشرات الطبيعية التي تساعد في مكافحة عثة الزيتون."],
      ["استخدام المبيدات المناسبة", "استخدم مبيدات حشرية معتمدة عند الحاجة وتحت إشراف خبير زراعي."],
      ["العلاج المبكر", "كافح الحشرة في مراحلها الأولى قبل أن تدخل اليرقات الثمار، لأنه يصعب الوصول إليها لاحقاً."],
    ],
  },
  nutrient_deficiency: {
    about: "يحدث نقص العناصر الغذائية عندما لا تحصل أشجار الزيتون على كفايتها من العناصر المهمة من التربة، مثل النيتروجين والبوتاسيوم والحديد والفسفور. وهذه العناصر ضرورية للنمو السليم وإنتاج الثمار. وقد يسبب نقصها اصفرار الأوراق وضعف الأفرع وبطء النمو وضعف الإزهار، كما قد يقلل عدد الثمار وحجمها. وإذا استمرت المشكلة طويلاً فقد تضعف الشجرة وتنتج زيتوناً أقل. ويساعد تزويد الشجرة بالأسمدة المناسبة على تحسين صحتها ونموها.",
    solutions: [
      ["استخدام الأسمدة المناسبة", "أضف الأسمدة المناسبة لتزويد الأشجار بالعناصر التي تحتاجها."],
      ["فحص التربة", "افحص التربة لمعرفة العناصر الناقصة."],
      ["التسميد المنتظم", "أضف الأسمدة في الوقت الصحيح وبكميات مناسبة لدعم نمو الشجرة."],
      ["إضافة المادة العضوية", "استخدم أسمدة طبيعية مثل الكمبوست لتحسين التربة وتوفير العناصر."],
      ["الرش الورقي", "ارشّ الأوراق بمحاليل غذائية مناسبة عندما تحتاج الشجرة دعماً سريعاً."],
      ["المتابعة المنتظمة", "افحص الأوراق والأفرع بانتظام لملاحظة علامات النقص مبكراً."],
    ],
  },
  Salinity: {
    about: "تحدث ملوحة التربة عندما يتراكم الملح بكثرة فيها. وارتفاع الملوحة يصعّب على أشجار الزيتون امتصاص ما يكفي من الماء والعناصر الغذائية. وقد يؤدي ذلك إلى تحول حواف الأوراق وأطرافها إلى اللون البني وجفافها. وفي الحالات الشديدة قد تنتشر المناطق البنية على الأوراق فتجف وتتساقط. كما قد تسبب الملوحة ضعف النمو وتلف الجذور وانخفاض إنتاج الزيتون. وإذا استمرت المشكلة طويلاً فقد تؤثر في الصحة العامة للشجرة.",
    solutions: [
      ["غسل التربة", "استخدم كمية كافية من الماء لغسل الأملاح الزائدة من التربة مع التأكد من تصريف الماء جيداً."],
      ["تحسين صرف التربة", "تأكد أن الماء لا يتجمع حول جذور الأشجار، فسوء الصرف قد يزيد مشاكل الملوحة."],
      ["استخدام مياه ري مناسبة", "استخدم مياهاً قليلة الملوحة لمنع تراكم المزيد من الملح في التربة."],
      ["إضافة المادة العضوية", "أضف أسمدة طبيعية مثل الكمبوست لتحسين التربة ومساعدتها على الاحتفاظ بالماء."],
      ["استخدام الجبس الزراعي", "أضف الجبس عند الحاجة، خاصة في التربة عالية الصوديوم، بناءً على نتائج فحص التربة."],
      ["فحص التربة والمياه", "افحص التربة ومياه الري بانتظام لمعرفة مستوى الملوحة واختيار العلاج المناسب."],
    ],
  },
  Healthy: {
    about: "الورقة السليمة خضراء من الأعلى ورمادية فضية من الأسفل، طويلة وضيقة وسطحها أملس. يجب أن تخلو من البقع البنية والثقوب والمناطق الصفراء والتلف. وتساعد الأوراق السليمة شجرة الزيتون على النمو بشكل صحيح وإنتاج الغذاء والحفاظ على إنتاج جيد للثمار.",
  },
};

export const INFO = { en: INFO_EN, ar: INFO_AR };

export const CLS = {
  en: {
    Healthy: { name: "Healthy", type: "Healthy leaf", short: "An even green leaf, silver-gray underneath, with no spots or damage." },
    "Dasineura oleae": { name: "Dasineura oleae", type: "Insect pest", short: "The olive leaf gall midge. Its larvae cause small swellings (galls) on leaves." },
    "Prays oleae": { name: "Prays oleae", type: "Insect pest", short: "The olive moth. Its larvae damage leaves, flowers and fruit." },
    Salinity: { name: "Salinity", type: "Soil stress", short: "Too much salt in the soil. Leaf tips and edges can turn brown and dry." },
    nutrient_deficiency: { name: "Nutrient deficiency", type: "Nutrition", short: "Missing nutrients, often seen as yellowing and weak growth." },
  },
  ar: {
    Healthy: { name: "ورقة سليمة", type: "ورقة سليمة", short: "ورقة خضراء متجانسة، رمادية فضية من الأسفل، بدون بقع أو ضرر." },
    "Dasineura oleae": { name: "ذبابة أوراق الزيتون (Dasineura oleae)", type: "آفة حشرية", short: "ذبابة أوراق الزيتون. تسبب يرقاتها انتفاخات صغيرة (أورام) على الأوراق." },
    "Prays oleae": { name: "عثة الزيتون (Prays oleae)", type: "آفة حشرية", short: "عثة الزيتون. تضر يرقاتها الأوراق والأزهار والثمار." },
    Salinity: { name: "الملوحة", type: "إجهاد التربة", short: "زيادة الملح في التربة. قد تتحول أطراف الأوراق وحوافها إلى البني وتجف." },
    nutrient_deficiency: { name: "نقص العناصر الغذائية", type: "التغذية", short: "نقص العناصر الغذائية، ويظهر غالباً اصفراراً وضعفاً في النمو." },
  },
};

export const STR = {
  en: {
    brand: "Olive Leaf Detection",
    nav: { home: "Home", diseases: "Leaf problems", detect: "Check a leaf", about: "About" },
    foot: "Olive leaf project · Results are model estimates, not a replacement for an agricultural specialist.",
    langBtn: "العربية",
    home: { eyebrow: "AI for olive growers", h1: "Spot leaf problems early, protect the harvest", lead: "Upload a photo of an olive leaf. The model checks its condition and explains what the problem is and how to deal with it.", cta1: "Check a leaf", cta2: "Leaf problems", how: "How it works", art: "Illustration of an olive leaf", steps: [["Upload", "Choose a clear photo of one olive leaf."], ["Analyze", "The server confirms it is an olive leaf, then the model classifies it."], ["Act", "Read the likely cause and the suggested steps."]], bandH: "Have a leaf to check?", bandBtn: "Start now" },
    dis: { eyebrow: "Reference", h1: "Leaf problems the model recognizes", lead: "Two are insect pests, one comes from the soil and one from nutrition. A healthy leaf is the fifth class. Tap a card to flip it.", swipe: "Swipe to browse, tap a card to flip it", flipHint: "Tap to flip", aria: "tap to flip the card", helps: "What helps", keep: "Keep inspecting trees regularly to catch problems early." },
    about: {
      eyebrow: "About",
      h1: "About Olive Leaf Detection",
      lead: "A free tool that helps olive growers notice leaf problems early, using just a photo.",
      whyH: "Why we built it",
      why: "Olive trees are a cornerstone of Jordanian agriculture and rural life. Many leaf problems look alike in the early stages, and a specialist is not always nearby. We built this tool to give growers a quick first check, so they can ask the right questions before the harvest is affected.",
      whoH: "Who is behind it",
      who: "Olive Leaf Detection is a graduation project by students of the Department of Data Science and Artificial Intelligence, Faculty of Information Technology, Al-Ahliyya Amman University, supervised by Dr. Ahmad Shalaldeh.",
      team: [
        "Musab Fares Fawaz Al-Hamad",
        "Mohammad Haitham Abdulkareem Al-Najdawi",
        "Mohammad Yousef Suleiman Obeidat",
        "Hussein Mohammad Hussein Al-Khazaleh",
      ],
      dataH: "Where the knowledge comes from",
      data: "We collected hundreds of olive-leaf photos from groves in Mafraq, Salt, and Irbid. The samples were examined in the laboratory with the support of the Faculty of Agriculture at Al-Ahliyya Amman University, and the labels were checked against two plant-disease apps.",
      relyH: "How much can you rely on it",
      rely: "The EfficientNetB0 model achieved 91.1% accuracy on a separate test set of 112 images. It works best with a clear photo of a single leaf. Some conditions, such as nutrient deficiency, are harder to identify than others.",
      impH: "Important",
      imp: "This tool gives an estimate, not a diagnosis. Before applying any treatment, please confirm with an agricultural engineer.",
      bandH: "Questions or feedback?",
      bandBtn: "Contact us",
    },
    det: { eyebrow: "Leaf check", h1: "Check an olive leaf", lead: "Upload a clear photo of a single leaf. The model estimates its condition and shows what you can do about it.", choose: "Choose a leaf photo", chooseSub: "Close-up, good light, one leaf", analyze: "Analyze leaf", analyzing: "Analyzing...", tip: "Tip: photograph the upper side of the leaf on a plain background.", empty: "Your result will appear here.", conf: "Confidence", note: "A model estimate. Confirm with an agricultural specialist.", desc: "Description", sol: "Solutions", alt: "Selected olive leaf" },
  },
  ar: {
    brand: "كشف أمراض أوراق الزيتون",
    nav: { home: "الرئيسية", diseases: "مشاكل الأوراق", detect: "افحص ورقة", about: "عن المشروع" },
    foot: "مشروع أوراق الزيتون · النتائج تقديرات من النموذج ولا تغني عن مهندس زراعي.",
    langBtn: "English",
    home: { eyebrow: "ذكاء اصطناعي لمزارعي الزيتون", h1: "اكتشف مشاكل الأوراق مبكراً واحمِ محصولك", lead: "ارفع صورة لورقة زيتون، فيفحص النموذج حالتها ويشرح المشكلة وكيفية التعامل معها.", cta1: "افحص ورقة", cta2: "مشاكل الأوراق", how: "كيف يعمل", art: "رسم توضيحي لورقة زيتون", steps: [["ارفع", "اختر صورة واضحة لورقة زيتون واحدة."], ["حلّل", "يتأكد الخادم أنها ورقة زيتون، ثم يصنفها النموذج."], ["تصرّف", "اقرأ السبب المرجّح والخطوات المقترحة."]], bandH: "عندك ورقة للفحص؟", bandBtn: "ابدأ الآن" },
    dis: { eyebrow: "مرجع", h1: "مشاكل الأوراق التي يتعرف عليها النموذج", lead: "اثنتان آفات حشرية، وواحدة من التربة وواحدة من التغذية. والورقة السليمة هي الفئة الخامسة. اضغط على البطاقة لقلبها.", swipe: "اسحب للتصفح، واضغط على البطاقة لقلبها", flipHint: "اضغط للقلب", aria: "اضغط لقلب البطاقة", helps: "ما الذي يفيد", keep: "تابع فحص الأشجار بانتظام لاكتشاف المشاكل مبكراً." },
    about: {
      eyebrow: "عن المشروع",
      h1: "عن مشروع كشف أمراض أوراق الزيتون",
      lead: "أداة مجانية تساعد مزارعي الزيتون على ملاحظة مشاكل الأوراق مبكراً، باستخدام صورة فقط.",
      whyH: "لماذا بنينا المشروع",
      why: "تُعد أشجار الزيتون ركيزة أساسية للزراعة والحياة الريفية في الأردن. كثير من مشاكل الأوراق تتشابه في مراحلها الأولى، وليس المختص قريباً دائماً. بنينا هذه الأداة لتمنح المزارعين فحصاً أولياً سريعاً، ليسألوا الأسئلة الصحيحة قبل أن يتأثر الموسم.",
      whoH: "من وراء المشروع",
      who: "كشف أمراض أوراق الزيتون مشروع تخرج لطلاب قسم علم البيانات والذكاء الاصطناعي، كلية تكنولوجيا المعلومات، جامعة عمّان الأهلية، بإشراف الدكتور أحمد شلالدة.",
      team: [
        "مصعب فارس فواز الحمد",
        "محمد هيثم عبدالكريم النجداوي",
        "محمد يوسف سليمان عبيدات",
        "حسين محمد حسين الخزاعلة",
      ],
      dataH: "من أين جاءت المعرفة",
      data: "جمعنا مئات صور أوراق الزيتون من بساتين في المفرق والسلط وإربد. فُحصت العينات في المختبر بدعم من كلية الزراعة في جامعة عمّان الأهلية، وتم التحقق من التصنيفات بتطبيقين لأمراض النبات.",
      relyH: "ما مدى الاعتماد عليه",
      rely: "حقق نموذج EfficientNetB0 دقة 91.1% على مجموعة اختبار منفصلة من 112 صورة. يعمل بشكل أفضل مع صورة واضحة لورقة واحدة. وبعض الحالات، مثل نقص العناصر الغذائية، أصعب في التمييز من غيرها.",
      impH: "مهم",
      imp: "تعطي هذه الأداة تقديراً وليس تشخيصاً. قبل تطبيق أي علاج، يرجى التأكد من مهندس زراعي.",
      bandH: "أسئلة أو ملاحظات؟",
      bandBtn: "تواصل معنا",
    },
    det: { eyebrow: "فحص الورقة", h1: "افحص ورقة زيتون", lead: "ارفع صورة واضحة لورقة واحدة. يقدّر النموذج حالتها ويعرض ما يمكنك فعله.", choose: "اختر صورة الورقة", chooseSub: "قريبة، إضاءة جيدة، ورقة واحدة", analyze: "تحليل الورقة", analyzing: "جارٍ التحليل...", tip: "نصيحة: صوّر الوجه العلوي للورقة على خلفية سادة.", empty: "ستظهر النتيجة هنا.", conf: "نسبة الثقة", note: "تقدير من النموذج. تأكد من مهندس زراعي.", desc: "الوصف", sol: "الحلول", alt: "ورقة الزيتون المختارة" },
  },
};
