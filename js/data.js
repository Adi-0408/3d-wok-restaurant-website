/* ==========================================================================
   The Wok — Chinese Kitchen by the Sea
   Central Data File (dishes, cocktails, combos, menu book, bar nights, hours)
   ========================================================================== */

window.WOK_DATA = {
  brand: {
    name: "The Wok",
    tagline: "Chinese kitchen by the sea",
    chineseStamp: "锅气",
    domain: "WWW.THEWOK.EXAMPLE",
    currency: "₹"
  },

  /* 0 = Sun, 1 = Mon, ... 6 = Sat */
  openingHours: {
    0: { open: "12:00", close: "23:30", closed: false },
    1: { open: "12:00", close: "23:30", closed: false },
    2: { open: "12:00", close: "23:30", closed: false },
    3: { open: "12:00", close: "23:30", closed: false },
    4: { open: "12:00", close: "23:30", closed: false },
    5: { open: "12:00", close: "23:30", closed: false },
    6: { open: "12:00", close: "23:30", closed: false }
  },

  tickerItems: [
    "DIM SUM BRUNCH · SATURDAY & SUNDAY",
    "SUNSET TABLES OPEN FROM 5:45 PM",
    "PRIVATE BEACH CABANAS FOR CELEBRATIONS",
    "TEA PAIRING MENU NOW POURING",
    "LIVE WOK STATION EVERY EVENING"
  ],

  /* 8 signature dishes on the Hero Rotating Table */
  signatureDishes: [
    {
      id: "xlb",
      name: "TRUFFLE XIAO LONG BAO",
      splitAt: 1,
      category: "FROM THE STEAMER",
      price: 695,
      veg: false,
      flavour: "Rich broth, earthy truffle, delicate pleat",
      tags: ["Steamed", "Signature", "Truffle"],
      halo: "#25d366",
      heroBg: "radial-gradient(circle at 24% 38%, #c80815 0%, #8f0511 54%, #450208 100%)",
      description: "Six hand-pleated soup dumplings with rich broth and a shaving of black truffle.",
      imgSm: "assets/images/dish-xlb-sm.webp",
      imgLg: "assets/images/dish-xlb-lg.webp",
      callouts: [
        { prop: 15, label: "Black truffle" },
        { prop: 6, label: "Ginger vinegar" },
        { prop: 7, label: "Scallion" },
        { prop: 4, label: "Garlic broth" }
      ]
    },
    {
      id: "wontons",
      name: "RED OIL WONTONS",
      splitAt: 2,
      category: "TO START",
      price: 475,
      veg: false,
      flavour: "Fiery, tangy, nutty",
      tags: ["Spicy", "Sichuan", "House Oil"],
      halo: "#ff2a3c",
      heroBg: "radial-gradient(circle at 24% 38%, #d60b1e 0%, #9b0614 54%, #4f0309 100%)",
      description: "Silky pork wontons bathed in glossy Sichuan chilli oil, black vinegar and crushed peanuts.",
      imgSm: "assets/images/dish-wontons-sm.webp",
      imgLg: "assets/images/dish-wontons-lg.webp",
      callouts: [
        { prop: 1, label: "Dried chilli" },
        { prop: 10, label: "Sichuan pepper" },
        { prop: 11, label: "Crushed nuts" },
        { prop: 7, label: "Spring onion" }
      ]
    },
    {
      id: "kungpao",
      name: "KUNG PAO PRAWNS",
      splitAt: 2,
      category: "FROM THE WOK",
      price: 895,
      veg: false,
      flavour: "Smoky wok hei, sweet heat, crunch",
      tags: ["Wok Hei", "Prawns", "Cashew"],
      halo: "#ff5a1f",
      heroBg: "radial-gradient(circle at 24% 38%, #bd0b1a 0%, #7d0611 54%, #3c0307 100%)",
      description: "Tiger prawns tossed at full flame with dried chillies, cashews and numbing Sichuan pepper.",
      imgSm: "assets/images/dish-kungpao-sm.webp",
      imgLg: "assets/images/dish-kungpao-lg.webp",
      callouts: [
        { prop: 2, label: "Fresh red chilli" },
        { prop: 11, label: "Roasted cashews" },
        { prop: 10, label: "Sichuan pepper" },
        { prop: 4, label: "Charred garlic" }
      ]
    },
    {
      id: "greens",
      name: "FIRE-TOSSED PAK CHOI",
      splitAt: 2,
      category: "FROM THE WOK",
      price: 425,
      veg: true,
      flavour: "Crisp stem, golden garlic, smoky edge",
      tags: ["Veg", "400° Wok", "Garlic"],
      halo: "#25d366",
      heroBg: "radial-gradient(circle at 24% 38%, #b30c28 0%, #780719 54%, #38030b 100%)",
      description: "Fire-tossed baby pak choi with wok-charred edges, golden fried garlic and dried chillies.",
      imgSm: "assets/images/dish-greens-sm.webp",
      imgLg: "assets/images/dish-greens-lg.webp",
      callouts: [
        { prop: 9, label: "Baby pak choi" },
        { prop: 4, label: "Golden garlic" },
        { prop: 1, label: "Dried chilli" },
        { prop: 8, label: "Coriander" }
      ]
    },
    {
      id: "duck",
      name: "CANTONESE ROAST DUCK",
      splitAt: 2,
      category: "FROM THE ROAST",
      price: 1450,
      veg: false,
      flavour: "Crisp lacquered skin, five-spice, plum",
      tags: ["36h Cure", "Cedar Roast", "Signature"],
      halo: "#ff5a1f",
      heroBg: "radial-gradient(circle at 24% 38%, #c20b1e 0%, #820613 54%, #3d0308 100%)",
      description: "Mahogany lacquered roast duck carved tableside with plum sauce, cucumber and spring onion.",
      imgSm: "assets/images/dish-duck-sm.webp",
      imgLg: "assets/images/dish-duck-lg.webp",
      callouts: [
        { prop: 3, label: "Star anise" },
        { prop: 7, label: "Scallion batons" },
        { prop: 6, label: "Warm ginger" },
        { prop: 5, label: "Citrus zest" }
      ]
    },
    {
      id: "dandan",
      name: "DAN DAN NOODLES",
      splitAt: 2,
      category: "NOODLES & RICE",
      price: 545,
      veg: false,
      flavour: "Numbing sesame, chilli oil, crunch",
      tags: ["Hand-Pulled", "Spicy", "Sesame"],
      halo: "#ff2a3c",
      heroBg: "radial-gradient(circle at 24% 38%, #cc0a1b 0%, #8a0511 54%, #420207 100%)",
      description: "Hand-pulled wheat noodles in fiery chilli-sesame sauce with crispy minced chicken and peanuts.",
      imgSm: "assets/images/dish-dandan-sm.webp",
      imgLg: "assets/images/dish-dandan-lg.webp",
      callouts: [
        { prop: 16, label: "Toasted sesame" },
        { prop: 10, label: "Sichuan pepper" },
        { prop: 9, label: "Bok choy" },
        { prop: 1, label: "Chilli oil" }
      ]
    },
    {
      id: "friedrice",
      name: "XO PRAWN FRIED RICE",
      splitAt: 2,
      category: "NOODLES & RICE",
      price: 645,
      veg: false,
      flavour: "Smoky jasmine, umami XO, sweet prawn",
      tags: ["Wok-Tossed", "House XO", "Prawns"],
      halo: "#ff5a1f",
      heroBg: "radial-gradient(circle at 24% 38%, #b80c1f 0%, #7a0613 54%, #3a0308 100%)",
      description: "Smoky golden jasmine rice wok-tossed with plump tiger prawns, egg and house XO sauce.",
      imgSm: "assets/images/dish-friedrice-sm.webp",
      imgLg: "assets/images/dish-friedrice-lg.webp",
      callouts: [
        { prop: 7, label: "Spring onion" },
        { prop: 4, label: "Garlic" },
        { prop: 2, label: "Red chilli" },
        { prop: 5, label: "Lime squeeze" }
      ]
    },
    {
      id: "mango",
      name: "MANGO POMELO SAGO",
      splitAt: 2,
      category: "SOMETHING SWEET",
      price: 395,
      veg: true,
      flavour: "Silky Alphonso, ruby pomelo, cool mint",
      tags: ["Veg", "Chilled", "Dessert"],
      halo: "#25d366",
      heroBg: "radial-gradient(circle at 24% 38%, #c40e24 0%, #830717 54%, #3d030a 100%)",
      description: "Chilled Alphonso mango cream with chewy sago pearls, ruby pomelo and fresh garden mint.",
      imgSm: "assets/images/dish-mango.svg",
      imgLg: "assets/images/dish-mango.svg",
      callouts: [
        { prop: 14, label: "Mango cubes" },
        { prop: 13, label: "Garden mint" },
        { prop: 12, label: "Lychee" },
        { prop: 5, label: "Fresh lime" }
      ]
    }
  ],

  /* "Set your own table" categories & dishes */
  tableCategories: [
    { id: "to-start", label: "TO START" },
    { id: "from-the-wok", label: "FROM THE WOK" },
    { id: "from-the-roast", label: "FROM THE ROAST" },
    { id: "noodles-rice", label: "NOODLES & RICE" },
    { id: "something-sweet", label: "SOMETHING SWEET" }
  ],

  menuDishes: [
    {
      id: "xlb",
      tab: "to-start",
      name: "TRUFFLE XIAO LONG BAO",
      price: 595,
      veg: false,
      desc: "Six soup dumplings, eighteen pleats each, a shaving of black truffle.",
      img: "assets/images/dish-xlb-sm.webp"
    },
    {
      id: "wontons",
      tab: "to-start",
      name: "RED OIL WONTONS",
      price: 475,
      veg: false,
      desc: "Silky pork wontons in Sichuan chilli oil and black vinegar, crushed peanuts.",
      img: "assets/images/dish-wontons-sm.webp"
    },
    {
      id: "spring-rolls",
      tab: "to-start",
      name: "CRISPY SPRING ROLLS",
      price: 345,
      veg: true,
      desc: "Golden rolls of cabbage, carrot and glass noodles with sweet chilli dip.",
      img: "assets/images/dish-wontons-sm.webp"
    },
    {
      id: "har-gow",
      tab: "to-start",
      name: "PRAWN HAR GOW",
      price: 495,
      veg: false,
      desc: "Translucent crystal-skin dumplings filled with whole prawn and bamboo shoot.",
      img: "assets/images/dish-xlb-sm.webp"
    },
    {
      id: "kungpao",
      tab: "from-the-wok",
      name: "KUNG PAO PRAWNS",
      price: 895,
      veg: false,
      desc: "Tiger prawns tossed at full flame with dried chillies, cashews and Sichuan pepper.",
      img: "assets/images/dish-kungpao-sm.webp"
    },
    {
      id: "greens",
      tab: "from-the-wok",
      name: "WOK-CHARRED PAK CHOI",
      price: 425,
      veg: true,
      desc: "Fire-tossed baby pak choi with wok-charred edges and golden fried garlic.",
      img: "assets/images/dish-greens-sm.webp"
    },
    {
      id: "duck",
      tab: "from-the-roast",
      name: "CANTONESE ROAST DUCK",
      price: 1450,
      veg: false,
      desc: "Mahogany lacquered roast duck fanned in an arc with plum sauce and pancakes.",
      img: "assets/images/dish-duck-sm.webp"
    },
    {
      id: "char-siu",
      tab: "from-the-roast",
      name: "HONEY CHAR SIU",
      price: 785,
      veg: false,
      desc: "Caramelised pork belly glazed with maltose, five-spice and charred scallions.",
      img: "assets/images/dish-duck-sm.webp"
    },
    {
      id: "dandan",
      tab: "noodles-rice",
      name: "DAN DAN NOODLES",
      price: 545,
      veg: false,
      desc: "Deep bowl of wheat noodles in chilli-sesame sauce, crispy chicken & peanuts.",
      img: "assets/images/dish-dandan-sm.webp"
    },
    {
      id: "friedrice",
      tab: "noodles-rice",
      name: "XO PRAWN FRIED RICE",
      price: 645,
      veg: false,
      desc: "Smoky golden jasmine rice, scrambled egg, plump prawns and house XO sauce.",
      img: "assets/images/dish-friedrice-sm.webp"
    },
    {
      id: "mango",
      tab: "something-sweet",
      name: "MANGO POMELO SAGO",
      price: 395,
      veg: true,
      desc: "Chilled Alphonso mango cream, sago pearls, mango cubes, pomelo and mint.",
      img: "assets/images/dish-mango.svg"
    }
  ],

  /* Kitchen Combo Cards */
  combos: [
    {
      tag: "CHEF'S PICK",
      badge: "STEAMER",
      rating: "4.9",
      reviews: "3.8K",
      title: "DIM SUM PARTY BOX",
      subtitle: "4 baskets · 2 teas · for 2",
      oldPrice: 2180,
      price: 1690,
      save: 490,
      img: "assets/images/dish-xlb-lg.webp",
      tone: "#2d1d12"
    },
    {
      tag: "SIGNATURE",
      badge: "ROAST",
      rating: "4.9",
      reviews: "2.1K",
      title: "ROAST DUCK FEAST",
      subtitle: "Half duck · fried rice · 2 cocktails",
      oldPrice: 3450,
      price: 2750,
      save: 700,
      img: "assets/images/dish-duck-lg.webp",
      tone: "#3b1710"
    },
    {
      tag: "DATE NIGHT",
      badge: "WOK",
      rating: "4.8",
      reviews: "1.6K",
      title: "WOK & SPRITZ FOR TWO",
      subtitle: "2 wok mains · noodles · 2 spritz",
      oldPrice: 2690,
      price: 2190,
      save: 500,
      img: "assets/images/kitchen-hero.webp",
      tone: "#1c130e"
    },
    {
      tag: "GROUP",
      badge: "SHARING",
      rating: "5.0",
      reviews: "940",
      title: "SUNSET TABLE FOR SIX",
      subtitle: "Hotpot · 6 mains · pitcher",
      oldPrice: 8900,
      price: 6990,
      save: 1910,
      img: "assets/images/dish-kungpao-lg.webp",
      tone: "#182124"
    }
  ],

  /* 9 Expanding Dining Strips */
  diningStrips: [
    { id: "roast-duck", label: "ROAST DUCK", title: "Roast Duck", sub: "THE WOK", img: "assets/images/dish-duck-lg.webp", bg: "#4a1c10" },
    { id: "dim-sum", label: "DIM SUM", title: "Dim Sum", sub: "THE WOK", img: "assets/images/dish-xlb-lg.webp", bg: "#291f14" },
    { id: "wok-station", label: "WOK STATION", title: "Wok Station", sub: "THE WOK", img: "assets/images/kitchen-hero.webp", bg: "#3a1506" },
    { id: "noodles", label: "HAND-PULLED NOODLES", title: "Hand-Pulled", sub: "THE WOK", img: "assets/images/dish-dandan-lg.webp", bg: "#2d1a0f" },
    { id: "oolong", label: "OOLONG SERVICE", title: "Oolong Service", sub: "THE WOK", img: "assets/images/dish-greens-lg.webp", bg: "#17211d" },
    { id: "sichuan", label: "SICHUAN PANTRY", title: "Sichuan Pantry", sub: "THE WOK", img: "assets/images/dish-wontons-lg.webp", bg: "#47110b" },
    { id: "dumpling", label: "DUMPLING BAR", title: "Dumpling Bar", sub: "THE WOK", img: "assets/images/dish-friedrice-lg.webp", bg: "#2e241b" },
    { id: "the-bar", label: "THE BAR", title: "The Bar", sub: "THE WOK", img: "assets/images/dish-kungpao-lg.webp", bg: "#261217" },
    { id: "long-tables", label: "LONG TABLES", title: "Long Tables", sub: "THE WOK", img: "assets/images/dish-mango.svg", bg: "#2b1d12" }
  ],

  /* 8 Cocktail Reel Cards (Matches reel order 01-08) */
  cocktails: [
    { num: "01", name: "SICHUAN RITA", note: "Blood orange, chilli salt rim, blanco tequila", palette: "linear-gradient(155deg, #c70f28 0%, #5c0512 65%, #190205 100%)", accent: "#ff4438", img: "assets/images/dish-dandan-lg.webp" },
    { num: "02", name: "NEON SOUR", note: "Hibiscus, Sichuan peppercorn, lime foam", palette: "linear-gradient(155deg, #d10d3d 0%, #5e0422 60%, #1a030b 100%)", accent: "#ff3366", img: "assets/images/dish-wontons-lg.webp" },
    { num: "03", name: "JASMINE NEGRONI", note: "Jasmine-infused gin, bitter aperitivo, orange peel", palette: "linear-gradient(155deg, #c9581a 0%, #592008 60%, #1b0a04 100%)", accent: "#ffaa44", img: "assets/images/dish-kungpao-lg.webp" },
    { num: "04", name: "OOLONG FASHIONED", note: "Roasted oolong bourbon, smoked rock sugar", palette: "linear-gradient(155deg, #7a4218 0%, #321908 65%, #120903 100%)", accent: "#f2b866", img: "assets/images/dish-duck-lg.webp" },
    { num: "05", name: "YUZU SUNSET", note: "Yuzu curd, passionfruit, golden rum", palette: "linear-gradient(155deg, #d98216 0%, #5c2c06 65%, #190c02 100%)", accent: "#ffd447", img: "assets/images/dish-friedrice-lg.webp" },
    { num: "06", name: "LYCHEE SPRITZ", note: "Chilled lychee, sparkling yuzu, elderflower", palette: "linear-gradient(155deg, #b81938 0%, #3d0914 65%, #160409 100%)", accent: "#ff6b8b", img: "assets/images/dish-mango.svg" },
    { num: "07", name: "MANDARIN MULE", note: "Mandarin oleo, fiery ginger beer, vodka", palette: "linear-gradient(155deg, #a84919 0%, #401a07 65%, #140702 100%)", accent: "#ffa24c", img: "assets/images/dish-greens-lg.webp" },
    { num: "08", name: "CHAMPAGNE RAIN", note: "Chilled blanc de blancs, white peach, yuzu mist", palette: "linear-gradient(155deg, #3a2b27 0%, #191210 65%, #090606 100%)", accent: "#f7d68c", img: "assets/images/dish-xlb-lg.webp" }
  ],

  /* 3D-Flipping Specials Slider (Matches reel order) */
  offers: [
    {
      kicker: "Today's",
      title: "SPECIAL",
      highlight: "FOOD MENU",
      schedule: "This weekend only",
      cta: "ORDER NOW",
      promoLine1: "24/7",
      promoLine2: "Home delivery",
      stampTop: "UP TO",
      stampMid: "35%",
      stampBot: "OFF",
      img: "assets/images/dish-kungpao-lg.webp"
    },
    {
      kicker: "Carved for",
      title: "ROAST",
      highlight: "& TEA PAIRING",
      schedule: "Every Thursday Evening",
      cta: "RESERVE TABLE",
      promoLine1: "CHEF'S",
      promoLine2: "Signature Table",
      stampTop: "SAVE",
      stampMid: "25%",
      stampBot: "FOR TWO",
      img: "assets/images/dish-duck-lg.webp"
    },
    {
      kicker: "Hand-folded",
      title: "DIM SUM",
      highlight: "BRUNCH FEAST",
      schedule: "Saturday & Sunday",
      cta: "ORDER NOW",
      promoLine1: "24/7",
      promoLine2: "Home delivery",
      stampTop: "UP TO",
      stampMid: "SAVE 30%",
      stampBot: "OFF",
      img: "assets/images/dish-xlb-lg.webp"
    }
  ],

  /* 3D Menu Book Chapters */
  menuBook: {
    chapters: [
      { id: "cover", label: "COVER", leafIndex: 0 },
      { id: "dim-sum", label: "DIM SUM", leafIndex: 1 },
      { id: "from-the-wok", label: "FROM THE WOK", leafIndex: 2 },
      { id: "roast", label: "ROAST", leafIndex: 3 },
      { id: "noodles-rice", label: "NOODLES & RICE", leafIndex: 4 },
      { id: "bar-tea", label: "BAR & TEA", leafIndex: 5 },
      { id: "tasting", label: "TASTING", leafIndex: 6 }
    ],
    spreads: [
      {
        left: {
          type: "welcome",
          photo: "assets/images/dish-xlb-lg.webp",
          cn: "镬气",
          title: "WELCOME TO",
          highlight: "THE WOK",
          body: "Wok hei is the smoky breath a seasoned wok gives food only at full fire. Everything on these pages is cooked for it: fast, hot, and to order.",
          toc: [
            { cn: "点心", name: "Dim Sum", page: "03" },
            { cn: "镬炒", name: "From the Wok", page: "05" },
            { cn: "烧味", name: "Roast", page: "07" },
            { cn: "面饭", name: "Noodles & Rice", page: "09" },
            { cn: "茶酒", name: "Bar & Tea", page: "11" }
          ],
          pageNum: "02"
        },
        right: {
          cn: "点心",
          chapterLabel: "CHAPTER I",
          title: "DIM SUM",
          stamp: "点",
          subtitle: "Folded by hand every morning, steamed to order",
          pageNum: "03",
          items: [
            { name: "Truffle Xiao Long Bao", veg: false, desc: "Soup dumplings, black truffle, ginger vinegar", price: "₹595" },
            { name: "Crystal Prawn Har Gow", veg: false, desc: "Translucent wheat-starch skin, bamboo shoot", price: "₹545" },
            { name: "Red Oil Wontons", veg: false, desc: "Pork & chive, Sichuan chilli oil, black vinegar", price: "₹475" },
            { name: "Golden Pot Stickers", veg: false, desc: "Pan-crisped, lacy base, sesame soy dip", price: "₹445" },
            { name: "Jade Spinach Dumplings", veg: true, desc: "Water chestnut, shiitake, glass noodle", price: "₹425" }
          ]
        }
      },
      {
        left: {
          type: "photo",
          photo: "assets/images/kitchen-hero.webp",
          cn: "镬炒",
          chapter: "CHAPTER II",
          title: "FROM THE WOK",
          caption: "Seasoned carbon steel at 400°C — blistered aromatics, locked-in juices.",
          pageNum: "04"
        },
        right: {
          cn: "镬炒",
          chapterLabel: "CHAPTER II",
          title: "FROM THE WOK",
          stamp: "炒",
          subtitle: "Tossed over roaring flame with house-fermented sauces",
          pageNum: "05",
          items: [
            { name: "Kung Pao Tiger Prawns", veg: false, desc: "Dried chillies, roasted cashews, Sichuan pepper", price: "₹895" },
            { name: "Wok-Charred Baby Pak Choi", veg: true, desc: "Crispy fried garlic, white soy, dried chilli", price: "₹425" },
            { name: "Black Pepper Tenderloin", veg: false, desc: "Crushed Sarawak pepper, shallots, Shaoxing", price: "₹965" },
            { name: "Mapo Silken Tofu", veg: true, desc: "Pixian bean paste, fermented black beans, scallion", price: "₹525" },
            { name: "Dry-Fried French Beans", veg: true, desc: "Preserved mustard greens, sesame, toasted garlic", price: "₹445" }
          ]
        }
      },
      {
        left: {
          type: "photo",
          photo: "assets/images/dish-duck-lg.webp",
          cn: "烧味",
          chapter: "CHAPTER III",
          title: "ROAST",
          caption: "Air-dried for 36 hours, glazed in maltose and five-spice.",
          pageNum: "06"
        },
        right: {
          cn: "烧味",
          chapterLabel: "CHAPTER III",
          title: "FROM THE ROAST",
          stamp: "烧",
          subtitle: "Carved to order from our charcoal & cedar roaster",
          pageNum: "07",
          items: [
            { name: "Cantonese Roast Duck (Half)", veg: false, desc: "Steamed pancakes, cucumber, plum sauce", price: "₹1,450" },
            { name: "Honey-Glazed Char Siu", veg: false, desc: "Caramelised pork collar, pickled mustard", price: "₹785" },
            { name: "Crispy Crackling Pork Belly", veg: false, desc: "Sichuan salt, English mustard, hoisin", price: "₹825" },
            { name: "Soy-Braised Maitake", veg: true, desc: "Five-spice jus, crispy shallots, scallion oil", price: "₹615" }
          ]
        }
      },
      {
        left: {
          type: "photo",
          photo: "assets/images/dish-dandan-lg.webp",
          cn: "面饭",
          chapter: "CHAPTER IV",
          title: "NOODLES & RICE",
          caption: "Hand-pulled wheat ribbons and smoky wok-fried jasmine grains.",
          pageNum: "08"
        },
        right: {
          cn: "面饭",
          chapterLabel: "CHAPTER IV",
          title: "NOODLES & RICE",
          stamp: "面",
          subtitle: "Pulled fresh in-house and finished over high flame",
          pageNum: "09",
          items: [
            { name: "Dan Dan Noodles", veg: false, desc: "Chilli-sesame tare, crispy chicken, crushed peanuts", price: "₹545" },
            { name: "XO Prawn Fried Rice", veg: false, desc: "Smoky jasmine rice, tiger prawns, house XO", price: "₹645" },
            { name: "Scallion Oil Lo Mein", veg: true, desc: "Charred spring onion, aged dark soy, sesame", price: "₹465" },
            { name: "Truffle Wild Mushroom Rice", veg: true, desc: "Claypot crispy rice, shiitake, black truffle", price: "₹625" }
          ]
        }
      },
      {
        left: {
          type: "photo",
          photo: "assets/images/dish-mango.svg",
          cn: "茶酒",
          chapter: "CHAPTER V",
          title: "BAR & TEA",
          caption: "Single-estate oolongs by day, Sichuan-spiced cocktails after dark.",
          pageNum: "10"
        },
        right: {
          cn: "茶酒",
          chapterLabel: "CHAPTER V",
          title: "BAR & TEA",
          stamp: "茶",
          subtitle: "Cocktails shaken with botanicals and high-mountain teas",
          pageNum: "11",
          items: [
            { name: "Neon Sour", veg: true, desc: "Hibiscus, Sichuan peppercorn, lime foam", price: "₹695" },
            { name: "Jasmine Negroni", veg: true, desc: "Jasmine gin, bitter aperitivo, sweet vermouth", price: "₹745" },
            { name: "Yuzu Sunset", veg: true, desc: "Yuzu curd, passionfruit, golden rum", price: "₹725" },
            { name: "High-Mountain Oolong Pot", veg: true, desc: "Gongfu service, three infusions tableside", price: "₹425" },
            { name: "Mango Pomelo Sago", veg: true, desc: "Alphonso mango cream, sago pearls, mint", price: "₹395" }
          ]
        }
      },
      {
        left: {
          type: "photo",
          photo: "assets/images/dish-kungpao-lg.webp",
          cn: "盛宴",
          chapter: "CHAPTER VI",
          title: "THE TASTING",
          caption: "Seven courses across steamer, wok and charcoal roaster for the whole table.",
          pageNum: "12"
        },
        right: {
          cn: "盛宴",
          chapterLabel: "CHAPTER VI",
          title: "CHEF'S TASTING",
          stamp: "宴",
          subtitle: "Served family-style for two or more guests",
          pageNum: "13",
          items: [
            { name: "Coastal Tasting Menu (Per Guest)", veg: false, desc: "Dim sum trio, roast duck, Kung Pao prawns, XO rice, mango sago", price: "₹2,450" },
            { name: "Botanical Tasting Menu (Per Guest)", veg: true, desc: "Jade dumplings, mapo tofu, charred pak choi, claypot rice, sago", price: "₹1,950" },
            { name: "Cocktail & Tea Pairing", veg: true, desc: "Four curated pours matched to each course", price: "₹1,450" }
          ]
        }
      }
    ]
  },

  /* Bar Nights — "Every night has a mood." */
  barNights: [
    {
      id: "sunset-sessions",
      pill: "THURSDAYS",
      title: "SUNSET SESSIONS",
      when: "THURSDAYS · 5:30 PM",
      desc: "Golden hour vinyl sets on the deck with chilled lychee spritzes and dim sum bites.",
      img: "assets/images/dish-mango.svg",
      tilt: "-2.2deg"
    },
    {
      id: "red-room",
      pill: "THE LOUNGE",
      title: "RED ROOM",
      when: "WEDNESDAY – SUNDAY",
      desc: "Velvet booths, crimson lantern glow and rare aged Shaoxing & oolong cocktails.",
      img: "assets/images/dish-wontons-lg.webp",
      tilt: "1.8deg"
    },
    {
      id: "sichuan-rita",
      pill: "SIGNATURE",
      title: "SICHUAN RITA",
      when: "SIGNATURE",
      desc: "Blood orange, chilli salt rim, a sprig of fire.",
      img: "assets/images/dish-kungpao-lg.webp",
      tilt: "-1.5deg"
    },
    {
      id: "late-night",
      pill: "WEEKENDS",
      title: "LATE NIGHT",
      when: "FRI & SAT · UNTIL 1 AM",
      desc: "Midnight wok noodles, neon sours and coastal breeze until the last pour.",
      img: "assets/images/dish-friedrice-lg.webp",
      tilt: "2.4deg"
    },
    {
      id: "neon-fridays",
      pill: "FRIDAY",
      title: "NEON FRIDAYS",
      when: "EVERY FRIDAY · 9 PM",
      desc: "Deep house selectors, glowing coupe glasses and live flaming wok theatre.",
      img: "assets/images/kitchen-hero.webp",
      tilt: "-2deg"
    }
  ],

  /* Booking Card Seat Zones & Time Slots */
  seatZones: [
    { id: "bar-counter", name: "Bar Counter", sub: "Watch the shakers", img: "assets/images/dish-kungpao-sm.webp" },
    { id: "terrace", name: "Terrace", sub: "Sea breeze & lanterns", img: "assets/images/dish-greens-sm.webp" },
    { id: "lounge", name: "Lounge", sub: "Velvet crimson booths", img: "assets/images/dish-duck-sm.webp" },
    { id: "sunset-deck", name: "Sunset Deck", sub: "Front-row ocean view", img: "assets/images/dish-mango.svg" }
  ],

  timeSlots: ["5:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", "8:30 PM", "9:30 PM", "10:30 PM"]
};
