"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { products, brands, categories, WHATSAPP_NUMBER, type Product } from "@/lib/data";

// ─────────────────────────────────────────
// Cart types
// ─────────────────────────────────────────
type CartItem = { product: Product; qty: number };

// ─────────────────────────────────────────
// Stock Badge
// ─────────────────────────────────────────
function StockBadge({ stock }: { stock: number }) {
  if (stock === 0)
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-400 bg-red-400/10 px-2.5 py-1 rounded-full border border-red-400/20">
        <span className="w-1.5 h-1.5 rounded-full bg-red-400 inline-block" /> Sin stock
      </span>
    );
  if (stock <= 3)
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 bg-amber-400/10 px-2.5 py-1 rounded-full border border-amber-400/20 animate-pulse">
        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 inline-block" /> ⚡ Últimas {stock} unidades
      </span>
    );
  if (stock <= 7)
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-yellow-400 bg-yellow-400/10 px-2.5 py-1 rounded-full border border-yellow-400/20">
        <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 inline-block" /> Quedan {stock} unidades
      </span>
    );
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 bg-emerald-400/10 px-2.5 py-1 rounded-full border border-emerald-400/20">
      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" /> Disponible · {stock} en stock
    </span>
  );
}

// ─────────────────────────────────────────
// Tag Badge
// ─────────────────────────────────────────
function TagBadge({ tag }: { tag: string }) {
  if (tag === "LIMITED")
    return (
      <span className="absolute top-3 left-3 z-[3] text-[10px] font-bold tracking-widest text-white bg-transparent border border-white/60 px-2.5 py-0.5 rounded-full shadow-lg backdrop-blur-sm">
        LIMITED
      </span>
    );
  if (tag === "🔥 HOT")
    return (
      <span className="absolute top-3 left-3 z-[3] text-[10px] font-bold tracking-widest text-amber-300 bg-amber-400/10 border border-amber-400/30 px-2.5 py-0.5 rounded-full shadow-lg">
        🔥 HOT
      </span>
    );
  return (
    <span className="absolute top-3 left-3 z-[3] text-[10px] font-bold tracking-widest text-black bg-white px-2.5 py-0.5 rounded-full shadow-[0_2px_12px_rgba(255,255,255,0.3)]">
      DROP
    </span>
  );
}

// ─────────────────────────────────────────
// Cart Drawer
// ─────────────────────────────────────────
function CartDrawer({ cart, onClose, onQty, onCheckout }: {
  cart: CartItem[];
  onClose: () => void;
  onQty: (id: number, qty: number) => void;
  onCheckout: () => void;
}) {
  const total = cart.reduce((s, i) => s + i.product.price * i.qty, 0);

  return (
    <div className="fixed inset-0 z-[60] flex">
      <div className="flex-1 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      <div className="w-full max-w-sm bg-[#0f0f0f] border-l border-white/[0.07] flex flex-col h-full shadow-2xl">
        {/* Header */}
        <div className="px-5 py-4 border-b border-white/[0.06] flex items-center justify-between">
          <div>
            <h2 className="font-bold text-white tracking-tight">Tu carrito</h2>
            <p className="text-xs text-white/30 mt-0.5">{cart.reduce((s, i) => s + i.qty, 0)} productos</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-white/50 hover:text-white flex items-center justify-center transition-colors text-sm"
          >✕</button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
          {cart.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-4xl mb-3">🛒</p>
              <p className="text-white/30 text-sm">Tu carrito está vacío</p>
              <p className="text-white/20 text-xs mt-1">Agrega productos para pedir</p>
            </div>
          ) : cart.map(item => (
            <div key={item.product.id} className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.product.gradient} flex items-center justify-center text-2xl shrink-0`}>
                {item.product.emoji}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white truncate">{item.product.name}</p>
                <p className="text-xs text-white/40 truncate">{item.product.colorway}</p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  onClick={() => onQty(item.product.id, item.qty - 1)}
                  className="w-6 h-6 rounded-md bg-white/[0.06] hover:bg-white/[0.12] text-white text-xs flex items-center justify-center transition-colors"
                >−</button>
                <span className="text-sm font-bold text-white w-5 text-center">{item.qty}</span>
                <button
                  onClick={() => onQty(item.product.id, item.qty + 1)}
                  className="w-6 h-6 rounded-md bg-white/[0.06] hover:bg-white/[0.12] text-white text-xs flex items-center justify-center transition-colors"
                >+</button>
              </div>
              <p className="text-sm font-bold text-white w-16 text-right shrink-0">
                ${(item.product.price * item.qty).toFixed(2)}
              </p>
            </div>
          ))}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="p-5 border-t border-white/[0.06] flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-white/50">Total del pedido</span>
              <span className="text-2xl font-extrabold text-white">${total.toFixed(2)}</span>
            </div>
            <button
              onClick={onCheckout}
              className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl font-bold text-white bg-white/[0.08] hover:bg-white/[0.14] border border-white/20 hover:border-white/40 active:scale-[0.98] transition-all duration-150 shadow-[0_0_30px_rgba(255,255,255,0.07)] text-sm tracking-wide"
            >
              Ir al Checkout
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────
// Checkout Modal
// ─────────────────────────────────────────
function CheckoutModal({ cart, onClose }: { cart: CartItem[]; onClose: () => void }) {
  const [method, setMethod] = useState<"apple" | "card" | "paypal" | null>(null);
  const total = cart.reduce((s, i) => s + i.product.price * i.qty, 0);
  const waText = encodeURIComponent(
    "Hola, me interesa consultar disponibilidad de las siguientes piezas:\n" +
    cart.map(i => `• ${i.product.name} – ${i.product.colorway} (×${i.qty}) $${(i.product.price * i.qty).toFixed(2)}`).join("\n") +
    `\n\nTotal estimado: $${total.toFixed(2)}\n\nQuedo en espera de su atención. Gracias.`
  );

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={onClose} />
      <div className="relative w-full max-w-md bg-[#0c0c0c] border border-white/[0.09] rounded-3xl shadow-[0_0_80px_rgba(255,255,255,0.05)] overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-16 bg-gradient-to-r from-white/0 via-white/[0.05] to-white/0 blur-2xl pointer-events-none" />

        <div className="px-6 pt-6 pb-4 border-b border-white/[0.06] flex items-center justify-between relative">
          <div>
            <h2 className="text-xl font-black text-white tracking-tight">Checkout</h2>
            <p className="text-xs text-white/30 mt-0.5 tracking-wide">
              <span className="text-white/50">Total:</span>{" "}
              <span className="font-bold text-white">${total.toFixed(2)}</span>
            </p>
          </div>
          <button onClick={onClose}
            className="w-8 h-8 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-white/50 hover:text-white flex items-center justify-center transition-colors text-sm">
            ✕
          </button>
        </div>

        <div className="p-6 flex flex-col gap-3">
          <p className="text-[10px] text-white/30 uppercase tracking-widest font-semibold mb-1">Método de pago</p>

          {/* Apple Pay */}
          <button onClick={() => setMethod("apple")}
            className={`w-full py-3.5 rounded-2xl font-bold text-sm flex items-center justify-center gap-2.5 transition-all duration-200 border ${
              method === "apple"
                ? "bg-white text-black border-white shadow-[0_0_40px_rgba(255,255,255,0.18)]"
                : "bg-white/[0.04] border-white/[0.10] text-white hover:bg-white/[0.08] hover:border-white/20"
            }`}>
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
            </svg>
            Apple Pay
          </button>

          {/* Debit / Credit */}
          <button onClick={() => setMethod("card")}
            className={`w-full py-3.5 rounded-2xl font-bold text-sm flex items-center justify-center gap-2.5 transition-all duration-200 border ${
              method === "card"
                ? "bg-white/10 border-white/30 text-white shadow-[0_0_24px_rgba(255,255,255,0.07)]"
                : "bg-white/[0.04] border-white/[0.10] text-white/70 hover:bg-white/[0.08] hover:text-white hover:border-white/20"
            }`}>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
            </svg>
            Débito / Crédito
          </button>

          {method === "card" && (
            <div className="flex flex-col gap-2.5">
              <input type="text" placeholder="1234 5678 9012 3456" maxLength={19}
                className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.10] text-sm text-white placeholder-white/20 focus:outline-none focus:border-white/25 transition-colors font-mono tracking-[0.15em]" />
              <div className="flex gap-2.5">
                <input type="text" placeholder="MM/AA" maxLength={5}
                  className="flex-1 px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.10] text-sm text-white placeholder-white/20 focus:outline-none focus:border-white/25 transition-colors" />
                <input type="text" placeholder="CVV" maxLength={4}
                  className="flex-1 px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.10] text-sm text-white placeholder-white/20 focus:outline-none focus:border-white/25 transition-colors" />
              </div>
              <input type="text" placeholder="Nombre del titular"
                className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.10] text-sm text-white placeholder-white/20 focus:outline-none focus:border-white/25 transition-colors" />
            </div>
          )}

          {/* PayPal */}
          <button onClick={() => setMethod("paypal")}
            className={`w-full py-3.5 rounded-2xl font-bold text-sm flex items-center justify-center gap-2.5 transition-all duration-200 border ${
              method === "paypal"
                ? "bg-[#003087] border-[#009cde]/60 text-white shadow-[0_0_24px_rgba(0,156,222,0.2)]"
                : "bg-white/[0.04] border-white/[0.10] text-white/70 hover:bg-white/[0.08] hover:text-white hover:border-white/20"
            }`}>
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944.901C5.026.382 5.474 0 5.998 0h7.46c2.57 0 4.578.543 5.69 1.81 1.01 1.15 1.304 2.42 1.012 4.287-.023.143-.047.288-.077.437-.983 5.05-4.349 6.797-8.647 6.797h-2.19c-.524 0-.968.382-1.05.9l-1.12 7.106zm14.146-14.42a3.35 3.35 0 0 0-.607-.541c-.013.076-.026.175-.041.254-.93 4.778-4.005 7.201-9.138 7.201h-2.19a.563.563 0 0 0-.556.479l-1.187 7.527h-.506l-.24 1.516a.56.56 0 0 0 .554.647h3.882c.46 0 .85-.334.922-.788.06-.26.76-4.852.816-5.09a.932.932 0 0 1 .923-.788h.58c3.76 0 6.705-1.528 7.565-5.946.36-1.847.174-3.388-.777-4.471z"/>
            </svg>
            PayPal
          </button>

          <div className="flex items-center gap-3 my-1">
            <div className="flex-1 h-px bg-white/[0.06]" />
            <span className="text-[10px] text-white/20 tracking-widest uppercase">o confirmar</span>
            <div className="flex-1 h-px bg-white/[0.06]" />
          </div>

          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${waText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-4 rounded-2xl font-bold text-black bg-white hover:bg-gray-50 active:scale-[0.98] transition-all duration-150 shadow-[0_4px_32px_rgba(255,255,255,0.12)] text-sm tracking-wide"
          >
            Completar pedido
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
          <p className="text-[10px] text-white/15 text-center tracking-wide">
            Confirmación vía WhatsApp · Pago seguro · Tío Maza Sneakers
          </p>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────
// Product Card
// ─────────────────────────────────────────
const VIEWERS  = [8, 12, 5, 23, 7, 15, 4, 19, 11, 6, 14, 9];
const MINS_AGO = [2, 5, 12, 3, 8, 1, 15, 6, 4, 9, 7, 11];

function ProductCard({ product, large = false, onAdd }: {
  product: Product;
  large?: boolean;
  onAdd: (p: Product) => void;
}) {
  const [added, setAdded] = useState(false);
  const idx     = (product.id - 1) % 12;
  const viewers = VIEWERS[idx];
  const minsAgo = MINS_AGO[idx];
  const soldOut = product.stock === 0;

  const handleAdd = () => {
    if (soldOut) return;
    onAdd(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <article className={`group relative flex flex-col rounded-2xl overflow-hidden
      border border-white/[0.06] bg-[#111111]
      hover:border-white/20
      hover:shadow-[0_0_40px_rgba(255,255,255,0.04),0_12px_48px_rgba(0,0,0,0.7)]
      transition-all duration-300 ease-out hover:scale-[1.02]`}
    >
      {/* ── Image area ── */}
      <div className={`relative ${large ? "h-60" : "h-52"} bg-[#0d0d0d] flex items-center justify-center overflow-hidden`}>
        {/* Ambient color wash */}
        <div className={`absolute inset-0 bg-gradient-to-br ${product.gradient} opacity-[0.10] blur-3xl`} />
        {/* Central radial glow */}
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-44 h-44 bg-gradient-to-br ${product.gradient} rounded-full opacity-[0.15] blur-2xl`} />

        {/* Emoji fallback */}
        <span className="text-6xl select-none relative z-[1]">{product.emoji}</span>

        {/* Product image */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-contain p-6 drop-shadow-2xl z-[2]
            transition-all duration-500 group-hover:scale-110 group-hover:-translate-y-2"
          onError={(e) => { (e.target as HTMLImageElement).style.opacity = "0"; }}
        />

        {/* Badge */}
        <TagBadge tag={product.tag} />

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-[#111111] to-transparent z-[2]" />
      </div>

      {/* ── Content ── */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        {/* Brand + category */}
        <div className="flex gap-2 flex-wrap">
          <span className="text-[10px] font-semibold tracking-widest uppercase text-white/60 bg-white/[0.05] px-2 py-0.5 rounded-full border border-white/[0.08]">
            {product.brand}
          </span>
          <span className="text-[10px] font-semibold tracking-widest uppercase text-white/40 bg-white/[0.03] px-2 py-0.5 rounded-full border border-white/[0.06]">
            {product.category}
          </span>
        </div>

        {/* Name + colorway */}
        <div>
          <h3 className={`font-bold text-white leading-tight ${large ? "text-lg" : "text-base"}`}>{product.name}</h3>
          <p className="text-sm text-white/40 mt-0.5">{product.colorway}</p>
        </div>

        {/* Social proof */}
        {!soldOut && (
          <div className="flex flex-col gap-0.5">
            <p className="text-[11px] text-white/30 leading-none">👁 {viewers} personas viendo ahora</p>
            <p className="text-[11px] text-white/30 leading-none">🛒 Comprado hace {minsAgo} min</p>
          </div>
        )}

        {/* Stock */}
        <StockBadge stock={product.stock} />

        {/* Reviews */}
        {product.reviews.length > 0 && (
          <div className="flex flex-col gap-1 pt-2 border-t border-white/[0.05]">
            {product.reviews.slice(0, 2).map((r, i) => (
              <p key={i} className="text-[11px] text-white/25 leading-relaxed">
                <span className="text-white/40 font-semibold">{r.name}:</span>{" "}
                &ldquo;{r.text}&rdquo;
              </p>
            ))}
          </div>
        )}

        {/* Price + CTA */}
        <div className="mt-auto pt-2 flex items-center justify-between gap-3">
          <span className={`font-extrabold text-white tracking-tight ${large ? "text-3xl" : "text-2xl"}`}>
            ${product.price.toFixed(2)}
          </span>

          {soldOut ? (
            <button disabled className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white/20 bg-white/[0.03] border border-white/[0.06] cursor-not-allowed">
              Sin stock
            </button>
          ) : (
            <button
              onClick={handleAdd}
              className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 active:scale-95 ${
                added
                  ? "bg-emerald-500 text-white shadow-[0_4px_20px_rgba(16,185,129,0.4)]"
                  : "bg-white/[0.06] border border-white/[0.12] text-white/80 hover:bg-white/[0.10] hover:border-white/25 hover:text-white"
              }`}
            >
              {added ? "✓ Agregado" : "+ Agregar"}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

// ─────────────────────────────────────────
// Navbar
// ─────────────────────────────────────────
function Navbar({ cartCount, onCartOpen }: { cartCount: number; onCartOpen: () => void }) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.06] bg-[#0a0a0a]/90 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-md bg-white flex items-center justify-center shrink-0">
            <span className="text-black font-black text-xs tracking-tighter">TM</span>
          </div>
          <span className="text-lg font-extrabold tracking-tight leading-none">
            <span className="text-white">Tío Maza</span>
            <span className="block text-[10px] font-semibold tracking-widest uppercase text-white/35">Sneakers</span>
          </span>
        </div>

        <div className="hidden sm:flex items-center gap-6 text-sm text-white/40">
          <a href="#catalogo" className="hover:text-white transition-colors tracking-wide">Collection</a>
          <a href="#catalogo" className="hover:text-white transition-colors tracking-wide">Sneakers</a>
          <a href="#catalogo" className="hover:text-white transition-colors tracking-wide">Apparel</a>
          <a href="#catalogo" className="hover:text-white transition-colors tracking-wide">Accessories</a>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onCartOpen}
            className="relative flex items-center gap-2 bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] hover:border-white/20 px-3 py-2 rounded-xl transition-all duration-150"
          >
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span className="text-sm font-semibold text-white hidden sm:block">Carrito</span>
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-white text-black text-[10px] font-extrabold flex items-center justify-center">
                {cartCount > 9 ? "9+" : cartCount}
              </span>
            )}
          </button>
          <Link href="/admin" className="text-xs font-semibold text-white/15 hover:text-white/40 transition-colors px-2">
            Admin
          </Link>
        </div>
      </div>
    </nav>
  );
}

// ─────────────────────────────────────────
// Hero
// ─────────────────────────────────────────
function Hero({ totalProducts }: { totalProducts: number }) {
  return (
    <section className="relative pt-32 pb-24 px-4 overflow-hidden">
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
          backgroundSize: "48px 48px"
        }}
      />
      {/* Ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-white/[0.03] rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-20 right-0 w-[350px] h-[350px] bg-white/[0.02] rounded-full blur-[100px] pointer-events-none" />

      <div className="relative max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-white/50 bg-white/[0.04] border border-white/[0.08] px-4 py-2 rounded-full mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-white/60 animate-pulse inline-block" />
          {totalProducts} piezas exclusivas · Boutique privada
        </div>

        <h1 className="text-5xl sm:text-7xl font-black tracking-tight text-white leading-none mb-4">
          Exclusive
          <br />
          <span className="text-gradient-silver">Streetwear</span>
        </h1>

        <p className="text-base sm:text-lg text-white/35 max-w-lg mx-auto mb-3 leading-relaxed font-light tracking-wide">
          Premium sneakers, apparel and accessories.
        </p>
        <p className="text-sm text-white/25 max-w-lg mx-auto mb-10 leading-relaxed">
          Drops limitados · Piezas exclusivas · Consulta disponibilidad vía WhatsApp
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a href="#catalogo"
            className="px-8 py-3.5 rounded-2xl font-bold text-black bg-white hover:bg-gray-100 active:scale-95 transition-all duration-150 shadow-[0_0_30px_rgba(255,255,255,0.15)] text-sm tracking-wide">
            Explore Collection
          </a>
          <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer"
            className="px-8 py-3.5 rounded-2xl font-bold text-white/70 bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.08] hover:text-white active:scale-95 transition-all duration-150 text-sm tracking-wide">
            Private Order
          </a>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────
// Filter Bar
// ─────────────────────────────────────────
function FilterBar({
  selectedBrand, setSelectedBrand,
  selectedCategory, setSelectedCategory,
  searchQuery, setSearchQuery,
  total,
}: {
  selectedBrand: string; setSelectedBrand: (v: string) => void;
  selectedCategory: string; setSelectedCategory: (v: string) => void;
  searchQuery: string; setSearchQuery: (v: string) => void;
  total: number;
}) {
  return (
    <div className="sticky top-16 z-40 bg-[#0a0a0a]/95 backdrop-blur-xl border-b border-white/[0.05] py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        <div className="relative flex-1 min-w-0">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Buscar sneakers, ropa o marca..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-sm text-white placeholder-white/20 focus:outline-none focus:border-white/20 transition-colors"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {brands.slice(0, 6).map((brand) => (
            <button key={brand} onClick={() => setSelectedBrand(brand)}
              className={`text-xs font-semibold px-3 py-2 rounded-xl border transition-all duration-150 whitespace-nowrap ${
                selectedBrand === brand
                  ? "bg-white/10 border-white/30 text-white"
                  : "bg-white/[0.02] border-white/[0.06] text-white/35 hover:text-white/60 hover:border-white/15"
              }`}
            >{brand}</button>
          ))}
        </div>
        <div className="flex gap-2 flex-wrap">
          {categories.map((cat) => (
            <button key={cat} onClick={() => setSelectedCategory(cat)}
              className={`text-xs font-semibold px-3 py-2 rounded-xl border transition-all duration-150 whitespace-nowrap ${
                selectedCategory === cat
                  ? "bg-white/10 border-white/30 text-white"
                  : "bg-white/[0.02] border-white/[0.06] text-white/35 hover:text-white/60 hover:border-white/15"
              }`}
            >{cat}</button>
          ))}
        </div>
        <span className="text-xs text-white/20 whitespace-nowrap ml-auto hidden sm:block">
          {total} resultado{total !== 1 ? "s" : ""}
        </span>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────
// Footer
// ─────────────────────────────────────────
function Footer() {
  return (
    <footer className="border-t border-white/[0.05] mt-24 py-12 px-4">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded-md bg-white flex items-center justify-center shrink-0">
            <span className="text-black font-black text-[9px] tracking-tighter">TM</span>
          </div>
          <span className="font-bold text-white/70 tracking-wide">Tío Maza Sneakers</span>
        </div>
        <p className="text-xs text-white/15 tracking-wide">
          Exclusive Streetwear · Premium Drops · Boutique Privada
        </p>
        <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer"
          className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors">
          Contacto por WhatsApp →
        </a>
      </div>
    </footer>
  );
}

// ─────────────────────────────────────────
// Main Page
// ─────────────────────────────────────────
export default function HomePage() {
  const [selectedBrand,    setSelectedBrand]    = useState("Todas");
  const [selectedCategory, setSelectedCategory] = useState("Todas");
  const [searchQuery,      setSearchQuery]      = useState("");
  const [cart,             setCart]             = useState<CartItem[]>([]);
  const [cartOpen,         setCartOpen]         = useState(false);
  const [checkoutOpen,     setCheckoutOpen]     = useState(false);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(i => i.product.id === product.id);
      if (existing) return prev.map(i => i.product.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { product, qty: 1 }];
    });
  };

  const updateQty = (id: number, qty: number) => {
    if (qty <= 0) setCart(prev => prev.filter(i => i.product.id !== id));
    else           setCart(prev => prev.map(i => i.product.id === id ? { ...i, qty } : i));
  };

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  const filtered = useMemo(() => products.filter((p) => {
    const matchBrand    = selectedBrand    === "Todas" || p.brand === selectedBrand;
    const matchCategory = selectedCategory === "Todas" || p.category === selectedCategory;
    const matchSearch   = searchQuery === "" ||
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.colorway.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.brand.toLowerCase().includes(searchQuery.toLowerCase());
    return matchBrand && matchCategory && matchSearch;
  }), [selectedBrand, selectedCategory, searchQuery]);

  const topSellers  = useMemo(() => products.filter(p => p.featured && p.stock > 0).slice(0, 4), []);
  const isFiltering = selectedBrand !== "Todas" || selectedCategory !== "Todas" || searchQuery !== "";

  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <Navbar cartCount={cartCount} onCartOpen={() => setCartOpen(true)} />

      {cartOpen && (
        <CartDrawer
          cart={cart}
          onClose={() => setCartOpen(false)}
          onQty={updateQty}
          onCheckout={() => { setCartOpen(false); setCheckoutOpen(true); }}
        />
      )}

      {checkoutOpen && (
        <CheckoutModal cart={cart} onClose={() => setCheckoutOpen(false)} />
      )}

      <Hero totalProducts={products.filter(p => p.stock > 0).length} />

      {/* ── Drops destacados ── */}
      {!isFiltering && topSellers.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 mb-20">
          <div className="flex items-center gap-3 mb-8">
            <h2 className="text-2xl font-extrabold text-white tracking-tight">Featured Drops</h2>
            <div className="flex-1 h-px bg-gradient-to-r from-white/15 to-transparent" />
            <span className="text-xs text-white/25 tracking-widest uppercase">Este mes</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {topSellers.map(p => <ProductCard key={p.id} product={p} large onAdd={addToCart} />)}
          </div>
        </section>
      )}

      {/* ── Full catalog ── */}
      <section id="catalogo">
        <FilterBar
          selectedBrand={selectedBrand}       setSelectedBrand={setSelectedBrand}
          selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory}
          searchQuery={searchQuery}           setSearchQuery={setSearchQuery}
          total={filtered.length}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
          <div className="flex items-center gap-3 mb-8">
            <h2 className="text-xl font-bold text-white tracking-tight">Latest Collection</h2>
            <div className="flex-1 h-px bg-gradient-to-r from-white/[0.08] to-transparent" />
            <span className="text-sm text-white/25">{filtered.length} productos</span>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-24">
              <p className="text-5xl mb-4">🔍</p>
              <p className="text-white/35 text-lg font-medium">Sin resultados</p>
              <p className="text-white/20 text-sm mt-1">Probá con otro filtro</p>
              <button
                onClick={() => { setSelectedBrand("Todas"); setSelectedCategory("Todas"); setSearchQuery(""); }}
                className="mt-6 text-sm text-white/50 hover:text-white underline underline-offset-2 transition-colors"
              >Limpiar filtros</button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filtered.map(p => <ProductCard key={p.id} product={p} onAdd={addToCart} />)}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
