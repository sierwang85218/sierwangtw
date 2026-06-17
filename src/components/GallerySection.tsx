import { useState } from "react";
import { Eye, X, Filter, LayoutGrid, Info, Sliders } from "lucide-react";

interface GallerySectionProps {
  lang: "zh" | "en";
}

interface GalleryItem {
  id: string;
  title: string;
  titleEn: string;
  category: "poster" | "cis-spec" | "application";
  imageUrl: string;
  desc: string;
  descEn: string;
  dimensions: string;
  typography: string;
  medium: string;
  year: string;
  hasBlueprint: boolean;
}

export default function GallerySection({ lang }: GallerySectionProps) {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [activeFilter, setActiveFilter] = useState<"all" | "poster" | "cis-spec" | "application">("all");
  const [isBlueprintMode, setIsBlueprintMode] = useState<boolean>(false);

  const galleryData: GalleryItem[] = [
    {
      id: "zhu-cis-01",
      title: "品牌主要視覺 CIS 架構海報",
      titleEn: "Brand Core CIS Architecture Poster",
      category: "cis-spec",
      imageUrl: "https://i.postimg.cc/Thrw8P3L/zhu-shi-jue-CIS-Using-the-uploaded-logo-202606171105.jpg",
      desc: "呈現 ZHU VISION 的根本幾何符號佈局與網律對準。此海報展示了核心標誌在絕對坐標系下的比例構成，為後續產品線建立了穩不可摧的基底。",
      descEn: "Illustrates the fundamental geometric symbol alignments for ZHU VISION. Maps out emblem ratios on an absolute isometric coordinate grid as a master asset.",
      dimensions: "420mm × 594mm (A2 Format)",
      typography: "Space Grotesk + JetBrains Mono",
      medium: "Heavy Cotton Archival Fine Art Giclée",
      year: "2026",
      hasBlueprint: true,
    },
    {
      id: "zhu-kv-02",
      title: "主視覺環境模擬與立體展示圖",
      titleEn: "Key Visual Contextual Application",
      category: "application",
      imageUrl: "https://i.postimg.cc/9zGM3fQw/zhu-shi-jue-CIS-Using-the-uploaded-logo-202606171105-(1).jpg",
      desc: "探討主視覺元素在三維介面、雜誌包裝與信封文件上的空間映射關係。大面積的溫潤留白，在實體紙張與純電子屏幕之間取得了巧妙的和諧平衡點。",
      descEn: "Investigates how spatial identity assets dynamically scale onto physical folders, stationery, and publications. Keeps high contrast ratios active.",
      dimensions: "1200px × 1500px Digital Mockup",
      typography: "Space Grotesk Bold",
      medium: "Spot UV Ink on 400gsm Kraft Paper Mock",
      year: "2026",
      hasBlueprint: true,
    },
    {
      id: "zhu-mascot-01",
      title: "吉祥物「艾瑟」三維空間特徵圖",
      titleEn: "Mascot AETHER Dimension Draft",
      category: "poster",
      imageUrl: "https://i.postimg.cc/Cdj1yKxd/1062562-0.jpg",
      desc: "吉祥物 AETHER 的平面側影與解剖構造。揭示了其頭部感光眼、腹部音振核心以及雙爪如何與網格系統進行硬體錨接，極具科幻美感。",
      descEn: "Orthographic dimensions of Mascot AETHER. Shows structural integration with visual layouts, highlighting the sensory whitespace nodes.",
      dimensions: "297mm × 420mm (A3 Format)",
      typography: "JetBrains Mono Thin",
      medium: "Carbon Screenprint on Raw Hemp Textile",
      year: "2026",
      hasBlueprint: true,
    }
  ];

  const filteredItems = galleryData.filter(
    (item) => activeFilter === "all" || item.category === activeFilter
  );

  return (
    <section id="gallery" className="py-24 bg-white border-b border-brand-200/60 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-widest text-accent-emerald font-semibold mb-2">
              SECTION 04 // IMAGE METRICS & GALLERY
            </div>
            <h3 className="font-display font-light text-3xl md:text-4xl text-brand-900 tracking-tight">
              {lang === "zh" ? (
                <>品牌海報與 <span className="font-semibold text-brand-900">應用展示區</span></>
              ) : (
                <>Plottable Poster <span className="font-semibold text-brand-900">& Applications</span></>
              )}
            </h3>
          </div>

          {/* Filtering buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              id="filter-all"
              onClick={() => setActiveFilter("all")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono tracking-wider cursor-pointer transition-all outline-none ${
                activeFilter === "all" ? "bg-brand-700 text-white" : "bg-brand-50 hover:bg-brand-100 text-zinc-600"
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>{lang === "zh" ? "全部展示" : "ALL"}</span>
            </button>
            <button
              id="filter-cis"
              onClick={() => setActiveFilter("cis-spec")}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono tracking-wider cursor-pointer transition-all outline-none ${
                activeFilter === "cis-spec" ? "bg-brand-700 text-white" : "bg-brand-50 hover:bg-brand-100 text-zinc-600"
              }`}
            >
              <span>{lang === "zh" ? "設計規範" : "CIS SPEC"}</span>
            </button>
            <button
              id="filter-application"
              onClick={() => setActiveFilter("application")}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono tracking-wider cursor-pointer transition-all outline-none ${
                activeFilter === "application" ? "bg-brand-700 text-white" : "bg-brand-50 hover:bg-brand-100 text-zinc-600"
              }`}
            >
              <span>{lang === "zh" ? "實體應用" : "APPLICATIONS"}</span>
            </button>
            <button
              id="filter-poster"
              onClick={() => setActiveFilter("poster")}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono tracking-wider cursor-pointer transition-all outline-none ${
                activeFilter === "poster" ? "bg-brand-700 text-white" : "bg-brand-50 hover:bg-brand-100 text-zinc-600"
              }`}
            >
              <span>{lang === "zh" ? "平面海報" : "POSTERS"}</span>
            </button>
          </div>
        </div>

        {/* Gallery Responsive Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div
              id={`gallery-card-${item.id}`}
              key={item.id}
              className="group relative bg-brand-50 rounded-2xl border border-brand-200 overflow-hidden flex flex-col hover:-translate-y-1 transition-all duration-300 shadow-xs hover:shadow-lg"
            >
              {/* Image box */}
              <div className="relative aspect-[4/5] bg-zinc-950 overflow-hidden w-full border-b border-brand-100 flex items-center justify-center">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Hover zoom cover overlay */}
                <div className="absolute inset-0 bg-brand-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                  <button
                    id={`btn-view-${item.id}`}
                    onClick={() => setSelectedItem(item)}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white text-brand-900 text-xs font-mono font-bold hover:bg-brand-50 shadow-md scale-95 group-hover:scale-100 transition-all cursor-pointer outline-none"
                  >
                    <Eye className="w-4 h-4 text-accent-emerald" />
                    <span>{lang === "zh" ? "放大檢視" : "ZOOM SHEET"}</span>
                  </button>
                </div>

                {/* Year tag */}
                <span className="absolute top-4 right-4 bg-black/65 backdrop-blur-xs text-[9px] font-mono text-zinc-200 px-2 py-0.5 rounded border border-white/15 tracking-wider font-semibold">
                  {item.year}
                </span>

                {/* Category tag */}
                <span className="absolute bottom-4 left-4 bg-accent-emerald/90 text-white text-[8px] font-mono px-2 py-0.5 rounded tracking-widest font-semibold uppercase">
                  {item.category}
                </span>
              </div>

              {/* Text metadata */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="font-sans font-bold text-sm text-brand-900 group-hover:text-accent-emerald transition-colors leading-snug">
                    {lang === "zh" ? item.title : item.titleEn}
                  </h4>
                  <p className="text-[11px] text-zinc-500 mt-2.5 leading-relaxed">
                    {lang === "zh" ? item.desc : item.descEn}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-brand-200/50 flex justify-between items-center text-[9px] font-mono text-zinc-400">
                  <span>DIM: {item.dimensions}</span>
                  <span className="font-bold text-brand-700">{item.typography.split(" + ")[0]}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox / Immersive Fullscreen Zoomer Modal */}
      {selectedItem && (
        <div id="gallery-lightbox" className="fixed inset-0 z-50 bg-brand-900/95 backdrop-blur-md flex items-center justify-center p-4 md:p-8 overflow-y-auto animate-in fade-in duration-300">
          <div className="relative max-w-5xl w-full bg-white rounded-2xl border border-white/10 shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 max-h-[90vh] lg:max-h-[85vh]">
            
            {/* Left Column: Image Canvas Screen */}
            <div className="lg:col-span-7 bg-zinc-950 flex items-center justify-center relative min-h-[300px] lg:min-h-[500px]">
              <img
                src={selectedItem.imageUrl}
                alt={selectedItem.title}
                referrerPolicy="no-referrer"
                loading="eager"
                className="max-h-[75vh] max-w-full object-contain p-2 transition-transform"
              />

              {/* Blueprint path grid helper overlay (can swap states) */}
              {isBlueprintMode && (
                <div className="absolute inset-0 blueprint-grid-dark pointer-events-none">
                  {/* Wireframe coordinates */}
                  <div className="absolute top-1/2 inset-x-0 border-t border-accent-emerald/30 border-dashed" />
                  <div className="absolute left-1/2 inset-y-0 border-l border-accent-emerald/30 border-dashed" />
                  <div className="absolute top-6 left-6 text-[8px] font-mono text-accent-emerald/70">
                    VIEW_SPECTRUM_ID: {selectedItem.id.toUpperCase()}
                  </div>
                  <div className="absolute bottom-6 right-6 text-[8px] font-mono text-accent-amber/70">
                    SENSORY: TRUE // CALIB: ACTIVE
                  </div>
                </div>
              )}

              {/* Blueprint selector trigger */}
              <button
                id="btn-lightbox-toggle-blueprint"
                onClick={() => setIsBlueprintMode(!isBlueprintMode)}
                className={`absolute bottom-4 left-4 flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-[9px] font-mono tracking-widest cursor-pointer hover:scale-102 outline-none transition-all ${
                  isBlueprintMode 
                    ? "bg-accent-emerald border-accent-emerald text-white shadow-md shadow-accent-emerald/10" 
                    : "bg-black/60 border-white/15 text-zinc-300 hover:text-white"
                }`}
              >
                <Sliders className="w-3.5 h-3.5" />
                <span>{isBlueprintMode ? "BLUEPRINT MODE ON" : "ACTIVATE BLUEPRINT GRID"}</span>
              </button>
            </div>

            {/* Right Column: Information Panel */}
            <div className="lg:col-span-5 p-6 md:p-8 bg-brand-50 flex flex-col justify-between overflow-y-auto max-h-[50vh] lg:max-h-full">
              {/* Info content */}
              <div>
                <div className="flex items-center justify-between border-b border-brand-200 pb-4 mb-5">
                  <div className="flex items-center gap-1.5">
                    <Info className="w-4 h-4 text-accent-emerald" />
                    <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
                      SPECS METADATA ARCHIVE
                    </span>
                  </div>
                  {/* Close button */}
                  <button
                    id="btn-lightbox-close"
                    onClick={() => {
                      setSelectedItem(null);
                      setIsBlueprintMode(false);
                    }}
                    className="p-1.5 rounded-lg border border-brand-200 hover:bg-brand-100 text-zinc-500 hover:text-brand-900 bg-white transition-colors cursor-pointer outline-none"
                    aria-label="Close lightbox"
                  >
                    <X className="w-4.5 h-4.5" />
                  </button>
                </div>

                <span className="inline-block bg-accent-emerald/10 border border-accent-emerald/20 text-accent-emerald text-[9px] font-mono px-2 py-0.5 rounded uppercase mb-3">
                  {selectedItem.category}
                </span>

                <h3 className="font-display font-bold text-lg md:text-xl text-brand-900 leading-snug">
                  {lang === "zh" ? selectedItem.title : selectedItem.titleEn}
                </h3>

                <p className="text-xs text-zinc-600 mt-4 leading-relaxed font-sans">
                  {lang === "zh" ? selectedItem.desc : selectedItem.descEn}
                </p>

                {/* Specific items */}
                <div className="mt-6 pt-5 border-t border-brand-200 space-y-3 font-sans text-xs">
                  <div className="flex max-w-full justify-between items-center py-2 border-b border-brand-100">
                    <span className="text-zinc-500 font-medium">輸出尺寸 (Grid Area)</span>
                    <span className="font-mono text-brand-900 font-bold">{selectedItem.dimensions}</span>
                  </div>
                  <div className="flex max-w-full justify-between items-center py-2 border-b border-brand-100">
                    <span className="text-zinc-500 font-medium">推薦字體 (Typography)</span>
                    <span className="font-mono text-brand-900 font-bold">{selectedItem.typography}</span>
                  </div>
                  <div className="flex max-w-full justify-between items-center py-2 border-b border-brand-100">
                    <span className="text-zinc-500 font-medium">媒材媒介 (Physical Base)</span>
                    <span className="text-brand-900 font-bold">{selectedItem.medium}</span>
                  </div>
                  <div className="flex max-w-full justify-between items-center py-2">
                    <span className="text-zinc-500 font-medium">出產年份 (Year Profile)</span>
                    <span className="font-mono text-brand-900 font-bold">{selectedItem.year}</span>
                  </div>
                </div>
              </div>

              {/* Bottom indicator */}
              <div className="border-t border-brand-200 pt-6 mt-8 flex justify-between items-center text-[10px] font-mono text-zinc-500">
                <span>ZHU_CIS_REGISTRY: PASSED</span>
                <span className="text-accent-emerald">SHA256 STABLE</span>
              </div>

            </div>
          </div>
        </div>
      )}

    </section>
  );
}
