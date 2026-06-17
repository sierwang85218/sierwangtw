import { useState } from "react";
import { ShoppingCart, Plus, Minus, Tag, Zap, Compass, Info, CheckCircle } from "lucide-react";
import { Product } from "../types";

interface ShopSectionProps {
  lang: "zh" | "en";
  addToCart: (product: Product) => void;
  cart: { product: Product; quantity: number }[];
  updateQuantity: (productId: string, delta: number) => void;
}

export default function ShopSection({ lang, addToCart, cart, updateQuantity }: ShopSectionProps) {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const products: Product[] = [
    {
      id: "prod-postcards",
      name: "「竹影映象」手工絲網版印明信片組",
      nameEn: "“Bamboo Shadows” Silkscreen Printed Postcards",
      category: "stationery",
      price: 80,
      imageUrl: "https://i.postimg.cc/9zGM3fQw/zhu-shi-jue-CIS-Using-the-uploaded-logo-202606171105-(1).jpg",
      description: "採用日本進口 350g 特級麻面地卡（Hemp Paper），經匠人手工 3 級網印層次疊加，墨跡微凸，散發著沉著而有溫度的質感。",
      descriptionEn: "Hand-screenprinted on 350gsm premium textured Japanese hemp paper. The raised physical ink strokes emit vintage warmth and artistic texture.",
      concept: "將精密的數學幾何格律與粗糙厚重的手感孔版版印結合，創造虛擬數位與真實物理相鄰折射的質感。",
      conceptEn: "Fuses mathematical vectors with rich manual plate textures. The intersection highlights natural physical-digital contrasts.",
      features: [
        "日本 350g 特級天然大麻面料胚卡 (Eco Hemp Paper Stock)",
        "匠人手工製版網版疊色印製 (Hand-stretched silkscreen press)",
        "附送專屬 ZHU 封裝牛皮卡套與鋼印標籤 (Kraft sleeve with secure embossing)"
      ],
      featuresEn: [
        "Deluxe 350gsm organic fine fibrous cardstock",
        "Artisanal multi-layered spot silkscreen layering",
        "Includes collectible ZHU-stamped kraft cardholder"
      ]
    },
    {
      id: "prod-tote",
      name: "「極簡格律」16安厚磅原色帆布提袋",
      nameEn: "“Pure Grid” 16oz Raw Cotton Canvas Tote",
      category: "wearable",
      price: 580,
      imageUrl: "https://i.postimg.cc/9zGM3fQw/zhu-shi-jue-CIS-Using-the-uploaded-logo-202606171105-(1).jpg",
      description: "16盎司未經化學漂白的純棉高密度帆布編織而成。版面印製 ZHU VISION 主字標與精緻比例量尺，線條洗練堅韌。",
      descriptionEn: "Woven from 16oz ultra-dense chemical-free unbleached raw organic cotton canvas. Features structural vector rules screenprinted with weather-proof ink.",
      concept: "自然野性、有著細微殼斑的粗胚布底，與純粹理性的黑白網格對齊在衝突中達到完美的視覺協和。",
      conceptEn: "Raw textured canvas provides physical support to vector precision lines and layout guidelines, echoing absolute design hierarchy.",
      features: [
        "16安極硬粗織原色純棉胚布 (16oz Ultra Dense Unbleached Canvas)",
        "內配隱藏式 YKK 金屬拉鍊安全口袋 (Internal secure YKK zip pouch)",
        "底邊與側幅結構強化，完美承受重力 (Reinforced base panel for weight support)"
      ],
      featuresEn: [
        "16oz rigid structurally stable raw unbleached cotton",
        "Internal custom security pockets with heavy copper rings",
        "Reinforced base and straps ensuring durable canvas tension"
      ]
    },
    {
      id: "prod-mug",
      name: "「黑色工坊」砂磨霧面浮雕陶瓷馬克杯",
      nameEn: "“Black Atelier” Matte Stoneware Embossed Mug",
      category: "living",
      price: 420,
      imageUrl: "https://i.postimg.cc/Thrw8P3L/zhu-shi-jue-CIS-Using-the-uploaded-logo-202606171105.jpg",
      description: "歷經 1300 度高溫二次燒製，杯身表面具有粗糙微粒的霧面砂質觸感。杯身微印高亮釉面 Z Logo 標記。附高耐熱實木杉蓋。",
      descriptionEn: "Fired twice at 1300 Celsius degrees, this high-grade stoneware mug showcases a tactile sandblasted matte texture, complete with a glaze Z-logo and solid cedar lid.",
      concept: "透過杯身上的磨砂砂感、浮雕高度與手溫的相互作用，重現宣紙吸收墨汁時那種緩慢溫潤的接觸感。",
      conceptEn: "The contrasting feel of sandy stoneware body paired with shiny glazed emblems represents the dual nature of design.",
      features: [
        "1300度精練高嶺粗陶器皿身 (Double-fired premium heatproof stoneware)",
        "微縮激光雕刻 Z 標章亮黑釉浮雕 (Laser-embossed gloss black branding)",
        "附原生態杉木蓋，亦可當物理隔熱墊 (Craft cedar dual-purpose lid/coaster)"
      ],
      featuresEn: [
        "Advanced high-fire custom porcelain density",
        "Highly tactile clear glaze accentuation on body",
        "Includes natural aromatic cedar lid and insulator coaster"
      ]
    },
    {
      id: "prod-keyring",
      name: "「艾瑟伴侶」5mm 雙層高透壓克力吊飾",
      nameEn: "“Aether Companion” 5mm Diamond Acrylic Charm",
      category: "accessory",
      price: 180,
      imageUrl: "https://i.postimg.cc/Cdj1yKxd/1062562-0.jpg",
      description: "厚達 5mm 的頂級高折射壓克力，採用高精度鑽石雷射切割。內部包裝了吉祥物「艾瑟 (Aether)」的高動態設定插畫稿。",
      descriptionEn: "Cut from 5mm thick optical-grade high refractive acrylic panel. Double-sided high fidelity resolution capturing Mascot AETHER's blueprints.",
      concept: "將溫潤精巧的原創吉祥物封裝在折光、冰冷的亞克力晶體中，形成隨手掌握的案頭視覺元件。",
      conceptEn: "Encapsulates the brand's mascot design in light-refracting crystal sheets, transforming vector arts into a wearable physical amulet.",
      features: [
        "5mm 頂級高折光進口光學壓克力板 (5mm Optical-Grade Clear Acrylic)",
        "高強度雙層內封印法，決不掉色刮損 (Protected inner sandwich print)",
        "精細金屬拉絲槍黑色厚實龍蝦扣 (Gunmetal lobster-claw ring hardware)"
      ],
      featuresEn: [
        "5mm supreme light-bending transparency shield",
        "Scratch-proof inner double-sided ink curing",
        "Brushed heavy gunmetal key buckle loop"
      ]
    },
    {
      id: "prod-figurine",
      name: "「艾瑟物形」限量版手工打磨珍藏公仔",
      nameEn: "“Aether Solid” Limited Hand-Polished Resin Figurine",
      category: "art",
      price: 1280,
      imageUrl: "https://i.postimg.cc/Cdj1yKxd/1062562-0.jpg",
      description: "由 ZHU VISION 實驗室以環保樹脂 3D 高密列印，並歷經 12 道繁複手工水砂紙精細打磨，噴塗品牌標誌性的青竹綠漆面。限量 50 套。",
      descriptionEn: "Woven with high-grade bio-resin via SLA 3D printing and water-polished by hand. Coated in ZHU signature Algae Jade matte paint. Limited edition of 50 sets.",
      concept: "將二維平面二進制圖像，利用光敏堆疊物化為三維實體。它是匠人雙手與幾何指令最神聖的交集物。",
      conceptEn: "Translates abstract vector logic from digital files into tactile physical curves. Represents final synthesis of soul and silicon.",
      features: [
        "進口高抗衝擊生質光敏樹脂 (High-impact SLA plant-derived bio-resin)",
        "大師親筆手寫序號珍藏竹盒封裝 (Collectible numbered signature bamboo box)",
        "內配內嵌防偽 RFID 識別卡，保證正品 (NFC-active security certificate card)"
      ],
      featuresEn: [
        "Hand-polished over 12 cycles of precision water sandpapers",
        "Delivered in cedar caskets signed by developers",
        "Includes authenticated security badge with dynamic ID code"
      ]
    }
  ];

  const getCartQty = (id: string) => {
    const item = cart.find((i) => i.product.id === id);
    return item ? item.quantity : 0;
  };

  return (
    <section id="shop" className="py-24 bg-brand-50 blueprint-grid relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-widest text-accent-emerald font-semibold mb-2">
              SECTION 05 // CULTURAL MERCHANDISE & STORE
            </div>
            <h3 className="font-display font-light text-3xl md:text-4xl text-brand-900 tracking-tight">
              {lang === "zh" ? (
                <>文創周邊 <span className="font-semibold text-brand-900">線上選品展示區</span></>
              ) : (
                <>Artisanal Brand <span className="font-semibold text-brand-900">Artifact Store</span></>
              )}
            </h3>
          </div>
          <p className="max-w-md font-sans text-xs text-zinc-500 leading-relaxed">
            {lang === "zh" ? (
              "「選品，即是視覺感知的空間延伸。」此處商品均依據 ZHU VISION 品牌 CIS 設計規範量產。每一件作品均融入了吉祥物艾瑟與留白秩序，具有商業實用性與典雅收藏美學。"
            ) : (
              "Extending our high-precision corporate guidelines from digital screens into real physical objects. Designed strictly in alignment with color systems and mascot structures."
            )}
          </p>
        </div>

        {/* Products Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((p) => {
            const qty = getCartQty(p.id);
            return (
              <div
                id={`product-card-${p.id}`}
                key={p.id}
                className="group bg-white rounded-2xl border border-brand-200 overflow-hidden flex flex-col justify-between hover:shadow-xl transition-all duration-300"
              >
                {/* Product Frame and Image */}
                <div className="relative aspect-[1/1] bg-brand-50 border-b border-brand-100 flex items-center justify-center p-8 overflow-hidden">
                  <img
                    src={p.imageUrl}
                    alt={p.name}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="max-h-[85%] max-w-[85%] object-contain transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Category Overlay */}
                  <span className="absolute top-4 left-4 inline-flex items-center gap-1 bg-brand-700 text-white text-[9px] font-mono px-2 py-0.5 rounded-sm uppercase tracking-wider">
                    <Tag className="w-2.5 h-2.5 text-accent-amber" />
                    <span>{p.category}</span>
                  </span>

                  {/* Quick Detail Action Button */}
                  <button
                    id={`btn-product-detail-${p.id}`}
                    onClick={() => setSelectedProduct(p)}
                    className="absolute top-4 right-4 p-2 rounded-full bg-white/70 hover:bg-white border border-brand-200 text-zinc-500 hover:text-brand-900 shadow-2xs opacity-0 md:group-hover:opacity-100 transition-all cursor-pointer outline-none"
                    aria-label="View product profile details"
                  >
                    <Info className="w-3.5 h-3.5" />
                  </button>

                  {/* Quantity reflection indicator */}
                  {qty > 0 && (
                    <div className="absolute top-4 right-4 md:right-12 bg-accent-emerald text-white text-[9px] font-mono font-bold px-2 py-0.5 rounded-full border border-white">
                      {qty} Added
                    </div>
                  )}
                </div>

                {/* Info and add action details */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-sans font-bold text-sm text-brand-900 group-hover:text-accent-emerald transition-colors leading-snug">
                      {lang === "zh" ? p.name : p.nameEn}
                    </h4>
                    <p className="text-[10.5px] font-mono text-accent-emerald mt-1.5 uppercase font-medium">
                      NT${p.price.toLocaleString()} // RECOMMENDED PRICE
                    </p>
                    <p className="text-[11px] text-zinc-500 mt-3 leading-relaxed">
                      {lang === "zh" ? p.description : p.descriptionEn}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-brand-100 flex gap-3 h-11 items-center">
                    {/* Add to Cartesian bag button trigger */}
                    {qty === 0 ? (
                      <button
                        id={`btn-add-to-cart-${p.id}`}
                        onClick={() => addToCart(p)}
                        className="flex-1 h-full flex items-center justify-center gap-2 bg-brand-700 hover:bg-brand-900 text-white font-mono text-xs tracking-wider rounded-xl transition-all duration-300 scale-100 active:scale-98 cursor-pointer outline-none shadow-xs"
                      >
                        <ShoppingCart className="w-3.5 h-3.5 text-accent-amber shrink-0" />
                        <span>{lang === "zh" ? "加入選購袋" : "ADD TO PORTFOLIO"}</span>
                      </button>
                    ) : (
                      <div className="flex-1 h-full flex items-center justify-between bg-brand-50 border border-brand-200 rounded-xl px-2.5">
                        <button
                          id={`btn-qty-minus-${p.id}`}
                          onClick={() => updateQuantity(p.id, -1)}
                          className="w-7 h-7 flex items-center justify-center rounded-lg bg-white hover:bg-brand-100 text-zinc-600 transition-colors cursor-pointer outline-none border border-brand-200/50"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="font-mono text-xs font-bold text-brand-900 px-4">{qty}</span>
                        <button
                          id={`btn-qty-plus-${p.id}`}
                          onClick={() => updateQuantity(p.id, 1)}
                          className="w-7 h-7 flex items-center justify-center rounded-lg bg-white hover:bg-brand-100 text-zinc-600 transition-colors cursor-pointer outline-none border border-brand-200/50"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    )}
                    
                    {/* Secondary button to see full spec analysis */}
                    <button
                      id={`btn-product-spec-${p.id}`}
                      onClick={() => setSelectedProduct(p)}
                      className="w-11 h-full flex items-center justify-center bg-white hover:bg-brand-50 text-zinc-500 hover:text-brand-900 border border-brand-200 rounded-xl transition-colors cursor-pointer outline-none"
                      aria-label="Toggle details view"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Detailed Product Profile Overlay Lightbox */}
      {selectedProduct && (
        <div id="product-detail-modal" className="fixed inset-0 z-50 bg-brand-900/95 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative max-w-3xl w-full bg-white rounded-2xl border border-white/10 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            
            {/* Modal Body */}
            <div className="overflow-y-auto p-6 md:p-8 flex-1">
              
              {/* Header inside modal */}
              <div className="flex justify-between items-start border-b border-brand-100 pb-4 mb-6">
                <div>
                  <span className="inline-block bg-accent-amber/10 border border-accent-amber/20 text-accent-amber text-[9px] font-mono px-2 py-0.5 rounded uppercase mb-2">
                    {selectedProduct.category} ARCHIVE
                  </span>
                  <h3 className="font-display font-bold text-lg md:text-xl text-brand-900">
                    {lang === "zh" ? selectedProduct.name : selectedProduct.nameEn}
                  </h3>
                </div>
                <button
                  id="btn-product-detail-close"
                  onClick={() => setSelectedProduct(null)}
                  className="p-1 px-[7px] text-xs font-mono font-bold rounded-lg border border-brand-200 text-zinc-500 bg-white hover:bg-brand-50 cursor-pointer outline-none"
                >
                  ESC // CLOSE
                </button>
              </div>

              {/* Main Info Blocks */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Photo frame */}
                <div className="aspect-square bg-brand-50 border border-brand-250 p-6 rounded-xl flex items-center justify-center">
                  <img
                    src={selectedProduct.imageUrl}
                    alt={selectedProduct.name}
                    referrerPolicy="no-referrer"
                    className="max-h-[90%] max-w-[90%] object-contain"
                  />
                </div>

                {/* Narrative definitions */}
                <div className="flex flex-col gap-5 justify-between">
                  <div className="space-y-4">
                    {/* Price and ID Code */}
                    <div className="bg-brand-50 border border-brand-200/60 p-3 rounded-lg font-mono text-xs flex justify-between">
                      <span className="text-zinc-500">MSRP SPEC:</span>
                      <span className="text-accent-emerald font-bold">NT${selectedProduct.price.toLocaleString()}</span>
                    </div>

                    {/* Design concept */}
                    <div>
                      <h4 className="flex items-center gap-1 text-[10px] font-mono uppercase text-zinc-400 mb-1.5 font-bold">
                        <Compass className="w-3.5 h-3.5 text-accent-emerald" />
                        <span>視覺核心理念 // DESIGN CONCEPT</span>
                      </h4>
                      <p className="text-[11px] text-zinc-600 leading-relaxed font-sans">
                        {lang === "zh" ? selectedProduct.concept : selectedProduct.conceptEn}
                      </p>
                    </div>

                    {/* Features list */}
                    <div>
                      <h4 className="flex items-center gap-1 text-[10px] font-mono uppercase text-zinc-400 mb-2 font-bold">
                        <Zap className="w-3.5 h-3.5 text-accent-amber" />
                        <span>產品規格細節 // ARCHITECTURE HIGHLIGHTS</span>
                      </h4>
                      <ul className="space-y-2 text-[11px] text-zinc-500 font-sans">
                        {(lang === "zh" ? selectedProduct.features : selectedProduct.featuresEn).map((f, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-accent-emerald mt-0.5">✔</span>
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Add action */}
                  <button
                    id={`btn-modal-add-to-cart-${selectedProduct.id}`}
                    onClick={() => {
                      addToCart(selectedProduct);
                      setSelectedProduct(null);
                    }}
                    className="w-full py-3 bg-brand-700 hover:bg-brand-900 text-white font-mono text-xs tracking-wider rounded-xl transition-all font-semibold outline-none flex items-center justify-center gap-2"
                  >
                    <Plus className="w-4 h-4 text-accent-amber" />
                    <span>{lang === "zh" ? "新增此商品至袋中" : "ADD TO PORTFOLIO INVENTORY"}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
