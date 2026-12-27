/* WORLDLY - static atlas. Vanilla JS, no build step, no network requests. */
(function () {
  "use strict";

  var GEO = window.WORLDLY_GEO || [];
  var P = window.WORLDLY_PROFILES || {};
  var PROFILES = Object.keys(P).map(function (k) { return P[k]; });
  var BY_SLUG = {};
  var BY_ISO = {};
  PROFILES.forEach(function (p) { BY_SLUG[p.slug] = p; BY_ISO[p.iso2] = p; });
  function profileOf(g) {
    if (!g) return null;
    var bySlug = BY_SLUG[slugify(g.en)];
    var byIso = (g.iso2 && g.iso2 !== "-99") ? (BY_ISO[g.iso2] || null) : null;
    // a written profile wins over the placeholder built from geometry alone
    if (byIso && (!bySlug || bySlug.tier === "basic")) return byIso;
    return bySlug || byIso || null;
  }
  var GEO_BY_ISO = {};
  GEO.forEach(function (g) { GEO_BY_ISO[g.iso2] = g; });
  var GEO_BY_KEY = {};
  GEO.forEach(function (g) {
    g.key = (g.iso2 && g.iso2 !== "-99") ? g.iso2 : slugify(g.en);
    GEO_BY_KEY[g.key] = g;
  });

  function slugify(s) {
    return String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }
  var FACTS = window.WORLDLY_FACTS || {};
  var FLAGS = {"AD": 1, "AE": 1, "AF": 1, "AG": 1, "AI": 1, "AL": 1, "AM": 1, "AO": 1, "AQ": 1, "AR": 1, "AS": 1, "AT": 1, "AU": 1, "AW": 1, "AX": 1, "AZ": 1, "BA": 1, "BB": 1, "BD": 1, "BE": 1, "BF": 1, "BG": 1, "BH": 1, "BI": 1, "BJ": 1, "BL": 1, "BM": 1, "BN": 1, "BO": 1, "BR": 1, "BS": 1, "BT": 1, "BW": 1, "BY": 1, "BZ": 1, "CA": 1, "CD": 1, "CF": 1, "CG": 1, "CH": 1, "CI": 1, "CK": 1, "CL": 1, "CM": 1, "CN-TW": 1, "CN": 1, "CO": 1, "CR": 1, "CU": 1, "CV": 1, "CW": 1, "CY": 1, "CZ": 1, "DE": 1, "DJ": 1, "DK": 1, "DM": 1, "DO": 1, "DZ": 1, "EC": 1, "EE": 1, "EG": 1, "EH": 1, "ER": 1, "ES": 1, "ET": 1, "FI": 1, "FJ": 1, "FK": 1, "FM": 1, "FO": 1, "FR": 1, "GA": 1, "GB": 1, "GD": 1, "GE": 1, "GG": 1, "GH": 1, "GL": 1, "GM": 1, "GN": 1, "GQ": 1, "GR": 1, "GS": 1, "GT": 1, "GU": 1, "GW": 1, "GY": 1, "HK": 1, "HM": 1, "HN": 1, "HR": 1, "HT": 1, "HU": 1, "ID": 1, "IE": 1, "IM": 1, "IN": 1, "IO": 1, "IQ": 1, "IR": 1, "IS": 1, "IT": 1, "JE": 1, "JM": 1, "JO": 1, "JP": 1, "KE": 1, "KG": 1, "KH": 1, "KI": 1, "KM": 1, "KN": 1, "KP": 1, "KR": 1, "KW": 1, "KY": 1, "KZ": 1, "LA": 1, "LB": 1, "LC": 1, "LI": 1, "LK": 1, "LR": 1, "LS": 1, "LT": 1, "LU": 1, "LV": 1, "LY": 1, "MA": 1, "MC": 1, "MD": 1, "ME": 1, "MF": 1, "MG": 1, "MH": 1, "MK": 1, "ML": 1, "MM": 1, "MN": 1, "MO": 1, "MP": 1, "MR": 1, "MS": 1, "MT": 1, "MU": 1, "MV": 1, "MW": 1, "MX": 1, "MY": 1, "MZ": 1, "NA": 1, "NC": 1, "NE": 1, "NF": 1, "NG": 1, "NI": 1, "NL": 1, "NO": 1, "NP": 1, "NR": 1, "NU": 1, "NZ": 1, "OM": 1, "PA": 1, "PE": 1, "PF": 1, "PG": 1, "PH": 1, "PK": 1, "PL": 1, "PM": 1, "PN": 1, "PR": 1, "PS": 1, "PT": 1, "PW": 1, "PY": 1, "QA": 1, "RO": 1, "RS": 1, "RU": 1, "RW": 1, "SA": 1, "SB": 1, "SC": 1, "SD": 1, "SE": 1, "SG": 1, "SH": 1, "SI": 1, "SK": 1, "SL": 1, "SM": 1, "SN": 1, "SO": 1, "SR": 1, "SS": 1, "ST": 1, "SV": 1, "SX": 1, "SY": 1, "SZ": 1, "TC": 1, "TD": 1, "TF": 1, "TG": 1, "TH": 1, "TJ": 1, "TL": 1, "TM": 1, "TN": 1, "TO": 1, "TR": 1, "TT": 1, "TV": 1, "TZ": 1, "UA": 1, "UG": 1, "US": 1, "UY": 1, "UZ": 1, "VA": 1, "VC": 1, "VE": 1, "VG": 1, "VI": 1, "VN": 1, "VU": 1, "WF": 1, "WS": 1, "XK": 1, "YE": 1, "ZA": 1, "ZM": 1, "ZW": 1 };
  function basicProfile(g) {
    var f = FACTS[slugify(g.en)] || {};
    var out = {
      iso2: g.iso2,
      iso3: g.iso3,
      key: g.key,
      slug: slugify(g.en),
      tier: "basic",
      name: { en: g.en, ar: g.ar },
      continent: g.c,
      region: { en: g.s, ar: regionArName(g.s) },
      calling: f.calling || "",
      tld: f.tld || "",
      wiki: f.wiki || null
    };
    ["official", "capital", "currency", "languages", "timezone", "government"].forEach(function (k) {
      if (f[k]) out[k] = f[k];
    });
    return out;
  }
  // Short aliases so a typed or shared link works: /#/country/china, /#/country/usa.
  // An alias never shadows a real slug.
  var SLUG_ALIASES = {
    china: "people-s-republic-of-china",
    usa: "united-states", us: "united-states", america: "united-states",
    uk: "united-kingdom", britain: "united-kingdom", "great-britain": "united-kingdom",
    drc: "democratic-republic-of-the-congo", "dr-congo": "democratic-republic-of-the-congo",
    congo: "republic-of-the-congo", "czechia": "czech-republic",
    "ivory-coast": "ivory-coast", "east-timor": "east-timor",
    "south-korea": "south-korea", "north-korea": "north-korea",
    uae: "united-arab-emirates", "burma": "myanmar",
    "sao-tome-and-principe": "s-o-tom-and-pr-ncipe", "sao-tome": "s-o-tom-and-pr-ncipe",
    "curaçao": "cura-ao", curacao: "cura-ao", "curaçao-island": "cura-ao",
    "åland": "land", aland: "land", "åland-islands": "land",
    "saint-barthélemy": "saint-barth-lemy", "saint-barthelemy": "saint-barth-lemy"
  };
  GEO.forEach(function (g) {
    var short = slugify(String(g.en)
      .replace(/^The /, "")
      .replace(/^People's Republic of /, "")
      .replace(/^Democratic Republic of the /, "")
      .replace(/^Republic of /, "")
      .replace(/^United States of America$/, "usa")
      .replace(/^United Kingdom$/, "uk"));
    if (short && !BY_SLUG[short]) SLUG_ALIASES[short] = SLUG_ALIASES[short] || slugify(g.en);
  });
  Object.keys(SLUG_ALIASES).forEach(function (a) {
    if (BY_SLUG[a]) return;
    var target = BY_SLUG[SLUG_ALIASES[a]] ? SLUG_ALIASES[a] : null;
    if (!target) {
      var g2 = GEO.filter(function (x) { return slugify(x.en) === SLUG_ALIASES[a]; })[0];
      if (g2) target = slugify(g2.en);
    }
    if (target && BY_SLUG[target]) BY_SLUG[a] = BY_SLUG[target];
  });

  GEO.forEach(function (g) {
    var slug = slugify(g.en);
    if (!BY_SLUG[slug]) {
      var bp = basicProfile(g);
      BY_SLUG[slug] = bp;
      if (g.iso2 && g.iso2 !== "-99" && !BY_ISO[g.iso2]) BY_ISO[g.iso2] = bp;
    }
  });

  var CONTINENTS = ["Africa", "Asia", "Europe", "North America", "South America", "Oceania", "Antarctica"];
  var CONT_COLOR = {
    Africa: "#2f5d50", Asia: "#3b4a78", Europe: "#5b4a6b",
    "North America": "#2c5a6e", "South America": "#6b4a3f",
    Oceania: "#4a5f3a", Antarctica: "#39445a"
  };

  var S = {
    en: {
      dir: "ltr", code: "EN",
      tagline: "Explore. Understand. Connect.",
      nav: { explore: "Explore", countries: "Countries", compare: "Compare", quiz: "Quiz", about: "About & sources" },
      heroTitle: "Discover the world, one country at a time",
      heroLede: "An interactive map of {units} countries. Every country opens on a page with its World Bank figures, the year on each number and its world rank, plus its key facts. {written} carry a written profile.",
      ctaExplore: "Open the map", ctaQuiz: "Take the quiz",
      searchLabel: "Search a country, capital, currency or continent",
      searchPlaceholder: "Try Japan, Cairo, Nigeria, yen...",
      searchEmpty: "No country matches that.",
      mapTitle: "World map",
      mapHint: "Tap a country to see what we have on it.",
      viewFlat: "Flat map", viewGlobe: "Globe",
      colourBy: "Colour the map by", noIndicator: "Continent colours", indicatorYear: "year", worldRank: "world rank",
      noData: "no World Bank data",
      globeHint: "Drag to spin the globe. Arrow keys work too.",
      mapSearch: "Find a country on the map", mapSearchPh: "Country name...", mapSearchEmpty: "No country by that name.",
      zoomIn: "Zoom in", zoomOut: "Zoom out", zoomReset: "Whole world", zoomHint: "Drag to move, scroll or pinch to zoom.",
      showing: "Showing", openPage: "Open the page", backToWorld: "Whole world",
      listTitle: "All countries", listFilter: "Filter the list",
      palTitle: "Governorates",
      palMeta: "16 governorates: 11 in the West Bank and 5 in the Gaza Strip",
      palName: "Governorate", palArea: "Area (km²)", palPop: "Population (2017)", palSub: "Administrative subdivisions",
      palWestBank: "West Bank", palGaza: "Gaza Strip",
      palSource: "Source: Arabic Wikipedia, \"Governorates of Palestine\"; English names from the English Wikipedia article on the same subject.",
      govTitle: "Governorates and markaz",
      govMeta: "27 governorates, and the markaz inside each",
      govMarkaz: "Markaz", govSeat: "Administrative seat", govCities: "Cities", govDistricts: "Districts", govVillages: "Villages",
      govOpen: "Open governorate", govAll: "All governorates", govSource: "Markaz lists: Arabic Wikipedia, \"List of markaz of Egypt\"; English names: Egypt Common Operational Dataset (CAPMAS/OCHA).",
      govNoMarkaz: "This governorate is divided into districts rather than markaz.",
      divisionsTitle: "Administrative divisions",
      divisionsMeta: "first-level divisions, Natural Earth",
      divisionsUnits: "divisions", divisionsDrawn: "drawn", divisionsOutside: "off the map",
      compareTitle: "Compare two countries",
      compareLede: "Pick any two countries and read their numbers and facts side by side. Every figure keeps the year it was measured and links to its source.",
      compareA: "First country", compareB: "Second country", compareSwap: "Swap",
      compareNumbers: "Numbers", compareFacts: "At a glance", compareNone: "Nothing recorded for this row yet.",
      compareShare: "Copy this link", compareCopied: "Link copied",
      compareOpenA: "Open profile", compareNeed: "Choose two different countries.",
      larger: "larger", smaller: "smaller",
      allContinents: "All continents",
      legendCovered: "Written profile ready",
      legendOther: "Map only for now",
      reset: "Reset view",
      selectionEmpty: "Tap any country on the map.",
      openProfile: "Open the profile",
      profileSoon: "This profile is not written yet. You can read the Wikipedia article instead.",
      wikipedia: "Wikipedia",
      mapAria: "World map with {units} countries. Use the search box or the country list for keyboard access.",
      featuredTitle: "{deep} countries with written profiles",
      featuredMeta: "one per region, plus three in Africa",
      countryOfDay: "Country of the day",
      allCountriesTitle: "All {units} countries",
      allCountriesMeta: "covered by the map; written profiles are marked",
      noProfile: "map only",
      capital: "Capital", continent: "Continent", region: "Region", population: "Population",
      official: "Official name", currency: "Currency", languages: "Languages", timezone: "Time zone",
      calling: "Calling code", tld: "Internet domain", government: "Government", established: "Founded / independence",
      atAGlance: "At a glance",
      numbersTitle: "Numbers",
      numbersMeta: "World Bank Open Data, latest year available",
      noWbData: "The World Bank does not publish figures for this territory.",
      outlineTitle: "Outline",
      sourcesTitle: "Sources for this page",
      sourcesNoteNoWb: "The World Bank publishes no figures for this unit, so there are no numbers on this page. The written sections are condensed from the English Wikipedia article, in the editor's own words, and every section links to it.",
      sourcesNote: "Numbers come from the World Bank with the year shown on each figure. The written sections are condensed from the English Wikipedia article, in the editor's own words, and every section links to it.",
      back: "Back to the map",
      quizTitle: "Quiz",
      quizLede: "Eight questions built only from the facts on these pages. Nothing is made up: the right answer is always one of the {deep} written profiles.",
      quizStart: "Start the quiz",
      quizQuestion: "Question {n} of {total}",
      quizScore: "You got {score} of {total} right.",
      quizAgain: "Play again",
      quizNext: "Next question",
      quizRight: "Right.",
      quizWrong: "Not quite.",
      quizAnswer: "The answer is {a}.",
      aboutTitle: "What this is, and what it is not",
      sectionNames: {
        overview: "Overview", geography: "Geography", people: "People", history: "History",
        politics: "Politics and government", economy: "Economy", culture: "Culture",
        nature: "Nature and environment", tourism: "Tourism", education: "Education",
        technology: "Science and technology", relations: "International relations",
        science: "Science and research", health: "Health", sport: "Sport", cuisine: "Cuisine"
      },
      numNames: {
        pop: "Population", area: "Area (km²)", gdp: "GDP (current US$)",
        gdppc: "GDP per person (US$)", life: "Life expectancy (years)",
        net: "Internet users (% of population)", urban: "Urban population (% of population)"
      },
      footer: "WORLDLY — an interactive atlas of the world. Facts checked 26 December 2026.",
      langLabel: "Language", countriesCount: "{units} countries", antarcticaNote: "Antarctica has no sovereign states, so it carries no profile." 
    },
    ar: {
      dir: "rtl", code: "AR",
      tagline: "اكتشف. افهم. تواصل.",
      nav: { explore: "استكشاف", countries: "الدول", compare: "المقارنة", quiz: "اختبار", about: "عن الموقع والمصادر" },
      heroTitle: "اكتشف العالم، دولةً دولة",
      heroLede: "خريطة تفاعلية لـ{units} دولة. كل دولة تفتح على صفحة فيها أرقامها من البنك الدولي بسنة كل رقم وترتيبها العالمي وأساسياتها، و{written} منها بملف مكتوب.",
      ctaExplore: "افتح الخريطة", ctaQuiz: "جرّب الاختبار",
      searchLabel: "ابحث عن دولة أو عاصمة أو عملة أو قارة",
      searchPlaceholder: "مثلًا: اليابان، القاهرة، نيجيريا، الين...",
      searchEmpty: "مفيش دولة بالاسم ده.",
      mapTitle: "خريطة العالم",
      mapHint: "اضغط على أي دولة تشوف عندنا إيه عنها.",
      viewFlat: "الخريطة المسطحة", viewGlobe: "الكرة الأرضية",
      colourBy: "لوّن الخريطة بـ", noIndicator: "ألوان القارات", indicatorYear: "سنة", worldRank: "الترتيب العالمي",
      noData: "مفيش بيانات بنك دولي",
      globeHint: "اسحب الكرة لتدويرها، وأسهم الكيبورد بتشتغل كمان.",
      mapSearch: "دوّر على دولة على الخريطة", mapSearchPh: "اسم الدولة...", mapSearchEmpty: "مفيش دولة بالاسم ده.",
      zoomIn: "تكبير", zoomOut: "تصغير", zoomReset: "العالم كله", zoomHint: "اسحب للتحريك، وقرّب بالعجلة أو بإصبعين.",
      showing: "معروض", openPage: "افتح الصفحة", backToWorld: "العالم كله",
      listTitle: "كل الدول", listFilter: "فلتر القايمة",
      palTitle: "المحافظات",
      palMeta: "١٦ محافظة: ١١ في الضفة الغربية و٥ في قطاع غزة",
      palName: "المحافظة", palArea: "المساحة (كم²)", palPop: "السكان (٢٠١٧)", palSub: "التقسيمات الإدارية",
      palWestBank: "الضفة الغربية", palGaza: "قطاع غزة",
      palSource: "المصدر: ويكيبيديا العربية، «محافظات فلسطين»، والأسماء الإنجليزية من مقال ويكيبيديا الإنجليزية عن الموضوع نفسه.",
      govTitle: "المحافظات والمراكز",
      govMeta: "٢٧ محافظة، والمراكز اللي جوه كل واحدة",
      govMarkaz: "المركز", govSeat: "القاعدة الإدارية", govCities: "مدن", govDistricts: "أحياء", govVillages: "قرى",
      govOpen: "افتح المحافظة", govAll: "كل المحافظات", govSource: "قوائم المراكز: ويكيبيديا العربية، «قائمة مراكز مصر». الأسماء الإنجليزية: قاعدة البيانات المشتركة لمصر (الجهاز المركزي للتعبئة العامة والإحصاء والأمم المتحدة).",
      govNoMarkaz: "المحافظة دي مقسمة لأحياء مش مراكز.",
      divisionsTitle: "التقسيمات الإدارية",
      divisionsMeta: "تقسيمات المستوى الأول، Natural Earth",
      divisionsUnits: "تقسيم", divisionsDrawn: "مرسومًا على الخريطة", divisionsOutside: "خارجها",
      compareTitle: "قارن بين دولتين",
      compareLede: "اختار أي دولتين وشوف أرقامهم ومعلوماتهم جنب بعض. كل رقم جنبه السنة اللي اتقاس فيها ورابط مصدره.",
      compareA: "الدولة الأولى", compareB: "الدولة التانية", compareSwap: "بدّل",
      compareNumbers: "الأرقام", compareFacts: "نظرة سريعة", compareNone: "مفيش بيانات مسجّلة في السطر ده لسه.",
      compareShare: "انسخ اللينك", compareCopied: "اللينك اتنسخ",
      compareOpenA: "افتح الملف", compareNeed: "اختار دولتين مختلفتين.",
      larger: "أكبر", smaller: "أصغر",
      allContinents: "كل القارات",
      legendCovered: "ملف مكتوب جاهز",
      legendOther: "الخريطة بس حاليًا",
      reset: "إرجاع الخريطة",
      selectionEmpty: "اضغط على أي دولة في الخريطة.",
      openProfile: "افتح الملف",
      profileSoon: "ملف الدولة ده لسه مش مكتوب. تقدر تقرا مقال ويكيبيديا بدلًا منه.",
      wikipedia: "ويكيبيديا",
      mapAria: "خريطة العالم وفيها {units} دولة. استخدم مربع البحث أو قائمة الدول للوصول من الكيبورد.",
      featuredTitle: "{deep} دولة بملفات مكتوبة",
      featuredMeta: "دولة من كل منطقة، وثلاث من أفريقيا",
      countryOfDay: "دولة اليوم",
      allCountriesTitle: "كل الـ{units} دولة",
      allCountriesMeta: "الموجودة على الخريطة، والملفات المكتوبة معلّمة",
      noProfile: "خريطة فقط",
      capital: "العاصمة", continent: "القارة", region: "المنطقة", population: "عدد السكان",
      official: "الاسم الرسمي", currency: "العملة", languages: "اللغات", timezone: "التوقيت",
      calling: "مفتاح الاتصال", tld: "النطاق", government: "نظام الحكم", established: "النشأة والاستقلال",
      atAGlance: "نظرة سريعة",
      numbersTitle: "الأرقام",
      numbersMeta: "بيانات البنك الدولي، أحدث سنة متاحة",
      noWbData: "البنك الدولي مش بينشر أرقام عن المنطقة دي.",
      outlineTitle: "الحدود",
      sourcesTitle: "مصادر هذه الصفحة",
      sourcesNoteNoWb: "البنك الدولي مش بينشر أرقام عن المنطقة دي، فمافيش أرقام في الصفحة. النصوص المكتوبة مختصرة من مقال ويكيبيديا الإنجليزية بأسلوب المحرر، وكل قسم فيه رابط للمقال.",
      sourcesNote: "الأرقام من البنك الدولي مع السنة المكتوبة بجانب كل رقم. النصوص المكتوبة مختصرة من مقال ويكيبيديا الإنجليزية بأسلوب المحرر، وكل قسم فيه رابط للمقال.",
      back: "رجوع للخريطة",
      quizTitle: "اختبار",
      quizLede: "تمانية أسئلة مبنية على معلومات الصفحات دي فقط. مفيش حاجة مخترعة: الإجابة الصح دايمًا في الملفات الاثنتي عشرة.",
      quizStart: "ابدأ الاختبار",
      quizQuestion: "سؤال {n} من {total}",
      quizScore: "جاوبت صح {score} من {total}.",
      quizAgain: "العب تاني",
      quizNext: "السؤال التالي",
      quizRight: "صح.",
      quizWrong: "مش بالظبط.",
      quizAnswer: "الإجابة هي {a}.",
      aboutTitle: "الموقع ده إيه، وإيه اللي مش فيه",
      sectionNames: {
        overview: "نبذة", geography: "الجغرافيا", people: "السكان", history: "التاريخ",
        politics: "السياسة والحكم", economy: "الاقتصاد", culture: "الثقافة",
        nature: "البيئة والطبيعة", tourism: "السياحة", education: "التعليم",
        technology: "العلوم والتقنية", relations: "العلاقات الدولية",
        science: "العلوم والبحث", health: "الصحة", sport: "الرياضة", cuisine: "المطبخ"
      },
      numNames: {
        pop: "عدد السكان", area: "المساحة (كم²)", gdp: "الناتج المحلي (دولار جاري)",
        gdppc: "الناتج للفرد (دولار)", life: "متوقع العمر (سنة)",
        net: "مستخدمو الإنترنت (% من السكان)", urban: "سكان المدن (% من السكان)"
      },
      footer: "WORLDLY — أطلس العالم التفاعلي. المعلومات اتراجعت في 26 ديسمبر 2026.",
      langLabel: "اللغة", countriesCount: "{units} دولة", antarcticaNote: "القارة القطبية الجنوبية مفيش فيها دول ذات سيادة، فمالهاش ملف." 
    }
  };


  var INDICATORS = [
    { k: "pop", f: "num", en: "Population", ar: "عدد السكان" },
    { k: "popgrow", f: "pct", en: "Population growth (annual %)", ar: "نمو السكان (سنوي %)" },
    { k: "life", f: "years", en: "Life expectancy", ar: "متوقع العمر" },
    { k: "imr", f: "per1000", en: "Infant mortality (per 1,000)", ar: "وفيات الرضع (لكل ألف)" },
    { k: "fert", f: "dec1", en: "Fertility rate", ar: "معدل الخصوبة" },
    { k: "urban", f: "pct", en: "Urban population (%)", ar: "سكان المدن (%)" },
    { k: "area", f: "num", en: "Area (km²)", ar: "المساحة (كم²)" },
    { k: "forest", f: "pct", en: "Forest area (% of land)", ar: "مساحة الغابات (% من الأرض)" },
    { k: "gdp", f: "usd", en: "GDP (current US$)", ar: "الناتج المحلي (دولار جاري)" },
    { k: "gdppc", f: "usdpc", en: "GDP per person (US$)", ar: "الناتج للفرد (دولار)" },
    { k: "gdpgrow", f: "pct", en: "GDP growth (annual %)", ar: "نمو الناتج (سنوي %)" },
    { k: "manuf", f: "pct", en: "Manufacturing (% of GDP)", ar: "الصناعة التحويلية (% من الناتج)" },
    { k: "agri", f: "pct", en: "Agriculture (% of GDP)", ar: "الزراعة (% من الناتج)" },
    { k: "exports", f: "pct", en: "Exports (% of GDP)", ar: "الصادرات (% من الناتج)" },
    { k: "imports", f: "pct", en: "Imports (% of GDP)", ar: "الواردات (% من الناتج)" },
    { k: "debt", f: "pct", en: "Central government debt (% of GDP)", ar: "دين الحكومة (% من الناتج)" },
    { k: "gini", f: "dec1", en: "Gini index", ar: "مؤشر جيني" },
    { k: "net", f: "pct", en: "Internet users (%)", ar: "مستخدمو الإنترنت (%)" },
    { k: "mobile", f: "per100", en: "Mobile subscriptions (per 100)", ar: "اشتراكات المحمول (لكل 100)" },
    { k: "school", f: "pct", en: "Secondary school enrolment (% gross)", ar: "الالتحاق بالثانوي (% إجمالي)" },
    { k: "edusp", f: "pct", en: "Education spending (% of GDP)", ar: "الإنفاق على التعليم (% من الناتج)" },
    { k: "healthsp", f: "pct", en: "Health spending (% of GDP)", ar: "الإنفاق على الصحة (% من الناتج)" },
    { k: "u5", f: "per1000", en: "Under-5 mortality (per 1,000)", ar: "وفيات الأطفال دون الخامسة (لكل ألف)" },
    { k: "unemp", f: "pct", en: "Unemployment (%)", ar: "البطالة (%)" },
    { k: "labor", f: "pct", en: "Labour force participation (%)", ar: "المشاركة في قوة العمل (%)" },
    { k: "co2", f: "dec1", en: "CO₂ emissions per person (tonnes)", ar: "انبعاثات الكربون للفرد (طن)" },
    { k: "elec", f: "pct", en: "Access to electricity (%)", ar: "الوصول للكهرباء (%)" },
    { k: "age65", f: "pct", en: "Population aged 65+ (%)", ar: "السكان فوق 65 (%)" }
  ];
  var IND_BY_KEY = {};
  INDICATORS.forEach(function (d) { IND_BY_KEY[d.k] = d; });
  var CHORO = ["#0f2438", "#17405f", "#1f5d87", "#2f81ad", "#4fa8d0", "#8ed3ee"];

  function indValue(g, key) {
    var wb = NUM[numKey(g)];
    return wb && wb[key] ? wb[key] : null;
  }
  function fmtInd(f, v) {
    if (v == null) return "—";
    if (f === "usd") return "$" + big(v);
    if (f === "usdpc") return "$" + num(v);
    if (f === "pct") return pct(v);
    if (f === "years" || f === "dec1" || f === "per100") return v.toFixed(1);
    if (f === "per1000") return num(v);
    return num(v);
  }
  function choropleth(key) {
    var vals = [];
    GEO.forEach(function (g) {
      var r = indValue(g, key);
      if (r && isFinite(r[0])) vals.push(r[0]);
    });
    vals.sort(function (a, b) { return a - b; });
    if (!vals.length) return null;
    var breaks = [];
    for (var i = 1; i < CHORO.length; i++) breaks.push(vals[Math.floor((i / CHORO.length) * (vals.length - 1))]);
    return { breaks: breaks, min: vals[0], max: vals[vals.length - 1], n: vals.length };
  }
  function choroplethColor(g, key, scale) {
    var r = indValue(g, key);
    if (!r || !scale) return "#131d2e";
    var v = r[0], i = 0;
    while (i < scale.breaks.length && v > scale.breaks[i]) i++;
    return CHORO[Math.min(i, CHORO.length - 1)];
  }

  var QUIZ_DEFAULT = { mode: "locate", scope: "world", level: "normal", started: false };
  var state = { lang: "ar", selected: null, continent: null, quiz: null, view: "flat", cmp: null, indicator: null };

  try {
    var saved = window.localStorage && window.localStorage.getItem("worldly.lang");
    if (saved === "en" || saved === "ar") state.lang = saved;
  } catch (e) { /* storage may be blocked; keep default */ }

  var COUNTS = null;
  function counts() {
    if (COUNTS) return COUNTS;
    if (typeof GEO === "undefined" || !GEO.length) return null;
    if (typeof PROFILES === "undefined" || !PROFILES.length) return null;
    // PROFILES is the set the featured grid and the quiz render, so every count comes from it
    var deep = PROFILES.length;
    COUNTS = { units: GEO.length, written: deep, deep: deep };
    return COUNTS;
  }
  function fillCounts(L) {
    var c = counts();
    if (!c) return L;
    Object.keys(L).forEach(function (k) {
      var v = L[k];
      if (typeof v === "string" && v.indexOf("{") >= 0) {
        L[k] = v.replace(/\{units\}/g, c.units).replace(/\{written\}/g, c.written).replace(/\{deep\}/g, c.deep);
      }
    });
    return L;
  }
  function t() { return fillCounts(S[state.lang]); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function num(v) {
    if (v == null) return "—";
    return new Intl.NumberFormat(state.lang === "ar" ? "ar-EG-u-nu-latn" : "en-US").format(Math.round(v));
  }
  function big(v) {
    if (v == null) return "—";
    var units = state.lang === "ar"
      ? [[1e12, "تريليون"], [1e9, "مليار"], [1e6, "مليون"]]
      : [[1e12, "trillion"], [1e9, "billion"], [1e6, "million"]];
    for (var i = 0; i < units.length; i++) {
      if (Math.abs(v) >= units[i][0]) {
        var n = v / units[i][0];
        var s = n >= 100 ? Math.round(n).toString() : n.toFixed(2).replace(/\.00$/, "");
        return s + " " + units[i][1];
      }
    }
    return num(v);
  }
  function pct(v) { return v == null ? "—" : v.toFixed(1).replace(/\.0$/, "") + "%"; }
  function other(lang) { return lang === "ar" ? "en" : "ar"; }

  function geoFor(p) { return GEO_BY_KEY[p.key || p.iso2] || null; }

  // entities with no ISO code carry a flag file of their own; keyed by slug and by English name
  var SPECIAL_FLAGS = {
    "somaliland": "somaliland",
    "northern-cyprus": "northern-cyprus",
    "somaliland|name": "somaliland",
    "turkish republic of northern cyprus|name": "northern-cyprus"
  };
  function specialFlag(p) {
    if (!p) return "";
    var en = (p.name && p.name.en) || p.en || "";
    if (/somaliland/i.test(en)) return "somaliland";
    if (/northern cyprus/i.test(en)) return "northern-cyprus";
    var keys = [p.slug || "", slugify(en) + "|name", slugify(en)];
    for (var i = 0; i < keys.length; i++) if (keys[i] && SPECIAL_FLAGS[keys[i]]) return SPECIAL_FLAGS[keys[i]];
    return "";
  }
  function flagImg(p, cls) {
    if (!p) return "";
    var code = FLAGS[p.iso2] ? String(p.iso2).toLowerCase() : specialFlag(p);
    if (!code) {
      return '<span class="' + cls + ' flag-mono" aria-hidden="true">' + esc(p.iso2 === "-99" ? "•" : p.iso2) + "</span>";
    }
    var src = "assets/flags/" + code + ".svg?v=20261227002906";
    return '<img class="' + cls + '" src="' + src + '" alt="" width="40" height="26" loading="lazy" decoding="async">';
  }

  var DIV = window.WORLDLY_DIVISIONS || {};
  var EGYPT = window.WORLDLY_EGYPT || {};
  var PAL = window.WORLDLY_PALESTINE || {};
  var EGGEO = window.WORLDLY_EGYPT_GEO || {};
  // The seven governorates administered as districts rather than markaz have no markaz list,
  // so their names are carried here to keep their pages addressable.
  var EG_URBAN = {
    "cairo": { ar: "القاهرة", en: "Cairo" },
    "port-said": { ar: "بورسعيد", en: "Port Said" },
    "suez": { ar: "السويس", en: "Suez" },
    "red-sea": { ar: "البحر الأحمر", en: "Red Sea" },
    "matrouh": { ar: "مطروح", en: "Matrouh" },
    "north-sinai": { ar: "شمال سيناء", en: "North Sinai" },
    "south-sinai": { ar: "جنوب سيناء", en: "South Sinai" }
  };
  function urbanByArabic(k) {
    for (var s3 in EG_URBAN) if (EG_URBAN[s3].ar === k) return s3;
    return null;
  }
  var OUT = window.WORLDLY_OUTLINES || {};
  var outLoading = false, outQueue = [];
  function ensureOutlines(cb) {
    if (window.WORLDLY_OUTLINES) { OUT = window.WORLDLY_OUTLINES; if (cb) cb(); return; }
    if (cb) outQueue.push(cb);
    if (outLoading) return;
    outLoading = true;
    var el = document.createElement("script");
    el.src = "data/outlines.js?v=20261227002906";
    el.onload = function () {
      outLoading = false;
      OUT = window.WORLDLY_OUTLINES || {};
      var q = outQueue; outQueue = [];
      for (var i = 0; i < q.length; i++) { try { q[i](); } catch (e) {} }
    };
    el.onerror = function () { outLoading = false; outQueue = []; };
    document.body.appendChild(el);
  }
  function outlineHTML(p) {
    var o = OUT[(p.iso3 && p.iso3 !== "-99") ? p.iso3 : p.iso2] || OUT[p.iso2];
    var g = geoFor(p);
    if (!o || !g) return "";
    var T = t();
    var padX = (o.b[2] - o.b[0]) * 0.06 + 0.6, padY = (o.b[3] - o.b[1]) * 0.06 + 0.6;
    var vb = [o.b[0] - padX, o.b[1] - padY, (o.b[2] - o.b[0]) + padX * 2, (o.b[3] - o.b[1]) + padY * 2];
    return '<section class="section outline"><div class="section-head"><h2>' + esc(T.outlineTitle) +
      '</h2></div><div class="outline-map"><svg viewBox="' + vb.join(" ") +
      '" preserveAspectRatio="xMidYMid meet" role="img" aria-label="' + esc(p.name[state.lang]) + '"><path d="' + o.d + '"></path></svg></div></section>';
  }
  var egyGeoLoading = false, egyGeoQueue = [];
  function ensureEgyptGeo(cb) {
    if (window.WORLDLY_EGYPT_GEO) { EGGEO = window.WORLDLY_EGYPT_GEO; if (cb) cb(); return; }
    if (cb) egyGeoQueue.push(cb);
    if (egyGeoLoading) return;
    egyGeoLoading = true;
    var el = document.createElement("script");
    el.src = "data/egypt-geo.js?v=20261227002906";
    el.onload = function () {
      egyGeoLoading = false;
      EGGEO = window.WORLDLY_EGYPT_GEO || {};
      var q = egyGeoQueue; egyGeoQueue = [];
      for (var i = 0; i < q.length; i++) { try { q[i](); } catch (e) {} }
    };
    el.onerror = function () { egyGeoLoading = false; egyGeoQueue = []; };
    document.body.appendChild(el);
  }

  var divLoading = false, divQueue = [];
  function ensureDivisions(cb) {
    if (window.WORLDLY_DIVISIONS) { DIV = window.WORLDLY_DIVISIONS; if (cb) cb(); return; }
    if (cb) divQueue.push(cb);
    if (divLoading) return;
    divLoading = true;
    var el = document.createElement("script");
    el.src = "data/divisions.js?v=20261227002906";
    el.onload = function () {
      divLoading = false;
      DIV = window.WORLDLY_DIVISIONS || {};
      DIV_INDEX = null;
      var q = divQueue; divQueue = [];
      for (var i = 0; i < q.length; i++) { try { q[i](); } catch (e) {} }
    };
    el.onerror = function () { divLoading = false; divQueue = []; };
    document.body.appendChild(el);
  }
  var PHOTOS = window.WORLDLY_PHOTOS || {}; // photograph layer is staged; enabled once each country's image is verified
  function photoHTML(p) {
    var ph = PHOTOS[p.slug];
    if (!ph) return "";
    var ar = state.lang === "ar";
    var artist = ph.artist || "Wikimedia Commons";
    var credit = ar
      ? "صورة: " + '<bdi>' + esc(artist) + "</bdi> · ويكيميديا كومنز" + (ph.license ? " · <bdi>" + esc(ph.license) + "</bdi>" : "")
      : "Photo: " + esc(artist) + " · Wikimedia Commons" + (ph.license ? " · " + esc(ph.license) : "");
    return '<figure class="country-photo">' +
      '<img src="' + esc(ph.file) + '" alt="' + esc(p.name[state.lang]) + '" loading="lazy" decoding="async">' +
      '<figcaption dir="' + (ar ? "rtl" : "ltr") + '">' +
      '<a href="' + esc(ph.page) + '" target="_blank" rel="noopener">' + credit + "</a>" +
      "</figcaption></figure>";
  }

  function wikiLink(p, lang) {
    return (p.wiki && (p.wiki[lang] || p.wiki.en)) || "";
  }

  /* ---------- shared chrome ---------- */
  function headerHTML() {
    var T = t();
    var path = location.hash || "#/";
    function navItem(href, label, exact) {
      var cur = (exact ? path === href : path.indexOf(href) === 0) ? ' aria-current="page"' : "";
      return '<a href="' + href + '"' + cur + '>' + esc(label) + "</a>";
    }
    return '' +
      '<header class="site-header"><div class="wrap">' +
      '<a class="brand" href="#/"><span class="brand-mark">WORLDLY</span><span class="brand-sub">' + esc(T.tagline) + "</span></a>" +
      '<span class="header-spacer"></span>' +
      '<nav class="nav" aria-label="Main">' +
      navItem("#/", T.nav.explore, true) +
      navItem("#/countries", T.nav.countries, false) +
      navItem("#/compare", T.nav.compare, false) +
      navItem("#/quiz", T.nav.quiz, false) +
      navItem("#/about", T.nav.about, false) +
      "</nav>" +
      '<div class="lang-switch" role="group" aria-label="' + esc(T.langLabel) + '">' +
      '<button type="button" data-lang="ar" aria-pressed="' + (state.lang === "ar") + '">العربية</button>' +
      '<button type="button" data-lang="en" aria-pressed="' + (state.lang === "en") + '">EN</button>' +
      "</div>" +
      "</div></header>";
  }

  function footerHTML() {
    var T = t();
    return '<footer class="site-footer"><div class="wrap">' +
      "<p>" + esc(T.footer) + "</p>" +
      "<p>" + (state.lang === "ar"
        ? 'البيانات: <a href="https://data.worldbank.org" rel="noopener">البنك الدولي</a> (رخصة CC BY 4.0) - الحدود: <a href="https://www.naturalearthdata.com/" rel="noopener">Natural Earth</a> (ملك عام) - النصوص: <a href="https://www.wikipedia.org/" rel="noopener">ويكيبيديا</a> (CC BY-SA 4.0).'
        : 'Data: <a href="https://data.worldbank.org" rel="noopener">World Bank</a> (CC BY 4.0) - Borders: <a href="https://www.naturalearthdata.com/" rel="noopener">Natural Earth</a> (public domain) - Text: <a href="https://www.wikipedia.org/" rel="noopener">Wikipedia</a> (CC BY-SA 4.0).') +
      "</p>" +
      '<div class="dev">' +
      '<p class="dev-line">' + (state.lang === "ar" ? "المطوّرة والمالكة: " : "Developer &amp; Owner: ") + "Aya Emad</p>" +
      '<p class="dev-links">' +
      '<a href="https://github.com/Aya-Emad01" target="_blank" rel="noopener">GitHub</a>' +
      '<span class="dot">·</span>' +
      '<a href="https://www.linkedin.com/in/aya-emad0" target="_blank" rel="noopener">LinkedIn</a>' +
      '<span class="dot">·</span>' +
      '<a href="mailto:ayaemad2612@gmail.com">Email</a>' +
      "</p></div>" +
      "</div></footer>";
  }

  /* ---------- map + globe ---------- */
  var globe = null;

  function keyOf(g) {
    var p = profileOf(g);
    return p ? p.slug : slugify(g.en);
  }
  var BY_KEY = {};
  GEO.forEach(function (g) { BY_KEY[keyOf(g)] = g; });

  function countryListHTML() {
    var T = t();
    var groups = CONTINENTS.map(function (c) {
      var list = GEO.filter(function (g) { return g.c === c; }).sort(function (a, b) {
        var an = state.lang === "ar" ? a.ar : a.en;
        var bn = state.lang === "ar" ? b.ar : b.en;
        return an.localeCompare(bn, state.lang === "ar" ? "ar" : "en");
      });
      if (!list.length) return "";
      var items = list.map(function (g) {
        var p = profileOf(g);
        var name = state.lang === "ar" ? g.ar : g.en;
        return p
          ? '<li data-name="' + esc((g.en + " " + g.ar).toLowerCase()) + '"><a href="#/country/' + p.slug + '">' + esc(name) + "</a></li>"
          : '<li data-name="' + esc((g.en + " " + g.ar).toLowerCase()) + '"><button type="button" data-pick="' + g.iso2 + '">' + esc(name) + "</button></li>";
      }).join("");
      return '<details class="list-group" open><summary>' + esc(continentName(c)) + ' <span class="meta">' + list.length + "</span></summary><ul>" + items + "</ul></details>";
    }).join("");
    var listed = {};
    CONTINENTS.forEach(function (c) { listed[c] = 1; });
    var rest = GEO.filter(function (g) { return !listed[g.c]; });
    if (rest.length) {
      groups += '<details class="list-group" open><summary>' + esc(state.lang === "ar" ? "جزر متناثرة" : "Scattered islands") +
        ' <span class="meta">' + rest.length + "</span></summary><ul>" + rest.map(function (g) {
          var p = profileOf(g);
          var name = state.lang === "ar" ? g.ar : g.en;
          return p ? '<li data-name="' + esc((g.en + " " + g.ar).toLowerCase()) + '"><a href="#/country/' + p.slug + '">' + esc(name) + "</a></li>" : "";
        }).join("") + "</ul></details>";
    }
    return '<div class="list-head"><h3 id="list-h">' + esc(T.listTitle) + "</h3>" +
      '<label class="sr-only" for="list-filter">' + esc(T.listFilter) + "</label>" +
      '<input type="search" id="list-filter" autocomplete="off" placeholder="' + esc(T.listFilter) + '">' +
      "</div>" +
      '<div class="list-body" id="list-body">' + groups + "</div>";
  }

  function mapHTML() {
    var T = t();
    var indKey = state.indicator;
    var scale = indKey ? choropleth(indKey) : null;
    var paths = GEO.map(function (g) {
      var p = profileOf(g);
      var color = indKey ? choroplethColor(g, indKey, scale) : (CONT_COLOR[g.c] || "#1d2c45");
      var cls = "country" + (p ? " has-profile" : "");
      var label = state.lang === "ar" ? g.ar : g.en;
      var focus = p ? ' tabindex="0"' : "";
      var aria = p ? esc(label) + " - " + esc(T.openProfile) : esc(label);
      return '<path class="' + cls + '" data-iso="' + g.key + '" d="' + g.d + '" style="--c:' + color +
        '" role="' + (p ? "button" : "img") + '"' + focus + ' aria-label="' + aria + '"><title>' + esc(label) + "</title></path>";
    }).join("");
    var labels = PROFILES.map(function (p) {
      var g = geoFor(p);
      if (!g) return "";
      var label = state.lang === "ar" ? p.name.ar : p.name.en;
      return '<text class="label" data-label="' + p.iso2 + '" x="' + g.l[0] + '" y="' + g.l[1] + '">' + esc(label) + "</text>";
    }).join("");
    var isGlobe = state.view === "globe";
    return '<div class="map-panel" id="map">' +
      '<div class="map-toolbar" role="group" aria-label="' + esc(T.mapTitle) + '">' +
      '<div class="indicator-pick"><label for="indicator">' + esc(T.colourBy) + "</label>" +
      '<select id="indicator" data-indicator>' +
      '<option value="">' + esc(T.noIndicator) + "</option>" +
      INDICATORS.map(function (d) {
        return '<option value="' + d.k + '"' + (state.indicator === d.k ? " selected" : "") + ">" + esc(state.lang === "ar" ? d.ar : d.en) + "</option>";
      }).join("") +
      "</select></div>" +
      '<div class="view-switch" role="group" aria-label="' + esc(T.mapTitle) + '">' +
      '<button type="button" class="chip" data-view="flat" aria-pressed="' + (!isGlobe) + '">' + esc(T.viewFlat) + "</button>" +
      '<button type="button" class="chip" data-view="globe" aria-pressed="' + isGlobe + '">' + esc(T.viewGlobe) + "</button>" +
      "</div>" +
      '<div class="continent-pick"><label class="sr-only" for="continent-pick">' + esc(T.allContinents) + "</label>" +
      '<select id="continent-pick" data-continent-pick>' +
      '<option value=""' + (state.continent === null ? " selected" : "") + ">" + esc(T.allContinents) + "</option>" +
      CONTINENTS.map(function (c) {
        return '<option value="' + c + '"' + (state.continent === c ? " selected" : "") + ">" + esc(continentName(c)) + "</option>";
      }).join("") +
      "</select></div>" +
      '<div class="chip-row">' +
      '<button type="button" class="chip" data-continent="" aria-pressed="' + (state.continent === null) + '">' + esc(T.allContinents) + "</button>" +
      CONTINENTS.map(function (c) {
        return '<button type="button" class="chip" data-continent="' + c + '" aria-pressed="' + (state.continent === c) + '">' + esc(continentName(c)) + "</button>";
      }).join("") +
      "</div></div>" +
      '<div class="map-layout">' +
      '<div class="map-frame">' +
      '<div class="map-search">' +
      '<label class="sr-only" for="map-q">' + esc(T.mapSearch) + "</label>" +
      '<input id="map-q" type="search" autocomplete="off" placeholder="' + esc(T.mapSearchPh) + '" aria-label="' + esc(T.mapSearch) + '">' +
      '<ul class="map-results" id="map-results" hidden></ul>' +
      "</div>" +
      '<div class="map-focus" id="map-focus" hidden></div>' +
      '<div class="map-zoom" role="group" aria-label="' + esc(T.zoomIn) + '">' +
      '<button type="button" class="zbtn" data-zoom="in" aria-label="' + esc(T.zoomIn) + '" title="' + esc(T.zoomIn) + '">+</button>' +
      '<button type="button" class="zbtn" data-zoom="out" aria-label="' + esc(T.zoomOut) + '" title="' + esc(T.zoomOut) + '">−</button>' +
      '<button type="button" class="zbtn" data-zoom="reset" aria-label="' + esc(T.zoomReset) + '" title="' + esc(T.zoomReset) + '">⟲</button>' +
      "</div>" +
      '<svg class="map-svg" viewBox="0 0 1000 500" role="img" aria-label="' + esc(T.mapAria) + '" preserveAspectRatio="xMidYMid meet"' + (isGlobe ? ' hidden' : '') + ">" +
      '<rect class="ocean" x="0" y="0" width="1000" height="500" aria-hidden="true"></rect>' + paths +
      '<circle class="focus-ring" id="focus-ring" r="0" hidden></circle><circle class="focus-dot" id="focus-dot" r="0" hidden></circle>' +
      labels + "</svg>" +
      '<div class="globe-frame"' + (isGlobe ? "" : " hidden") + '><svg class="globe-svg" tabindex="0" role="img" aria-label="' + esc(T.viewGlobe) + '"></svg>' +
      '<p class="globe-hint">' + esc(T.globeHint) + "</p></div>" +
      "</div>" +
      '<aside class="country-list" aria-labelledby="list-h">' + countryListHTML() + "</aside>" +
      "</div>" +
      '<div class="legend">' +
      (indKey && scale
        ? '<span class="choropleth">' + CHORO.map(function (c) { return '<i style="background:' + c + '"></i>'; }).join("") +
          '<bdi class="scale-lo">' + esc(fmtInd(IND_BY_KEY[indKey].f, scale.min)) + "</bdi>" +
          '<span class="scale-sep">–</span><bdi class="scale-hi">' + esc(fmtInd(IND_BY_KEY[indKey].f, scale.max)) + "</bdi></span>" +
          '<span><i style="background:#131d2e"></i>' + esc(T.noData) + "</span>"
        : CONTINENTS.filter(function (c) { return c !== "Antarctica" && GEO.some(function (g) { return g.c === c; }); }).map(function (c) {
            return '<span><i style="background:' + (CONT_COLOR[c] || "#2a3a55") + '"></i>' + esc(continentName(c)) + "</span>";
          }).join("")) +
      '<span>' + esc(T.mapHint) + "</span>" +
      '<span class="legend-hint">' + esc(T.zoomHint) + "</span>" +
      "</div></div>";
  }

  function initGlobe() {
    var svg = document.querySelector(".globe-svg");
    if (!svg || !window.WORLDLY_GLOBE) return;
    var rot = state.globe || { lon: 20, lat: 15 };
    globe = window.WORLDLY_GLOBE.create(svg, {
      geo: GEO,
      lon: rot.lon,
      lat: rot.lat,
      colors: CONT_COLOR,
      colorFor: function (g) {
        if (!state.indicator) return null;
        return choroplethColor(g, state.indicator, choropleth(state.indicator));
      },
      hasProfile: function (g) { return !!profileOf(g); },
      selected: function () { return state.selected; },
      continent: function () { return state.continent; },
      label: function (g) { return state.lang === "ar" ? g.ar : g.en; },
      onSelect: function (iso) { selectCountry(iso, false); },
      onRender: function (lon, lat) { state.globe = { lon: lon, lat: lat }; }
    });
  }

  function regionArName(r) {
    if (!r) return "";
    var m = {
      "Western Europe": "غرب أوروبا", "Eastern Europe": "شرق أوروبا", "Northern Europe": "شمال أوروبا",
      "Southern Europe": "جنوب أوروبا", "Central Europe": "وسط أوروبا",
      "Western Asia": "غرب آسيا", "Central Asia": "وسط آسيا", "Eastern Asia": "شرق آسيا",
      "Southern Asia": "جنوب آسيا", "South-Eastern Asia": "جنوب شرق آسيا",
      "Northern Africa": "شمال أفريقيا", "Western Africa": "غرب أفريقيا", "Eastern Africa": "شرق أفريقيا",
      "Middle Africa": "وسط أفريقيا", "Southern Africa": "جنوب أفريقيا",
      "Northern America": "شمال أمريكا", "Central America": "أمريكا الوسطى", "Caribbean": "الكاريبي",
      "South America": "أمريكا الجنوبية", "Australia and New Zealand": "أستراليا ونيوزيلندا",
      "Melanesia": "ميلانيزيا", "Micronesia": "ميكرونيزيا", "Polynesia": "بولينيزيا",
      "Seven seas (open ocean)": "المحيط المفتوح", "Antarctica": "القارة القطبية الجنوبية"
    };
    return m[r] || r;
  }
  var SUBREGION_CONTINENT = {
    "Northern Africa": "Africa", "Western Africa": "Africa", "Middle Africa": "Africa",
    "Eastern Africa": "Africa", "Southern Africa": "Africa",
    "Western Asia": "Asia", "Central Asia": "Asia", "Eastern Asia": "Asia",
    "Southern Asia": "Asia", "South-Eastern Asia": "Asia",
    "Northern Europe": "Europe", "Southern Europe": "Europe", "Western Europe": "Europe", "Eastern Europe": "Europe",
    "Northern America": "North America", "Central America": "North America", "Caribbean": "North America",
    "South America": "South America",
    "Australia and New Zealand": "Oceania", "Melanesia": "Oceania", "Micronesia": "Oceania", "Polynesia": "Oceania",
    "Antarctica": "Antarctica"
  };
  function realContinent(g) {
    if (!g) return "";
    if (g.c && g.c !== "Seven seas (open ocean)") return g.c;
    return SUBREGION_CONTINENT[g.s] || "";
  }
  function displayContinent(g, p) {
    var c = realContinent(g);
    if (!c && p && p.continent && p.continent !== "Seven seas (open ocean)") c = p.continent;
    return c ? continentName(c) : "";
  }
  function continentName(c) {
    if (!c) return "";
    if (state.lang !== "ar") return c;
    var m = {
      Africa: "أفريقيا", Asia: "آسيا", Europe: "أوروبا", "North America": "أمريكا الشمالية",
      "South America": "أمريكا الجنوبية", Oceania: "أوقيانوسيا", Antarctica: "القارة القطبية الجنوبية"
    };
    return m[c] || c;
  }

  function selectionHTML() {
    var T = t();
    if (!state.selected) {
      return '<div class="selection" id="selection" hidden></div>';
    }
    var g = GEO_BY_KEY[state.selected];
    if (!g) return '<div class="selection" id="selection" hidden></div>';
    var p = profileOf(g);
    var name = state.lang === "ar" ? g.ar : g.en;
    var nameOther = state.lang === "ar" ? g.en : g.ar;
    var flag = p ? flagImg(p, "selection-flag") : "";
    var capital = (p && p.capital) ? p.capital[state.lang] : "";
    var pop = (function () {
      var d = numbersOf(g, p).pop;
      if (!d || d.v == null) return '<span class="none">' + esc(T.noWbData) + "</span>";
      var meta = d.y ? " · " + d.y : "";
      if (d.r) meta += " · " + T.worldRank + " " + d.r + (d.t ? " / " + d.t : "");
      return esc(fmtNum("pop", d.v)) + ' <span class="y">(' + esc(String(meta).replace(/^ \u00b7 /, "")) + ")</span>";
    })();
    var actions = p
      ? '<a class="btn btn-primary" href="#/country/' + p.slug + '">' + esc(T.openProfile) + "</a>"
      : '<a class="btn" href="' + wikiLink({ wiki: { en: "https://en.wikipedia.org/wiki/" + encodeURIComponent(g.en) } }, state.lang) + '" target="_blank" rel="noopener">' + esc(T.wikipedia) + "</a>";
    return '<div class="selection" id="selection">' +
      '<div class="selection-head">' +
      '<span class="selection-flag" aria-hidden="true">' + flag + "</span>" +
      "<div><h3>" + esc(name) + '</h3><span class="native" dir="' + (state.lang === "ar" ? "ltr" : "rtl") + '">' + esc(nameOther) + "</span></div>" +
      "</div>" +
      "<dl>" +
      (capital ? "<dt>" + esc(T.capital) + "</dt><dd>" + esc(capital) + "</dd>" : "") +
      "<dt>" + esc(T.continent) + "</dt><dd>" + esc(continentName(realContinent(g))) + "</dd>" +
      (state.indicator === "pop" ? "" : "<dt>" + esc(T.population) + "</dt><dd>" + pop + "</dd>") +
      (function () {
        if (!state.indicator) return "";
        var d = IND_BY_KEY[state.indicator];
        var r = indValue(g, state.indicator);
        if (!d) return "";
        var val = r ? fmtInd(d.f, r[0]) : "—";
        var meta = r ? " <span class=\"y\">(" + r[1] + (r[2] ? " · " + esc(T.worldRank) + " " + r[2] + (r[3] ? " / " + r[3] : "") : "") + ")</span>" : "";
        return "<dt>" + esc(state.lang === "ar" ? d.ar : d.en) + "</dt><dd>" + esc(val) + meta + "</dd>";
      })() +
      "</dl>" +
      '<div class="actions">' + actions + "</div>" +
      (p ? "" : '<p class="note">' + esc(T.profileSoon) + "</p>") +
      "</div>";
  }

  /* ---------- views ---------- */
  function countryCard(p) {
    return '<a class="country-card" href="#/country/' + p.slug + '">' +
      '<span class="flag" aria-hidden="true">' + flagImg(p, "flag-img") + "</span>" +
      '<span><span class="name">' + esc(p.name[state.lang]) + '</span><span class="sub">' +
        (p.capital && p.capital[state.lang] ? esc(p.capital[state.lang]) + " · " : "") +
        esc(displayContinent(geoFor(p), p)) + "</span></span>" +
      "</a>";
  }

  function homeHTML() {
    var T = t();
    var day = PROFILES[new Date().getDate() % PROFILES.length];
    return '<main id="main"><div class="wrap">' +
      '<section class="hero">' +
      '<p class="eyebrow">' + esc(T.tagline) + "</p>" +
      "<h1>" + esc(T.heroTitle) + "</h1>" +
      '<p class="lede">' + esc(T.heroLede) + "</p>" +
      '<div class="hero-actions">' +
      '<button type="button" class="btn btn-primary" data-goto="map">' + esc(T.ctaExplore) + "</button>" +
      '<a class="btn btn-ghost" href="#/quiz">' + esc(T.ctaQuiz) + "</a>" +
      "</div>" +
      '<div class="search">' +
      '<label for="q">' + esc(T.searchLabel) + "</label>" +
      '<input id="q" type="search" autocomplete="off" placeholder="' + esc(T.searchPlaceholder) + '" aria-describedby="q-help">' +
      '<span id="q-help" class="sr-only">' + esc(T.searchEmpty) + "</span>" +
      '<ul class="search-results" id="q-results" hidden></ul>' +
      "</div>" +
      "</section>" +
      '<section class="section section-map" aria-labelledby="map-h"><div class="map-inner">' +
      '<div class="section-head"><h2 id="map-h">' + esc(T.mapTitle) + '</h2><span class="meta">' + esc(T.countriesCount) + "</span></div>" +
      mapHTML() +
      selectionHTML() +
      "</div></section>" +
      '<section class="section">' +
      '<div class="callout callout-gold"><strong>' + esc(T.countryOfDay) + ":</strong> " +
      '<a href="#/country/' + day.slug + '">' + esc(day.name[state.lang]) + "</a> - " + esc(day.capital[state.lang]) + ", " + esc(continentName(day.continent)) +
      "</div></section>" +
      '<section class="section">' +
      '<div class="section-head"><h2>' + esc(T.featuredTitle) + '</h2><span class="meta">' + esc(T.featuredMeta) + "</span></div>" +
      '<div class="grid">' + PROFILES.map(countryCard).join("") + "</div>" +
      "</section>" +

      "</div></main>";
  }

  function allCountriesHTML() {
    var T = t();
    var html = CONTINENTS.map(function (c) {
      var list = GEO.filter(function (g) { return g.c === c; }).sort(function (a, b) {
        var an = state.lang === "ar" ? a.ar : a.en;
        var bn = state.lang === "ar" ? b.ar : b.en;
        return an.localeCompare(bn, state.lang === "ar" ? "ar" : "en");
      });
      if (!list.length) return "";
      var items = list.map(function (g) {
        var p = profileOf(g);
        var name = state.lang === "ar" ? g.ar : g.en;
        return p
          ? '<li><a href="#/country/' + p.slug + '">' + esc(name) + "</a></li>"
          : '<li><span>' + esc(name) + "</span></li>";
      }).join("");
      return '<details class="block"><summary><strong>' + esc(continentName(c)) + "</strong> <span class=\"meta\">" + list.length + "</span></summary><ul>" + items + "</ul></details>";
    }).join("");
    var listed = {};
    CONTINENTS.forEach(function (c) { listed[c] = 1; });
    var rest = GEO.filter(function (g) { return !listed[g.c]; });
    if (rest.length) {
      html += '<details class="block"><summary><strong>' + esc(state.lang === "ar" ? "جزر متناثرة" : "Scattered islands") + '</strong> <span class="meta">' + rest.length + "</span></summary><ul>" + rest.map(function (g) {
        var p = profileOf(g);
        var name = state.lang === "ar" ? g.ar : g.en;
        return p ? '<li><a href="#/country/' + p.slug + '">' + esc(name) + "</a></li>" : '<li><span>' + esc(name) + "</span></li>";
      }).join("") + "</ul></details>";
    }
    return html;
  }

  /* ---------- comparison ---------- */
  var NUM = window.WORLDLY_NUMBERS || {};
  var ISO2_TO_ISO3 = { FR: "FRA", NO: "NOR", XK: "XKX" };
  function numKey(g) {
    if (g.iso3 && g.iso3 !== "-99") return g.iso3;
    if (ISO2_TO_ISO3[g.iso2]) return ISO2_TO_ISO3[g.iso2];
    if (/Kosovo/i.test(g.en)) return "XKX";
    return g.iso3;
  }
  function numbersOf(g, p) {
    var out = {};
    var wb = NUM[numKey(g)] || {};
    ["pop", "area", "gdp", "gdppc", "life", "net", "urban"].forEach(function (k) {
      if (wb[k]) out[k] = { v: wb[k][0], y: wb[k][1], r: wb[k][2], t: wb[k][3] };
    });
    if (p && p.n) {
      ["pop", "area", "gdp", "gdppc", "life", "net", "urban"].forEach(function (k) {
        if (p.n[k]) out[k] = { v: p.n[k][0], y: p.n[k][1], r: out[k] && out[k].r, t: out[k] && out[k].t };
      });
    }
    return out;
  }

  function fmtNum(k, v) {
    if (v == null) return "—";
    if (k === "gdp") return "$" + big(v);
    if (k === "gdppc") return "$" + num(v);
    if (k === "life") return v.toFixed(1);
    if (k === "net" || k === "urban") return pct(v);
    return num(v);
  }

  function cmpSelect(side, selKey) {
    var T = t();
    var groups = CONTINENTS.map(function (c) {
      var list = GEO.filter(function (g) { return g.c === c; }).sort(function (a, b) {
        var an = state.lang === "ar" ? a.ar : a.en, bn = state.lang === "ar" ? b.ar : b.en;
        return an.localeCompare(bn, state.lang === "ar" ? "ar" : "en");
      });
      if (!list.length) return "";
      return '<optgroup label="' + esc(continentName(c)) + '">' + list.map(function (g) {
        var k = keyOf(g);
        return '<option value="' + esc(k) + '"' + (k === selKey ? " selected" : "") + ">" + esc(state.lang === "ar" ? g.ar : g.en) + "</option>";
      }).join("") + "</optgroup>";
    }).join("");
    var id = "cmp-" + side;
    return '<div class="cmp-field"><label for="' + id + '">' + esc(side === "a" ? T.compareA : T.compareB) + "</label>" +
      '<select id="' + id + '" data-cmp="' + side + '">' + groups + "</select></div>";
  }

  function resolveCountry(key) {
    if (key == null) return null;
    var raw = String(key).trim();
    if (!raw) return null;
    var lower = raw.toLowerCase();
    if (BY_SLUG[lower]) {
      var pa = BY_SLUG[lower];
      var ga = pa.key ? GEO_BY_KEY[pa.key] : null;
      if (ga) return ga;
      ga = GEO.filter(function (x) { return slugify(x.en) === pa.slug; })[0];
      if (ga) return ga;
    }
    if (BY_KEY[lower]) return BY_KEY[lower];
    var iso2 = raw.toUpperCase();
    if (iso2 !== "-99" && BY_ISO[iso2]) {
      var gp = GEO_BY_ISO[iso2];
      if (gp) return gp;
    }
    if (iso2 !== "-99") {
      var g2 = GEO_BY_ISO[iso2];
      if (g2) return g2;
    }
    var hits = GEO.filter(function (g) { return String(g.iso3).toUpperCase() === iso2; });
    if (hits.length === 1) return hits[0];
    hits = GEO.filter(function (g) { return slugify(g.en) === lower || slugify(g.ar) === lower; });
    if (hits.length === 1) return hits[0];
    hits = GEO.filter(function (g) { return g.en === raw || g.ar === raw; });
    if (hits.length === 1) return hits[0];
    return null;
  }

  function firstOther(ga) {
    for (var i = 0; i < GEO.length; i++) if (GEO[i] !== ga) return GEO[i];
    return GEO[0];
  }

  function routeParts(hash) {
    return String(hash || "").replace(/^#\/?/, "").split("/").filter(Boolean).map(function (s) {
      try { return decodeURIComponent(s); } catch (e) { return s; }
    });
  }

  function compareHTML(aKey, bKey) {
    var T = t();
    var ga = resolveCountry(aKey), gb = resolveCountry(bKey);
    if (!ga) ga = BY_KEY["egypt"] || GEO[0];
    if (!gb) gb = BY_KEY["japan"] || firstOther(ga);
    if (ga === gb) gb = firstOther(ga);
    var pa = BY_ISO[ga.iso2], pb = BY_ISO[gb.iso2];
    var na = numbersOf(ga, pa), nb = numbersOf(gb, pb);
    var numKeys = ["pop", "area", "gdp", "gdppc", "life", "net", "urban"];
    var rows = numKeys.filter(function (k) { return na[k] || nb[k]; }).map(function (k) {
      var va = na[k] ? na[k].v : null, vb = nb[k] ? nb[k].v : null;
      var max = Math.max(va || 0, vb || 0) || 1;
      function cell(v, yy, side) {
        var src = side === "a" ? na[k] : nb[k];
        var w = v ? Math.max(2, Math.round((v / max) * 100)) : 0;
        var big = va != null && vb != null && v === Math.max(va, vb);
        var meta = yy ? String(yy) : "";
        if (src && src.r) meta += " · " + (state.lang === "ar" ? "المرتبة " : "rank ") + src.r + (src.t ? " / " + src.t : "");
        return '<div class="cmp-cell' + (big ? " is-big" : "") + '"><span class="cmp-v">' + esc(fmtNum(k, v)) + "</span>" +
          (meta ? '<span class="cmp-y">' + esc(meta) + "</span>" : "") +
          '<span class="cmp-bar"><i style="width:' + w + '%"></i></span></div>';
      }
      return '<div class="cmp-row"><div class="cmp-k">' + esc(T.numNames[k]) + "</div>" +
        cell(va, na[k] ? na[k].y : null, "a") + cell(vb, nb[k] ? nb[k].y : null, "b") + "</div>";
    }).join("");

    var factDefs = ["capital", "region", "currency", "languages", "timezone", "calling", "government", "established"];
    var factRows = factDefs.map(function (k) {
      function val(p, g) {
        if (k === "region") return g ? continentName(realContinent(g)) : "";
        if (!p) return "";
        return k === "calling" ? p.calling : (p[k] && p[k][state.lang]) || "";
      }
      var va = val(pa, ga), vb = val(pb, gb);
      if (!va && !vb) return "";
      return '<div class="cmp-row cmp-row-fact"><div class="cmp-k">' + esc(T[k === "region" ? "continent" : k]) + "</div>" +
        '<div class="cmp-cell"><span class="cmp-v">' + esc(va || "—") + "</span></div>" +
        '<div class="cmp-cell"><span class="cmp-v">' + esc(vb || "—") + "</span></div></div>";
    }).join("");

    function head(g, p, side) {
      var name = state.lang === "ar" ? g.ar : g.en;
      var link = p ? '<a class="btn btn-ghost cmp-open" href="#/country/' + p.slug + '">' + esc(T.compareOpenA) + "</a>" : "";
      return '<div class="cmp-head"><div class="cmp-name"><h2>' + esc(name) + "</h2>" +
        (function () {
          var subParts = [continentName(realContinent(g)), p && p.capital && p.capital[state.lang] ? p.capital[state.lang] : ""].filter(Boolean);
          return subParts.length ? '<span class="cmp-sub">' + esc(subParts.join(" · ")) + "</span>" : "";
        })() + "</div>" + link + "</div>";
    }

    return '<main id="main"><div class="wrap">' +
      '<section class="hero hero-compare"><h1>' + esc(T.compareTitle) + "</h1>" +
      '<p class="lede">' + esc(T.compareLede) + "</p></section>" +
      '<section class="section"><div class="cmp-picker">' + cmpSelect("a", keyOf(ga)) +
      '<button type="button" class="btn btn-ghost cmp-swap" data-cmp-swap>' + esc(T.compareSwap) + "</button>" +
      cmpSelect("b", keyOf(gb)) + "</div>" +
      '<div class="cmp-table"><div class="cmp-headrow">' + head(ga, pa, "a") + head(gb, pb, "b") + "</div>" +
      '<h3 class="cmp-h3">' + esc(T.compareNumbers) + '</h3>' + rows +
      (factRows ? '<h3 class="cmp-h3">' + esc(T.compareFacts) + '</h3>' + factRows : "") +
      "</div></section></div></main>";
  }

  function countLabel(n, forms) {
    // forms: { one, two, few, many, zero } where few covers 3-10 and many covers 11+
    if (state.lang === "en") return n + " " + (n === 1 ? forms.enOne || forms.en : forms.en);
    if (n === 0) return forms.zero || ("0 " + forms.many);
    if (n === 1) return forms.one;
    if (n === 2) return forms.two;
    if (n >= 3 && n <= 10) return n + " " + forms.few;
    return n + " " + forms.many;
  }

  function egySlug(name) {
    var k = String(name || "").replace(/^محافظة\s*/, "").trim();
    for (var s2 in EGYPT.govs) if (EGYPT.govs[s2].ar === k) return s2;
    return null;
  }

  function egyUnitSlug(u) {
    var s = egySlug(u.a || "");
    if (s) return s;
    var ua = urbanByArabic(String(u.a || "").replace(/^محافظة\s*/, "").trim());
    if (ua) return ua;
    var guess = String(u.n || u.a || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    if (EG_URBAN[guess]) return guess;
    return guess;
  }

  function egyptHTML(p) {
    var units = DIV["EG"];
    if (!units || !units.length) return "";
    var T = t();
    var L = state.lang;
    var g = geoFor(p);
    if (!g) return "";
    var padX = (g.b[2] - g.b[0]) * 0.04 + 1, padY = (g.b[3] - g.b[1]) * 0.04 + 1;
    var vb = [g.b[0] - padX, g.b[1] - padY, (g.b[2] - g.b[0]) + padX * 2, (g.b[3] - g.b[1]) + padY * 2];
    var paths = units.map(function (u, i) {
      var slug = egyUnitSlug(u);
      var name = L === "ar" ? (u.a || u.n) : u.n;
      var d = EGGEO[slug] || u.d;
      return '<path class="div-unit has-page" data-egy="' + slug + '" d="' + d + '"><title>' + esc(name) + "</title></path>";
    }).join("");
    var items = units.map(function (u) {
      var slug = egyUnitSlug(u);
      var data = EGYPT.govs[slug];
      var name = L === "ar" ? (u.a || u.n) : (data ? data.en : u.n);
      var count = data ? data.items.length : 0;
      var label = esc(name) + (count ? ' <span class="meta">' + esc(countLabel(count, { one: "مركز واحد", two: "مركزان", few: "مراكز", many: "مركزًا", zero: "بدون مراكز", en: "markaz" })) + "</span>" : "");
      return '<li><a href="#/country/egypt/' + slug + '">' + label + "</a></li>";
    }).join("");
    return '<section class="section egypt-govs"><div class="section-head"><h2>' + esc(T.govTitle) +
      '</h2><span class="meta">' + esc(T.govMeta) + "</span></div>" +
      '<div class="div-layout"><div class="div-map"><svg viewBox="' + vb.join(" ") + '" preserveAspectRatio="xMidYMid meet" role="img" aria-label="' + esc(T.govTitle) + '">' + paths + "</svg></div>" +
      '<ul class="div-list egy-list">' + items + "</ul></div>" +
      '<p class="note-src">' + esc(T.govSource) + "</p></section>";
  }

  function palestineHTML(p) {
    var T = t();
    var L = state.lang;
    var units = PAL.units || [];
    if (!units.length) return "";
    function group(key, label) {
      var rows = units.filter(function (u) { return u.g === key; }).map(function (u) {
        return "<tr><td>" + esc(L === "ar" ? u.ar : (u.en || u.ar)) + "</td><td>" +
          (L === "ar" ? "<bdi>" + esc(u.en || "—") + "</bdi>" : esc(u.ar)) + "</td><td>" +
          (u.area != null ? num(u.area) : "—") + "</td><td>" + (u.pop != null ? num(u.pop) : "—") + "</td><td>" +
          (u.sub != null ? num(u.sub) : "—") + "</td></tr>";
      }).join("");
      return '<h3 class="cmp-h3">' + esc(label) + '</h3><div class="gov-table-wrap"><table class="gov-table"><thead><tr><th>' +
        esc(T.palName) + "</th><th>" + esc(L === "ar" ? "بالإنجليزية" : "Arabic") + "</th><th>" + esc(T.palArea) + "</th><th>" +
        esc(T.palPop) + "</th><th>" + esc(T.palSub) + "</th></tr></thead><tbody>" + rows + "</tbody></table></div>";
    }
    return '<section class="section pal-govs"><div class="section-head"><h2>' + esc(T.palTitle) +
      '</h2><span class="meta">' + esc(T.palMeta) + "</span></div>" +
      group("west-bank", T.palWestBank) + group("gaza", T.palGaza) +
      '<p class="note-src">' + esc(T.palSource) + "</p></section>";
  }

  function governorateHTML(slug) {
    var T = t();
    var L = state.lang;
    var gov = EGYPT.govs[slug];
    var units = DIV["EG"] || [];
    var unit = null;
    for (var i = 0; i < units.length; i++) if (egyUnitSlug(units[i]) === slug) { unit = units[i]; break; }
    if (!gov && !unit && !EGGEO[slug]) {
      return '<main id="main"><div class="wrap"><section class="section"><h1>404</h1><p><a href="#/country/egypt">' + esc(T.back) + "</a></p></section></div></main>";
    }
    var enFromSlug = String(slug || "").replace(/-/g, " ").replace(/\b[a-z]/g, function (c) { return c.toUpperCase(); });
    var urban = EG_URBAN[slug];
    var govAr = gov ? gov.ar : (urban ? urban.ar : (unit ? unit.a : null));
    var govEn = gov ? gov.en : (urban ? urban.en : (unit ? unit.n : enFromSlug));
    var map = "";
    var shapeD = EGGEO[slug] || (unit ? unit.d : "");
    if (shapeD) {
      var xs = [], ys = [];
      var nums = shapeD.match(/-?\d+(\.\d+)?,-?\d+(\.\d+)?/g) || [];
      nums.forEach(function (pair) {
        var q = pair.split(",");
        xs.push(+q[0]); ys.push(+q[1]);
      });
      if (xs.length) {
        var minx = Math.min.apply(null, xs), maxx = Math.max.apply(null, xs);
        var miny = Math.min.apply(null, ys), maxy = Math.max.apply(null, ys);
        var padX = (maxx - minx) * 0.05 + 0.4, padY = (maxy - miny) * 0.05 + 0.4;
        map = '<div class="div-map"><svg viewBox="' + [minx - padX, miny - padY, maxx - minx + padX * 2, maxy - miny + padY * 2].join(" ") +
          '" preserveAspectRatio="xMidYMid meet" role="img" aria-label="' + esc(govAr || govEn) + '"><path class="div-unit is-hot" d="' + shapeD + '"></path></svg></div>';
      }
    }
    var rows = (gov ? gov.items : []).map(function (it) {
      return "<tr><td>" + esc(it.ar) + "</td><td>" + (it.en ? "<bdi>" + esc(it.en) + "</bdi>" : "—") + "</td><td>" +
        esc(it.seat || "—") + "</td><td>" + esc(it.cities || "—") + "</td><td>" + esc(it.villages || "—") + "</td></tr>";
    }).join("");
    return '<main id="main"><div class="wrap">' +
      '<p class="breadcrumb"><a href="#/country/egypt">' + esc(L === "ar" ? "مصر" : "Egypt") + "</a></p>" +
      '<section class="country-hero"><h1>' + esc(L === "ar" ? (govAr || govEn) : govEn) + '</h1>' +
      '<p class="official"><bdi dir="' + (L === "ar" ? "ltr" : "rtl") + '">' + esc(L === "ar" ? govEn : (govAr || govEn)) + "</bdi></p></section>" +
      (gov
        ? '<section class="section"><div class="section-head"><h2>' + esc(T.govMarkaz) + '</h2><span class="meta">' + esc(countLabel(gov.items.length, { one: "مركز واحد", two: "مركزان", few: "مراكز", many: "مركزًا", zero: "بدون مراكز", en: "markaz" })) + "</span></div>" +
          '<div class="egy-gov-layout">' + map +
          '<div class="gov-table-wrap"><table class="gov-table"><thead><tr><th>' + esc(T.govMarkaz) + "</th><th>" + esc(L === "ar" ? "بالإنجليزية" : "Arabic") + "</th><th>" +
          esc(T.govSeat) + "</th><th>" + esc(T.govCities) + "</th><th>" + esc(T.govVillages) + "</th></tr></thead><tbody>" + rows + "</tbody></table></div></div>" +
          '<p class="note-src">' + esc(T.govSource) + "</p></section>"
        : '<section class="section"><div class="egy-gov-layout">' + map + '<p class="gov-nomarkaz">' + esc(T.govNoMarkaz) + "</p></div></section>") +
      "</div></main>";
  }

  function unitBox(d) {
    var nums = d.match(/-?\d+(\.\d+)?,-?\d+(\.\d+)?/g) || [];
    var minx = 1e9, miny = 1e9, maxx = -1e9, maxy = -1e9;
    for (var i = 0; i < nums.length; i++) {
      var q = nums[i].split(",");
      var x = +q[0], y = +q[1];
      if (x < minx) minx = x; if (x > maxx) maxx = x;
      if (y < miny) miny = y; if (y > maxy) maxy = y;
    }
    if (minx > maxx) return null;
    return { x0: minx, y0: miny, x1: maxx, y1: maxy, cx: (minx + maxx) / 2, cy: (miny + maxy) / 2, w: maxx - minx, h: maxy - miny };
  }

  // Frame a set of units on its main landmass: units whose centre sits far from the
  // largest unit are treated as remote, drawn nowhere, and named in a note instead.
  function frameUnits(units) {
    var boxes = units.map(function (u) { var b = unitBox(u.d || ""); return b ? { u: u, b: b } : null; }).filter(Boolean);
    if (!boxes.length) return null;
    // robust centre: the median of the unit centres, so a distant overseas unit cannot drag the frame
    var cxs = boxes.map(function (x) { return x.b.cx; }).sort(function (a, b) { return a - b; });
    var cys = boxes.map(function (x) { return x.b.cy; }).sort(function (a, b) { return a - b; });
    var mx = cxs[Math.floor(cxs.length / 2)], my = cys[Math.floor(cys.length / 2)];
    var dists = boxes.map(function (x) { return Math.hypot(x.b.cx - mx, x.b.cy - my); });
    var sorted = dists.slice().sort(function (a, b) { return a - b; });
    var med = sorted[Math.floor(sorted.length / 2)] || 0;
    var limit = Math.max(1.5, 3 * med);
    var keep = [], remote = [];
    boxes.forEach(function (x, i) {
      if (dists[i] <= limit) keep.push(x); else remote.push(x);
    });
    if (!keep.length) keep = [boxes[0]];
    var minx = Math.min.apply(null, keep.map(function (x) { return x.b.x0; }));
    var miny = Math.min.apply(null, keep.map(function (x) { return x.b.y0; }));
    var maxx = Math.max.apply(null, keep.map(function (x) { return x.b.x1; }));
    var maxy = Math.max.apply(null, keep.map(function (x) { return x.b.y1; }));
    var padX = (maxx - minx) * 0.04 + 0.6, padY = (maxy - miny) * 0.04 + 0.6;
    return {
      keep: keep.map(function (x) { return x.u; }),
      remote: remote.map(function (x) { return x.u; }),
      viewBox: [minx - padX, miny - padY, (maxx - minx) + padX * 2, (maxy - miny) + padY * 2]
    };
  }

  function divisionsCountLabel(total, drawn, outside) {
    var T = t();
    var ar = state.lang === "ar";
    var head = countLabel(total, { one: "تقسيم واحد", two: "تقسيمان", few: "تقسيمات", many: "تقسيمًا", zero: "بدون تقسيمات", en: "divisions" });
    if (!outside) return head;
    return head + " · " + (ar ? drawn + " " + T.divisionsDrawn + " و" + outside + " " + T.divisionsOutside
                              : drawn + " " + T.divisionsDrawn + ", " + outside + " " + T.divisionsOutside);
  }

  function divisionsHTML(p) {
    var units = DIV[p.key || p.iso2];
    var g = geoFor(p);
    if (!units || !units.length || !g) return "";
    var T = t();
    var L = state.lang;
    var framed = frameUnits(units);
    if (!framed) return "";
    var vb = framed.viewBox;
    var drawSet = {};
    framed.keep.forEach(function (u) { drawSet[units.indexOf(u)] = 1; });
    var paths = units.map(function (u, i) {
      if (!drawSet[i]) return "";
      var name = L === "ar" ? (u.a || u.n) : u.n;
      return '<path class="div-unit" data-div="' + i + '" d="' + u.d + '"><title>' + esc(name) + "</title></path>";
    }).join("");
    var items = units.map(function (u, i) {
      var name = L === "ar" ? (u.a || u.n) : u.n;
      return '<li><button type="button" class="div-name" data-div="' + i + '">' + esc(name) + "</button></li>";
    }).join("");
    return '<section class="section divisions"><div class="section-head"><h2>' + esc(T.divisionsTitle) +
      '</h2><span class="meta">' + esc(divisionsCountLabel(units.length, framed.keep.length, framed.remote.length)) + " · " + esc(T.divisionsMeta) + "</span></div>" +
      '<div class="div-layout"><div class="div-map"><svg viewBox="' + vb.join(" ") + '" preserveAspectRatio="xMidYMid meet" role="img" aria-label="' + esc(T.divisionsTitle) + '">' + paths + "</svg></div>" +
      '<ul class="div-list">' + items + "</ul></div>" +
      (framed.remote.length
        ? '<p class="note-src">' + esc((state.lang === "ar" ? "خارج الخريطة: " : "Not drawn: ") +
            framed.remote.map(function (u) { return state.lang === "ar" ? (u.a || u.n) : u.n; }).join("، ")) + "</p>"
        : "") +
      "</section>";
  }

  // Natural Earth gives a handful of far-flung units the placeholder continent
  // "Seven seas (open ocean)" and the region row used to print it verbatim.
  // Where the placeholder is all we have, name the water they actually sit in.
  var OCEAN_REGION = {
    "heard-island-and-mcdonald-islands": { ar: "جنوب المحيط الهندي", en: "Southern Indian Ocean" },
    "french-southern-and-antarctic-lands": { ar: "جنوب المحيط الهندي", en: "Southern Indian Ocean" },
    "south-georgia-and-the-south-sandwich-islands": { ar: "جنوب المحيط الأطلسي", en: "South Atlantic Ocean" },
    "british-indian-ocean-territory": { ar: "المحيط الهندي", en: "Indian Ocean" },
    antarctica: { ar: "المحيط الجنوبي", en: "Southern Ocean" },
    HMD: { ar: "جنوب المحيط الهندي", en: "Southern Indian Ocean" },
    ATF: { ar: "جنوب المحيط الهندي", en: "Southern Indian Ocean" },
    SGS: { ar: "جنوب المحيط الأطلسي", en: "South Atlantic Ocean" },
    IOT: { ar: "المحيط الهندي", en: "Indian Ocean" },
    ATA: { ar: "المحيط الجنوبي", en: "Southern Ocean" }
  };
  function isPlaceholderRegion(s) {
    return !s || /seven seas/i.test(String(s)) || String(s).indexOf("المحيط المفتوح") > -1;
  }
  function regionLabel(p, g, L) {
    var raw = p.region && p.region.en ? p.region.en : "";
    if (!isPlaceholderRegion(raw)) {
      var rn = L === "ar" ? regionArName(raw) : raw;
      return rn === displayContinent(g, p) ? "" : rn;
    }
    var fix = OCEAN_REGION[p.slug] || (g && OCEAN_REGION[g.iso3]) || null;
    return fix ? fix[L] : "";
  }

  function countryHTML(p) {
    var T = t();
    var g = geoFor(p);
    var otherLang = other(state.lang);
    var L = state.lang;
    var isBasic = p.tier === "basic";

    var numRows = ["pop", "area", "gdp", "gdppc", "life", "net", "urban"].map(function (k) {
      var v = p.n && p.n[k];
      var wbv = g ? indValue(g, k) : null;
      var val, year, rank = null;
      if (v) { val = v[0]; year = v[1]; rank = wbv; }
      else if (wbv) { val = wbv[0]; year = wbv[1]; rank = wbv; }
      if (val == null) return "";
      var shown = k === "gdp" ? "$" + big(val) : k === "area" ? num(val) : k === "life" ? val.toFixed(1) : k === "net" || k === "urban" ? pct(val) : k === "gdppc" ? "$" + num(val) : num(val);
      var ind = { pop: "SP.POP.TOTL", area: "AG.SRF.TOTL.K2", gdp: "NY.GDP.MKTP.CD", gdppc: "NY.GDP.PCAP.CD", life: "SP.DYN.LE00.IN", net: "IT.NET.USER.ZS", urban: "SP.URB.TOTL.IN.ZS" }[k];
      var url = "https://data.worldbank.org/indicator/" + ind + "?locations=" + (g ? g.iso3 : p.iso2);
      var meta = year + " · " + '<a href="' + url + '" target="_blank" rel="noopener">' + (L === "ar" ? "المصدر" : "source") + "</a>";
      var rankLine = (rank && rank[2])
        ? '<div class="y rank">' + (L === "ar" ? "الترتيب " : "rank ") + rank[2] + (rank[3] ? "/" + rank[3] : "") + "</div>"
        : "";
      return '<div class="number"><div class="k">' + esc(T.numNames[k]) + '</div><div class="v">' + esc(shown) +
        '</div><div class="num-meta"><div class="y">' + meta + "</div>" + rankLine + "</div></div>";
    }).join("");

    var rows = [
      ["official", p.official],
      ["capital", p.capital],
      ["continent", null],
      ["region", null],
      ["currency", p.currency],
      ["languages", p.languages],
      ["timezone", p.timezone],
      ["calling", p.calling ? { en: p.calling, ar: p.calling } : null],
      ["tld", p.tld ? { en: p.tld, ar: p.tld } : null],
      ["government", p.government],
      ["established", p.established]
    ].map(function (r) {
      var v;
      if (r[0] === "continent") v = displayContinent(g, p);
      else if (r[0] === "region") {
        v = isBasic ? "" : regionLabel(p, g, L);
      }
      else v = r[1] ? r[1][L] : "";
      if (!v) return "";
      return '<div class="row"><div class="k">' + esc(T[r[0]]) + '</div><div class="v">' + esc(v) + "</div></div>";
    }).join("");

    var sections = (p.sections || []).map(function (s) {
      var label = (T.sectionNames[s.id] || s.id);
      var text = s[L] || s.en;
      var srcUrl = s.src === "wiki" ? wikiLink(p, "en") : "https://data.worldbank.org";
      var srcLabel = s.src === "wiki" ? (L === "ar" ? "ويكيبيديا، مقال " + p.name.en : "Wikipedia, " + p.name.en) : "World Bank";
      return '<div class="block"><h3>' + esc(label) + "</h3><p>" + esc(text) + "</p>" +
        '<span class="src">' + (L === "ar" ? "المصدر: " : "Source: ") +
        '<a href="' + srcUrl + '" target="_blank" rel="noopener"><bdi>' + esc(srcLabel) + "</bdi></a></span></div>";
    }).join("");

    var contLabel = displayContinent(g, p);
    var tags = contLabel ? ['<span class="tag">' + esc(contLabel) + "</span>"] : [];
    if (p.capital && p.capital[L]) tags.push('<span class="tag">' + esc(p.capital[L]) + "</span>");
    if (p.calling) tags.push('<span class="tag">' + esc(p.calling) + "</span>");
    if (p.iso2 && p.iso2 !== "-99") tags.push('<span class="tag">' + esc(p.iso2) + "</span>");

    var srcList = [];
    if (p.wiki && p.wiki.en) srcList.push('<li><a href="' + p.wiki.en + '" target="_blank" rel="noopener">Wikipedia (EN): ' + esc(p.name.en) + "</a></li>");
    if (p.wiki && p.wiki.ar) srcList.push('<li><a href="' + p.wiki.ar + '" target="_blank" rel="noopener">ويكيبيديا (AR): ' + esc(p.name.ar) + "</a></li>");
    var hasWb = !!(p.n && Object.keys(p.n).length) || ["pop", "area", "gdp", "gdppc", "life", "net", "urban"].some(function (k) { return g && indValue(g, k); });
    if (g && hasWb) srcList.push('<li><a href="https://data.worldbank.org/country/' + String(g.iso3 === "-99" ? "XKX" : g.iso3).toLowerCase() + '" target="_blank" rel="noopener">World Bank country data: ' + esc(p.name.en) + "</a></li>");
    if (isBasic) srcList.push('<li><a href="' + (p.wiki && p.wiki.en ? "https://www.wikidata.org/" : "https://www.wikidata.org/") + '" target="_blank" rel="noopener">Wikidata: ' + esc(p.name.en) + "</a></li>");
    srcList.push('<li><a href="https://www.naturalearthdata.com/" target="_blank" rel="noopener">Natural Earth 1:110m boundaries</a></li>');

    return '<main id="main"><div class="wrap">' +
      '<p class="breadcrumb"><a href="#/">' + esc(T.back) + "</a></p>" +
      photoHTML(p) +
      '<section class="country-hero">' +
      flagImg(p, "flag-big") +
      "<h1>" + esc(p.name[L]) + "</h1>" +
      '<p class="official"><bdi dir="' + (otherLang === "ar" ? "rtl" : "ltr") + '">' + esc(p.name[otherLang]) + "</bdi></p>" +
      '<div class="tagrow">' + tags.join("") + "</div></section>" +
      (numRows ? "" : '<section class="section"><div class="section-head"><h2>' + esc(T.numbersTitle) + '</h2></div><p class="note">' + esc(T.noWbData) + "</p></section>") +
      (numRows ? '<section class="section"><div class="section-head"><h2>' + esc(T.numbersTitle) + '</h2><span class="meta">' + esc(T.numbersMeta) + "</span></div>" +
        '<div class="numbers">' + numRows + "</div></section>" : "") +
      (rows ? '<section class="section"><div class="section-head"><h2>' + esc(T.atAGlance) + "</h2></div>" +
        '<div class="facts">' + rows + "</div></section>" : "") +
      '<div id="div-slot">' + (p.slug === "egypt" ? egyptHTML(p) : p.slug === "palestine" ? palestineHTML(p) : divisionsHTML(p)) + "</div>" +
      '<div id="outline-slot">' + outlineHTML(p) + "</div>" +
      (sections ? '<section class="section"><div class="prose">' + sections + "</div></section>" : "") +
      '<section class="section"><div class="section-head"><h2>' + esc(T.sourcesTitle) + "</h2></div>" +
      '<div class="callout"><p>' + esc(hasWb ? T.sourcesNote : T.sourcesNoteNoWb) + "</p><ul>" + srcList.join("") + "</ul></div></section>" +
      "</div></main>";
  }

  /* ---------- quiz ---------- */
  function shuffle(a) {
    var arr = a.slice();
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
    }
    return arr;
  }
  function pickDistinct(list, exclude, n) {
    var out = [];
    shuffle(list).forEach(function (x) {
      if (out.length < n && exclude.indexOf(x) < 0 && out.indexOf(x) < 0) out.push(x);
    });
    return out;
  }

  var ARAB_KEYS = { SA: 1, AE: 1, QA: 1, KW: 1, BH: 1, OM: 1, YE: 1, IQ: 1, SY: 1, JO: 1, LB: 1, PS: 1, EG: 1, SD: 1, LY: 1, TN: 1, DZ: 1, MA: 1, MR: 1, SO: 1, DJ: 1, KM: 1 };
  var QUIZ_MODES = [
    { k: "locate", en: "Find it on the map", ar: "لاقيها على الخريطة" },
    { k: "name", en: "Name the country", ar: "سمّي الدولة" },
    { k: "capital", en: "Capitals", ar: "العواصم" },
    { k: "flag", en: "Flags", ar: "الأعلام" }
  ];
  var QUIZ_SCOPES = [
    { k: "world", en: "Whole world", ar: "العالم كله" },
    { k: "arab", en: "Arab world", ar: "العالم العربي" },
    { k: "africa", en: "Africa", ar: "أفريقيا" },
    { k: "europe", en: "Europe", ar: "أوروبا" },
    { k: "asia", en: "Asia", ar: "آسيا" },
    { k: "americas", en: "The Americas", ar: "الأمريكتان" },
    { k: "oceania", en: "Oceania", ar: "أوقيانوسيا" }
  ];
  var QUIZ_LEVELS = [
    { k: "easy", en: "Easy", ar: "سهل", n: 8, secs: 20 },
    { k: "normal", en: "Normal", ar: "متوسط", n: 12, secs: 14 },
    { k: "hard", en: "Hard", ar: "صعب", n: 16, secs: 9 }
  ];
  var quizTimer = null;

  function quizLabel(list, key, L) {
    for (var i = 0; i < list.length; i++) if (list[i].k === key) return L === "ar" ? list[i].ar : list[i].en;
    return "";
  }

  function quizInScope(g, scope) {
    if (!g) return false;
    if (scope === "world") return g.c !== "Antarctica";
    if (scope === "arab") return !!ARAB_KEYS[g.key];
    if (scope === "americas") return g.c === "North America" || g.c === "South America";
    if (scope === "africa") return g.c === "Africa";
    if (scope === "europe") return g.c === "Europe";
    if (scope === "asia") return g.c === "Asia";
    if (scope === "oceania") return g.c === "Oceania";
    return true;
  }

  function quizPool(scope, mode) {
    return GEO.filter(function (g) {
      if (!quizInScope(g, scope)) return false;
      var bw = g.b[2] - g.b[0], bh = g.b[3] - g.b[1];
      if (bw <= 2.4 && bh <= 2.4) {
        var cx = (g.b[0] + g.b[2]) / 2, cy = (g.b[1] + g.b[3]) / 2, near = 1e9;
        GEO.forEach(function (o) {
          if (o === g || !quizInScope(o, scope)) return;
          var d = Math.max(Math.abs((o.b[0] + o.b[2]) / 2 - cx), Math.abs((o.b[1] + o.b[3]) / 2 - cy));
          if (d < near) near = d;
        });
        if (near > 7) return false;
      }
      if (mode === "locate") return true;
      var p = profileOf(g);
      if (!p) return false;
      if (mode === "capital") return !!(p.capital && p.capital.en && p.capital.ar);
      if (mode === "flag") return !!p.iso2;
      return true;
    });
  }

  function quizBBox(scope) {
    var minx = 1e9, miny = 1e9, maxx = -1e9, maxy = -1e9;
    GEO.forEach(function (g) {
      if (!quizInScope(g, scope)) return;
      minx = Math.min(minx, g.b[0]); maxx = Math.max(maxx, g.b[2]);
      miny = Math.min(miny, g.b[1]); maxy = Math.max(maxy, g.b[3]);
    });
    if (minx > maxx) return [0, 0, 1000, 500];
    var w = maxx - minx, h = maxy - miny;
    var pad = Math.max(w, h) * 0.06;
    return [minx - pad, miny - pad, w + pad * 2, h + pad * 2];
  }

  function buildQuizItems(mode, scope, level) {
    var L = state.lang;
    var lv = QUIZ_LEVELS.filter(function (x) { return x.k === level; })[0] || QUIZ_LEVELS[1];
    var pool = quizPool(scope, mode);
    var picked = shuffle(pool).slice(0, Math.min(lv.n, pool.length));
    return picked.map(function (g) {
      var p = profileOf(g);
      var name = L === "ar" ? g.ar : g.en;
      var item = { key: g.key, name: name, secs: lv.secs, answerLabel: name };
      if (mode === "capital") {
        var cap = p.capital[L];
        var wrong = pickDistinct(quizPool(scope, "capital").map(function (x) {
          var q = profileOf(x);
          return q.capital[L];
        }), [cap], 3);
        item.options = shuffle([{ k: g.key, label: cap }].concat(wrong.map(function (w) { return { k: "x" + w, label: w }; })));
        item.answerLabel = cap;
      } else if (mode === "name") {
        var wrongN = pickDistinct(pool.filter(function (x) { return x.key !== g.key; }).map(function (x) {
          return L === "ar" ? x.ar : x.en;
        }), [name], 3);
        item.options = shuffle([{ k: g.key, label: name }].concat(wrongN.map(function (w) { return { k: "x" + w, label: w }; })));
        item.answerLabel = name;
      } else if (mode === "flag") {
        var wrongF = pickDistinct(pool.filter(function (x) { return x.key !== g.key; }).map(function (x) { return x.key; }), [g.key], 3);
        item.options = shuffle([g.key].concat(wrongF)).map(function (k) {
          var gg = GEO_BY_KEY[k];
          var pp = profileOf(gg);
          return { k: k, label: L === "ar" ? gg.ar : gg.en, flag: pp ? flagImg(pp, "quiz-flag") : "" };
        });
        item.answerLabel = name;
        item.flag = p ? flagImg(p, "quiz-flag-big") : "";
      }
      return item;
    });
  }

  function quizBestKey(mode, scope, level) { return "worldly.quiz.best." + mode + "." + scope + "." + level; }
  function quizBestGet(mode, scope, level) {
    try {
      var raw = window.localStorage.getItem(quizBestKey(mode, scope, level));
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  }
  function quizBestSet(mode, scope, level, rec) {
    try {
      var cur = quizBestGet(mode, scope, level);
      if (!cur || rec.score > cur.score || (rec.score === cur.score && rec.secs < cur.secs)) {
        window.localStorage.setItem(quizBestKey(mode, scope, level), JSON.stringify(rec));
        return true;
      }
    } catch (e) {}
    return false;
  }

  function quizAspect() {
    return (typeof window !== "undefined" && window.innerWidth < 720) ? 0.92 : 0.62;
  }

  function quizViewBox(item, mode, scope) {
    return quizBBox(scope);
  }

  function quizMapHTML(item, mode, scope) {
    var vb = quizViewBox(item, mode, scope);
    var W = worldViewBox();
    var key = item ? item.key : null;
    var paths = GEO.filter(function (g) { return quizInScope(g, scope); }).map(function (g) {
      var cls = "country" + (profileOf(g) ? " has-profile" : "");
      if (mode === "name" || mode === "capital") {
        if (key && g.key === key) cls += " is-target";
        else cls += " is-quiet";
      }
      return '<path class="' + cls + '" data-qiso="' + g.key + '" d="' + g.d + '" style="--c:' + (CONT_COLOR[g.c] || "#1d2c45") + '"></path>';
    }).join("");
    var taps = "";
    if (mode === "locate") {
      taps = GEO.filter(function (g) { return quizInScope(g, scope); }).map(function (g) {
        var bw = g.b[2] - g.b[0], bh = g.b[3] - g.b[1];
        if (bw > 2.3 || bh > 2.3) return "";
        var cx = (g.b[0] + g.b[2]) / 2, cy = (g.b[1] + g.b[3]) / 2;
        return '<circle class="qhit" data-qiso="' + g.key + '" cx="' + cx + '" cy="' + cy + '" r="' + (vb[2] * 0.018) + '"></circle>';
      }).join("");
    }
    var ring = "";
    if (key && (mode === "name" || mode === "capital") && GEO_BY_KEY[key]) {
      var tg = GEO_BY_KEY[key];
      if ((tg.b[2] - tg.b[0]) < 4 && (tg.b[3] - tg.b[1]) < 4) {
        ring = '<circle class="qtgt-ring" cx="' + ((tg.b[0] + tg.b[2]) / 2) + '" cy="' + ((tg.b[1] + tg.b[3]) / 2) +
          '" r="' + (vb[2] * 0.02) + '"></circle>';
      }
    }
    var insetPaths = GEO.map(function (g) { return '<path d="' + g.d + '"></path>'; }).join("");
    var insTarget = "";
    if (key && GEO_BY_KEY[key] && (mode === "name" || mode === "capital")) {
      var tg2 = GEO_BY_KEY[key];
      insTarget = '<circle class="ins-target" cx="' + ((tg2.b[0] + tg2.b[2]) / 2) + '" cy="' + ((tg2.b[1] + tg2.b[3]) / 2) +
        '" r="' + (W[2] * 0.016) + '"></circle>';
    }
    var inset = '<div class="quiz-inset"><svg class="quiz-inset-svg" viewBox="' + W.join(" ") + '" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' +
      '<rect class="ins-sea" x="' + W[0] + '" y="' + W[1] + '" width="' + W[2] + '" height="' + W[3] + '"></rect>' +
      insetPaths + insTarget +
      '<rect class="ins-view" x="' + vb[0] + '" y="' + vb[1] + '" width="' + vb[2] + '" height="' + vb[3] + '"></rect>' +
      "</svg></div>";
    var L = state.lang;
    var zoom = '<div class="quiz-zoom">' +
      '<button type="button" data-qzoom="in" aria-label="' + esc(L === "ar" ? "تكبير" : "Zoom in") + '">+</button>' +
      '<button type="button" data-qzoom="out" aria-label="' + esc(L === "ar" ? "تصغير" : "Zoom out") + '">\u2212</button>' +
      '<button type="button" data-qzoom="reset" aria-label="' + esc(L === "ar" ? "الخريطة كلها" : "Whole map") + '">\u21ba</button>' +
      "</div>";
    return '<div class="quiz-map"><svg class="quiz-svg" viewBox="' + vb.join(" ") + '" preserveAspectRatio="xMidYMid meet" role="img" aria-label="' +
      esc(t().quizTitle) + '"><rect class="ocean" x="' + W[0] + '" y="' + W[1] + '" width="' + W[2] + '" height="' + W[3] + '"></rect>' +
      paths + taps + ring + "</svg>" + inset + "</div>" + zoom;
  }

  function quizSetupHTML() {
    var L = state.lang;
    var q = state.quiz;
    var best = quizBestGet(q.mode, q.scope, q.level);
    var bestLine = best
      ? (L === "ar" ? "أفضل نتيجة: " + best.score + " من " + best.total + " في " + Math.round(best.secs) + " ثانية" : "Best: " + best.score + " of " + best.total + " in " + Math.round(best.secs) + "s")
      : (L === "ar" ? "مفيش نتيجة محفوظة لسه" : "No saved best yet");
    return '<section class="section quiz"><h1>' + esc(L === "ar" ? "اختبر معلوماتك" : "Test yourself") + "</h1>" +
      '<p class="lede">' + esc(L === "ar"
        ? "أسئلة على الخريطة والأعلام والعواصم. كل جولة بعدد أسئلة ووقت لكل سؤال، وأفضل نتيجة بتتحفظ على جهازك."
        : "Map, flag and capital questions. Each round has a fixed number of questions and a clock per question, and your best score is saved on this device.") + "</p>" +
      '<div class="quiz-setup">' +
      '<div class="quiz-field"><span class="quiz-label">' + esc(L === "ar" ? "نوع الاختبار" : "Mode") + "</span>" +
      '<div class="quiz-modes">' + QUIZ_MODES.map(function (m) {
        return '<button type="button" class="chip" data-quiz-mode="' + m.k + '" aria-pressed="' + (q.mode === m.k) + '">' + esc(L === "ar" ? m.ar : m.en) + "</button>";
      }).join("") + "</div></div>" +
      '<div class="quiz-row">' +
      '<label class="quiz-field"><span class="quiz-label">' + esc(L === "ar" ? "المنطقة" : "Region") + "</span>" +
      '<select data-quiz-scope>' + QUIZ_SCOPES.map(function (s) {
        return '<option value="' + s.k + '"' + (q.scope === s.k ? " selected" : "") + ">" + esc(L === "ar" ? s.ar : s.en) + "</option>";
      }).join("") + "</select></label>" +
      '<label class="quiz-field"><span class="quiz-label">' + esc(L === "ar" ? "المستوى" : "Level") + "</span>" +
      '<select data-quiz-level>' + QUIZ_LEVELS.map(function (s) {
        return '<option value="' + s.k + '"' + (q.level === s.k ? " selected" : "") + ">" + esc(L === "ar" ? s.ar : s.en) + " · " + s.n + " × " + s.secs + "s</option>";
      }).join("") + "</select></label>" +
      "</div>" +
      '<p class="quiz-best">' + esc(bestLine) + "</p>" +
      '<button type="button" class="btn btn-primary" data-quiz-start>' + esc(L === "ar" ? "ابدأ" : "Start") + "</button>" +
      "</div></section>";
  }

  function quizPlayHTML() {
    var L = state.lang;
    var q = state.quiz;
    var item = q.items[q.i];
    var answered = q.answered;
    var head = '<div class="quiz-head">' +
      '<span class="quiz-progress">' + esc((L === "ar" ? "سؤال " : "Question ") + (q.i + 1) + (L === "ar" ? " من " : " of ") + q.items.length) + "</span>" +
      '<span class="quiz-score">' + esc((L === "ar" ? "النقط " : "Score ") + q.score) + "</span>" +
      "</div>" +
      '<div class="quiz-clock"><i style="animation-duration:' + item.secs + 's"></i></div>';

    var body = "";
    if (q.mode === "locate") {
      body = '<p class="quiz-ask">' + esc(L === "ar" ? "فين " + item.name + "؟ اضغط على مكانها على الخريطة." : "Where is " + item.name + "? Tap it on the map.") + "</p>" +
        quizMapHTML(item, q.mode, q.scope);
    } else if (q.mode === "flag") {
      body = '<p class="quiz-ask">' + esc(L === "ar" ? "علم مين ده؟" : "Whose flag is this?") + "</p>" +
        '<div class="quiz-flag-big">' + (item.flag || "") + "</div>";
    } else {
      body = '<p class="quiz-ask">' + esc(q.mode === "capital"
        ? (L === "ar" ? "ما عاصمة " + item.name + "؟" : "What is the capital of " + item.name + "?")
        : (L === "ar" ? "أي دولة مظللة على الخريطة؟" : "Which country is highlighted?")) + "</p>" +
        quizMapHTML(item, q.mode, q.scope);
    }

    var opts = "";
    if (q.mode !== "locate") {
      opts = '<div class="quiz-options' + (q.mode === "flag" ? " quiz-flags" : "") + '">' + item.options.map(function (o) {
        var cls = "";
        if (answered) {
          if (o.k === item.key) cls = " is-right";
          else if (q.chosen === o.k) cls = " is-wrong";
        }
        return '<button type="button" class="' + cls.trim() + '" data-quiz-answer="' + esc(o.k) + '"' + (answered ? " disabled" : "") + ">" +
          (o.flag || "") + esc(o.label) + "</button>";
      }).join("") + "</div>";
    }

    var fb = "";
    if (answered) {
      var right = q.chosen === item.key;
      fb = '<p class="quiz-feedback ' + (right ? "is-right" : "is-wrong") + '" role="status">' +
        esc(right ? (L === "ar" ? "صح." : "Right.") : (q.chosen === null
          ? (L === "ar" ? "خلص الوقت." : "Time up.")
          : (L === "ar" ? "مش صح." : "Not quite."))) + " " +
        esc(L === "ar" ? "الإجابة: " + item.answerLabel : "Answer: " + item.answerLabel) + "</p>";
    }

    return '<section class="section quiz">' + head + body + opts + fb +
      (answered ? '<div class="quiz-foot"><button type="button" class="btn btn-primary" data-quiz-next>' +
        esc(q.i + 1 === q.items.length ? (L === "ar" ? "النتيجة" : "See result") : (L === "ar" ? "السؤال التالي" : "Next question")) + "</button></div>" : "") +
      "</section>";
  }

  function quizResultHTML() {
    var L = state.lang;
    var q = state.quiz;
    var total = q.items.length;
    var secs = Math.round((Date.now() - q.startedAt) / 1000);
    var best = quizBestGet(q.mode, q.scope, q.level);
    return '<section class="section quiz"><h1>' + esc(L === "ar" ? "النتيجة" : "Result") + "</h1>" +
      '<div class="quiz-card">' +
      '<p class="quiz-big">' + esc(q.score + " / " + total) + "</p>" +
      '<p class="quiz-meta">' + esc((L === "ar" ? "الوقت " : "Time ") + secs + (L === "ar" ? " ثانية" : "s") + " · " +
        quizLabel(QUIZ_MODES, q.mode, L) + " · " + quizLabel(QUIZ_SCOPES, q.scope, L) + " · " + quizLabel(QUIZ_LEVELS, q.level, L)) + "</p>" +
      '<p class="quiz-best">' + esc(best ? (L === "ar" ? "أفضل نتيجة: " + best.score + " من " + best.total : "Best: " + best.score + " of " + best.total) : "") + "</p>" +
      '<div class="quiz-foot"><button type="button" class="btn btn-primary" data-quiz-start>' + esc(L === "ar" ? "العب تاني" : "Play again") + "</button>" +
      '<button type="button" class="btn btn-ghost" data-quiz-reset>' + esc(L === "ar" ? "غيّر الإعدادات" : "Change settings") + "</button>" +
      '<a class="btn btn-ghost" href="#/">' + esc(L === "ar" ? "الخريطة" : "The map") + "</a></div></div></section>";
  }

  function quizHTML() {
    if (!state.quiz) state.quiz = Object.assign({}, QUIZ_DEFAULT);
    var q = state.quiz;
    if (!q.started) return '<main id="main"><div class="wrap">' + quizSetupHTML() + "</div></main>";
    if (q.done) return '<main id="main"><div class="wrap">' + quizResultHTML() + "</div></main>";
    return '<main id="main"><div class="wrap">' + quizPlayHTML() + "</div></main>";
  }

  var quizView = null, quizBase = null;

  function quizSetView(vb) {
    var svg = document.querySelector(".quiz-svg");
    if (!svg || !quizBase) return;
    var W = worldViewBox();
    var ratio = quizBase[3] / quizBase[2];
    var w = Math.min(Math.max(vb[2], W[2] * 0.012), quizBase[2]);
    var h = w * ratio;
    var x, y;
    if (w >= quizBase[2] - 1e-6) {
      w = quizBase[2]; h = quizBase[3]; x = quizBase[0]; y = quizBase[1];
    } else {
      x = Math.min(Math.max(vb[0], W[0]), W[0] + W[2] - w);
      y = Math.min(Math.max(vb[1], W[1]), W[1] + W[3] - h);
    }
    quizView = [x, y, w, h];
    svg.setAttribute("viewBox", quizView.join(" "));
    var hits = svg.querySelectorAll(".qhit, .qtgt-ring");
    for (var i = 0; i < hits.length; i++) hits[i].setAttribute("r", w * 0.02);
    var r = document.querySelector(".quiz-inset .ins-view");
    if (r) {
      r.setAttribute("x", x); r.setAttribute("y", y);
      r.setAttribute("width", w); r.setAttribute("height", h);
    }
  }

  function quizZoom(f, cx, cy) {
    var svg = document.querySelector(".quiz-svg");
    if (!svg || !quizView) return;
    var box = svg.getBoundingClientRect();
    var w = quizView[2] / f;
    var px = (cx == null || !box.width) ? quizView[0] + quizView[2] / 2 : quizView[0] + ((cx - box.left) / box.width) * quizView[2];
    var py = (cy == null || !box.height) ? quizView[1] + quizView[3] / 2 : quizView[1] + ((cy - box.top) / box.height) * quizView[3];
    var rx = (px - quizView[0]) / quizView[2], ry = (py - quizView[1]) / quizView[3];
    var h = (quizView[3] / quizView[2]) * w;
    quizSetView([px - w * rx, py - h * ry, w, h]);
  }

  function wireQuizMap() {
    var svg = document.querySelector(".quiz-svg");
    if (!svg || svg.getAttribute("data-ready")) return;
    svg.setAttribute("data-ready", "1");
    var v = (svg.getAttribute("viewBox") || "").split(/[\s,]+/).map(Number);
    quizBase = v.length === 4 ? v.slice() : worldViewBox().slice();
    quizView = quizBase.slice();
    var drag = null, moved = false, pts = {}, pinch = null;

    svg.addEventListener("pointerdown", function (e) {
      if (e.button != null && e.button !== 0) return;
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY };
      moved = false;
      pts[e.pointerId] = { x: e.clientX, y: e.clientY };
    });
    svg.addEventListener("pointermove", function (e) {
      if (!pts[e.pointerId]) return;
      pts[e.pointerId] = { x: e.clientX, y: e.clientY };
      var ids = Object.keys(pts);
      if (ids.length === 2) {
        var a = pts[ids[0]], b = pts[ids[1]];
        var d = Math.hypot(a.x - b.x, a.y - b.y);
        if (pinch && pinch > 0) quizZoom(d / pinch, (a.x + b.x) / 2, (a.y + b.y) / 2);
        pinch = d;
        moved = true;
        e.preventDefault();
        return;
      }
      if (!drag || e.pointerId !== drag.id || !quizView) return;
      var box = svg.getBoundingClientRect();
      if (!box.width) return;
      var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!moved && Math.abs(dx) + Math.abs(dy) < 6) return;
      moved = true;
      svg.classList.add("is-panning");
      quizSetView([quizView[0] - (dx / box.width) * quizView[2], quizView[1] - (dy / box.height) * quizView[3], quizView[2], quizView[3]]);
      drag.x = e.clientX; drag.y = e.clientY;
    }, { passive: false });
    function endDrag(e) {
      delete pts[e.pointerId];
      if (Object.keys(pts).length < 2) pinch = null;
      if (drag && e.pointerId === drag.id) { drag = null; svg.classList.remove("is-panning"); }
    }
    svg.addEventListener("pointerup", endDrag);
    svg.addEventListener("pointercancel", endDrag);
    svg.addEventListener("pointerleave", endDrag);
    svg.addEventListener("click", function (e) {
      if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; }
    }, true);
    svg.addEventListener("wheel", function (e) {
      e.preventDefault();
      quizZoom(e.deltaY < 0 ? 1.18 : 1 / 1.18, e.clientX, e.clientY);
    }, { passive: false });
    svg.addEventListener("dblclick", function (e) { e.preventDefault(); quizZoom(1.6, e.clientX, e.clientY); });

    var box2 = document.querySelector(".quiz-zoom");
    if (box2) {
      box2.addEventListener("click", function (e) {
        var b = e.target.closest ? e.target.closest("[data-qzoom]") : null;
        if (!b) return;
        var k = b.getAttribute("data-qzoom");
        if (k === "in") quizZoom(1.6);
        else if (k === "out") quizZoom(1 / 1.6);
        else quizSetView(quizBase.slice());
      });
    }
  }

  function quizStart() {
    var q = state.quiz;
    q.items = buildQuizItems(q.mode, q.scope, q.level);
    q.i = 0; q.score = 0; q.answered = false; q.chosen = null; q.done = false;
    q.started = true; q.startedAt = Date.now(); q.results = [];
    render();
    quizArmClock();
  }

  function quizArmClock() {
    if (quizTimer) { clearTimeout(quizTimer); quizTimer = null; }
    var q = state.quiz;
    if (!q || !q.started || q.done || q.answered) return;
    var item = q.items[q.i];
    quizTimer = setTimeout(function () {
      if (!state.quiz || state.quiz.answered) return;
      state.quiz.answered = true;
      state.quiz.chosen = null;
      render();
    }, item.secs * 1000);
  }

  function quizAnswer(key) {
    var q = state.quiz;
    if (!q || !q.started || q.done || q.answered) return;
    var item = q.items[q.i];
    q.answered = true;
    q.chosen = key;
    if (key === item.key) q.score += 1;
    q.results.push({ key: item.key, ok: key === item.key });
    if (quizTimer) { clearTimeout(quizTimer); quizTimer = null; }
    render();
  }

  function quizNext() {
    var q = state.quiz;
    if (!q || !q.started) return;
    if (q.i + 1 >= q.items.length) {
      q.done = true;
      quizBestSet(q.mode, q.scope, q.level, { score: q.score, total: q.items.length, secs: Math.round((Date.now() - q.startedAt) / 1000) });
      render();
      return;
    }
    q.i += 1; q.answered = false; q.chosen = null;
    render();
    quizArmClock();
  }

  /* ---------- about ---------- */
  function aboutHTML() {
    var ar = state.lang === "ar";
    var body = ar ? [
      ["الموقع ده إيه",
        "أطلس عالم تفاعلي بملفات دول مكتوبة بالعربي والإنجليزي. الخريطة المسطحة والكرة الأرضية مرسومتان من نفس بيانات الحدود، فأي دولة تختارها من أي منهما تفتح على نفس الملف."],
      ["إيه اللي جوه ملف الدولة",
        "نظرة سريعة، وأرقام البنك الدولي بسنة كل رقم وترتيب الدولة عالميًا، ثم أقسام: الجغرافيا والسكان والتاريخ والسياسة والاقتصاد والثقافة والبيئة والسياحة والتعليم والعلوم والعلاقات الدولية. القسم اللي مفيش له مصدر موثوق بيتشال بدل ما يتملى بكلام."],
      ["المقارنة",
        "تقدر تحط أي دولتين جنب بعض وتشوف أرقامهم ومعلوماتهم في جدول واحد، وكل صف بيوضح مين الأعلى والسنة اللي اتقاس فيها الرقم."],
      ["اللغتين",
        "كل واجهة وكل ملف بالعربي والإنجليزي، والاتجاه بيتقلب مع اللغة. أسماء الدول والعواصم واللغات مكتوبة بالعربي في الوضع العربي. الخريطة نفسها ما بتتقلبش جغرافيًا."],
      ["إزاي اتراجعت المعلومات",
        "الأرقام من البنك الدولي (مؤشرات السكان والمساحة والناتج ومتوقع العمر والإنترنت والمدن وغيرها)، وكل رقم معاه السنة ورابط المؤشر. النصوص مختصرة من مقال ويكيبيديا الإنجليزي لكل دولة، وكل قسم فيه رابط المقال. الحدود من Natural Earth 1:110 مليون."],
      ["التراخيص",
        "Natural Earth: ملك عام. البنك الدولي: CC BY 4.0. ويكيبيديا: CC BY-SA 4.0. أي إعادة استخدام للنصوص لازم تحتفظ بنفس الترخيص."]
    ] : [
      ["What this site is",
        "An interactive atlas of country profiles written in Arabic and English. The flat map and the globe are drawn from the same border data, so a country you pick in either one opens the same profile."],
      ["What a profile holds",
        "A quick view, World Bank figures with the year on every value and the country's world rank, then sections on geography, people, history, politics, economy, culture, environment, tourism, education, science, and international relations. A section with no reliable source is left out rather than filled in."],
      ["Comparison",
        "Put any two countries side by side and read their numbers and facts in one table. Each row marks the higher value and shows the year it was measured."],
      ["Two languages",
        "Every screen and every profile exists in Arabic and English, and the layout flips direction with the language. Country, capital and language names are written in Arabic in Arabic mode. The map itself never flips geographically."],
      ["How the facts were checked",
        "Numbers come from the World Bank (population, area, GDP, GDP per person, life expectancy, internet use, urban share and more); each figure carries its year and links to the indicator. Written sections are condensed from each country's English Wikipedia article, and every section links to it. Borders are Natural Earth 1:110m."],
      ["Licences",
        "Natural Earth: public domain. World Bank: CC BY 4.0. Wikipedia: CC BY-SA 4.0. Any reuse of the text must keep the same licence."]
    ];
    return '<main id="main"><div class="wrap"><section class="hero"><h1>' + esc(t().aboutTitle) + "</h1></section>" +
      body.map(function (b) {
        return '<section class="section"><h2>' + esc(b[0]) + '</h2><div class="prose"><p>' + esc(b[1]) + "</p></div></section>";
      }).join("") +
      '<section class="section"><h2>' + (ar ? "روابط" : "Links") + "</h2>" +
      '<div class="callout"><ul>' +
      '<li><a href="https://data.worldbank.org" target="_blank" rel="noopener">World Bank Open Data</a></li>' +
      '<li><a href="https://www.naturalearthdata.com/" target="_blank" rel="noopener">Natural Earth</a></li>' +
      '<li><a href="https://www.wikipedia.org/" target="_blank" rel="noopener">Wikipedia</a></li>' +
      "</ul></div></section></div></main>";
  }

  /* ---------- render + events ---------- */
  var app = document.getElementById("app");

  function render() {
    var T = t();
    document.documentElement.lang = state.lang;
    document.documentElement.dir = T.dir;
    var hash = location.hash || "#/";
    var view;
    if (hash.indexOf("#/country/egypt/") === 0) {
      view = governorateHTML(hash.slice("#/country/egypt/".length));
    } else if (hash.indexOf("#/country/") === 0) {
      var slug = hash.slice("#/country/".length);
      try { slug = decodeURIComponent(slug); } catch (e) {}
      slug = slug.toLowerCase();
      var p = BY_SLUG[slug] || null;
      if (!p && SLUG_ALIASES[slug]) {
        var aliasTarget = SLUG_ALIASES[slug];
        p = BY_SLUG[aliasTarget] || null;
        if (!p) {
          var galias = resolveCountry(aliasTarget);
          if (galias) p = BY_SLUG[slugify(galias.en)] || BY_ISO[galias.iso2] || null;
        }
      }
      if (!p) {
        var gfound = resolveCountry(slug);
        if (gfound) p = BY_SLUG[slugify(gfound.en)] || BY_ISO[gfound.iso2] || null;
      }
      view = p ? countryHTML(p) : '<main id="main"><div class="wrap"><section class="section"><h1>404</h1><p><a href="#/">' + esc(T.back) + "</a></p></section></div></main>";
    } else if (hash.indexOf("#/compare") === 0) {
      var parts = routeParts(hash);
      var ca = resolveCountry(parts[1]) || BY_KEY["egypt"] || GEO[0];
      var cb = resolveCountry(parts[2]) || BY_KEY["japan"] || firstOther(ca);
      if (ca === cb) cb = firstOther(ca);
      var canonical = "#/compare/" + keyOf(ca) + "/" + keyOf(cb);
      if (canonical !== hash) {
        (function (target) {
          setTimeout(function () {
            if ((location.hash || "") !== target) location.replace(target);
          }, 0);
        })(canonical);
      }
      view = compareHTML(keyOf(ca), keyOf(cb));
    } else if (hash.indexOf("#/quiz") === 0) {
      view = quizHTML();
    } else if (hash.indexOf("#/about") === 0) {
      view = aboutHTML();
    } else if (hash.indexOf("#/countries") === 0) {
      view = '<main id="main"><div class="wrap"><section class="section"><h1>' + esc(T.allCountriesTitle) + "</h1>" + allCountriesHTML() + "</section></div></main>";
    } else {
      view = homeHTML();
    }
    app.innerHTML = headerHTML() + '<a class="skip" href="#main">' + (state.lang === "ar" ? "تخطَّ إلى المحتوى" : "Skip to content") + "</a>" + view + footerHTML();
    var main = document.getElementById("main");
    if (main && !reducedMotion()) {
      main.classList.add("page-enter");
      window.requestAnimationFrame(function () { main.classList.remove("page-enter"); });
    }
    if (hash.indexOf("#/country/egypt") === 0 && !window.WORLDLY_EGYPT_GEO) {
      ensureEgyptGeo(function () { render(); });
    }
    if (hash.indexOf("#/country/egypt/") === 0 && !window.WORLDLY_DIVISIONS) {
      ensureDivisions(function () { render(); });
    }
    if (hash.indexOf("#/country/") === 0 && hash.indexOf("#/country/egypt/") !== 0) {
      var cslug = hash.slice("#/country/".length);
      var cp = BY_SLUG[cslug];
      if (cp) ensureDivisions(function () {
        var slot = document.getElementById("div-slot");
        if (slot && (location.hash || "").indexOf("#/country/" + cslug) === 0) {
          var html = cp.slug === "egypt" ? egyptHTML(cp) : cp.slug === "palestine" ? palestineHTML(cp) : divisionsHTML(cp);
          slot.innerHTML = html;
          var oslot2 = document.getElementById("outline-slot");
          if (oslot2 && /class="section (divisions|egypt-govs|pal-govs)/.test(html)) oslot2.innerHTML = "";
        }
      });
      if (cp && !document.querySelector("#outline-slot svg")) {
        ensureOutlines(function () {
          var oslot = document.getElementById("outline-slot");
          if (oslot && (location.hash || "").indexOf("#/country/" + cslug) === 0) oslot.innerHTML = outlineHTML(cp);
        });
      }
    }
    if (hash === "" || hash === "#/" || hash.indexOf("#/country/") === 0 || hash.indexOf("#/countries") === 0) {
      inkViewBox();
      applyMapState();
      initMapInteractions();
      if (state.view === "globe") initGlobe();
    }
    if (hash.indexOf("#/quiz") === 0) wireQuizMap();
  }

  function continentBBox(c) {
    var minx = 1e9, miny = 1e9, maxx = -1e9, maxy = -1e9;
    GEO.forEach(function (g) {
      if (g.c !== c) return;
      minx = Math.min(minx, g.b[0]); maxx = Math.max(maxx, g.b[2]);
      miny = Math.min(miny, g.b[1]); maxy = Math.max(maxy, g.b[3]);
    });
    if (minx > maxx) return [0, 0, 1000, 500];
    return [minx, miny, maxx, maxy];
  }

  var view = null;
  var WORLD = null;

  function phoneMap() { return window.matchMedia("(max-width: 760px)").matches; }

  function worldViewBox() {
    if (WORLD) return WORLD;
    var minx = 1e9, miny = 1e9, maxx = -1e9, maxy = -1e9;
    GEO.forEach(function (g) {
      if (g.c === "Antarctica") return;
      minx = Math.min(minx, g.b[0]); maxx = Math.max(maxx, g.b[2]);
      miny = Math.min(miny, g.b[1]); maxy = Math.max(maxy, g.b[3]);
    });
    var w = maxx - minx, h = maxy - miny;
    WORLD = [minx - w * 0.008, miny - h * 0.012, w * 1.016, h * 1.024];
    return WORLD;
  }

  function inkViewBox() {
    var svg = document.querySelector(".map-svg");
    if (!svg || !WORLD) return;
    var paths = svg.querySelectorAll(".country");
    if (!paths.length) return;
    var minx = 1e9, miny = 1e9, maxx = -1e9, maxy = -1e9;
    for (var i = 0; i < paths.length; i++) {
      var gg = GEO_BY_KEY[paths[i].getAttribute("data-iso")];
      if (gg && gg.c === "Antarctica") continue;
      var b;
      try { b = paths[i].getBBox(); } catch (e) { continue; }
      if (!b || !b.width) continue;
      minx = Math.min(minx, b.x); miny = Math.min(miny, b.y);
      maxx = Math.max(maxx, b.x + b.width); maxy = Math.max(maxy, b.y + b.height);
    }
    if (minx > maxx) return;
    var w = maxx - minx, h = maxy - miny;
    WORLD = [minx - w * 0.006, miny - h * 0.01, w * 1.012, h * 1.02];
  }

  function clampView(vb) {
    var W = worldViewBox();
    var w = Math.min(Math.max(vb[2], 12), W[2]);
    var h = vb[3] || w / 2;
    if (h > W[3]) h = W[3];
    var x = vb[0], y = vb[1];
    if (x < W[0]) x = W[0];
    if (y < W[1]) y = W[1];
    if (x + w > W[0] + W[2]) x = W[0] + W[2] - w;
    if (y + h > W[1] + W[3]) y = W[1] + W[3] - h;
    return [x, y, w, h];
  }

  function countryViewBox(iso) {
    var g = GEO_BY_KEY[iso];
    var W = worldViewBox();
    if (!g) return W.slice();
    var svg = document.querySelector(".map-svg");
    var box = svg ? svg.getBoundingClientRect() : null;
    var aspect = (box && box.height) ? box.width / box.height : 2;
    var w = Math.max(g.b[2] - g.b[0], 1), h = Math.max(g.b[3] - g.b[1], 1);
    var cx = (g.b[0] + g.b[2]) / 2, cy = (g.b[1] + g.b[3]) / 2;
    var vw = Math.max(w * 2.2, h * 1.4 * aspect, 150);
    vw = Math.min(vw, W[2]);
    var vh = vw / aspect;
    return clampView([cx - vw / 2, cy - vh / 2, vw, vh]);
  }

  function setView(vb) {
    var svg = document.querySelector(".map-svg");
    if (!svg) return;
    view = clampView(vb);
    svg.setAttribute("viewBox", view[0] + " " + view[1] + " " + view[2] + " " + view[3]);
    var world = worldViewBox();
    var wide = view[2] > world[2] * 0.9;
    svg.setAttribute("preserveAspectRatio", (phoneMap() && wide) ? "xMidYMid slice" : "xMidYMid meet");
    paintMapState();
  }

  function containerAspect() {
    var svg = document.querySelector(".map-svg");
    var b = svg ? svg.getBoundingClientRect() : null;
    if (!b || !b.height || !b.width) return 2;
    return b.width / b.height;
  }

  function paintMapState() {
    var svg = document.querySelector(".map-svg");
    if (!svg || !view) return;
    var zoomed = view[2] < worldViewBox()[2] * 0.92;
    svg.classList.toggle("is-zoomed", zoomed);
    var box = svg.getBoundingClientRect();
    var pxPerUnit = box.width ? box.width / view[2] : 1;
    var fs = Math.max(9, Math.min(13, view[2] * 0.02)) / (pxPerUnit || 1);
    var tight = view[2] < 60;
    var paths = svg.querySelectorAll(".country");
    for (var i = 0; i < paths.length; i++) {
      var iso = paths[i].getAttribute("data-iso");
      var g = GEO_BY_KEY[iso];
      var dim = state.continent && g && g.c !== state.continent;
      paths[i].classList.toggle("is-dim", !!dim);
      paths[i].classList.toggle("is-selected", state.selected === iso);
      paths[i].classList.toggle("is-focused", state.focus === iso);
    }
    var labels = svg.querySelectorAll(".label");
    var placed = [];
    function fits(box) {
      for (var k = 0; k < placed.length; k++) {
        var p = placed[k];
        if (box[0] < p[2] && box[2] > p[0] && box[1] < p[3] && box[3] > p[1]) return false;
      }
      return true;
    }
    function boxFor(el, lg) {
      var txt = el.textContent || "";
      var w = txt.length * fs * 0.52, h = fs * 1.15;
      var x = parseFloat(el.getAttribute("x")) - w / 2, y = parseFloat(el.getAttribute("y")) - h / 2;
      return [x, y, x + w, y + h];
    }
    var cands = [];
    for (var j = 0; j < labels.length; j++) {
      labels[j].style.fontSize = fs + "px";
      var liso = labels[j].getAttribute("data-label");
      var lg = GEO_BY_ISO[liso];
      var inView = !state.continent || (lg && lg.c === state.continent);
      var must = state.selected === liso || state.focus === liso || labels[j].classList.contains("is-hot");
      var big = lg && (lg.b[2] - lg.b[0]) > view[2] * 0.02;
      var on = must || (!tight && zoomed && inView && big);
      if (on && lg) cands.push({ el: labels[j], g: lg, must: must });
      else labels[j].style.display = "none";
    }
    cands.sort(function (a, b) {
      if (a.must !== b.must) return a.must ? -1 : 1;
      return (b.g.b[2] - b.g.b[0]) * (b.g.b[3] - b.g.b[1]) - (a.g.b[2] - a.g.b[0]) * (a.g.b[3] - a.g.b[1]);
    });
    for (var c = 0; c < cands.length; c++) {
      var el = cands[c].el, box = boxFor(el, cands[c].g);
      if (!cands[c].must && !fits(box)) { el.style.display = "none"; continue; }
      el.style.display = "inline";
      placed.push(box);
    }
    var ring = document.getElementById("focus-ring");
    var dot = document.getElementById("focus-dot");
    var fg = state.focus ? GEO_BY_KEY[state.focus] : null;
    if (ring && dot) {
      if (fg) {
        var cx = (fg.b[0] + fg.b[2]) / 2, cy = (fg.b[1] + fg.b[3]) / 2;
        var r = Math.max(view[2] * 0.028, 1.4);
        ring.setAttribute("cx", cx); ring.setAttribute("cy", cy); ring.setAttribute("r", r); ring.hidden = false;
        dot.setAttribute("cx", cx); dot.setAttribute("cy", cy); dot.setAttribute("r", Math.max(r * 0.16, 0.5)); dot.hidden = false;
        ring.setAttribute("stroke-width", Math.max(view[2] * 0.006, 0.35));
      } else { ring.hidden = true; dot.hidden = true; }
    }
    paintFocusBar();
  }

  function paintFocusBar() {
    var bar = document.getElementById("map-focus");
    if (!bar) return;
    var T = t();
    var fg = state.focus ? GEO_BY_KEY[state.focus] : null;
    if (!fg) { bar.hidden = true; bar.innerHTML = ""; return; }
    var p = profileOf(fg);
    var name = state.lang === "ar" ? fg.ar : fg.en;
    bar.hidden = false;
    bar.innerHTML = '<span class="focus-name">' + esc(T.showing) + ": <b>" + esc(name) + "</b>" +
      ' <span class="meta">' + esc(continentName(realContinent(fg))) + "</span></span>" +
      '<span class="focus-actions">' +
      (p ? '<a class="btn btn-small btn-primary" href="#/country/' + p.slug + '">' + esc(T.openPage) + "</a>" : "") +
      '<button type="button" class="chip chip-small" data-zoom="reset">' + esc(T.backToWorld) + "</button>" +
      "</span>";
  }

  function applyMapState() {
    var svg = document.querySelector(".map-svg");
    if (!svg) return;
    if (state.focus && GEO_BY_KEY[state.focus]) setView(countryViewBox(state.focus));
    else if (state.continent) {
      var b = continentBBox(state.continent);
      var w = Math.max(b[2] - b[0], 30), h = Math.max(b[3] - b[1], 24);
      var asp = containerAspect();
      var vw = w * 1.12, vh = vw / asp;
      if (vh < h * 1.16) { vh = h * 1.16; vw = vh * asp; }
      setView([(b[0] + b[2]) / 2 - vw / 2, (b[1] + b[3]) / 2 - vh / 2, vw, vh]);
    } else setView(worldViewBox());
  }

  function zoomBy(factor, cx, cy) {
    if (!view) return;
    var svg = document.querySelector(".map-svg");
    var r = svg ? svg.getBoundingClientRect() : null;
    var w = view[2] / factor;
    if (w < 12) w = 12;
    if (w > worldViewBox()[2]) w = worldViewBox()[2];
    var h = (view[3] / view[2]) * w;
    var px = (cx == null || !r || !r.width) ? view[0] + view[2] / 2 : view[0] + ((cx - r.left) / r.width) * view[2];
    var py = (cy == null || !r || !r.height) ? view[1] + view[3] / 2 : view[1] + ((cy - r.top) / r.height) * view[3];
    var rx = (px - view[0]) / view[2], ry = (py - view[1]) / view[3];
    setView([px - w * rx, py - h * ry, w, h]);
  }

  function reducedMotion() {
    try { return window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; }
  }

  function animateTo(target, done) {
    if (!view || reducedMotion()) { setView(target); if (done) done(); return; }
    var from = view.slice(), start = 0, dur = 420;
    var svg = document.querySelector(".map-svg");
    if (svg) svg.classList.add("is-flying");
    function step(ts) {
      if (!start) start = ts;
      var k = Math.min(1, (ts - start) / dur);
      var e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      setView([
        from[0] + (target[0] - from[0]) * e,
        from[1] + (target[1] - from[1]) * e,
        from[2] + (target[2] - from[2]) * e,
        from[3] + (target[3] - from[3]) * e
      ]);
      if (k < 1) requestAnimationFrame(step);
      else {
        if (svg) svg.classList.remove("is-flying");
        if (done) done();
      }
    }
    requestAnimationFrame(step);
  }

  function openCountry(iso) {
    var g = GEO_BY_KEY[iso];
    if (!g) return;
    var p = profileOf(g);
    state.focus = iso;
    state.selected = iso;
    var box = document.getElementById("selection");
    if (box) box.outerHTML = selectionHTML();
    if (state.view === "globe") { state.view = "flat"; render(); }
    if (!p) { applyMapState(); return; }
    animateTo(countryViewBox(iso), function () {
      location.hash = "#/country/" + p.slug;
    });
  }

  function focusCountry(iso) {
    state.focus = iso || null;
    if (iso) state.selected = iso;
    if (state.view === "globe") { state.view = "flat"; render(); return; }
    var box = document.getElementById("selection");
    if (box) box.outerHTML = selectionHTML();
    applyMapState();
    var m = document.getElementById("map");
    if (m && m.scrollIntoView) m.scrollIntoView({ block: "start", behavior: "smooth" });
  }

  function mapMatches(q) {
    q = (q || "").trim().toLowerCase();
    if (!q) return [];
    var out = [];
    GEO.forEach(function (g) {
      var p = profileOf(g);
      var hay = (g.en + " " + g.ar + " " + (p ? p.name.en + " " + p.name.ar : "")).toLowerCase();
      if (hay.indexOf(q) < 0) return;
      var name = state.lang === "ar" ? g.ar : g.en;
      out.push({ iso: g.key, name: name, cont: continentName(realContinent(g)), rank: name.toLowerCase().indexOf(q) === 0 ? 0 : 1 });
    });
    out.sort(function (a, b) { return a.rank - b.rank || a.name.localeCompare(b.name, state.lang === "ar" ? "ar" : "en"); });
    return out.slice(0, 8);
  }

  function renderMapMatches(q) {
    var ul = document.getElementById("map-results");
    if (!ul) return;
    var T = t();
    var items = mapMatches(q);
    if (!(q || "").trim()) { ul.hidden = true; ul.innerHTML = ""; return; }
    if (!items.length) { ul.hidden = false; ul.innerHTML = '<li class="empty">' + esc(T.mapSearchEmpty) + "</li>"; return; }
    ul.hidden = false;
    ul.innerHTML = items.map(function (it) {
      return '<li><button type="button" data-mapgo="' + it.iso + '">' + esc(it.name) + '<span class="meta">' + esc(it.cont) + "</span></button></li>";
    }).join("");
  }

  function initMapInteractions() {
    var svg = document.querySelector(".map-svg");
    if (!svg || svg.getAttribute("data-ready")) return;
    svg.setAttribute("data-ready", "1");
    var drag = null, moved = false, pts = {};
    svg.addEventListener("pointerdown", function (e) {
      if (e.button != null && e.button !== 0) return;
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY };
      moved = false;
      pts[e.pointerId] = { x: e.clientX, y: e.clientY };
    });
    svg.addEventListener("pointermove", function (e) {
      if (!pts[e.pointerId]) return;
      pts[e.pointerId] = { x: e.clientX, y: e.clientY };
      var ids = Object.keys(pts);
      if (ids.length === 2 && view) {
        var a = pts[ids[0]], b = pts[ids[1]];
        var d = Math.hypot(a.x - b.x, a.y - b.y);
        if (pinch && pinch.d > 0) {
          var f = d / pinch.d;
          if (Math.abs(f - 1) > 0.01) zoomBy(f, (a.x + b.x) / 2, (a.y + b.y) / 2);
        }
        pinch = { d: d };
        moved = true;
        e.preventDefault();
      }
    }, { passive: false });
    var pinch = null;
    svg.addEventListener("pointermove", function (e) {
      if (Object.keys(pts).length > 1) return;
      if (!drag || e.pointerId !== drag.id || !view) return;
      var r = svg.getBoundingClientRect();
      if (!r.width) return;
      var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!moved && Math.abs(dx) + Math.abs(dy) < 6) return;
      moved = true;
      svg.classList.add("is-panning");
      var ux = (dx / r.width) * view[2], uy = (dy / r.height) * view[3];
      drag.x = e.clientX; drag.y = e.clientY;
      setView([view[0] - ux, view[1] - uy, view[2], view[3]]);
    });
    function endDrag(e) {
      delete pts[e.pointerId];
      if (Object.keys(pts).length < 2) pinch = null;
      if (drag && e.pointerId === drag.id) { drag = null; svg.classList.remove("is-panning"); }
    }
    svg.addEventListener("pointerup", endDrag);
    svg.addEventListener("pointercancel", endDrag);
    svg.addEventListener("pointerleave", endDrag);
    svg.addEventListener("click", function (e) { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
    svg.addEventListener("wheel", function (e) {
      if (!view) return;
      e.preventDefault();
      zoomBy(e.deltaY < 0 ? 1.18 : 1 / 1.18, e.clientX, e.clientY);
    }, { passive: false });
    svg.addEventListener("dblclick", function (e) { e.preventDefault(); zoomBy(1.6, e.clientX, e.clientY); });
  }

  function highlightLabel(iso, on) {
    var el = document.querySelector('.label[data-label="' + iso + '"]');
    if (!el) return;
    el.classList.toggle("is-hot", on);
    applyMapState();
  }

  function selectCountry(iso, scroll) {
    state.selected = iso;
    var box = document.getElementById("selection");
    if (box) {
      box.outerHTML = selectionHTML();
    }
    applyMapState();
    if (globe) globe.refresh();
    if (scroll) {
      var el = document.getElementById("selection");
      if (el && el.scrollIntoView) el.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }

  // Common names people type that differ from the map name.
  var SEARCH_ALIASES = {
    "the-bahamas": ["bahamas", "البهاما", "جزر البهاما"],
    "united-states": ["usa", "us", "america", "أمريكا", "الولايات المتحدة الأمريكية"],
    "united-kingdom": ["uk", "britain", "england", "بريطانيا", "إنجلترا"],
    "united-arab-emirates": ["uae", "الامارات", "الإمارات العربية"],
    "democratic-republic-of-the-congo": ["drc", "dr congo", "zaire", "الكونغو الديمقراطية", "زائير"],
    "republic-of-the-congo": ["congo brazzaville", "الكونغو برازافيل"],
    "ivory-coast": ["cote d'ivoire", "côte d'ivoire", "كوت ديفوار", "ساحل العاج"],
    "east-timor": ["timor-leste", "تيمور الشرقية"],
    "myanmar": ["burma", "بورما"],
    "czech-republic": ["czechia", "التشيك"],
    "netherlands": ["holland", "هولندا"],
    "south-korea": ["korea", "كوريا", "كوريا الجنوبية"],
    "north-korea": ["كوريا الشمالية"],
    "russia": ["russian federation", "روسيا الاتحادية"],
    "egypt": ["مصر"],
    "turkey": ["turkiye", "تركيا"],
    "cape-verde": ["cabo verde", "الرأس الأخضر", "كابو فيردي"],
    "swaziland": ["eswatini", "سوازيلاند"],
    "eswatini": ["swaziland", "سوازيلاند"],
    "s-o-tom-and-pr-ncipe": ["sao tome", "sao tome and principe", "ساو تومي"],
    "western-sahara": ["sahara", "الصحراء"],
    "somaliland": ["أرض الصومال"],
    "vatican": ["holy see", "الفاتيكان"],
    "palestine": ["فلسطين", "palestinian territories"]
  };
  // Arabic typing varies in hamza and ta-marbuta, and people add or drop the article.
  function normSearch(v) {
    return String(v || "")
      .toLowerCase()
      .replace(/[\u064B-\u0652\u0640]/g, "")
      .replace(/[أإآٱ]/g, "ا")
      .replace(/ى/g, "ي")
      .replace(/ة/g, "ه")
      .replace(/\s+/g, " ")
      .trim();
  }
  function stripArticle(v) {
    return v.split(" ").map(function (w) { return w.replace(/^ال/, ""); }).join(" ");
  }
  function searchHay(g, p) {
    var out = [g.en, g.ar, g.iso2, g.iso3, g.c, g.s, continentName(realContinent(g))];
    if (p) {
      var cap = p.capital || {}, cur = p.currency || {}, nm = p.name || {}, off = p.official || {};
      out = out.concat([cap.en || "", cap.ar || "", cur.en || "", cur.ar || "",
        nm.en || "", nm.ar || "", off.en || "", off.ar || "", p.calling || ""]);
    }
    var slug = slugify(g.en);
    if (SEARCH_ALIASES[slug]) out = out.concat(SEARCH_ALIASES[slug]);
    if (p && SEARCH_ALIASES[p.slug]) out = out.concat(SEARCH_ALIASES[p.slug]);
    return out.join(" ");
  }
  var DIV_INDEX = null, DIV_INDEX_SRC = null;
  function divisionIndex() {
    if (DIV_INDEX && DIV_INDEX_SRC === DIV) return DIV_INDEX;
    var out = [];
    GEO.forEach(function (g) {
      var units = DIV[g.iso2];
      if (!units) return;
      for (var i = 0; i < units.length; i++) {
        var u = units[i];
        var name = (u.n || "") + " " + (u.a || "");
        var h = normSearch(name);
        if (!h.trim()) continue;                       // unnamed units must never match a query
        out.push({ g: g, u: u, h: h, b: stripArticle(h) });
      }
    });
    DIV_INDEX = out;
    DIV_INDEX_SRC = DIV;
    return out;
  }
  function runSearch(q) {
    var list = document.getElementById("q-results");
    if (!list) return;
    var query = q.trim().toLowerCase();
    if (!query) { list.hidden = true; list.innerHTML = ""; return; }
    if (!window.WORLDLY_DIVISIONS && !divLoading) ensureDivisions(function () { runSearch(q); });
    var qRaw = normSearch(q);
    var qBare = stripArticle(qRaw);
    function score(g) {
      var p = profileOf(g);
      var hay = normSearch(searchHay(g, p));
      var hit = hay.indexOf(qRaw) >= 0 || (qBare !== qRaw && stripArticle(hay).indexOf(qBare) >= 0);
      if (!hit) return -1;
      // a hit on the country's own name or an alias outranks a hit on a continent or a capital
      var names = [g.en, g.ar, (p && p.name && p.name.en) || "", (p && p.name && p.name.ar) || "",
        (p && p.official && p.official.en) || "", (p && p.official && p.official.ar) || ""]
        .concat(SEARCH_ALIASES[slugify(g.en)] || [], (p && SEARCH_ALIASES[p.slug]) || [])
        .map(normSearch);
      for (var i = 0; i < names.length; i++) {
        if (names[i] && (names[i].indexOf(qRaw) >= 0 || (qBare !== qRaw && stripArticle(names[i]).indexOf(qBare) >= 0))) return 0;
      }
      return 1;
    }
    var hits = GEO.map(function (g) { return { g: g, s: score(g) }; })
      .filter(function (x) { return x.s >= 0; })
      .sort(function (a, b) { return a.s - b.s; })
      .map(function (x) { return x.g; })
      .slice(0, 12);
    // regions and provinces: only after the countries that match, never instead of them
    var regions = [];
    var idx = divisionIndex();
    for (var di = 0; di < idx.length; di++) {
      var row = idx[di];
      if (row.h.indexOf(qRaw) < 0 && !(qBare !== qRaw && row.b.indexOf(qBare) >= 0)) continue;
      regions.push(row);
      if (regions.length >= 60) break;
    }
    var room = Math.max(0, 12 - hits.length);
    if (regions.length) hits = hits.concat(new Array(0));
    if (!hits.length && !regions.length) {
      list.innerHTML = '<li class="sr-empty">' + esc(t().searchEmpty) + "</li>";
    } else {
      var rows = hits.map(function (g) {
        var p = profileOf(g);
        var name = state.lang === "ar" ? g.ar : g.en;
        var sub = displayContinent(g, p) + (p ? ((p.capital && p.capital[state.lang]) ? " · " + p.capital[state.lang] : "") : " · " + t().noProfile);
        return '<li><button type="button" data-pick="' + g.iso2 + '">' + esc(name) + '<span class="sr-sub">' + esc(sub) + "</span></button></li>";
      });
      var ar = state.lang === "ar";
      regions.slice(0, Math.max(room, 4)).forEach(function (r) {
        var cname = ar ? r.g.ar : r.g.en;
        var uname = (ar && r.u.a) ? r.u.a : r.u.n;
        var sub = ar ? "منطقة في " + cname : (r.u.t || "Region") + " in " + cname;
        rows.push('<li><button type="button" data-pick="' + r.g.iso2 + '" data-region="' + esc(r.u.n) + '">' + esc(uname) + '<span class="sr-sub">' + esc(sub) + "</span></button></li>");
      });
      list.innerHTML = rows.join("");
    }
    list.hidden = false;
  }

  document.addEventListener("click", function (e) {
    var zoomBtn = e.target.closest ? e.target.closest("[data-zoom]") : null;
    if (zoomBtn) {
      var mode = zoomBtn.getAttribute("data-zoom");
      if (mode === "in") zoomBy(1.5);
      else if (mode === "out") zoomBy(1 / 1.5);
      else { state.focus = null; applyMapState(); }
      return;
    }
    var goBtn = e.target.closest ? e.target.closest("[data-mapgo]") : null;
    if (goBtn) {
      var giso = goBtn.getAttribute("data-mapgo");
      var ulr = document.getElementById("map-results");
      if (ulr) { ulr.hidden = true; ulr.innerHTML = ""; }
      var qi = document.getElementById("map-q");
      if (qi) qi.value = "";
      focusCountry(giso);
      return;
    }
    var qmode = e.target.closest ? e.target.closest("[data-quiz-mode]") : null;
    if (qmode) {
      if (!state.quiz) state.quiz = Object.assign({}, QUIZ_DEFAULT);
      state.quiz.mode = qmode.getAttribute("data-quiz-mode");
      state.quiz.started = false; state.quiz.done = false;
      render();
      return;
    }
    var qhit = e.target.closest ? e.target.closest("[data-qiso]") : null;
    if (qhit && state.quiz && state.quiz.started && state.quiz.mode === "locate") {
      quizAnswer(qhit.getAttribute("data-qiso"));
      return;
    }
    if (e.target.closest && e.target.closest("[data-quiz-reset]")) {
      state.quiz = Object.assign({}, QUIZ_DEFAULT);
      render();
      return;
    }
    var el = e.target.closest ? e.target.closest("[data-lang],[data-continent],[data-pick],[data-quiz-start],[data-quiz-next],[data-quiz-answer],[data-quiz-reset],[data-goto],[data-view],[data-cmp-swap]") : null;
    if (!el) {
      var res = document.getElementById("q-results");
      if (res && !res.hidden && !e.target.closest(".search")) { res.hidden = true; }
      return;
    }
    if (el.hasAttribute("data-goto")) {
      var target = document.getElementById(el.getAttribute("data-goto"));
      if (target && target.scrollIntoView) target.scrollIntoView({ block: "start", behavior: "smooth" });
      return;
    }
    if (el.hasAttribute("data-lang")) {
      state.lang = el.getAttribute("data-lang");
      try { window.localStorage.setItem("worldly.lang", state.lang); } catch (err) {}
      state.quiz = null;
      render();
      return;
    }
    if (el.hasAttribute("data-view")) {
      state.view = el.getAttribute("data-view");
      render();
      return;
    }
    if (el.hasAttribute("data-cmp-swap")) {
      var cur = routeParts(location.hash);
      var ka = cur[1] || "egypt", kb = cur[2] || "japan";
      location.hash = "#/compare/" + kb + "/" + ka;
      return;
    }
    if (el.hasAttribute("data-continent")) {
      var c = el.getAttribute("data-continent");
      state.continent = c || null;
      state.focus = null;
      render();
      return;
    }
    if (el.hasAttribute("data-pick")) {
      var iso = el.getAttribute("data-pick");
      var p = BY_ISO[iso];
      var res = document.getElementById("q-results");
      if (res) res.hidden = true;
      if (p) { location.hash = "#/country/" + p.slug; }
      else {
        selectCountry(iso, true);
        var m = document.getElementById("map");
        if (m && m.scrollIntoView) m.scrollIntoView({ block: "start", behavior: "smooth" });
      }
      return;
    }
    if (el.hasAttribute("data-quiz-start")) {
      if (!state.quiz) state.quiz = Object.assign({}, QUIZ_DEFAULT);
      quizStart();
      return;
    }
    if (el.hasAttribute("data-quiz-next")) {
      quizNext();
      return;
    }
    if (el.hasAttribute("data-quiz-answer")) {
      quizAnswer(el.getAttribute("data-quiz-answer"));
      return;
    }
  });

  document.addEventListener("click", function (e) {
    var dn = e.target.closest ? e.target.closest("[data-div]") : null;
    if (dn) {
      var idx = dn.getAttribute("data-div");
      var svg = document.querySelector(".div-map svg");
      if (svg) {
        var all = svg.querySelectorAll(".div-unit");
        for (var i = 0; i < all.length; i++) all[i].classList.toggle("is-hot", all[i].getAttribute("data-div") === idx);
      }
      var btns = document.querySelectorAll(".div-name");
      for (var j = 0; j < btns.length; j++) btns[j].classList.toggle("is-hot", btns[j].getAttribute("data-div") === idx);
      return;
    }
    var path = e.target.closest ? e.target.closest(".map-svg .country") : null;
    if (!path) return;
    openCountry(path.getAttribute("data-iso"));
  });

  document.addEventListener("keydown", function (e) {
    var path = e.target.closest ? e.target.closest(".map-svg .country") : null;
    if (path && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      openCountry(path.getAttribute("data-iso"));
      return;
    }
    if (e.key === "Enter" && e.target && e.target.id === "map-q") {
      var first = document.querySelector("#map-results button[data-mapgo]");
      if (first) { e.preventDefault(); first.click(); }
      return;
    }
    if (e.key === "Escape") {
      var res = document.getElementById("q-results");
      if (res) res.hidden = true;
      var mr = document.getElementById("map-results");
      if (mr) mr.hidden = true;
    }
  });

  document.addEventListener("input", function (e) {
    if (e.target && e.target.id === "q") runSearch(e.target.value);
    if (e.target && e.target.id === "map-q") renderMapMatches(e.target.value);
    if (e.target && e.target.id === "list-filter") {
      var q = e.target.value.trim().toLowerCase();
      var body = document.getElementById("list-body");
      if (!body) return;
      var items = body.querySelectorAll("li");
      for (var i = 0; i < items.length; i++) {
        var hay = items[i].getAttribute("data-name") || "";
        items[i].hidden = !!q && hay.indexOf(q) < 0;
      }
      var groups = body.querySelectorAll(".list-group");
      for (var j = 0; j < groups.length; j++) {
        var any = groups[j].querySelector("li:not([hidden])");
        groups[j].hidden = !any;
        if (q && any) groups[j].open = true;
      }
    }
  });

  document.addEventListener("change", function (e) {
    var sel = e.target;
    if (sel && sel.getAttribute("data-quiz-scope") !== null) {
      if (!state.quiz) state.quiz = Object.assign({}, QUIZ_DEFAULT);
      state.quiz.scope = sel.value;
      state.quiz.started = false; state.quiz.done = false;
      render();
      return;
    }
    if (sel && sel.getAttribute("data-quiz-level") !== null) {
      if (!state.quiz) state.quiz = Object.assign({}, QUIZ_DEFAULT);
      state.quiz.level = sel.value;
      state.quiz.started = false; state.quiz.done = false;
      render();
      return;
    }
    if (sel && sel.getAttribute("data-continent-pick") !== null) {
      state.continent = sel.value || null;
      state.focus = null;
      render();
      return;
    }
    if (sel && sel.id === "indicator") {
      state.indicator = sel.value || null;
      render();
      return;
    }
    if (!sel || !sel.hasAttribute || !sel.hasAttribute("data-cmp")) return;
    var parts = routeParts(location.hash || "#/compare/egypt/japan");
    var a = parts[1] || "egypt", b = parts[2] || "japan";
    if (sel.getAttribute("data-cmp") === "a") a = sel.value; else b = sel.value;
    if (a === b) {
      if (sel.getAttribute("data-cmp") === "a") b = keyOf(GEO.filter(function (g) { return keyOf(g) !== a; })[0]);
      else a = keyOf(GEO.filter(function (g) { return keyOf(g) !== b; })[0]);
    }
    location.hash = "#/compare/" + a + "/" + b;
  });

  document.addEventListener("keydown", function (e) {
    if (e.target && e.target.id === "q" && e.key === "Enter") {
      var first = document.querySelector("#q-results button");
      if (first) first.click();
    }
  });

  document.addEventListener("mouseover", function (e) {
    var path = e.target.closest ? e.target.closest(".map-svg .country") : null;
    if (!path) return;
    highlightLabel(path.getAttribute("data-iso"), true);
  });
  document.addEventListener("mouseout", function (e) {
    var path = e.target.closest ? e.target.closest(".map-svg .country") : null;
    if (!path) return;
    highlightLabel(path.getAttribute("data-iso"), false);
  });

  window.addEventListener("hashchange", function () {
    render();
    window.scrollTo(0, 0);
  });

  render();
})();
