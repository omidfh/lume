import type { Product } from "../types/product";

export const mockData: Product[] = [
  {
    id: "p01",
    createdAt: "2026-10-14T00:00:00.000Z",
    inStock: false,
    isFavorite: false,
    slug: "grey-wool-overcoat",
    name: "Wool Overcoat",
    category: "outerwear",
    gender: "men",
    price: 1450,
    currency: "USD",
    colors: ["Grey"],
    colorway: "SMOKE GREY",
    colorCode: "#6E6E6E",
    sizes: ["S", "M", "L", "XL"],
    sizeRange: "1 — 4",
    isNew: true,
    tag: "PURE WOOL",
    description:
      "A tailored wool-blend overcoat with a relaxed silhouette, notch lapels, and a single-breasted button front. Designed for quiet layering over knitwear.",
    details: [
      "Relaxed tailored silhouette with structured shoulders",
      "Notched lapels and single-breasted button closure",
      "Designed for layering over midweight knitwear",
    ],
    materialCare: {
      description:
        "Outer: wool-blend woven fabric; Lining: smooth woven lining.",
      origin: "Not specified",
      finish: "Brushed wool texture",
      care: "Professional dry clean recommended",
      iron: "Low heat / gentle steam",
    },

    image: "/assets/products/sample1.jpg",
    allImages: [
      {
        src: "/assets/products/sample1.jpg",
        alt: "Man wearing a grey wool overcoat over a black turtleneck, leaning against a concrete wall",
      },
      {
        src: "/assets/products/sample1-1.jpg",
        alt: "Close-up of the notch lapel and buttons of a grey wool overcoat",
      },
      {
        src: "/assets/products/sample1-2.jpg",
        alt: "Side view of a man wearing a grey wool overcoat against a concrete wall",
      },
      {
        src: "/assets/products/sample1-3.jpg",
        alt: "Close-up of grey wool-blend fabric texture",
      },
    ],
    alt: "Man wearing a grey wool overcoat over a black turtleneck, leaning against a concrete wall",
  },
  {
    id: "p02",
    createdAt: "2026-11-03T00:00:00.000Z",
    inStock: true,
    isFavorite: false,
    slug: "beige-trench-coat",
    name: "Trench Coat",
    category: "outerwear",
    gender: "women",
    price: 980,
    currency: "USD",
    colors: ["Beige"],
    colorway: "SAND BEIGE",
    colorCode: "#D4BFA3",
    sizes: ["XS", "S", "M", "L"],
    sizeRange: "0 — 3",
    isNew: true,
    tag: null,
    description:
      "A classic double-breasted trench in a soft beige cotton blend, cut long with a relaxed drape and structured shoulders.",
    details: [
      "Classic double-breasted front with adjustable waist belt",
      "Longline cut with softly structured shoulders",
      "Versatile relaxed fit for transitional layering",
    ],
    materialCare: {
      description:
        "Outer: cotton-blend gabardine; Lining: lightweight woven lining.",
      origin: "Not specified",
      finish: "Smooth matte gabardine",
      care: "Professional dry clean recommended",
      iron: "Check garment label",
    },

    image: "/assets/products/sample2.jpg",
    allImages: [
      {
        src: "/assets/products/sample2.jpg",
        alt: "Woman wearing a beige double-breasted trench coat over a white top and dark trousers",
      },
      {
        src: "/assets/products/sample2-1.jpg",
        alt: "Close-up of the collar and double-breasted buttons of a beige trench coat",
      },
      {
        src: "/assets/products/sample2-2.jpg",
        alt: "Side view of a woman wearing a beige trench coat beside a concrete pillar",
      },
      {
        src: "/assets/products/sample2-3.jpg",
        alt: "Close-up of beige cotton gabardine fabric texture",
      },
    ],
    alt: "Woman wearing a beige double-breasted trench coat over a white top and dark trousers",
  },
  {
    id: "p03",
    createdAt: "2026-12-08T00:00:00.000Z",
    inStock: true,
    isFavorite: false,
    slug: "ivory-ribbed-knit",
    name: "Oversized Ribbed Knit",
    category: "knitwear",
    gender: "women",
    price: 380,
    currency: "USD",
    colors: ["Ivory"],
    colorway: "IVORY CLOUD",
    colorCode: "#F1EADB",
    sizes: ["XS", "S", "M", "L"],
    sizeRange: "0 — 3",
    isNew: true,
    tag: null,
    description:
      "An oversized ribbed sweater in soft ivory wool, with dropped shoulders and a relaxed crew neckline for everyday layering.",
    details: [
      "Oversized silhouette with dropped shoulders",
      "Textured rib-knit construction",
      "Crew neckline with ribbed cuffs and hem",
    ],
    materialCare: {
      description: "Outer: wool knit; Ribbed trims: wool knit.",
      origin: "Not specified",
      finish: "Soft ribbed knit",
      care: "Hand wash cold with wool-safe detergent",
      iron: "Check garment label",
    },

    image: "/assets/products/sample3.jpg",
    allImages: [
      {
        src: "/assets/products/sample3.jpg",
        alt: "Woman sitting cross-legged wearing an oversized ivory ribbed knit sweater",
      },
      {
        src: "/assets/products/sample3-1.jpg",
        alt: "Close-up of the ribbed neckline of an ivory oversized knit",
      },
      {
        src: "/assets/products/sample3-2.jpg",
        alt: "Side view of a woman seated wearing an oversized ivory ribbed knit",
      },
      {
        src: "/assets/products/sample3-3.jpg",
        alt: "Close-up of ivory ribbed wool knit texture",
      },
    ],
    alt: "Woman sitting cross-legged wearing an oversized ivory ribbed knit sweater",
  },
  {
    id: "p04",
    createdAt: "2026-11-21T00:00:00.000Z",
    inStock: true,
    isFavorite: true,
    slug: "charcoal-wool-turtleneck",
    name: "Wool Turtleneck",
    category: "knitwear",
    gender: "men",
    price: 450,
    currency: "USD",
    colors: ["Charcoal"],
    colorway: "CHARCOAL DEEP",
    colorCode: "#4A4A4C",
    sizes: ["S", "M", "L", "XL"],
    sizeRange: "1 — 4",
    isNew: true,
    tag: "HANDMADE",
    description:
      "A fine-gauge wool turtleneck in deep charcoal, fitted through the body with a ribbed collar, cuffs, and hem.",
    details: [
      "Fine-gauge knit with a close-fitting silhouette",
      "Fold-over turtleneck collar",
      "Ribbed cuffs and hem for a clean finish",
    ],
    materialCare: {
      description: "Outer: fine-gauge wool knit.",
      origin: "Not specified",
      finish: "Fine-gauge ribbed knit",
      care: "Hand wash cold with wool-safe detergent",
      iron: "Check garment label",
    },

    image: "/assets/products/sample5.jpg",
    allImages: [
      {
        src: "/assets/products/sample5.jpg",
        alt: "Man wearing a charcoal wool turtleneck sweater and jeans, sitting on a concrete ledge",
      },
      {
        src: "/assets/products/sample5-1.jpg",
        alt: "Close-up of the roll neck of a charcoal wool turtleneck",
      },
      {
        src: "/assets/products/sample5-2.jpg",
        alt: "Close-up of fine-gauge charcoal wool knit",
      },
      {
        src: "/assets/products/sample5-3.jpg",
        alt: "Back view of a man wearing a charcoal wool turtleneck in an industrial space",
      },
    ],
    alt: "Man wearing a charcoal wool turtleneck sweater and jeans, sitting on a concrete ledge",
  },
  {
    id: "p05",
    createdAt: "2026-12-02T00:00:00.000Z",
    inStock: true,
    isFavorite: true,
    slug: "camel-belted-trench",
    name: "Belted Trench Coat",
    category: "outerwear",
    gender: "women",
    price: 1250,
    currency: "USD",
    colors: ["Camel"],
    colorway: "CAMEL DUNE",
    colorCode: "#C19A6B",
    sizes: ["XS", "S", "M", "L"],
    sizeRange: "0 — 3",
    isNew: true,
    tag: null,
    description:
      "A camel wool-blend trench with a self-tie belt and clean double-breasted closure, finished with a fluid, floor-grazing length.",
    details: [
      "Longline trench silhouette with self-tie belt",
      "Double-breasted button front",
      "Soft drape with a floor-grazing finish",
    ],
    materialCare: {
      description:
        "Outer: wool-blend woven fabric; Lining: smooth woven lining.",
      origin: "Not specified",
      finish: "Soft wool-blend finish",
      care: "Professional dry clean only",
      iron: "Check garment label",
    },

    image: "/assets/products/sample6.jpg",
    allImages: [
      {
        src: "/assets/products/sample6.jpg",
        alt: "Woman walking down a cobblestone street wearing a camel trench coat over a white shirt and dark trousers",
      },
      {
        src: "/assets/products/sample6-1.jpg",
        alt: "Close-up of the self-tie belt and buttons of a camel trench coat",
      },
      {
        src: "/assets/products/sample6-2.jpg",
        alt: "Side view of a woman walking in a camel belted trench coat",
      },
      {
        src: "/assets/products/sample6-3.jpg",
        alt: "Close-up of camel wool-blend fabric texture",
      },
    ],
    alt: "Woman walking down a cobblestone street wearing a camel trench coat over a white shirt and dark trousers",
  },
  {
    id: "p06",
    createdAt: "2026-12-12T00:00:00.000Z",
    inStock: true,
    isFavorite: false,
    slug: "ivory-tailored-suit",
    name: "Tailored Suit Set",
    category: "tailoring",
    gender: "women",
    price: 2200,
    currency: "USD",
    colors: ["Ivory"],
    colorway: "IVORY PURE",
    colorCode: "#EFE8D8",
    sizes: ["XS", "S", "M", "L"],
    sizeRange: "0 — 3",
    isNew: true,
    tag: "LIMITED",
    description:
      "A matching ivory blazer and straight-leg trouser set, cut from a structured crepe with clean, minimal lines.",
    details: [
      "Two-piece set: tailored blazer and straight-leg trousers",
      "Structured blazer with clean lapels",
      "Coordinated crepe fabric for a polished finish",
    ],
    materialCare: {
      description:
        "Outer: structured crepe fabric; Lining: lightweight woven lining.",
      origin: "Not specified",
      finish: "Structured matte crepe",
      care: "Professional dry clean recommended",
      iron: "Low heat / gentle steam",
    },

    image: "/assets/products/sample7.jpg",
    allImages: [
      {
        src: "/assets/products/sample7.jpg",
        alt: "Woman wearing an ivory tailored blazer and matching trousers, standing against a plain backdrop",
      },
      {
        src: "/assets/products/sample7-1.jpg",
        alt: "Close-up of the lapel and button of an ivory tailored blazer",
      },
      {
        src: "/assets/products/sample7-2.jpg",
        alt: "Side view of a woman in an ivory tailored suit",
      },
      {
        src: "/assets/products/sample7-3.jpg",
        alt: "Close-up of ivory structured crepe fabric",
      },
    ],
    alt: "Woman wearing an ivory tailored blazer and matching trousers, standing against a plain backdrop",
  },
  {
    id: "p07",
    createdAt: "2026-10-29T00:00:00.000Z",
    inStock: true,
    isFavorite: false,
    slug: "sand-quilted-puffer",
    name: "Quilted Puffer Jacket",
    category: "outerwear",
    gender: "men",
    price: 780,
    currency: "USD",
    colors: ["Sand"],
    colorway: "SAND STONE",
    colorCode: "#C8B08D",
    sizes: ["S", "M", "L", "XL"],
    sizeRange: "1 — 4",
    isNew: true,
    tag: null,
    description:
      "A quilted puffer jacket in a muted sand tone, with a stand collar and a streamlined, lightly structured fit.",
    details: [
      "Quilted construction with lightweight insulation",
      "Stand collar for additional coverage",
      "Streamlined fit designed for everyday layering",
    ],
    materialCare: {
      description:
        "Outer: quilted woven fabric; Fill: lightweight synthetic insulation; Lining: smooth woven fabric.",
      origin: "Not specified",
      finish: "Quilted matte finish",
      care: "Spot clean when possible",
      iron: "Low heat if permitted",
    },

    image: "/assets/products/sample8.jpg",
    allImages: [
      {
        src: "/assets/products/sample8.jpg",
        alt: "Man wearing a sand-colored quilted puffer jacket, sitting on a concrete bench outdoors",
      },
      {
        src: "/assets/products/sample8-1.jpg",
        alt: "Close-up of the stand collar and zipper of a sand quilted puffer jacket",
      },
      {
        src: "/assets/products/sample8-2.jpg",
        alt: "Side view of a man seated on a concrete bench in a sand puffer jacket",
      },
      {
        src: "/assets/products/sample8-3.jpg",
        alt: "Close-up of quilted sand fabric and stitching",
      },
    ],
    alt: "Man wearing a sand-colored quilted puffer jacket, sitting on a concrete bench outdoors",
  },
  {
    id: "p08",
    createdAt: "2026-11-17T00:00:00.000Z",
    inStock: true,
    isFavorite: false,
    slug: "charcoal-ribbed-crew",
    name: "Ribbed Crew Sweater",
    category: "knitwear",
    gender: "men",
    price: 320,
    currency: "USD",
    colors: ["Charcoal"],
    colorway: "CHARCOAL ASH",
    colorCode: "#3F3F41",
    sizes: ["S", "M", "L", "XL"],
    sizeRange: "1 — 4",
    isNew: true,
    tag: null,
    description:
      "A ribbed crew-neck sweater in charcoal wool, with a close, structured fit and clean ribbed trims.",
    details: [
      "Close-fitting ribbed silhouette",
      "Classic crew neckline",
      "Ribbed cuffs and hem",
    ],
    materialCare: {
      description: "Outer: rib-knit wool fabric.",
      origin: "Not specified",
      finish: "Textured rib knit",
      care: "Hand wash cold with wool-safe detergent",
      iron: "Check garment label",
    },

    image: "/assets/products/sample9.jpg",
    allImages: [
      {
        src: "/assets/products/sample9.jpg",
        alt: "Man wearing a charcoal ribbed crew-neck sweater, leaning against a concrete column",
      },
      {
        src: "/assets/products/sample9-1.jpg",
        alt: "Close-up of the ribbed crew neck of a charcoal sweater",
      },
      {
        src: "/assets/products/sample9-2.jpg",
        alt: "Side view of a man in a charcoal ribbed sweater leaning on a concrete column",
      },
      {
        src: "/assets/products/sample9-3.jpg",
        alt: "Close-up of charcoal ribbed wool knit",
      },
    ],
    alt: "Man wearing a charcoal ribbed crew-neck sweater, leaning against a concrete column",
  },
  {
    id: "p09",
    createdAt: "2026-12-15T00:00:00.000Z",
    inStock: true,
    isFavorite: true,
    slug: "sculpted-silk-column-dress",
    name: "Sculpted Silk Column Dress",
    category: "dresses",
    gender: "women",
    price: 1850,
    currency: "USD",
    colors: ["Black"],
    colorway: "NOIR INTENSE",
    colorCode: "#0F0F10",
    sizes: ["XS", "S", "M", "L"],
    sizeRange: "0 — 3",
    isNew: true,
    tag: "PURE SILK",
    description:
      "A floor-length column dress in fluid black silk satin, cut on the bias with a cowl neckline and delicate straps. Clean, sculpted, and quietly dramatic.",
    details: [
      "Bias-cut construction for liquid architectural drape",
      "Fully lined in matched crepe de Chine",
      "Ultra-slender hand-turned spaghetti shoulder straps",
      "Concealed side zipper with discreet hook-and-eye closure",
    ],
    materialCare: {
      description: "Outer: 100% silk satin; Lining: silk crepe de Chine.",
      origin: "Not specified",
      finish: "Soft lustre",
      care: "Professional dry clean only",
      iron: "Low heat / gentle steam",
    },

    image: "/assets/products/sample10.jpg",
    allImages: [
      {
        src: "/assets/products/sample10.jpg",
        alt: "Woman wearing a floor-length black silk column dress against a warm grey studio wall",
      },
      {
        src: "/assets/products/sample10-1.jpg",
        alt: "Close-up of the cowl neckline and strap of a black silk column dress",
      },
      {
        src: "/assets/products/sample10-2.jpg",
        alt: "Side view of a woman wearing a floor-length black silk dress",
      },
      {
        src: "/assets/products/sample10-3.jpg",
        alt: "Close-up of black silk satin fabric with soft folds",
      },
    ],
    alt: "Woman wearing a floor-length black silk column dress against a warm grey studio wall",
  },
  {
    id: "p10",
    createdAt: "2026-08-19T00:00:00.000Z",
    inStock: true,
    isFavorite: false,
    slug: "relaxed-linen-shirt",
    name: "Relaxed Linen Shirt",
    category: "shirts",
    gender: "men",
    price: 290,
    currency: "USD",
    colors: ["Cream"],
    colorway: "SAND LINEN",
    colorCode: "#EDE4D0",
    sizes: ["S", "M", "L", "XL"],
    sizeRange: "1 — 4",
    isNew: false,
    tag: null,
    description:
      "A lightweight linen shirt with a soft collar, a single chest pocket, and a relaxed drape. Made to be worn open or buttoned, rolled at the sleeve.",
    details: [
      "Relaxed silhouette with soft point collar",
      "Single chest pocket and button front",
      "Sleeves designed to be worn rolled or full length",
    ],
    materialCare: {
      description: "Outer: linen woven fabric.",
      origin: "Not specified",
      finish: "Natural linen texture",
      care: "Gentle machine wash cold or hand wash",
      iron: "Low heat if permitted",
    },

    image: "/assets/products/sample11.jpg",
    allImages: [
      {
        src: "/assets/products/sample11.jpg",
        alt: "Man wearing a cream linen shirt and beige tailored trousers in a sunlit minimalist interior",
      },
      {
        src: "/assets/products/sample11-1.jpg",
        alt: "Close-up of the collar and chest pocket of a cream linen shirt",
      },
      {
        src: "/assets/products/sample11-2.jpg",
        alt: "Side view of a man wearing a cream linen shirt in a sunlit interior",
      },
      {
        src: "/assets/products/sample11-3.jpg",
        alt: "Close-up of cream linen weave texture",
      },
    ],
    alt: "Man wearing a cream linen shirt and beige tailored trousers in a sunlit minimalist interior",
  },
  {
    id: "p11",
    createdAt: "2026-09-07T00:00:00.000Z",
    inStock: true,
    isFavorite: true,
    slug: "pleated-wide-leg-trousers",
    name: "Pleated Wide-Leg Trousers",
    category: "trousers",
    gender: "women",
    price: 520,
    currency: "USD",
    colors: ["Charcoal"],
    colorway: "CHARCOAL SLATE",
    colorCode: "#4B4B4D",
    sizes: ["XS", "S", "M", "L"],
    sizeRange: "0 — 3",
    isNew: false,
    tag: null,
    description:
      "High-waisted wide-leg trousers in a structured charcoal wool blend, with deep front pleats and a long, fluid line that falls to the shoe.",
    details: [
      "High-rise waistband with deep front pleats",
      "Wide-leg cut with a fluid full-length fall",
      "Tailored finish designed to sit over footwear",
    ],
    materialCare: {
      description: "Outer: structured wool-blend fabric.",
      origin: "Not specified",
      finish: "Structured woven finish",
      care: "Professional dry clean recommended",
      iron: "Gentle steam only",
    },

    image: "/assets/products/sample12.jpg",
    allImages: [
      {
        src: "/assets/products/sample12.jpg",
        alt: "Woman walking down a quiet city street in charcoal wide-leg trousers and a white poplin shirt",
      },
      {
        src: "/assets/products/sample12-1.jpg",
        alt: "Close-up of the waistband and front pleats of charcoal wide-leg trousers",
      },
      {
        src: "/assets/products/sample12-2.jpg",
        alt: "Side view of a woman walking in charcoal wide-leg trousers",
      },
      {
        src: "/assets/products/sample12-3.jpg",
        alt: "Close-up of charcoal wool-blend fabric texture",
      },
    ],
    alt: "Woman walking down a quiet city street in charcoal wide-leg trousers and a white poplin shirt",
  },
  {
    id: "p12",
    createdAt: "2026-09-26T00:00:00.000Z",
    inStock: true,
    isFavorite: false,
    slug: "unstructured-wool-blazer",
    name: "Unstructured Wool Blazer",
    category: "tailoring",
    gender: "men",
    price: 1150,
    currency: "USD",
    colors: ["Navy"],
    colorway: "MIDNIGHT NAVY",
    colorCode: "#1C2333",
    sizes: ["S", "M", "L", "XL"],
    sizeRange: "1 — 4",
    isNew: false,
    tag: null,
    description:
      "A softly tailored blazer in deep navy wool, with natural shoulders and minimal lining. Sharp enough for the office, relaxed enough over a knit polo.",
    details: [
      "Soft unstructured tailoring with natural shoulders",
      "Minimal lining for a lighter feel",
      "Notched lapels and streamlined front",
    ],
    materialCare: {
      description:
        "Outer: wool woven fabric; Lining: partial lightweight lining.",
      origin: "Not specified",
      finish: "Soft tailored wool",
      care: "Professional dry clean only",
      iron: "Check garment label",
    },

    image: "/assets/products/sample13.jpg",
    allImages: [
      {
        src: "/assets/products/sample13.jpg",
        alt: "Man in a navy blazer over a grey knit polo, leaning against a concrete wall",
      },
      {
        src: "/assets/products/sample13-1.jpg",
        alt: "Close-up of the lapel and buttons of a navy wool blazer",
      },
      {
        src: "/assets/products/sample13-2.jpg",
        alt: "Close-up of deep navy wool texture",
      },
      {
        src: "/assets/products/sample13-3.jpg",
        alt: "Back view of a man wearing a navy wool blazer against a concrete wall",
      },
    ],
    alt: "Man in a navy blazer over a grey knit polo, leaning against a concrete wall",
  },
  {
    id: "p13",
    createdAt: "2026-12-05T00:00:00.000Z",
    inStock: true,
    isFavorite: true,
    slug: "longline-cashmere-cardigan",
    name: "Longline Cashmere Cardigan",
    category: "knitwear",
    gender: "women",
    price: 890,
    currency: "USD",
    colors: ["Ivory"],
    colorway: "IVORY MIST",
    colorCode: "#EFE6D2",
    sizes: ["XS", "S", "M", "L"],
    sizeRange: "0 — 3",
    isNew: true,
    tag: "CASHMERE BLEND",
    description:
      "An open-front longline cardigan knitted in a featherweight cashmere blend, with a soft hand and a relaxed, flowing silhouette.",
    details: [
      "Open-front silhouette with longline hem",
      "Featherweight knit with a soft hand feel",
      "Relaxed fit for effortless layering",
    ],
    materialCare: {
      description: "Outer: cashmere-blend knit.",
      origin: "Not specified",
      finish: "Featherweight soft knit",
      care: "Hand wash cold with cashmere-safe detergent",
      iron: "Check garment label",
    },

    image: "/assets/products/sample14.jpg",
    allImages: [
      {
        src: "/assets/products/sample14.jpg",
        alt: "Woman wearing an ivory longline cardigan over a camel midi skirt against a plain beige backdrop",
      },
      {
        src: "/assets/products/sample14-1.jpg",
        alt: "Close-up of the open front and knit texture of an ivory longline cardigan",
      },
      {
        src: "/assets/products/sample14-2.jpg",
        alt: "Side view of a woman wearing an ivory longline cardigan",
      },
      {
        src: "/assets/products/sample14-3.jpg",
        alt: "Close-up of ivory cashmere blend knit texture",
      },
    ],
    alt: "Woman wearing an ivory longline cardigan over a camel midi skirt against a plain beige backdrop",
  },
  {
    id: "p16",
    createdAt: "2026-11-28T00:00:00.000Z",
    inStock: false,
    isFavorite: true,
    slug: "double-breasted-wool-coat",
    name: "Double-Breasted Wool Coat",
    category: "outerwear",
    gender: "men",
    price: 1680,
    currency: "USD",
    colors: ["Black"],
    colorway: "OBSIDIAN BLACK",
    colorCode: "#121212",
    sizes: ["S", "M", "L", "XL"],
    sizeRange: "1 — 4",
    isNew: true,
    tag: "PURE WOOL",
    description:
      "A long double-breasted coat in dense black wool, with a clean shoulder line and a quiet, architectural drape.",
    details: [
      "Long double-breasted silhouette",
      "Defined shoulder line with architectural drape",
      "Dense wool construction for cooler weather",
    ],
    materialCare: {
      description: "Outer: wool woven fabric; Lining: smooth woven lining.",
      origin: "Not specified",
      finish: "Dense wool finish",
      care: "Professional dry clean only",
      iron: "Check garment label",
    },

    image: "/assets/products/sample17.jpg",
    allImages: [
      {
        src: "/assets/products/sample17.jpg",
        alt: "Man in a long black wool coat walking through an architectural space with soft side light",
      },
      {
        src: "/assets/products/sample17-1.jpg",
        alt: "Close-up of the buttons and lapel of a black double-breasted wool coat",
      },
      {
        src: "/assets/products/sample17-2.jpg",
        alt: "Side view of a man walking in a long black wool coat",
      },
      {
        src: "/assets/products/sample17-3.jpg",
        alt: "Close-up of dense black wool fabric texture",
      },
    ],
    alt: "Man in a long black wool coat walking through an architectural space with soft side light",
  },
  {
    id: "p17",
    createdAt: "2026-07-22T00:00:00.000Z",
    inStock: true,
    isFavorite: false,
    slug: "cotton-utility-overshirt",
    name: "Cotton Utility Overshirt",
    category: "shirts",
    gender: "women",
    price: 350,
    currency: "USD",
    colors: ["Olive"],
    colorway: "OLIVE SAGE",
    colorCode: "#7A7D56",
    sizes: ["XS", "S", "M", "L"],
    sizeRange: "0 — 3",
    isNew: false,
    tag: null,
    description:
      "A garment-washed cotton overshirt in muted olive, with two chest pockets and a relaxed, slightly boxy fit.",
    details: [
      "Relaxed, slightly boxy overshirt fit",
      "Two patch chest pockets",
      "Button-front closure and garment-washed finish",
    ],
    materialCare: {
      description: "Outer: garment-washed cotton fabric.",
      origin: "Not specified",
      finish: "Garment-washed finish",
      care: "Machine wash cold with similar colors",
      iron: "Low heat if permitted",
    },

    image: "/assets/products/sample18.jpg",
    allImages: [
      {
        src: "/assets/products/sample18.jpg",
        alt: "Woman in an olive cotton overshirt and cream trousers leaning against a stone wall in golden light",
      },
      {
        src: "/assets/products/sample18-1.jpg",
        alt: "Close-up of the chest pockets and button placket of an olive cotton overshirt",
      },
      {
        src: "/assets/products/sample18-2.jpg",
        alt: "Side view of a woman leaning on a stone wall in an olive overshirt",
      },
      {
        src: "/assets/products/sample18-3.jpg",
        alt: "Close-up of garment-washed olive cotton texture",
      },
    ],
    alt: "Woman in an olive cotton overshirt and cream trousers leaning against a stone wall in golden light",
  },
  {
    id: "p22",
    createdAt: "2026-10-07T00:00:00.000Z",
    inStock: true,
    isFavorite: false,
    slug: "chocolate-cashmere-mock-neck",
    name: "Cashmere Mock-Neck Sweater",
    category: "knitwear",
    gender: "women",
    price: 580,
    currency: "USD",
    colors: ["Chocolate"],
    colorway: "CHOCOLATE TRUFFLE",
    colorCode: "#56372C",
    sizes: ["XS", "S", "M", "L"],
    sizeRange: "0 — 3",
    isNew: true,
    tag: "PURE CASHMERE",
    description: "A fine-gauge chocolate cashmere sweater with a softly raised mock neck, long sleeves and neat ribbed trims. A clean, gently fitted layer for tailored trousers and winter coats.",
    details: [
      "Fine-gauge cashmere with a soft brushed hand",
      "Mock neckline with ribbed cuffs and hem",
      "Gently fitted silhouette with long sleeves"
    ],
    materialCare: {
      description: "Outer: cashmere knit.",
      origin: "Not specified",
      finish: "Fine-gauge knit with a soft natural halo",
      care: "Hand wash cold with cashmere-safe detergent",
      iron: "Check garment label"
    },
    image: "/assets/products/chocolate-cashmere-mock-neck.jpg",
    allImages: [
      {
        src: "/assets/products/chocolate-cashmere-mock-neck.jpg",
        alt: "Woman wearing a chocolate cashmere mock-neck sweater with ecru trousers against a warm taupe studio wall"
      },
      {
        src: "/assets/products/chocolate-cashmere-mock-neck-1.jpg",
        alt: "Front detail of the cashmere mock-neck sweater showing its neckline, fastenings and fabric"
      },
      {
        src: "/assets/products/chocolate-cashmere-mock-neck-2.jpg",
        alt: "Side view of the cashmere mock-neck sweater showing its silhouette and hem"
      },
      {
        src: "/assets/products/chocolate-cashmere-mock-neck-3.jpg",
        alt: "Close-up of the fabric texture and finishing of the cashmere mock-neck sweater"
      }
    ],
    alt: "Woman wearing a chocolate cashmere mock-neck sweater with ecru trousers against a warm taupe studio wall"
  },
  {
    id: "p23",
    createdAt: "2026-08-30T00:00:00.000Z",
    inStock: true,
    isFavorite: false,
    slug: "cream-cable-knit-cardigan",
    name: "Cable-Knit Wool Cardigan",
    category: "knitwear",
    gender: "men",
    price: 560,
    currency: "USD",
    colors: ["Cream"],
    colorway: "CREAM ARAN",
    colorCode: "#E7DCC6",
    sizes: ["S", "M", "L", "XL"],
    sizeRange: "1 — 4",
    isNew: true,
    tag: "PURE WOOL",
    description: "A substantial cream wool cardigan with braided cable-knit panels, a deep V neckline and five dark horn-effect buttons. Ribbed edges and a relaxed cut make it an easy layer over a cotton tee.",
    details: [
      "Braided cable-knit panels in cream wool",
      "V neckline and five-button front",
      "Ribbed cuffs, hem and placket with a relaxed fit"
    ],
    materialCare: {
      description: "Outer: wool knit; Buttons: horn-effect buttons.",
      origin: "Not specified",
      finish: "Textured cable knit with ribbed trims",
      care: "Hand wash cold with wool-safe detergent",
      iron: "Check garment label"
    },
    image: "/assets/products/cream-cable-knit-cardigan.jpg",
    allImages: [
      {
        src: "/assets/products/cream-cable-knit-cardigan.jpg",
        alt: "Man wearing a cream cable-knit wool cardigan over a white T-shirt and dark trousers in a warm grey studio"
      },
      {
        src: "/assets/products/cream-cable-knit-cardigan-1.jpg",
        alt: "Front detail of the cable-knit wool cardigan showing its neckline, fastenings and fabric"
      },
      {
        src: "/assets/products/cream-cable-knit-cardigan-2.jpg",
        alt: "Side view of the cable-knit wool cardigan showing its silhouette and hem"
      },
      {
        src: "/assets/products/cream-cable-knit-cardigan-3.jpg",
        alt: "Close-up of the fabric texture and finishing of the cable-knit wool cardigan"
      }
    ],
    alt: "Man wearing a cream cable-knit wool cardigan over a white T-shirt and dark trousers in a warm grey studio"
  },
  {
    id: "p24",
    createdAt: "2026-11-10T00:00:00.000Z",
    inStock: true,
    isFavorite: false,
    slug: "navy-belted-wool-coat",
    name: "Belted Wool Coat",
    category: "outerwear",
    gender: "women",
    price: 1550,
    currency: "USD",
    colors: ["Navy"],
    colorway: "MIDNIGHT NAVY",
    colorCode: "#182337",
    sizes: ["XS", "S", "M", "L"],
    sizeRange: "0 — 3",
    isNew: true,
    tag: "PURE WOOL",
    description: "A long navy wool coat with notch lapels, a single-breasted button front and a matching self-tie belt. Welt pockets and a softly structured shoulder create a precise, understated winter silhouette.",
    details: [
      "Long single-breasted silhouette in navy wool",
      "Notch lapels, tonal buttons and welt pockets",
      "Matching removable self-fabric waist belt"
    ],
    materialCare: {
      description: "Outer: wool woven fabric; Lining: smooth woven lining.",
      origin: "Not specified",
      finish: "Softly brushed wool with structured tailoring",
      care: "Professional dry clean only",
      iron: "Check garment label"
    },
    image: "/assets/products/navy-belted-wool-coat.jpg",
    allImages: [
      {
        src: "/assets/products/navy-belted-wool-coat.jpg",
        alt: "Woman wearing a long navy belted wool coat over grey trousers against pale concrete architecture"
      },
      {
        src: "/assets/products/navy-belted-wool-coat-1.jpg",
        alt: "Front detail of the belted wool coat showing its neckline, fastenings and fabric"
      },
      {
        src: "/assets/products/navy-belted-wool-coat-2.jpg",
        alt: "Side view of the belted wool coat showing its silhouette and hem"
      },
      {
        src: "/assets/products/navy-belted-wool-coat-3.jpg",
        alt: "Close-up of the fabric texture and finishing of the belted wool coat"
      }
    ],
    alt: "Woman wearing a long navy belted wool coat over grey trousers against pale concrete architecture"
  },
  {
    id: "p25",
    createdAt: "2026-12-16T00:00:00.000Z",
    inStock: true,
    isFavorite: false,
    slug: "taupe-waistcoat-suit",
    name: "Tailored Waistcoat Suit",
    category: "tailoring",
    gender: "women",
    price: 1950,
    currency: "USD",
    colors: ["Taupe"],
    colorway: "TAUPE STONE",
    colorCode: "#968675",
    sizes: ["XS", "S", "M", "L"],
    sizeRange: "0 — 3",
    isNew: true,
    tag: "WOOL BLEND",
    description: "A warm taupe two-piece suit pairing a sleeveless V-neck waistcoat with matching full-length straight-leg trousers. Four dark buttons and precise waist shaping bring a modern line to soft wool-blend tailoring.",
    details: [
      "Matching sleeveless waistcoat and straight-leg trousers",
      "V neckline, four-button front and welt pockets",
      "Shaped waist and full-length pressed trouser legs"
    ],
    materialCare: {
      description: "Outer: wool-blend woven suiting; Waistcoat lining: smooth woven fabric.",
      origin: "Not specified",
      finish: "Smooth tailored suiting with a subtle woven texture",
      care: "Professional dry clean only",
      iron: "Check garment label"
    },
    image: "/assets/products/taupe-waistcoat-suit.jpg",
    allImages: [
      {
        src: "/assets/products/taupe-waistcoat-suit.jpg",
        alt: "Woman wearing a taupe four-button waistcoat and matching straight-leg trousers in a beige studio"
      },
      {
        src: "/assets/products/taupe-waistcoat-suit-1.jpg",
        alt: "Front detail of the tailored waistcoat suit showing its neckline, fastenings and fabric"
      },
      {
        src: "/assets/products/taupe-waistcoat-suit-2.jpg",
        alt: "Side view of the tailored waistcoat suit showing its silhouette and hem"
      },
      {
        src: "/assets/products/taupe-waistcoat-suit-3.jpg",
        alt: "Close-up of the fabric texture and finishing of the tailored waistcoat suit"
      }
    ],
    alt: "Woman wearing a taupe four-button waistcoat and matching straight-leg trousers in a beige studio"
  },
];
