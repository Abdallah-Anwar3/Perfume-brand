// Product catalogue for Athar Al Oud (derived from owner sheet + athar-products.csv).
// Prices and sizes match the owner sheet exactly; fragrance notes are structured from descriptions.
// For sets, ml is null and `label` carries the display text (e.g. "3 × 75 مل").
// Featured (best sellers): the six chosen by the owner, in featuredRank order.
export const products = [
  {
    "imageBase": "p1",
    "slug": "arrogate-pink",
    "name": "اورقيت بينك",
    "nameEn": "Arrogate Pink",
    "collection": "other",
    "family": "فواكه",
    "category": "عطور",
    "description": "عطر أروقيت بينك (Arrogate Pink) من عساف هو عطر نسائي فاكهي ناعم، صممه الخبير العالمي غيوم فيلاني (Guillaume Flavigny) ليمنح وجوداً أنثوياً هادئًا وجذاباً.",
    "featured": false,
    "sizes": [
      {
        "ml": 200,
        "label": "200 مل",
        "price": 2550,
        "oldPrice": 2700,
        "inStock": true
      }
    ],
    "images": [
      {
        "full": "/products/p1.webp",
        "thumb": "/products/p1-thumb.webp"
      }
    ],
    "notes": {
      "top": [
        "زهر البرتقال",
        "النيرولي",
        "اللوز"
      ],
      "heart": [
        "الياسمين",
        "المشمش",
        "بنفسج"
      ],
      "base": [
        "المسك",
        "الياسمين",
        "خشب الصندل"
      ]
    }
  },
  {
    "imageBase": "p2",
    "slug": "pink-diamond-sakura",
    "name": "بينك دايموند ساكورا",
    "nameEn": "Pink Diamond Sakura",
    "collection": "diamond",
    "family": "زهري",
    "category": "عطور",
    "description": "هو وصفٌ لكلِ جمال.. والتألق الذي لا ينضب على مر السنين.. كجوهرة نفيسة تخطف الأنظار وتسرق الفؤاد بحب ولطف\n\nتغلف بتلات الورد الرقيقة بقوة خشب الصندل، وبين اللحاء والأزهار هناك مجموعة من النفحات مدعومة بمقدمة العطر منعشة بطلُها زهر البرتقال متعانقًا مع الزنبق الذي يتأرجح على قاعدة العطر رزينة وجذابة من المسك والعنبر الفاخر كوشاح وردي حريري يلتف حولك. يدعوك عطر بينك دايموند لتشاركه رحلة عبر الموجات العطرية الفاخرة.",
    "featured": true,
    "featuredRank": 4,
    "sizes": [
      {
        "ml": 150,
        "label": "150 مل",
        "price": 1800,
        "oldPrice": 2000,
        "inStock": true
      }
    ],
    "images": [
      {
        "full": "/products/p2.webp",
        "thumb": "/products/p2-thumb.webp"
      }
    ],
    "notes": {
      "top": [
        "زهرة الفاوانيا",
        "زهرة البرتقال",
        "ماندارين"
      ],
      "heart": [
        "زهور",
        "الزنبق",
        "أزهار الكرز"
      ],
      "base": [
        "خشب الصندل",
        "المسك الأبيض",
        "عنبر"
      ]
    }
  },
  {
    "imageBase": "p3",
    "slug": "noure-coral-diamond",
    "name": "نود كورال دايموند",
    "nameEn": "Noure Coral Diamond",
    "collection": "diamond",
    "family": "شرقي",
    "category": "عطور",
    "description": "نود كورال دايموند هو النوتة المشرقة لقصيدة الغروب.\n\nحيث يتراقص البرغموت مع الزعفران برفقة زهر البرتقال وجوز الهند بينما تكتمل اللوحة العطرية بالكشميران الدافئ والفانيليا.",
    "featured": true,
    "featuredRank": 3,
    "sizes": [
      {
        "ml": 150,
        "label": "150 مل",
        "price": 1800,
        "oldPrice": 2000,
        "inStock": true
      }
    ],
    "images": [
      {
        "full": "/products/p3.webp",
        "thumb": "/products/p3-thumb.webp"
      }
    ],
    "notes": {
      "top": [
        "البرغموت",
        "التفاح",
        "الزعفران"
      ],
      "heart": [
        "زهرة البرتقال",
        "جوز الهند",
        "خشب الغاياك"
      ],
      "base": [
        "الفانيليا",
        "العنبر",
        "الكشميران"
      ]
    }
  },
  {
    "imageBase": "p4",
    "slug": "emerald-soul-diamond",
    "name": "ايماريلد سول دايموند",
    "nameEn": "Emerald Soul Diamond",
    "collection": "diamond",
    "family": "عنبري",
    "category": "عطور",
    "description": "من سحر السماء عند الغسق ونسيم يلامس روائح الطبيعة.\n\nيأتي ايماريلد سول دايموند كنسخة عطرية من وعود الليل الأولى، حيث يتمازج البرغموت والمندرين مع العنبر والفانيليا كإشراقة ناعمة تتسلل بين ظلال الأفق.",
    "featured": false,
    "sizes": [
      {
        "ml": 150,
        "label": "150 مل",
        "price": 1800,
        "oldPrice": 2000,
        "inStock": true
      }
    ],
    "images": [
      {
        "full": "/products/p4.webp",
        "thumb": "/products/p4-thumb.webp"
      }
    ],
    "notes": {
      "top": [
        "البرغموت",
        "المندرين",
        "المسك الأبيض"
      ],
      "heart": [
        "التوابل المنعشة",
        "الليمون"
      ],
      "base": [
        "فانيليا",
        "عنبر"
      ]
    }
  },
  {
    "imageBase": "p5",
    "slug": "black-incense-diamond",
    "name": "بلاك انسنس دايموند",
    "nameEn": "Black Incense Diamond",
    "collection": "diamond",
    "family": "خشبي",
    "category": "عطور",
    "description": "جميعنا مميزون، لكن الاختلافات تحددنا، تمامًا كالنوتات العطرية، نقوم بأدوارنا وحين نتّحد.. نُكوّن معًا رائحة عطرية جميلة تمثلنا جميعًا. تجربة عطرية لا مثيل لها مع بلاك دايموند، يُظهر العود كلّ قوته وجاذبيته في رائحة ثمينة من الجلد والأخشاب تثير كل فخامة وغموض الشرق. عطر يتحدى حواسك، حيث يُنْسج ببراعة بين الجلد الناعم والقوي والنفحات المائية المنعشة. تتلاقى تلك المكونات الفريدة مع روائح غامضة من البخور، في توليفة رائعة تجمع بين الشرق والغرب. ندعوكم لتجربة مثرية لأجمل روائح العود الفاخرة لنلمس بها ذوقكم المترف.",
    "featured": false,
    "sizes": [
      {
        "ml": 150,
        "label": "150 مل",
        "price": 1800,
        "oldPrice": 2000,
        "inStock": true
      }
    ],
    "images": [
      {
        "full": "/products/p5.webp",
        "thumb": "/products/p5-thumb.webp"
      }
    ],
    "notes": {
      "top": [
        "نفحات مائية",
        "البتولا",
        "الكشمش الأسود"
      ],
      "heart": [
        "بخور",
        "خشب الصندل",
        "فانيلا"
      ],
      "base": [
        "عنبر",
        "جلد",
        "عود"
      ]
    }
  },
  {
    "imageBase": "p6",
    "slug": "purple-heart-diamond",
    "name": "بيربل هارت دايموند",
    "nameEn": "Purple Heart Diamond",
    "collection": "diamond",
    "family": "زهري",
    "category": "عطور",
    "description": "بيربل هارت دايموند، هو الحكاية المفعمة بالشغف.\n\nحيث يلتقي الجمال بالفخامة في أبهى صورها في حديث زهر البرتقال مع الياسمين وينتهي بتناغم عميق بين خشب الكشمير والأرز والباتشولي. عطر يحمل بين طياته روح الأنوثة القوية، ويضفي لمسة من السحر الذي يأسر القلوب ويوقظ الأحلام.",
    "featured": true,
    "featuredRank": 2,
    "sizes": [
      {
        "ml": 150,
        "label": "150 مل",
        "price": 1800,
        "oldPrice": 2000,
        "inStock": true
      }
    ],
    "images": [
      {
        "full": "/products/p6.webp",
        "thumb": "/products/p6-thumb.webp"
      }
    ],
    "notes": {
      "top": [
        "زهر البرتقال",
        "الكمثرى",
        "الفانيليا"
      ],
      "heart": [
        "الفلفل الوردي",
        "الياسمين",
        "اللوز"
      ],
      "base": [
        "خشب الكشمير",
        "الأرز",
        "الباتشولي"
      ]
    }
  },
  {
    "imageBase": "p7",
    "slug": "balas-rose",
    "name": "بلاس روز دايموند",
    "nameEn": "Balas Rose",
    "collection": "diamond",
    "family": "زهري",
    "category": "عطور",
    "description": "عطر بلاس روز للجنسين - 150مل - مركز\n\nفي قاعة ملكيَة فاخرة تستقبلك رائحة الورد الملكي النقي منذ اللحظة الأولى التي تخطو فيها أقدامك أروقة المكان فتبدأ رائحة الزعفران في الإلتفاف حولك كعباةٍ ملكية مطرزة لتتبعها نفحات من فاكهة حمراء مُنعشة وباردة تتمسك بلجام العطر، وبينما تتنقل عيناك مستكشفة المكان تمدُ جدران الشمواه الفاخر يديها للترحيب بك لتكشف لك مابداخلها من عبق أزهار الياسمين. وما أن تلبث قليلا حتى تتصدر نفحات قوية من خشب البتولا المشبع بالمسك الذي يزين المكان فيحتضنك ليترك بداخلك شعور القوة والسُلطة ضمن أجواء ارستقراطية فاخرة.\n\nعطر الملوك و أثمن العطور لتجربة فريدة",
    "featured": false,
    "sizes": [
      {
        "ml": 150,
        "label": "150 مل",
        "price": 1800,
        "oldPrice": 2000,
        "inStock": true
      }
    ],
    "images": [
      {
        "full": "/products/p7.webp",
        "thumb": "/products/p7-thumb.webp"
      }
    ],
    "notes": {
      "top": [
        "الورد",
        "الزعفران",
        "توت العليق"
      ],
      "heart": [
        "الياسمين",
        "الفانيليا"
      ],
      "base": [
        "خشب الأرز",
        "المسك",
        "خشب البتولا"
      ]
    }
  },
  {
    "imageBase": "p8",
    "slug": "white-regent-diamond",
    "name": "وايت ريجنت دايموند",
    "nameEn": "White Regent Diamond",
    "collection": "diamond",
    "family": "خشبي",
    "category": "عطور",
    "description": "من عمق الرفاهية المخملية تتوهج ماسة ثمينة تستوحي قصة العظمة الصامتة.\n\nعطر يتألق بهدوء كأنفاس المخمل ويترك خلفه أثراً كالألماس الذي لا يزول بحكاية تتفتح بعبق الشاي والأعشاب العطرية وتتألق بالباتشولي والفانيليا كوشاح ملكي متفرد.",
    "featured": false,
    "sizes": [
      {
        "ml": 150,
        "label": "150 مل",
        "price": 1800,
        "oldPrice": 2000,
        "inStock": true
      }
    ],
    "images": [
      {
        "full": "/products/p8.webp",
        "thumb": "/products/p8-thumb.webp"
      }
    ],
    "notes": {
      "top": [
        "التين",
        "الهيل",
        "الشاي",
        "خشب الصندل"
      ],
      "heart": [
        "إيريس",
        "أعشاب الفيتيفر"
      ],
      "base": [
        "تونكا",
        "باتشولي",
        "فانيليا"
      ]
    }
  },
  {
    "imageBase": "p9",
    "slug": "gray-pearl-diamond",
    "name": "جراى بيرل دايموند",
    "nameEn": "Gray Pearl Diamond",
    "collection": "diamond",
    "family": "شرقي",
    "category": "عطور",
    "description": "الفخامة تتجسد في جراي بيرل دايموند، حيث تمتزج النغمات المائية مع حلاوة التوت البري الفريدة.\n\nهذا العطر يجمع بين جمال الحداثة وعمق الأصالة الشرقية، من خلال نفحات عطره مكونة من زهور الياسمين والباتشولي والورد التي تفيض بالأناقة. وفي الختام، تكتمل رحلة الفخامة بقاعدة العطر غنية من أجود أنواع العود والبخور والتوابل، لتعكس رونق الأصالة الشرقية بكل تفاصيلها.",
    "featured": false,
    "sizes": [
      {
        "ml": 150,
        "label": "150 مل",
        "price": 1800,
        "oldPrice": 2000,
        "inStock": true
      }
    ],
    "images": [
      {
        "full": "/products/p9.webp",
        "thumb": "/products/p9-thumb.webp"
      }
    ],
    "notes": {
      "top": [
        "نفحات مائية",
        "التوت البري",
        "صمغ"
      ],
      "heart": [
        "ياسمين",
        "باتشولي",
        "ورد"
      ],
      "base": [
        "بخور",
        "توابل"
      ]
    }
  },
  {
    "imageBase": "p10",
    "slug": "black-carbon-diamond",
    "name": "بلاك كاربون دايموند",
    "nameEn": "Black Carbon Diamond",
    "collection": "diamond",
    "family": "خشبي",
    "category": "عطور",
    "description": "يستقبلك بلاك كاربون دايموند بنفحات فاخرة من العود والبرغموت في هالة من الرقي والتميز.\n\nوفي قلب العطر تنبض رائحة الورد مع التفاح المنعش والباتشولي، مما يخلق توازناً مثالياً بين النعومة والعمق. أما قاعدة العطر فتعكس سحر خشب الصندل الدافئ والمسك مع لمسة بخور تضيف على العطر طابع شرقي.",
    "featured": false,
    "sizes": [
      {
        "ml": 150,
        "label": "150 مل",
        "price": 1800,
        "oldPrice": 2000,
        "inStock": true
      }
    ],
    "images": [
      {
        "full": "/products/p10.webp",
        "thumb": "/products/p10-thumb.webp"
      }
    ],
    "notes": {
      "top": [
        "البرغموت"
      ],
      "heart": [
        "الورد",
        "التفاح",
        "الباتشولي"
      ],
      "base": [
        "خشب الصندل",
        "المسك",
        "البخور",
        "العود"
      ]
    }
  },
  {
    "imageBase": "p11",
    "slug": "cullinan-diamond-iris",
    "name": "كولينان دايموند ايرس",
    "nameEn": "Cullinan Diamond Iris",
    "collection": "diamond",
    "family": "فواكه",
    "category": "عطور",
    "description": "وحي من الجمال.. حيث امتزاج الماضي والحاضر بتحفة عطرية تُجسد اندفاع لم تعهده من قبل لزهرة السوسن الأنيقة.\n\nاتفاق عطري فاكهي شهي متناغم مع خشب الأرز والمغلف برائحة الأناناس المنعشة والتي تتوازن مع البرغموت المتلألئ ليغمرك بتأثير عطري منعش ونابض بالحياة تجعلك تشعر بالثقة وتُبرز أناقتك الفريدة. عطر كولينان دايموند تتغلغل تفاصيله في الروح لتتجلى في سماء الشعور ووجدانية الأثر",
    "featured": false,
    "sizes": [
      {
        "ml": 150,
        "label": "150 مل",
        "price": 1800,
        "oldPrice": 2000,
        "inStock": true
      }
    ],
    "images": [
      {
        "full": "/products/p11.webp",
        "thumb": "/products/p11-thumb.webp"
      }
    ],
    "notes": {
      "top": [
        "جريب فروت",
        "أناناس"
      ],
      "heart": [
        "برغموت",
        "ياسمين",
        "باتشولي"
      ],
      "base": [
        "خشب الأرز",
        "طحلب السنديان",
        "صنوبر",
        "زهرة السوسن"
      ]
    }
  },
  {
    "imageBase": "p12",
    "slug": "blue-diamond-aqua",
    "name": "بلو دايموند",
    "nameEn": "Blue Diamond Aqua",
    "collection": "diamond",
    "family": "مائي",
    "category": "عطور",
    "description": "رحلة خيالية رائعة إلى شواطئ جزيرة خصبة بالذكريات المنعشة، تتدفق على حواسك كأمواج جامحة من رائحة البرغموت الغامضة.\n\nويهب نسيم منعش يمزج بين انتعاش الحمضيات ورائحة البحر. ويسمو المسك القوي والدافئ في هذا العطر ملتفًا بنفحاتٍ مرهفة للباتشولي العميق والنغمات الناعمة لدفء الزعفران والكثافة المركّزة للبخور، التي تدفع بالعطر نحو ارتفاع مثير للمشاعر.",
    "featured": false,
    "sizes": [
      {
        "ml": 150,
        "label": "150 مل",
        "price": 1800,
        "oldPrice": 2000,
        "inStock": true
      }
    ],
    "images": [
      {
        "full": "/products/p12.webp",
        "thumb": "/products/p12-thumb.webp"
      }
    ],
    "notes": {
      "top": [
        "برغموت",
        "نفحات مائية",
        "زعفران"
      ],
      "heart": [
        "إكليل الجبل",
        "يلانغ يلانغ",
        "حمضيات"
      ],
      "base": [
        "بخور",
        "مسك",
        "باتشولي"
      ]
    }
  },
  {
    "imageBase": "p13",
    "slug": "mexican-tobacco",
    "name": "التوباكو المكسيكى",
    "nameEn": "Mexican Tobacco",
    "collection": "tobacco",
    "family": "تبغي",
    "category": "عطور",
    "description": "عطر يجسد الشعلة الإبداعية لأكثر العطور الشرقية إبداعًا.\n\nتنطلق فيه روائح دافئة من أخشاب الأرز والكاكاو، وتغمرها لطافة الروائح الزهرية لينتشر أخيرًا دفء الروائح العنبرية والتبغ المكسيكي لتأخذك في رحلة عطرية ساحرة إلى قلب المكسيك.",
    "featured": false,
    "sizes": [
      {
        "ml": 100,
        "label": "100 مل",
        "price": 1800,
        "oldPrice": 2000,
        "inStock": true
      }
    ],
    "images": [
      {
        "full": "/products/p13.webp",
        "thumb": "/products/p13-thumb.webp"
      }
    ],
    "notes": {
      "top": [
        "خشب الأرز",
        "شوكولاتة داكنة"
      ],
      "heart": [
        "زهرة الليلك",
        "قرفة"
      ],
      "base": [
        "عنبر",
        "تبغ مكسيكي",
        "ورود"
      ]
    }
  },
  {
    "imageBase": "p14",
    "slug": "french-tobacco",
    "name": "التوباكو الفرنسى",
    "nameEn": "French Tobacco",
    "collection": "tobacco",
    "family": "تبغي",
    "category": "عطور",
    "description": "عطر التوباكو الفرنسي يجمع بين فوحان الحمضيات والتوباكو الفرنسي العتيق، متداخلين مع نغمات أخشاب دافئة تأسر الحواس.\n\nتنساب رائحة زهرة السوسن الفواحة بين هذه المكونات كالنسيم العليل بكل أناقة وتميز. إنه تجسيد للفخامة والأناقة الفرنسية العريقة، يأسر القلوب ويحمل الروح في رحلة ساحرة من الأناقة العتيقة إلى الحداثة المذهلة.",
    "featured": true,
    "featuredRank": 6,
    "sizes": [
      {
        "ml": 100,
        "label": "100 مل",
        "price": 1800,
        "oldPrice": 2000,
        "inStock": true
      }
    ],
    "images": [
      {
        "full": "/products/p14.webp",
        "thumb": "/products/p14-thumb.webp"
      }
    ],
    "notes": {
      "top": [
        "البرتقال الأحمر",
        "تفاح أخضر",
        "يوسفي"
      ],
      "heart": [
        "التوباكو الفرنسي",
        "زهر البرتقال",
        "قرفة",
        "زنجبيل"
      ],
      "base": [
        "خشب الغاياك",
        "ليمون",
        "لبان",
        "زهرة السوسن"
      ]
    }
  },
  {
    "imageBase": "p15",
    "slug": "brazilian-tobacco",
    "name": "التوباكو البرازيلى",
    "nameEn": "Brazilian Tobacco",
    "collection": "tobacco",
    "family": "تبغي",
    "category": "عطور",
    "description": "يتلألئ عطر التوباكو البرازيلي بنغمات البرغموت الحمضية واللافندر الناعم، يرقصان سوياً كالشمس والقمر في سماء صافية.\n\nيندمج التوباكو البرازيلي الفاخر مع نفحات الأخشاب العميقة والباتشولي الغامض، ليخلقوا تناغماً يأسر القلوب. إنها رائحة تحكي قصة الأناقة والجاذبية.",
    "featured": false,
    "sizes": [
      {
        "ml": 100,
        "label": "100 مل",
        "price": 1800,
        "oldPrice": 2000,
        "inStock": true
      }
    ],
    "images": [
      {
        "full": "/products/p15.webp",
        "thumb": "/products/p15-thumb.webp"
      }
    ],
    "notes": {
      "top": [
        "البرغموت",
        "اللافندر",
        "الفلفل الوردي"
      ],
      "heart": [
        "التوباكو البرازيلي",
        "خشب العود",
        "كرز",
        "خشب الأرز"
      ],
      "base": [
        "جلود",
        "باتشولي",
        "فيتيفر"
      ]
    }
  },
  {
    "imageBase": "p16",
    "slug": "dominican-tobacco",
    "name": "التوباكو الدومينيكى",
    "nameEn": "Dominican Tobacco",
    "collection": "tobacco",
    "family": "تبغي",
    "category": "عطور",
    "description": "تناقضات عطرية غامضة تكشف عن القوة الموجودة في تركيبة العطرية الداكنة.\n\nمن القرفة والتبغ والزعفران في تناغم ناعم بين زهرة الأوركيد والأخشاب ممزوج بهالة منعشة من زهرة البرتقال والبرغموت ليهرب بكم بعيدًا في رحلة عطرية جريئة وغامضة.",
    "featured": false,
    "sizes": [
      {
        "ml": 100,
        "label": "100 مل",
        "price": 1800,
        "oldPrice": 2000,
        "inStock": true
      }
    ],
    "images": [
      {
        "full": "/products/p16.webp",
        "thumb": "/products/p16-thumb.webp"
      }
    ],
    "notes": {
      "top": [
        "قرفة",
        "لافندر",
        "تبغ دومينيكي"
      ],
      "heart": [
        "أخشاب",
        "زهرة الأوركيد"
      ],
      "base": [
        "برغموت",
        "زهرة البرتقال",
        "زعفران"
      ]
    }
  },
  {
    "imageBase": "p17",
    "slug": "jamaican-tobacco",
    "name": "التوباكو الجمايكى",
    "nameEn": "Jamaican Tobacco",
    "collection": "tobacco",
    "family": "تبغي",
    "category": "عطور",
    "description": "اكتشف العنبر بطريقة مختلفه.\n\nبتركيبة جريئة وعصرية ينضح العنبر بجرأة زائدة قبل أن يهدأ بلمسات من التبغ وخشب الأرز ممزوجة بتوليفة نجيل الهند وانتعاش أوراق الياسمين ليكشف عن أناقته وجماله المثير.",
    "featured": false,
    "sizes": [
      {
        "ml": 100,
        "label": "100 مل",
        "price": 1800,
        "oldPrice": 2000,
        "inStock": true
      }
    ],
    "images": [
      {
        "full": "/products/p17.webp",
        "thumb": "/products/p17-thumb.webp"
      }
    ],
    "notes": {
      "top": [
        "عنبر",
        "باتشولي"
      ],
      "heart": [
        "خشب الأرز",
        "عود",
        "تبغ جامايكي"
      ],
      "base": [
        "نجيل الهند",
        "الياسمين"
      ]
    }
  },
  {
    "imageBase": "p18",
    "slug": "cuban-tobacco",
    "name": "التوباكو الكوبى",
    "nameEn": "Cuban Tobacco",
    "collection": "tobacco",
    "family": "تبغي",
    "category": "عطور",
    "description": "عندما تصبح الطبيعة فنًا بمزيج من الروائح الشرقية المذهلة وقوة الروائح الغربية.\n\nبمقدمة دافئة تُغلف فيه نغمات الكاكاو قوة التبغ الكوبي، وينبض قلبه بنغمات دفينة انطلقت منها روائح الفانيلا ممزوجة بحلاوة العسل وجوز الهند مجسدةً روعة التوباكو الكوبي.",
    "featured": false,
    "sizes": [
      {
        "ml": 100,
        "label": "100 مل",
        "price": 1800,
        "oldPrice": 2000,
        "inStock": true
      }
    ],
    "images": [
      {
        "full": "/products/p18.webp",
        "thumb": "/products/p18-thumb.webp"
      }
    ],
    "notes": {
      "top": [
        "كاكاو",
        "تبغ كوبي"
      ],
      "heart": [
        "خشب الصندل",
        "جلد",
        "فانيلا"
      ],
      "base": [
        "عسل",
        "جوز الهند"
      ]
    }
  },
  {
    "imageBase": "p19",
    "slug": "spanish-tobacco",
    "name": "التوباكو الاسبانى",
    "nameEn": "Spanish Tobacco",
    "collection": "tobacco",
    "family": "تبغي",
    "category": "عطور",
    "description": "عطر التوباكو الاسباني للجنسين - 100مل\n\nمنذ اللحظة التي يُحلّق فيها عطر توباكو الاسباني عاليًا، ينتشر عطره المميز المُغلف بنفحات الزعفران والتونكا، ممتزجًا برقّة مع العنبر والتبغ وأخيرا تعانقه بدقة أزهار الياسمين والأخشاب لخلق أثر عطري رائع.",
    "featured": true,
    "featuredRank": 5,
    "sizes": [
      {
        "ml": 100,
        "label": "100 مل",
        "price": 1800,
        "oldPrice": 2000,
        "inStock": true
      }
    ],
    "images": [
      {
        "full": "/products/p19.webp",
        "thumb": "/products/p19-thumb.webp"
      }
    ],
    "notes": {
      "top": [
        "نفحات مائية",
        "زعفران",
        "حبوب التونكا"
      ],
      "heart": [
        "كاكاو",
        "عنبر",
        "تبغ اسباني"
      ],
      "base": [
        "زهرة السوسن",
        "أخشاب"
      ]
    }
  },
  {
    "imageBase": "p20",
    "slug": "arabian-tobacco",
    "name": "اريبيان توباكو",
    "nameEn": "Arabian Tobacco",
    "collection": "tobacco",
    "family": "تبغي",
    "category": "عطور",
    "description": "عطر ارابيان توباكو يأخذك في رحلة عربية تاريخية مميزة، حيث تتلألئ نغمات الكاراميل المملح والزعفران الغامضة كأشعة الشمس المتلألئة على الرمال الذهبية.\n\nيتجسد التوباكو العربي بقوة وعمق، يندمج بسلاسة مع نفحات الأخشاب الغامضة والباتشولي الرائع. إنها تجربة فريدة تأسر القلوب بجاذبيتها الساحرة، وتأخذك في رحلة لا تُنسى إلى عالم من الأناقة والغموض الشرقي.",
    "featured": false,
    "sizes": [
      {
        "ml": 100,
        "label": "100 مل",
        "price": 1800,
        "oldPrice": 2000,
        "inStock": true
      }
    ],
    "images": [
      {
        "full": "/products/p20.webp",
        "thumb": "/products/p20-thumb.webp"
      }
    ],
    "notes": {
      "top": [
        "التوباكو العربي",
        "زهرة السوسن",
        "زعفران"
      ],
      "heart": [
        "كاراميل مملح",
        "زهور",
        "تونكا"
      ],
      "base": [
        "مسك",
        "عنبر",
        "باتشولي",
        "قهوة"
      ]
    }
  },
  {
    "imageBase": "p21",
    "slug": "greek-tobacco",
    "name": "التوباكو اليونانى",
    "nameEn": "Greek Tobacco",
    "collection": "tobacco",
    "family": "تبغي",
    "category": "عطور",
    "description": "ينساب عبير الفاوانيا الرقيقة كالنسيم العذب، مع نغمات المسك العميقة التي تضفي لمسة من الغموض والأناقة. إنه عطر يجسد الجمال والفخامة في آن واحد، يتألق بروعة ويأسر القلوب بسحره الفريد.",
    "featured": false,
    "sizes": [
      {
        "ml": 100,
        "label": "100 مل",
        "price": 1800,
        "oldPrice": 2000,
        "inStock": true
      }
    ],
    "images": [
      {
        "full": "/products/p21.webp",
        "thumb": "/products/p21-thumb.webp"
      }
    ],
    "notes": {
      "top": [
        "نرجس",
        "فاكهة الليتشي",
        "زهور"
      ],
      "heart": [
        "مشمش",
        "زهرة البرتقال",
        "سوسن"
      ],
      "base": [
        "التوباكو اليوناني",
        "مسك",
        "الفاوانيا"
      ]
    }
  },
  {
    "imageBase": "p22",
    "slug": "blue-diamond-set",
    "name": "مجموعه بلو دايموند 2",
    "nameEn": "Blue Diamond Set",
    "collection": "sets",
    "family": "بوكس",
    "category": "عطور",
    "description": "بوكس دايموند الأزرق (75 مل):\n\n· سفاير ليذر\n\n· دايموند أكوا بلو\n\n· بلاك دايموند",
    "featured": false,
    "sizes": [
      {
        "ml": null,
        "label": "3 × 75 مل",
        "price": 3000,
        "oldPrice": 3300,
        "inStock": true
      }
    ],
    "images": [
      {
        "full": "/products/p22.webp",
        "thumb": "/products/p22-thumb.webp"
      },
      {
        "full": "/products/p22(2).webp",
        "thumb": "/products/p22(2)-thumb.webp"
      }
    ]
  },
  {
    "imageBase": "p23",
    "slug": "gray-diamond-set",
    "name": "مجموعه جراي دايموند 2",
    "nameEn": "Gray Diamond Set",
    "collection": "sets",
    "family": "بوكس",
    "category": "عطور",
    "description": "مجموعة جراي بوكس النسخة الثانية (75 مل):\n\n· نود كورال دايموند\n\n· وايت ريجنت دايموند\n\n· ايمرالد سول دايموند",
    "featured": false,
    "sizes": [
      {
        "ml": null,
        "label": "3 × 75 مل",
        "price": 3000,
        "oldPrice": 3300,
        "inStock": true
      }
    ],
    "images": [
      {
        "full": "/products/p23.webp",
        "thumb": "/products/p23-thumb.webp"
      },
      {
        "full": "/products/p23(2).webp",
        "thumb": "/products/p23(2)-thumb.webp"
      }
    ]
  },
  {
    "imageBase": "p24",
    "slug": "maroon-diamond-set",
    "name": "مجموعه مارون دايموند",
    "nameEn": "Maroon Diamond Set",
    "collection": "sets",
    "family": "بوكس",
    "category": "عطور",
    "description": "مجموعة مارون دايموند (75 مل):\n\n· بينك دايموند ساكورا\n\n· بيربل هارت دايموند\n\n· بلاس روز",
    "featured": false,
    "sizes": [
      {
        "ml": null,
        "label": "3 × 75 مل",
        "price": 3000,
        "oldPrice": 3300,
        "inStock": true
      }
    ],
    "images": [
      {
        "full": "/products/p24.webp",
        "thumb": "/products/p24-thumb.webp"
      }
    ]
  },
  {
    "imageBase": "p25",
    "slug": "tobacco-set-10ml",
    "name": "مجموعه التوباكو 10 ملى",
    "nameEn": "Tobacco Set 10ml",
    "collection": "sets",
    "family": "بوكس",
    "category": "عطور",
    "description": "مجموعة التوباكو 10 مل من إبراق هي مجموعة عطرية شرقية بطابع توباكو دافئ، تأتي بعبوات 10 مل، وموجهة لمحبي الروائح العميقة ذات الحضور القوي.",
    "featured": true,
    "featuredRank": 1,
    "sizes": [
      {
        "ml": null,
        "label": "9 × 10 مل",
        "price": 2200,
        "oldPrice": 3000,
        "inStock": true
      }
    ],
    "images": [
      {
        "full": "/products/p25.webp",
        "thumb": "/products/p25-thumb.webp"
      }
    ]
  },
  {
    "imageBase": "p26",
    "slug": "sun-musk",
    "name": "مسك الشمس",
    "nameEn": "Sun Musk",
    "collection": "musk",
    "family": "مسكي",
    "category": "عطور",
    "description": "عطر يروي حكاية الشمس وقت المغيب، عندما تتوهج السماء بألوان الدفء والجمال، تبدأ القصة بنفحات القرفة الحارة والهيل الغامض، مع لمسة رقيقة من زهر البرتقال وبرودة البرغموت المنعشة، في القلب ينبض العطر بحلاوة الفانيليا كأنها لمسة حب دافئة. أما القاعدة، فتأسر الحواس بمزيج ناعم من اللوز الحلو والمسك الراقي، مع دفء الأخشاب، تاركة وراءها عبقًا رائعاً.",
    "featured": false,
    "sizes": [
      {
        "ml": 75,
        "label": "75 مل",
        "price": 1450,
        "oldPrice": 1600,
        "inStock": true
      }
    ],
    "images": [
      {
        "full": "/products/p26.webp",
        "thumb": "/products/p26-thumb.webp"
      }
    ],
    "notes": {
      "top": [
        "القرفة",
        "الهيل",
        "زهر البرتقال",
        "البرغموت"
      ],
      "heart": [
        "البوربون",
        "الإليمي",
        "الفانيليا"
      ],
      "base": [
        "اللوز الحلو",
        "المسك",
        "الأمبروكسان",
        "خشب الغاياك"
      ]
    }
  },
  {
    "imageBase": "p27",
    "slug": "special-musk",
    "name": "مسك ابراق الخاص",
    "nameEn": "Special Musk",
    "collection": "musk",
    "family": "مسكي",
    "category": "عطور",
    "description": "تتناثر فيه روائح المسك والعنبر لإحساس فوري بالنظافة والانتعاش، وتفيض في قلبه رائحة مسك الغزال الممزوجة مع الزنبق الفاخر ويغزل المسك سحره نحو قاعدة العطر من التونكا والورود لتغمر من يشمها بجمالية الشعور. اخلطه مع عطرك المفضل بعد الاستحمام لثبات وفوحان ساحر.",
    "featured": false,
    "sizes": [
      {
        "ml": 75,
        "label": "75 مل",
        "price": 1450,
        "oldPrice": 1600,
        "inStock": true
      }
    ],
    "images": [
      {
        "full": "/products/p27.webp",
        "thumb": "/products/p27-thumb.webp"
      }
    ],
    "notes": {
      "top": [
        "المسك",
        "العنبر",
        "زهرة البتولا"
      ],
      "heart": [
        "جلد الغزال",
        "زنبق"
      ],
      "base": [
        "الورد",
        "فول التونكا"
      ]
    }
  },
  {
    "imageBase": "p28",
    "slug": "moon-musk",
    "name": "مسك القمر",
    "nameEn": "Moon Musk",
    "collection": "musk",
    "family": "مسكي",
    "category": "عطور",
    "description": "عطر من عالم خيالي، يبدأ بألحان فاكهة الليتشي المنعشة، تتراقص مع دفء البرغموت وجوزة الطيب لتخلق بداية مفعمة بالحيوية.\n\nفي القلب، يتفتح الورد التركي بنعومة تلامس ضوء الصباح، مع رقي المسك ودفء الفانيليا التي تضفي لمسة من الرومانسية الحالمة.\n\nأما القاعدة، فهي لوحة من العمق والغموض، تمتزج فيها قوة الكشميران مع روائح البخور وخشب الأرز، لتترك أثرًا خالدًا يعبّر عن قوة الشخصية.",
    "featured": false,
    "sizes": [
      {
        "ml": 75,
        "label": "75 مل",
        "price": 1450,
        "oldPrice": 1600,
        "inStock": true
      }
    ],
    "images": [
      {
        "full": "/products/p28.webp",
        "thumb": "/products/p28-thumb.webp"
      }
    ],
    "notes": {
      "top": [
        "الليتشي",
        "الراوند",
        "البرغموت",
        "جوزة الطيب"
      ],
      "heart": [
        "الورد التركي",
        "الفاوانيا",
        "المسك",
        "الفانيليا",
        "البتاليا"
      ],
      "base": [
        "الكشميران",
        "البخور",
        "خشب الأرز",
        "نجيل الهند الهايتي"
      ]
    }
  },
  {
    "imageBase": "p29",
    "slug": "dawn-musk",
    "name": "مسك الفجر",
    "nameEn": "Dawn Musk",
    "collection": "musk",
    "family": "مسكي",
    "category": "عطور",
    "description": "مسك الفجر هو عطر زهري‑فاكهي من مجموعة إبراق التابعة لإبراهيم القرشي، يتميز بنفحات التوت الأحمر والبرغموت مع قلب زهري من الزنبق والياسمين وقاعدة دافئة من المسك والباتشولي، ويتوفر عادة بحجم 75 مل.",
    "featured": false,
    "sizes": [
      {
        "ml": 75,
        "label": "75 مل",
        "price": 1450,
        "oldPrice": 1600,
        "inStock": true
      }
    ],
    "images": [
      {
        "full": "/products/p29.webp",
        "thumb": "/products/p29-thumb.webp"
      }
    ],
    "notes": {
      "top": [
        "التوت الأحمر",
        "البرغموت"
      ],
      "heart": [
        "الزنبق",
        "الياسمين"
      ],
      "base": [
        "المسك",
        "الباتشولي"
      ]
    }
  },
  {
    "imageBase": "p30",
    "slug": "pomegranate-musk",
    "name": "مسك عبق الرمان",
    "nameEn": "Pomegranate Musk",
    "collection": "musk",
    "family": "مسكي",
    "category": "عطور",
    "description": "رائحة ناعمة وأنيقة مليئة بالخفة والإنتعاش تجمع بين المسك الصافي ونكهة الرمان الخالصة ويتردد فيه صدى نغمات الفاكهة اللذيذة والزهور وعبير الكشمش.\n\nستأخذك الرائحة إلى عالم من الجمال والأناقة اللانهائية وتنعش حواسك فور ظهورها الأول. استخدمه بعد الاستحمام مباشرة وامزجه مع عطرك المفضل لفوحان أقوى وثبات أطول.",
    "featured": false,
    "sizes": [
      {
        "ml": 75,
        "label": "75 مل",
        "price": 1450,
        "oldPrice": 1600,
        "inStock": true
      }
    ],
    "images": [
      {
        "full": "/products/p30.webp",
        "thumb": "/products/p30-thumb.webp"
      }
    ],
    "notes": {
      "top": [
        "البرغموت",
        "الكشمش الأسود",
        "التفاح"
      ],
      "heart": [
        "خشب الأرز",
        "الباتشولي",
        "الكراميل"
      ],
      "base": [
        "المسك",
        "العنبر",
        "الرمان"
      ]
    }
  },
  {
    "imageBase": "p31",
    "slug": "blueberry-musk",
    "name": "مسك التوت الازرق",
    "nameEn": "Blueberry Musk",
    "collection": "musk",
    "family": "مسكي",
    "category": "عطور",
    "description": "جرب الرحلة الحسية الفريدة لعطر لا مثيل له.\n\nواسمح لنفسك بالانتقال إلى مكان يمكنك فيه تجربة عجائب المكونات لمزيج رائع من التوت الأزرق والمسك وخشب الكشمير الذي يخلق رائحة فاكهية ناعمة ومنعشة تستمر لساعات.",
    "featured": false,
    "sizes": [
      {
        "ml": 75,
        "label": "75 مل",
        "price": 1450,
        "oldPrice": 1600,
        "inStock": true
      }
    ],
    "images": [
      {
        "full": "/products/p31.webp",
        "thumb": "/products/p31-thumb.webp"
      }
    ],
    "notes": {
      "top": [
        "التوت الأزرق",
        "الياسمين"
      ],
      "heart": [
        "نغمات فاكهية",
        "خشب الأرز"
      ],
      "base": [
        "المسك",
        "خشب الكشمير"
      ]
    }
  },
  {
    "imageBase": "p32",
    "slug": "cardamom-musk",
    "name": "مسك الهيل",
    "nameEn": "Cardamom Musk",
    "collection": "musk",
    "family": "مسكي",
    "category": "عطور",
    "description": "رائحة طابعها الأناقة والفخامة تعكس المعنى الحقيقي للطقوس العربية الأصيلة تتميز بخلطة مميزة من المسك الأبيض وخلاصة حبات الهيل المنتقاة بعناية تبدأ بطبقات رائعة من العنبر وانتعاش الفانيليا بالإضافة إلى نكهات خفيفة لاذعة من البرغموت لرائحة تُحاكي رائحة النظافة وتمنحك أحساس بالإنتعاش يدوم طوال اليوم.",
    "featured": false,
    "sizes": [
      {
        "ml": 75,
        "label": "75 مل",
        "price": 1450,
        "oldPrice": 1600,
        "inStock": true
      }
    ],
    "images": [
      {
        "full": "/products/p32.webp",
        "thumb": "/products/p32-thumb.webp"
      }
    ],
    "notes": {
      "top": [
        "الفانيليا",
        "العنبر"
      ],
      "heart": [
        "حار",
        "برغموت"
      ],
      "base": [
        "المسك",
        "الهيل"
      ]
    }
  },
  {
    "imageBase": "p33",
    "slug": "powder-musk",
    "name": "مسك باودر",
    "nameEn": "Powder Musk",
    "collection": "musk",
    "family": "مسكي",
    "category": "عطور",
    "description": "ثنائي مدهش من المسك وذرات البودرة الناعمة يعزف لك أجمل الألحان.\n\nفي توليفة عطرية تحاكي رائحة النظافة وتمنحك انتعاش يدوم، وتتخلل بين طبقاته رائحة الفانيليا والعنبر وأخشاب الأرز الساحرة لتمنحك لمسة ناعمة تبقى برفقتك طوال اليوم وتمنحك إحساس الانتعاش.",
    "featured": false,
    "sizes": [
      {
        "ml": 75,
        "label": "75 مل",
        "price": 1450,
        "oldPrice": 1600,
        "inStock": true
      }
    ],
    "images": [
      {
        "full": "/products/p33.webp",
        "thumb": "/products/p33-thumb.webp"
      }
    ],
    "notes": {
      "top": [
        "الياسمين",
        "يلانغ يلانغ",
        "الورد"
      ],
      "heart": [
        "خشب الأرز",
        "السوسن",
        "العنبر"
      ],
      "base": [
        "المسك",
        "الفانيليا",
        "حبوب التونكا",
        "بودرية"
      ]
    }
  },
  {
    "imageBase": "p34",
    "slug": "night-musk",
    "name": "مسك الليل",
    "nameEn": "Night Musk",
    "collection": "musk",
    "family": "مسكي",
    "category": "عطور",
    "description": "ذكريات تأخذك لحقول هادئة وعبق الطبيعة الساحرة. يبدأ العطر بنفحات اللافندر المنعشة، مع دفء المسك لتفتح الأبواب لعالم من السكينة، في القلب يكمن عمق المرة الذي يروي حكايات قديمة عن الفخامة والأصالة، أما القاعدة فهي تمزج حبوب التونكا مع عبير اللوز الكريمي ولمسة الفانيليا الساحرة، تترك وراءها أثراً لا يُنسى، مثل همسة حب تدوم للأبد.",
    "featured": false,
    "sizes": [
      {
        "ml": 75,
        "label": "75 مل",
        "price": 1450,
        "oldPrice": 1600,
        "inStock": true
      }
    ],
    "images": [
      {
        "full": "/products/p34.webp",
        "thumb": "/products/p34-thumb.webp"
      }
    ],
    "notes": {
      "top": [
        "اللافندر",
        "المسك"
      ],
      "heart": [
        "المُرّة"
      ],
      "base": [
        "التونكا",
        "اللوز",
        "الفانيليا"
      ]
    }
  }
];
