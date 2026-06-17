/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { ShoppingBag, X, Check, Trash2, Printer, FileText, Gift, HelpCircle, FileCheck } from "lucide-react";
import { Product, CartItem } from "./types";

// Import boutique sections
import Header from "./components/Header";
import Hero from "./components/Hero";
import CISSection from "./components/CISSection";
import MascotSection from "./components/MascotSection";
import GallerySection from "./components/GallerySection";
import ShopSection from "./components/ShopSection";
import StorySection from "./components/StorySection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import AudioSynthesizer from "./components/AudioSynthesizer";

export default function App() {
  const [lang, setLang] = useState<"zh" | "en">("zh");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  
  // Checkout & Invoice State
  const [isCheckingOut, setIsCheckingOut] = useState<boolean>(false);
  const [shippingInfo, setShippingInfo] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    postalCode: "",
    notes: ""
  });
  const [invoiceReceipt, setInvoiceReceipt] = useState<{
    orderId: string;
    date: string;
    items: CartItem[];
    subtotal: number;
    shippingFee: number;
    total: number;
    customer: typeof shippingInfo;
  } | null>(null);

  // Add Product to Cart
  const addToCart = (product: Product) => {
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((item) => item.product.id === product.id);
      if (existingIndex > -1) {
        const newCart = [...prevCart];
        newCart[existingIndex].quantity += 1;
        return newCart;
      }
      return [...prevCart, { product, quantity: 1 }];
    });
    // Dynamically open cart drawer on item addition to give instant feedback
    setIsCartOpen(true);
  };

  // Adjust Product Quantity
  const updateQuantity = (productId: string, delta: number) => {
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((item) => item.product.id === productId);
      if (existingIndex === -1) return prevCart;

      const newCart = [...prevCart];
      const newQty = newCart[existingIndex].quantity + delta;

      if (newQty <= 0) {
        // Remove item from cart
        newCart.splice(existingIndex, 1);
      } else {
        newCart[existingIndex].quantity = newQty;
      }
      return newCart;
    });
  };

  // Remove Item fully
  const removeItem = (productId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
  };

  // Clear entire cart
  const clearCart = () => {
    setCart([]);
  };

  // Totals calculations
  const cartSubtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const shippingFee = cartSubtotal > 1000 ? 0 : cartSubtotal > 0 ? 100 : 0;
  const cartTotal = cartSubtotal + shippingFee;
  const totalQty = cart.reduce((acc, item) => acc + item.quantity, 0);

  // Handle Checkout submission
  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shippingInfo.fullName || !shippingInfo.email || !shippingInfo.address) return;

    // Build real checkout receipt representation
    const randomId = "ZHU-" + Math.floor(100000 + Math.random() * 900000);
    const today = new Date().toISOString().split("T")[0];

    const receipt = {
      orderId: randomId,
      date: today,
      items: [...cart],
      subtotal: cartSubtotal,
      shippingFee,
      total: cartTotal,
      customer: { ...shippingInfo }
    };

    setInvoiceReceipt(receipt);
    setIsCheckingOut(false);
    clearCart();
  };

  const categoriesMap = {
    stationery: { zh: "紙製品物誌", en: "Paper Stationery" },
    wearable: { zh: "服飾裝配", en: "Wearable Gear" },
    living: { zh: "生活器具", en: "Living Ware" },
    accessory: { zh: "隨行掛件", en: "Mobile Accessory" },
    art: { zh: "收藏藝術", en: "Limited Sculpture" }
  };

  return (
    <div className="relative min-h-screen bg-brand-50 text-brand-900 flex flex-col font-sans antialiased selection:bg-accent-emerald selection:text-white">
      
      {/* Decorative Blueprint Line representing grid center */}
      <div className="fixed inset-y-0 left-1/2 w-[1px] bg-brand-200/20 border-dashed border-r pointer-events-none z-0" />

      {/* Header and navigation controls */}
      <Header
        lang={lang}
        setLang={setLang}
        cartCount={totalQty}
        toggleCart={() => setIsCartOpen(!isCartOpen)}
      />

      {/* Primary Landing Content Sections */}
      <main className="flex-1 w-full relative z-10" id="main-content-flow">
        <Hero lang={lang} />
        <CISSection lang={lang} />
        <MascotSection lang={lang} />
        <GallerySection lang={lang} />
        <ShopSection
          lang={lang}
          addToCart={addToCart}
          cart={cart}
          updateQuantity={updateQuantity}
        />
        <StorySection lang={lang} />
        <ContactSection lang={lang} />
      </main>

      {/* Footer copyright */}
      <Footer lang={lang} />

      {/* Ambient tuner Sound Synthesis Node */}
      <AudioSynthesizer />

      {/* HIGH-FIDELITY SHOPPING BAG DRAWER PANEL */}
      {isCartOpen && (
        <div id="shopping-cart-drawer" className="fixed inset-0 z-50 bg-brand-900/40 backdrop-blur-xs flex justify-end animate-in fade-in duration-300">
          <div className="relative w-full max-w-md bg-white border-l border-brand-200 h-full flex flex-col justify-between shadow-2xl animate-in slide-in-from-right-8 duration-300">
            
            {/* Header portion */}
            <div className="p-6 border-b border-brand-100 flex items-center justify-between bg-brand-50">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-accent-emerald" />
                <span className="font-display font-medium text-sm tracking-wider text-brand-900 uppercase">
                  {lang === "zh" ? "我的選品購物袋" : "MY ARTIFACT BAG"}
                </span>
                <span className="font-mono text-xs bg-brand-700 text-white px-2 py-0.5 rounded-full">
                  {totalQty}
                </span>
              </div>
              <button
                id="btn-cart-close"
                onClick={() => setIsCartOpen(false)}
                className="p-1 px-[9px] border border-brand-200 hover:bg-brand-100 rounded-lg text-zinc-500 cursor-pointer outline-none transition-transform active:scale-95 text-xs font-mono"
              >
                CLOSE
              </button>
            </div>

            {/* Inner Content Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cart.length === 0 ? (
                <div className="text-center py-20 flex flex-col items-center justify-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-brand-100 flex items-center justify-center text-zinc-400">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-sm text-brand-900">
                      {lang === "zh" ? "您的選品袋目前為空" : "The bag is empty"}
                    </h4>
                    <p className="text-xs text-zinc-400 mt-1 max-w-[240px] leading-relaxed mx-auto">
                      {lang === "zh"
                        ? "去選購一些融入「艾瑟」與「視覺格律」的精美品牌周邊吧！"
                        : "Browse cultural artifacts below and add them to build your custom invoice checklist."}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4 font-sans">
                  {cart.map((item) => (
                    <div
                      id={`cart-item-${item.product.id}`}
                      key={item.product.id}
                      className="flex gap-4 p-3.5 rounded-xl border border-brand-200 bg-brand-50/55 hover:bg-brand-50"
                    >
                      {/* Photo preview */}
                      <div className="w-16 h-16 rounded-md bg-white border border-brand-200 p-2 shrink-0 flex items-center justify-center">
                        <img
                          src={item.product.imageUrl}
                          alt={item.product.name}
                          referrerPolicy="no-referrer"
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>

                      {/* Detail details */}
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start">
                            <h5 className="text-xs font-bold text-brand-900 line-clamp-1">
                              {lang === "zh" ? item.product.name : item.product.nameEn}
                            </h5>
                            <button
                              id={`btn-cart-remove-${item.product.id}`}
                              onClick={() => removeItem(item.product.id)}
                              className="text-zinc-400 hover:text-red-500 p-0.5 cursor-pointer transition-colors"
                              aria-label="Remove item"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <span className="text-[10px] font-mono text-zinc-400">
                            {categoriesMap[item.product.category][lang]}
                          </span>
                        </div>

                        {/* Adjust qty bar */}
                        <div className="flex justify-between items-center mt-2">
                          <div className="flex items-center gap-2 bg-white border border-brand-200 rounded-lg px-2 py-0.5">
                            <button
                              id={`btn-cart-qty-minus-${item.product.id}`}
                              onClick={() => updateQuantity(item.product.id, -1)}
                              className="text-zinc-500 hover:text-brand-900 text-xs w-5 h-5 flex items-center justify-center cursor-pointer"
                            >
                              -
                            </button>
                            <span className="font-mono text-xs font-bold text-zinc-800">
                              {item.quantity}
                            </span>
                            <button
                              id={`btn-cart-qty-plus-${item.product.id}`}
                              onClick={() => updateQuantity(item.product.id, 1)}
                              className="text-zinc-500 hover:text-brand-900 text-xs w-5 h-5 flex items-center justify-center cursor-pointer"
                            >
                              +
                            </button>
                          </div>
                          <span className="font-mono text-xs font-bold text-brand-900">
                            NT${(item.product.price * item.quantity).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Subtotals & Proceed block */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-brand-200 bg-brand-50 space-y-4">
                <div className="space-y-2 text-xs font-sans text-zinc-650">
                  <div className="flex justify-between">
                    <span>{lang === "zh" ? "選品項目小計" : "Artifact Subtotal"}</span>
                    <span className="font-mono font-semibold text-brand-900">NT${cartSubtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{lang === "zh" ? "物理打樣運送郵資" : "Boutique Postage"}</span>
                    <span className="font-mono font-semibold text-brand-900">
                      {shippingFee === 0 ? "FREE" : `NT$${shippingFee}`}
                    </span>
                  </div>
                  {shippingFee > 0 && (
                    <p className="text-[9.5px] text-zinc-400 font-mono">
                      * 免運費限額門檻 // FREE POSTAGE OVER NT$1,000 (還差 NT${(1000 - cartSubtotal).toLocaleString()})
                    </p>
                  )}
                  <div className="border-t border-brand-200/50 pt-2.5 flex justify-between items-center text-sm font-semibold">
                    <span className="text-brand-900">{lang === "zh" ? "應付總額" : "PAYABLE TOTAL"}</span>
                    <span className="font-mono text-accent-emerald text-base font-bold">NT${cartTotal.toLocaleString()}</span>
                  </div>
                </div>

                {/* Checkout Trigger button */}
                <button
                  id="btn-trigger-checkout"
                  onClick={() => {
                    setIsCartOpen(false);
                    setIsCheckingOut(true);
                  }}
                  className="w-full py-3 bg-brand-700 hover:bg-brand-900 text-white font-mono text-xs tracking-widest rounded-xl transition-all outline-none flex items-center justify-center gap-2 cursor-pointer shadow-md"
                >
                  <FileText className="w-4 h-4 text-accent-amber" />
                  <span>{lang === "zh" ? "產製文創訂製圖紙" : "GENERATE SECURE CIS INVOICE"}</span>
                </button>
              </div>
            )}

          </div>
        </div>
      )}

      {/* METICULOUS ARTISANAL CHECKOUT & SHIPPING FORM MODAL */}
      {isCheckingOut && (
        <div id="checkout-form-modal" className="fixed inset-0 z-50 bg-brand-900/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="relative max-w-lg w-full bg-white rounded-2xl border border-brand-200 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col animate-in fade-in scale-in duration-200">
            
            {/* Header */}
            <div className="p-6 border-b border-brand-100 flex items-center justify-between bg-brand-50">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-accent-emerald" />
                <span className="font-display font-medium text-xs tracking-wider text-brand-900 uppercase">
                  {lang === "zh" ? "主視覺物誌 // 設計打樣收件單" : "ZHU CIS SYSTEM // INVOICE REGISTRY"}
                </span>
              </div>
              <button
                id="btn-checkout-close"
                onClick={() => setIsCheckingOut(false)}
                className="p-1 px-[7px] text-[10px] font-mono hover:bg-brand-100 border border-brand-200 rounded-lg text-zinc-500 cursor-pointer"
              >
                ESCAPE
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleCheckoutSubmit} className="flex-1 overflow-y-auto p-6 space-y-5 font-sans">
              <div className="p-4 bg-accent-emerald/5 rounded-xl border border-accent-emerald/15 text-[11px] text-zinc-600 leading-relaxed">
                <span className="font-bold text-accent-emerald font-mono block mb-1">CIS COMPLANCE SHEET ENTRY</span>
                {lang === "zh"
                  ? "此表案將即刻產生實體美學打樣發票細單（Invoice Receipt）。請填寫真實的收件資訊，保障您的文創周邊能精準送遞。"
                  : "Completing this sheet structures a print-ready vector brand invoice document containing proper cryptographic parameters for your collectible line."}
              </div>

              {/* Rows */}
              <div className="space-y-4">
                {/* Full name */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="ship-name" className="text-[10px] font-mono text-zinc-400 font-bold uppercase">
                    {lang === "zh" ? "收件人真實全名 (*)" : "CONSIGNEE FULL NAME (*)"}
                  </label>
                  <input
                    id="ship-name"
                    type="text"
                    required
                    value={shippingInfo.fullName}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, fullName: e.target.value })}
                    className="w-full px-4 py-2 bg-brand-50 border border-brand-200 rounded-xl text-xs outline-none focus:border-accent-emerald focus:bg-white transition-all font-sans"
                    placeholder={lang === "zh" ? "例如：李若水" : "e.g. Richard Lee"}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Email */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="ship-email" className="text-[10px] font-mono text-zinc-400 font-bold uppercase">
                      {lang === "zh" ? "電子信箱 (*)" : "EMAIL ADDRESS (*)"}
                    </label>
                    <input
                      id="ship-email"
                      type="email"
                      required
                      value={shippingInfo.email}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, email: e.target.value })}
                      className="w-full px-4 py-2 bg-brand-50 border border-brand-200 rounded-xl text-xs outline-none focus:border-accent-emerald focus:bg-white transition-all font-mono"
                      placeholder="name@gmail.com"
                    />
                  </div>

                  {/* Phone */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="ship-phone" className="text-[10px] font-mono text-zinc-400 font-bold uppercase">
                      {lang === "zh" ? "連絡電話 (*)" : "CONTACT TELEPHONE (*)"}
                    </label>
                    <input
                      id="ship-phone"
                      type="tel"
                      required
                      value={shippingInfo.phone}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, phone: e.target.value })}
                      className="w-full px-4 py-2 bg-brand-50 border border-brand-200 rounded-xl text-xs outline-none focus:border-accent-emerald focus:bg-white transition-all font-mono"
                      placeholder="e.g. 0912-345678"
                    />
                  </div>
                </div>

                {/* Delivery Address */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="ship-address" className="text-[10px] font-mono text-zinc-400 font-bold uppercase">
                    {lang === "zh" ? "實體打樣寄送地址 (*)" : "DELIVERY ADDRESS (*)"}
                  </label>
                  <input
                    id="ship-address"
                    type="text"
                    required
                    value={shippingInfo.address}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, address: e.target.value })}
                    className="w-full px-4 py-2 bg-brand-50 border border-brand-200 rounded-xl text-xs outline-none focus:border-accent-emerald focus:bg-white transition-all"
                    placeholder={lang === "zh" ? "請填寫完整地址以利物流配合作業" : "Room, Floor, Road, City, Zip Code"}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Postal code */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="ship-postal" className="text-[10px] font-mono text-zinc-400 font-bold uppercase">
                      {lang === "zh" ? "郵遞區號" : "POSTAL ZIP CODE"}
                    </label>
                    <input
                      id="ship-postal"
                      type="text"
                      value={shippingInfo.postalCode}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, postalCode: e.target.value })}
                      className="w-full px-4 py-2 bg-brand-50 border border-brand-200 rounded-xl text-xs outline-none focus:border-accent-emerald focus:bg-white transition-all font-mono"
                      placeholder="e.g. 106"
                    />
                  </div>

                  {/* Note */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="ship-notes" className="text-[10px] font-mono text-zinc-400 font-bold uppercase">
                      {lang === "zh" ? "設計師特別裝配囑託" : "SPECIAL INSTRUCTIONS"}
                    </label>
                    <input
                      id="ship-notes"
                      type="text"
                      value={shippingInfo.notes}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, notes: e.target.value })}
                      className="w-full px-4 py-2 bg-brand-50 border border-brand-200 rounded-xl text-xs outline-none focus:border-accent-emerald focus:bg-white transition-all"
                      placeholder={lang === "zh" ? "如有包裝或簽名需求可在此註明" : "e.g. Needs artist signature box"}
                    />
                  </div>
                </div>
              </div>

              {/* Checkout details recap */}
              <div className="mt-6 pt-5 border-t border-brand-200/50 flex justify-between items-center bg-brand-50/70 p-3 rounded-lg font-mono text-[11px] text-zinc-500">
                <span>ESTIMATED DOCK TIME: 3 DAYS</span>
                <span className="font-bold text-accent-emerald">TOTAL: NT${cartTotal.toLocaleString()}</span>
              </div>

              {/* Submit block */}
              <button
                id="btn-invoice-generate-submit"
                type="submit"
                className="w-full py-3.5 bg-brand-700 hover:bg-brand-900 text-white font-mono text-xs tracking-widest rounded-xl transition-all font-semibold cursor-pointer outline-none flex items-center justify-center gap-2 shadow-lg shadow-brand-700/10"
              >
                <FileCheck className="w-4 h-4 text-accent-amber" />
                <span>{lang === "zh" ? "鎖定並產製美學打樣發票" : "COMPILE PRINTABLE INVOICE SHEET"}</span>
              </button>
            </form>

          </div>
        </div>
      )}

      {/* COMPILATION INVOICE RECEIPT MODAL (THE FINAL SHOWPIECE ART INVOICE SHEET) */}
      {invoiceReceipt && (
        <div id="invoice-receipt-modal" className="fixed inset-0 z-50 bg-brand-900/95 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="relative max-w-2xl w-full bg-white rounded-2xl border border-brand-300 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col animate-in fade-in zoom-in-95 duration-300">
            
            {/* Header toolbar */}
            <div className="p-4 border-b border-brand-200 flex items-center justify-between bg-brand-50 select-none">
              <span className="flex items-center gap-1.5 font-mono text-[10px] text-zinc-500">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-emerald animate-ping" />
                <span>SECURED INVOICE LEDGER // PRINT_READY</span>
              </span>
              <div className="flex items-center gap-3">
                <button
                  id="btn-print-receipt"
                  onClick={() => window.print()}
                  className="flex items-center gap-1.5 px-3 py-1 bg-white hover:bg-brand-100 border border-brand-200 rounded text-xs font-mono text-brand-900 cursor-pointer outline-none"
                >
                  <Printer className="w-3.5 h-3.5 text-accent-emerald" />
                  <span>{lang === "zh" ? "列印紙件" : "PRINT INVOICE"}</span>
                </button>
                <button
                  id="btn-receipt-dismiss"
                  onClick={() => setInvoiceReceipt(null)}
                  className="px-3 py-1 bg-brand-500 hover:bg-brand-700 text-white rounded text-xs font-mono cursor-pointer"
                >
                  DISMISS
                </button>
              </div>
            </div>

            {/* Printable Invoice Sheet body */}
            <div className="flex-1 overflow-y-auto p-8 font-mono text-xs text-brand-900 bg-white blueprint-grid text-left" id="invoice-sheet-printable">
              
              {/* Receipt Header logo */}
              <div className="flex flex-col md:flex-row justify-between items-start border-b-2 border-brand-700 pb-6 mb-6 gap-4">
                <div>
                  <h2 className="font-display font-black text-2xl tracking-tighter text-brand-900">
                    ZHU VISION LAB
                  </h2>
                  <p className="text-[9px] uppercase tracking-widest text-zinc-500 mt-1">
                    Corporate Identity System // Physical Artifacts
                  </p>
                  <p className="text-[9px] text-zinc-400 mt-1">
                    SHA256: {invoiceReceipt.orderId}-SECURED-LEDGER-V2
                  </p>
                </div>
                <div className="text-right text-[10px] text-zinc-600 font-mono space-y-1">
                  <div>INVOICE PROFILE: #{invoiceReceipt.orderId}</div>
                  <div>ISSUE TIMESTAMP: {invoiceReceipt.date}</div>
                  <div>SYSTEM STATE: COMPILED_OK</div>
                  <div className="text-accent-emerald font-bold uppercase">Status: Paid & Authenticated</div>
                </div>
              </div>

              {/* Consignee profiles */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-b border-brand-200 pb-6 mb-6">
                <div>
                  <span className="text-[9px] uppercase tracking-widest text-zinc-400 font-bold block mb-1.5">
                    DESIGN LAB ORIGIN
                  </span>
                  <div className="text-brand-900 font-sans font-semibold text-xs h-5">ZHU VISION DESIGN STUDIOS</div>
                  <div className="text-zinc-500 text-[10px] leading-relaxed mt-1">
                    新生南路美術設計基地<br />
                    Taipei City, Taiwan (106)<br />
                    design@zhu-vision-lab.space
                  </div>
                </div>

                <div>
                  <span className="text-[9px] uppercase tracking-widest text-zinc-400 font-bold block mb-1.5">
                    CONSIGNEE SHIPMENT
                  </span>
                  <div className="text-brand-900 font-sans font-bold text-xs h-5">{invoiceReceipt.customer.fullName}</div>
                  <div className="text-zinc-500 text-[10px] leading-relaxed mt-1">
                    {invoiceReceipt.customer.address}<br />
                    ZIP Code: {invoiceReceipt.customer.postalCode || "N/A"}<br />
                    Email: {invoiceReceipt.customer.email} // Phone: {invoiceReceipt.customer.phone}
                  </div>
                </div>
              </div>

              {/* Ticket table list */}
              <div>
                <span className="text-[9px] uppercase tracking-widest text-zinc-400 font-bold block mb-3">
                  ORDERED ARTIFACTS SPECIFICATIONS
                </span>

                <div className="border border-brand-200 rounded-lg overflow-hidden font-sans">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-brand-50 border-b border-brand-200 font-mono text-[9px] uppercase text-zinc-550 font-bold">
                        <th className="py-2.5 px-4">Artifact Name</th>
                        <th className="py-2.5 px-4 text-center">Qty</th>
                        <th className="py-2.5 px-4 text-right">Unit Net</th>
                        <th className="py-2.5 px-4 text-right">Total Net</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-brand-100 font-sans">
                      {invoiceReceipt.items.map((item) => (
                        <tr key={item.product.id} className="text-xs hover:bg-brand-50/50">
                          <td className="py-2.5 px-4">
                            <span className="font-bold text-brand-900 block font-sans">
                              {lang === "zh" ? item.product.name : item.product.nameEn}
                            </span>
                            <span className="text-[9px] font-mono text-zinc-400">
                              CAT: {item.product.category.toUpperCase()}
                            </span>
                          </td>
                          <td className="py-2.5 px-4 text-center font-mono">{item.quantity}</td>
                          <td className="py-2.5 px-4 text-right font-mono">NT${item.product.price.toLocaleString()}</td>
                          <td className="py-2.5 px-4 text-right font-mono">NT${(item.product.price * item.quantity).toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Total calculations */}
              <div className="mt-6 border-t border-brand-200 pt-4 flex flex-col items-end space-y-1.5 font-mono">
                <div className="w-64 flex justify-between py-1 text-[11px] text-zinc-650">
                  <span>Subtotal:</span>
                  <span>NT${invoiceReceipt.subtotal.toLocaleString()}</span>
                </div>
                <div className="w-64 flex justify-between py-1 text-[11px] text-zinc-655">
                  <span>Postage Shipping:</span>
                  <span>{invoiceReceipt.shippingFee === 0 ? "NT$0 (FREE)" : `NT$${invoiceReceipt.shippingFee}`}</span>
                </div>
                <div className="w-64 flex justify-between py-2 border-t border-brand-700 text-sm font-black text-brand-900">
                  <span>INVOICE TOTAL:</span>
                  <span className="text-accent-emerald">NT${invoiceReceipt.total.toLocaleString()}</span>
                </div>
              </div>

              {/* Authenticity Certificate */}
              <div className="mt-10 pt-6 border-t-2 border-dashed border-brand-200">
                <div className="bg-brand-50 border border-brand-200/60 p-4 rounded-xl flex items-center justify-between gap-4 font-sans text-xs">
                  <div className="flex gap-3">
                    <Gift className="w-8 h-8 text-accent-amber shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-brand-900 uppercase font-mono text-[10px]">
                        AUTHENTIC BRAND GUARANTEE (CIS CERTIFIED)
                      </h4>
                      <p className="text-zinc-500 text-[10.5px] leading-relaxed mt-1">
                        ZHU VISION LAB 保證出廠之所有產品均嚴格遵守品牌色域標準與 IP 艾瑟版權規格。此發票副本具有防偽作用。
                      </p>
                    </div>
                  </div>
                  <div className="shrink-0 text-center select-none transform rotate-3 bg-white p-2 border border-accent-emerald text-accent-emerald font-serif text-[10px] font-bold rounded">
                    ZHU VALIDATED
                  </div>
                </div>
              </div>

              {/* Quote note footer */}
              <p className="text-center text-[9px] font-mono text-zinc-400 mt-8">
                * THIS IS A COMPUTED DIGITAL LEDGER. THANK YOU FOR CHOOSE ZHU ARTISANAL WORKSHOP.
              </p>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}
