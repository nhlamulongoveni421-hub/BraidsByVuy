import React, { useState } from "react";
import { ShoppingCart, Tag, Star, ChevronRight, ArrowLeft, ShieldCheck, Check, RefreshCw } from "lucide-react";
import { Product, CartItem } from "../types";
import { PRODUCTS } from "../data";

interface ShopViewProps {
  cart: CartItem[];
  onAddToCart: (product: Product, qty: number) => void;
  onRemoveFromCart: (productId: string) => void;
  onClearCart: () => void;
  onOpenCart: () => void;
  isCartOpen: boolean;
  onCloseCart: () => void;
}

export default function ShopView({
  cart,
  onAddToCart,
  onRemoveFromCart,
  onClearCart,
  onOpenCart,
  isCartOpen,
  onCloseCart,
}: ShopViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<"all" | "haircare" | "wigs">("all");
  const [selectedProductSlug, setSelectedProductSlug] = useState<string | null>(null);
  
  // Checkout flow state
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutDetails, setCheckoutDetails] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderConfirmation, setOrderConfirmation] = useState<{ orderId: string; message: string } | null>(null);

  const filteredProducts = selectedCategory === "all"
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === selectedCategory);

  const activeProduct = PRODUCTS.find(p => p.slug === selectedProductSlug);

  const totalCartCost = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cart, details: checkoutDetails }),
      });
      const data = await res.json();
      if (data.success) {
        setOrderConfirmation({
          orderId: data.orderId,
          message: data.message,
        });
        onClearCart();
      }
    } catch (err) {
      console.error("Checkout failed:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleQtyChange = (product: Product, value: number) => {
    if (value <= 0) {
      onRemoveFromCart(product.id);
    } else {
      onAddToCart(product, value);
    }
  };

  // Render individual product detail sub-view
  if (activeProduct) {
    const p = activeProduct;
    const ratingSum = p.reviews.reduce((acc, r) => acc + r.rating, 0);
    const avgRating = p.reviews.length ? (ratingSum / p.reviews.length).toFixed(1) : "5.0";

    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 font-sans">
        {/* Back navigation button */}
        <button
          onClick={() => setSelectedProductSlug(null)}
          className="flex items-center space-x-2 text-sm text-charcoal-500 hover:text-charcoal-900 transition-colors mb-8 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span className="uppercase tracking-widest text-xs">Back to Shop</span>
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* Product Image Frame */}
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-full h-full border border-gold-200 pointer-events-none -z-10" />
            <img
              src={p.image}
              alt={p.name}
              className="w-full object-cover aspect-square shadow-sm border border-linen-200"
            />
          </div>

          {/* Product Details Specs */}
          <div className="space-y-6">
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] font-sans font-bold text-gold-500">
                {p.category === "haircare" ? "Organic Hair Care" : "Synthetic Afro Wigs"}
              </span>
              <h2 className="font-serif text-3xl text-charcoal-900 tracking-tight leading-tight mt-1">
                {p.name}
              </h2>

              <div className="flex items-center space-x-2 mt-2">
                <div className="flex text-gold-500">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={`w-3.5 h-3.5 ${i < Math.round(parseFloat(avgRating)) ? "fill-gold-500" : ""}`} />
                  ))}
                </div>
                <span className="text-xs text-charcoal-500 font-medium">({p.reviews.length} Customer Reviews)</span>
              </div>
            </div>

            <div className="border-y border-linen-200 py-4 flex items-center justify-between">
              <span className="text-sm uppercase tracking-wider text-charcoal-500">PRICE</span>
              <span className="font-serif text-2xl font-bold text-charcoal-900">ZAR {p.price}</span>
            </div>

            <div className="space-y-2">
              <h4 className="font-serif text-base font-semibold text-charcoal-900">Product Profile</h4>
              <p className="text-xs text-charcoal-600 leading-relaxed font-light">{p.description}</p>
            </div>

            {p.ingredients && (
              <div className="space-y-1 bg-linen-100 p-4 border border-linen-200">
                <h5 className="text-xs font-semibold text-charcoal-900 uppercase tracking-wider">Botanical Ingredients</h5>
                <p className="text-[11px] text-charcoal-600 leading-relaxed font-light italic">{p.ingredients}</p>
              </div>
            )}

            {p.howToUse && (
              <div className="space-y-1">
                <h5 className="text-xs font-semibold text-charcoal-900 uppercase tracking-wider">Nomvuyo’s Application Ritual</h5>
                <p className="text-[11px] text-charcoal-600 leading-relaxed font-light">{p.howToUse}</p>
              </div>
            )}

            <button
              onClick={() => {
                onAddToCart(p, 1);
                onOpenCart();
              }}
              className="w-full text-center py-4 bg-charcoal-900 hover:bg-gold-500 text-white font-sans text-xs uppercase tracking-widest font-bold transition-colors duration-300 shadow-sm flex items-center justify-center space-x-2"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>Add to Crown Ritual</span>
            </button>
          </div>
        </div>

        {/* Product Reviews section */}
        <div className="mt-16 pt-12 border-t border-linen-200 space-y-6">
          <h3 className="font-serif text-2xl text-charcoal-900">Verified Client Reviews</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {p.reviews.map((r, i) => (
              <div key={i} className="bg-white border border-linen-200 p-6 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-xs text-charcoal-900">{r.author}</span>
                  <div className="flex text-gold-500">
                    {Array.from({ length: r.rating }).map((_, starIdx) => (
                      <Star key={starIdx} className="w-3 h-3 fill-gold-500" />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-charcoal-600 font-sans italic leading-relaxed">"{r.comment}"</p>
                <p className="text-[9px] text-charcoal-400 font-sans text-right mt-2">{r.date}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 font-sans relative">
      {/* Editorial Title */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-xs uppercase tracking-[0.25em] font-medium text-gold-500 block mb-3">
          The Apothecary
        </span>
        <h2 className="font-serif text-4xl md:text-5xl text-charcoal-900 tracking-tight leading-tight">
          Nurture & Accessories
        </h2>
        <p className="text-xs text-charcoal-500 mt-3 max-w-md mx-auto leading-relaxed font-light">
          Shop our hand-formulated natural oil blends, soothing hydration mists, and signature synthetic curly afro wigs designed to let your crown flourish.
        </p>
        <div className="h-[1px] w-16 bg-gold-400 mx-auto mt-6" />
      </div>

      {/* Category Filter Pills */}
      <div className="flex justify-center space-x-3 mb-12">
        {(["all", "haircare", "wigs"] as const).map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-5 py-2.5 text-xs font-sans uppercase tracking-widest font-medium transition-all duration-300 border ${
              selectedCategory === cat
                ? "bg-charcoal-900 text-white border-charcoal-900"
                : "bg-white text-charcoal-500 border-linen-200 hover:text-charcoal-900"
            }`}
          >
            {cat === "all" ? "All Products" : cat === "haircare" ? "Haircare Therapy" : "Afralon Wigs"}
          </button>
        ))}
      </div>

      {/* Grid of Retail Items */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProducts.map(p => (
          <div
            key={p.id}
            onClick={() => setSelectedProductSlug(p.slug)}
            className="group bg-white border border-linen-200 overflow-hidden cursor-pointer flex flex-col h-full hover:shadow-md transition-editorial"
          >
            {/* Image Box */}
            <div className="relative overflow-hidden aspect-square border-b border-linen-100 bg-linen-100">
              <img
                src={p.image}
                alt={p.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute bottom-3 right-3 bg-white/90 text-charcoal-900 text-[10px] tracking-widest uppercase font-sans font-bold px-3 py-1.5 backdrop-blur-sm border border-linen-200">
                ZAR {p.price}
              </div>
            </div>

            {/* Info details */}
            <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
              <div className="space-y-1">
                <span className="text-[9px] uppercase tracking-widest font-sans font-semibold text-gold-500">
                  {p.category === "haircare" ? "Botanical Care" : "Afralon Premium"}
                </span>
                <h3 className="font-serif text-lg text-charcoal-900 font-medium group-hover:text-gold-500 transition-colors">
                  {p.name}
                </h3>
                <p className="text-xs text-charcoal-500 line-clamp-2 font-light leading-relaxed">
                  {p.description}
                </p>
              </div>

              <div className="pt-4 border-t border-linen-100 flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-widest font-sans font-bold text-charcoal-900 group-hover:text-gold-500 transition-colors">
                  Discover Specifications →
                </span>
                <span className="text-xs font-serif font-bold text-charcoal-900">
                  ZAR {p.price}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Slide-out Sidebar Shopping Cart */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden font-sans">
          <div className="absolute inset-0 bg-charcoal-900/60 backdrop-blur-sm transition-opacity" onClick={onCloseCart} />

          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-md bg-linen-50 border-l border-linen-200 shadow-xl flex flex-col h-full">
              {/* Cart Header */}
              <div className="px-6 py-6 border-b border-linen-200 flex items-center justify-between">
                <h3 className="font-serif text-2xl text-charcoal-900">Shopping Cart</h3>
                <button onClick={onCloseCart} className="text-charcoal-500 hover:text-charcoal-900 font-sans text-xs uppercase tracking-widest">
                  Close
                </button>
              </div>

              {/* Cart Item list */}
              <div className="flex-grow overflow-y-auto px-6 py-4 space-y-4">
                {cart.length === 0 ? (
                  <div className="text-center py-12 space-y-3">
                    <p className="text-sm text-charcoal-500">Your cart is currently empty.</p>
                    <button
                      onClick={onCloseCart}
                      className="px-6 py-2 border border-charcoal-900 text-xs font-sans uppercase tracking-widest font-semibold hover:bg-charcoal-900 hover:text-white transition-colors"
                    >
                      Browse Apothecary
                    </button>
                  </div>
                ) : (
                  cart.map(item => (
                    <div key={item.product.id} className="flex items-center space-x-4 p-3 bg-white border border-linen-200 rounded-sm">
                      <img src={item.product.image} alt={item.product.name} className="w-16 h-16 object-cover rounded-sm border border-linen-100 shrink-0" />
                      <div className="flex-grow min-w-0">
                        <h4 className="font-serif text-sm text-charcoal-900 font-semibold truncate">{item.product.name}</h4>
                        <p className="text-xs text-charcoal-500 mt-0.5">ZAR {item.product.price}</p>
                        
                        {/* Quantity picker control */}
                        <div className="flex items-center space-x-2.5 mt-2">
                          <button
                            onClick={() => handleQtyChange(item.product, item.quantity - 1)}
                            className="w-5 h-5 bg-linen-100 border border-linen-200 text-xs rounded-sm hover:bg-linen-200"
                          >
                            -
                          </button>
                          <span className="text-xs font-semibold">{item.quantity}</span>
                          <button
                            onClick={() => handleQtyChange(item.product, item.quantity + 1)}
                            className="w-5 h-5 bg-linen-100 border border-linen-200 text-xs rounded-sm hover:bg-linen-200"
                          >
                            +
                          </button>
                        </div>
                      </div>
                      <button
                        onClick={() => onRemoveFromCart(item.product.id)}
                        className="text-xs text-red-500 hover:text-red-700"
                      >
                        Remove
                      </button>
                    </div>
                  ))
                )}
              </div>

              {/* Cart Footer */}
              {cart.length > 0 && (
                <div className="px-6 py-6 border-t border-linen-200 bg-white space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-charcoal-500">Subtotal</span>
                    <span className="font-serif text-lg font-bold text-charcoal-900">ZAR {totalCartCost}</span>
                  </div>
                  <p className="text-[10px] text-charcoal-400">
                    Calculated with secure local Sandton delivery or private studio pickup.
                  </p>
                  <button
                    onClick={() => {
                      onCloseCart();
                      setIsCheckoutOpen(true);
                    }}
                    className="w-full text-center py-3 bg-charcoal-900 hover:bg-gold-500 text-white font-sans text-xs uppercase tracking-widest font-bold transition-colors"
                  >
                    Secure Checkout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Checkout Modal Frame */}
      {isCheckoutOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 font-sans bg-charcoal-900/60 backdrop-blur-sm">
          <div className="bg-linen-50 border border-linen-200 p-6 md:p-8 max-w-lg w-full relative max-h-[90vh] overflow-y-auto shadow-2xl">
            <button
              onClick={() => {
                setIsCheckoutOpen(false);
                setOrderConfirmation(null);
              }}
              className="absolute top-4 right-4 text-charcoal-500 hover:text-charcoal-900 text-xs font-semibold uppercase"
            >
              Cancel
            </button>

            {orderConfirmation ? (
              <div className="text-center py-8 space-y-4">
                <div className="w-12 h-12 bg-green-100 border border-green-300 rounded-full flex items-center justify-center mx-auto text-green-600">
                  <Check className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-2xl text-charcoal-900">Purchase Approved</h3>
                <p className="text-xs text-charcoal-500 tracking-wider">ORDER ID: {orderConfirmation.orderId}</p>
                <p className="text-xs text-charcoal-600 leading-relaxed max-w-sm mx-auto">
                  {orderConfirmation.message}
                </p>
                <div className="pt-4 border-t border-linen-200 flex items-center justify-center space-x-2 text-[10px] text-charcoal-400">
                  <ShieldCheck className="w-4 h-4 text-gold-500" />
                  <span>Verified Safe Sandton Merchant PTY Ltd</span>
                </div>
                <button
                  onClick={() => {
                    setIsCheckoutOpen(false);
                    setOrderConfirmation(null);
                  }}
                  className="px-6 py-2 bg-charcoal-900 hover:bg-gold-500 text-white text-xs uppercase tracking-widest font-semibold"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                <div className="text-center">
                  <h3 className="font-serif text-2xl text-charcoal-900">Secure Checkout</h3>
                  <p className="text-xs text-charcoal-500 mt-1">Total Due: ZAR {totalCartCost}</p>
                </div>

                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-charcoal-900 uppercase tracking-widest">1. Delivery Coordinates</h4>
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="Full Name"
                      required
                      value={checkoutDetails.name}
                      onChange={e => setCheckoutDetails({ ...checkoutDetails, name: e.target.value })}
                      className="bg-white border border-linen-200 p-2.5 text-xs w-full focus:outline-none focus:border-gold-400"
                    />
                    <input
                      type="email"
                      placeholder="Email Address"
                      required
                      value={checkoutDetails.email}
                      onChange={e => setCheckoutDetails({ ...checkoutDetails, email: e.target.value })}
                      className="bg-white border border-linen-200 p-2.5 text-xs w-full focus:outline-none focus:border-gold-400"
                    />
                    <input
                      type="tel"
                      placeholder="WhatsApp Phone"
                      required
                      value={checkoutDetails.phone}
                      onChange={e => setCheckoutDetails({ ...checkoutDetails, phone: e.target.value })}
                      className="bg-white border border-linen-200 p-2.5 text-xs w-full focus:outline-none focus:border-gold-400 col-span-2"
                    />
                    <input
                      type="text"
                      placeholder="Street Address (Sandton/Wendywood)"
                      required
                      value={checkoutDetails.address}
                      onChange={e => setCheckoutDetails({ ...checkoutDetails, address: e.target.value })}
                      className="bg-white border border-linen-200 p-2.5 text-xs w-full focus:outline-none focus:border-gold-400 col-span-2"
                    />
                    <input
                      type="text"
                      placeholder="City"
                      required
                      value={checkoutDetails.city}
                      onChange={e => setCheckoutDetails({ ...checkoutDetails, city: e.target.value })}
                      className="bg-white border border-linen-200 p-2.5 text-xs w-full focus:outline-none focus:border-gold-400"
                    />
                    <input
                      type="text"
                      placeholder="Postal Code"
                      required
                      value={checkoutDetails.postalCode}
                      onChange={e => setCheckoutDetails({ ...checkoutDetails, postalCode: e.target.value })}
                      className="bg-white border border-linen-200 p-2.5 text-xs w-full focus:outline-none focus:border-gold-400"
                    />
                  </div>
                </div>

                <div className="space-y-2 pt-2 border-t border-linen-200">
                  <h4 className="text-xs font-bold text-charcoal-900 uppercase tracking-widest">2. Payment Parameters</h4>
                  <div className="grid grid-cols-3 gap-3">
                    <input
                      type="text"
                      placeholder="Card Number"
                      required
                      value={checkoutDetails.cardNumber}
                      onChange={e => setCheckoutDetails({ ...checkoutDetails, cardNumber: e.target.value })}
                      className="bg-white border border-linen-200 p-2.5 text-xs w-full focus:outline-none focus:border-gold-400 col-span-3"
                    />
                    <input
                      type="text"
                      placeholder="MM/YY"
                      required
                      value={checkoutDetails.expiry}
                      onChange={e => setCheckoutDetails({ ...checkoutDetails, expiry: e.target.value })}
                      className="bg-white border border-linen-200 p-2.5 text-xs w-full focus:outline-none focus:border-gold-400 col-span-2"
                    />
                    <input
                      type="text"
                      placeholder="CVV"
                      required
                      value={checkoutDetails.cvv}
                      onChange={e => setCheckoutDetails({ ...checkoutDetails, cvv: e.target.value })}
                      className="bg-white border border-linen-200 p-2.5 text-xs w-full focus:outline-none focus:border-gold-400"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-linen-200 flex items-center justify-between text-xs text-charcoal-500">
                  <span className="flex items-center space-x-1.5">
                    <ShieldCheck className="w-4 h-4 text-green-600" />
                    <span>SSL Encrypted Secure Port</span>
                  </span>
                  <span>ZAR {totalCartCost}</span>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-charcoal-900 hover:bg-gold-500 text-white text-xs uppercase tracking-widest font-bold transition-all flex items-center justify-center space-x-2"
                >
                  {isSubmitting ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Transacting...</span>
                    </>
                  ) : (
                    <span>Approve Secured Transaction</span>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
