import { useState } from "react";
import { Sparkles, Cpu, Shield, HelpCircle, Compass } from "lucide-react";

interface MascotSectionProps {
  lang: "zh" | "en";
}

export default function MascotSection({ lang }: MascotSectionProps) {
  const [activeHotspot, setActiveHotspot] = useState<string | null>("core");

  const hotspots = [
    {
      id: "optical",
      top: "18%",
      left: "48%",
      title: "竹生感光眼 (Negative Space Core Sensor)",
      titleEn: "Whitespace Sensory Modulator",
      desc: "配載超快微透鏡，可偵測介面像素密度。當畫面上雜訊過多時會發出微光，自動提示對齊與舒展留白。",
      descEn: "Advanced ocular lens detecting pixel overhead. Pulses softly to warn developers of messy compositions and excessive layout noise."
    },
    {
      id: "core",
      top: "45%",
      left: "52%",
      title: "G調五音共鳴核 (G-Chord Sympathy Core)",
      titleEn: "Acoustic Frequency Pulse Core",
      desc: "內建微型音叉晶片，不間斷釋放 65Hz / 98Hz 禪意五度音頻（即網頁調頻音振來源），守護數位空間的心靈穩定。",
      descEn: "Houses modular pitch-tuning oscillators vibrating continuously at root 65Hz / fifth 98Hz. Directly correlates with the Zen Accord synth."
    },
    {
      id: "claws",
      top: "75%",
      left: "35%",
      title: "精刻向量爪 (Precision Drafting Node)",
      titleEn: "Pixel-Perfect Vector Nodes",
      desc: "其極細爪部可直接與 SVG 貝氏曲線節點、網格基準線直接錨定，將概念極速生成高精準物理打樣格式。",
      descEn: "Microfluidic coordinates linking raw design drafts directly with vector anchor points. Secures 100% compliant physical layouts."
    }
  ];

  const mascotSpecs = [
    { label: "代號名稱 (Mascot Codename)", val: "AETHER / 艾瑟", labelEn: "Codename", valEn: "AETHER" },
    { label: "原生維度 (Origin Dimension)", val: "向量與物理交界界域 (Vector/Physical Borderlands)", labelEn: "Origin", valEn: "Vector-Physical Margins" },
    { label: "核心職能 (Core Authority)", val: "網頁留白看守、情緒色度維護", labelEn: "Core Duty", valEn: "Whitespace Oversight & Tint Stability" },
    { label: "裝備媒介 (Medium Material)", val: "高密度微纖維原色帆布 (Dense Raw Canvas Fibers)", labelEn: "Medium Style", valEn: "Organic Unbleached Raw Canvas" },
  ];

  const traits = [
    { label: "傳統匠人靈性 (Artisanal Karma)", score: 92, color: "bg-accent-emerald" },
    { label: "數位邏輯縝密 (Silicon Grid Order)", score: 87, color: "bg-accent-navy" },
    { label: "空間留白直覺 (Aesthetic Spacing Instinct)", score: 95, color: "bg-accent-amber" },
    { label: "共振聲音調和 (Resonant Sound Harmony)", score: 80, color: "bg-emerald-600" }
  ];

  const traitsEn = [
    { label: "Artisanal Karma", score: 92, color: "bg-accent-emerald" },
    { label: "Silicon Grid Order", score: 87, color: "bg-accent-navy" },
    { label: "Aesthetic Spacing Instinct", score: 95, color: "bg-accent-amber" },
    { label: "Resonant Sound Harmony", score: 80, color: "bg-emerald-600" }
  ];

  return (
    <section id="mascot" className="py-24 bg-brand-50 blueprint-grid relative">
      {/* Absolute coordinates background design element */}
      <div className="absolute top-1/2 left-6 text-[8px] font-mono text-zinc-300 pointer-events-none select-none writing-vertical">
        MASCOT_SPEC // MODEL_AETHER_01 // CO_ORDS: [52.18, 48.45]
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-widest text-accent-emerald font-semibold mb-2">
              SECTION 03 // BRAND COMPANION
            </div>
            <h3 className="font-display font-light text-3xl md:text-4xl text-brand-900 tracking-tight">
              {lang === "zh" ? (
                <>品牌吉祥物 <span className="font-semibold text-brand-900">「艾瑟 AETHER」設定</span></>
              ) : (
                <>Brand Mascot <span className="font-semibold text-brand-900">“AETHER” Setting</span></>
              )}
            </h3>
          </div>
          <p className="max-w-md font-sans text-xs text-zinc-500 leading-relaxed">
            {lang === "zh" ? (
              "「艾瑟」是不受常規束縛的創意靈體，在深墨與矽晶體中孕育而成。作為 ZHU VISION 品牌看守者，它與 AI 一起感知空間留白，引導設計不至落入擁擠紛雜。"
            ) : (
              "AETHER is a physical-cybernetic companion born from deep dark ink and high-grade silicon. Acting as the visual keeper of ZHU VISION, it assists creators in maintaining pixel integrity, preserving spatial balance."
            )}
          </p>
        </div>

        {/* Mascot Detailed Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Column 1: Interactive Mascot Hotspot Image */}
          <div className="lg:col-span-6 relative flex justify-center">
            <div className="relative w-full max-w-sm aspect-[1/1] bg-white rounded-2xl border border-brand-200 p-4 shadow-xl overflow-hidden group">
              <img
                src="https://i.postimg.cc/Cdj1yKxd/1062562-0.jpg"
                alt="ZHU VISION Mascot Character Companion"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-contain rounded-xl transition-transform duration-700 group-hover:scale-102"
              />

              {/* Interactive Hotspot Buttons */}
              {hotspots.map((pt) => {
                const isActive = activeHotspot === pt.id;
                return (
                  <button
                    id={`hotspot-${pt.id}`}
                    key={pt.id}
                    onClick={() => setActiveHotspot(isActive ? null : pt.id)}
                    className="absolute w-5 h-5 rounded-full flex items-center justify-center cursor-pointer group/node transition-all active:scale-95 outline-none"
                    style={{ top: pt.top, left: pt.left }}
                    aria-label={`Show specs for ${pt.id}`}
                  >
                    <span className={`absolute inset-0 rounded-full animate-ping opacity-60 ${isActive ? "bg-accent-emerald" : "bg-accent-amber"}`} />
                    <span className={`absolute -inset-1 rounded-full opacity-30 ${isActive ? "bg-accent-emerald" : "bg-accent-amber"}`} />
                    <span className={`w-3.5 h-3.5 rounded-full border border-white z-10 transition-colors shadow-xs ${isActive ? "bg-accent-emerald" : "bg-accent-amber"}`} />
                  </button>
                );
              })}

              {/* Hover/Active specification card overlay */}
              {activeHotspot && (
                <div className="absolute inset-x-4 bottom-4 p-4 rounded-xl bg-brand-700/95 backdrop-blur-md border border-white/10 text-white min-h-[90px] animate-in fade-in slide-in-from-bottom-2 duration-300">
                  {hotspots.map((pt) => {
                    if (pt.id !== activeHotspot) return null;
                    return (
                      <div key={pt.id} className="font-sans">
                        <div className="flex items-center gap-1.5 text-[10px] font-mono text-accent-emerald mb-1">
                          <Cpu className="w-3.5 h-3.5" />
                          <span>POINT INTERCEPT ACTIVE // {activeHotspot.toUpperCase()}</span>
                        </div>
                        <h4 className="text-xs font-semibold">
                          {lang === "zh" ? pt.title : pt.titleEn}
                        </h4>
                        <p className="text-[10.5px] text-zinc-300 mt-1 leading-relaxed">
                          {lang === "zh" ? pt.desc : pt.descEn}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Column 2: Tech Specs & Personality Indexes */}
          <div className="lg:col-span-6 flex flex-col gap-8">
            {/* Spec Matrix Block */}
            <div className="bg-white p-6 rounded-2xl border border-brand-200">
              <h4 className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 mb-4 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-accent-amber" />
                <span>物理規格明細 // BLUEPRINT MASS PARAMETERS</span>
              </h4>

              <div className="divide-y divide-brand-100 font-sans">
                {mascotSpecs.map((spec, i) => (
                  <div key={i} className="py-3 flex justify-between items-center text-xs">
                    <span className="text-zinc-500 font-medium">
                      {lang === "zh" ? spec.label : spec.labelEn}
                    </span>
                    <span className="text-brand-900 font-mono font-bold">
                      {lang === "zh" ? spec.val : spec.valEn}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Personality Indexes Block */}
            <div className="bg-white p-6 rounded-2xl border border-brand-200">
              <h4 className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 mb-5 flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-accent-emerald" />
                <span>人格與特質指數 // BIO-TRAIT FREQUENCY MATRIX</span>
              </h4>

              <div className="flex flex-col gap-4">
                {(lang === "zh" ? traits : traitsEn).map((t, idx) => (
                  <div key={idx} className="font-sans text-xs">
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-zinc-700 font-semibold">{t.label}</span>
                      <span className="font-mono text-[10px] font-bold text-zinc-800">{t.score}%</span>
                    </div>
                    {/* Gauge bar container */}
                    <div className="w-full h-1.5 rounded-full bg-brand-100 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-1000 ${t.color}`}
                        style={{ width: `${t.score}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Guide micro note */}
            <p className="text-[10px] text-zinc-400 font-mono text-center lg:text-left">
              * CLICK THE FLASHING CIRCLES ON THE CHARACTER CARD TO INSPECT ANATOMICAL HARDWARE DESIGN.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
