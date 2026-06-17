import { BookOpen, HelpCircle, Compass, ShieldCheck } from "lucide-react";

interface StorySectionProps {
  lang: "zh" | "en";
}

export default function StorySection({ lang }: StorySectionProps) {
  const brandPillars = [
    {
      title: "白而能氣 (Spacious Breathing)",
      titleEn: "Extreme Negative Space",
      desc: "留白不僅是空間，更是視覺的呼吸速率。我們嚴厲限縮雜訊，維護畫面大面積的空。讓視線得以安坐其上，感受物之靜、心之虛。",
      descEn: "Whitespace is not empty space; it represents the respiratory rate of a composition. We suppress graphical noise to give elements space to speak."
    },
    {
      title: "物之以實 (Physical Integrity)",
      titleEn: "Material Honesty",
      desc: "我們拒絕以模擬貼圖取代真實體驗。從壓克力雷射、粗麻胚卡，到以水砂紙打磨 12 道程序、上漆的樹脂公仔，力求每一個手部互動都是極致的匠藝。",
      descEn: "We refuse mock textures. From diamond-polished acrylic to custom fine-grained cards, every item undergoes traditional manual finishings."
    },
    {
      title: "智之以和 (Harmonies of Silicon)",
      titleEn: "Intelligent Harmony",
      desc: "AI 應做為人類靈性的增幅器而非替代物。以貝氏曲線與參數色度為骨，以人類匠人溫情為肉。在科技、數據與禪音共鳴下，重塑主視覺美學架構。",
      descEn: "Algorithms function as amplifiers of spiritual intent rather than clinical replacements, producing structured compositions with human soul."
    }
  ];

  return (
    <section id="story" className="py-24 bg-white relative overflow-hidden">
      {/* Dynamic diagonal divider lines */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-accent-emerald/5 rounded-full blur-3xl pointer-events-none select-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-amber/5 rounded-full blur-3xl pointer-events-none select-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-widest text-accent-emerald font-semibold mb-2">
              SECTION 06 // BRAND PHILOSOPHY & STORY
            </div>
            <h3 className="font-display font-light text-3xl md:text-4xl text-brand-900 tracking-tight">
              {lang === "zh" ? (
                <>創造宣言 <span className="font-semibold text-brand-900">「矽與魂的對話」</span></>
              ) : (
                <>Manifesto <span className="font-semibold text-brand-900">“Soul & Silicon”</span></>
              )}
            </h3>
          </div>
        </div>

        {/* Story Columns split on desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-7 text-left font-sans text-sm md:text-base text-zinc-600 leading-relaxed space-y-6">
            <h4 className="text-brand-900 font-display font-semibold text-lg md:text-xl tracking-tight leading-snug">
              {lang === "zh" 
                ? "「主視覺不僅僅是商標，它是心靈留白的實體投影。」" 
                : "“A key visual is not merely a logo; it is the spatial reflection of human focus.”"}
            </h4>

            <p>
              {lang === "zh" ? (
                "ZHU VISION（主視覺物誌）創立於 2026 年，立志在數位浪潮席捲、碎片雜訊肆虐的洪流中，開闢一塊純粹安寧的視覺淨土。我們不盲目追求賽博朋克繁複的霓虹科幻，亦不迎合快餐式的商業浪潮。我們的設計從宣紙吸收墨汁那神聖的「一秒凝透」中汲取靈感，融入二維幾何的數學嚴謹度。"
              ) : (
                "Founded in 2026, ZHU VISION acts as an anchor against the digital deluge. Refusing over-stimulating fast-fashion commerce, our design inspiration traces back to the elegant millisecond of calligraphic ink spreading across textured mulberry papers, pairing hand-craft with structural geometry."
              )}
            </p>

            <p>
              {lang === "zh" ? (
                "透過原創吉祥物 AETHER 艾瑟——在向量曲線與真實纖維物誌中遊走的小精靈，我們將冷冽的高級視覺符號、精細規律的 8px 網格定位，演化為具有溫度的案頭伴侶、日常帆布包、與微晶研磨馬克杯，讓人們在撫摸、沖泡、配戴的指尖微溫中，感受設計最初的專注與神聖。"
              ) : (
                "Via our spatial companion, Mascot AETHER, we map rigorous coordinates and grid standards onto physical tools we touch, brew, and wear. Each item is produced to respect silent margins and spatial alignment, letting design bring peace and balance back into ordinary lives."
              )}
            </p>
          </div>

          {/* Majestic blockquote box */}
          <div className="lg:col-span-5 bg-brand-50 p-8 rounded-2xl border border-brand-200 relative">
            <div className="absolute top-4 left-4 text-accent-emerald font-serif text-5xl opacity-25 select-none font-extrabold">“</div>
            <p className="font-display font-light text-base md:text-lg text-brand-900 leading-relaxed italic relative z-10 pt-4">
              {lang === "zh" ? (
                "「當我們將注意力從填滿中移開，世界便在空白中甦醒。」留白並非無物，而是萬物之初。這即是 ZHU VISION 對於當代文創最好的致敬。"
              ) : (
                "“When we direct our focus away from endless filling, the world wakes up in the empty space.” Blanc is not empty; it is the origin of aesthetics.")}
            </p>
            <div className="mt-6 pt-4 border-t border-brand-200 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-brand-700 text-white flex items-center justify-center font-bold text-xs font-mono">Z</div>
              <div>
                <p className="text-xs font-semibold text-brand-900">ZHU VISION STUDIO CHEF</p>
                <p className="text-[10px] font-mono text-zinc-400">DECIMAL & INK INTEGRATOR // EST_2026</p>
              </div>
            </div>
          </div>
        </div>

        {/* Core Principles/Pillars Matrix */}
        <div>
          <h4 className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest text-center mb-10 block font-semibold">
            品牌三大美學立柱 // THE THREE AESTHETIC RECTORS
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {brandPillars.map((pillar, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-brand-200/60 hover:border-zinc-300 transition-colors">
                <span className="w-10 h-10 rounded-xl bg-brand-50 text-accent-emerald flex items-center justify-center text-sm font-mono font-bold mb-5 shadow-2xs">
                  {`0${i + 1}`}
                </span>
                <h5 className="text-base font-sans font-bold text-brand-900">
                  {lang === "zh" ? pillar.title : pillar.titleEn}
                </h5>
                <p className="text-[10px] font-mono text-accent-emerald uppercase font-medium mt-1">
                  {pillar.titleEn}
                </p>
                <p className="text-xs text-zinc-500 mt-3.5 leading-relaxed font-sans">
                  {lang === "zh" ? pillar.desc : pillar.descEn}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
