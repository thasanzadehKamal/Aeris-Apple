export interface Product {
  id: string;
  name: string;
  category: "iphone" | "mac" | "tv" | "watch" | "accessory";
  tag?: string;
  subtitle: string;
  description: string;
  price: number;
  image: string;
  colors?: { name: string; hex: string; bgGlow: string; image?: string }[];
  specs: {
    icon: string;
    value: string;
    label: string;
    description?: string;
  }[];
}

export interface CartItem {
  id: string;
  product: Product;
  selectedColor?: string;
  selectedHex?: string;
  quantity: number;
}

export type Language = "az" | "en";

export const translations = {
  az: {
    logo: "AerisApple",
    navHome: "Ana Səhifə",
    navCatalog: "Kataloq",
    navBag: "Səbət",
    navProfile: "Profil",
    
    // Header catalog menu
    mac: "Mac",
    ipad: "iPad",
    iphone: "iPhone",
    watch: "Watch",
    tv: "Apple TV",
    accessories: "Aksesuarlar",
    
    // Product listing
    buy: "Al",
    buyNow: "İndi Al",
    learnMore: "Daha çox öyrən",
    preOrder: "Sifariş et",
    from: "Qiymət:",
    discover: "Kəşf et",
    back: "Geri",
    share: "Paylaş",
    
    // Detail screen
    colorLabel: "RƏNG",
    specsLabel: "Texniki Göstəricilər",
    detailsDescription: "Hər detalda mükəmməllik.",
    addToBag: "Səbətə Əlavə Et",
    savedToBookmarks: "Yadda saxlanıldı",
    
    // Apple TV specific
    appleTvTitle: "Apple TV 4K",
    appleTvSubtitle: "Ən yüksək keyfiyyətli əyləncə təcrübəsi. Siri Pultu ilə hər şey nəzarətinizdədir.",
    tvBento1Title: "4K Kinematik Təcrübə",
    tvBento1Desc: "Dolby Vision və HDR10+ dəstəyi ilə inanılmaz rənglər, kəskin detallar və dərin qara tonlar. Evinizi əsl kinoteatra çevirin.",
    tvBento2Title: "A15 Bionic Çipi",
    tvBento2Desc: "Oyunlar və proqramlar üçün inanılmaz sürət. Hərəkətlər daha axıcı, qrafiklər daha kəskindir.",
    tvBento3Title: "Ağıllı Ev Mərkəzi",
    tvBento3Desc: "Bütün ağıllı ev cihazlarınızı tək bir yerdən idarə edin. Thread və Matter dəstəyi ilə kəsintisiz əlaqə yaradın.",
    
    // MacBook spec specific
    macHeroTag: "YENİ NƏSİL",
    macBookAirTag: "YÜNGÜLLÜK VƏ GÜC",
    macBookAirTitle: "MacBook Air",
    macBookAirSubtitle: "M3 çipi ilə super sürətli. İnanılmaz dərəcədə nazik və yüngül dizaynla istənilən yerə aparmaq üçün yaradılıb.",
    macBento1Title: "M3 Çipinin inanılmaz performansı.",
    macBento1Desc: "Sənayenin ən qabaqcıl 3 nanometrlik texnologiyası ilə yaradılmışdır. Qrafik intensivli tapşırıqları heç vaxt olmadığı kimi idarə edin.",
    macBento2Title: "22 Saata qədər",
    macBento2Desc: "Epik batareya ömrü.",
    macBento3Title: "Liquid Retina XDR displeyi.",
    macBento3Desc: "Ekstremal Dinamik Diapazon, 1000 nit davamlı parlaqlıq və hər bir detalın həyat qazandığı heyrətamiz kontrast nisbəti.",
    
    // Apple Watch specific
    watchHeroTag: "KƏŞF EDİN",
    watchHeroTitle: "Apple Watch Series 9 & Ultra 2",
    watchHeroSubtitle: "Ağıl. Parlaqlıq. Güc. Yüksək səviyyəli aparat mühəndisliyinin və axıcı rəqəmsal mühitlərin kəsişməsi.",
    watchBento1Title: "Daha ağıllı, daha parlaq ekran.",
    watchBento1Desc: "Əvvəlki nəsillərdən iki dəfə daha parlaq, hətta birbaşa günəş işığı altında belə qüsursuz görünür.",
    watchBento2Title: '"İki dəfə toxunuş" jesti.',
    watchBento2Desc: "Ekrana toxunmadan idarə edin. Sadəcə iki barmağınızı birləşdirin.",
    watchBento3Title: "Macəra üçün yaradılıb.",
    watchBento3Desc: "Aerokosmik dərəcəli titan və ən parlaq Apple displeyi ilə hüdudları aşın.",
    watchBento4Title: "Karbon neytral seçimləri.",
    watchBento4Desc: "Məhsullarımızın planetə təsirini azaltmaq üçün atdığımız böyük addım. Gələcək üçün dizayn edilib.",

    // Bag screen
    bagTitle: "Səbət",
    orderSummary: "Sifariş xülasəsi",
    subtotal: "Cəmi",
    shipping: "Çatdırılma",
    free: "Pulsuz",
    estimatedTax: "Təxmini Vergi",
    total: "Yekun",
    checkout: "SİFARİŞİ TAMAMLA",
    emptyBag: "Səbətiniz boşdur.",
    bagDisclaimer: "Təhlükəsiz ödəniş və sürətli çatdırılma mütəxəssislərimiz tərəfindən idarə olunur.",
    
    // Profile screen
    profileTitle: "İstifadəçi Profili",
    profileEnTitle: "User Profile",
    settings: "Sazlamalar",
    language: "Tətbiq dili",
    faceIdSecurity: "FaceID Avtorizasiyası",
    faceIdDesc: "Ödəniş edərkən biometrik FaceID animasiyasını aktiv edin",
    orderHistory: "Sifariş Tarixçəsi",
    mockOrder1: "Sifariş #8491 - Çatdırılıb",
    mockOrder2: "Sifariş #8201 - Çatdırılıb",
    developerCredits: "AerisApple Premium E-Store Platformu • 2026",
    faceIdVerifying: "FaceID ilə yoxlanılır...",
    faceIdSuccess: "Uğurla tamamlandı!",
    itemAddedToast: "Səbətə əlavə olundu!",
  },
  en: {
    logo: "AerisApple",
    navHome: "Home",
    navCatalog: "Catalog",
    navBag: "Bag",
    navProfile: "Profile",
    
    mac: "Mac",
    ipad: "iPad",
    iphone: "iPhone",
    watch: "Watch",
    tv: "Apple TV",
    accessories: "Accessories",
    
    buy: "Buy",
    buyNow: "Buy Now",
    learnMore: "Learn More",
    preOrder: "Pre-order now",
    from: "From",
    discover: "Discover",
    back: "Back",
    share: "Share",
    
    colorLabel: "COLOR",
    specsLabel: "Technical Specifications",
    detailsDescription: "Perfection in every detail.",
    addToBag: "Add to Bag",
    savedToBookmarks: "Saved to Bookmarks",
    
    appleTvTitle: "Apple TV 4K",
    appleTvSubtitle: "The gold standard of television. Control everything with Siri Remote effortlessly.",
    tvBento1Title: "4K Cinematic Experience",
    tvBento1Desc: "Incredibly brilliant colors, sharp details, and deep black levels with Dolby Vision and HDR10+ support. Turn your living room into a theater.",
    tvBento2Title: "A15 Bionic Chip",
    tvBento2Desc: "Vast performance for games and applications. Fluid frame transitions, gorgeous and razor sharp visual graphic rendering.",
    tvBento3Title: "Smart Home Hub",
    tvBento3Desc: "Manage all smart home accessories from one dashboard. Build reliable and highly secure connections with Thread & Matter protocol.",
    
    macHeroTag: "NEW GENERATION",
    macBookAirTag: "LIGHTNESS AND POWER",
    macBookAirTitle: "MacBook Air",
    macBookAirSubtitle: "Incredibly fast with M3 chip. Super thin, ultra light design engineered to follow you everywhere.",
    macBento1Title: "Unparalleled M3 Processor power.",
    macBento1Desc: "Built on industrial-leading 3-nanometer technology. Render heavy graphical operations and gaming faster than ever.",
    macBento2Title: "Up to 22 Hours",
    macBento2Desc: "Epic battery life.",
    macBento3Title: "Liquid Retina XDR Display.",
    macBento3Desc: "Extreme Dynamic Range, 1000 nits sustained brightness, and a high contrast ratio where every single pixel comes directly alive.",
    
    watchHeroTag: "DISCOVER",
    watchHeroTitle: "Apple Watch Series 9 & Ultra 2",
    watchHeroSubtitle: "Intelligence. Brightness. Power. Where industrial high-precision meets a fluid and responsive computing workspace.",
    watchBento1Title: "Smarter, brighter display.",
    watchBento1Desc: "Twice as bright as previous models, engineered to shine even under dynamic direct high sun glare.",
    watchBento2Title: '"Double Tap" gesture control.',
    watchBento2Desc: "Control the interface without touching the screen. Connect your index and thumb fingers twice.",
    watchBento3Title: "Built for Adventure.",
    watchBento3Desc: "Push historical boundaries with aerospace-grade brushed titanium casing and high performance bands.",
    watchBento4Title: "Carbon Neutral options.",
    watchBento4Desc: "A giant footprint reduction step towards neutral climate impact. Beautiful green technology designed elegantly.",

    bagTitle: "Shopping Bag",
    orderSummary: "Order Summary",
    subtotal: "Subtotal",
    shipping: "Shipping",
    free: "Free",
    estimatedTax: "Estimated Tax",
    total: "Total",
    checkout: "CHECK OUT",
    emptyBag: "Your Shopping Bag is empty.",
    bagDisclaimer: "Highly secure transaction handled directly with certified payment gateways.",
    
    profileTitle: "User Profile",
    profileEnTitle: "User Profile",
    settings: "Settings",
    language: "App Language",
    faceIdSecurity: "FaceID Authentication",
    faceIdDesc: "Enable Apple biometrical FaceID simulation during checkout",
    orderHistory: "Order History",
    mockOrder1: "Order #8491 - Delivered",
    mockOrder2: "Order #8201 - Delivered",
    developerCredits: "AerisApple Premium E-Store Platform • 2026",
    faceIdVerifying: "Verifying via FaceID...",
    faceIdSuccess: "Successfully Authenticated!",
    itemAddedToast: "Added to Bag!",
  }
};

export const productsList: Product[] = [
  {
    id: "iphone-15-pro",
    name: "iPhone 15 Pro",
    category: "iphone",
    tag: "NEW",
    subtitle: "Titanium. So strong. So light. So Pro.",
    description: "The first iPhone to feature an aerospace-grade titanium design, using the same alloy as spacecraft sent to Mars.",
    price: 999,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB5d9GIBqGWbnkxgNR6WWvdQF5uCwVA4rma51hpU306wG66fP6MMLT1IAKtxi-nh8ALT1yfamyEoZ5EkXwyIA_ZEvJxaDEmIKx-f14i94t-5wvucK_QJ2RoXhZeS3i8VpGuZvGG4luKVfKvM4H-KBaLqFsxikqy9QySKQz05DAyzVi-klUcU7IjfMAq3l_sN3IqKb-fKGcBIiXfycnB23z-qg9ofTIgL0w8W2y5f0ztnnD3NjKiHXrx7qcWaFMEF3YHb39gXIhDscEJ",
    colors: [
      { name: "Natural Titanium", hex: "#8c8d8b", bgGlow: "rgba(140, 141, 139, 0.2)" },
      { name: "Blue Titanium", hex: "#3d4b56", bgGlow: "rgba(61, 75, 86, 0.2)" },
      { name: "White Titanium", hex: "#f2f1ed", bgGlow: "rgba(242, 241, 237, 0.15)" },
      { name: "Black Titanium", hex: "#2a2a29", bgGlow: "rgba(42, 42, 41, 0.25)" }
    ],
    specs: [
      { icon: "cpu", value: "A17 Pro", label: "Chip", description: "Monster win for gaming" },
      { icon: "camera", value: "48MP", label: "Main Camera", description: "Incredibly detailed optics" },
      { icon: "battery", value: "29 hrs", label: "Video", description: "Video Playback battery life" },
      { icon: "cable", value: "USB-C", label: "USB 3 Speed", description: "Up to 20x faster file transfers" }
    ]
  },
  {
    id: "iphone-15",
    name: "iPhone 15",
    category: "iphone",
    tag: "NEW",
    subtitle: "New camera. New design. Newphoria.",
    description: "Featuring Dynamic Island, a 48MP Main camera, and durable color-infused glass design.",
    price: 799,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBsu3sZCFdwb3BcjlU58WaKK7-F-wX5l17hUaPgZ86rcR_n12-au54Je6yJDxSu4ItyGWzNNW2BqXYB9DHLrGXEePEfqyD_Aa6ONmPXqMUo85ZDFKI6Thas7bW_Sy1EE1UdatSoR2tgyFcHaAG01SFgoIyZc8OsfwVSpOfRkJD0UQvKjsaMyXkaLEs-03veso0cLxdH7I2lhE-r-TI02UHGMqkvrJ46cIOPX-Xj-ov16NNX6kxpS15TYnub9DXlshfAxkEhd8T2whMl",
    colors: [
      { name: "Soft Pink", hex: "#ffd3db", bgGlow: "rgba(255, 211, 219, 0.15)" },
      { name: "Pastel Yellow", hex: "#fff4be", bgGlow: "rgba(255, 244, 190, 0.15)" },
      { name: "Mint Green", hex: "#d0f0db", bgGlow: "rgba(208, 240, 219, 0.15)" },
      { name: "Cobalt Blue", hex: "#cfe5ff", bgGlow: "rgba(207, 229, 255, 0.15)" },
      { name: "Classic Black", hex: "#2c2c2e", bgGlow: "rgba(44, 44, 46, 0.25)" }
    ],
    specs: [
      { icon: "cpu", value: "A16 Bionic", label: "Chip", description: "Proven pro power" },
      { icon: "camera", value: "48MP", label: "Main Camera", description: "Dual-lens high resolution" },
      { icon: "battery", value: "20 hrs", label: "Video", description: "All-day performance" },
      { icon: "cable", value: "USB-C", label: "USB 2 Speed", description: "Universal standard link" }
    ]
  },
  {
    id: "iphone-se",
    name: "iPhone SE",
    category: "iphone",
    subtitle: "Serious power. Serious value.",
    description: "A pocket-friendly powerhouse. Featuring the lightning-fast A15 Bionic chip and a crisp 4.7-inch display.",
    price: 429,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC_C8TBGBcKlWHvbwxfaHcSFXEArLbZetVBhD1Sw6JzAdDldLD0SsCwLfkrasD7q_UMQnFZe6Euwj65hU-Ak3zlSv7UQNVYKFLABPSZSk-1v9yieDYkQ-eKExrwA-3FUcAH6f287OuNiN3hhTdulfEs6BYwdL7OvYrIPc_2JwW5o1h98vlDbbHDzlkkRL6g4x3r75HgZh60AkVm5ygQHPeD7kl6n_eisVAQIiLlB7tGQT5vn_ul5lueYkEye2aG-Qvk5KDPq4wdaImS",
    colors: [
      { name: "Midnight Black", hex: "#1c1c1e", bgGlow: "rgba(28, 28, 30, 0.25)" },
      { name: "Starlight Silver", hex: "#f5f5f7", bgGlow: "rgba(245, 245, 247, 0.15)" },
      { name: "Product Red", hex: "#bf1922", bgGlow: "rgba(191, 25, 34, 0.15)" }
    ],
    specs: [
      { icon: "cpu", value: "A15 Bionic", label: "Chip", description: "Remarkable application speed" },
      { icon: "camera", value: "12MP", label: "Camera", description: "Smart HDR photographic render" },
      { icon: "battery", value: "15 hrs", label: "Video", description: "Compact reliable battery" },
      { icon: "touchid", value: "Touch ID", label: "Security", description: "Home button authorization" }
    ]
  },
  {
    id: "finewoven-case",
    name: "FineWoven Case",
    category: "accessory",
    subtitle: "Pacific Blue",
    description: "Made from durable microtwill, the material has a soft, suede-like feel. It was designed with the planet in mind.",
    price: 59,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCFx5U19XqeQvJWEwBlR8V5is8PUb24OrJVvjbyUpoRMzyJtK8AXw2R8j8D18T1GfwAzL4x5jxSccTttA2wIbFAVdxg7Fy6l-nObnt9ihySsCVMn6RUfw0PttVXy3gKOIPJGW_1XwtdqmapJSwAljYUpQkujOJdPjZwCFGeDthlQwe1VdR7SgsRzQ-kooV8KnM-6Xcm0KP2mPm-kXJB-P6qMFsvqt2rkGCC25ZKPy6XiESERW_Pvqh5sCrJs9ps4Cw_k-xPNdyBkZEO",
    colors: [
      { name: "Pacific Blue", hex: "#2b4053", bgGlow: "rgba(43, 64, 83, 0.2)" },
      { name: "Taupe Brown", hex: "#8c7e74", bgGlow: "rgba(140, 126, 116, 0.2)" },
      { name: "Mulberry Purple", hex: "#523c4a", bgGlow: "rgba(82, 60, 74, 0.2)" },
      { name: "Classic Black", hex: "#1f1f20", bgGlow: "rgba(31, 31, 32, 0.25)" }
    ],
    specs: [
      { icon: "shield", value: "Ultra Safe", label: "Protection", description: "Tested for thousands of drops" },
      { icon: "recycle", value: "68%", label: "Recycled", description: "Post-consumer recycled content" }
    ]
  },
  {
    id: "apple-tv-4k",
    name: "Apple TV 4K",
    category: "tv",
    subtitle: "Ən yüksək keyfiyyətli əyləncə təcrübəsi.",
    description: "The gold standard of television. Control everything with Siri Remote. Powerful, cinematic, and responsive.",
    price: 129,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD108FQgX-vUhp7ZP83THV2ZiMSjGHeLnWGa0TKmI-kE5hqMJY63XY9tF63mlOqJ5iwz-2B9wPgqJYNXZ1vyuZGptxAdX-6EZkc2l6ATaWlxQgopQIIDIyAEdQ4M92Hsohd7aGtxeZEqp6N6BeeSqlkaE26s1PkPTtbaMLZcXPYeSomEqmQKFHrBfxsc4kPGfkIAhcExP-h4_Odd1CfDsOQU7QzaHGLSD5iZOOepSoD9flRmyMhYwWmAHWO63GrhI_pfKz2emZ6M0Xd",
    specs: [
      { icon: "cpu", value: "A15 Bionic", label: "Chip", description: "Fastest TV streaming processing" },
      { icon: "video", value: "4K HDR", label: "Resolution", description: "Dolby Vision and HDR10+ support" },
      { icon: "speaker", value: "Atmos", label: "Audio", description: "Spatial audio cinema experience" }
    ]
  },
  {
    id: "macbook-pro",
    name: "MacBook Pro",
    category: "mac",
    tag: "YENİ",
    subtitle: "Space Black. Insanely powerful with M3 Max.",
    description: "MacBook Pro blasts forward with the M3, M3 Pro, and M3 Max chips. Built on 3-nanometer technology.",
    price: 1599,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDJ5QJDzBzG8zEZYsqV7e-131SMgSE8FuPiK3eocUneimbES5xgSDuUFWvYTUyY9Y-w9zYuma4M8gI_mzml1Ip42-5TLJ-zZlPZ8JftJX7w2TVwt8TNVdV5CtzOOhZEQCf1HZtpFRx4_MLTWpekJCo7gCVyjj5-UAPqqFfEJPdS9F253WWqX2s54RSwK7XdfaUcDERwj4F6zJog_HSLEDFtU131NSsZp2efzbUBapqOUp7FP7R_fhBDTRvPi33j2VQPXZRI3qzcrwhq",
    colors: [
      { name: "Space Black", hex: "#1f2022", bgGlow: "rgba(31, 32, 34, 0.25)" },
      { name: "Silver Metal", hex: "#e3e4e6", bgGlow: "rgba(227, 228, 230, 0.15)" }
    ],
    specs: [
      { icon: "cpu", value: "M3 Max", label: "Processor", description: "Mind-blowing hardware operations" },
      { icon: "battery", value: "22 Hours", label: "Battery", description: "Epic battery lifecycle" },
      { icon: "desktop", value: "Liquid XDR", label: "Display", description: "Extreme contrast and peak brightness" }
    ]
  }
];
