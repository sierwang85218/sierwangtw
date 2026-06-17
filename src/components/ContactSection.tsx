import { useState, FormEvent } from "react";
import { Mail, Send, Loader2, CheckCircle2, RefreshCcw, Landmark, Award } from "lucide-react";

interface ContactSectionProps {
  lang: "zh" | "en";
}

export default function ContactSection({ lang }: ContactSectionProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    category: "cis_design",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    // Simple client side validation
    if (!formData.name || !formData.email || !formData.message) {
      setErrorMessage(lang === "zh" ? "請填寫所有必要欄位。" : "Please complete all fields.");
      return;
    }

    setErrorMessage(null);
    setIsSubmitting(true);

    // Simulate network transmission to keep UX premium
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: "", email: "", category: "cis_design", message: "" });
    }, 1800);
  };

  const categories = [
    { value: "cis_design", zh: "品牌識別與 CIS 規範設計", en: "Corporate Identity & CIS Guideline" },
    { value: "illustration", zh: "IP 吉祥物與插畫委託合作", en: "Mascot & Character Commission" },
    { value: "package", zh: "文創選品包裝與實體打樣", en: "Merchandise Package Design" },
    { value: "curator", zh: "策展活動與跨界商業聯名", en: "Crossover Collaboration" }
  ];

  return (
    <section id="contact" className="py-24 bg-brand-50 blueprint-grid relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Studio Inquiry Details card */}
          <div className="lg:col-span-5 text-left">
            <div className="text-[10px] font-mono uppercase tracking-widest text-accent-emerald font-semibold mb-2">
              SECTION 07 // INQUIRY & CONTACT
            </div>
            <h3 className="font-display font-light text-3xl md:text-4xl text-brand-900 tracking-tight mb-6">
              {lang === "zh" ? (
                <>啟動品牌 <span className="font-semibold text-brand-900">跨界美學合作</span></>
              ) : (
                <>Inquire & <span className="font-semibold text-brand-900">Collaborations</span></>
              )}
            </h3>

            <p className="font-sans text-xs md:text-sm text-zinc-500 leading-relaxed mb-8">
              {lang === "zh" ? (
                "想要為您的品牌導入溫潤、極簡、具有強烈 CIS 識別度的視覺生命力嗎？不論是完整的品牌識別建置、IP吉祥物設計，亦或是文創商品打樣量產，ZHU VISION 實驗室隨時歡迎世界各地的創意提案。"
              ) : (
                "Ready to introduce absolute geometric balance into your identity system? Whether it is custom mascot drafting, spatial guidelines, or limited art book commissions, our visual laboratory is open for premium partnerships."
              )}
            </p>

            <div className="space-y-4">
              {/* Location */}
              <div className="flex items-start gap-3 text-xs font-sans">
                <Landmark className="w-4 h-4 text-accent-emerald shrink-0 mt-0.5" />
                <div>
                  <h5 className="font-semibold text-brand-900">ZHU VISION STUDIO LAB</h5>
                  <p className="text-zinc-500 mt-1">台北市大安區新生南路美術設計基地 (Taipei Fine Arts Studio Base)</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-3 text-xs font-sans">
                <Mail className="w-4 h-4 text-accent-emerald shrink-0 mt-0.5" />
                <div>
                  <h5 className="font-semibold text-brand-900">ELECTRONIC MALL BOX</h5>
                  <p className="text-zinc-500 mt-1">inquiry@zhu-vision-lab.design</p>
                </div>
              </div>

              {/* Accreditation */}
              <div className="flex items-start gap-3 text-xs font-sans">
                <Award className="w-4 h-4 text-accent-amber shrink-0 mt-0.5" />
                <div>
                  <h5 className="font-semibold text-brand-900">PORTFOLIO INTEGRITY CERTIFIED</h5>
                  <p className="text-zinc-500 mt-1">Behance Selected Excellence Level Specification 2026</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interaction Form Panel */}
          <div className="lg:col-span-7 bg-white p-6 md:p-8 rounded-2xl border border-brand-200 shadow-xl overflow-hidden min-h-[380px] flex items-center relative">
            
            {!isSuccess ? (
              <form onSubmit={handleSubmit} className="w-full space-y-6 animate-in fade-in duration-300">
                <h4 className="text-xs font-mono uppercase text-zinc-400 font-bold tracking-wider mb-4 border-b border-brand-100 pb-3">
                  {lang === "zh" ? "合作諮詢委託表案" : "INQUIRY SUBMISSION TICKET"}
                </h4>

                {errorMessage && (
                  <div className="p-3 bg-red-50 border border-red-200 text-red-600 rounded-lg text-xs font-sans">
                    {errorMessage}
                  </div>
                )}

                {/* Grid row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Name field */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="input-name" className="text-[10px] font-mono uppercase text-zinc-400 font-bold">
                      {lang === "zh" ? "聯絡姓名 (*)" : "YOUR NAME (*)"}
                    </label>
                    <input
                      id="input-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-brand-200 focus:border-accent-emerald bg-brand-50/50 focus:bg-white text-xs font-sans tracking-wide outline-none transition-all"
                      placeholder={lang === "zh" ? "例如：陳設計師" : "e.g. Director Chen"}
                    />
                  </div>

                  {/* Email field */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="input-email" className="text-[10px] font-mono uppercase text-zinc-400 font-bold">
                      {lang === "zh" ? "電子信箱 (*)" : "EMAIL ADDRESS (*)"}
                    </label>
                    <input
                      id="input-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-brand-200 focus:border-accent-emerald bg-brand-50/50 focus:bg-white text-xs font-sans tracking-wide outline-none transition-all"
                      placeholder="name@company.com"
                    />
                  </div>
                </div>

                {/* Category Selection */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="input-category" className="text-[10px] font-mono uppercase text-zinc-400 font-bold">
                    {lang === "zh" ? "委託類別選定 (*)" : "PROJECT TARGET CATEGORY (*)"}
                  </label>
                  <select
                    id="input-category"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-brand-200 focus:border-accent-emerald bg-brand-50/50 focus:bg-white text-xs font-sans outline-none cursor-pointer transition-all"
                  >
                    {categories.map((cat) => (
                      <option key={cat.value} value={cat.value}>
                        {lang === "zh" ? cat.zh : cat.en}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message detail */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="input-message" className="text-[10px] font-mono uppercase text-zinc-400 font-bold">
                    {lang === "zh" ? "需求詳情描述 (*)" : "MEMO MESSAGE DETAILS (*)"}
                  </label>
                  <textarea
                    id="input-message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-brand-200 focus:border-accent-emerald bg-brand-50/50 focus:bg-white text-xs font-sans tracking-wide outline-none transition-all resize-none"
                    placeholder={lang === "zh" ? "請描述您的品牌現有挑戰與合作願景，艾瑟會盡速為您排定檔期打樣。" : "Please describe your project timing and core visual goals..."}
                  />
                </div>

                {/* Submit trigger button */}
                <button
                  id="btn-contact-submit"
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-11 bg-brand-700 hover:bg-brand-900 disabled:bg-zinc-300 text-white font-mono text-xs tracking-widest rounded-xl transition-all outline-none flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4.5 h-4.5 animate-spin text-accent-amber" />
                      <span>TRANSMITTING TICKET...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5 text-accent-amber" />
                      <span>{lang === "zh" ? "呈遞委託單給艾瑟" : "TRANSMIT TICKET"}</span>
                    </>
                  )}
                </button>
              </form>
            ) : (
              <div className="w-full text-center py-8 space-y-6 animate-in fade-in scale-in duration-300">
                <CheckCircle2 className="w-16 h-16 text-accent-emerald mx-auto animate-bounce" />
                <div className="space-y-2">
                  <h4 className="font-display font-bold text-lg md:text-xl text-brand-900">
                    {lang === "zh" ? "委託呈遞成功！" : "Ticket Transmitted Successfully!"}
                  </h4>
                  <p className="text-xs text-zinc-500 max-w-sm mx-auto font-sans leading-relaxed">
                    {lang === "zh" ? (
                      "感謝您的呈遞。艾瑟（Mascot Aether）已將此合作需求錄入 8px 基準日誌中。我們的視覺設計師將於 48 小時內與您取得聯繫並排定打樣時間。"
                    ) : (
                      "Thank you! Mascot AETHER has locked your request into the standard 8px grid logs. Our principal designers will review and contact you within 48 hours."
                    )}
                  </p>
                </div>
                {/* Reset button */}
                <button
                  id="btn-contact-reset"
                  onClick={() => setIsSuccess(false)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-brand-200 text-zinc-500 hover:text-brand-900 text-xs font-mono bg-white hover:bg-brand-50 transition-colors cursor-pointer outline-none"
                >
                  <RefreshCcw className="w-3.5 h-3.5" />
                  <span>{lang === "zh" ? "再填寫一份" : "SUBMIT ANOTHER TICKET"}</span>
                </button>
              </div>
            )}
            
          </div>
        </div>

      </div>
    </section>
  );
}
