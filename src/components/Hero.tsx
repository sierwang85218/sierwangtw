import { ArrowRight, Compass, ShieldAlert, CheckCircle2, Sliders } from "lucide-react";
import { useState } from "react";

interface HeroProps {
  lang: "zh" | "en";
}

export default function Hero({ lang }: HeroProps) {
  const [showBlueprintLine, setShowBlueprintLine] = useState<boolean>(true);
  const [zoomLevel, setZoomLevel] = useState<"normal" | "inspect">("normal");

  const promoTags = [
    { zh: "IP吉祥物協作", en: "Mascot Guided" },
    { zh: "向量格律布局", en: "Vector Grids" },
    { zh: "物理物誌打樣", en: "Physical Tactility" },
    { zh: "情緒色域配對", en: "Emotion Color Mapping" }
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-16 flex flex-col justify-center blueprint-grid mesh-accent overflow-hidden"
    >
      {/* Decorative vector absolute accents */}
      <div className="absolute top-10 left-10 text-[9px] font-mono text-zinc-300 pointer-events-none select-none writing-vertical uppercase tracking-widest hidden md:block">
        GRID CONFIG // SCALE = 1:2.5 // VER_2026.06
      </div>
      <div className="absolute bottom-10 right-10 text-[9px] font-mono text-zinc-300 pointer-events-none select-none uppercase tracking-widest hidden md:block">
        ZHU CIS DESIGN LAB // PROSPERITY SPEC
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Content Column */}
        <div className="lg:col-span-6 flex flex-col justify-center text-left">
          {/* Tagline Badge */}
          <div className="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-full border border-zinc-200 bg-white/80 backdrop-blur-xs text-[10px] font-mono uppercase tracking-widest text-accent-emerald font-semibold mb-6 shadow-2xs">
            <span className="w-1.5 h-1.5 bg-accent-emerald rounded-full animate-ping" />
            <span>{lang === "zh" ? "CIS 品牌識別系統上市" : "Brand Identity Release"}</span>
          </div>

          {/* Majestic Hero Typography */}
          <h2 className="font-display font-light text-4xl md:text-5xl lg:text-6xl text-brand-900 tracking-tight leading-[1.1] mb-6">
            {lang === "zh" ? (
              <>
                探尋 <span className="font-semibold text-accent-emerald">主視覺</span><br />與硅基靈魂的媒介
              </>
            ) : (
              <>
                Unveiling <span className="font-semibold text-accent-emerald">Key Visual</span><br />where Soul meets Silicon.
              </>
            )}
          </h2>

          <p className="font-sans text-sm md:text-base text-zinc-600 leading-relaxed max-w-xl mb-8">
            {lang === "zh" ? (
              "ZHU VISION（主視覺物誌）是一個融合人工智慧生成美學與古典文創設計語彙的品牌。我們秉持「留白充足、版面乾淨、圖片至上」的理念，透過嚴謹的 CIS 設計規範、原創吉祥物與限量周邊，將商業設計淬鍊成具收藏價值的視覺名片。"
            ) : (
              "ZHU VISION is a pioneering brand where prompt engineering harmonies with physical artisanal textures. Adhering to strict grid alignments and organic spatial intervals, we translate corporate brand systems into limited gallery artifact lines, setting a benchmark for exquisite design."
            )}
          </p>

          {/* Action Button Blocks */}
          <div className="flex flex-wrap items-center gap-4 mb-10">
            <button
              id="btn-hero-explore-cis"
              onClick={() => {
                const el = document.getElementById("cis");
                if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-brand-700 hover:bg-brand-900 text-white text-xs font-mono tracking-wider transition-all duration-300 shadow-md shadow-brand-900/10 hover:shadow-brand-900/25 scale-100 hover:scale-102 cursor-pointer outline-none"
            >
              <span>{lang === "zh" ? "探索視覺規範" : "EXPLORE CIS GRID"}</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </button>
            <button
              id="btn-hero-explore-shop"
              onClick={() => {
                const el = document.getElementById("shop");
                if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-brand-50 text-brand-700 hover:text-brand-900 text-xs font-mono border border-brand-200 hover:border-zinc-400 transition-all cursor-pointer outline-none"
            >
              <Compass className="w-4 h-4 text-zinc-500" />
              <span>{lang === "zh" ? "選購文創周邊" : "BROWSE ARTIFACTS"}</span>
            </button>
          </div>

          {/* Brand Spec Badges */}
          <div className="border-t border-brand-200/60 pt-6">
            <h4 className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 mb-3.5">
              {lang === "zh" ? "品牌核心標籤 // CORE DESIGN TRAITS" : "BRAND VECTORS // CORE TRAITS"}
            </h4>
            <div className="grid grid-cols-2 gap-3.5">
              {promoTags.map((tag, i) => (
                <div key={i} className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-accent-emerald shrink-0" />
                  <span className="text-xs font-sans font-medium text-brand-900">
                    {lang === "zh" ? tag.zh : tag.en}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Hero Interactive Showcase Column */}
        <div className="lg:col-span-6 flex flex-col items-center">
          <div className="relative w-full max-w-lg aspect-[4/5] rounded-2xl bg-white p-4 border border-brand-200/80 shadow-2xl transition-all hover:shadow-brand-900/10">
            {/* Top Toolbar */}
            <div className="flex items-center justify-between border-b border-brand-100 pb-3 mb-3 text-[10px] font-mono text-zinc-500 select-none">
              <span className="flex items-center gap-1.5 font-semibold text-zinc-800">
                <span className="w-2 h-2 rounded-full bg-accent-amber animate-pulse"></span>
                {lang === "zh" ? "規格主視覺圖 01 (CIS)" : "KEY VISUAL ARCHIVE 01"}
              </span>
              <div className="flex items-center gap-3">
                <button
                  id="btn-hero-toggle-grid"
                  onClick={() => setShowBlueprintLine(!showBlueprintLine)}
                  className={`flex items-center gap-1.5 px-2 py-0.5 rounded cursor-pointer ${
                    showBlueprintLine ? "bg-accent-emerald/10 text-accent-emerald" : "bg-zinc-100 hover:bg-zinc-200 text-zinc-500"
                  }`}
                >
                  <Sliders className="w-3 h-3" />
                  <span>{lang === "zh" ? "對齊格線" : "GRID"}</span>
                </button>
                <button
                  id="btn-hero-toggle-zoom"
                  onClick={() => setZoomLevel(zoomLevel === "normal" ? "inspect" : "normal")}
                  className="bg-brand-500 text-white hover:bg-brand-700 px-2.5 py-0.5 rounded cursor-pointer font-medium"
                >
                  {zoomLevel === "normal" ? (lang === "zh" ? "細部檢視" : "INSPECT") : (lang === "zh" ? "還原" : "RESET")}
                </button>
              </div>
            </div>

            {/* Main Image Container */}
            <div className="relative w-full h-[calc(100%-40px)] overflow-hidden rounded-xl bg-zinc-950 border border-zinc-900">
              {/* Image element with lazy loading / reference support */}
              <img
                src="https://i.postimg.cc/Thrw8P3L/zhu-shi-jue-CIS-Using-the-uploaded-logo-202606171105.jpg"
                alt="ZHU VISION Primary CIS Core Poster"
                referrerPolicy="no-referrer"
                loading="eager"
                className={`w-full h-full object-cover transition-transform duration-700 ${
                  zoomLevel === "inspect" ? "scale-140 object-top" : "scale-100"
                }`}
              />

              {/* Layout grid overlay (only shown when showBlueprintLine is true) */}
              {showBlueprintLine && (
                <div className="absolute inset-0 blueprint-grid-dark pointer-events-none select-none">
                  {/* Absolute alignment vectors */}
                  <div className="absolute inset-x-0 top-1/4 border-t border-accent-emerald/20 border-dashed" />
                  <div className="absolute inset-x-0 top-2/3 border-t border-accent-amber/20 border-dashed" />
                  <div className="absolute inset-y-0 left-1/3 border-r border-accent-emerald/20 border-dashed" />
                  <div className="absolute inset-y-0 left-3/4 border-r border-accent-amber/20 border-dashed" />

                  {/* Corner dimension brackets */}
                  <div className="absolute top-4 left-4 p-1 border-t-2 border-l-2 border-white/40 text-[8px] text-white/50">
                    X: 04.12
                  </div>
                  <div className="absolute top-4 right-4 p-1 border-t-2 border-r-2 border-white/40 text-[8px] text-white/50">
                    W: 550px
                  </div>
                  <div className="absolute bottom-4 left-4 p-1 border-b-2 border-l-2 border-white/40 text-[8px] text-white/50">
                    H: 680px
                  </div>
                  <div className="absolute bottom-4 right-4 p-1 border-b-2 border-r-2 border-white/40 text-[8px] text-white/50">
                    Y: 10.99
                  </div>

                  {/* High-tech focal sight in center */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border border-white/40 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 bg-accent-amber rounded-full animate-ping"></div>
                  </div>
                </div>
              )}

              {/* Gradient Bottom shade overlay */}
              <div className="absolute bottom-0 inset-x-0 bg-linear-to-t from-black/80 via-black/20 to-transparent p-4 flex justify-between items-end text-white select-none">
                <div className="font-mono">
                  <p className="text-[10px] text-zinc-300 font-bold tracking-wider">PRIMARY CIS ID</p>
                  <p className="text-[8px] text-zinc-400 mt-0.5">SHA256: 8FA1CC09...BEEF</p>
                </div>
                <div className="text-right font-mono text-[8.5px] text-accent-emerald bg-accent-emerald/10 border border-accent-emerald/20 px-2 py-0.5 rounded-sm">
                  100% VALIDATED
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
