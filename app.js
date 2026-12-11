/* =========================================================
   DHARRA | ذَرّة — وانشرح
   Bilingual Interface (Arabic / English) + Helper Layer
   Keeps original chemistry data and progress storage intact.
========================================================= */

const DHARRA_LANGUAGE_KEY = "dharra-language-v1";

const DHARRA_I18N = {
  ar: {
    pageTitle: "DHARRA | ذَرّة — استكشف العناصر والتفاعلات",
    home: "الرئيسية",
    elements: "موسوعة العناصر",
    lab: "المختبر الافتراضي",
    quiz: "تحدّي المعرفة",
    journal: "سجل الاكتشافات",
    all: "الكل",
    search: "ابحث عن عنصر أو رمز أو رقم ذري...",
    cards: "بطاقات",
    table: "الجدول الدوري",
    compare: "مقارنة العناصر",
    start: "ابدأ المحاكاة",
    ready: "جاهز للتجربة",
    simulation: "منطقة المحاكاة",
    hint: "أحتاج إلى تلميح",
    next: "التالي",
    result: "النتيجة",
    restart: "أعد التحدّي",
    close: "إغلاق",
    discovered: "عناصر مكتشفة",
    experiments: "تجارب افتراضية",
    xp: "نقطة شغف",
    badges: "شارات الشغف",
    activities: "آخر الاكتشافات",
    language: "English",
    solid: "صلب",
    liquid: "سائل",
    gas: "غاز",
    unknown: "غير مؤكد",
    alkali: "فلز قلوي",
    earth: "فلز قلوي ترابي",
    transition: "فلز انتقالي",
    postTransition: "فلز بعد انتقالي",
    metalloid: "شبه فلز",
    nonmetal: "لافلز",
    halogen: "هالوجين",
    noble: "غاز نبيل",
    lanthanide: "لانثانيد",
    actinide: "أكتينيد",
    safety: "هذه التجارب محاكاة رقمية للتعلّم فقط. لا تنفّذ التفاعلات الكيميائية الحقيقية."
  },
  en: {
    pageTitle: "DHARRA | ذَرّة — Explore the Elements",
    home: "Home",
    elements: "Element Encyclopedia",
    lab: "Virtual Laboratory",
    quiz: "Knowledge Challenge",
    journal: "Discovery Journal",
    all: "All",
    search: "Search by element, symbol, or atomic number...",
    cards: "Cards",
    table: "Periodic Table",
    compare: "Compare Elements",
    start: "Start Simulation",
    ready: "Ready to simulate",
    simulation: "Simulation Area",
    hint: "I need a hint",
    next: "Next",
    result: "Results",
    restart: "Try Again",
    close: "Close",
    discovered: "Elements Discovered",
    experiments: "Virtual Experiments",
    xp: "Discovery Points",
    badges: "Achievement Badges",
    activities: "Recent Discoveries",
    language: "العربية",
    solid: "Solid",
    liquid: "Liquid",
    gas: "Gas",
    unknown: "Unknown",
    alkali: "Alkali Metal",
    earth: "Alkaline Earth Metal",
    transition: "Transition Metal",
    postTransition: "Post-transition Metal",
    metalloid: "Metalloid",
    nonmetal: "Nonmetal",
    halogen: "Halogen",
    noble: "Noble Gas",
    lanthanide: "Lanthanide",
    actinide: "Actinide",
    safety: "These are digital educational simulations only. Never perform real chemical reactions based on this simulation."
  }
};

let dharraLanguage = (() => {
  try {
    const saved = localStorage.getItem(DHARRA_LANGUAGE_KEY);
    return saved === "en" ? "en" : "ar";
  } catch {
    return "ar";
  }
})();

const DHARRA_STATIC_TRANSLATIONS = {
  "موسوعة العناصر": "Element Encyclopedia",
  "المختبر الافتراضي": "Virtual Laboratory",
  "تحدّي المعرفة": "Knowledge Challenge",
  "سجل الاكتشافات": "Discovery Journal",
  "عناصر حولك": "Elements Around You",
  "تفاعل بأمان": "Experiment Safely",
  "اختبر فضولك": "Test Your Curiosity",
  "اختر مغامرتك القادمة": "Choose Your Next Adventure",
  "نقطة البداية": "Getting Started",
  "تعرّف": "Explore",
  "جرّب": "Experiment",
  "تحدَّ": "Challenge Yourself",
  "تصفّح الموسوعة": "Explore the Encyclopedia",
  "ادخل المختبر": "Enter the Lab",
  "ابدأ التحدّي": "Start the Challenge",
  "عناصر تستحق الاكتشاف": "Elements Worth Discovering",
  "لقطة من الموسوعة": "From the Encyclopedia",
  "كل العناصر": "All Elements",
  "الجدول الدوري، بحجم فضولك": "The Periodic Table, Powered by Curiosity",
  "تعرّف على العناصر الكيميائية الـ118 واكتشف خصائصها ومكانها في حياتنا.":
    "Explore all 118 chemical elements, their properties, and their role in everyday life.",
  "طريقة العرض": "Display Mode",
  "تصفية حسب نوع العنصر": "Filter by Element Type",
  "عنصراً بانتظارك": "Elements to Explore",
  "لم نعثر على عنصر بهذا الاسم. جرّب البحث بكلمة أخرى.":
    "No matching element found. Try another search.",
  "التعلّم بالمشاهدة": "Learn Through Observation",
  "اختر تفاعلاً موثقاً وشاهد ما يحدث على مستوى الجزيئات — بأمان تام.":
    "Choose a documented reaction and observe what happens at the molecular level.",
  "محاكاة تعليمية": "Educational Simulation",
  "تنبيه مهم:": "Important Safety Notice:",
  "هذه التجارب محاكاة رقمية للتعلّم فقط. لا تخلط مواداً كيميائية حقيقية؛ التجارب الواقعية تتطلب مختبراً مجهزاً وإشراف مختص.":
    "These are digital learning simulations only. Do not mix real chemicals. Practical experiments require a properly equipped laboratory and expert supervision.",
  "تجربتك الافتراضية": "Your Virtual Experiment",
  "اختر التفاعل الكيميائي": "Choose a Chemical Reaction",
  "اختر تفاعلاً تعليمياً موثقاً": "Select an educational reaction",
  "ستُضاف نقطة شغف عند كل محاكاة جديدة.":
    "Discovery points are awarded for each new simulation.",
  "منطقة المحاكاة": "Simulation Area",
  "جاهز للتجربة": "Ready to Simulate",
  "افتراضية • آمنة • تفاعلية": "Virtual • Educational • Interactive",
  "اضغط على «ابدأ المحاكاة» لمشاهدة التفاعل ونتيجته.":
    "Select “Start Simulation” to view the reaction and its result.",
  "معلومة جديدة في كل سؤال": "A New Fact in Every Question",
  "فكّر، اختر، واكتشف السبب العلمي وراء كل إجابة.":
    "Think, choose, and discover the science behind every answer.",
  "تذكّر دائماً": "Always Remember",
  "الخطأ خطوة في طريق الاكتشاف.": "Mistakes Are Part of Discovery.",
  "لا تتسرع في الإجابة. استخدم التلميح إذا احتجت، فالفهم أهم من السرعة.":
    "Take your time. Use a hint when needed. Understanding matters more than speed.",
  "تقدّمك": "Your Progress",
  "كل إجابة تشرح لك لماذا، وليس فقط ما هو الصحيح.":
    "Every answer explains why, not just what is correct.",
  "رحلتك العلمية، لحظة بلحظة": "Your Scientific Journey, Step by Step",
  "كل عنصر وتفاعل وسؤال أجبت عنه يضيف فصلاً إلى رحلتك.":
    "Every element discovered, reaction simulated, and question answered adds a chapter to your journey.",
  "رصيدك الحالي": "Your Current Points",
  "كل فضول يستحق مكافأة.": "Every bit of curiosity deserves a reward.",
  "إنجازاتك": "Your Achievements",
  "ما الذي أنجزته؟": "What Have You Accomplished?",
  "ابدأ رحلة جديدة": "Start a New Journey",
  "العلم يبدأ عندما نتوقف عن اعتبار الأشياء مألوفة.":
    "Science begins when we stop taking things for granted.",
  "— رحلة كل مستكشف تبدأ بسؤال": "— Every explorer's journey begins with a question",
  "مقارنة العناصر جنباً إلى جنب": "Compare Elements Side by Side",
  "اختر عنصرين لمقارنة أعدادهما الذرية، كتلتهما، حالتهما، واستخداماتهما.":
    "Choose two elements to compare their atomic numbers, masses, states, and applications.",
  "العنصر الأول": "First Element",
  "العنصر الثاني": "Second Element",
  "About DHARRA | ذَرّة": "About DHARRA",
  "رائع، لنبدأ": "Great, Let's Begin",
  "أخف العناصر وأكثرها وفرة في الكون. يدخل في تركيب الماء والنجوم.":
    "The lightest and most abundant element in the universe. It is found in water and stars.",
  "غاز خفيف وخامل كيميائياً، اكتُشف أولاً عند رصده في ضوء الشمس.":
    "A lightweight, chemically inert gas first identified in the spectrum of the Sun.",
  "عنصر أساسي في الكيمياء العضوية، وله صور متعددة مثل الغرافيت والألماس.":
    "A fundamental element in organic chemistry, with forms such as graphite and diamond.",
  "غاز عديم اللون والرائحة يشكّل معظم الغلاف الجوي للأرض.":
    "A colourless, odourless gas that makes up most of Earth's atmosphere.",
  "عنصر نشط كيميائياً تحتاج إليه معظم الكائنات الحية في التنفس.":
    "A chemically reactive element required by most living organisms for respiration.",
  "فلز قلوي لين ونشط جداً؛ لذلك لا يوجد حراً في الطبيعة عادةً.":
    "A soft, highly reactive alkali metal that is not usually found freely in nature.",
  "فلز خفيف ولامع، وهو من العناصر المهمة للكائنات الحية.":
    "A lightweight, shiny metal that is important to living organisms.",
  "شبه فلز وفير في القشرة الأرضية، وله خصائص كهربائية مميزة.":
    "An abundant metalloid in Earth's crust with distinctive electrical properties.",
  "هالوجين نشط يوجد في الطبيعة غالباً ضمن مركبات، لا منفرداً.":
    "A reactive halogen usually found in compounds rather than in its elemental form.",
  "فلز قلوي ترابي ضروري لبناء العظام ووظائف الجسم الحيوية.":
    "An alkaline earth metal essential for bones and vital body functions.",
  "فلز قوي ومغناطيسي، ومن أكثر العناصر استخداماً في الصناعة.":
    "A strong, magnetic metal and one of the most widely used industrial elements.",
  "فلز أحمر اللون وموصل ممتاز للحرارة والكهرباء.":
    "A reddish metal and an excellent conductor of heat and electricity."
};

const DHARRA_CATEGORY_EN = {
  "فلز قلوي": "Alkali Metal",
  "فلز قلوي ترابي": "Alkaline Earth Metal",
  "فلز انتقالي": "Transition Metal",
  "فلز بعد انتقالي": "Post-transition Metal",
  "شبه فلز": "Metalloid",
  "لافلز": "Nonmetal",
  "هالوجين": "Halogen",
  "لانثانيد": "Lanthanide",
  "أكتينيد": "Actinide",
  "غاز نبيل": "Noble Gas",
  "غير مصنف": "Unclassified",
  "غير مؤكد": "Unconfirmed",
  "صلب": "Solid",
  "سائل": "Liquid",
  "غاز": "Gas"
};

const DHARRA_REVERSE_STATIC = Object.fromEntries(
  Object.entries(DHARRA_STATIC_TRANSLATIONS).map(([ar, en]) => [en, ar])
);

const DHARRA_ELEMENT_EN =
  typeof elements !== "undefined" && Array.isArray(elements)
    ? Object.fromEntries(elements.map((el) => [el.name, el.latin]))
    : {};

const DHARRA_ELEMENT_AR =
  typeof elements !== "undefined" && Array.isArray(elements)
    ? Object.fromEntries(elements.map((el) => [el.latin, el.name]))
    : {};

let isTranslatingDom = false;

function dharraTranslateText(text, language = dharraLanguage) {
  if (!text || typeof text !== "string") return text;

  if (language === "ar") {
    if (DHARRA_REVERSE_STATIC[text]) return DHARRA_REVERSE_STATIC[text];
    if (DHARRA_ELEMENT_AR[text]) return DHARRA_ELEMENT_AR[text];
    return text;
  }

  if (DHARRA_STATIC_TRANSLATIONS[text]) return DHARRA_STATIC_TRANSLATIONS[text];
  if (DHARRA_ELEMENT_EN[text]) return DHARRA_ELEMENT_EN[text];
  if (DHARRA_CATEGORY_EN[text]) return DHARRA_CATEGORY_EN[text];

  return text;
}

function dharraTranslatePage(root = document.body) {
  if (!root || isTranslatingDom) return;
  isTranslatingDom = true;

  try {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        if (node.parentElement?.closest("script,style,textarea,input,option[data-keep-original]")) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    const textNodes = [];
    while (walker.nextNode()) textNodes.push(walker.currentNode);

    textNodes.forEach((node) => {
      if (!node.__dharraOriginal) {
        node.__dharraOriginal = node.nodeValue;
      }

      const original = node.__dharraOriginal;
      const trimmed = original.trim();
      const translated = dharraTranslateText(trimmed, dharraLanguage);

      if (translated !== trimmed) {
        const leading = original.match(/^\s*/)?.[0] || "";
        const trailing = original.match(/\s*$/)?.[0] || "";
        node.nodeValue = leading + translated + trailing;
      } else if (dharraLanguage === "ar") {
        node.nodeValue = original;
      }
    });

    root.querySelectorAll("[placeholder]").forEach((element) => {
      if (!element.dataset.dharraPlaceholder) {
        element.dataset.dharraPlaceholder = element.getAttribute("placeholder");
      }
      element.setAttribute(
        "placeholder",
        dharraTranslateText(element.dataset.dharraPlaceholder, dharraLanguage)
      );
    });

    root.querySelectorAll("[aria-label]").forEach((element) => {
      if (!element.dataset.dharraAria) {
        element.dataset.dharraAria = element.getAttribute("aria-label");
      }
      element.setAttribute(
        "aria-label",
        dharraTranslateText(element.dataset.dharraAria, dharraLanguage)
      );
    });
  } finally {
    isTranslatingDom = false;
  }
}

function dharraSetLanguage(language) {
  dharraLanguage = language === "en" ? "en" : "ar";

  try {
    localStorage.setItem(DHARRA_LANGUAGE_KEY, dharraLanguage);
  } catch (error) {
    console.warn("DHARRA language preference could not be saved.", error);
  }

  document.documentElement.lang = dharraLanguage;
  document.documentElement.dir = dharraLanguage === "ar" ? "rtl" : "ltr";
  document.title = DHARRA_I18N[dharraLanguage].pageTitle;
  document.body.classList.toggle("language-en", dharraLanguage === "en");
  document.body.classList.toggle("language-ar", dharraLanguage === "ar");

  const button = document.getElementById("dharraLanguageToggle");
  if (button) {
    button.textContent = DHARRA_I18N[dharraLanguage].language;
    button.setAttribute(
      "aria-label",
      dharraLanguage === "ar" ? "Switch to English" : "التبديل إلى العربية"
    );
  }

  dharraTranslatePage();

  if (typeof renderElements === "function") renderElements();
  if (typeof renderFeatured === "function") renderFeatured();
  if (typeof renderProgress === "function") renderProgress();
  if (typeof renderBadges === "function") renderBadges();
  if (typeof renderActivities === "function") renderActivities();
  if (typeof renderReactionPreview === "function") renderReactionPreview();
  if (typeof renderQuiz === "function") renderQuiz();

  window.dispatchEvent(
    new CustomEvent("dharra:languagechange", {
      detail: { language: dharraLanguage }
    })
  );
}

function dharraInstallLanguageControl() {
  const existing = document.getElementById("dharraLanguageToggle");
  if (existing) {
    if (!existing.dataset.bound) {
      existing.dataset.bound = "1";
      existing.addEventListener("click", () => {
        dharraSetLanguage(dharraLanguage === "ar" ? "en" : "ar");
      });
    }
    return;
  }

  const button = document.createElement("button");
  button.type = "button";
  button.id = "dharraLanguageToggle";
  button.dataset.bound = "1";
  button.className = "button button-quiet dharra-language-toggle";
  button.textContent = DHARRA_I18N[dharraLanguage].language;
  button.setAttribute("aria-label", "Switch interface language");
  button.title = "Switch language";

  const topbar = document.querySelector(".topbar");
  const sidebar = document.querySelector(".sidebar");

  if (topbar) {
    topbar.appendChild(button);
  } else if (sidebar) {
    sidebar.appendChild(button);
  } else {
    document.body.appendChild(button);
  }

  button.addEventListener("click", () => {
    dharraSetLanguage(dharraLanguage === "ar" ? "en" : "ar");
  });
}

function dharraInstallTranslationObserver() {
  if (!document.body) return null;

  const observer = new MutationObserver((records) => {
    if (isTranslatingDom) return;
    const hasAddedNodes = records.some(
      (record) => record.type === "childList" && record.addedNodes.length > 0
    );
    if (hasAddedNodes) {
      requestAnimationFrame(() => dharraTranslatePage());
    }
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true
  });

  return observer;
}

/* =========================================================
   FIXES & HELPERS
========================================================= */

const DHARRA_HALOGEN_NUMBERS = new Set([9, 17, 35, 53, 85, 117]);

function dharraBaseType(element) {
  if (!element) return "";
  if (DHARRA_HALOGEN_NUMBERS.has(element.number)) return "هالوجين";
  return String(element.type || "").replace(/\s*\(متوقع\)$/, "");
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

/* =========================================================
   SAFE INITIALIZATION HOOK
========================================================= */

function dharraBootstrapLanguageLayer() {
  dharraInstallLanguageControl();
  dharraInstallTranslationObserver();
  dharraSetLanguage(dharraLanguage);
}

if (typeof initialize === "function" && !initialize.__dharraWrapped) {
  const dharraOriginalInitialize = initialize;
  initialize = function (...args) {
    const result = dharraOriginalInitialize.apply(this, args);
    dharraBootstrapLanguageLayer();
    return result;
  };
  initialize.__dharraWrapped = true;
} else if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", dharraBootstrapLanguageLayer, { once: true });
} else {
  dharraBootstrapLanguageLayer();
}
