import { useState } from "react";
import { Layers, Palette, Columns, Compass, Check } from "lucide-react";

interface CISSectionProps {
  lang: "zh" | "en";
}

export default function CISSection({ lang }: CISSectionProps) {
  const [activeTab, setActiveTab] = useState<"colors" | "grid" | "type">("colors");
  const [copiedColor, setCopiedColor] = useState<string | null>(null);

  const colors = [
    {
      name: "青竹綠 (Algae Jade)",
      hex: "#2FA874",
      cmyk: "71, 10, 68, 1",
      pantone: "7724C",
      role: "主品牌點綴色 (Primary Accent Color)",
      roleEn: "Core Brand Accent and Focal Highlight",
      desc: "代表自然的勃勃生機與科技交接的有機脈動。用於主要行動提示、標語點綴及吉祥物核心能源核心。",
      descEn: "Symbolizes organic vitality and technological synergy. Employed for call-to-actions, slogan underlines, and mascot energy hubs."
    },
    {
      name: "深黑墨炭 (Ink Carbon)",
      hex: "#121316",
      cmyk: "75, 68, 67, 90",
      pantone: "Black 6C",
      role: "高對比底色與主文字 (Solid Base and Body)",
      roleEn: "Dominant Background and Strict Typography Base",
      desc: "如同宣紙上的濃黑墨跡，沉著、高雅。保證了最嚴格的數位介面易讀性，同時建構極高對比的版面層次。",
      descEn: "Evokes raw calligraphic ink on premium handmade paper. Provides stark clarity, commanding layout contrast, and premium focus."
    },
    {
      name: "金赭黃 (Amber Ochre)",
      hex: "#D97706",
      cmyk: "18, 55, 100, 4",
      pantone: "145C",
      role: "副點綴兼系統提示 (Secondary Highlight)",
      roleEn: "Auxiliary Accent and Specialized Tooltips",
      desc: "代表古典匠人在泥土與陽光中淬鍊出的原色。用於提示框框、圖紙標記、與非同步資訊的副點綴色。",
      descEn: "Evokes clay and warm earth tones processed by ancient craftsmen. Employed for vector measurements, drafting lines, and subtle tags."
    },
    {
      name: "雲絲白 (Cloud Silk)",
      hex: "#F9F9FB",
      cmyk: "2, 1, 1, 0",
      pantone: "656C",
      role: "舒適留白畫布 (Spacious Canvas Base)",
      roleEn: "Comfortable Negative Space and Panel Foil",
      desc: "極靜極簡的留白載體，舒緩視覺壓力。使頁面符合 Behance 高階設計名錄的寬闊呼吸感與精細光澤度。",
      descEn: "The clean spatial carrier creating room to breathe, reducing cognitive load and elevating standard container padding."
    }
  ];

  const gridNotes = [
    { title: "版面留白率 (Negative Space)", val: "65% - 70%", desc: "刻意維持的大量空白區，讓品牌視覺能聚焦，不作冗餘的雜資訊遮蓋。" },
    { title: "主要比例規則 (Layout Golden Ratio)", val: "1.618 : 1", desc: "文字欄與展示卡片的寬度比列完全配合黃金分割率，維護物理閱讀慣性。" },
    { title: "網格步長基準 (Grid Step Standard)", val: "8px / 16px Baseline", desc: "所有排版外邊界 (Margin) 與內間距 (Padding) 皆符合 8 點倍率，成就極致和諧的秩序。" }
  ];

  const gridNotesEn = [
    { title: "Negative Space Ratio", val: "65% - 70%", desc: "Deliberate void portions designed to prevent visual clutter and guide the human eye to key visuals." },
    { title: "Golden Grid Ratio", val: "1.618 : 1", desc: "The proportions of core content blocks and column widths mirror the golden section for comfortable scanning." },
    { title: "Spacing Baseline", val: "8px / 16px Increments", desc: "Every component margin and internal padding is aligned strictly with a 8px vertical grid step." }
  ];

  const typographySpecs = [
    { name: "Display Heading", font: "Space Grotesk", weight: "Light / Semi-Bold", usage: "用在超大形象標語及章節首，強調科技藝術張力。" },
    { name: "Main System Body", font: "Inter", weight: "Regular / Medium", usage: "應用於長篇故事、產品描述以及系統按鈕，追求在極致微小字重下的完美刻度。" },
    { name: "Technical Numbers & Codes", font: "JetBrains Mono", weight: "Light", usage: "專屬用於產品定價、圖紙基準標量與座標顯示，打造嚴謹而典雅的設計氛圍。" }
  ];

  const typographySpecsEn = [
    { name: "Display Heading", font: "Space Grotesk", weight: "Light / Semi-Bold", usage: "Used for massive display headings and section numbers to reinforce tech-forward visual energy." },
    { name: "Main System Body", font: "Inter", weight: "Regular / Medium", usage: "Applied on story columns, detailed annotations, and tooltips, ensuring excellent legibility on mobile screens." },
    { name: "Technical Annotations", font: "JetBrains Mono", weight: "Light", usage: "Reserved for pricing systems, coordinate telemetry labels, and metadata blocks, producing a clean blueprint feel." }
  ];

  const handleCopy = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedColor(hex);
    setTimeout(() => setCopiedColor(null), 2000);
  };

  return (
    <section id="cis" className="py-24 bg-white border-y border-brand-200/60 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-widest text-accent-emerald font-semibold mb-2">
              SECTION 02 // CIS SPECIFICATIONS
            </div>
            <h3 className="font-display font-light text-3xl md:text-4xl text-brand-900 tracking-tight">
              {lang === "zh" ? (
                <>品牌 <span className="font-semibold text-brand-900">CIS 規範拆解</span></>
              ) : (
                <>Brand <span className="font-semibold text-brand-900">CIS Blueprint</span></>
              )}
            </h3>
          </div>
          <p className="max-w-md font-sans text-xs text-zinc-500 leading-relaxed">
            {lang === "zh" ? (
              "此處公開完整的 ZHU VISION 設計參數。包含經精密調色後的情緒色彩、黃金對齊格律與多字體排字法配對，確保品牌在數位多維空間的視覺延續。"
            ) : (
              "Dissecting the pixel-perfect metrics of ZHU VISION and ensuring visual consistency. We define exactly how color ratios, typography pairing, and spacing standards scale across physical and digital canvasses."
            )}
          </p>
        </div>

        {/* Outer Tabs Structure */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Side Tab Option Selector */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            <button
              id="tab-cis-colors"
              onClick={() => setActiveTab("colors")}
              className={`flex items-center gap-4 p-4 rounded-xl text-left transition-all duration-300 outline-none cursor-pointer ${
                activeTab === "colors"
                  ? "bg-brand-500 text-white shadow-lg shadow-brand-500/10"
                  : "bg-brand-50 hover:bg-brand-100/70 text-zinc-600"
              }`}
            >
              <Palette className="w-5 h-5 shrink-0" />
              <div>
                <h4 className="text-sm font-sans font-semibold">
                  {lang === "zh" ? "品牌色彩與情绪配對" : "CIS Color Palette"}
                </h4>
                <p className={`text-[10px] font-mono mt-0.5 ${activeTab === "colors" ? "text-zinc-300" : "text-zinc-400"}`}>
                  COLOR RATIOS & PALETTES
                </p>
              </div>
            </button>

            <button
              id="tab-cis-grid"
              onClick={() => setActiveTab("grid")}
              className={`flex items-center gap-4 p-4 rounded-xl text-left transition-all duration-300 outline-none cursor-pointer ${
                activeTab === "grid"
                  ? "bg-brand-500 text-white shadow-lg shadow-brand-500/10"
                  : "bg-brand-50 hover:bg-brand-100/70 text-zinc-600"
              }`}
            >
              <Columns className="w-5 h-5 shrink-0" />
              <div>
                <h4 className="text-sm font-sans font-semibold">
                  {lang === "zh" ? "黃金對齊與留白格律" : "Grid and Layout Spacing"}
                </h4>
                <p className={`text-[10px] font-mono mt-0.5 ${activeTab === "grid" ? "text-zinc-300" : "text-zinc-400"}`}>
                  GOLDEN SHIELD GRIDS (8PX)
                </p>
              </div>
            </button>

            <button
              id="tab-cis-type"
              onClick={() => setActiveTab("type")}
              className={`flex items-center gap-4 p-4 rounded-xl text-left transition-all duration-300 outline-none cursor-pointer ${
                activeTab === "type"
                  ? "bg-brand-500 text-white shadow-lg shadow-brand-500/10"
                  : "bg-brand-50 hover:bg-brand-100/70 text-zinc-600"
              }`}
            >
              <Layers className="w-5 h-5 shrink-0" />
              <div>
                <h4 className="text-sm font-sans font-semibold">
                  {lang === "zh" ? "多字體及層級對決" : "Visual Hierarchy & Typography"}
                </h4>
                <p className={`text-[10px] font-mono mt-0.5 ${activeTab === "type" ? "text-zinc-300" : "text-zinc-400"}`}>
                  FONT SCALE & PAIRINGS
                </p>
              </div>
            </button>

            <div className="mt-6 border-t border-brand-200/60 pt-6 px-2 hidden lg:block">
              <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400">
                ACTIVE CANVAS SOURCE
              </span>
              <p className="text-xs font-sans font-medium mt-1.5 text-zinc-600 leading-relaxed">
                {lang === "zh"
                  ? "主視覺（zhu-shi-jue-CIS）已被解析為品牌核心標章，本章節數據皆由本幅 CIS 圖面內含色差（CIE L*a*b*）精準提煉而成。"
                  : "Our design matrix processes color differentials directly extracted from the uploaded CIS visual canvas and outputs valid brand compliance profiles."}
              </p>
            </div>
          </div>

          {/* Right Side Content Pane */}
          <div className="lg:col-span-8 bg-brand-50/70 rounded-2xl p-6 md:p-8 border border-brand-200/60 min-h-[420px]">
            {activeTab === "colors" && (
              <div className="animate-in fade-in duration-300">
                <div className="flex items-center gap-2 mb-6">
                  <Palette className="w-4.5 h-4.5 text-accent-emerald" />
                  <span className="text-[11px] font-mono uppercase tracking-wider text-brand-900 font-semibold">
                    ESTABLISHED SWATCH ANALYSIS
                  </span>
                </div>
                
                <p className="text-sm text-zinc-600 mb-8 leading-relaxed">
                  {lang === "zh"
                    ? "品牌設計師自 CIS 原始圖面提煉出以下 4 大核心色彩（點擊色卡可將 HEX 複製到剪貼簿）。"
                    : "The design studio has classified 4 primary identifiers representing ZHU VISION's tone. Click any color block to copy its hex code."}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {colors.map((c) => (
                    <button
                      id={`btn-copy-${c.hex.replace("#", "")}`}
                      onClick={() => handleCopy(c.hex)}
                      key={c.hex}
                      className="group flex flex-col items-stretch text-left rounded-xl bg-white p-4 border border-brand-200/60 cursor-pointer transition-all hover:shadow-md hover:border-zinc-300 outline-none"
                    >
                      {/* Swatch color representation */}
                      <div
                        className="w-full h-24 rounded-lg relative overflow-hidden transition-transform duration-300 group-hover:scale-102 flex items-center justify-end p-3"
                        style={{ backgroundColor: c.hex }}
                      >
                        <span className="text-[10px] font-mono px-2 py-0.5 roundedbg-black/60 text-white backdrop-blur-xs select-none">
                          {c.hex}
                        </span>
                      </div>

                      {/* Swatch info */}
                      <div className="mt-4 flex-1">
                        <div className="flex items-center justify-between">
                          <h5 className="text-sm font-sans font-bold text-brand-900">{c.name}</h5>
                          {copiedColor === c.hex ? (
                            <span className="text-[9px] font-mono text-accent-emerald flex items-center gap-1">
                              <Check className="w-3 h-3" /> COPIED
                            </span>
                          ) : (
                            <span className="text-[9px] font-mono text-zinc-400 opacity-0 group-hover:opacity-100 transition-opacity">
                              CLICK TO COPY
                            </span>
                          )}
                        </div>
                        <p className="text-[10px] font-mono text-accent-emerald mt-1 uppercase font-semibold">
                          {lang === "zh" ? c.role : c.roleEn}
                        </p>
                        <p className="text-[11px] text-zinc-500 mt-2 leading-relaxed">
                          {lang === "zh" ? c.desc : c.descEn}
                        </p>
                        <div className="mt-3.5 pt-3 border-t border-brand-100 grid grid-cols-2 gap-2 text-[9px] font-mono text-zinc-400">
                          <div>CMYK: {c.cmyk}</div>
                          <div>PANTONE: {c.pantone}</div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "grid" && (
              <div className="animate-in fade-in duration-300 flex flex-col height-full">
                <div className="flex items-center gap-2 mb-6">
                  <Columns className="w-4.5 h-4.5 text-accent-emerald" />
                  <span className="text-[11px] font-mono uppercase tracking-wider text-brand-900 font-semibold">
                    GRID DIVISION METRICS
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  {(lang === "zh" ? gridNotes : gridNotesEn).map((n, idx) => (
                    <div key={idx} className="bg-white p-5 rounded-xl border border-brand-200/60">
                      <span className="text-[10px] font-mono text-zinc-400 block uppercase mb-1">
                        {n.title}
                      </span>
                      <span className="text-xl font-display font-bold text-accent-emerald block mb-2">
                        {n.val}
                      </span>
                      <p className="text-[11px] text-zinc-500 leading-relaxed">
                        {n.desc}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Grid Visual representation */}
                <div className="relative flex-1 bg-brand-900 text-white rounded-xl p-6 blueprint-grid-dark border border-brand-900/40 font-mono text-xs overflow-hidden">
                  <div className="absolute inset-0 bg-accent-emerald/5 opacity-40 mix-blend-overlay" />
                  <div className="relative z-10 flex flex-col justify-between h-full">
                    <div className="flex justify-between text-[9px] text-zinc-400">
                      <span>SEC_GRID_ACTIVE_MODEL</span>
                      <span>COORD: X=1.618 // Y=1.0</span>
                    </div>

                    {/* Demonstration of alignment lines */}
                    <div className="my-6 md:my-10 flex flex-col gap-3">
                      <div className="flex items-center gap-3">
                        <span className="text-zinc-400 text-[10px] w-12 text-right">LEFT_MAR</span>
                        <div className="flex-1 h-[1.5px] bg-accent-emerald/60 border-dashed border-b" />
                        <span className="text-accent-emerald text-[9px]">COMPLIANT (64PX)</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-zinc-400 text-[10px] w-12 text-right">INNER_PAD</span>
                        <div className="flex-1 h-[1.5px] bg-accent-amber/60 border-dashed border-b" />
                        <span className="text-accent-amber text-[9px]">BALANCED (32PX)</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-zinc-400 text-[10px] w-12 text-right">GUTTER</span>
                        <div className="flex-1 h-[1.5px] bg-accent-emerald/40 border-dashed border-b" />
                        <span className="text-zinc-400 text-[9px]">STAND (24PX)</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[8px] text-zinc-500 pt-3 border-t border-zinc-800">
                      <span>GRID SYNC IN PROGRESS...</span>
                      <span>© 2026 ZHU VISION LAB</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "type" && (
              <div className="animate-in fade-in duration-300">
                <div className="flex items-center gap-2 mb-6">
                  <Layers className="w-4.5 h-4.5 text-accent-emerald" />
                  <span className="text-[11px] font-mono uppercase tracking-wider text-brand-900 font-semibold">
                    TYPOGRAPHIC SCALE SYSTEM
                  </span>
                </div>

                <div className="flex flex-col gap-6">
                  {(lang === "zh" ? typographySpecs : typographySpecsEn).map((spec, index) => (
                    <div key={index} className="bg-white p-5 rounded-xl border border-brand-200/60 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                      <div className="md:col-span-4 border-r-0 md:border-r border-brand-100 pr-4">
                        <span className="text-[10px] font-mono text-zinc-400 block uppercase mb-1">
                          {spec.name}
                        </span>
                        <span className="text-base font-display font-semibold text-brand-900 block">
                          {spec.font}
                        </span>
                        <span className="text-[9px] font-mono text-accent-emerald mt-0.5 block">
                          WEIGHT: {spec.weight}
                        </span>
                      </div>
                      <div className="md:col-span-8 pl-0 md:pl-2">
                        <p className="text-xs text-zinc-500 leading-relaxed mb-3">
                          {spec.usage}
                        </p>
                        {/* Interactive font renderer placeholder */}
                        <div className="p-3 bg-brand-50 rounded-lg text-zinc-700 font-mono text-[11px] overflow-x-auto select-all">
                          {spec.font === "Space Grotesk" && "ABCDEFGHIJKLM nopqrstuvwxyz 1234567890"}
                          {spec.font === "Inter" && "Brand visual aesthetics require comfortable, clean spacing."}
                          {spec.font === "JetBrains Mono" && "CONST WEIGHT = 300; // ADHERING TO GRID"}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        </div>

      </div>
    </section>
  );
}
