// Product catalog + reference data for Rubo Trade B2B webshop.
// Five aluminum tray products derived from the meeting (5 moulds in-house).

const RT_PRODUCTS = [
  {
    code: "RT-100",
    slug: "wrinklewall-classic",
    name: "Wrinklewall Classic",
    tagline: "Ribbed catering tray. The workhorse.",
    image: "assets/products/wrinklewall-classic.webp",
    description:
      "Semi-rigid ribbed aluminium tray for hot meals, oven cooking, and grilling. The ribbed sidewall gives stiffness at low gauge — strong, light, and oven-to-table ready.",
    spec: {
      "External (mm)": "227 × 178 × 38",
      "Internal (mm)": "210 × 161 × 36",
      "Volume": "920 ml",
      "Wall thickness": "75 μm",
      "Alloy": "EN AW-8011 / H22",
      "Lid compatibility": "Board, foil, A-PET",
    },
    palletQty: 9600,
    leadDays: 14,
    unitHuf: 38,
    moq: 200000,
    finishes: ["Natural aluminium"],
    bestFor: ["Catering & airline", "Ready meals", "Oven & grill"],
  },
  {
    code: "RT-200",
    slug: "smoothwall-premium",
    name: "Smoothwall Premium",
    tagline: "Embossed base. Clean walls. Print-ready.",
    image: "assets/products/smoothwall-silver.webp",
    description:
      "Smoothwall tray drawn from a single sheet — ideal surface for in-mould branding, heat-seal lidding, and modified-atmosphere packs. Higher rigidity, premium shelf presence.",
    spec: {
      "External (mm)": "212 × 152 × 35",
      "Internal (mm)": "198 × 138 × 33",
      "Volume": "780 ml",
      "Wall thickness": "100 μm",
      "Alloy": "EN AW-8011 / H24",
      "Lid compatibility": "Heat-seal foil, A-PET",
    },
    palletQty: 7200,
    leadDays: 18,
    unitHuf: 44,
    moq: 200000,
    finishes: ["Natural aluminium", "Embossed base"],
    bestFor: ["Ready meals", "MAP / heat-seal", "Retail private label"],
  },
  {
    code: "RT-300",
    slug: "handled-container",
    name: "Handled Container",
    tagline: "Foldable side handles. Service-line ready.",
    image: "assets/products/handle-container.webp",
    description:
      "Smoothwall body with fold-down side handles for safe transfer from oven to service line. Stackable empty, handles fold flat under lid for shipping.",
    spec: {
      "External (mm)": "245 × 175 × 50",
      "Internal (mm)": "228 × 158 × 48",
      "Volume": "1450 ml",
      "Wall thickness": "100 μm",
      "Alloy": "EN AW-8011 / H24",
      "Lid compatibility": "Board with handle slot",
    },
    palletQty: 5400,
    leadDays: 21,
    unitHuf: 52,
    moq: 200000,
    finishes: ["Natural aluminium"],
    bestFor: ["HoReCa service", "Catering events", "Hot delivery"],
  },
  {
    code: "RT-400",
    slug: "lacquered-smoothwall",
    name: "Lacquered Smoothwall",
    tagline: "Coloured interior. Fresh & frozen ready-to-cook.",
    image: "assets/products/lacquered-smoothwall.webp",
    description:
      "Food-grade lacquered smoothwall for fresh and frozen ready-to-cook applications. Two-tone finish: white / terracotta or black / gold. Resists oxidation from acidic foods and improves shelf appeal.",
    spec: {
      "External (mm)": "265 × 200 × 45",
      "Internal (mm)": "248 × 183 × 43",
      "Volume": "1850 ml",
      "Wall thickness": "120 μm",
      "Alloy": "EN AW-8011 / H24 lacquered",
      "Lid compatibility": "Heat-seal foil, A-PET dome",
    },
    palletQty: 4800,
    leadDays: 28,
    unitHuf: 64,
    moq: 200000,
    finishes: ["White / Terracotta", "Black / Gold"],
    bestFor: ["Fresh ready-to-cook", "Frozen meals", "Take-away & delivery"],
  },
  {
    code: "RT-500",
    slug: "eclipse-premium",
    name: "Eclipse Premium",
    tagline: "Black exterior, gold interior. Retail showcase.",
    image: "assets/products/eclipse-gold.webp",
    description:
      "Premium two-tone tray for retail and gifting. Matte black exterior, mirror-gold interior. Engineered for charcuterie, prepared seafood, and private-label ready-meal lines that need to stand out on shelf.",
    spec: {
      "External (mm)": "220 × 160 × 42",
      "Internal (mm)": "204 × 144 × 40",
      "Volume": "1100 ml",
      "Wall thickness": "120 μm",
      "Alloy": "EN AW-8011 / H24 two-tone lacquered",
      "Lid compatibility": "Heat-seal foil, A-PET dome",
    },
    palletQty: 4200,
    leadDays: 32,
    unitHuf: 78,
    moq: 200000,
    finishes: ["Black / Gold"],
    bestFor: ["Premium retail", "Charcuterie & seafood", "Gifting & seasonal"],
  },
];

const RT_CERTS = [
  {
    name: "ISO 9001:2015",
    sub: "Quality Management",
    image: "assets/certs/iso-9001.png",
    body: "Audited quality management system covering melt, casting, rolling, forming and finishing.",
  },
  {
    name: "ISO 14001",
    sub: "Environmental Management",
    image: "assets/certs/iso-14001.png",
    body: "Closed-loop scrap recovery and energy programme — aluminium is infinitely recyclable.",
  },
  {
    name: "BRCS AA+ Graded",
    sub: "Packaging Materials",
    image: "assets/certs/brcs-aa.jpg",
    body: "Top-grade certification for global food-contact packaging supply.",
  },
];

const RT_NUMBERS = [
  { value: "5", label: "Mould lines in-house" },
  { value: "200k", label: "Minimum order, pieces" },
  { value: "1 of 3", label: "Manufacturers in Europe" },
  { value: "100%", label: "Recyclable aluminium" },
];

const RT_INDUSTRIES = [
  "Catering & airline meals",
  "Ready-meal private label",
  "HoReCa & food delivery",
  "Fresh & frozen retail",
  "Charcuterie & seafood",
  "Bakery & confectionery",
];

Object.assign(window, {
  RT_PRODUCTS,
  RT_CERTS,
  RT_NUMBERS,
  RT_INDUSTRIES,
});
