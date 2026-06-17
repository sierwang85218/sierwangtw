import { Globe, ArrowUp, Zap, Sparkles } from "lucide-react";

interface FooterProps {
  lang: "zh" | "en";
}

export default function Footer({ lang }: FooterProps) {
  const handleScrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const socialLinks = [
    { label: "Behance", url: "#" },
    { label: "Dribbble", url: "#" },
    { label: "Instagram", url: "#" },
    { label: "Vimeo", url: "#" }
  ];

  return (
    <footer id="main-footer" className="bg-brand-900 text-white py-16 px-6 md:px-12 border-t border-brand-900/40 relative">
      <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row justify-between items-center gap-8 relative z-10">
        
        {/* Left Column: Brand details & specs */}
        <div className="text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2 mb-3 select-none">
            <span className="w-6 h-6 flex items-center justify-center bg-accent-emerald text-white text-xs font-mono font-bold rounded-md">
              Z
            </span>
            <span className="font-display font-medium text-sm tracking-widest text-zinc-200">
              ZHU VISION
            </span>
          </div>
          <p className="text-[10px] font-mono text-zinc-400 max-w-sm leading-relaxed mt-1">
            {lang === "zh"
              ? "© 2026 ZHU VISION 物誌實驗室。版權所有。以 8px 嚴謹網格對準，完美對話矽與靈體。"
              : "© 2026 ZHU VISION Studio Lab. All layout blocks complied with Golden Ratio standards. Assisted by Mascot AETHER."}
          </p>
          <div className="mt-3 flex items-center justify-center md:justify-start gap-3.5 text-[9px] font-mono text-zinc-500">
            <span>NODE_ID: RUN-CLOUDRUN-2026</span>
            <span>GRID: STABLE_V2</span>
          </div>
        </div>

        {/* Middle Column: Social anchors */}
        <div className="flex items-center gap-6 text-xs font-mono tracking-wider">
          {socialLinks.map((sc) => (
            <a
              key={sc.label}
              href={sc.url}
              onClick={(e) => e.preventDefault()}
              className="text-zinc-400 hover:text-white transition-colors"
            >
              {sc.label}
            </a>
          ))}
        </div>

        {/* Right Column: Scroll to top */}
        <div className="flex items-center gap-4">
          <div className="hidden xl:flex items-center gap-1 text-[9px] font-mono text-zinc-400 select-none">
            <Sparkles className="w-3 h-3 text-accent-amber" />
            <span>BEHANCE PORTFOLIO GRADE</span>
          </div>
          
          <button
            id="btn-footer-scrollbar-top"
            onClick={handleScrollTop}
            className="p-3 rounded-full border border-zinc-800 hover:border-zinc-500 bg-zinc-950 text-zinc-400 hover:text-white cursor-pointer transition-all outline-none"
            aria-label="Scroll back to top of brand page"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
}
