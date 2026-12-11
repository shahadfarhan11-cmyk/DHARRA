const elementRecords = `
H|Hydrogen|1.008|diatomic nonmetal|Gas
He|Helium|4.0026022|noble gas|Gas
Li|Lithium|6.94|alkali metal|Solid
Be|Beryllium|9.01218315|alkaline earth metal|Solid
B|Boron|10.81|metalloid|Solid
C|Carbon|12.011|polyatomic nonmetal|Solid
N|Nitrogen|14.007|diatomic nonmetal|Gas
O|Oxygen|15.999|diatomic nonmetal|Gas
F|Fluorine|18.9984031636|diatomic nonmetal|Gas
Ne|Neon|20.17976|noble gas|Gas
Na|Sodium|22.989769282|alkali metal|Solid
Mg|Magnesium|24.305|alkaline earth metal|Solid
Al|Aluminium|26.98153857|post-transition metal|Solid
Si|Silicon|28.085|metalloid|Solid
P|Phosphorus|30.9737619985|polyatomic nonmetal|Solid
S|Sulfur|32.06|polyatomic nonmetal|Solid
Cl|Chlorine|35.45|diatomic nonmetal|Gas
Ar|Argon|39.9481|noble gas|Gas
K|Potassium|39.09831|alkali metal|Solid
Ca|Calcium|40.0784|alkaline earth metal|Solid
Sc|Scandium|44.9559085|transition metal|Solid
Ti|Titanium|47.8671|transition metal|Solid
V|Vanadium|50.94151|transition metal|Solid
Cr|Chromium|51.99616|transition metal|Solid
Mn|Manganese|54.9380443|transition metal|Solid
Fe|Iron|55.8452|transition metal|Solid
Co|Cobalt|58.9331944|transition metal|Solid
Ni|Nickel|58.69344|transition metal|Solid
Cu|Copper|63.5463|transition metal|Solid
Zn|Zinc|65.382|transition metal|Solid
Ga|Gallium|69.7231|post-transition metal|Solid
Ge|Germanium|72.6308|metalloid|Solid
As|Arsenic|74.9215956|metalloid|Solid
Se|Selenium|78.9718|polyatomic nonmetal|Solid
Br|Bromine|79.904|diatomic nonmetal|Liquid
Kr|Krypton|83.7982|noble gas|Gas
Rb|Rubidium|85.46783|alkali metal|Solid
Sr|Strontium|87.621|alkaline earth metal|Solid
Y|Yttrium|88.905842|transition metal|Solid
Zr|Zirconium|91.2242|transition metal|Solid
Nb|Niobium|92.906372|transition metal|Solid
Mo|Molybdenum|95.951|transition metal|Solid
Tc|Technetium|98|transition metal|Solid
Ru|Ruthenium|101.072|transition metal|Solid
Rh|Rhodium|102.905502|transition metal|Solid
Pd|Palladium|106.421|transition metal|Solid
Ag|Silver|107.86822|transition metal|Solid
Cd|Cadmium|112.4144|transition metal|Solid
In|Indium|114.8181|post-transition metal|Solid
Sn|Tin|118.7107|post-transition metal|Solid
Sb|Antimony|121.7601|metalloid|Solid
Te|Tellurium|127.603|metalloid|Solid
I|Iodine|126.904473|diatomic nonmetal|Solid
Xe|Xenon|131.2936|noble gas|Gas
Cs|Cesium|132.905451966|alkali metal|Solid
Ba|Barium|137.3277|alkaline earth metal|Solid
La|Lanthanum|138.905477|lanthanide|Solid
Ce|Cerium|140.1161|lanthanide|Solid
Pr|Praseodymium|140.907662|lanthanide|Solid
Nd|Neodymium|144.2423|lanthanide|Solid
Pm|Promethium|145|lanthanide|Solid
Sm|Samarium|150.362|lanthanide|Solid
Eu|Europium|151.9641|lanthanide|Solid
Gd|Gadolinium|157.253|lanthanide|Solid
Tb|Terbium|158.925352|lanthanide|Solid
Dy|Dysprosium|162.5001|lanthanide|Solid
Ho|Holmium|164.930332|lanthanide|Solid
Er|Erbium|167.2593|lanthanide|Solid
Tm|Thulium|168.934222|lanthanide|Solid
Yb|Ytterbium|173.0451|lanthanide|Solid
Lu|Lutetium|174.96681|lanthanide|Solid
Hf|Hafnium|178.492|transition metal|Solid
Ta|Tantalum|180.947882|transition metal|Solid
W|Tungsten|183.841|transition metal|Solid
Re|Rhenium|186.2071|transition metal|Solid
Os|Osmium|190.233|transition metal|Solid
Ir|Iridium|192.2173|transition metal|Solid
Pt|Platinum|195.0849|transition metal|Solid
Au|Gold|196.9665695|transition metal|Solid
Hg|Mercury|200.5923|transition metal|Liquid
Tl|Thallium|204.38|post-transition metal|Solid
Pb|Lead|207.21|post-transition metal|Solid
Bi|Bismuth|208.980401|post-transition metal|Solid
Po|Polonium|209|post-transition metal|Solid
At|Astatine|210|metalloid|Solid
Rn|Radon|222|noble gas|Gas
Fr|Francium|223|alkali metal|Solid
Ra|Radium|226|alkaline earth metal|Solid
Ac|Actinium|227|actinide|Solid
Th|Thorium|232.03774|actinide|Solid
Pa|Protactinium|231.035882|actinide|Solid
U|Uranium|238.028913|actinide|Solid
Np|Neptunium|237|actinide|Solid
Pu|Plutonium|244|actinide|Solid
Am|Americium|243|actinide|Solid
Cm|Curium|247|actinide|Solid
Bk|Berkelium|247|actinide|Solid
Cf|Californium|251|actinide|Solid
Es|Einsteinium|252|actinide|Solid
Fm|Fermium|257|actinide|Solid
Md|Mendelevium|258|actinide|Solid
No|Nobelium|259|actinide|Solid
Lr|Lawrencium|266|actinide|Solid
Rf|Rutherfordium|267|transition metal|Solid
Db|Dubnium|268|transition metal|Solid
Sg|Seaborgium|269|transition metal|Solid
Bh|Bohrium|270|transition metal|Solid
Hs|Hassium|269|transition metal|Solid
Mt|Meitnerium|278|unknown, probably transition metal|Solid
Ds|Darmstadtium|281|unknown, probably transition metal|Solid
Rg|Roentgenium|282|unknown, probably transition metal|Solid
Cn|Copernicium|285|transition metal|Liquid
Nh|Nihonium|286|unknown, probably post-transition metal|Solid
Fl|Flerovium|289|post-transition metal|Solid
Mc|Moscovium|289|unknown, probably post-transition metal|Solid
Lv|Livermorium|293|unknown, probably post-transition metal|Solid
Ts|Tennessine|294|unknown, probably metalloid|Solid
Og|Oganesson|294|unknown, predicted to be noble gas|Solid
`.trim().split("\n").map(line => {
  const [symbol, latin, mass, category, state] = line.split("|");
  return { symbol, latin, mass: Number(mass), category, state };
});

const arabicElementNames = `الهيدروجين|الهيليوم|الليثيوم|البيريليوم|البورون|الكربون|النيتروجين|الأكسجين|الفلور|النيون|الصوديوم|المغنيسيوم|الألومنيوم|السيليكون|الفوسفور|الكبريت|الكلور|الأرجون|البوتاسيوم|الكالسيوم|السكانديوم|التيتانيوم|الفاناديوم|الكروم|المنغنيز|الحديد|الكوبالت|النيكل|النحاس|الزنك|الغاليوم|الجرمانيوم|الزرنيخ|السيلينيوم|البروم|الكريبتون|الروبيديوم|السترونشيوم|الإيتريوم|الزركونيوم|النيوبيوم|الموليبدينوم|التكنيشيوم|الروثينيوم|الروديوم|البلاديوم|الفضة|الكادميوم|الإنديوم|القصدير|الأنتيمون|التيلوريوم|اليود|الزينون|السيزيوم|الباريوم|اللانثانوم|السيريوم|البراسيوديميوم|النيوديميوم|البروميثيوم|الساماريوم|اليوروبيوم|الغادولينيوم|التيربيوم|الديسبروسيوم|الهولميوم|الإربيوم|الثوليوم|الإيتربيوم|اللوتيتيوم|الهافنيوم|التنتالوم|التنغستن|الرينيوم|الأوزميوم|الإيريديوم|البلاتين|الذهب|الزئبق|الثاليوم|الرصاص|البزموت|البولونيوم|الأستاتين|الرادون|الفرانسيوم|الراديوم|الأكتينيوم|الثوريوم|البروتكتينيوم|اليورانيوم|النبتونيوم|البلوتونيوم|الأمريسيوم|الكوريوم|البركيليوم|الكاليفورنيوم|الأينشتاينيوم|الفرميوم|المندليفيوم|النوبليوم|اللورنسيوم|الرذرفورديوم|الدوبنيوم|السيبورغيوم|البوهريوم|الهاسيوم|المايتنريوم|الدارمشتاتيوم|الرونتجينيوم|الكوبرنيسيوم|النيهونيوم|الفليروفيوم|الموسكوفيوم|الليفرموريوم|التينيسين|الأوغانيسون`.split("|");

const elementTypes = {
  "diatomic nonmetal": "لافلز",
  "polyatomic nonmetal": "لافلز",
  "noble gas": "غاز نبيل",
  "alkali metal": "فلز قلوي",
  "alkaline earth metal": "فلز قلوي ترابي",
  "transition metal": "فلز انتقالي",
  "post-transition metal": "فلز بعد انتقالي",
  metalloid: "شبه فلز",
  lanthanide: "لانثانيد",
  actinide: "أكتينيد",
  "unknown, probably transition metal": "فلز انتقالي (متوقع)",
  "unknown, probably post-transition metal": "فلز بعد انتقالي (متوقع)",
  "unknown, probably metalloid": "شبه فلز (متوقع)",
  "unknown, predicted to be noble gas": "غاز نبيل (متوقع)"
};

const elementDetails = {
  H: ["أخف العناصر وأكثرها وفرة في الكون. يدخل في تركيب الماء والنجوم.", "يوجد في الماء (H₂O) وفي جزيئات كثيرة داخل أجسامنا."],
  He: ["غاز خفيف وخامل كيميائياً، اكتُشف أولاً عند رصده في ضوء الشمس.", "يُستخدم في ملء البالونات وفي تبريد بعض أجهزة التصوير الطبي."],
  C: ["عنصر أساسي في الكيمياء العضوية، وله صور متعددة مثل الغرافيت والألماس.", "يشكّل أساس المركبات العضوية الموجودة في جميع الكائنات الحية."],
  N: ["غاز عديم اللون والرائحة يشكّل معظم الغلاف الجوي للأرض.", "يشكّل نحو 78٪ من الهواء، ويدخل في تركيب البروتينات."],
  O: ["عنصر نشط كيميائياً تحتاج إليه معظم الكائنات الحية في التنفس.", "يوجد في الهواء والماء، وتحتاج إليه خلايا الجسم لإنتاج الطاقة."],
  Na: ["فلز قلوي لين ونشط جداً؛ لذلك لا يوجد حراً في الطبيعة عادةً.", "أيوناته جزء من ملح الطعام، ولها دور مهم في عمل الأعصاب."],
  Mg: ["فلز خفيف ولامع، وهو من العناصر المهمة للكائنات الحية.", "يوجد في الكلوروفيل الذي يساعد النباتات على التقاط ضوء الشمس."],
  Si: ["شبه فلز وفير في القشرة الأرضية، وله خصائص كهربائية مميزة.", "المادة الأساسية في الشرائح الإلكترونية والألواح الشمسية."],
  Cl: ["هالوجين نشط يوجد في الطبيعة غالباً ضمن مركبات، لا منفرداً.", "توجد أيوناته في ملح الطعام، وتُستخدم مركباته لمعالجة المياه."],
  Ca: ["فلز قلوي ترابي ضروري لبناء العظام ووظائف الجسم الحيوية.", "يدخل في تركيب العظام والأسنان، ويوجد في منتجات الألبان."],
  Fe: ["فلز قوي ومغناطيسي، ومن أكثر العناصر استخداماً في الصناعة.", "يدخل في صناعة الفولاذ، كما يساعد الدم على نقل الأكسجين."],
  Cu: ["فلز أحمر اللون وموصل ممتاز للحرارة والكهرباء.", "تُصنع منه الأسلاك الكهربائية وبعض العملات والأدوات."]
};

const historicalFacts = {
  H: "اكتشفه هنري كافنديش عام 1766 وسماه «الهواء القابل للاشتعال».",
  He: "اكتُشف أولاً في طيف الشمس عام 1868 بواسطة بيير جانسين وجوم لوكير قبل العثور عليه على الأرض.",
  C: "معروف منذ القدم بصورته في الفحم والغرافيت، والألماس الذي عُرف في الهند القديمة.",
  N: "اكتشفه دانيال رذرفورد عام 1772 وسماه الهواء السام أو الفاسد.",
  O: "اكتشفه كارل فيلهلم شيلي وجوزيف بريستلي بشكل مستقل عام 1774.",
  Na: "فصله همفري ديفي عام 1807 باستخدام التحليل الكهربائي للصودا الكاوية.",
  Mg: "عزله همفري ديفي لأول مرة عام 1808 من المغنيسيا.",
  Si: "عزله العالم السويدي يونس ياكوب برزيليوس عام 1824 باختزال فلوروسيليكات البوتاسيوم بفلز البوتاسيوم.",
  Cl: "اكتشفه كارل فيلهلم شيلي عام 1774 وأثبت همفري ديفي لاحقاً أنه عنصر.",
  Ca: "عزله همفري ديفي عام 1808 بالتحليل الكهربائي لخليط من الجير وأكسيد الزئبق.",
  Fe: "عُرفت صناعة واستخدام الحديد منذ العصر الحديدي (قبل حوالي 1200 سنة ق.م).",
  Cu: "من أقدم المعادن التي استخدمها الإنسان، وعُرفت في حضارات الرافدين ومصر القديمة.",
  Ag: "عُرف منذ العصور القديمة وكان يُستخدم في صناعة الحلي والعملات.",
  Au: "عُرف منذ فجر التاريخ لبريقه الفريد وعدم تأكسده.",
  Hg: "عُرف لدى المصريين القدماء والصينيين قبل 1500 سنة ق.م."
};

const elements = elementRecords.map((record, index) => {
  const number = index + 1;
  const isHalogen = [9, 17, 35, 53, 85, 117].includes(number);
  const [description, life] = elementDetails[record.symbol] || [
    `${arabicElementNames[index]} عنصر رمزه ${record.symbol}، وعدده الذري ${number}، وينتمي إلى فئة ${elementTypes[record.category] || "عنصر كيميائي"}.`,
    number >= 104
      ? "عنصر فائق الثقل أُنتجت منه كميات ضئيلة في المختبر، وخصائصه المدروسة لا تعني أنه مادة للاستخدام المنزلي."
      : number === 43 || number === 61 || number >= 84
        ? "عنصر مشع أو نادر؛ يُدرس في سياقات علمية متخصصة، ولا يُستخدم في الأنشطة المنزلية."
        : `تساعد معرفة خصائص ${arabicElementNames[index]} على فهم تنوّع المواد وتصنيفها في الجدول الدوري.`
  ];
  return {
    number,
    symbol: record.symbol,
    name: arabicElementNames[index],
    latin: record.latin,
    type: number === 117 ? "هالوجين (متوقع)" : isHalogen ? "هالوجين" : elementTypes[record.category] || "غير مصنف",
    mass: record.mass.toFixed(3).replace(/\.?0+$/, ""),
    state: number >= 104 ? "غير مؤكد" : record.state === "Gas" ? "غاز" : record.state === "Liquid" ? "سائل" : "صلب",
    description,
    life,
    history: historicalFacts[record.symbol] || `اكتُشف هذا العنصر وتم إدراجه في الجدول الدوري عبر الأبحاث الكيميائية المتقدمة.`
  };
});

const reactions = {
  vinegar: {
    names: [{ symbol: "CH₃COOH", name: "حمض الخليك", detail: "يوجد في الخل المنزلي" }, { symbol: "NaHCO₃", name: "بيكربونات الصوديوم", detail: "مركّب قلوي شائع" }],
    equation: "CH₃COOH + NaHCO₃ → CH₃COONa + H₂O + CO₂↑",
    explanation: "يتفاعل حمض الخليك مع بيكربونات الصوديوم، وينتج عن ذلك غاز ثاني أكسيد الكربون الذي يكوّن الفقاعات."
  },
  rust: {
    names: [{ symbol: "Fe", name: "الحديد", detail: "فلز شائع في الأدوات" }, { symbol: "O₂", name: "الأكسجين", detail: "غاز في الهواء" }],
    equation: "4Fe + 3O₂ → 2Fe₂O₃",
    explanation: "يتحد الحديد تدريجياً مع الأكسجين بوجود الرطوبة، مكوّناً أكسيد الحديد المعروف بالصدأ."
  },
  water: {
    names: [{ symbol: "H₂", name: "الهيدروجين", detail: "أخف الغازات" }, { symbol: "O₂", name: "الأكسجين", detail: "يدعم الاحتراق" }],
    equation: "2H₂ + O₂ → 2H₂O",
    explanation: "تتحد جزيئات الهيدروجين والأكسجين لتكوين الماء. هذا تفاعل طارد للطاقة وعرضه هنا نظرياً."
  },
  sodium: {
    names: [{ symbol: "Na", name: "الصوديوم", detail: "فلز قلوي نشط" }, { symbol: "H₂O", name: "الماء", detail: "مذيب الحياة" }],
    equation: "2Na + 2H₂O → 2NaOH + H₂↑",
    explanation: "يتفاعل الصوديوم بقوة مع الماء وينتج هيدروكسيد الصوديوم وغاز الهيدروجين مع إطلاق حرارة."
  },
  magnesium: {
    names: [{ symbol: "Mg", name: "المغنيسيوم", detail: "فلز خفيف لامع" }, { symbol: "O₂", name: "الأكسجين", detail: "غاز في الهواء" }],
    equation: "2Mg + O₂ → 2MgO",
    explanation: "يحترق المغنيسيوم بضوء أبيض ساطع متحداً مع الأكسجين لإنتاج أكسيد المغنيسيوم."
  },
  zinc: {
    names: [{ symbol: "Zn", name: "الزنك", detail: "فلز صلب مقاوم" }, { symbol: "HCl", name: "حمض الهيدروكلوريك", detail: "حمض قوي" }],
    equation: "Zn + 2HCl → ZnCl₂ + H₂↑",
    explanation: "يتفاعل الزنك مع حمض الهيدروكلوريك لينتج كلوريد الزنك وغاز الهيدروجين الفوار."
  },
  calcium: {
    names: [{ symbol: "Ca", name: "الكالسيوم", detail: "فلز قلوي ترابي" }, { symbol: "H₂O", name: "الماء", detail: "مذيب تفاعلي" }],
    equation: "Ca + 2H₂O → Ca(OH)₂ + H₂↑",
    explanation: "يتفاعل الكالسيوم مع الماء ببطء أكثر من الصوديوم لينتج هيدروكسيد الكالسيوم وغاز الهيدروجين."
  },
  carbon: {
    names: [{ symbol: "C", name: "الكربون", detail: "أساس الكيمياء العضوية" }, { symbol: "O₂", name: "الأكسجين", detail: "غاز في الهواء" }],
    equation: "C + O₂ → CO₂",
    explanation: "يحترق الكربون بوجود الأكسجين لإنتاج غاز ثاني أكسيد الكربون."
  },
  copper: {
    names: [{ symbol: "Cu", name: "النحاس", detail: "فلز انتقالي أحمر" }, { symbol: "HNO₃", name: "حمض النيتريك", detail: "حمض مؤكسد قوي" }],
    equation: "Cu + 4HNO₃ → Cu(NO₃)₂ + 2NO₂↑ + 2H₂O",
    explanation: "يتفاعل النحاس مع حمض النيتريك المركز منتجاً نترات النحاس وغاز ثاني أكسيد النيتروجين البني السام."
  },
  sulfur: {
    names: [{ symbol: "S", name: "الكبريت", detail: "لافلز أصفر" }, { symbol: "O₂", name: "الأكسجين", detail: "غاز حيوي" }],
    equation: "S + O₂ → SO₂",
    explanation: "يحترق الكبريت في الهواء لإنتاج غاز ثاني أكسيد الكبريت ذي الرائحة النفاذة."
  },
  copperOxide: {
    names: [{ symbol: "Cu", name: "النحاس", detail: "فلز أحمر" }, { symbol: "O₂", name: "الأكسجين", detail: "غاز حيوي" }],
    equation: "2Cu + O₂ → 2CuO",
    explanation: "يتأكسد النحاس عند تسخينه في الهواء ليتكون أكسيد النحاس الأسود."
  }
};

const similarConcepts = [
  {
    tag: "بنية الذرة",
    title: "العدد الذري مقابل الكتلة الذرية",
    leftTitle: "العدد الذري",
    leftText: "عدد البروتونات في نواة الذرة، وهو «البصمة» التي تحدد هوية العنصر وموقعه في الجدول الدوري.",
    rightTitle: "الكتلة الذرية",
    rightText: "متوسط كتلة نظائر العنصر بناءً على مجموع البروتونات والنيوترونات في النواة.",
    example: "مثال: الكربون عدده الذري 6 دائماً، بينما كتلته الذرية نحو 12.011 لوجود نظائر مختلفة.",
    alert: "تنبيه: تغيّر عدد النيوترونات يعطي نظيراً مختلفاً، أما تغيّر البروتونات فيغيّر العنصر نفسه.",
    checkQ: "ما الذي يحدد هوية العنصر الكيميائي ولا يتغير في نظائره؟",
    checkOpts: ["العدد الذري", "عدد النيوترونات"],
    checkAnswer: 0,
    checkFeedback: "صحيح! العدد الذري (عدد البروتونات) ثابت لكل ذرات العنصر الواحد."
  },
  {
    tag: "الروابط الكيميائية",
    title: "الرابطة الأيونية مقابل التساهمية",
    leftTitle: "الرابطة الأيونية",
    leftText: "تجاذب كهربائي بين أيونات موجبة وسالبة بعد فقد واكتساب الإلكترونات (غالباً بين فلز ولافلز).",
    rightTitle: "الرابطة التساهمية",
    rightText: "مشاركة في أزواج الإلكترونات بين الذرات لتحقيق الاستقرار (غالباً بين لافلزات).",
    example: "مثال: ملح الطعام (NaCl) رابطة أيونية، بينما جزيء الماء (H₂O) رابطة تساهمية.",
    alert: "تنبيه: الرابطة الأيونية تقوم على التجاذب الكهربائي بين الشحنات المتعاكسة.",
    checkQ: "أي مركب يعتمد على التشارك الإلكتروني بين اللافلزات؟",
    checkOpts: ["الماء H₂O", "ملح الطعام NaCl"],
    checkAnswer: 0,
    checkFeedback: "أحسنت! الهيدروجين والأكسجين يتشاركان الإلكترونات في روابط تساهمية."
  },
  {
    tag: "تغيّرات المادة",
    title: "التغيّر الفيزيائي مقابل الكيميائي",
    leftTitle: "التغيّر الفيزيائي",
    leftText: "يغيّر الشكل أو الحالة الفيزيائية (صلب، سائل، غاز) دون تكوين مادة جديدة.",
    rightTitle: "التغيّر الكيميائي",
    rightText: "يعيد ترتيب الذرات والروابط لينتج مواد جديدة بخصائص مختلفة تماماً.",
    example: "مثال: انصهار الجليد تغيّر فيزيائي، بينما صدأ الحديد أو احتراق الخشب تغيّر كيميائي.",
    alert: "تنبيه: تصاعد غاز أو تغيّر لون دائم أو انطلاق حرارة غالباً ما يشير لتغيّر كيميائي.",
    checkQ: "تحوّل الماء السائل إلى بخار ماء يُعدّ:",
    checkOpts: ["تغيّراً فيزيائياً", "تغيّراً كيميائياً"],
    checkAnswer: 0,
    checkFeedback: "صحيح! الصيغة الكيميائية تبقى H₂O وتغيّرت الحالة الفيزيائية فقط."
  },
  {
    tag: "تصنيف المادة",
    title: "المركّب مقابل المخلوط",
    leftTitle: "المركّب النقي",
    leftText: "اتحاد عنصرين أو أكثر بروابط كيميائية وبنسب كتلية ثابتة لينتج مادة ذات خصائص جديدة.",
    rightTitle: "المخلوط",
    rightText: "مزيج من مادتين أو أكثر تحتفظ فيه كل مادة بخصائصها ويمكن فصلها بطرق فيزيائية.",
    example: "مثال: ثاني أكسيد الكربون (CO₂) مركّب، بينما الهواء الجوي أو الرمل مع الملح مخلوط.",
    alert: "تنبيه: لا يمكن فصل عناصر المركّب بالترشيح أو المغناطيس، بل بتفاعل كيميائي.",
    checkQ: "خليط برادة الحديد مع الرمل يُصنّف على أنه:",
    checkOpts: ["مخلوط", "مركّب كيميائي"],
    checkAnswer: 0,
    checkFeedback: "ممتاز! تحتفظ كل مادة بخصائصها ويمكن فصلهما بالمغناطيس."
  },
  {
    tag: "الأحماض والقواعد",
    title: "الحمض مقابل القاعدة",
    leftTitle: "الحمض",
    leftText: "مادة تطلق أيونات الهيدروجين (H⁺) في المحلول المائي وتحوّل تباع الشمس الأزرق إلى أحمر.",
    rightTitle: "القاعدة",
    rightText: "مادة تقبل البروتونات أو تطلق أيونات الهيدروكسيد (OH⁻) وتحوّل تباع الشمس الأحمر إلى أزرق.",
    example: "مثال: حمض الخليك في الخل، مقابل هيدروكسيد الصوديوم في المختبر.",
    alert: "تنبيه سلامة: يمنع تماماً تذوّق أو لمس المواد الكيميائية لتحديد نوعها.",
    checkQ: "أي لون يظهر على ورقة تباع الشمس في الوسط الحمضي؟",
    checkOpts: ["الأحمر", "الأزرق"],
    checkAnswer: 0,
    checkFeedback: "صحيح! الأحماض تحوّل ورقة تباع الشمس الزرقاء إلى اللون الأحمر."
  },
  {
    tag: "الذوبان والتفاعل",
    title: "الذوبان مقابل التفاعل في الماء",
    leftTitle: "الذوبان الفيزيائي",
    leftText: "انتشار جسيمات المذاب بين جسيمات المذيب لتكوين محلول متجانس دون تغيّر هوية المادة.",
    rightTitle: "التفاعل الكيميائي",
    rightText: "تكوّن مواد جديدة عند التلامس مع الماء مصحوباً بغاز أو حرارة أو راسب.",
    example: "مثال: إذابة السكر في الماء ذوبان، بينما تفاعل الصوديوم مع الماء تفاعل كيميائي.",
    alert: "تنبيه: اختفاء المادة الصلبة في السائل قد يرافقه أحياناً تفاعل وليس مجرد ذوبان.",
    checkQ: "إذابة ملح الطعام في الماء واستعادته بالتبخير تمثل:",
    checkOpts: ["ذوباناً فيزيائياً", "تفاعلاً نووياً"],
    checkAnswer: 0,
    checkFeedback: "صحيح! لم تتكون مادة جديدة ويمكن استعادة الملح بالتبخير."
  },
  {
    tag: "أنواع المخاليط",
    title: "المحلول مقابل المعلّق والغروي",
    leftTitle: "المحلول المتجانس",
    leftText: "جسيماته دقيقة جداً لا تُرى بالعين ولا تترسّب مع الوقت ولا تُفصل بالترشيح العادي.",
    rightTitle: "المعلّق والغروي",
    rightText: "المعلّق تترسّب جسيماته الكبيرة بالركود (كالرمل والماء)، والغروي يشتت الضوء (كالحليب).",
    example: "مثال: الماء المالح محلول، الرمل في الماء معلّق، والحليب غروي.",
    alert: "تنبيه: ظاهرة تشتت الضوء في الغرويات تُعرف بتأثير تندال.",
    checkQ: "إذا ترسّبت الجسيمات في قاع الكأس بعد ترك الخليط ساكناً فهو:",
    checkOpts: ["معلّق", "محلول متجانس"],
    checkAnswer: 0,
    checkFeedback: "أحسنت! ترسّب الجسيمات الكبيرة بالجاذبية يميّز المخلوط المعلّق."
  },
  {
    tag: "الحساب الكيميائي",
    title: "المول مقابل الكتلة المولية",
    leftTitle: "المول (mol)",
    leftText: "وحدة عدّ لكمية المادة تساوي عدداً ثابتاً من الجسيمات (عدد أفوجادرو ≈ 6.022×10²³).",
    rightTitle: "الكتلة المولية (g/mol)",
    rightText: "كتلة مول واحد من المادة بالغرامات، وتُحسب بجمع الكتل الذرية لصيغة المادة.",
    example: "مثال: مول من C ومول من O لهما عدد الذرات نفسه، لكن كتلتهما المولية مختلفة.",
    alert: "تنبيه: تساوي عدد المولات لا يعني تساوي الكتلة بالغرام لاختلاف كتل الذرات.",
    checkQ: "ماذا يساوي عدد الجسيمات في مول واحد من أي مادة نقية؟",
    checkOpts: ["عدد أفوجادرو", "الكتلة الذرية"],
    checkAnswer: 0,
    checkFeedback: "صحيح! المول الواحد يحتوي دائماً على عدد أفوجادرو من الوحدات الصيغية."
  }
];

const questions = [
  { category: "أساسيات العناصر", question: "ما الرقم الذي يحدد هوية العنصر الكيميائي؟", choices: ["عدد النيوترونات", "العدد الذري", "الكتلة الذرية", "عدد مستويات الطاقة"], answer: 1, hint: "ابحث عن الرقم الذي يساوي عدد البروتونات في نواة الذرة.", explanation: "العدد الذري هو عدد البروتونات في النواة، وهو ما يميّز كل عنصر عن غيره." },
  { category: "كيمياء من حولنا", question: "ما الصيغة الكيميائية للماء؟", choices: ["CO₂", "O₂", "H₂O", "NaCl"], answer: 2, hint: "يتكوّن جزيء الماء من ذرتي عنصر واحد وذرة واحدة من عنصر آخر.", explanation: "يتكوّن جزيء الماء H₂O من ذرتي هيدروجين وذرة أكسجين واحدة." },
  { category: "عناصر الحياة", question: "أي عنصر يشكّل أساس المركبات العضوية؟", choices: ["الحديد", "الهيليوم", "الكربون", "الصوديوم"], answer: 2, hint: "رمزه الكيميائي C، وتحتوي أجسام الكائنات الحية على مركباته.", explanation: "الكربون قادر على تكوين روابط متنوعة ومستقرة، لذلك يشكّل أساس الكيمياء العضوية." },
  { category: "الهواء والغلاف الجوي", question: "ما الغاز الأكثر وفرة في الغلاف الجوي للأرض؟", choices: ["الأكسجين", "النيتروجين", "ثاني أكسيد الكربون", "الهيدروجين"], answer: 1, hint: "يشكّل قرابة 78٪ من الهواء الذي يحيط بنا.", explanation: "النيتروجين هو المكوّن الأكبر للغلاف الجوي، بنسبة تقارب 78٪ من حجمه." },
  { category: "تفاعلات كيميائية", question: "ما الغاز الذي ينتج الفقاعات عند تفاعل الخل مع بيكربونات الصوديوم؟", choices: ["الهيدروجين", "الأكسجين", "النيتروجين", "ثاني أكسيد الكربون"], answer: 3, hint: "صيغته CO₂، وهو الغاز نفسه الذي يوجد في المشروبات الفوارة.", explanation: "ينتج غاز ثاني أكسيد الكربون (CO₂) عن تفاعل حمض الخليك مع بيكربونات الصوديوم." },
  { category: "العناصر والتقنية", question: "أي عنصر يُستخدم على نطاق واسع في صناعة الشرائح الإلكترونية؟", choices: ["الكالسيوم", "السيليكون", "الكلور", "الهيليوم"], answer: 1, hint: "شبه فلز اسمه يشبه كلمة «السليكا»، ورمزه Si.", explanation: "يُستخدم السيليكون في أشباه الموصلات، وهي أساس الشرائح الإلكترونية والخلايا الشمسية." },
  { category: "خصائص المواد", question: "ما العنصر الأكثر وفرة في قشرة الأرض من حيث الوزن؟", choices: ["السيليكون", "الأكسجين", "الحديد", "الألومنيوم"], answer: 1, hint: "غاز حيوي يشكل مع السيليكون معظم الصخور والمعادن.", explanation: "الأكسجين هو العنصر الأكثر وفرة وزناً في القشرة الأرضية (نحو 46.6%)." },
  { category: "حالات المادة", question: "ماذا يُسمى تحول المادة مباشرة من الحالة الصلبة إلى الغازية دون مرور بالحالة السائلة؟", choices: ["التكثف", "التبخر", "التسامي", "الانصهار"], answer: 2, hint: "تحدث هذه الظاهرة مع الجليد الجاف (ثاني أكسيد الكربون الصلب).", explanation: "التسامي هو انتقال المادة مباشرة من الصلب إلى الغاز (مثل الثلج الجاف واليود)." },
  { category: "الجدول الدوري", question: "ما اسم المجموعة التي ينتمي إليها الهيليوم والنيون والأرجون؟", choices: ["الفلزات القلوية", "الغازات النبيلة", "الهالوجينات", "أشباه الفلزات"], answer: 1, hint: "تتميز بأنها غازات خاملة نادراً ما تتفاعل كيميائياً.", explanation: "الغازات النبيلة عناصر خاملة تمتلك غلافاً إلكترونياً ممتلئاً تماماً." },
  { category: "كيمياء المنزل", question: "ما الصيغة الكيميائية لملح الطعام العادي؟", choices: ["NaOH", "HCl", "NaCl", "NaHCO₃"], answer: 2, hint: "يتكوّن من اتحاد فلز الصوديوم النشط مع غاز الكلور السام، فينتج مركب مستقر نتناوله بأمان.", explanation: "ملح الطعام يتكون من الصوديوم والكلور وصيغته الكيميائية NaCl." },
  { category: "المولات والكتلة المولية", question: "إذا كان لديك مول واحد من ذرات الكربون (C) ومول واحد من جزيئات الماء (H₂O)، فأي العبارات صحيحة؟", choices: ["يحتويان على الكتلة نفسها بالغرام", "يحتويان على العدد نفسه من الجسيمات الأساسية", "مول الماء يحتوي على ضعف عدد الجسيمات", "لا علاقة بينهما"], answer: 1, hint: "المول وحدة عدّ ثابتة تعادل عدد أفوجادرو من الجسيمات.", explanation: "المول الواحد من أي مادة يضم العدد نفسه من الجسيمات المحددة، بينما تختلف الكتلة المولية." },
  { category: "المولات والكتلة المولية", question: "إذا كانت الكتلة الذرية للهيدروجين 1 g/mol وللأكسجين 16 g/mol، فما الكتلة المولية للماء (H₂O)؟", choices: ["17 g/mol", "18 g/mol", "32 g/mol", "16 g/mol"], answer: 1, hint: "اجمع كتلتي ذرتي هيدروجين وذرة أكسجين واحدة.", explanation: "الحساب: (2 × 1) + (1 × 16) = 18 g/mol." },
  { category: "المحاليل والذوبان", question: "أيٌّ من العمليات التالية يمثل تفاعلاً كيميائياً وليس مجرد ذوبان فيزيائي؟", choices: ["إذابة السكر في الماء الدافئ", "تفاعل الصوديوم مع الماء وانطلاق غاز الهيدروجين", "إذابة ملح الطعام في الماء", "تحريك عصير مخفف بالماء"], answer: 1, hint: "ابحث عن مؤشر يثبت تكوّن مواد جديدة بخصائص مختلفة.", explanation: "الصوديوم يتفاعل مع الماء لينتج مواد جديدة (هيدروكسيد الصوديوم وغاز الهيدروجين)." },
  { category: "المحاليل والذوبان", question: "تُرك كوب يحتوي على رمل مختلط بالماء ساكناً فترسّب الرمل في القاع. كيف يُصنّف هذا الخليط؟", choices: ["محلول متجانس", "مخلوط معلّق", "غروي ثابت", "مركّب نقي"], answer: 1, hint: "الجسيمات الكبيرة التي تترسّب بالركود تميّز هذا النوع.", explanation: "المخلوط المعلّق يحتوي على جسيمات كبيرة نسبياً تترسّب مع الوقت ويمكن فصلها بالترشيح." },
  { category: "الأحماض والقواعد", question: "ما لون ورق تباع الشمس عند غمسه في محلول حمضي؟", choices: ["أزرق", "أخضر", "أحمر", "أصفر"], answer: 2, hint: "الأحمر يدل على الحموضة والأزرق يدل على القاعدية.", explanation: "الأحماض تحول لون ورقة تباع الشمس الزرقاء إلى اللون الأحمر." }
];

const badges = [
  { id: "first-element", icon: "◈", name: "أول اكتشاف", description: "اكتشف عنصرك الأول", achieved: state => state.discovered.length >= 1 },
  { id: "element-explorer", icon: "✧", name: "مستكشف العناصر", description: "اكتشف 5 عناصر مختلفة", achieved: state => state.discovered.length >= 5 },
  { id: "curious-scientist", icon: "⚗", name: "فضول علمي", description: "أجرِ 3 محاكاة افتراضية", achieved: state => state.experiments >= 3 },
  { id: "quiz-master", icon: "✳", name: "خبير التحدّي", description: "أكمل تحدّي المعرفة", achieved: state => state.quizCompleted }
];

const STORAGE_KEY = "shaghaf-chemistry-progress-v1";
const defaultState = () => ({ xp: 0, discovered: [], experiments: 0, quizCompleted: false, bestQuiz: 0, activities: [] });
let state = defaultState();
let activeFilter = "الكل";
let quizIndex = 0;
let quizSet = [];
let viewMode = "cards";
let quizCorrect = 0;
let quizAnswered = false;
let toastTimer;

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];

const QUIZ_LENGTH = 10;
const baseType = element => element.type.replace(/\s*\(متوقع\)$/, "");
const normalizeAr = value => String(value).toLocaleLowerCase("ar").replace(/[\u064B-\u065F\u0640]/g, "").replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").trim();
const shuffle = list => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

function buildQuizSet() {
  return shuffle(questions).slice(0, QUIZ_LENGTH).map(q => {
    const order = shuffle(q.choices.map((choice, index) => ({ choice, index })));
    return { ...q, choices: order.map(o => o.choice), answer: order.findIndex(o => o.index === q.answer) };
  });
}

const catClass = { "فلز قلوي": "alkali", "فلز قلوي ترابي": "earth", "فلز انتقالي": "trans", "فلز بعد انتقالي": "post", "شبه فلز": "metalloid", "لافلز": "nonmetal", "هالوجين": "halogen", "غاز نبيل": "noble", "لانثانيد": "lanth", "أكتينيد": "actin" };

function tablePosition(n) {
  if (n === 1) return [1, 1]; if (n === 2) return [1, 18];
  if (n <= 4) return [2, n - 2]; if (n <= 10) return [2, n + 8];
  if (n <= 12) return [3, n - 10]; if (n <= 18) return [3, n];
  if (n <= 36) return [4, n - 18]; if (n <= 54) return [5, n - 36];
  if (n <= 56) return [6, n - 54]; if (n <= 71) return [9, n - 54];
  if (n <= 86) return [6, n - 68]; if (n <= 88) return [7, n - 86];
  if (n <= 103) return [10, n - 86]; return [7, n - 100];
}

function renderTable(filtered) {
  const table = $("#periodicTable");
  if (!table) return;
  const shown = new Set(filtered.map(element => element.number));
  table.innerHTML = elements.map(element => {
    const [row, col] = tablePosition(element.number);
    const found = state.discovered.includes(element.number);
    return `<button class="pt-cell cat-${catClass[baseType(element)] || "other"}${shown.has(element.number) ? "" : " dim"}${found ? " found" : ""}" style="grid-row:${row};grid-column:${col}" data-element="${element.number}" aria-label="${element.name}"><small>${element.number}</small><b>${element.symbol}</b><span>${element.name}</span></button>`;
  }).join("");
}

function applyViewMode() {
  $("#elementGrid")?.classList.toggle("hidden", viewMode !== "cards");
  $("#periodicWrap")?.classList.toggle("hidden", viewMode !== "table");
}

let audioContext;
function playSound(type) {
  try {
    audioContext = audioContext || new (window.AudioContext || window.webkitAudioContext)();
    const audioCtx = audioContext;
    if (audioCtx.state === "suspended") audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    if (type === "bubble") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(250, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(500, audioCtx.currentTime + 0.25);
      gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.25);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.25);
    } else if (type === "success") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(400, audioCtx.currentTime);
      osc.frequency.setValueAtTime(520, audioCtx.currentTime + 0.12);
      osc.frequency.setValueAtTime(660, audioCtx.currentTime + 0.25);
      gain.gain.setValueAtTime(0.18, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.5);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.5);
    }
  } catch (e) {}
}

function showToast(message) {
  const toast = $("#toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
}

function loadProgress() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return defaultState();
    const data = JSON.parse(saved);
    if (!data || !Array.isArray(data.discovered) || !Array.isArray(data.activities) ||
        !Number.isFinite(data.xp) || !Number.isFinite(data.experiments)) {
      throw new Error("Saved progress has an invalid shape");
    }
    return {
      xp: Math.max(0, data.xp),
      discovered: [...new Set(data.discovered.filter(number => elements.some(element => element.number === number)))],
      experiments: Math.max(0, data.experiments),
      quizCompleted: Boolean(data.quizCompleted),
      bestQuiz: Number.isFinite(data.bestQuiz) ? Math.min(QUIZ_LENGTH * 10, Math.max(0, data.bestQuiz)) : 0,
      activities: data.activities.filter(item => item && typeof item.title === "string" && typeof item.detail === "string" && typeof item.icon === "string" && Number.isFinite(item.xp)).slice(0, 30)
    };
  } catch (error) {
    return defaultState();
  }
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch (error) {
    return false;
  }
}

function addActivity(title, detail, icon, points) {
  state.xp += points;
  state.activities.unshift({ title, detail, icon, xp: points, time: Date.now() });
  state.activities = state.activities.slice(0, 30);
  saveProgress();
  renderProgress();
}

function renderProgress() {
  const earned = badges.filter(badge => badge.achieved(state)).length;
  const setSafeText = (selector, text) => { const el = $(selector); if (el) el.textContent = text; };
  setSafeText("#headerXp", state.xp);
  setSafeText("#homeXp", state.xp);
  setSafeText("#homeElements", state.discovered.length);
  setSafeText("#homeExperiments", state.experiments);
  setSafeText("#homeBadges", earned);
  setSafeText("#journalXp", state.xp);
  setSafeText("#journalElements", state.discovered.length);
  setSafeText("#journalExperiments", state.experiments);
  setSafeText("#badgeCount", `${earned} / ${badges.length}`);
  setSafeText("#quizTotalScore", state.xp);
  renderBadges();
  renderActivities();
  renderElements();
}

function renderBadges() {
  const list = $("#badgeList");
  if (!list) return;
  list.innerHTML = badges.map(badge => {
    const achieved = badge.achieved(state);
    return `<div class="badge-item ${achieved ? "earned" : ""}"><span class="badge-emoji">${badge.icon}</span><span><strong>${badge.name}</strong><small>${achieved ? "تم الحصول عليها" : badge.description}</small></span></div>`;
  }).join("");
}

function formatTime(time) {
  if (!time) return "ضمن رحلتك";
  const minutes = Math.max(0, Math.floor((Date.now() - time) / 60000));
  if (minutes < 1) return "الآن";
  if (minutes < 60) return `قبل ${minutes} د`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `قبل ${hours} س`;
  return `قبل ${Math.floor(hours / 24)} يوم`;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

function renderActivities() {
  const container = $("#activityList");
  if (!container) return;
  if (!state.activities.length) {
    container.innerHTML = '<div class="activity-empty">لم تبدأ رحلتك بعد — اكتشافك الأول ينتظرك ✦</div>';
    return;
  }
  container.innerHTML = state.activities.slice(0, 8).map(activity =>
    `<div class="activity-item"><span class="activity-icon">${escapeHtml(activity.icon)}</span><span class="activity-copy"><strong>${escapeHtml(activity.title)}</strong><small>${escapeHtml(activity.detail)} · ${formatTime(activity.time)}</small></span><span class="activity-xp">+${activity.xp} XP</span></div>`
  ).join("");
}

function renderElements() {
  const searchInput = $("#elementSearch");
  const search = normalizeAr(searchInput?.value || "");
  const exactMatch = search && elements.find(element =>
    String(element.number) === search ||
    normalizeAr(element.symbol) === search ||
    normalizeAr(element.name) === search ||
    normalizeAr(element.latin) === search
  );
  const filtered = elements.filter(element => {
    const matchesType = activeFilter === "الكل" || baseType(element) === activeFilter;
    const matchesSearch = exactMatch
      ? element === exactMatch
      : normalizeAr(`${element.name} ${element.latin} ${element.symbol} ${element.number}`).includes(search);
    return matchesType && matchesSearch;
  });
  const countEl = $("#elementCount");
  if (countEl) countEl.textContent = filtered.length;
  const gridEl = $("#elementGrid");
  if (gridEl) {
    gridEl.innerHTML = filtered.map(element => {
      const discovered = state.discovered.includes(element.number);
      return `<button class="element-card ${discovered ? "discovered" : ""}" data-element="${element.number}" aria-label="تفاصيل عنصر ${element.name}"><span class="element-top"><span class="element-number">${String(element.number).padStart(3, "0")}</span><span class="element-symbol">${element.symbol}</span></span><span class="element-name">${element.name}</span><span class="element-name-latin">${element.latin}</span><span class="element-meta"><span class="element-type">${element.type}</span><span class="element-discover">${discovered ? "تم اكتشافه ✓" : "اكتشف العنصر ←"}</span></span></button>`;
    }).join("");
  }
  const emptyEl = $("#elementEmpty");
  if (emptyEl) emptyEl.classList.toggle("hidden", filtered.length > 0);
  renderTable(filtered);
}

function renderFeatured() {
  const container = $("#featuredElements");
  if (!container) return;
  container.innerHTML = [elements[0], elements[5], elements[7], elements[25]].map(element =>
    `<button class="featured-card" data-element="${element.number}"><span class="featured-symbol">${element.symbol}</span><span><strong>${element.name}</strong><small>${String(element.number).padStart(2, "0")} · ${element.latin}</small></span></button>`
  ).join("");
}

function openElement(number) {
  const element = elements.find(item => item.number === number);
  if (!element) return;
  if (!state.discovered.includes(number)) {
    state.discovered.push(number);
    addActivity(`اكتشاف عنصر ${element.name}`, `${element.symbol} · العدد الذري ${element.number}`, "◈", 10);
    showToast(`✦ اكتشفت عنصر ${element.name} (+10 XP)`);
  }
  const content = $("#elementDialogContent");
  if (content) {
    content.innerHTML = `
      <div class="el-dialog-head">
        <div class="el-dialog-badge">${element.symbol}</div>
        <div>
          <span class="eyebrow">عنصر كيميائي · #${element.number}</span>
          <h2 style="margin:4px 0 2px;font-size:20px">${element.name} (${element.latin})</h2>
          <small style="color:var(--muted)">${element.type}</small>
        </div>
      </div>
      <div class="el-dialog-specs">
        <div class="el-spec-box"><small>العدد الذري</small><strong>${element.number}</strong></div>
        <div class="el-spec-box"><small>الكتلة الذرية</small><strong>${element.mass} u</strong></div>
        <div class="el-spec-box"><small>الحالة القياسية</small><strong>${element.state}</strong></div>
      </div>
      <div class="el-dialog-section"><strong>الخصائص العلمية</strong>${element.description}</div>
      <div class="el-dialog-section"><strong>في حياتنا اليومية</strong>${element.life}</div>
      <div class="el-dialog-section"><strong>لمحة تاريخية</strong>${element.history}</div>
    `;
  }
  $("#elementDialog")?.showModal();
}

function initComparison() {
  const s1 = $("#compareEl1");
  const s2 = $("#compareEl2");
  if (!s1 || !s2) return;
  const optionsHtml = elements.map(el => `<option value="${el.number}">${el.number}. ${el.name} (${el.symbol})</option>`).join("");
  s1.innerHTML = optionsHtml;
  s2.innerHTML = optionsHtml;
  s1.value = "11";
  s2.value = "17";

  const updateComparison = () => {
    const el1 = elements.find(e => e.number === Number(s1.value));
    const el2 = elements.find(e => e.number === Number(s2.value));
    const res = $("#comparisonResults");
    if (!el1 || !el2 || !res) return;
    res.innerHTML = `
      <table class="comparison-table">
        <thead><tr><th>الخاصية</th><th>${el1.name} (${el1.symbol})</th><th>${el2.name} (${el2.symbol})</th></tr></thead>
        <tbody>
          <tr><td>العدد الذري</td><td>${el1.number}</td><td>${el2.number}</td></tr>
          <tr><td>الكتلة الذرية</td><td>${el1.mass} u</td><td>${el2.mass} u</td></tr>
          <tr><td>الفئة</td><td>${el1.type}</td><td>${el2.type}</td></tr>
          <tr><td>الحالة القياسية</td><td>${el1.state}</td><td>${el2.state}</td></tr>
          <tr><td>التواجد والاستخدام</td><td>${el1.life}</td><td>${el2.life}</td></tr>
        </tbody>
      </table>
    `;
  };
  s1.addEventListener("change", updateComparison);
  s2.addEventListener("change", updateComparison);
  updateComparison();
}

function renderLabPreview() {
  const key = $("#reactionSelect")?.value || "vinegar";
  const reaction = reactions[key];
  if (!reaction) return;
  const preview = $("#reactantPreview");
  if (preview) {
    preview.innerHTML = reaction.names.map((item, idx) => `
      ${idx > 0 ? '<div class="reactant-plus">+</div>' : ""}
      <div class="reactant">
        <span class="reactant-symbol">${item.symbol}</span>
        <div><strong>${item.name}</strong><small>${item.detail}</small></div>
      </div>
    `).join("");
  }
  const mLeft = $("#moleculeLeft");
  const mRight = $("#moleculeRight");
  if (mLeft) mLeft.textContent = reaction.names[0].symbol;
  if (mRight) mRight.textContent = reaction.names[1].symbol;
}

function runSimulation() {
  const key = $("#reactionSelect")?.value || "vinegar";
  const reaction = reactions[key];
  const stage = $("#simulationStage");
  const status = $("#simStatus");
  const result = $("#reactionResult");
  const btn = $("#runExperiment");
  if (!reaction || !stage || !status || !result || !btn) return;

  btn.disabled = true;
  stage.classList.add("animating");
  status.className = "sim-status running";
  status.innerHTML = "<i></i> جارٍ التفاعل...";
  playSound("bubble");

  setTimeout(() => {
    stage.classList.remove("animating");
    status.className = "sim-status done";
    status.innerHTML = "<i></i> اكتملت المحاكاة";
    result.innerHTML = `
      <div class="result-equation">${reaction.equation}</div>
      <div class="result-explanation">${reaction.explanation}</div>
      <div class="result-note">محاكاة تعليمية آمنة · تم تسجيل التجربة في سجلّك</div>
    `;
    state.experiments += 1;
    addActivity(`محاكاة: ${reaction.names[0].name} + ${reaction.names[1].name}`, reaction.equation, "⚗", 15);
    showToast("⚗ اكتملت المحاكاة بنجاح (+15 XP)");
    playSound("success");
    btn.disabled = false;
  }, 1300);
}

function renderConcepts() {
  const grid = $("#conceptsGrid");
  if (!grid) return;
  grid.innerHTML = similarConcepts.map((item, idx) => `
    <article class="concept-card">
      <div class="concept-header"><span class="concept-tag">${item.tag}</span></div>
      <h2>${item.title}</h2>
      <div class="concept-compare">
        <div class="concept-side"><strong>${item.leftTitle}</strong><p>${item.leftText}</p></div>
        <div class="concept-side"><strong>${item.rightTitle}</strong><p>${item.rightText}</p></div>
      </div>
      <div class="concept-example">${item.example}</div>
      <div class="concept-alert">${item.alert}</div>
      <div class="concept-check" data-concept="${idx}">
        <p class="concept-check-q">اختبر تمييزك: ${item.checkQ}</p>
        <div class="concept-check-opts">
          ${item.checkOpts.map((opt, optIdx) => `<button class="concept-opt-btn" data-opt="${optIdx}">${opt}</button>`).join("")}
        </div>
        <div class="concept-check-fb hidden"></div>
      </div>
    </article>
  `).join("");
}

function renderQuiz() {
  const card = $("#quizCard");
  if (!card) return;
  const progressText = $("#quizProgressText");
  const progressBar = $("#quizProgressBar");

  if (quizIndex >= quizSet.length) {
    const scoreXp = quizCorrect * 10;
    if (!state.quizCompleted || scoreXp > state.bestQuiz) {
      state.quizCompleted = true;
      state.bestQuiz = Math.max(state.bestQuiz, scoreXp);
    }
    addActivity("إتمام تحدّي المعرفة", `النتيجة: ${quizCorrect} من ${quizSet.length} إجابات صحيحة`, "✳", 20);
    if (progressText) progressText.textContent = `${quizSet.length} / ${quizSet.length}`;
    if (progressBar) progressBar.style.width = "100%";
    card.innerHTML = `
      <div class="quiz-complete">
        <div class="complete-icon">✦</div>
        <h2>أحسنت! أتممت تحدّي المعرفة</h2>
        <p>كل سؤال أجبت عنه يعزّز فهمك للمفاهيم الكيميائية.</p>
        <div class="complete-score">${quizCorrect} / ${quizSet.length} <small>إجابة صحيحة</small></div>
        <button class="button button-primary" id="restartQuiz">↻ تحدٍّ جديد بأسئلة متجددة</button>
      </div>
    `;
    $("#restartQuiz")?.addEventListener("click", () => {
      quizSet = buildQuizSet();
      quizIndex = 0;
      quizCorrect = 0;
      quizAnswered = false;
      renderQuiz();
    });
    return;
  }

  const current = quizSet[quizIndex];
  const pct = Math.round((quizIndex / quizSet.length) * 100);
  if (progressText) progressText.textContent = `${quizIndex} / ${quizSet.length}`;
  if (progressBar) progressBar.style.width = `${pct}%`;

  const keys = ["أ", "ب", "ج", "د"];
  card.innerHTML = `
    <div class="quiz-topline"><span>السؤال ${quizIndex + 1} من ${quizSet.length}</span><strong>${pct}%</strong></div>
    <div class="quiz-progress"><span style="width:${pct}%"></span></div>
    <span class="quiz-category">${current.category}</span>
    <h2 class="quiz-question">${current.question}</h2>
    <div class="answer-list">
      ${current.choices.map((choice, idx) => `<button class="answer-option" data-choice="${idx}"><span class="answer-key">${keys[idx]}</span><span>${choice}</span></button>`).join("")}
    </div>
    <div class="quiz-feedback" id="quizFeedback"></div>
    <div class="quiz-actions">
      <button class="hint-button" id="hintButton">✦ أظهر تلميحاً</button>
      <button class="button button-primary next-button" id="nextQuestion" disabled>${quizIndex === quizSet.length - 1 ? "إنهاء التحدّي" : "التالي ←"}</button>
    </div>
  `;

  $("#hintButton")?.addEventListener("click", () => {
    const fb = $("#quizFeedback");
    if (fb && !quizAnswered) {
      fb.className = "quiz-feedback";
      fb.textContent = `تلميح: ${current.hint}`;
    }
  });

  $$(".answer-option").forEach(btn => {
    btn.addEventListener("click", () => {
      if (quizAnswered) return;
      quizAnswered = true;
      const chosen = Number(btn.dataset.choice);
      const isRight = chosen === current.answer;
      $$(".answer-option").forEach((optionBtn, idx) => {
        optionBtn.disabled = true;
        if (idx === current.answer) optionBtn.classList.add("correct");
        else if (idx === chosen) optionBtn.classList.add("wrong");
      });
      const fb = $("#quizFeedback");
      if (fb) {
        fb.className = `quiz-feedback ${isRight ? "good" : "bad"}`;
        fb.textContent = `${isRight ? "إجابة صحيحة! " : "إجابة غير دقيقة. "}${current.explanation}`;
      }
      if (isRight) {
        quizCorrect += 1;
        state.xp += 10;
        saveProgress();
        renderProgress();
        playSound("success");
      }
      const nextBtn = $("#nextQuestion");
      if (nextBtn) nextBtn.disabled = false;
    });
  });

  $("#nextQuestion")?.addEventListener("click", () => {
    quizIndex += 1;
    quizAnswered = false;
    renderQuiz();
  });
}

const viewTitles = {
  home: "الرئيسية",
  elements: "موسوعة العناصر",
  lab: "المختبر الافتراضي",
  concepts: "المفاهيم المتشابهة",
  quiz: "تحدّي المعرفة",
  journal: "سجل الاكتشافات"
};

function switchView(viewName) {
  if (!viewTitles[viewName]) return;
  $$(".view").forEach(v => v.classList.toggle("active", v.id === `view-${viewName}`));
  $$(".nav-link").forEach(link => link.classList.toggle("active", link.dataset.view === viewName));
  const titleEl = $("#pageTitle");
  if (titleEl) titleEl.textContent = viewTitles[viewName];
  $("#sidebar")?.classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.addEventListener("DOMContentLoaded", () => {
  state = loadProgress();
  quizSet = buildQuizSet();

  const todayEl = $("#todayLabel");
  if (todayEl) {
    todayEl.textContent = new Date().toLocaleDateString("ar-SA", { weekday: "long", year: "numeric", month: "long", day: "numeric" });
  }

  renderFeatured();
  renderProgress();
  renderLabPreview();
  renderConcepts();
  renderQuiz();
  initComparison();

  $$("[data-view]").forEach(btn => btn.addEventListener("click", () => switchView(btn.dataset.view)));
  $$("[data-go]").forEach(btn => btn.addEventListener("click", () => switchView(btn.dataset.go)));

  $("#menuToggle")?.addEventListener("click", () => {
    const sidebar = $("#sidebar");
    const isOpen = sidebar?.classList.toggle("open");
    $("#menuToggle")?.setAttribute("aria-expanded", String(Boolean(isOpen)));
  });

  $("#elementSearch")?.addEventListener("input", renderElements);

  $$(".filter-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      $$(".filter-chip").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      activeFilter = chip.dataset.filter;
      renderElements();
    });
  });

  $$(".mode-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      $$(".mode-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      viewMode = btn.dataset.mode;
      applyViewMode();
    });
  });

  document.addEventListener("click", event => {
    const elBtn = event.target.closest("[data-element]");
    if (elBtn) openElement(Number(elBtn.dataset.element));

    const optBtn = event.target.closest(".concept-opt-btn");
    if (optBtn) {
      const wrap = optBtn.closest(".concept-check");
      const conceptIdx = Number(wrap?.dataset.concept);
      const chosenIdx = Number(optBtn.dataset.opt);
      const item = similarConcepts[conceptIdx];
      if (!item || !wrap) return;
      wrap.querySelectorAll(".concept-opt-btn").forEach((b, i) => {
        b.classList.remove("ok", "no");
        if (i === item.checkAnswer) b.classList.add("ok");
        else if (i === chosenIdx) b.classList.add("no");
      });
      const fb = wrap.querySelector(".concept-check-fb");
      if (fb) {
        fb.textContent = item.checkFeedback;
        fb.classList.remove("hidden");
      }
    }
  });

  $("#reactionSelect")?.addEventListener("change", renderLabPreview);
  $("#runExperiment")?.addEventListener("click", runSimulation);

  $("#openComparison")?.addEventListener("click", () => $("#comparisonDialog")?.showModal());
  $("#comparisonClose")?.addEventListener("click", () => $("#comparisonDialog")?.close());
  $("#dialogClose")?.addEventListener("click", () => $("#elementDialog")?.close());

  $("#aboutButton")?.addEventListener("click", () => $("#aboutDialog")?.showModal());
  $("#aboutClose")?.addEventListener("click", () => $("#aboutDialog")?.close());
  $("#aboutDone")?.addEventListener("click", () => $("#aboutDialog")?.close());

  $("#resetProgress")?.addEventListener("click", () => {
    state = defaultState();
    saveProgress();
    renderProgress();
    showToast("↻ تم بدء رحلة جديدة وتصفير السجل المحلي");
  });
});
