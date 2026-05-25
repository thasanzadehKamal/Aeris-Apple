import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Menu, 
  Search, 
  ArrowLeft, 
  Share2, 
  Bookmark, 
  ShoppingBag, 
  Plus, 
  Minus, 
  Check, 
  Cpu, 
  Camera, 
  Battery, 
  Cable, 
  Monitor, 
  Tv, 
  Smartphone, 
  Watch, 
  Settings, 
  User, 
  Languages, 
  Trash2, 
  X, 
  Play, 
  Leaf, 
  Sparkles,
  BookmarkCheck
} from "lucide-react";
import { 
  productsList, 
  translations, 
  Language, 
  Product, 
  CartItem 
} from "./types";

export default function App() {
  // Application State
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem("aeris_lang");
    return (saved === "en" || saved === "az") ? saved : "az";
  });
  
  const [activeTab, setActiveTab] = useState<"home" | "catalog" | "bag" | "profile">("home");
  const [selectedSubPromo, setSelectedSubPromo] = useState<"iphone" | "tv" | "mac" | "watch">("iphone");
  const [selectedProduct, setSelectedProduct] = useState<Product>(productsList[0]); // Default details to iPhone 15 Pro
  const [selectedColorIndex, setSelectedColorIndex] = useState<number>(0);
  
  // Initialize Shopping Bag matching Screen 4 exact mockup values:
  // - iPhone 15 Pro Natural Titanium 256GB - $1099
  // - FineWoven Case Pacific Blue - $59
  const [bagItems, setBagItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem("aeris_bag");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // Fallback below
      }
    }
    
    // Default items
    const defaultIphone = productsList[0]; // iPhone 15 Pro
    const defaultCase = productsList[3]; // FineWoven Case
    
    return [
      {
        id: "default-iphone",
        product: defaultIphone,
        selectedColor: "Natural Titanium",
        selectedHex: "#8c8d8b",
        quantity: 1
      },
      {
        id: "default-case",
        product: defaultCase,
        selectedColor: "Pacific Blue",
        selectedHex: "#2b4053",
        quantity: 1
      }
    ];
  });
  
  // Simulated Interactive UI state
  const [isFaceIdOpen, setIsFaceIdOpen] = useState(false);
  const [faceIdState, setFaceIdState] = useState<"scan" | "verifying" | "success">("scan");
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [bookmarkedProducts, setBookmarkedProducts] = useState<string[]>([]);
  const [faceIdEnabled, setFaceIdEnabled] = useState(true);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem("aeris_lang", lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem("aeris_bag", JSON.stringify(bagItems));
  }, [bagItems]);

  const t = translations[lang];

  // Helper function to trigger elegant custom toasts
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Switch to product detail view
  const viewProductDetails = (product: Product) => {
    setSelectedProduct(product);
    setSelectedColorIndex(0);
    setActiveTab("catalog"); // Details screen is dynamic overlay inside Catalog workspace
    // Scroll window smoothly to details anchor if applicable
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Add Item to Bag
  const addItemToBag = (product: Product, colorName?: string, colorHex?: string) => {
    const itemId = `${product.id}-${colorName || "default"}`;
    
    setBagItems(prev => {
      const existing = prev.find(item => item.id === itemId);
      if (existing) {
        return prev.map(item => 
          item.id === itemId ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, {
        id: itemId,
        product,
        selectedColor: colorName,
        selectedHex: colorHex,
        quantity: 1
      }];
    });

    triggerToast(t.itemAddedToast);
  };

  // Remove or Update count in Bag
  const updateQuantity = (itemId: string, amount: number) => {
    setBagItems(prev => {
      return prev.map(item => {
        if (item.id === itemId) {
          const newQty = item.quantity + amount;
          return newQty > 0 ? { ...item, quantity: newQty } : null;
        }
        return item;
      }).filter((item): item is CartItem => item !== null);
    });
  };

  const removeCartItem = (itemId: string) => {
    setBagItems(prev => prev.filter(item => item.id !== itemId));
  };

  // Bookmark toggler
  const toggleBookmark = (id: string) => {
    setBookmarkedProducts(prev => {
      const active = prev.includes(id);
      if (active) {
        triggerToast(lang === "az" ? "Yaddaşdan silindi" : "Removed from Bookmarks");
        return prev.filter(p => p !== id);
      } else {
        triggerToast(t.savedToBookmarks);
        return [...prev, id];
      }
    });
  };

  // Bag Aggregations
  // Calculate dynamic subtotals. If using the default mockup items, they equal $1099 + $59 = $1158.00 matches Screen 4 exactly!
  const subtotal = bagItems.reduce((acc, item) => {
    // Modify slightly if it's our default mock iPhone 15 Pro, which we marked as $1099 in the screen, to maintain maximum fidelity to Screen 4
    const itemPrice = (item.product.id === "iphone-15-pro" && item.id === "default-iphone") ? 1099 : item.product.price;
    return acc + (itemPrice * item.quantity);
  }, 0);
  
  const estimatedTax = subtotal * 0.07; // ~7% tax multiplier ($81.06 matches $1158 subtotal exactly!)
  const totalAmount = subtotal + estimatedTax;

  // FaceID biometrical check simulator
  const startCheckout = () => {
    if (bagItems.length === 0) {
      triggerToast(lang === "az" ? "Səbətiniz boşdur!" : "Your bag is empty!");
      return;
    }

    if (!faceIdEnabled) {
      // Direct checkout if FaceID is disabled
      triggerToast(lang === "az" ? "Sifarişiniz qəbul edildi!" : "Order placed successfully!");
      setBagItems([]);
      return;
    }

    setIsFaceIdOpen(true);
    setFaceIdState("scan");
    
    // Simulate FaceID processing stages
    setTimeout(() => {
      setFaceIdState("verifying");
      setTimeout(() => {
        setFaceIdState("success");
        setTimeout(() => {
          setIsFaceIdOpen(false);
          setBagItems([]); // Complete checkout clears the bag
          triggerToast(lang === "az" ? "Sifariş tamamlandı! Təşəkkür edirik." : "Purchase completed! Thank you.");
        }, 1500);
      }, 2000);
    }, 1200);
  };

  // Category Icon Map for Bento renderers
  const renderSpecIcon = (iconName: string) => {
    const classes = "w-5 h-5 text-zinc-200";
    switch (iconName) {
      case "cpu": return <Cpu className={classes} />;
      case "camera": return <Camera className={classes} />;
      case "battery": return <Battery className={classes} />;
      case "cable": return <Cable className={classes} />;
      case "shield": return <Sparkles className={classes} />;
      case "recycle": return <Leaf className={classes} />;
      default: return <Cpu className={classes} />;
    }
  };

  // Simulated search list
  const filteredProducts = productsList.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.subtitle.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#0c0c0e] text-[#e2e2e2] flex flex-col font-sans bg-atmosphere antialiased selection:bg-white/10 selection:text-white pb-24 md:pb-12">
      
      {/* BACKGROUND DECORATIVE GLOWS */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-radial from-white/[0.03] to-transparent" />
        {/* Dynamic ambient color glow based on details page or subpromo */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-radial from-[#3b82f6]/5 to-transparent blur-[120px]" />
      </div>

      {/* TOP PROMOTIONAL BANNER / SYSTEM BAR */}
      <div className="relative z-50 bg-[#0e0e11]/90 backdrop-blur-md border-b border-white/5 py-2 px-4 text-center text-[11px] font-mono tracking-wider text-zinc-400">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <span>AerisApple PREMIUM SPACE • CUD 2026</span>
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline">UTC: 2026-05-25 08:01:46</span>
            <span className="text-[#3b82f6] font-semibold animate-pulse">● SECURED</span>
          </div>
        </div>
      </div>

      {/* HEADER / NAVIGATION BAR */}
      <header className="sticky top-0 z-40 bg-[#0c0c0e]/85 backdrop-blur-md border-b border-white/[0.06] transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex justify-between items-center">
          
          {/* Logo */}
          <div 
            onClick={() => { setActiveTab("home"); setSelectedSubPromo("iphone"); }}
            className="font-sans text-xl font-bold tracking-tight text-white cursor-pointer hover:opacity-90 flex items-center gap-2"
          >
            <span className="tracking-widest">{t.logo}</span>
            <span className="text-[10px] bg-white/10 px-1.5 py-0.5 rounded text-zinc-400 font-mono">PRO</span>
          </div>

          {/* Desktop Central Navigation Menu */}
          <nav className="hidden md:flex items-center gap-8 text-[11px] font-medium tracking-widest text-zinc-400">
            <button 
              onClick={() => { setActiveTab("catalog"); setSelectedProduct(productsList[0]); }} 
              className="hover:text-white transition-colors uppercase"
            >
              {t.iphone}
            </button>
            <button 
              onClick={() => { setActiveTab("catalog"); setSelectedProduct(productsList[5]); }} 
              className="hover:text-white transition-colors uppercase"
            >
              {t.mac}
            </button>
            <button 
              onClick={() => { setActiveTab("home"); setSelectedSubPromo("tv"); }} 
              className="hover:text-white transition-colors uppercase"
            >
              {t.tv}
            </button>
            <button 
              onClick={() => { setActiveTab("home"); setSelectedSubPromo("watch"); }} 
              className="hover:text-white transition-colors uppercase"
            >
              {t.watch}
            </button>
            <button 
              onClick={() => { setActiveTab("catalog"); setSelectedProduct(productsList[3]); }} 
              className="hover:text-white transition-colors uppercase"
            >
              {t.accessories}
            </button>
          </nav>

          {/* Utilities & Controls */}
          <div className="flex items-center gap-2">
            
            {/* Azerbaijani / English language selector */}
            <button 
              onClick={() => setLang(l => l === "az" ? "en" : "az")} 
              className="p-2 rounded-full border border-white/5 bg-white/[0.02] hover:bg-white/[0.08] transition-all flex items-center gap-1.5 text-xs text-white"
              title="Change Language"
            >
              <Languages className="w-3.5 h-3.5 text-zinc-400" />
              <span className="font-mono font-semibold uppercase">{lang}</span>
            </button>

            {/* Simulated Search Trigger */}
            <button 
              onClick={() => setIsSearchOpen(true)}
              className="p-2.5 rounded-full hover:bg-white/[0.06] text-zinc-200 transition-colors"
              aria-label="Search"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Desktop Quick Shopping Bag Indicator */}
            <button 
              onClick={() => setActiveTab("bag")}
              className={`relative p-2.5 rounded-full transition-colors ${activeTab === 'bag' ? 'bg-white/10 text-white' : 'hover:bg-white/[0.06] text-zinc-200'}`}
              aria-label="Shopping Bag"
            >
              <ShoppingBag className="w-4 h-4" />
              {bagItems.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#3b82f6] text-[9px] font-mono font-bold text-white flex items-center justify-center">
                  {bagItems.reduce((sum, item) => sum + item.quantity, 0)}
                </span>
              )}
            </button>

          </div>
        </div>
      </header>

      {/* SEARCH OVERLAY */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0c0c0e]/95 backdrop-blur-xl flex flex-col pt-24 px-4"
          >
            <div className="max-w-2xl mx-auto w-full">
              <div className="flex justify-between items-center mb-6">
                <span className="text-sm text-zinc-400 font-medium">Lumina Search Engine</span>
                <button 
                  onClick={() => { setIsSearchOpen(false); setSearchQuery(""); }}
                  className="p-2 bg-white/5 rounded-full text-white hover:bg-white/10"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="relative">
                <input 
                  type="text"
                  placeholder={lang === "az" ? "Məhsul və ya xüsusiyyət axtar..." : "Search products, specs..."}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-12 py-4 text-lg text-white placeholder-zinc-500 focus:outline-none focus:border-[#3b82f6] transition-colors"
                  autoFocus
                />
                <Search className="w-5 h-5 text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2" />
              </div>

              {/* Search results */}
              <div className="mt-8 space-y-4 max-h-[60vh] overflow-y-auto hide-scrollbar">
                {searchQuery && (
                  <>
                    <p className="text-xs text-zinc-500 uppercase tracking-widest px-2 mb-2">
                      {lang === "az" ? `Axtarış nəticələri (${filteredProducts.length})` : `Search results (${filteredProducts.length})`}
                    </p>
                    {filteredProducts.map(p => (
                      <div 
                        key={p.id}
                        onClick={() => {
                          setIsSearchOpen(false);
                          setSearchQuery("");
                          viewProductDetails(p);
                        }}
                        className="flex gap-4 p-3 rounded-xl hover:bg-white/[0.04] border border-transparent hover:border-white/5 transition-all cursor-pointer items-center text-left"
                      >
                        <img src={p.image} alt={p.name} className="w-12 h-12 rounded-lg object-contain bg-zinc-900/40" />
                        <div>
                          <h4 className="font-semibold text-white">{p.name}</h4>
                          <p className="text-xs text-zinc-400">{p.subtitle}</p>
                        </div>
                        <span className="ml-auto font-mono text-xs text-[#3b82f6] font-semibold">${p.price}</span>
                      </div>
                    ))}
                    {filteredProducts.length === 0 && (
                      <p className="text-sm text-zinc-500 p-4 text-center">
                        {lang === "az" ? "Heç bir məhsul tapılmadı." : "No products matching your search."}
                      </p>
                    )}
                  </>
                )}
                {!searchQuery && (
                  <div className="space-y-4">
                    <p className="text-xs text-zinc-500 uppercase tracking-widest px-2">
                      {lang === "az" ? "Populyar axtarışlar" : "Popular searches"}
                    </p>
                    {productsList.map(p => (
                      <button
                        key={p.id}
                        onClick={() => setSearchQuery(p.name)}
                        className="block w-full text-left p-2.5 rounded-lg hover:bg-white/5 text-zinc-300 transition-colors text-sm"
                      >
                        {p.name} — {p.subtitle}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MAIN LAYOUT */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-8 pt-8">
        
        {/* VIEW CONTAINER */}
        <AnimatePresence mode="wait">
          
          {/* TAB 1: HOME WORKSPACE PROMO COOPERATIVE */}
          {activeTab === "home" && (
            <motion.div
              key="home-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="space-y-12"
            >
              
              {/* INTERACTIVE HERO CATEGORY NAV SELECTOR (SELECT BETWEEN ALL 4 FLAGS IMAGES PROMO) */}
              <div className="flex flex-wrap justify-center gap-2 p-1 bg-white/[0.02] border border-white/5 rounded-full max-w-md sm:max-w-xl mx-auto backdrop-blur-md">
                <button 
                  onClick={() => setSelectedSubPromo("iphone")}
                  className={`flex-1 min-w-[80px] text-center px-3 py-2 rounded-full text-xs font-semibold tracking-wide transition-all ${selectedSubPromo === 'iphone' ? 'bg-white text-black shadow-lg scale-100' : 'text-zinc-400 hover:text-white'}`}
                >
                  iPhone 15 Pro
                </button>
                <button 
                  onClick={() => setSelectedSubPromo("tv")}
                  className={`flex-1 min-w-[80px] text-center px-3 py-2 rounded-full text-xs font-semibold tracking-wide transition-all ${selectedSubPromo === 'tv' ? 'bg-white text-black shadow-lg scale-100' : 'text-zinc-400 hover:text-white'}`}
                >
                  Apple TV 4K
                </button>
                <button 
                  onClick={() => setSelectedSubPromo("mac")}
                  className={`flex-1 min-w-[80px] text-center px-3 py-2 rounded-full text-xs font-semibold tracking-wide transition-all ${selectedSubPromo === 'mac' ? 'bg-white text-black shadow-lg scale-100' : 'text-zinc-400 hover:text-white'}`}
                >
                  MacBook Pro
                </button>
                <button 
                  onClick={() => setSelectedSubPromo("watch")}
                  className={`flex-1 min-w-[80px] text-center px-3 py-2 rounded-full text-xs font-semibold tracking-wide transition-all ${selectedSubPromo === 'watch' ? 'bg-white text-black shadow-lg scale-100' : 'text-zinc-400 hover:text-white'}`}
                >
                  Apple Watch
                </button>
              </div>

              {/* SUBPROMO 1: IPHONE 15 PRO FLAGSHIP (Renders Screen 1) */}
              {selectedSubPromo === "iphone" && (
                <div className="space-y-16">
                  
                  {/* HERO BANNER SECTION */}
                  <div className="text-center space-y-4 max-w-3xl mx-auto pt-4">
                    <h1 className="font-sans text-4xl sm:text-6xl font-bold tracking-tight text-white leading-tight">
                      Titanium. <span className="text-zinc-400">So strong. So light. So Pro.</span>
                    </h1>
                    <p className="text-lg text-zinc-400 font-light max-w-2xl mx-auto leading-relaxed">
                      The new iPhone 15 Pro, forged in aerospace-grade titanium. Featuring the groundbreaking A17 Pro chip and a customizable Action button.
                    </p>
                    
                    <div className="flex justify-center gap-4 pt-4">
                      <button 
                        onClick={() => {
                          const product = productsList[0];
                          viewProductDetails(product);
                        }}
                        className="bg-white text-black font-semibold text-xs uppercase tracking-widest px-8 py-3.5 rounded-full hover:scale-105 active:scale-95 transition-all shadow-md"
                      >
                        {t.preOrder}
                      </button>
                      <button 
                        onClick={() => {
                          const product = productsList[0];
                          viewProductDetails(product);
                        }}
                        className="glass-panel border border-white/10 text-white font-semibold text-xs uppercase tracking-widest px-8 py-3.5 rounded-full hover:bg-white/10 transition-colors"
                      >
                        {t.learnMore}
                      </button>
                    </div>
                  </div>

                  {/* PREMIUM HERO IMAGE */}
                  <div className="relative w-full max-w-5xl mx-auto aspect-video rounded-2xl overflow-hidden glass-panel flex items-center justify-center group cursor-pointer border border-white/10">
                    <img 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCajeXtl-pAsi0RF50WyCGuoF3xPEL-uhc_TIfD4m6Y0j0rbP5d35WLIgJ_Y6-PTROnavmzCyBn10i9a12PnNnpyTRB3-55vZl4ASzy6B8qE3EnDIbG7TGZRvOhyP2iz9SfDmfuyqGxrMXG0cmvPp9BZh_x4LFD6ZMnZRr8bsx_OBu8MaKXEfKhX8JWsLhOfBoNz4UFVts3KVtnE0W2lK6tQArvPBdmObRXMKr-R0PorC4lwN8zaiVau9d_QgHei-_W51O7OXGpY7SB" 
                      alt="iPhone 15 Pro Titanium floating" 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent pointer-events-none" />
                    
                    {/* Inner glowing details */}
                    <div className="absolute bottom-6 left-6 flex items-center gap-3">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-xs font-mono text-zinc-300 font-semibold tracking-wider">AerisApple LIVE RENDER</span>
                    </div>
                  </div>

                  {/* BENTO GRID OF COOPERATIVE HARDWARE KEYPOINTS */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 max-w-5xl mx-auto">
                    
                    {/* A17 Pro Chip Card (Col 8) */}
                    <div className="md:col-span-8 glass-panel rounded-2xl p-8 flex flex-col justify-between min-h-[380px] relative overflow-hidden group border border-white/5 hover:border-white/10 transition-all">
                      <div className="z-10 max-w-md space-y-2">
                        <span className="text-[10px] font-mono tracking-widest text-[#3b82f6] font-bold uppercase">FLAGSHIP CHIP</span>
                        <h2 className="text-2xl font-bold text-white tracking-tight">A17 Pro chip.</h2>
                        <p className="text-sm text-zinc-400 font-light leading-relaxed">
                          A monster win for gaming. Next-level performance with hardware-accelerated ray tracing supporting AAA titles natively.
                        </p>
                      </div>

                      <div className="absolute right-0 bottom-0 w-2/3 h-2/3 translate-x-4 translate-y-4 opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500">
                        <img 
                          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDKSj-1vM0tBmaHNbITaZgJUHB4ImS_XSmyTJDrxixoxwZMbNvA9l37bTujrBQSpEVW1wAdaeYd51y4NbJ3SrwTzl9T4psofV2-ZQty70hH4BbCfUFJb95iw4C0BcAJDbGXTMKozBzIRBDgAhiGykbusreMOcZFNj63k4OrjAJ0ud9HyVAgTRAaBSgyodvO0boT8_KT6ZyfXO5XEGQCHoTXK57Mux-5dFCSE0974Nad3dDg0UtAp-DPpFc7rCERh98G1ZjgjneZEl28" 
                          alt="A17 Pro Silicon" 
                          className="w-full h-full object-contain mix-blend-screen"
                        />
                      </div>
                    </div>

                    {/* Action Button Card (Col 4) */}
                    <div className="md:col-span-4 glass-panel rounded-2xl p-8 flex flex-col justify-between min-h-[380px] relative overflow-hidden border border-white/5 hover:border-white/10 transition-all group">
                      <div className="z-10 space-y-2">
                        <span className="text-[10px] font-mono tracking-widest text-[#3b82f6] font-bold uppercase">PHYSICAL TOGGLE</span>
                        <h2 className="text-2xl font-bold text-white tracking-tight">Action button.</h2>
                        <p className="text-sm text-zinc-400 font-light leading-relaxed">
                          Fast track to your favorite feature. Simply press and hold to launch Flashlight, Voice Memo, or Shortcuts.
                        </p>
                      </div>

                      <div className="mt-auto py-6 flex justify-center items-center">
                        <motion.div 
                          whileHover={{ scale: 1.1 }}
                          className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center bg-white/5 cursor-pointer backdrop-blur-md relative"
                        >
                          <span className="w-12 h-12 rounded-full absolute bg-[#3b82f6]/10 animate-ping" />
                          <span className="material-symbols-outlined text-white text-2xl">swipe_down</span>
                        </motion.div>
                      </div>
                    </div>

                    {/* Camera system Card (Col 6) */}
                    <div 
                      onClick={() => viewProductDetails(productsList[0])}
                      className="md:col-span-6 glass-panel rounded-2xl p-8 flex flex-col justify-center items-center text-center min-h-[260px] cursor-pointer hover:bg-white/[0.05] border border-white/5 transition-all group"
                    >
                      <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-4 text-white group-hover:scale-110 transition-transform">
                        <Camera className="w-6 h-6 text-zinc-200" />
                      </div>
                      <h3 className="text-xl font-bold text-white">Pro camera system.</h3>
                      <p className="text-sm text-zinc-400 mt-2 font-light max-w-sm">
                        Multiple focal lengths. 48MP main sensor. 5x optical zoom on telephoto.
                      </p>
                    </div>

                    {/* USB-C connectivity Card (Col 6) */}
                    <div 
                      onClick={() => viewProductDetails(productsList[0])}
                      className="md:col-span-6 glass-panel rounded-2xl p-8 flex flex-col justify-center items-center text-center min-h-[260px] cursor-pointer hover:bg-white/[0.05] border border-white/5 transition-all group"
                    >
                      <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-4 text-white group-hover:scale-110 transition-transform">
                        <Cable className="w-6 h-6 text-zinc-200" />
                      </div>
                      <h3 className="text-xl font-bold text-white">USB-C connectivity.</h3>
                      <p className="text-sm text-zinc-400 mt-2 font-light max-w-sm">
                        Universal standards. Fast protocol up to 20x speedier operations and backups.
                      </p>
                    </div>

                  </div>

                </div>
              )}

              {/* SUBPROMO 2: APPLE TV 4K (Renders Screen 5) */}
              {selectedSubPromo === "tv" && (
                <div className="space-y-16">
                  
                  {/* HERO BANNER SECTION */}
                  <div className="relative w-full rounded-2xl overflow-hidden min-h-[600px] flex items-center justify-center p-6 border border-white/10">
                    
                    {/* Background Apple TV box */}
                    <div 
                      className="absolute inset-0 w-full h-full bg-cover bg-center opacity-40 mix-blend-lighten pointer-events-none" 
                      style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuD108FQgX-vUhp7ZP83THV2ZiMSjGHeLnWGa0TKmI-kE5hqMJY63XY9tF63mlOqJ5iwz-2B9wPgqJYNXZ1vyuZGptxAdX-6EZkc2l6ATaWlxQgopQIIDIyAEdQ4M92Hsohd7aGtxeZEqp6N6BeeSqlkaE26s1PkPTtbaMLZcXPYeSomEqmQKFHrBfxsc4kPGfkIAhcExP-h4_Odd1CfDsOQU7QzaHGLSD5iZOOepSoD9flRmyMhYwWmAHWO63GrhI_pfKz2emZ6M0Xd')` }}
                    />
                    
                    {/* Dark overlay for text contrast */}
                    <div className="absolute inset-0 bg-gradient-to-b from-[#0c0c0e]/80 via-[#0c0c0e]/40 to-[#0c0c0e]/95 pointer-events-none" />

                    {/* Overlay Glass Block */}
                    <div className="relative z-10 max-w-2xl bg-[#0c0c0e]/70 backdrop-blur-xl border border-white/10 rounded-2xl p-8 sm:p-12 text-center space-y-6">
                      <span className="text-[10px] font-mono tracking-widest text-[#3b82f6] font-bold uppercase">CINEMA AT HOME</span>
                      <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white font-sans">
                        {t.appleTvTitle}
                      </h1>
                      <p className="text-base text-zinc-400 font-light leading-relaxed">
                        {t.appleTvSubtitle}
                      </p>

                      <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2">
                        <button 
                          onClick={() => addItemToBag(productsList[4])}
                          className="bg-white text-black font-semibold text-xs uppercase tracking-widest px-8 py-3.5 rounded-full hover:scale-105 active:scale-95 transition-all"
                        >
                          {t.addToBag}
                        </button>
                        <button 
                          onClick={() => triggerToast(t.learnMore)}
                          className="glass-panel text-white font-semibold text-xs uppercase tracking-widest px-8 py-3.5 rounded-full hover:bg-white/10 transition-colors"
                        >
                          {t.learnMore}
                        </button>
                      </div>
                    </div>

                  </div>

                  {/* BENTO GRID SPEC CARDS */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 max-w-5xl mx-auto">
                    
                    {/* Cinematic Experience Card */}
                    <div className="md:col-span-8 bg-[#1f1f23]/40 rounded-2xl border border-white/5 overflow-hidden relative group min-h-[380px] p-8 flex flex-col justify-end">
                      <div 
                        className="absolute inset-0 bg-cover bg-center opacity-60 transition-transform duration-1000 group-hover:scale-105"
                        style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuACD4mN7oZSn-iBokFry6BkxmmoZAxbh7nghgKP0Q_1mw1Ow3zJOJk5mYAuczjoOZ1YudKQ-9HH6DhMH9CkEZdwAE3TsxdfyIQaPesLiw_Dwc8k1UoHfm2nbPMrXHk50aGq0QS8maYFLQuecT2Ly6m1puXedL6frsj0zbXjW5ai-q5Sl9eGCLR9fgzvfC_ShSAalNjYkTunmPvncby2Cf-QrltDCAY0Z1jHWxUKMMVFbMUwfq8bgzc68GNT7PVp2KRSH9TtBQiocNz8')` }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent pointer-events-none" />
                      
                      <div className="relative z-10 space-y-2">
                        <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur border border-white/10 flex items-center justify-center mb-2 text-white">
                          <Play className="w-4 h-4 text-white" />
                        </div>
                        <h2 className="text-2xl font-bold text-white">{t.tvBento1Title}</h2>
                        <p className="text-sm text-zinc-300 font-light max-w-lg leading-relaxed">
                          {t.tvBento1Desc}
                        </p>
                      </div>
                    </div>

                    {/* A15 Chip Card */}
                    <div className="md:col-span-4 bg-white/[0.02] border border-white/5 rounded-2xl p-8 flex flex-col justify-between min-h-[380px] relative overflow-hidden group">
                      <div className="space-y-4">
                        <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-2 text-white">
                          <Cpu className="w-4 h-4 text-zinc-200" />
                        </div>
                        <h2 className="text-xl font-bold text-white">{t.tvBento2Title}</h2>
                        <p className="text-sm text-zinc-400 font-light leading-relaxed">
                          {t.tvBento2Desc}
                        </p>
                      </div>

                      <div className="mt-8">
                        <span className="font-sans font-black text-6xl text-white opacity-10 tracking-widest block select-none">A15</span>
                      </div>
                    </div>

                    {/* Smart Home Hub Card */}
                    <div className="md:col-span-12 glass-panel border border-white/5 rounded-2xl p-8 sm:p-12 flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
                      <div className="flex-1 space-y-4">
                        <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white">
                          <span className="material-symbols-outlined text-white">home_iot_device</span>
                        </div>
                        <h2 className="text-2xl font-bold text-white">{t.tvBento3Title}</h2>
                        <p className="text-sm text-zinc-400 font-light leading-relaxed">
                          {t.tvBento3Desc}
                        </p>
                      </div>

                      <div className="flex-1 w-full h-[320px] rounded-xl overflow-hidden border border-white/10 relative">
                        <div 
                          className="absolute inset-0 bg-cover bg-center opacity-70"
                          style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBOJBBOLFsdM5Yuy_b4ZIL2F2B_4Lgg-j99l2RqbDphGn8RXdyYsy0VnB4L0Vs8zjtjsacjHosFSB-EQoRZ6a8-QUqYSIfXeTuI9PK8sv5yyX55rIOwqYQ1Vl1JJRPTNkS7jA4kCtZSYpxpztGOxhyqeLMZ_f-RnWngysUZ_lul6zraqtc2W6UJ5USPsw4XzSyVSTYmaXukGURK03t_WURQD9OMzXfuZaUNYrFqNwhsEcfeFQO2tBGwD5YzPuZ3e0ce8sO5bPF64DX6')` }}
                        />
                        <div className="absolute inset-0 bg-black/20 backdrop-blur-[2px]" />
                      </div>
                    </div>

                  </div>

                </div>
              )}

              {/* SUBPROMO 3: MACBOOK PRO (Renders Screen 6) */}
              {selectedSubPromo === "mac" && (
                <div className="space-y-16">
                  
                  {/* HERO BANNER SECTION */}
                  <div className="relative w-full min-h-[580px] rounded-2xl overflow-hidden flex flex-col justify-end items-center p-8 sm:p-12 border border-white/10 bg-[#0c0c0e]">
                    
                    {/* Floating MacBook Pro */}
                    <div 
                      className="absolute inset-0 w-full h-full bg-cover bg-center pointer-events-none pb-24 scale-[0.8] sm:scale-100" 
                      style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDJ5QJDzBzG8zEZYsqV7e-131SMgSE8FuPiK3eocUneimbES5xgSDuUFWvYTUyY9Y-w9zYuma4M8gI_mzml1Ip42-5TLJ-zZlPZ8JftJX7w2TVwt8TNVdV5CtzOOhZEQCf1HZtpFRx4_MLTWpekJCo7gCVyjj5-UAPqqFfEJPdS9F253WWqX2s54RSwK7XdfaUcDERwj4F6zJog_HSLEDFtU131NSsZp2efzbUBapqOUp7FP7R_fhBDTRvPi33j2VQPXZRI3qzcrwhq')` }}
                    />

                    {/* Gradient backing details */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent pointer-events-none" />

                    {/* Centered Overlay */}
                    <div className="relative z-10 flex flex-col items-center text-center gap-3">
                      <span className="text-[10px] font-mono tracking-widest text-[#3b82f6] font-bold uppercase">{t.macHeroTag}</span>
                      <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">MacBook Pro</h2>
                      <p className="text-base text-zinc-400 font-light max-w-xl mx-auto leading-relaxed">
                        Space Black. Insanely powerful. Re-engineered from the inside out and featuring the ultra efficient revolutionary M3 Max chip.
                      </p>
                      
                      <div className="flex gap-4 pt-4">
                        <button 
                          onClick={() => addItemToBag(productsList[5])}
                          className="bg-white text-black font-semibold text-xs uppercase tracking-widest px-8 py-3.5 rounded-full hover:scale-105 active:scale-95 transition-all"
                        >
                          {t.buyNow}
                        </button>
                        <button 
                          onClick={() => viewProductDetails(productsList[5])}
                          className="glass-panel text-white font-semibold text-xs uppercase tracking-widest px-8 py-3.5 rounded-full hover:bg-white/10 transition-colors"
                        >
                          {t.learnMore}
                        </button>
                      </div>
                    </div>

                  </div>

                  {/* SPECIFICATION BENTO GRID */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 max-w-5xl mx-auto">
                    
                    {/* M3 Process core Card */}
                    <div className="md:col-span-8 bg-[#15151a] border border-white/5 rounded-2xl p-8 flex flex-col justify-between min-h-[380px] relative overflow-hidden group">
                      <div 
                        className="absolute right-0 bottom-0 w-2/3 h-full bg-cover bg-left-bottom opacity-50 mix-blend-screen transition-transform duration-700 group-hover:scale-105"
                        style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBx3D5FC8HOKqNDljPhp_srE7dDFXP2oVBccnRhZhnHMQilg3r2IxERgga8hQITOaFKCenYnMM7dwyWTpRPO-yENUUxPguHKeTuU3m4xrH99AVwMS5hCXjp7u9MQkdELWnosl31y1scVv7B2t-CqlguaUZh-qt_9zxAYyuzddeTnD5me6iI_1C2zs3AfK_vQGU3mmZOnmUoZoUk593tPldWshsrdte877WyGmILrhktQYP_UuEdZi0VhTC6jjVJFMnI6QsKcyQ5txGa')` }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent pointer-events-none" />
                      
                      <div className="relative z-10 max-w-sm space-y-4">
                        <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white">
                          <Cpu className="w-4 h-4 text-zinc-100" />
                        </div>
                        <h3 className="text-2xl font-bold text-white leading-snug">{t.macBento1Title}</h3>
                        <p className="text-sm text-zinc-400 font-light leading-relaxed">
                          {t.macBento1Desc}
                        </p>
                      </div>
                    </div>

                    {/* Battery duration Card */}
                    <div className="md:col-span-4 bg-white/[0.02] border border-white/5 rounded-2xl p-8 flex flex-col items-center justify-center text-center min-h-[380px] relative overflow-hidden group">
                      <div className="absolute inset-0 bg-gradient-to-b from-blue-500/[0.03] to-transparent pointer-events-none" />
                      <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-6 text-zinc-300">
                        <Battery className="w-6 h-6 text-[#3b82f6]" />
                      </div>
                      <h3 className="text-3xl font-bold text-white tracking-tight">{t.macBento2Title}</h3>
                      <p className="text-sm text-zinc-400 mt-2 font-light">{t.macBento2Desc}</p>
                    </div>

                    {/* Liquid Retina Display card */}
                    <div className="md:col-span-12 bg-white/[0.01] border border-white/5 rounded-2xl p-8 sm:p-12 flex flex-col md:flex-row items-center gap-8 overflow-hidden">
                      <div className="flex-1 space-y-4 text-left">
                        <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white">
                          <Monitor className="w-5 h-5 text-zinc-200" />
                        </div>
                        <h3 className="text-2xl font-bold text-white">{t.macBento3Title}</h3>
                        <p className="text-sm text-zinc-400 font-light leading-relaxed">
                          {t.macBento3Desc}
                        </p>
                      </div>

                      <div className="flex-1 w-full h-72 rounded-xl overflow-hidden border border-white/10 relative">
                        <div 
                          className="absolute inset-0 bg-cover bg-center"
                          style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuA2M1WSFdgcL2GwieRE7RmZkWO_5-wEVRI7E9wfuTJ6td1mOGGthsIOXrWHHA0L0hYRx4LAatj-caYYhUFcZfvRahGG0iCs_JGL8DdvP1mqhxUwFOdJCHY4LiQ6Cr5i6JAvnrf179sBY0QIOGW_J1SPi9437F3fHvGkfbhqDm6_QkT5wFhrtPYnim_2yRn7tewNo2h77VGzdFvTSpcSKzzxWS0uFBvZN8N0vjuQiKeEDOWYSqA9fHjqngBivR10HIAGVhE1tTdbHRRn')` }}
                        />
                      </div>
                    </div>

                  </div>

                  {/* MACBOOK AIR TEASER SCREEN */}
                  <section className="relative w-full rounded-2xl overflow-hidden flex flex-col md:flex-row items-center border border-white/10 p-8 sm:p-16 gap-12 bg-gradient-to-br from-zinc-950 to-zinc-900 max-w-5xl mx-auto">
                    <div className="flex-1 space-y-4 text-left z-10">
                      <span className="text-[10px] font-mono tracking-widest text-[#3b82f6] font-bold uppercase">{t.macBookAirTag}</span>
                      <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">{t.macBookAirTitle}</h2>
                      <p className="text-sm sm:text-base text-zinc-400 font-light leading-relaxed">
                        {t.macBookAirSubtitle}
                      </p>
                      <div className="pt-2">
                        <button 
                          onClick={() => {
                            // Find and load or view standard mac book details
                            const p = productsList[5]; // Pro for detail demo
                            viewProductDetails(p);
                          }}
                          className="inline-flex items-center gap-1 text-sm font-semibold tracking-wide text-zinc-200 hover:text-white group"
                        >
                          {t.discover} <span className="group-hover:translate-x-1 transition-transform">→</span>
                        </button>
                      </div>
                    </div>

                    <div className="flex-1 w-full flex justify-center z-10">
                      <div 
                        className="w-full h-64 sm:h-80 bg-contain bg-center bg-no-repeat"
                        style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuC5mE2vDmuPjN13bOSAFTi8UoNxRj-1rjVVUlMBlmEOB3hNQWO_ND--m50-Z_UMMMYCD78JIrUm7EekPoV2gE6BMr0xgmlAkPDP23aQTThHX_ZjoeJmvZFNGGqiTJHzVL34v5aftsZsSBn4uM1q1IEE2zgidb-Nej09KEfOodbvz3JM2PDOA5zM-C9eCdrdxQx5RJX37dLwDkjN4GFz4ra14UB5CcmBso0RyPIeEZ7Lv405rdH0nKSM4WhFxd57BtD5JBMZXA5-XksC')` }}
                      />
                    </div>
                  </section>

                </div>
              )}

              {/* SUBPROMO 4: APPLE WATCH (Renders Screen 7) */}
              {selectedSubPromo === "watch" && (
                <div className="space-y-16">
                  
                  {/* HERO BANNER SECTION */}
                  <div className="text-center space-y-4 max-w-3xl mx-auto pt-4">
                    <span className="text-[10px] font-mono tracking-widest text-[#3b82f6] font-bold uppercase">{t.watchHeroTag}</span>
                    <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white leading-tight">
                      {t.watchHeroTitle}
                    </h1>
                    <p className="text-lg text-zinc-400 font-light leading-relaxed max-w-2xl mx-auto">
                      {t.watchHeroSubtitle}
                    </p>
                  </div>

                  {/* WATCH SILHOUETTE FLOATING CENTER IMAGE CAROUSEL */}
                  <div className="relative w-full max-w-5xl mx-auto aspect-video rounded-2xl overflow-hidden bg-white/[0.01] border border-white/5 p-4 flex flex-col justify-end items-center">
                    <div 
                      className="absolute inset-0 bg-contain bg-center bg-no-repeat opacity-90 transition-transform duration-700 hover:scale-[1.02]"
                      style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuCdcCw5TgJPQRGj4PioaAv6LVB4Jgxx8KMZc1GXHnK89aAr_W0o5dy4QZ5YTGox1Mcz2Q1CZuyuRNBeA_Kivwxv6ZfReRr9_p8upWjaUY139JQNriOTkvnl1XI3d-2Pkzf402ukWuAjtzDjqESjD3npL9xBqKyEk_kGRfwKglc9y1eBOgOR2RQd4-moof4QzDo2YC3X5Abjd8GOpfx6UN00k05jLN5nCkRwK0aW3KjrfW4ShZDlyn-P9OjrLEtrt8Hh7TR7da7rANA8')` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent pointer-events-none" />
                  </div>

                  {/* BENTO GRID DETAILS SCANS */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 max-w-5xl mx-auto">
                    
                    {/* Brighter screen (Col 8) */}
                    <div className="md:col-span-8 bg-[#1a1a20]/40 border border-white/5 rounded-2xl overflow-hidden relative group min-h-[380px] p-8 flex flex-col justify-end">
                      <div 
                        className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-screen transition-transform duration-1000 group-hover:scale-105"
                        style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBh5T6Gc8tlzUIzWgIKVaqr6phWgW4vR6EheJP7r7D3bek9ThXWJ-YZ4cu432fpFNJxuS4hbqHniYaB3WnS93emzURORtBFTkSFnABpJctaiAk4Jb95do3zPc4WbLfCdBMvY3-YRG4mJzvljqIj_YKj1bnO1QhNTCNtsBiFbwIUjobDRK_pTrAA19DdlPrMOQwP5c-qbvRKvDT8PatIzEsHOo4UtzMdf5Lp5ZSfNREG9P-fRVw142eAorALqD0dP0X5Vu9lGcQ4tE6c')` }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent pointer-events-none" />
                      
                      <div className="relative z-10 space-y-2">
                        <span className="text-[10px] font-mono text-[#3b82f6] tracking-wider uppercase">SERIES 9 DISPLAY</span>
                        <h2 className="text-2xl font-bold text-white">{t.watchBento1Title}</h2>
                        <p className="text-sm text-zinc-300 font-light max-w-md leading-relaxed">
                          {t.watchBento1Desc}
                        </p>
                      </div>
                    </div>

                    {/* Double Tap Gesture (Col 4) */}
                    <div className="md:col-span-4 bg-white/[0.02] border border-white/5 rounded-2xl p-8 flex flex-col justify-between min-h-[380px] relative overflow-hidden group">
                      <div className="space-y-4">
                        <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white">
                          <span className="material-symbols-outlined text-[#3b82f6] text-xl">swipe_down</span>
                        </div>
                        <h2 className="text-xl font-bold text-white">{t.watchBento2Title}</h2>
                        <p className="text-sm text-zinc-400 font-light leading-relaxed">
                          {t.watchBento2Desc}
                        </p>
                      </div>

                      <div className="absolute bottom-[-10%] right-[-10%] w-56 h-56 bg-[#3b82f6]/5 rounded-full blur-3xl group-hover:bg-[#3b82f6]/10 transition-colors" />
                    </div>

                    {/* Ultra 2 rugged details (Col 6) */}
                    <div className="md:col-span-6 bg-[#1a1a20]/30 border border-white/5 rounded-2xl overflow-hidden relative group min-h-[380px] p-8 flex flex-col justify-end">
                      <div 
                        className="absolute inset-0 bg-cover bg-center opacity-40 transition-transform duration-1000 group-hover:scale-105"
                        style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAtLuJt-1N-Fr6e8WqOmg0EvMMJ94_dkYugRymSQarCFWS7PKrAlKaykyfWv57wew-CFuTwM6FsDfIKrnp-69KLy_hoRKAgt62prGqpN7ZmTF2xNCz_LWhuTzz-Cb32KWxxO-AbaGyVsPydH4IyhkriQ_KOyvi5f7BFMTG2pKu2nxTx0uo5ZebSQneWWhimzPaaDqIpnnRAwU9niztGypWQtRvZey38zA7bfo8y2GZkcU5ScWYmAqtvNbB3DMq05TSCcAkngI8tRuJs')` }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent pointer-events-none" />
                      
                      <div className="relative z-10 space-y-2 text-left">
                        <span className="text-[10px] font-mono text-[#3b82f6] tracking-wider uppercase">ULTRA HIGH-END</span>
                        <h2 className="text-2xl font-bold text-white">{t.watchBento3Title}</h2>
                        <p className="text-sm text-zinc-300 font-light max-w-sm">
                          {t.watchBento3Desc}
                        </p>
                      </div>
                    </div>

                    {/* Carbon Neutral Details (Col 6) */}
                    <div className="md:col-span-6 bg-white/[0.02] border border-white/5 rounded-2xl p-8 flex flex-col items-center justify-center text-center min-h-[380px] relative group">
                      <div className="w-16 h-16 rounded-full bg-emerald-950/20 border border-emerald-500/10 flex items-center justify-center mb-6">
                        <Leaf className="w-7 h-7 text-emerald-400" />
                      </div>
                      <h2 className="text-2xl font-bold text-white">{t.watchBento4Title}</h2>
                      <p className="text-sm text-zinc-400 mt-2 font-light max-w-xs leading-relaxed">
                        {t.watchBento4Desc}
                      </p>
                    </div>

                  </div>

                </div>
              )}

            </motion.div>
          )}

          {/* TAB 2: CATALOG WORKSPACE (Renders Screen 2 + dynamic details page) */}
          {activeTab === "catalog" && (
            <motion.div
              key="catalog-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="space-y-12"
            >
              
              {/* Back to main catalog list sub header if details active */}
              {selectedProduct ? (
                
                /* DETAILED PRODUCT WORKSPACE OVERLAY VIEW (Renders Screen 3 customizable details) */
                <div className="space-y-12">
                  
                  {/* Top Bar with transactional options back and share */}
                  <div className="flex justify-between items-center bg-white/[0.02] p-3 rounded-xl border border-white/5">
                    <button 
                      onClick={() => {
                        // Resets details product to default to exit detail page
                        setSelectedProduct(null as any);
                      }}
                      className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-300 hover:text-white transition-colors"
                    >
                      <ArrowLeft className="w-4 h-4" /> {t.back}
                    </button>
                    
                    <h2 className="text-sm font-semibold text-white tracking-widest uppercase font-mono">
                      {selectedProduct.name}
                    </h2>

                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => triggerToast(`${selectedProduct.name} link shared!`)}
                        className="p-2 bg-white/5 hover:bg-white/10 text-zinc-200 hover:text-white rounded-full transition-all"
                        aria-label={t.share}
                      >
                        <Share2 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => toggleBookmark(selectedProduct.id)}
                        className="p-2 bg-white/5 hover:bg-white/10 rounded-full transition-all text-zinc-200"
                        aria-label="Save"
                      >
                        {bookmarkedProducts.includes(selectedProduct.id) ? (
                          <Check className="w-4 h-4 text-emerald-400" />
                        ) : (
                          <Bookmark className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* TWO-COLUMN DETAILS CANVAS RENDERER */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    
                    {/* LEFT COLUMN: FLOATING MASSIVE IMAGE HERO LAYER WITH DYNAMIC AMBIENT COLOR BACKING */}
                    <div className="lg:col-span-7 flex flex-col justify-center items-center relative min-h-[420px] sm:min-h-[520px] bg-gradient-to-t from-white/[0.01] to-transparent rounded-2xl p-6 border border-white/[0.03]">
                      
                      {/* Atmospheric dynamic glow depending on selected color */}
                      <div 
                        style={{ backgroundColor: selectedProduct.colors?.[selectedColorIndex]?.hex || "#3b82f6" }}
                        className="absolute inset-0 opacity-[0.06] rounded-2xl blur-3xl transition-all duration-1000"
                      />

                      <AnimatePresence mode="wait">
                        <motion.img 
                          key={`${selectedProduct.id}-${selectedColorIndex}`}
                          src={selectedProduct.image} 
                          alt={selectedProduct.name} 
                          initial={{ opacity: 0, scale: 0.94 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.94 }}
                          transition={{ duration: 0.4 }}
                          className="w-[85%] max-w-[340px] h-auto object-contain drop-shadow-[0_25px_50px_rgba(0,0,0,0.85)] z-10 animate-float"
                        />
                      </AnimatePresence>

                      <div className="absolute bottom-4 left-4 flex items-center gap-2 text-[10px] font-mono text-zinc-500">
                        <span>AerisApple OPTICAL SILHOUETTE</span>
                      </div>
                    </div>

                    {/* RIGHT COLUMN: DETAILED CUSTOMIZATION SPECS BENTO & ADD DRAWERS */}
                    <div className="lg:col-span-5 space-y-8 text-left">
                      
                      {/* Name tags and subtitle descriptions */}
                      <div className="space-y-3">
                        {selectedProduct.tag && (
                          <span className="text-[10px] font-mono bg-white/10 text-white font-bold tracking-widest px-2.5 py-1 rounded-sm uppercase">
                            {selectedProduct.tag}
                          </span>
                        )}
                        <h1 className="text-3xl sm:text-4xl font-sans font-extrabold text-white tracking-tight leading-none">
                          {selectedProduct.name}
                        </h1>
                        <p className="text-sm font-semibold tracking-wider text-[#3b82f6] font-mono leading-none">
                          {selectedProduct.subtitle}
                        </p>
                        <p className="text-sm text-zinc-400 font-light leading-relaxed pt-2">
                          {selectedProduct.description}
                        </p>
                      </div>

                      {/* Dynamic Color Selector dots (Screen 3 customizable) */}
                      {selectedProduct.colors && (
                        <div className="bg-[#121217]/50 border border-white/5 rounded-2xl p-6 space-y-3">
                          <span className="text-[10px] font-mono text-zinc-400 font-semibold tracking-wider uppercase block">
                            {t.colorLabel} — {selectedProduct.colors[selectedColorIndex].name}
                          </span>
                          <div className="flex gap-4 pt-1.5">
                            {selectedProduct.colors.map((color, idx) => (
                              <button
                                key={idx}
                                onClick={() => setSelectedColorIndex(idx)}
                                style={{ backgroundColor: color.hex }}
                                className={`w-9 h-9 rounded-full relative focus:outline-none transition-all duration-300 ${idx === selectedColorIndex ? 'ring-2 ring-white ring-offset-4 ring-offset-[#0c0c0e] scale-110 shadow-inner' : 'hover:scale-[1.05]'}`}
                                title={color.name}
                                aria-label={`Select ${color.name}`}
                              >
                                {idx === selectedColorIndex && (
                                  <span className="absolute inset-0 rounded-full border border-black/30 bg-white/10 backdrop-blur-[1px]" />
                                )}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Technical Specs Bento indicators blocks */}
                      <div className="space-y-4">
                        <span className="text-[10px] font-mono text-zinc-400 font-semibold tracking-wider uppercase block">
                          {t.specsLabel}
                        </span>
                        
                        <div className="grid grid-cols-2 gap-4">
                          {selectedProduct.specs.map((spec, i) => (
                            <div 
                              key={i}
                              className="bg-white/[0.02] border border-white/5 rounded-xl p-4 flex flex-col gap-2 hover:bg-white/[0.05] transition-all"
                            >
                              <div className="flex items-center gap-2">
                                {renderSpecIcon(spec.icon)}
                                <span className="text-xs font-mono font-bold text-white tracking-wide">
                                  {spec.value}
                                </span>
                              </div>
                              <div className="space-y-0.5">
                                <span className="text-[10px] text-zinc-400 font-semibold uppercase tracking-wider block">
                                  {spec.label}
                                </span>
                                {spec.description && (
                                  <span className="text-[10px] text-zinc-500 font-light block line-clamp-1">
                                    {spec.description}
                                  </span>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Purchase Action Panel */}
                      <div className="pt-4 border-t border-white/5 flex items-center justify-between gap-6">
                        <div className="space-y-1">
                          <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block">Core retail</span>
                          <span className="text-3xl font-mono font-bold text-white tracking-tight">${selectedProduct.price}</span>
                        </div>
                        
                        <button 
                          onClick={() => addItemToBag(
                            selectedProduct, 
                            selectedProduct.colors?.[selectedColorIndex]?.name,
                            selectedProduct.colors?.[selectedColorIndex]?.hex
                          )}
                          className="flex-1 bg-white text-black font-semibold uppercase text-xs tracking-widest py-4 rounded-xl hover:bg-zinc-100 font-sans shadow-lg hover:scale-[0.98] transition-all flex justify-center items-center gap-2"
                        >
                          <ShoppingBag className="w-4 h-4 text-black" />
                          {t.addToBag}
                        </button>
                      </div>

                    </div>

                  </div>

                </div>

              ) : (

                /* EXPORT MULTIPLE DEVICES DEFAULT CATALOG GRID (Renders Screen 2) */
                <div className="space-y-12 text-center md:text-left pt-4">
                  
                  {/* Category Title description */}
                  <div className="max-w-2xl text-center md:text-left space-y-3">
                    <h1 className="text-4xl sm:text-5xl font-sans font-black tracking-tight text-white leading-none">
                      {t.iphone}
                    </h1>
                    <p className="text-base text-zinc-400 font-light max-w-xl leading-relaxed">
                      Designed for the future. Experience aerospace-grade titanium, surgical stainless steel, and color-infused glass.
                    </p>
                  </div>

                  {/* 3 Columns exact Catalog Listing matches Screen 2 */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
                    
                    {/* Catalog Item 1: iPhone 15 Pro */}
                    <div 
                      onClick={() => viewProductDetails(productsList[0])}
                      className="glass-panel rounded-2xl p-6 flex flex-col items-center group relative overflow-hidden transition-all duration-300 hover:-translate-y-1 cursor-pointer border border-white/5 hover:border-white/12"
                    >
                      <div className="w-full text-center mb-8 z-10 relative">
                        <span className="font-mono text-[9px] font-black uppercase text-amber-500 tracking-widest block mb-1">New</span>
                        <h2 className="text-2xl font-bold tracking-tight text-white font-sans">iPhone 15 Pro</h2>
                        <p className="text-xs text-zinc-400 font-light mt-1 max-w-xs mx-auto">Titanium. So strong. So light. So Pro.</p>
                      </div>

                      <div className="relative w-full h-80 mb-6 flex justify-center items-center z-10 transition-transform duration-500 group-hover:scale-105">
                        <img 
                          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBSxygOV5hSHwVDjStzmqAKClbHAb5nk6xltqpSwdhL8rjAt9WNhv8ENgVGocVbVEIUgMLQYtdjW2FczUO8UYz3qrTj6CsaDd3TJPNvzen651_FopxlWvgCNaheszzP6V8kW0UOmdsl77T8bCk8hSGgG-eNw6MECJ-nWLW_5IdjOqfa1hiGtbDCg689SVomA_wxDAU-WNuYAlM6cDGsYfoEJvuuWnlWkudjsQwVQ1zam6K6-_KrHz-Es6bzb0AF_Ew4ofime6UNrV2X" 
                          alt="iPhone 15 Pro Natural Titanium" 
                          className="object-contain h-full w-auto drop-shadow-[0_20px_40px_rgba(0,0,0,0.8)]"
                        />
                      </div>

                      <div className="w-full flex justify-between items-center mt-auto z-10">
                        <div className="font-mono text-zinc-300 text-sm font-semibold">{t.from} $999</div>
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            viewProductDetails(productsList[0]);
                          }}
                          className="bg-white text-black px-5 py-2.5 rounded-full font-sans text-xs font-semibold tracking-wider hover:scale-95 transition-transform"
                        >
                          {t.buy}
                        </button>
                      </div>
                    </div>

                    {/* Catalog Item 2: iPhone 15 Pink */}
                    <div 
                      onClick={() => viewProductDetails(productsList[1])}
                      className="glass-panel rounded-2xl p-6 flex flex-col items-center group relative overflow-hidden transition-all duration-300 hover:-translate-y-1 cursor-pointer border border-white/5 hover:border-white/12"
                    >
                      <div className="w-full text-center mb-8 z-10 relative">
                        <span className="font-mono text-[9px] font-black uppercase text-amber-500 tracking-widest block mb-1">New</span>
                        <h2 className="text-2xl font-bold tracking-tight text-white font-sans">iPhone 15</h2>
                        <p className="text-xs text-zinc-400 font-light mt-1 max-w-xs mx-auto">New camera. New design. Newphoria.</p>
                      </div>

                      <div className="relative w-full h-80 mb-6 flex justify-center items-center z-10 transition-transform duration-500 group-hover:scale-105">
                        <img 
                          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBsu3sZCFdwb3BcjlU58WaKK7-F-wX5l17hUaPgZ86rcR_n12-au54Je6yJDxSu4ItyGWzNNW2BqXYB9DHLrGXEePEfqyD_Aa6ONmPXqMUo85ZDFKI6Thas7bW_Sy1EE1UdatSoR2tgyFcHaAG01SFgoIyZc8OsfwVSpOfRkJD0UQvKjsaMyXkaLEs-03veso0cLxdH7I2lhE-r-TI02UHGMqkvrJ46cIOPX-Xj-ov16NNX6kxpS15TYnub9DXlshfAxkEhd8T2whMl" 
                          alt="iPhone 15 Pink" 
                          className="object-contain h-full w-auto drop-shadow-[0_20px_40px_rgba(0,0,0,0.8)]"
                        />
                      </div>

                      <div className="w-full flex justify-between items-center mt-auto z-10">
                        <div className="font-mono text-zinc-300 text-sm font-semibold">{t.from} $799</div>
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            viewProductDetails(productsList[1]);
                          }}
                          className="glass-panel border border-white/10 hover:bg-white/10 text-white px-5 py-2.5 rounded-full font-sans text-xs font-semibold tracking-wider hover:scale-95 transition-all"
                        >
                          {t.buy}
                        </button>
                      </div>
                    </div>

                    {/* Catalog Item 3: iPhone SE Black */}
                    <div 
                      onClick={() => viewProductDetails(productsList[2])}
                      className="glass-panel rounded-2xl p-6 flex flex-col items-center group relative overflow-hidden transition-all duration-300 hover:-translate-y-1 cursor-pointer border border-white/5 hover:border-white/12 md:col-span-2 lg:col-span-1"
                    >
                      <div className="w-full text-center mb-8 z-10 relative">
                        <div className="h-[15px] mb-1" /> {/* Layout balancer matches height of tags */}
                        <h2 className="text-2xl font-bold tracking-tight text-white font-sans">iPhone SE</h2>
                        <p className="text-xs text-zinc-400 font-light mt-1 max-w-xs mx-auto">Serious power. Serious value.</p>
                      </div>

                      <div className="relative w-full h-80 mb-6 flex justify-center items-center z-10 transition-transform duration-500 group-hover:scale-105">
                        <img 
                          src="https://lh3.googleusercontent.com/aida-public/AB6AXuC_C8TBGBcKlWHvbwxfaHcSFXEArLbZetVBhD1Sw6JzAdDldLD0SsCwLfkrasD7q_UMQnFZe6Euwj65hU-Ak3zlSv7UQNVYKFLABPSZSk-1v9yieDYkQ-eKExrwA-3FUcAH6f287OuNiN3hhTdulfEs6BYwdL7OvYrIPc_2JwW5o1h98vlDbbHDzlkkRL6g4x3r75HgZh60AkVm5ygQHPeD7kl6n_eisVAQIiLlB7tGQT5vn_ul5lueYkEye2aG-Qvk5KDPq4wdaImS" 
                          alt="iPhone SE Black" 
                          className="object-contain h-full w-auto drop-shadow-[0_20px_40px_rgba(0,0,0,0.8)]"
                        />
                      </div>

                      <div className="w-full flex justify-between items-center mt-auto z-10">
                        <div className="font-mono text-zinc-300 text-sm font-semibold">{t.from} $429</div>
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            viewProductDetails(productsList[2]);
                          }}
                          className="glass-panel border border-white/10 hover:bg-white/10 text-white px-5 py-2.5 rounded-full font-sans text-xs font-semibold tracking-wider hover:scale-95 transition-all"
                        >
                          {t.buy}
                        </button>
                      </div>
                    </div>

                  </div>

                </div>
              )}

            </motion.div>
          )}

          {/* TAB 3: SHOPPING BAG WORKSPACE INTERACTIVE (Renders Screen 4) */}
          {activeTab === "bag" && (
            <motion.div
              key="bag-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="space-y-8"
            >
              
              <div className="max-w-4xl mx-auto text-left">
                <h1 className="text-3xl sm:text-4xl font-sans font-black tracking-tight text-white mb-8">
                  {t.bagTitle}
                </h1>

                {bagItems.length === 0 ? (
                  <div className="glass-panel rounded-2xl p-12 text-center space-y-6">
                    <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto text-zinc-400">
                      <ShoppingBag className="w-7 h-7" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg font-bold text-white">{t.emptyBag}</h3>
                      <p className="text-xs text-zinc-550 max-w-sm mx-auto font-light leading-relaxed">
                        {t.bagDisclaimer}
                      </p>
                    </div>
                    <div>
                      <button 
                        onClick={() => {
                          setActiveTab("catalog");
                          setSelectedProduct(productsList[0]);
                        }}
                        className="bg-white text-black px-6 py-2.5 rounded-full font-sans text-xs font-semibold uppercase tracking-widest"
                      >
                        {lang === "az" ? "Alış-verişə Başla" : "Go Shop"}
                      </button>
                    </div>
                  </div>
                ) : (
                  
                  /* List of responsive items */
                  <div className="flex flex-col lg:flex-row items-start gap-8">
                    
                    {/* Items on left side */}
                    <div className="flex-1 w-full space-y-4">
                      
                      {bagItems.map((item) => {
                        // Keep faithful details to screen, e.g. iPhone 15 Pro Natural Titanium is $1,099 in Bag list, etc.
                        const displayPrice = (item.product.id === "iphone-15-pro" && item.id === "default-iphone") ? 1099 : item.product.price;

                        return (
                          <motion.div 
                            key={item.id}
                            layout
                            className="glass-panel rounded-xl p-4 sm:p-5 flex gap-4 sm:gap-6 items-center border border-white/5 relative group"
                          >
                            
                            {/* Product preview square container */}
                            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg bg-zinc-900/40 border border-white/5 overflow-hidden shrink-0 relative flex items-center justify-center p-2.5">
                              <img 
                                src={item.product.image} 
                                alt={item.product.name} 
                                className="max-w-full max-h-full object-contain mix-blend-lighten filter opacity-90 transition-transform duration-300 group-hover:scale-105" 
                              />
                            </div>

                            {/* Details meta actions */}
                            <div className="flex-1 min-w-0">
                              <div className="flex justify-between items-start gap-2">
                                <h3 className="text-sm sm:text-base font-bold text-white truncate font-sans">
                                  {item.product.name}
                                </h3>
                                
                                <button 
                                  onClick={() => removeCartItem(item.id)}
                                  className="text-zinc-500 hover:text-[#ff4d4f] p-1 rounded-full transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
                                  title="Remove item"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>

                              <p className="text-xs text-zinc-400 mt-0.5 font-light">
                                {item.selectedColor ? `${item.selectedColor}` : item.product.subtitle}
                              </p>

                              <div className="flex items-center justify-between mt-4">
                                <span className="text-base sm:text-lg font-mono font-bold text-white">
                                  ${displayPrice}
                                </span>

                                <div className="flex items-center bg-white/5 border border-white/10 rounded-full py-1 px-3 gap-3.5">
                                  <button 
                                    onClick={() => updateQuantity(item.id, -1)}
                                    className="text-zinc-400 hover:text-white transition-colors"
                                    aria-label="Decrease quantity"
                                  >
                                    <Minus className="w-3 h-3" />
                                  </button>
                                  
                                  <span className="font-mono text-xs font-semibold text-white">
                                    {item.quantity}
                                  </span>

                                  <button 
                                    onClick={() => updateQuantity(item.id, 1)}
                                    className="text-zinc-400 hover:text-white transition-colors"
                                    aria-label="Increase quantity"
                                  >
                                    <Plus className="w-3 h-3" />
                                  </button>
                                </div>
                              </div>
                            </div>

                          </motion.div>
                        );
                      })}

                    </div>

                    {/* Order Summary aggregate card (Screen 4 Layout) */}
                    <div className="w-full lg:w-[340px] shrink-0">
                      <div className="glass-panel border border-white/8 rounded-2xl p-6 space-y-6">
                        <h3 className="text-lg font-bold text-white font-sans">{t.orderSummary}</h3>
                        
                        <div className="space-y-3 pt-1 border-t border-white/5">
                          
                          <div className="flex justify-between text-xs text-zinc-400 font-medium font-mono">
                            <span>{t.subtotal}</span>
                            <span className="text-white font-semibold">${subtotal.toFixed(2)}</span>
                          </div>

                          <div className="flex justify-between text-xs text-zinc-400 font-medium font-mono">
                            <span>{t.shipping}</span>
                            <span className="text-emerald-400 font-semibold uppercase tracking-wider text-[10px]">{t.free}</span>
                          </div>

                          <div className="flex justify-between text-xs text-zinc-400 font-medium font-mono">
                            <span>{t.estimatedTax}</span>
                            <span className="text-white font-semibold">${estimatedTax.toFixed(2)}</span>
                          </div>

                        </div>

                        <div className="border-t border-white/10 pt-4 flex justify-between items-end">
                          <span className="text-sm font-semibold text-white uppercase tracking-widest">{t.total}</span>
                          <span className="text-2xl font-mono font-black text-white">${totalAmount.toFixed(2)}</span>
                        </div>

                        <button 
                          onClick={startCheckout}
                          className="w-full bg-white text-black font-sans text-xs font-semibold uppercase tracking-widest py-4 rounded-xl hover:scale-[0.98] active:scale-[0.95] transition-all cursor-pointer shadow-lg"
                        >
                          {t.checkout}
                        </button>
                      </div>
                    </div>

                  </div>

                )}
              </div>

            </motion.div>
          )}

          {/* TAB 4: PROFILE WORKSPACE */}
          {activeTab === "profile" && (
            <motion.div
              key="profile-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="max-w-2xl mx-auto text-left space-y-8"
            >
              <h1 className="text-3xl font-sans font-black tracking-tight text-white">
                {t.profileTitle}
              </h1>

              {/* Simulated active profile info */}
              <div className="glass-panel rounded-2xl p-6 flex gap-4 sm:gap-6 items-center border border-white/5">
                <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center text-white font-black text-xl tracking-tight">
                  <User className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-white font-sans">
                    {lang === "az" ? "AerisApple Müştərisi" : "AerisApple Guest Customer"}
                  </h3>
                  <p className="text-xs text-zinc-400 font-light mt-0.5">
                    Authorized Space • gameoverataturk3131@gmail.com
                  </p>
                </div>
              </div>

              {/* Simulated details block */}
              <div className="space-y-4">
                <span className="text-[10px] font-mono text-zinc-400 font-semibold tracking-wider uppercase block">
                  {t.settings}
                </span>

                <div className="bg-[#121217]/60 border border-white/5 rounded-2xl p-5 space-y-4">
                  
                  {/* Lang switcher */}
                  <div className="flex justify-between items-center py-2">
                    <div className="space-y-1">
                      <h4 className="text-sm font-semibold text-white">{t.language}</h4>
                      <p className="text-xs text-zinc-500 font-light max-w-sm">Toggle application language</p>
                    </div>
                    
                    <button 
                      onClick={() => setLang(l => l === "az" ? "en" : "az")}
                      className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white rounded-lg text-xs font-mono font-bold tracking-wider uppercase border border-white/5 transition-all"
                    >
                      {lang === "az" ? "English" : "Azeri"}
                    </button>
                  </div>

                  {/* FaceID toggle switch */}
                  <div className="flex justify-between items-center py-2 border-t border-white/5">
                    <div className="space-y-1">
                      <h4 className="text-sm font-semibold text-white">{t.faceIdSecurity}</h4>
                      <p className="text-xs text-zinc-500 font-light max-w-sm">
                        {t.faceIdDesc}
                      </p>
                    </div>

                    <button
                      onClick={() => setFaceIdEnabled(!faceIdEnabled)}
                      className={`relative w-12 h-6 rounded-full transition-colors duration-300 focus:outline-none ${faceIdEnabled ? 'bg-[#3b82f6]' : 'bg-white/5 border border-white/10'}`}
                      role="switch"
                      aria-checked={faceIdEnabled}
                    >
                      <motion.span 
                        layout 
                        className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all`}
                        style={{ left: faceIdEnabled ? '26px' : '4px' }}
                      />
                    </button>
                  </div>

                  {/* Empty Bag Simulation Reset */}
                  <div className="flex justify-between items-center py-2 border-t border-white/5">
                    <div className="space-y-1">
                      <h4 className="text-sm font-semibold text-white">Reset Sandbox Simulation</h4>
                      <p className="text-xs text-zinc-500 font-light max-w-sm">
                        Clears local storage states and restores mockup items to Shopping Bag
                      </p>
                    </div>

                    <button 
                      onClick={() => {
                        localStorage.removeItem("aeris_bag");
                        window.location.reload();
                      }}
                      className="px-4 py-2 bg-[#ff4d4f]/10 hover:bg-[#ff4d4f]/20 text-[#ff4d4f] rounded-lg text-xs font-sans tracking-wide transition-colors font-semibold"
                    >
                      Reset App
                    </button>
                  </div>

                </div>
              </div>

              {/* Order History */}
              <div className="space-y-4">
                <span className="text-[10px] font-mono text-zinc-400 font-semibold tracking-wider uppercase block">
                  {t.orderHistory}
                </span>

                <div className="bg-[#121217]/30 border border-white/5 rounded-2xl p-4 space-y-3 font-mono text-xs">
                  <div className="flex justify-between items-center text-zinc-400 border-b border-white/5 pb-2.5">
                    <span>{t.mockOrder1}</span>
                    <span>$1,239.06</span>
                  </div>
                  <div className="flex justify-between items-center text-zinc-400">
                    <span>{t.mockOrder2}</span>
                    <span>$129.00</span>
                  </div>
                </div>
              </div>

              <div className="text-center text-[10px] font-mono text-zinc-650 tracking-wider">
                <span>{t.developerCredits}</span>
              </div>

            </motion.div>
          )}

        </AnimatePresence>

      </main>

      {/* FOOTER DETAILED MOBILE OPTIMIZED FIXED BOTTOM TABS MENU (Screen exact setup) */}
      <footer className="fixed bottom-0 left-0 w-full z-30 bg-[#0c0c0e]/80 backdrop-blur-xl border-t border-white/5 py-4 px-6 md:hidden">
        <div className="max-w-md mx-auto flex justify-between items-center">
          
          {/* Menu Button 1: Home */}
          <button 
            onClick={() => { setActiveTab("home"); setSelectedProduct(productsList[0]); }}
            className={`flex flex-col items-center justify-center p-3 rounded-full transition-all duration-300 ${activeTab === "home" ? 'bg-white/10 text-white scale-110' : 'text-zinc-500 hover:text-white'}`}
          >
            <Smartphone className="w-5 h-5" />
          </button>

          {/* Menu Button 2: Catalog list */}
          <button 
            onClick={() => { setActiveTab("catalog"); setSelectedProduct(null as any); }}
            className={`flex flex-col items-center justify-center p-3 rounded-full transition-all duration-300 ${activeTab === "catalog" && !selectedProduct ? 'bg-white/10 text-white scale-110' : 'text-zinc-500 hover:text-white'}`}
          >
            <span className="material-symbols-outlined text-xl font-bold">grid_view</span>
          </button>

          {/* Menu Button 3: Interactive Shopping Bag */}
          <button 
            onClick={() => { setActiveTab("bag"); }}
            className={`flex flex-col items-center justify-center p-3 rounded-full transition-all duration-300 relative ${activeTab === "bag" ? 'bg-white/10 text-white scale-110' : 'text-zinc-500 hover:text-white'}`}
          >
            <ShoppingBag className="w-5 h-5" />
            {bagItems.length > 0 && (
              <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-[#3b82f6] text-[8px] font-mono text-white flex items-center justify-center">
                {bagItems.reduce((sum, item) => sum + item.quantity, 0)}
              </span>
            )}
          </button>

          {/* Menu Button 4: Profile settings */}
          <button 
            onClick={() => setActiveTab("profile")}
            className={`flex flex-col items-center justify-center p-3 rounded-full transition-all duration-300 ${activeTab === "profile" ? 'bg-white/10 text-white scale-110' : 'text-zinc-500 hover:text-white'}`}
          >
            <User className="w-5 h-5" />
          </button>

        </div>
      </footer>

      {/* FIXED TOAST SYSTEM */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            className="fixed bottom-24 sm:bottom-12 left-1/2 -translate-x-1/2 z-50 bg-[#121217] text-white border border-white/10 rounded-xl px-5 py-3 shadow-2xl flex items-center gap-2.5 backdrop-blur-md"
          >
            <Check className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-semibold tracking-wide uppercase font-sans">
              {toastMessage}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FACEID SIMULATION SCANNER BIOMETRICS DIALOG (Screen Details FaceID Overlay) */}
      <AnimatePresence>
        {isFaceIdOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-[32px] flex items-center justify-center px-4"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-[#0e0e11] border border-white/10 rounded-2xl max-w-sm w-full p-8 text-center space-y-6 relative overflow-hidden"
            >
              {/* Dynamic ambient background glow */}
              <div className="absolute inset-0 bg-[#3b82f6]/5 pointer-events-none rounded-2xl" />

              <div className="flex justify-center flex-col items-center py-4">
                
                {/* Rotating biometrical radar */}
                <div className="relative w-24 h-24 flex items-center justify-center">
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, ease: "linear", duration: 4 }}
                    className="absolute inset-0 border-2 border-dashed border-[#3b82f6]/30 rounded-full"
                  />
                  {faceIdState === "verifying" && (
                    <motion.div 
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ repeat: Infinity, duration: 1.5 }}
                      className="absolute w-20 h-20 border border-[#3b82f6]/40 rounded-full"
                    />
                  )}
                  
                  {/* Real biometric face grid glyph representation */}
                  {faceIdState === "scan" && (
                    <span className="material-symbols-outlined text-[#3b82f6] font-light text-5xl">faceid</span>
                  )}
                  {faceIdState === "verifying" && (
                    <span className="material-symbols-outlined text-[#3b82f6] text-5xl animate-pulse">lens_blur</span>
                  )}
                  {faceIdState === "success" && (
                    <motion.span 
                      initial={{ scale: 0.5 }}
                      animate={{ scale: 1 }}
                      className="material-symbols-outlined text-emerald-400 text-5xl"
                    >
                      check_circle
                    </motion.span>
                  )}
                </div>

                <div className="space-y-2 mt-6">
                  <h3 className="text-white font-bold text-lg font-sans">
                    {faceIdState === "scan" && (lang === "az" ? "FaceID Avtorizasiyası" : "FaceID Security Authentication")}
                    {faceIdState === "verifying" && t.faceIdVerifying}
                    {faceIdState === "success" && t.faceIdSuccess}
                  </h3>
                  <p className="text-xs text-zinc-400 font-light max-w-xs leading-relaxed">
                    {faceIdState === "scan" && (lang === "az" ? "Radar kamerasından keçmək üçün ekrana tərəf baxın." : "Position your face elegantly forward to scan biometrical keys.")}
                    {faceIdState === "verifying" && (lang === "az" ? "Biometrik verilənlər emal olunur..." : "Verifying secured multi-point encryption models...")}
                    {faceIdState === "success" && (lang === "az" ? "Uğurla təsdiqləndi!" : "Authorized transaction verified successfully!")}
                  </p>
                </div>

              </div>

              {/* Close button during scanner view */}
              {faceIdState === "scan" && (
                <button 
                  onClick={() => setIsFaceIdOpen(false)}
                  className="text-xs text-zinc-500 hover:text-white underline tracking-wider font-mono font-bold uppercase transition"
                >
                  Cancel
                </button>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
