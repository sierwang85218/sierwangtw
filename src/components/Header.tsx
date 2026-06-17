import { ShoppingBag, Globe, Menu, X, Award } from "lucide-react";
import { useState, useEffect } from "react";

interface HeaderProps {
  lang: "zh" | "en";
  setLang: (lang: "zh" | "en") => void;
  cartCount: number;
  toggleCart: () => void;
}

export default function Header({ lang, setLang, cartCount, toggleCart }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>("home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Simple active section detection
      const sections = ["home", "cis", "mascot", "gallery", "shop", "story", "contact"];
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { id: "home", label: "首頁", labelEn: "Home" },
    { id: "cis", label: "CIS 視覺規範", labelEn: "CIS Guideline" },
    { id: "mascot", label: "吉祥物設定", labelEn: "Mascot Companion" },
    { id: "gallery", label: "作品展示", labelEn: "Gallery" },
    { id: "shop", label: "文創選品", labelEn: "Artifact Shop" },
    { id: "story", label: "品牌哲學", labelEn: "Philosophy" },
    { id: "contact", label: "聯絡我們", labelEn: "Inquire" },
  ];

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        isScrolled
          ? "bg-brand-50/90 backdrop-blur-md border-b border-brand-200/50 py-3 shadow-xs"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Brand Logo & Name */}
        <button
          id="btn-header-logo"
          onClick={() => scrollToSection("home")}
          className="flex items-center gap-3 cursor-pointer group text-left outline-none"
        >
          <div className="relative w-9 h-9 flex items-center justify-center bg-brand-700 text-white rounded-lg transition-transform group-hover:rotate-6">
            <span className="font-display font-bold text-lg select-none tracking-tighter">Z</span>
            <div className="absolute -inset-0.5 bg-accent-emerald rounded-lg opacity-0 group-hover:opacity-20 blur-xs transition-opacity" />
          </div>
          <div>
            <h1 className="font-display font-semibold text-sm tracking-widest text-brand-900 leading-none">
              ZHU VISION
            </h1>
            <p className="text-[9px] font-mono text-zinc-500 uppercase mt-0.5 tracking-wider select-none">
              主視覺物誌 & CIS Studio
            </p>
          </div>
        </button>

        {/* Desktop Navigation Link Groups */}
        <nav className="hidden lg:flex items-center gap-8" id="desktop-nav">
          {menuItems.map((item) => (
            <button
              id={`nav-link-${item.id}`}
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`relative py-1 text-xs font-mono tracking-wider cursor-pointer transition-colors outline-none ${
                activeSection === item.id
                  ? "text-brand-900 font-medium"
                  : "text-zinc-500 hover:text-brand-700"
              }`}
            >
              {lang === "zh" ? item.label : item.labelEn}
              {activeSection === item.id && (
                <div className="absolute bottom-0 left-0 w-full h-[1.5px] bg-accent-emerald animate-pulse" />
              )}
            </button>
          ))}
        </nav>

        {/* Controls Panel */}
        <div className="flex items-center gap-4">
          {/* Language Toggle */}
          <button
            id="btn-lang-toggle"
            onClick={() => setLang(lang === "zh" ? "en" : "zh")}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-brand-200 hover:border-zinc-400 bg-white hover:bg-brand-50 text-xs font-mono text-brand-700 cursor-pointer transition-all outline-none"
            aria-label="Toggle language"
          >
            <Globe className="w-3.5 h-3.5 text-zinc-500" />
            <span>{lang === "zh" ? "EN" : "繁中"}</span>
          </button>

          {/* Shopping Bag Button */}
          <button
            id="btn-cart-toggle"
            onClick={toggleCart}
            className="relative p-2.5 rounded-lg border border-brand-200 bg-white hover:bg-brand-50 text-brand-700 hover:text-brand-900 transition-all cursor-pointer outline-none group"
            aria-label="Open Shopping Bag"
          >
            <ShoppingBag className="w-4 h-4 transition-transform group-hover:scale-110" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-5 h-5 flex items-center justify-center bg-accent-emerald text-white text-[9px] font-mono font-bold rounded-full border border-white animate-bounce">
                {cartCount}
              </span>
            )}
          </button>

          {/* Desktop design credit snippet */}
          <div className="hidden xl:flex items-center gap-1 text-[10px] font-mono text-zinc-400 select-none ml-1">
            <Award className="w-3 h-3 text-accent-amber" />
            <span>CIS CERTIFIED</span>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            id="btn-mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2.5 rounded-lg border border-brand-200 bg-white text-zinc-600 hover:text-brand-900 transition-all cursor-pointer outline-none"
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-lg border-b border-brand-200 py-6 px-8 flex flex-col gap-4 shadow-xl z-50 animate-in fade-in slide-in-from-top-4 duration-200" id="mobile-nav">
          {menuItems.map((item) => (
            <button
              id={`nav-link-mobile-${item.id}`}
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`flex items-center justify-between py-2 text-sm font-sans tracking-wide border-b border-brand-100 outline-none text-left ${
                activeSection === item.id
                  ? "text-accent-emerald font-semibold"
                  : "text-zinc-600 hover:text-zinc-900"
              }`}
            >
              <span>{lang === "zh" ? item.label : item.labelEn}</span>
              <span className="text-[10px] font-mono text-zinc-400">{item.id.toUpperCase()}</span>
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
