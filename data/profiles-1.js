// WORLDLY country profiles, part 1: Egypt, Nigeria, Kenya, Japan.
// Numbers: World Bank Open Data (indicator code and year stored with each value).
// Narrative: condensed from the English Wikipedia article named in each profile's wiki link.
window.WORLDLY_PROFILES = window.WORLDLY_PROFILES || {};

Object.assign(window.WORLDLY_PROFILES, {
  EGY: {
    iso2: "EG", slug: "egypt", flag: "\u{1F1EA}\u{1F1EC}",
    name: { en: "Egypt", ar: "مصر" },
    official: { en: "Arab Republic of Egypt", ar: "جمهورية مصر العربية" },
    capital: { en: "Cairo", ar: "القاهرة" },
    continent: "Africa",
    region: { en: "Northern Africa", ar: "شمال أفريقيا" },
    currency: { en: "Egyptian pound (E£)", ar: "الجنيه المصري (ج.م)" },
    languages: { en: "Arabic (official); Egyptian Arabic is the everyday spoken form", ar: "العربية (رسمية)، والعامية المصرية هي المستخدمة يوميًا" },
    timezone: { en: "UTC+2, Eastern European Time", ar: "التوقيت العالمي +2" },
    calling: "+20", tld: ".eg",
    government: { en: "Unitary semi-presidential republic", ar: "جمهورية شبه رئاسية مركزية" },
    established: { en: "Independence declared 28 February 1922; monarchy abolished 18 June 1953", ar: "إعلان الاستقلال 28 فبراير 1922، وإلغاء الملكية 18 يونيو 1953" },
    n: { pop: [118365995, 2025], area: [1001450, 2024], gdp: [365254631390.5, 2025], gdppc: [3085.8, 2025], life: [71.8, 2024], net: [74.6, 2024], urban: [42.9, 2025] },
    wiki: { en: "https://en.wikipedia.org/wiki/Egypt", ar: "https://ar.wikipedia.org/wiki/%D9%85%D8%B5%D8%B1" },
    sections: [
      { id: "overview", src: "wiki", en: "Egypt spans the northeast corner of Africa and reaches into Asia through the Sinai Peninsula. It is the most populous country in the Arab world, and Cairo has been the centre of Arabic publishing, music and film for about a century.", ar: "مصر دولة عابرة للقارات، تمتد من الركن الشمالي الشرقي لأفريقيا إلى آسيا عبر شبه جزيرة سيناء. وهي الأكثر سكانًا في العالم العربي، والقاهرة مركز للنشر والموسيقى والسينما العربية منذ نحو قرن." },
      { id: "geography", src: "wiki", en: "Most of the country is desert. About 99% of Egyptians live on roughly 5.5% of the land, along the Nile Valley and the Delta. It borders the Mediterranean to the north, the Red Sea to the east, Sudan to the south and Libya to the west.", ar: "معظم البلاد صحراء. يعيش نحو 99% من المصريين على حوالي 5.5% من مساحة الأرض، في وادي النيل والدلتا. تحدها البحر المتوسط شمالًا، والبحر الأحمر شرقًا، والسودان جنوبًا، وليبيا غربًا." },
      { id: "people", src: "wiki", en: "The population passed 118 million in 2025. It grew quickly between 1970 and 2010 as health care improved and new farming methods raised yields; in 1798 it was about 3 million.", ar: "تجاوز عدد السكان 118 مليون نسمة في 2025. نما بسرعة بين 1970 و2010 مع تحسّن الرعاية الصحية وارتفاع إنتاجية الزراعة، بينما كان نحو 3 ملايين في 1798." },
      { id: "history", src: "wiki", en: "Egypt was unified around 3100 BCE, and the pyramids of Giza were built in the Old Kingdom that followed. Britain occupied the country in 1882, independence was declared in 1922, and the monarchy was abolished on 18 June 1953.", ar: "وُحّدت مصر نحو 3100 قبل الميلاد، وبُنيت أهرامات الجيزة في الدولة القديمة التي تلتها. احتلت بريطانيا البلاد في 1882، وأُعلن الاستقلال في 1922، وأُلغي النظام الملكي في 18 يونيو 1953." },
      { id: "politics", src: "wiki", en: "Egypt has an elected House of Representatives and a Senate. The president holds wide executive power; in July 2013 the army removed President Mohamed Morsi and suspended the constitution.", ar: "لمصر مجلس نواب منتخب ومجلس شيوخ. رئيس الجمهورية يملك سلطات تنفيذية واسعة؛ وفي يوليو 2013 أطاح الجيش بالرئيس محمد مرسي وعلّق الدستور." },
      { id: "economy", src: "wiki", en: "Egypt has Africa's second-largest economy and joined the BRICS group. Farming still matters: the country grows wheat, maize, rice and sugarcane, but imports much of its wheat, mainly from Russia and Ukraine.", ar: "مصر ثاني أكبر اقتصاد في أفريقيا وانضمت إلى مجموعة بريكس. الزراعة ما زالت مهمة: تنتج القمح والذرة والأرز وقصب السكر، لكنها تستورد جزءًا كبيرًا من قمحها، أساسًا من روسيا وأوكرانيا." },
      { id: "culture", src: "wiki", en: "Egyptian literature, music, film and television shaped Arabic culture across the region, especially from the 1950s and 1960s, when Egypt took a leadership role in the Arab world.", ar: "أدب مصر وموسيقاها وسينماها وتلفزيونها شكّلت الثقافة العربية في المنطقة، خصوصًا من خمسينيات وستينيات القرن الماضي حين لعبت مصر دورًا قياديًا في العالم العربي." },
      { id: "nature", src: "wiki", en: "Rain falls mostly in winter and is very light south of Cairo, only 2 to 5 mm a year. The Nile, the Delta wetlands and the Red Sea reefs carry most of the country's biodiversity; Egypt joined the Convention on Biological Diversity in 1994.", ar: "المطر يسقط في الشتاء أساسًا ويكون خفيفًا جدًا جنوب القاهرة، بين 2 و5 مليمترات في السنة. النيل وأراضي الدلتا الرطبة وشعاب البحر الأحمر تحمل معظم التنوع الحيوي، وقد انضمت مصر لاتفاقية التنوع البيولوجي في 1994." },
      { id: "tourism", src: "wiki", en: "Tourism is a major earner. Egypt received a record 15.7 million visitors in 2024 and earned 14.1 billion dollars, and it aims for 30 million visitors by 2028 with projects such as the Grand Egyptian Museum.", ar: "السياحة مصدر دخل كبير. استقبلت مصر رقمًا قياسيًا بلغ 15.7 مليون زائر في 2024 بإيرادات 14.1 مليار دولار، وتستهدف 30 مليون زائر بحلول 2028 عبر مشروعات مثل المتحف المصري الكبير." },
      { id: "education", src: "wiki", en: "Adult literacy was 74.5% in 2022, up from 71.1% in 2017, and reached 92.2% among people aged 15 to 24. A European-style school system was introduced in the early 19th century.", ar: "بلغ الإلمام بالقراءة والكتابة بين الكبار 74.5% في 2022 مقابل 71.1% في 2017، ووصل إلى 92.2% بين من هم في سن 15 إلى 24. أُدخل نظام تعليمي على الطراز الأوروبي في أوائل القرن التاسع عشر." },
      { id: "relations", src: "wiki", en: "Egypt is a founding member of the Non-Aligned Movement and of the United Nations, and its foreign policy leans on its position between Africa, the Mediterranean and southwest Asia. Cairo remains a centre of regional diplomacy.", ar: "مصر عضو مؤسس في حركة عدم الانحياز وفي الأمم المتحدة، وسياستها الخارجية تعتمد على موقعها بين أفريقيا والمتوسط وجنوب غرب آسيا. والقاهرة ما زالت مركزًا للدبلوماسية الإقليمية." }
    ]
  },

  NGA: {
    iso2: "NG", slug: "nigeria", flag: "\u{1F1F3}\u{1F1EC}",
    name: { en: "Nigeria", ar: "نيجيريا" },
    official: { en: "Federal Republic of Nigeria", ar: "جمهورية نيجيريا الاتحادية" },
    capital: { en: "Abuja", ar: "أبوجا" },
    continent: "Africa",
    region: { en: "Western Africa", ar: "غرب أفريقيا" },
    currency: { en: "Nigerian naira (₦)", ar: "النايرا النيجيري (₦)" },
    languages: { en: "English (official); Hausa, Yoruba, Igbo and more than 500 others are spoken", ar: "الإنجليزية (رسمية)، ويتحدث الناس الهوسا واليوروبا والإيبو وأكثر من 500 لغة أخرى" },
    timezone: { en: "UTC+1, West Africa Time", ar: "التوقيت العالمي +1" },
    calling: "+234", tld: ".ng",
    government: { en: "Federal presidential republic, 36 states", ar: "جمهورية رئاسية اتحادية من 36 ولاية" },
    established: { en: "Independence 1 October 1960", ar: "الاستقلال في 1 أكتوبر 1960" },
    n: { pop: [237527782, 2025], area: [923768, 2024], gdp: [290794361542.1, 2025], gdppc: [1224.3, 2025], life: [54.6, 2024], net: [41.2, 2024], urban: [63.8, 2025] },
    wiki: { en: "https://en.wikipedia.org/wiki/Nigeria", ar: "https://ar.wikipedia.org/wiki/%D9%86%D9%8A%D8%AC%D9%8A%D8%B1%D9%8A%D8%A7" },
    sections: [
      { id: "overview", src: "wiki", en: "Nigeria sits in West Africa between the Sahel and the Gulf of Guinea. It is the most populous country in Africa and the sixth most populous in the world, and Lagos is one of the largest metropolitan areas on the planet.", ar: "تقع نيجيريا في غرب أفريقيا بين الساحل وخليج غينيا. وهي الأكثر سكانًا في أفريقيا والسادسة عالميًا، ولاغوس واحدة من أكبر التجمعات الحضرية في العالم." },
      { id: "geography", src: "wiki", en: "The country covers 923,768 square kilometres, with a coastline of at least 853 kilometres on the Gulf of Guinea. It borders Benin, Niger, Chad and Cameroon, and the Niger and Benue rivers meet in the middle of the country.", ar: "تبلغ مساحتها 923,768 كيلومترًا مربعًا، بساحل لا يقل عن 853 كيلومترًا على خليج غينيا. تحدها بنين والنيجر وتشاد والكاميرون، ويلتقي نهر النيجر بنهر بنوي في وسط البلاد." },
      { id: "people", src: "wiki", en: "Nigeria is a young country: in 2021 about 42.5% of the population was 14 or younger and the median age was 18.4. The population was 51.7% rural and 48.3% urban, with a density of 167.5 people per square kilometre.", ar: "نيجيريا بلد شاب: في 2021 كان نحو 42.5% من السكان في سن 14 أو أقل، ومتوسط العمر 18.4 سنة. وكان 51.7% من السكان في الريف و48.3% في المدن، بكثافة 167.5 نسمة لكل كيلومتر مربع." },
      { id: "history", src: "wiki", en: "Ironworking in the Niger valley dates to the 2nd century BCE, and the Nok culture produced terracotta figures in the first millennium BCE. Hausa city-states such as Kano have recorded histories from the 10th century. Britain joined its northern and southern protectorates in 1914, and Nigeria became independent on 1 October 1960.", ar: "يعود صهر الحديد في وادي النيجر إلى القرن الثاني قبل الميلاد، وأنتجت حضارة نوك تماثيل من الطين المحروق في الألفية الأولى قبل الميلاد. لمدن الهوسا مثل كانو تاريخ مدوّن من القرن العاشر. ضمّت بريطانيا محميتها الشمالية والجنوبية في 1914، واستقلت نيجيريا في 1 أكتوبر 1960." },
      { id: "politics", src: "wiki", en: "Nigeria is a federal republic modelled on the United States, with 36 states and Abuja as a federal capital territory. The president is both head of state and head of government and serves at most two four-year terms.", ar: "نيجيريا جمهورية اتحادية على النموذج الأمريكي، من 36 ولاية وإقليم العاصمة الاتحادية أبوجا. الرئيس هو رأس الدولة ورئيس الحكومة، ويخدم فترتين كحد أقصى مدة كل منهما أربع سنوات." },
      { id: "economy", src: "wiki", en: "Nigeria has Africa's third-largest economy, the 46th largest in the world by nominal GDP and 19th by purchasing power. Agriculture, forestry and fishing made up about 23.4% of GDP in 2021, and the country is the world's largest producer of cassava.", ar: "نيجيريا ثالث أكبر اقتصاد في أفريقيا، والـ46 عالميًا بالناتج المحلي الاسمي والـ19 بالقوة الشرائية. شكّلت الزراعة والغابات والصيد نحو 23.4% من الناتج في 2021، والبلاد أكبر منتج للكسافا في العالم." },
      { id: "nature", src: "wiki", en: "Deforestation, soil degradation, waste management and climate change are the country's main environmental problems. In 2005 Nigeria had the highest deforestation rate in the world, losing 11.1 million hectares of forest, 12.2% of its tree cover, in a single year.", ar: "إزالة الغابات وتدهور التربة وإدارة المخلفات وتغير المناخ هي أهم المشكلات البيئية في البلاد. في 2005 سجّلت نيجيريا أعلى معدل إزالة غابات في العالم، بفقد 11.1 مليون هكتار من الغابات، أي 12.2% من الغطاء الشجري، في سنة واحدة." },
      { id: "tourism", src: "wiki", en: "Nigerian tourism centres on events and festivals, reflecting the country's many ethnic groups, alongside rainforests, savannah, waterfalls and other natural sites. Abuja's Millennium Park, designed by architect Manfredi Nicoletti, opened in December 2003.", ar: "تتركز السياحة في نيجيريا على الفعاليات والمهرجانات التي تعكس تنوع القوميات، إلى جانب الغابات المطيرة والسافانا والشلالات والمواقع الطبيعية. افتُتحت حديقة الألفية في أبوجا، من تصميم المعماري مانفريدي نيكوليتي، في ديسمبر 2003." },
      { id: "education", src: "wiki", en: "Education is run by the federal Ministry of Education, with local authorities carrying out policy for state schools. The system runs from kindergarten through primary, secondary and tertiary levels, and tertiary provision expanded widely after the oil boom of the 1970s.", ar: "تتولى وزارة التعليم الاتحادية إدارة التعليم، وتنفّذ السلطات المحلية السياسة في المدارس الحكومية. يمتد النظام من رياض الأطفال إلى الابتدائي والثانوي والجامعي، وتوسّع التعليم العالي كثيرًا بعد طفرة النفط في السبعينيات." },
      { id: "relations", src: "wiki", en: "Since independence Nigeria has made African unity the centrepiece of its foreign policy. It led the push against white minority rule in southern Africa and has been central to West African regional diplomacy and peacekeeping.", ar: "منذ الاستقلال جعلت نيجيريا الوحدة الأفريقية محور سياستها الخارجية. وقادت الجهود ضد حكم الأقلية البيضاء في الجنوب الأفريقي، وكانت محورية في دبلوماسية غرب أفريقيا وحفظ السلام." }
    ]
  },

  KEN: {
    iso2: "KE", slug: "kenya", flag: "\u{1F1F0}\u{1F1EA}",
    name: { en: "Kenya", ar: "كينيا" },
    official: { en: "Republic of Kenya", ar: "جمهورية كينيا" },
    capital: { en: "Nairobi", ar: "نيروبي" },
    continent: "Africa",
    region: { en: "Eastern Africa", ar: "شرق أفريقيا" },
    currency: { en: "Kenyan shilling (KSh)", ar: "الشلن الكيني (KSh)" },
    languages: { en: "Swahili and English (official); Swahili is the national language", ar: "السواحيلية والإنجليزية (رسميتان)، والسواحيلية هي اللغة الوطنية" },
    timezone: { en: "UTC+3, East Africa Time", ar: "التوقيت العالمي +3" },
    calling: "+254", tld: ".ke",
    government: { en: "Unitary presidential republic", ar: "جمهورية رئاسية مركزية" },
    established: { en: "Independence 12 December 1963", ar: "الاستقلال في 12 ديسمبر 1963" },
    n: { pop: [57532493, 2025], area: [591970, 2024], gdp: [135941278878.8, 2025], gdppc: [2362.9, 2025], life: [63.8, 2024], net: [35.0, 2024], urban: [32.2, 2025] },
    wiki: { en: "https://en.wikipedia.org/wiki/Kenya", ar: "https://ar.wikipedia.org/wiki/%D9%83%D9%8A%D9%86%D9%8A%D8%A7" },
    sections: [
      { id: "overview", src: "wiki", en: "Kenya lies in East Africa where the Horn of Africa meets the Great Lakes region. Nairobi is the capital and largest city; Mombasa, the old port on the Indian Ocean, is the second largest and the country's first capital until 1907.", ar: "تقع كينيا في شرق أفريقيا عند ملتقى القرن الأفريقي ومنطقة البحيرات العظمى. نيروبي هي العاصمة وأكبر مدينة، ومومباسا، الميناء القديم على المحيط الهندي، ثاني أكبر مدينة وكانت أول عاصمة للبلاد حتى 1907." },
      { id: "geography", src: "wiki", en: "Kenya covers 580,367 square kilometres and is crossed by the Great Rift Valley. The climate runs from tropical on the coast to temperate inland and arid in the north, with long rains from March to May and short rains from October to December.", ar: "تبلغ مساحة كينيا 580,367 كيلومترًا مربعًا ويشقها الوادي المتصدع العظيم. يتراوح المناخ بين استوائي على الساحل ومعتدل في الداخل وجاف في الشمال، مع أمطار طويلة من مارس إلى مايو وأمطار قصيرة من أكتوبر إلى ديسمبر." },
      { id: "people", src: "wiki", en: "Kenya's 2019 census counted 47.6 million people. The country is young: 73% of residents are under 30. Nairobi is home to Kibera, one of the largest informal settlements in the world.", ar: "أحصى تعداد 2019 في كينيا 47.6 مليون نسمة. البلد شاب: 73% من السكان تحت سن الثلاثين. وتضم نيروبي كيبيرا، واحدة من أكبر المستوطنات غير الرسمية في العالم." },
      { id: "history", src: "wiki", en: "East Africa is one of the earliest regions where modern humans are believed to have lived. In 1984 Richard Leakey's team found the Turkana Boy at Lake Turkana, a 1.6-million-year-old Homo erectus fossil. Kenya became independent on 12 December 1963.", ar: "شرق أفريقيا من أقدم المناطق التي يُعتقد أن الإنسان الحديث عاش فيها. وفي 1984 وجد فريق ريتشارد ليكي في بحيرة توركانا «صبي توركانا»، وهو أحفور لإنسان منتصب عمره 1.6 مليون سنة. واستقلت كينيا في 12 ديسمبر 1963." },
      { id: "politics", src: "wiki", en: "Kenya is a presidential representative democracy with a multi-party system and an independent judiciary. The 2010 constitution created a bicameral parliament with a National Assembly and a Senate and devolved power to 47 counties.", ar: "كينيا ديمقراطية رئاسية تمثيلية بنظام متعدد الأحزاب وقضاء مستقل. أنشأ دستور 2010 برلمانًا من مجلسين، هما الجمعية الوطنية ومجلس الشيوخ، ووزّع السلطة على 47 مقاطعة." },
      { id: "economy", src: "wiki", en: "Kenya has the largest economy in East Africa. Growth has come largely from transport infrastructure and heavy investment in information and communication technology; agriculture is the second-largest contributor to GDP after services.", ar: "كينيا أكبر اقتصاد في شرق أفريقيا. جاء النمو أساسًا من البنية التحتية للنقل والاستثمار الكثيف في تقنية المعلومات والاتصالات، والزراعة ثاني أكبر مساهم في الناتج بعد الخدمات." },
      { id: "culture", src: "wiki", en: "Kenyan culture is a mix of more than 42 communities and has no single dominant tradition. Swahili culture shapes the coast, Bantu communities the centre and west, and Nilotic peoples the northwest; Maasai culture is the best known abroad.", ar: "ثقافة كينيا مزيج من أكثر من 42 مجتمعًا ولا تقوم على تقليد واحد مسيطر. ثقافة السواحيلية تشكّل الساحل، ومجتمعات البانتو الوسط والغرب، والشعوب النيلية الشمال الغربي، وثقافة الماساي هي الأشهر خارجيًا." },
      { id: "nature", src: "wiki", en: "The Kenyan Highlands are among the most productive agricultural regions in Africa, and the country's parks and reserves protect wildlife from the Maasai Mara to Samburu. Tourism, much of it photo safaris through about 60 parks and reserves, is the third-largest source of foreign exchange.", ar: "مرتفعات كينيا من أكثر مناطق أفريقيا إنتاجية زراعيًا، ومحميات البلاد تحمي الحياة البرية من ماساي مارا إلى سامبورو. والسياحة، وأغلبها رحلات تصوير في نحو 60 محمية ومنتزهًا، ثالث أكبر مصدر للنقد الأجنبي." },
      { id: "education", src: "wiki", en: "Basic education starts at six and runs 12 years: eight in primary and four in secondary school, after which students sit national examinations for university entry.", ar: "يبدأ التعليم الأساسي في سن السادسة ويمتد 12 سنة: ثماني في الابتدائي وأربع في الثانوي، ثم يؤدي الطلاب امتحانات وطنية للالتحاق بالجامعة." },
      { id: "relations", src: "wiki", en: "Kenya is a member of the African Union and a major contributor to peacekeeping missions in the region. Relations with Somalia have often been tense, and Kenya keeps close ties with the United Kingdom and the United States.", ar: "كينيا عضو في الاتحاد الأفريقي ومساهم رئيسي في بعثات حفظ السلام بالمنطقة. العلاقات مع الصومال كثيرًا ما كانت متوترة، وللكينيا علاقات وثيقة مع بريطانيا والولايات المتحدة." }
    ]
  },

  JPN: {
    iso2: "JP", slug: "japan", flag: "\u{1F1EF}\u{1F1F5}",
    name: { en: "Japan", ar: "اليابان" },
    official: { en: "Japan", ar: "اليابان" },
    capital: { en: "Tokyo", ar: "طوكيو" },
    continent: "Asia",
    region: { en: "Eastern Asia", ar: "شرق آسيا" },
    currency: { en: "Japanese yen (¥)", ar: "الين الياباني (¥)" },
    languages: { en: "Japanese (national language)", ar: "اليابانية (اللغة الوطنية)" },
    timezone: { en: "UTC+9, Japan Standard Time", ar: "التوقيت العالمي +9" },
    calling: "+81", tld: ".jp",
    government: { en: "Unitary parliamentary constitutional monarchy", ar: "ملكية دستورية برلمانية مركزية" },
    established: { en: "Constitution of Japan adopted in 1947", ar: "دستور اليابان أُقرّ في 1947" },
    n: { pop: [123366734, 2025], area: [377974.7, 2024], gdp: [4435162999976.9, 2025], gdppc: [35951.0, 2025], life: [84.0, 2024], net: [85.5, 2024], urban: [92.3, 2025] },
    wiki: { en: "https://en.wikipedia.org/wiki/Japan", ar: "https://ar.wikipedia.org/wiki/%D8%A7%D9%84%D9%8A%D8%A7%D8%A8%D8%A7%D9%86" },
    sections: [
      { id: "overview", src: "wiki", en: "Japan is an island country in East Asia, lying in the Pacific off the coast of the Asian mainland. It has 14,125 islands, four of them large, and about 75% of its land is mountainous and forested.", ar: "اليابان دولة جزرية في شرق آسيا، تقع في المحيط الهادئ قبالة الساحل الآسيوي. تضم 14,125 جزيرة، أربع منها كبيرة، ونحو 75% من أرضها جبلية ومغطاة بالغابات." },
      { id: "geography", src: "wiki", en: "The archipelago stretches over 3,000 kilometres from the Sea of Okhotsk to the East China Sea. The five main islands, north to south, are Hokkaido, Honshu, Shikoku, Kyushu and Okinawa. Hokkaido has cold, snowy winters while the Ryukyus are subtropical.", ar: "يمتد الأرخبيل أكثر من 3,000 كيلومتر من بحر أوخوتسك إلى بحر الصين الشرقي. الجزر الخمس الكبرى من الشمال إلى الجنوب هي هوكايدو وهونشو وشيكوكو وكيوشو وأوكيناوا. شتاء هوكايدو بارد ومثلج بينما جزر ريوكيو شبه استوائية." },
      { id: "people", src: "wiki", en: "Japan has nearly 123 million people, of whom about 3.7 million are foreign residents. It is the world's fastest-ageing country: a third of the population is elderly, the highest share of any country.", ar: "يبلغ سكان اليابان نحو 123 مليونًا، منهم نحو 3.7 مليون مقيم أجنبي. وهي أسرع دول العالم شيخوخة: ثلث السكان من كبار السن، وهي أعلى نسبة في أي بلد." },
      { id: "history", src: "wiki", en: "People reached Japan about 38,000 years ago, and Jōmon pottery from about 14,500 BCE is among the oldest in the world. After the Edo period (1603 to 1868) came rapid modernisation, empire and defeat in the Second World War; the 1947 constitution is the world's oldest unamended constitution.", ar: "وصل الإنسان إلى اليابان قبل نحو 38,000 سنة، وفخار جومون من نحو 14,500 قبل الميلاد من أقدم الفخار في العالم. بعد فترة إيدو (1603 إلى 1868) جاء تحديث سريع ثم إمبراطورية ثم هزيمة في الحرب العالمية الثانية، ودستور 1947 هو أقدم دستور غير معدّل في العالم." },
      { id: "politics", src: "wiki", en: "Japan is a unitary state and a constitutional monarchy: the emperor's role is ceremonial, while the prime minister and cabinet hold executive power. The National Diet is the legislature, and Naruhito has been emperor since 2019.", ar: "اليابان دولة مركزية وملكية دستورية: دور الإمبراطور بروتوكولي، بينما يملك رئيس الوزراء والحكومة السلطة التنفيذية. البرلمان هو السلطة التشريعية، وناروهيتو إمبراطور منذ 2019." },
      { id: "economy", src: "wiki", en: "Japan has the world's fourth-largest economy by nominal GDP and the fifth by purchasing power. Its labour force is the tenth largest in the world, with unemployment near 2.5% in 2025, but its poverty rate is the second highest in the G7.", ar: "اليابان رابع أكبر اقتصاد عالميًا بالناتج الاسمي والخامس بالقوة الشرائية. قوتها العاملة العاشرة عالميًا، والبطالة نحو 2.5% في 2025، لكن معدل الفقر فيها ثاني أعلى في مجموعة السبع." },
      { id: "culture", src: "wiki", en: "Contemporary Japanese culture blends Asian, European and North American influences. Traditional arts include ceramics, lacquerware and swords, the theatre forms bunraku, kabuki and noh, the tea ceremony, ikebana, calligraphy, origami and martial arts.", ar: "الثقافة اليابانية المعاصرة تمزج تأثيرات آسيوية وأوروبية وأمريكية. من الفنون التقليدية الخزف والورنيش والسيوف، ومسرح بونراكو وكابوكي ونوه، وطقس الشاي والإيكيبانا والخط والأوريغامي والفنون القتالية." },
      { id: "nature", src: "wiki", en: "Japan has nine forest ecoregions, from subtropical forests in the Ryukyus to coniferous forest in the north, and more than 90,000 wildlife species. Pollution was severe during the post-war boom, and the government passed environmental protection laws in 1970.", ar: "تضم اليابان تسع مناطق بيئية حرجية، من غابات شبه استوائية في ريوكيو إلى صنوبرية في الشمال، وأكثر من 90,000 نوع من الحياة البرية. كان التلوث شديدًا في طفرة ما بعد الحرب، وأصدرت الحكومة قوانين حماية البيئة في 1970." },
      { id: "education", src: "wiki", en: "Compulsory education covers nine years of elementary and junior high school, and almost all children go on to a three-year senior high school. The University of Tokyo is the country's top-ranked university.", ar: "التعليم الإلزامي تسع سنوات بين الابتدائي والمتوسط، ويكمل تقريبًا كل الأطفال ثلاث سنوات في الثانوي. وجامعة طوكيو هي الأعلى تصنيفًا في البلاد." },
      { id: "technology", src: "wiki", en: "Japan spends 22 trillion yen a year on research and development, with 907,400 researchers as of 2023, and has the second-highest number of science and technology researchers per capita. It has produced 22 Nobel laureates in physics, chemistry and medicine.", ar: "تنفق اليابان 22 تريليون ين سنويًا على البحث والتطوير، لديها 907,400 باحث في 2023، ولديها ثاني أعلى عدد من باحثي العلوم والتقنية نسبةً للسكان. أنتجت 22 حاصلًا على نوبل في الفيزياء والكيمياء والطب." },
      { id: "relations", src: "wiki", en: "Japan joined the United Nations in 1956 and is a member of the G7, APEC and ASEAN Plus Three. It is one of the G4 countries pressing for Security Council reform and has the fourth-largest diplomatic network in the world.", ar: "انضمت اليابان للأمم المتحدة في 1956 وهي عضو في مجموعة السبع وأبيك وآسيان بلس ثري. وهي من دول مجموعة الأربع التي تطالب بإصلاح مجلس الأمن، ولديها رابع أكبر شبكة دبلوماسية في العالم." }
    ]
  }
});
