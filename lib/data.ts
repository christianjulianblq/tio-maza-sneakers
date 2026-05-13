export type Product = {
  id: number;
  name: string;
  brand: string;
  colorway: string;
  category: string;
  price: number;
  stock: number;
  gradient: string;
  emoji: string;
  description: string;
  image: string;
  tag: string;
  reviews: { name: string; text: string }[];
  featured?: boolean;
};

export const WHATSAPP_NUMBER = "5214421873204";

export const products: Product[] = [
  {
    id: 1,
    name: "Air Jordan 1 Retro High OG",
    brand: "Jordan Brand",
    colorway: "Chicago",
    category: "Sneakers",
    price: 285.00,
    stock: 5,
    gradient: "from-red-700 via-gray-100 to-gray-900",
    emoji: "👟",
    image: "/products/tenis1.png",
    tag: "DROP",
    description: "El clásico de todos los tiempos. Colorway Chicago, edición limitada.",
    reviews: [
      { name: "Miguel A.", text: "Las tenis más fire que he tenido 🔥" },
      { name: "Fer G.", text: "Calidad premium, llegaron perfectas" },
    ],
    featured: true,
  },
  {
    id: 2,
    name: "Nike Dunk Low Retro",
    brand: "Nike",
    colorway: "Panda",
    category: "Sneakers",
    price: 195.00,
    stock: 7,
    gradient: "from-white via-gray-200 to-gray-900",
    emoji: "👟",
    image: "/products/tenis2.png",
    tag: "DROP",
    description: "El Panda Dunk, el modelo más solicitado de la generación.",
    reviews: [
      { name: "Valeria M.", text: "Ya compré 2 pares, impecable calidad" },
      { name: "Luis R.", text: "Las más limpias del mercado" },
    ],
    featured: true,
  },
  {
    id: 3,
    name: "Yeezy Boost 350 V2",
    brand: "Adidas",
    colorway: "Zebra",
    category: "Sneakers",
    price: 350.00,
    stock: 3,
    gradient: "from-gray-100 via-gray-300 to-white",
    emoji: "👟",
    image: "/products/tenis3.png",
    tag: "LIMITED",
    description: "Cómodo, exclusivo y eterno. El Zebra nunca falla.",
    reviews: [
      { name: "Ana P.", text: "Súper cómodos, los uso diario" },
    ],
    featured: false,
  },
  {
    id: 4,
    name: "Supreme Box Logo Hoodie",
    brand: "Supreme",
    colorway: "Black/White",
    category: "Apparel",
    price: 220.00,
    stock: 8,
    gradient: "from-red-700 via-red-800 to-gray-900",
    emoji: "🧥",
    image: "/products/hoodie1.png",
    tag: "🔥 HOT",
    description: "La sudadera más codiciada del streetwear. Box logo original.",
    reviews: [
      { name: "Carlos R.", text: "Calidad brutal, el peso de la tela es 10/10" },
      { name: "Sofía T.", text: "La uso diario y no se deforma" },
    ],
    featured: true,
  },
  {
    id: 5,
    name: "Travis Scott x Jordan 1 Low",
    brand: "Jordan Brand",
    colorway: "Mocha",
    category: "Sneakers",
    price: 520.00,
    stock: 2,
    gradient: "from-amber-800 via-amber-600 to-yellow-700",
    emoji: "👟",
    image: "/products/tenis5.png",
    tag: "LIMITED",
    description: "El drop de Travis. Swoosh invertido, diseño icónico.",
    reviews: [
      { name: "Paola V.", text: "Imposibles de conseguir en otro lado" },
      { name: "Rodrigo S.", text: "Vale cada peso, son demasiado exclusivas" },
    ],
    featured: true,
  },
  {
    id: 6,
    name: "Air Jordan 4 Retro",
    brand: "Jordan Brand",
    colorway: "Military Black",
    category: "Sneakers",
    price: 420.00,
    stock: 4,
    gradient: "from-gray-800 via-gray-600 to-black",
    emoji: "👟",
    image: "/products/tenis4.png",
    tag: "DROP",
    description: "El Jordan 4 en colorway Military Black. Icónico, versátil, eterno.",
    reviews: [
      { name: "Diego R.", text: "El Jordan 4 es otro nivel, fit perfecto" },
      { name: "Emilio C.", text: "Las más clean de mi colección" },
    ],
    featured: false,
  },
  {
    id: 7,
    name: "Chrome Hearts Cross Patch Hoodie",
    brand: "Chrome Hearts",
    colorway: "Black/Silver",
    category: "Apparel",
    price: 850.00,
    stock: 2,
    gradient: "from-gray-900 via-gray-700 to-silver-500",
    emoji: "🧥",
    image: "/products/hoodie2.png",
    tag: "LIMITED",
    description: "Hoodie de lujo con parches de cruz bordados. La pieza más exclusiva del armario.",
    reviews: [
      { name: "Marco L.", text: "Todo el mundo me pregunta dónde la compré" },
      { name: "Isabella F.", text: "Chrome Hearts es otro nivel de calidad" },
    ],
    featured: true,
  },
  {
    id: 8,
    name: "Bape A Bathing Ape Hoodie",
    brand: "Bape",
    colorway: "Camo Green",
    category: "Apparel",
    price: 320.00,
    stock: 4,
    gradient: "from-green-700 via-green-600 to-green-900",
    emoji: "🧥",
    image: "/products/hoodie1.png",
    tag: "🔥 HOT",
    description: "El camo shark hoodie más reconocible del planeta.",
    reviews: [
      { name: "Marco L.", text: "Todo el mundo me pregunta dónde la compré" },
    ],
    featured: false,
  },
  {
    id: 9,
    name: "Hellstar Studios Hoodie",
    brand: "Hellstar",
    colorway: "Washed Black",
    category: "Apparel",
    price: 185.00,
    stock: 6,
    gradient: "from-gray-900 via-red-950 to-black",
    emoji: "🧥",
    image: "/products/hoodie2.png",
    tag: "🔥 HOT",
    description: "La sudadera favorita de las celebridades. Gráfico desteñido, algodón pesado.",
    reviews: [
      { name: "Roberto C.", text: "La calidad del algodón es increíble" },
      { name: "Daniela H.", text: "El fit oversized es perfecto" },
    ],
    featured: false,
  },
  {
    id: 10,
    name: "Denim Tears Cotton Wreath Tee",
    brand: "Denim Tears",
    colorway: "White",
    category: "Apparel",
    price: 145.00,
    stock: 9,
    gradient: "from-blue-900 via-white to-gray-100",
    emoji: "👕",
    image: "/products/hoodie2.png",
    tag: "DROP",
    description: "El tee más cultural del streetwear. Diseño de corona de algodón, algodón pesado.",
    reviews: [
      { name: "Oscar N.", text: "Tremendo significado detrás de cada pieza" },
      { name: "Sofía T.", text: "El mejor básico cultural del mercado" },
    ],
    featured: false,
  },
  {
    id: 11,
    name: "Stüssy 8 Ball Fleece",
    brand: "Stüssy",
    colorway: "Black",
    category: "Apparel",
    price: 165.00,
    stock: 0,
    gradient: "from-gray-800 via-gray-700 to-black",
    emoji: "🧥",
    image: "/products/hoodie1.png",
    tag: "LIMITED",
    description: "El fleece más cool de la temporada. 8 Ball bordado en espalda.",
    reviews: [
      { name: "Roberto C.", text: "Calidad sólida, tejido grueso y cálido" },
    ],
    featured: false,
  },
  {
    id: 12,
    name: "Off-White x Nike Air Force 1",
    brand: "Off-White",
    colorway: "Triple White",
    category: "Sneakers",
    price: 480.00,
    stock: 0,
    gradient: "from-gray-50 via-white to-gray-200",
    emoji: "👟",
    image: "/products/tenis4.png",
    tag: "LIMITED",
    description: "La colaboración que redefinió el streetwear. Virgil Abloh eterno.",
    reviews: [
      { name: "Diego R.", text: "Una obra de arte, no las uso para no ensuciarlas" },
    ],
    featured: false,
  },
];

export const brands = ["Todas", ...Array.from(new Set(products.map((p) => p.brand)))];
export const categories = ["Todas", ...Array.from(new Set(products.map((p) => p.category)))];

export const monthlyStats = {
  revenue: 186750,
  orders: 428,
  avgTicket: 1850,
  recurringClients: 78,
  topProduct: "Travis Scott Jordan 1",
  topProductUnits: 94,
  revenueByProduct: [
    { name: "Travis Scott x Jordan 1 Low – Mocha",      amount: 48880, pct: 100 },
    { name: "Chrome Hearts Cross Patch Hoodie",          amount: 37400, pct: 77 },
    { name: "Air Jordan 1 Retro High OG – Chicago",      amount: 28500, pct: 58 },
    { name: "Air Jordan 4 Retro – Military Black",       amount: 22680, pct: 46 },
    { name: "Off-White x Nike Air Force 1",              amount: 19200, pct: 39 },
  ],
};

export const weeklyStats = [
  { week: "Sem 1", amount: 38400, pct: 52 },
  { week: "Sem 2", amount: 51200, pct: 69 },
  { week: "Sem 3", amount: 73800, pct: 100 },
  { week: "Sem 4", amount: 23350, pct: 32 },
];

export const simulatedSales = [
  { id: 1,  product: "Travis Scott x Jordan 1 Low – Mocha",          qty: 2, total: 1040.00, date: "2026-05-10", customer: "Carlos M." },
  { id: 2,  product: "Chrome Hearts Cross Patch Hoodie – Black/Silver", qty: 1, total: 850.00,  date: "2026-05-10", customer: "Valeria G." },
  { id: 3,  product: "Air Jordan 1 Retro High OG – Chicago",          qty: 3, total: 855.00,  date: "2026-05-09", customer: "Sofía T." },
  { id: 4,  product: "Air Jordan 4 Retro – Military Black",           qty: 2, total: 840.00,  date: "2026-05-09", customer: "Lucía P." },
  { id: 5,  product: "Supreme Box Logo Hoodie – Black/White",         qty: 3, total: 660.00,  date: "2026-05-08", customer: "Agustina S." },
  { id: 6,  product: "Yeezy Boost 350 V2 – Zebra",                   qty: 2, total: 700.00,  date: "2026-05-08", customer: "Diego R." },
  { id: 7,  product: "Bape Shark Hoodie – Camo Green",               qty: 2, total: 640.00,  date: "2026-05-07", customer: "Mateo L." },
  { id: 8,  product: "Hellstar Studios Hoodie – Washed Black",        qty: 3, total: 555.00,  date: "2026-05-07", customer: "Tomás F." },
  { id: 9,  product: "Nike Dunk Low Retro – Panda",                   qty: 4, total: 780.00,  date: "2026-05-06", customer: "Fernanda L." },
  { id: 10, product: "Denim Tears Cotton Wreath Tee – White",         qty: 5, total: 725.00,  date: "2026-05-06", customer: "Santiago R." },
];
