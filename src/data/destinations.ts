import type { Destination, L } from "./types";

const l = (en: string, ar: string): L => ({ en, ar });
const img = (n: string) => `/images/${n}.jpg`;

/**
 * Destination facts below are drawn from published tourism and news sources
 * (distances are approximate road distances from Abu Dhabi city; map pins are
 * approximate town-centre positions). Festival dates change each year, so the
 * app only states the usual season.
 */
export const destinations: Destination[] = [
  {
    slug: "liwa",
    name: l("Liwa Oasis", "واحة ليوا"),
    area: l("Liwa · Empty Quarter edge", "ليوا · حافة الربع الخالي"),
    lat: 23.13,
    lng: 53.77,
    image: img("dunes-gold"),
    gallery: [img("dates-palm"), img("night"), img("coffee-tray")],
    description: l(
      "A crescent of date-palm villages cradled by towering dunes. Liwa is the cultural heartland of Al Dhafra — a place of farms, forts, hospitality and some of the quietest night skies in the UAE.",
      "هلال من قرى النخيل تحتضنه كثبان شاهقة. ليوا قلب الثقافة في الظفرة، حيث المزارع والحصون والضيافة وأصفى سماء ليلية في الإمارات.",
    ),
    location: l(
      "Southern Al Dhafra, ~220 km by road from Abu Dhabi city",
      "جنوب الظفرة، على بعد نحو 220 كم بالطريق من مدينة أبوظبي",
    ),
    facts: [
      l(
        "Liwa is a crescent of date-palm villages roughly 100 km long on the northern edge of the Rub' al Khali (Empty Quarter).",
        "ليوا هلال من قرى النخيل يمتد نحو 100 كم على الحافة الشمالية للربع الخالي.",
      ),
      l(
        "It is the ancestral home of the Bani Yas tribe and the Al Nahyan family, who moved their seat to Abu Dhabi island in 1793.",
        "هي الموطن الأصلي لقبيلة بني ياس وأسرة آل نهيان التي نقلت مقرها إلى جزيرة أبوظبي عام 1793.",
      ),
      l(
        "The Liwa Date Festival is held each summer (usually July) and the Liwa International Festival each winter.",
        "يقام مهرجان ليوا للرطب كل صيف (عادة في يوليو) ومهرجان ليوا الدولي كل شتاء.",
      ),
    ],
    duration: l("1–2 days", "يوم إلى يومين"),
    hours: 8,
    km: 220,
    tags: ["desert", "heritage", "food", "adventure"],
    festivalZone: true,
    featured: true,
    categories: {
      mustVisit: [
        {
          id: "liwa-oasis",
          title: l("The Liwa crescent & Empty Quarter dunes", "هلال ليوا وكثبان الربع الخالي"),
          text: l(
            "Drive between palm groves and golden dunes at the edge of the largest continuous sand desert on earth.",
            "قد سيارتك بين بساتين النخيل والكثبان الذهبية على أطراف أكبر صحراء رملية متصلة في العالم.",
          ),
        },
        {
          id: "liwa-forts",
          title: l("Historic forts of the oasis", "حصون الواحة التاريخية"),
          text: l(
            "Mud-brick forts such as Liwa Fort recall the oasis's role as the ancestral home of the Bani Yas.",
            "تذكّر الحصون الطينية مثل حصن ليوا بدور الواحة كموطن أصلي لبني ياس.",
          ),
        },
      ],
      mustTry: [
        {
          id: "liwa-dates",
          title: l("Liwa dates", "تمور ليوا"),
          text: l(
            "Date farming is the core of the local economy. Taste varieties straight from the farm where they grew.",
            "زراعة النخيل ركيزة الاقتصاد المحلي. تذوّق أصنافاً طازجة من المزرعة التي نمت فيها.",
          ),
        },
        {
          id: "liwa-gahwa",
          title: l("Gahwa & dates", "القهوة العربية والتمر"),
          text: l(
            "Cardamom-scented Arabic coffee poured from a dallah with dates is the classic Emirati welcome.",
            "القهوة العربية بالهيل تُقدَّم من الدلة مع التمر، وهي رمز الضيافة الإماراتية.",
          ),
        },
      ],
      mustExperience: [
        {
          id: "liwa-camp",
          title: l("Overnight desert camp", "ليلة في مخيم صحراوي"),
          text: l(
            "Sunset on the dunes, a camp dinner and stargazing far from city light.",
            "غروب على الكثبان وعشاء في المخيم ومراقبة النجوم بعيداً عن أضواء المدن.",
          ),
          hours: 14,
          tags: ["desert", "adventure"],
        },
        {
          id: "liwa-farm-visit",
          title: l("Date farm visit & tasting", "زيارة مزرعة تمور وتذوّق"),
          text: l(
            "Meet a farming family, learn how dates are harvested and graded, and taste the season's best.",
            "تعرّف على عائلة مزارعة وتعلّم كيف يُحصد التمر ويُصنَّف وتذوّق أفضل ما في الموسم.",
          ),
          hours: 2,
          tags: ["heritage", "food"],
        },
      ],
      hiddenGems: [
        {
          id: "liwa-villages",
          title: l("Quiet oasis villages", "قرى الواحة الهادئة"),
          text: l(
            "Slow down along the crescent and discover small palm gardens, falaj-style channels and village majlis hospitality.",
            "تمهّل على امتداد الهلال لتكتشف بساتين صغيرة وقنوات ري ومجالس ضيافة قروية.",
          ),
        },
        {
          id: "liwa-stars",
          title: l("Dark-sky stargazing", "مراقبة النجوم في السماء المظلمة"),
          text: l(
            "Away from the festival lights the night sky here is exceptional between October and March.",
            "بعيداً عن أضواء المهرجان تكون السماء استثنائية بين أكتوبر ومارس.",
          ),
        },
      ],
    },
  },
  {
    slug: "tal-moreeb",
    name: l("Tal Moreeb (Moreeb Dune)", "تل مرعب"),
    area: l("Liwa · Giant dune", "ليوا · الكثيب العملاق"),
    lat: 22.9805,
    lng: 53.7866,
    image: img("dunes-oman"),
    gallery: [img("dunes-gold"), img("dunes-sand"), img("night")],
    description: l(
      "One of the most dramatic dunes on earth, rising about 300 metres with a slip face of roughly 50 degrees — the setting of the Liwa International Festival.",
      "من أكثر الكثبان إثارة في العالم، يرتفع نحو 300 متر بميل يقارب 50 درجة، وهو مسرح مهرجان ليوا الدولي.",
    ),
    location: l(
      "~13 km south of Mezairaa, Liwa",
      "على بعد نحو 13 كم جنوب المزيرعة في ليوا",
    ),
    facts: [
      l(
        "Reported height of about 300 m and a slip face of around 50° make it the tallest dune in the UAE.",
        "ارتفاعه المعلن نحو 300 م وميله نحو 50° ما يجعله أعلى كثيب في الإمارات.",
      ),
      l(
        "The road to the dune is paved for most of its length; the dune itself is too steep to drive up in a standard vehicle.",
        "الطريق إلى الكثيب مُعبّد في معظمه، لكن الكثيب نفسه شديد الانحدار لصعوده بمركبة عادية.",
      ),
    ],
    duration: l("2–3 hours", "2–3 ساعات"),
    hours: 3,
    km: 235,
    tags: ["desert", "adventure"],
    festivalZone: true,
    featured: true,
    categories: {
      mustVisit: [
        {
          id: "moreeb-viewpoint",
          title: l("The foot of Moreeb Dune", "سفح تل مرعب"),
          text: l(
            "Photograph the iconic road running into an enormous wall of sand.",
            "التقط صورة للطريق الشهير وهو يمضي نحو جدار هائل من الرمال.",
          ),
        },
        {
          id: "moreeb-dunes-park",
          title: l("Surrounding dune fields", "حقول الكثبان المحيطة"),
          text: l(
            "Walk the ridges at sunrise when the sand is cool and the light is soft.",
            "تجوّل على القمم عند الشروق حين تكون الرمال باردة والضوء ناعماً.",
          ),
        },
      ],
      mustTry: [
        {
          id: "moreeb-tea",
          title: l("Karak & dates at sunset", "كرك وتمر عند الغروب"),
          text: l(
            "A simple pause with tea and dates is the best way to watch the dune change colour.",
            "استراحة بسيطة مع الشاي والتمر هي أفضل طريقة لمشاهدة تبدّل ألوان الكثيب.",
          ),
        },
      ],
      mustExperience: [
        {
          id: "moreeb-guided",
          title: l("Guided dune drive", "جولة مرشدة بين الكثبان"),
          text: l(
            "Join an experienced local guide with the right vehicle and safety kit — never attempt deep dunes alone.",
            "انضم إلى مرشد محلي خبير بمركبة مناسبة ومعدات سلامة، ولا تغامر وحدك في الكثبان العميقة.",
          ),
          hours: 3,
          tags: ["desert", "adventure"],
        },
      ],
      hiddenGems: [
        {
          id: "moreeb-offseason",
          title: l("Moreeb outside festival season", "مرعب خارج موسم المهرجان"),
          text: l(
            "In non-festival weeks the dune is peaceful — a very different, quieter experience.",
            "في الأسابيع التي لا تقام فيها الفعاليات يسود الهدوء، وهي تجربة مختلفة تماماً.",
          ),
        },
      ],
    },
  },
  {
    slug: "madinat-zayed",
    name: l("Madinat Zayed", "مدينة زايد"),
    area: l("Regional capital · Gateway to Liwa", "عاصمة المنطقة · بوابة ليوا"),
    lat: 23.66,
    lng: 53.7,
    image: img("camel-herd"),
    gallery: [img("camel-rest"), img("fort"), img("dallah")],
    description: l(
      "The administrative heart of Al Dhafra and the home of camel culture. Come for the heritage, the fort-museum and the famous winter festival.",
      "القلب الإداري للظفرة وموطن ثقافة الإبل. تعال للتراث ومتحف الحصن والمهرجان الشتوي الشهير.",
    ),
    location: l(
      "Central Al Dhafra, ~180 km by road from Abu Dhabi city",
      "وسط الظفرة، نحو 180 كم بالطريق من مدينة أبوظبي",
    ),
    facts: [
      l(
        "Madinat Zayed is the administrative capital of Al Dhafra and the gateway to Liwa.",
        "مدينة زايد هي العاصمة الإدارية للظفرة وبوابة ليوا.",
      ),
      l(
        "The Al Dhafra Festival — known for its camel beauty contest, falconry and Saluki events — runs through the cooler months.",
        "يمتد مهرجان الظفرة — المعروف بمزاينة الإبل والصقارة والسلوقي — خلال الأشهر الباردة.",
      ),
      l(
        "Al Dhafra Fort, a few kilometres outside town, doubles as a museum about regional life and culture.",
        "حصن الظفرة، على بعد كيلومترات من المدينة، يعمل أيضاً كمتحف عن الحياة والثقافة في المنطقة.",
      ),
    ],
    duration: l("Half day", "نصف يوم"),
    hours: 4,
    km: 180,
    tags: ["heritage", "food", "desert"],
    featured: true,
    categories: {
      mustVisit: [
        {
          id: "mz-fort",
          title: l("Al Dhafra Fort & museum", "حصن الظفرة والمتحف"),
          text: l(
            "A fort-museum that tells the story of life and culture across the region.",
            "حصن ومتحف يروي قصة الحياة والثقافة في أنحاء المنطقة.",
          ),
        },
        {
          id: "mz-festival",
          title: l("Al Dhafra Festival grounds", "ساحة مهرجان الظفرة"),
          text: l(
            "Camel beauty contests, falconry and Saluki competitions in the cooler months. Check the current calendar before you go.",
            "مزاينة الإبل والصقارة وسباقات السلوقي في الأشهر الباردة. تحقق من التقويم الحالي قبل الزيارة.",
          ),
        },
      ],
      mustTry: [
        {
          id: "mz-camel-milk",
          title: l("Camel milk & dairy", "حليب الإبل ومنتجاته"),
          text: l(
            "Fresh camel milk is a staple of Bedouin heritage — try it from a local farm.",
            "حليب الإبل الطازج جزء من التراث البدوي — جرّبه من مزرعة محلية.",
          ),
        },
        {
          id: "mz-khameer",
          title: l("Fresh khameer bread", "خبز الخمير الطازج"),
          text: l(
            "Soft, lightly sweet Emirati bread, best eaten warm with cheese, honey or date syrup.",
            "خبز إماراتي طري خفيف الحلاوة، ألذّ ما يكون ساخناً مع الجبن أو العسل أو دبس التمر.",
          ),
        },
      ],
      mustExperience: [
        {
          id: "mz-camel-farm",
          title: l("Meet the camels", "تعرّف على الإبل"),
          text: l(
            "Visit a working camel farm and hear how families care for and judge their herds.",
            "زُر مزرعة إبل عاملة واستمع كيف تعتني العائلات بقطعانها وتحكّمها.",
          ),
          hours: 2,
          tags: ["heritage", "nature"],
        },
      ],
      hiddenGems: [
        {
          id: "mz-majlis",
          title: l("Village majlis hospitality", "ضيافة المجالس"),
          text: l(
            "Small family-run places around town serve coffee, dates and stories to curious visitors.",
            "أماكن صغيرة تديرها عائلات تقدّم القهوة والتمر والحكايات للزوار الفضوليين.",
          ),
        },
      ],
    },
  },
  {
    slug: "al-mirfa",
    name: l("Al Mirfa", "المرفأ"),
    area: l("Gulf coast · Beach & watersports", "ساحل الخليج · الشاطئ والرياضات المائية"),
    lat: 24.09,
    lng: 53.45,
    image: img("dhow-sky"),
    gallery: [img("dhow-nets"), img("fish"), img("dhow-dusk")],
    description: l(
      "A calm, traditional fishing town with a gentle corniche, shallow turquoise water and an annual watersports festival.",
      "بلدة صيد هادئة وتقليدية بكورنيش لطيف ومياه فيروزية ضحلة ومهرجان سنوي للرياضات المائية.",
    ),
    location: l(
      "Gulf coast, ~140 km west of Abu Dhabi city on the E11",
      "ساحل الخليج، نحو 140 كم غرب أبوظبي على الطريق E11",
    ),
    facts: [
      l(
        "Mirfa Beach is a free public beach with calm shallow water, a promenade, picnic areas and overnight beach camping.",
        "شاطئ المرفأ شاطئ عام مجاني بمياه هادئة ضحلة وممشى ومناطق نزهة ومخيمات ليلية.",
      ),
      l(
        "The Al Dhafra Watersports Festival (formerly the Al Mirfa Festival) brings dhow sailing and rowing races each spring.",
        "يجمع مهرجان الظفرة للرياضات المائية (المعروف سابقاً بمهرجان المرفأ) سباقات الشراع والتجديف كل ربيع.",
      ),
      l(
        "The historic Dalma Dhow Race sails from Delma Island to Al Mirfa.",
        "يبحر سباق دلما التاريخي للمحامل من جزيرة دلما إلى المرفأ.",
      ),
    ],
    duration: l("Half day", "نصف يوم"),
    hours: 4,
    km: 140,
    tags: ["coast", "food", "heritage"],
    featured: true,
    categories: {
      mustVisit: [
        {
          id: "mirfa-beach",
          title: l("Mirfa Beach & corniche", "شاطئ وكورنيش المرفأ"),
          text: l(
            "Shallow, gentle water and a laid-back seaside promenade — best from October to April.",
            "مياه ضحلة هادئة وممشى بحري مريح — الأفضل من أكتوبر إلى أبريل.",
          ),
        },
        {
          id: "mirfa-harbour",
          title: l("The fishing harbour", "ميناء الصيد"),
          text: l(
            "Watch boats come in and nets being mended at one of the coast's working harbours.",
            "شاهد القوارب تعود وهم يصلحون الشباك في أحد موانئ الساحل العاملة.",
          ),
        },
      ],
      mustTry: [
        {
          id: "mirfa-fish",
          title: l("Fresh Gulf fish", "أسماك الخليج الطازجة"),
          text: l(
            "Grilled or in a spiced rice dish — fish is the town's traditional livelihood and flavour.",
            "مشوية أو مع أرز متبّل — السمك مصدر رزق البلدة التقليدي ونكهتها.",
          ),
        },
      ],
      mustExperience: [
        {
          id: "mirfa-dhow",
          title: l("Traditional boat outing", "رحلة بحرية تقليدية"),
          text: l(
            "Go out on the water with a local boat owner and learn how the sea shaped the coast.",
            "اخرج إلى البحر مع صاحب قارب محلي وتعرّف كيف شكّل البحر هذا الساحل.",
          ),
          hours: 2,
          tags: ["coast", "heritage"],
        },
        {
          id: "mirfa-camp",
          title: l("Beach camping night", "ليلة تخييم على الشاطئ"),
          text: l(
            "Camp on the shore under the stars — a favourite with local families.",
            "خيّم على الشاطئ تحت النجوم — خيار مفضل لدى العائلات المحلية.",
          ),
          hours: 12,
          tags: ["coast", "adventure"],
        },
      ],
      hiddenGems: [
        {
          id: "mirfa-sunset",
          title: l("Sunset on the water's edge", "الغروب على حافة الماء"),
          text: l(
            "In the quiet season the beach is nearly empty and the sunsets are spectacular.",
            "في الموسم الهادئ يكاد الشاطئ يخلو وتكون الغروب رائعة.",
          ),
        },
      ],
    },
  },
  {
    slug: "ghayathi",
    name: l("Ghayathi", "غياثي"),
    area: l("Farmland · Inland town", "مزارع · بلدة داخلية"),
    lat: 23.84,
    lng: 52.8,
    image: img("dates-harvest"),
    gallery: [img("dates-crate"), img("dunes-sand"), img("coffee-pour")],
    description: l(
      "An inland farming town that began as a Bedouin settlement. A great stop for farm produce, dates and a slower look at everyday life in Al Dhafra.",
      "بلدة زراعية داخلية بدأت كمستوطنة بدوية. محطة رائعة للمنتجات الزراعية والتمور ونظرة أهدأ على الحياة اليومية في الظفرة.",
    ),
    location: l(
      "Inland Al Dhafra, ~250 km by road from Abu Dhabi city (~20 km from the coast)",
      "داخل الظفرة، نحو 250 كم من مدينة أبوظبي (على بعد نحو 20 كم من الساحل)",
    ),
    facts: [
      l(
        "Ghayathi was originally a Bedouin settlement and remains agriculture-based, serving the surrounding farms.",
        "كانت غياثي في الأصل مستوطنة بدوية وما زالت زراعية، تخدم المزارع المحيطة.",
      ),
      l(
        "It lies about 20 km from the coast and 250 km from Abu Dhabi city.",
        "تبعد نحو 20 كم عن الساحل و250 كم عن مدينة أبوظبي.",
      ),
    ],
    duration: l("2–3 hours", "2–3 ساعات"),
    hours: 3,
    km: 250,
    tags: ["food", "heritage", "desert"],
    categories: {
      mustVisit: [
        {
          id: "gh-farms",
          title: l("Farmland around the town", "المزارع المحيطة بالبلدة"),
          text: l(
            "Green plots and date plantations rising out of the desert — a very different Al Dhafra landscape.",
            "حقول خضراء ومزارع نخيل تنبت من قلب الصحراء — مشهد مختلف للظفرة.",
          ),
        },
      ],
      mustTry: [
        {
          id: "gh-produce",
          title: l("Farm-fresh produce", "منتجات المزارع الطازجة"),
          text: l(
            "Dates and seasonal produce sold directly by local growers.",
            "تمور ومنتجات موسمية يبيعها المزارعون المحليون مباشرة.",
          ),
        },
      ],
      mustExperience: [
        {
          id: "gh-farm-walk",
          title: l("Farm walk with the grower", "جولة في المزرعة مع المزارع"),
          text: l(
            "Walk the rows, see how water and shade are managed in the desert and taste what's in season.",
            "تجوّل بين الصفوف وشاهد كيف تُدار المياه والظل في الصحراء وتذوّق ما هو في موسمه.",
          ),
          hours: 1.5,
          tags: ["food", "heritage"],
        },
      ],
      hiddenGems: [
        {
          id: "gh-roadside",
          title: l("Roadside farm shops", "محال المزارع على الطريق"),
          text: l(
            "Small shops along the road sell what the farms grew that week — ideal for a snack stop.",
            "محال صغيرة على الطريق تبيع ما أنتجته المزارع هذا الأسبوع — مثالية لاستراحة سريعة.",
          ),
        },
      ],
    },
  },
  {
    slug: "al-sila",
    name: l("Al Sila", "السلع"),
    area: l("Far west · Edge of the UAE", "أقصى الغرب · حدود الإمارات"),
    lat: 24.03,
    lng: 51.75,
    image: img("camel-dunes"),
    gallery: [img("dunes-oman"), img("dhow-nets"), img("dallah")],
    description: l(
      "The westernmost town in the UAE — quiet, spacious and rarely visited, with a camel racetrack, a long coastline and thousands of years of settlement.",
      "أبعد بلدة غرباً في الإمارات — هادئة واسعة وقلّما تُزار، فيها مضمار لسباق الهجن وساحل طويل وآلاف السنين من الاستيطان.",
    ),
    location: l(
      "Westernmost UAE, ~350 km by road from Abu Dhabi city",
      "أقصى غرب الإمارات، نحو 350 كم بالطريق من مدينة أبوظبي",
    ),
    facts: [
      l(
        "Al Sila is the westernmost town of the UAE, on the E11 towards the Ghuwaifat border crossing.",
        "السلع أبعد بلدة غرباً في الإمارات على الطريق E11 باتجاه منفذ غويفات.",
      ),
      l(
        "Settlement in the area goes back some 7,000 years, and the town has a camel racetrack.",
        "يعود الاستيطان في المنطقة إلى نحو 7,000 سنة، وفي البلدة مضمار لسباق الهجن.",
      ),
    ],
    duration: l("Half day", "نصف يوم"),
    hours: 4,
    km: 350,
    tags: ["heritage", "nature", "coast"],
    categories: {
      mustVisit: [
        {
          id: "sila-racetrack",
          title: l("Camel racetrack", "مضمار سباق الهجن"),
          text: l(
            "See the pride of Emirati camel-racing culture. Race days follow the seasonal calendar.",
            "شاهد فخر ثقافة سباق الهجن الإماراتية. تتبع أيام السباق التقويم الموسمي.",
          ),
        },
      ],
      mustTry: [
        {
          id: "sila-coffee",
          title: l("Roadside gahwa stop", "وقفة قهوة على الطريق"),
          text: l(
            "Family shops on the long coastal highway serve strong coffee and fresh bread to travellers.",
            "محال عائلية على الطريق الساحلي الطويل تقدّم القهوة القوية والخبز الطازج للمسافرين.",
          ),
        },
      ],
      mustExperience: [
        {
          id: "sila-coast-drive",
          title: l("Western coast drive", "رحلة الساحل الغربي"),
          text: l(
            "Follow the E11 to the end of the country with stops for sabkha views and open Gulf shoreline.",
            "اتبع الطريق E11 إلى آخر الدولة مع محطات لمشاهدة السبخات وشاطئ الخليج المفتوح.",
          ),
          hours: 4,
          tags: ["nature", "coast"],
        },
      ],
      hiddenGems: [
        {
          id: "sila-quiet",
          title: l("Space & silence", "المساحة والسكون"),
          text: l(
            "One of the least-visited corners of the country — perfect for photographers and slow travellers.",
            "إحدى أقل زوايا الدولة زيارة — مثالية للمصورين والمسافرين الهادئين.",
          ),
        },
      ],
    },
  },
  {
    slug: "jebel-dhanna",
    name: l("Jebel Dhanna", "جبل الظنة"),
    area: l("Coast · Ferry gateway", "الساحل · بوابة العبّارات"),
    lat: 24.19,
    lng: 52.6,
    image: img("dhow-dusk"),
    gallery: [img("dhow-sky"), img("fish"), img("dunes-oman")],
    description: l(
      "A relaxed beach strip and the departure point for ferries to Sir Bani Yas and Delma — the best place to start an island adventure.",
      "شريط شاطئي هادئ ونقطة انطلاق العبّارات إلى بني ياس ودلما — أفضل مكان لبدء مغامرة الجزر.",
    ),
    location: l(
      "Coast near Al Dhannah (Ruwais), ~250 km from Abu Dhabi city",
      "الساحل قرب الظنة (الرويس)، نحو 250 كم من مدينة أبوظبي",
    ),
    facts: [
      l(
        "Ferries to Delma depart from Marsa Jebel Al Dhanna; Sir Bani Yas lies about 9 km offshore.",
        "تغادر العبّارات إلى دلما من مرسى جبل الظنة، وتبعد بني ياس نحو 9 كم عن الساحل.",
      ),
      l(
        "Beaches nearby offer calm swimming and resort coastline.",
        "توفر الشواطئ القريبة سباحة هادئة وساحلاً مجهزاً.",
      ),
    ],
    duration: l("Half day", "نصف يوم"),
    hours: 3,
    km: 250,
    tags: ["coast", "nature", "food"],
    categories: {
      mustVisit: [
        {
          id: "jd-beach",
          title: l("Jebel Dhanna beaches", "شواطئ جبل الظنة"),
          text: l(
            "Calm water, wide sand and a view of Sir Bani Yas on a clear day.",
            "مياه هادئة ورمال واسعة وإطلالة على بني ياس في الأيام الصافية.",
          ),
        },
      ],
      mustTry: [
        {
          id: "jd-seafood",
          title: l("Gulf seafood", "مأكولات الخليج البحرية"),
          text: l(
            "Fresh catch cooked simply — a natural meal before or after your ferry.",
            "صيد طازج يُطهى ببساطة — وجبة مثالية قبل العبّارة أو بعدها.",
          ),
        },
      ],
      mustExperience: [
        {
          id: "jd-ferry",
          title: l("Island-hopping day", "يوم بين الجزر"),
          text: l(
            "Plan a day around the ferry to Delma or a tour to Sir Bani Yas (island access is by booking).",
            "خطط ليومك حول العبّارة إلى دلما أو جولة إلى بني ياس (الوصول إلى الجزيرة بالحجز).",
          ),
          hours: 6,
          tags: ["coast", "adventure"],
        },
      ],
      hiddenGems: [
        {
          id: "jd-sunrise",
          title: l("Sunrise over the jetty", "الشروق فوق الرصيف"),
          text: l(
            "Early mornings here are calm, golden and almost empty.",
            "الصباحات الباكرة هنا هادئة وذهبية وشبه خالية.",
          ),
        },
      ],
    },
  },
  {
    slug: "sir-bani-yas",
    name: l("Sir Bani Yas Island", "جزيرة صير بني ياس"),
    area: l("Island · Wildlife & heritage", "جزيرة · الحياة البرية والتراث"),
    lat: 24.33,
    lng: 52.6,
    image: img("oryx"),
    gallery: [img("dhow-dusk"), img("dunes-sand"), img("crafts")],
    description: l(
      "Sheikh Zayed's former private retreat, now home to the Arabian Wildlife Park and a 7th-century Christian monastery.",
      "المحمية الخاصة السابقة للشيخ زايد، وهي اليوم موطن حديقة الحياة البرية العربية ودير مسيحي من القرن السابع.",
    ),
    location: l(
      "Island ~9 km off Jebel Dhanna, reached by resort boat or organised tour",
      "جزيرة على بعد نحو 9 كم من جبل الظنة، يُوصل إليها بقارب المنتجع أو جولة منظمة",
    ),
    facts: [
      l(
        "Sir Bani Yas covers about 87 km² and was Sheikh Zayed's private retreat from 1971, becoming a wildlife reserve in 1977.",
        "تمتد صير بني ياس على نحو 87 كم² وكانت ملاذاً خاصاً للشيخ زايد منذ 1971 وأصبحت محمية للحياة البرية عام 1977.",
      ),
      l(
        "The Arabian Wildlife Park covers roughly half the island with more than 17,000 free-roaming animals, including Arabian oryx.",
        "تغطي حديقة الحياة البرية العربية نحو نصف الجزيرة وفيها أكثر من 17,000 حيوان طليق منها المها العربي.",
      ),
      l(
        "A 7th-century Christian monastery was discovered on the island in 1992.",
        "اكتُشف دير مسيحي يعود للقرن السابع على الجزيرة عام 1992.",
      ),
    ],
    duration: l("Full day or overnight", "يوم كامل أو مبيت"),
    hours: 8,
    km: 250,
    tags: ["nature", "heritage", "adventure", "coast"],
    featured: true,
    categories: {
      mustVisit: [
        {
          id: "sby-wildlife",
          title: l("Arabian Wildlife Park", "حديقة الحياة البرية العربية"),
          text: l(
            "Safari past Arabian oryx, gazelles and more across half of the island.",
            "سفاري بين المها العربي والغزلان وغيرها عبر نصف الجزيرة.",
          ),
        },
        {
          id: "sby-monastery",
          title: l("7th-century monastery", "الدير من القرن السابع"),
          text: l(
            "One of the most important archaeological sites in the UAE, rediscovered in 1992.",
            "من أهم المواقع الأثرية في الإمارات، أُعيد اكتشافه عام 1992.",
          ),
        },
      ],
      mustTry: [
        {
          id: "sby-island-dining",
          title: l("Island-caught seafood", "مأكولات بحرية من صيد الجزر"),
          text: l(
            "Seafood and Emirati dishes are served by resort and island kitchens.",
            "تقدّم مطابخ المنتجعات والجزيرة المأكولات البحرية والأطباق الإماراتية.",
          ),
        },
      ],
      mustExperience: [
        {
          id: "sby-safari",
          title: l("Guided wildlife safari", "سفاري مرشد للحياة البرية"),
          text: l(
            "Customised 4x4 safaris with expert guides. Island access is by booking via a resort or tour.",
            "جولات سفاري بسيارات مجهزة مع مرشدين خبراء. الوصول إلى الجزيرة بالحجز عبر منتجع أو جولة.",
          ),
          hours: 4,
          tags: ["nature", "adventure"],
        },
      ],
      hiddenGems: [
        {
          id: "sby-kayak",
          title: l("Mangrove kayaking", "التجديف بين أشجار القرم"),
          text: l(
            "Paddle quietly through the island's mangroves and spot birdlife.",
            "جدّف بهدوء بين أشجار القرم وراقب الطيور.",
          ),
        },
      ],
    },
  },
  {
    slug: "delma",
    name: l("Delma Island", "جزيرة دلما"),
    area: l("Island · Pearling heritage", "جزيرة · تراث الغوص على اللؤلؤ"),
    lat: 24.5,
    lng: 52.33,
    image: img("dhow-nets"),
    gallery: [img("dhow-dusk"), img("fort"), img("fish")],
    description: l(
      "A fishing and pearling island with one of the oldest histories in the UAE — peaceful, friendly and rich in archaeology.",
      "جزيرة صيد وغوص على اللؤلؤ بواحد من أقدم التواريخ في الإمارات — هادئة ودودة وغنية بالآثار.",
    ),
    location: l(
      "~40 km offshore; ferry from Marsa Jebel Al Dhanna (under 2 hours)",
      "على بعد نحو 40 كم من الساحل؛ عبّارة من مرسى جبل الظنة (أقل من ساعتين)",
    ),
    facts: [
      l(
        "Excavations on Dalma uncovered a pearl-oyster shell layer and 7,500-year-old Ubaid pottery, evidence of a long pearling and trading history.",
        "كشفت التنقيبات في دلما طبقة صدف اللؤلؤ وفخاراً عبيدياً عمره 7,500 سنة، دليلاً على تاريخ طويل من الغوص والتجارة.",
      ),
      l(
        "The island has just under 5,000 residents and more than 20 recorded archaeological sites.",
        "يقطن الجزيرة نحو 5,000 نسمة وفيها أكثر من 20 موقعاً أثرياً مسجلاً.",
      ),
    ],
    duration: l("Overnight recommended", "يُنصح بالمبيت"),
    hours: 10,
    km: 260,
    tags: ["heritage", "coast", "food"],
    categories: {
      mustVisit: [
        {
          id: "delma-sites",
          title: l("Archaeological sites", "المواقع الأثرية"),
          text: l(
            "Trace 7,000 years of pearling and trade across the island's recorded sites.",
            "تتبّع 7,000 سنة من الغوص والتجارة عبر مواقع الجزيرة المسجلة.",
          ),
        },
      ],
      mustTry: [
        {
          id: "delma-fish",
          title: l("Island fish dishes", "أطباق السمك الجزرية"),
          text: l(
            "Fisher families cook the day's catch the way their grandparents did.",
            "تطهو عائلات الصيادين صيد اليوم كما كان يفعل الأجداد.",
          ),
        },
      ],
      mustExperience: [
        {
          id: "delma-pearl",
          title: l("Pearl-diving heritage stories", "حكايات تراث الغوص على اللؤلؤ"),
          text: l(
            "Listen to island residents describe the pearling seasons that shaped Delma.",
            "استمع إلى سكان الجزيرة يصفون مواسم الغوص التي شكّلت دلما.",
          ),
          hours: 2,
          tags: ["heritage", "coast"],
        },
      ],
      hiddenGems: [
        {
          id: "delma-beach-camp",
          title: l("Beach camping spots", "مواقع التخييم الشاطئية"),
          text: l(
            "Quiet beaches on the island are loved for camping.",
            "شواطئ الجزيرة الهادئة محبوبة للتخييم.",
          ),
        },
      ],
    },
  },
];

export const getDestination = (slug: string) =>
  destinations.find((d) => d.slug === slug);
