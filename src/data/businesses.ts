import type { Business, BusinessType, L } from "./types";
import { getDestination } from "./destinations";

const l = (en: string, ar: string): L => ({ en, ar });
const img = (n: string) => `/images/${n}.jpg`;

/**
 * ⚠ DEMONSTRATION DATA
 * Every business below is a fictional sample listing created to show how DALIL
 * will work. None of them is a real business, none has been verified, and no
 * hours or contact details are claimed. Real vendors are added by setting
 * `sample: false` / `verified: true` once they have been onboarded.
 * Map positions are offsets around the destination centre (demo positions).
 */
type Seed = Omit<
  Business,
  "address" | "sample" | "verified" | "hours" | "phone" | "lat" | "lng"
> & { dLat: number; dLng: number };

const seeds: Seed[] = [
  {
    id: "liwa-date-farm",
    code: "DLL-LIW-DATE-0001",
    destination: "liwa",
    type: "farm",
    name: l("Sample Oasis Date Farm", "مزرعة تمور الواحة (نموذج)"),
    description: l(
      "A sample listing for a family date farm. Real farms would show their varieties, harvest season and tasting options here.",
      "قائمة نموذجية لمزرعة تمور عائلية. ستعرض المزارع الحقيقية هنا أصنافها وموسم الحصاد وخيارات التذوق.",
    ),
    products: [
      l("Fresh & dried dates", "تمور طازجة ومجففة"),
      l("Date syrup (dibs)", "دبس التمر"),
      l("Gift boxes", "علب هدايا"),
    ],
    image: img("dates-palm"),
    gallery: [img("dates-crate"), img("dates-harvest")],
    dLat: 0.03,
    dLng: -0.04,
  },
  {
    id: "liwa-honey",
    code: "DLL-LIW-HONY-0002",
    destination: "liwa",
    type: "honey",
    name: l("Sample Desert Honey House", "بيت عسل الصحراء (نموذج)"),
    description: l(
      "A sample listing for a local honey producer. Real producers would describe their hives, floral sources and jar sizes.",
      "قائمة نموذجية لمنتج عسل محلي. سيصف المنتجون الحقيقيون خلاياهم ومصادر الرحيق وأحجام العبوات.",
    ),
    products: [l("Local honey", "عسل محلي"), l("Honeycomb", "شمع العسل"), l("Honey & date spreads", "معجون العسل والتمر")],
    image: img("honey"),
    gallery: [img("dates-crate"), img("coffee-tray")],
    dLat: -0.04,
    dLng: 0.03,
  },
  {
    id: "liwa-majlis",
    code: "DLL-LIW-MAJL-0003",
    destination: "liwa",
    type: "food",
    name: l("Sample Heritage Majlis Café", "مقهى المجلس التراثي (نموذج)"),
    description: l(
      "A sample listing for a traditional café serving gahwa, dates and Emirati bites in a majlis setting.",
      "قائمة نموذجية لمقهى تقليدي يقدّم القهوة والتمر والمأكولات الإماراتية في مجلس.",
    ),
    products: [l("Gahwa & dates", "قهوة وتمر"), l("Karak tea", "شاي كرك"), l("Emirati breakfast", "فطور إماراتي")],
    image: img("coffee-tray"),
    gallery: [img("dallah"), img("coffee-pour")],
    dLat: 0.015,
    dLng: 0.05,
  },
  {
    id: "liwa-camp",
    code: "DLL-LIW-CAMP-0004",
    destination: "liwa",
    type: "experience",
    name: l("Sample Dune Camp Experience", "تجربة مخيم الكثبان (نموذج)"),
    description: l(
      "A sample listing for a desert camp provider offering overnight stays and guided stargazing run by local residents.",
      "قائمة نموذجية لمزوّد مخيم صحراوي يقدّم المبيت ومراقبة النجوم بإدارة سكان محليين.",
    ),
    products: [l("Overnight camp stay", "مبيت في المخيم"), l("Guided stargazing", "مراقبة النجوم مع مرشد"), l("Camp dinner", "عشاء المخيم")],
    image: img("night"),
    gallery: [img("dunes-gold"), img("camel-rest")],
    dLat: -0.08,
    dLng: -0.02,
  },
  {
    id: "liwa-sadu",
    code: "DLL-LIW-CRFT-0005",
    destination: "liwa",
    type: "crafts",
    name: l("Sample Sadu Craft Studio", "مشغل السدو (نموذج)"),
    description: l(
      "A sample listing for a handmade crafts studio. Real studios would present woven goods and demonstrations.",
      "قائمة نموذجية لمشغل حرف يدوية. ستعرض المشاغل الحقيقية منتجات منسوجة وعروضاً حية.",
    ),
    products: [l("Woven goods", "منتجات منسوجة"), l("Handmade gifts", "هدايا يدوية"), l("Weaving demo", "عرض نسج")],
    image: img("crafts"),
    gallery: [img("dallah"), img("fort")],
    dLat: 0.06,
    dLng: -0.01,
  },
  {
    id: "moreeb-tea",
    code: "DLL-MOR-TEAT-0006",
    destination: "tal-moreeb",
    type: "food",
    name: l("Sample Moreeb Tea Tent", "خيمة شاي مرعب (نموذج)"),
    description: l(
      "A sample listing for a roadside tea tent near the dune serving karak, dates and snacks.",
      "قائمة نموذجية لخيمة شاي على الطريق قرب الكثيب تقدّم الكرك والتمر والوجبات الخفيفة.",
    ),
    products: [l("Karak & tea", "كرك وشاي"), l("Dates", "تمر"), l("Light snacks", "وجبات خفيفة")],
    image: img("coffee-pour"),
    gallery: [img("dunes-oman"), img("dallah")],
    dLat: 0.012,
    dLng: -0.03,
  },
  {
    id: "mz-camel-dairy",
    code: "DLL-MZY-CAML-0007",
    destination: "madinat-zayed",
    type: "farm",
    name: l("Sample Camel Dairy Farm", "مزرعة ألبان الإبل (نموذج)"),
    description: l(
      "A sample listing for a family camel farm offering farm visits and camel milk products.",
      "قائمة نموذجية لمزرعة إبل عائلية تقدّم الزيارات ومنتجات حليب الإبل.",
    ),
    products: [l("Camel milk", "حليب الإبل"), l("Farm visits", "زيارات المزرعة"), l("Camel-milk sweets", "حلويات حليب الإبل")],
    image: img("camel-herd"),
    gallery: [img("camel-rest"), img("camel-dunes")],
    dLat: 0.03,
    dLng: 0.04,
  },
  {
    id: "mz-bakery",
    code: "DLL-MZY-BAKE-0008",
    destination: "madinat-zayed",
    type: "food",
    name: l("Sample Family Khameer Bakery", "مخبز الخمير العائلي (نموذج)"),
    description: l(
      "A sample listing for a family bakery known (in this demo) for warm khameer bread and Emirati pastries.",
      "قائمة نموذجية لمخبز عائلي يشتهر (في هذا النموذج) بخبز الخمير الساخن والمعجنات الإماراتية.",
    ),
    products: [l("Khameer bread", "خبز الخمير"), l("Luqaimat", "لقيمات"), l("Date pastries", "معجنات التمر")],
    image: img("dallah"),
    gallery: [img("coffee-pour"), img("coffee-tray")],
    dLat: -0.02,
    dLng: -0.03,
  },
  {
    id: "mirfa-fish",
    code: "DLL-MIR-FISH-0009",
    destination: "al-mirfa",
    type: "food",
    name: l("Sample Mirfa Fish Stall", "بسطة أسماك المرفأ (نموذج)"),
    description: l(
      "A sample listing for a harbour-side fish stall selling the day's catch and grilled fish.",
      "قائمة نموذجية لبسطة سمك على الميناء تبيع صيد اليوم والسمك المشوي.",
    ),
    products: [l("Fresh fish", "أسماك طازجة"), l("Grilled fish plates", "أطباق سمك مشوي"), l("Spiced rice", "أرز متبّل")],
    image: img("fish"),
    gallery: [img("dhow-nets"), img("dhow-sky")],
    dLat: -0.015,
    dLng: 0.03,
  },
  {
    id: "mirfa-dhow",
    code: "DLL-MIR-DHOW-0010",
    destination: "al-mirfa",
    type: "experience",
    name: l("Sample Dhow Outing Provider", "مزوّد رحلات المحامل (نموذج)"),
    description: l(
      "A sample listing for a local boat owner offering short traditional boat outings.",
      "قائمة نموذجية لصاحب قارب محلي يقدّم رحلات بحرية تقليدية قصيرة.",
    ),
    products: [l("Boat outings", "رحلات بحرية"), l("Fishing trip", "رحلة صيد"), l("Sunset sail", "إبحار الغروب")],
    image: img("dhow-sky"),
    gallery: [img("dhow-dusk"), img("dhow-nets")],
    dLat: 0.02,
    dLng: -0.025,
  },
  {
    id: "ghayathi-farm-shop",
    code: "DLL-GHY-FARM-0011",
    destination: "ghayathi",
    type: "farm",
    name: l("Sample Ghayathi Farm Shop", "محل مزرعة غياثي (نموذج)"),
    description: l(
      "A sample listing for a farm shop selling seasonal produce and dates directly from the grower.",
      "قائمة نموذجية لمحل مزرعة يبيع المنتجات الموسمية والتمور مباشرة من المزارع.",
    ),
    products: [l("Seasonal produce", "منتجات موسمية"), l("Dates", "تمور"), l("Farm walk", "جولة مزرعة")],
    image: img("dates-harvest"),
    gallery: [img("dates-crate"), img("dates-palm")],
    dLat: 0.02,
    dLng: 0.03,
  },
  {
    id: "sila-family-shop",
    code: "DLL-SIL-SHOP-0012",
    destination: "al-sila",
    type: "shop",
    name: l("Sample Family Shop & Coffee Stop", "محل عائلي ونقطة قهوة (نموذج)"),
    description: l(
      "A sample listing for a family-owned shop that welcomes long-distance travellers with coffee and local snacks.",
      "قائمة نموذجية لمحل عائلي يستقبل المسافرين بالقهوة والوجبات المحلية.",
    ),
    products: [l("Coffee & tea", "قهوة وشاي"), l("Local snacks", "وجبات محلية"), l("Travel supplies", "مستلزمات السفر")],
    image: img("dallah"),
    gallery: [img("coffee-tray"), img("camel-dunes")],
    dLat: -0.01,
    dLng: 0.04,
  },
  {
    id: "jd-seafood-kitchen",
    code: "DLL-JBD-SEAF-0013",
    destination: "jebel-dhanna",
    type: "food",
    name: l("Sample Jebel Dhanna Seafood Kitchen", "مطبخ مأكولات جبل الظنة (نموذج)"),
    description: l(
      "A sample listing for a small seafood kitchen near the beach and ferry jetty.",
      "قائمة نموذجية لمطبخ مأكولات بحرية صغير قرب الشاطئ ورصيف العبّارات.",
    ),
    products: [l("Seafood plates", "أطباق بحرية"), l("Fresh fish", "أسماك طازجة"), l("Takeaway lunch", "غداء جاهز")],
    image: img("fish"),
    gallery: [img("dhow-dusk"), img("dhow-sky")],
    dLat: 0.012,
    dLng: -0.02,
  },
  {
    id: "sby-craft-corner",
    code: "DLL-SBY-CRFT-0014",
    destination: "sir-bani-yas",
    type: "crafts",
    name: l("Sample Island Craft Corner", "ركن حرف الجزيرة (نموذج)"),
    description: l(
      "A sample listing for a craft corner showing how local makers could sell on the island.",
      "قائمة نموذجية لركن حرف يوضح كيف يمكن للحرفيين المحليين البيع على الجزيرة.",
    ),
    products: [l("Handmade crafts", "حرف يدوية"), l("Souvenirs", "تذكارات"), l("Date gifts", "هدايا تمر")],
    image: img("crafts"),
    gallery: [img("oryx"), img("dallah")],
    dLat: 0.015,
    dLng: 0.02,
  },
  {
    id: "delma-pearl-workshop",
    code: "DLL-DLM-PEAR-0015",
    destination: "delma",
    type: "experience",
    name: l("Sample Pearl Heritage Workshop", "ورشة تراث اللؤلؤ (نموذج)"),
    description: l(
      "A sample listing for a heritage workshop where island residents share pearl-diving history.",
      "قائمة نموذجية لورشة تراثية يروي فيها سكان الجزيرة تاريخ الغوص على اللؤلؤ.",
    ),
    products: [l("Heritage talk", "حديث تراثي"), l("Handmade keepsakes", "تذكارات يدوية"), l("Tea & dates", "شاي وتمر")],
    image: img("dhow-dusk"),
    gallery: [img("fort"), img("dhow-nets")],
    dLat: 0.012,
    dLng: -0.015,
  },
  {
    id: "delma-fishing-family",
    code: "DLL-DLM-FISH-0016",
    destination: "delma",
    type: "food",
    name: l("Sample Delma Fishing Family Kitchen", "مطبخ عائلة صيادين دلما (نموذج)"),
    description: l(
      "A sample listing for a fishing family offering home-style island fish dishes.",
      "قائمة نموذجية لعائلة صيادين تقدّم أطباق السمك الجزرية المنزلية.",
    ),
    products: [l("Island fish dishes", "أطباق سمك جزرية"), l("Fresh catch", "صيد طازج"), l("Dates & coffee", "تمر وقهوة")],
    image: img("dhow-nets"),
    gallery: [img("fish"), img("coffee-pour")],
    dLat: -0.015,
    dLng: 0.012,
  },
];

export const businesses: Business[] = seeds.map(({ dLat, dLng, ...b }) => {
  const d = getDestination(b.destination)!;
  return {
    ...b,
    lat: d.lat + dLat,
    lng: d.lng + dLng,
    address: l(
      `Sample listing near ${d.name.en} (demo position — not a real address)`,
      `قائمة نموذجية قرب ${d.name.ar} (موقع تجريبي — ليس عنواناً حقيقياً)`,
    ),
    sample: true,
    verified: false,
    hours: null,
    phone: null,
  };
});

export const getBusiness = (id: string) => businesses.find((b) => b.id === id);
export const getBusinessByCode = (code: string) =>
  businesses.find((b) => b.code.toLowerCase() === code.toLowerCase());
export const businessesFor = (slug: string) =>
  businesses.filter((b) => b.destination === slug);

export const BUSINESS_TYPES: BusinessType[] = [
  "farm",
  "honey",
  "food",
  "crafts",
  "shop",
  "experience",
];
