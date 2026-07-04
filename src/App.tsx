import { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Chatbot from "./components/Chatbot";
import PolicyModal from "./components/PolicyModal";

// Modular page views
import HomeView from "./components/HomeView";
import AboutView from "./components/AboutView";
import ServicesView from "./components/ServicesView";
import ShopView from "./components/ShopView";
import JournalView from "./components/JournalView";
import ContactView from "./components/ContactView";
import BookingFlow from "./components/BookingFlow";

import { Product, CartItem } from "./types";

export default function App() {
  const [currentView, setCurrentView] = useState<string>("home");
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);
  
  // Shopping cart client-side state
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Policy Modal state
  const [activePolicy, setActivePolicy] = useState<string | null>(null);

  // Scroll to top of window on view transition
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentView, selectedServiceId]);

  // Add items to retail shopping cart
  const handleAddToCart = (product: Product, quantity: number) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.product.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: quantity }
            : item
        );
      }
      return [...prevCart, { product, quantity }];
    });
  };

  // Remove items from retail cart
  const handleRemoveFromCart = (productId: string) => {
    setCart(prevCart => prevCart.filter(item => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Safe navigation controller
  const handleNavigate = (viewId: string) => {
    setCurrentView(viewId);
    if (viewId !== "services") {
      // Clear style selection if navigating away from services menu
      setSelectedServiceId(null);
    }
  };

  // Home Page service pillar click drill-down
  const handleSelectServiceFromHome = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    setCurrentView("services");
  };

  // Service spec page "Book This Style" auto-redirect
  const handleNavigateToBooking = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    setCurrentView("book-now");
  };

  return (
    <div className="min-h-screen flex flex-col bg-linen-50 selection:bg-gold-200">
      
      {/* Universal Sticky Editorial Header */}
      <Header
        currentView={currentView}
        onNavigate={handleNavigate}
        cart={cart}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {/* Main Responsive Routing Canvas */}
      <main className="flex-grow">
        {currentView === "home" && (
          <HomeView
            onNavigate={handleNavigate}
            onSelectService={handleSelectServiceFromHome}
          />
        )}

        {currentView === "about" && (
          <AboutView
            onNavigate={handleNavigate}
          />
        )}

        {currentView === "services" && (
          <ServicesView
            selectedServiceId={selectedServiceId}
            onClearServiceId={() => setSelectedServiceId(null)}
            onSelectServiceId={(id) => setSelectedServiceId(id)}
            onNavigateToBooking={handleNavigateToBooking}
          />
        )}

        {currentView === "shop" && (
          <ShopView
            cart={cart}
            onAddToCart={handleAddToCart}
            onRemoveFromCart={handleRemoveFromCart}
            onClearCart={handleClearCart}
            onOpenCart={() => setIsCartOpen(true)}
            isCartOpen={isCartOpen}
            onCloseCart={() => setIsCartOpen(false)}
          />
        )}

        {currentView === "journal" && (
          <JournalView />
        )}

        {currentView === "contact" && (
          <ContactView />
        )}

        {currentView === "book-now" && (
          <BookingFlow
            initialServiceId={selectedServiceId}
            onClearInitialServiceId={() => setSelectedServiceId(null)}
          />
        )}
      </main>

      {/* Universal Footer section with newsletter */}
      <Footer
        onNavigate={handleNavigate}
        onOpenPolicy={(policy) => setActivePolicy(policy)}
      />

      {/* Universal Virtual Assistant Chatbot bubble */}
      <Chatbot />

      {/* Slide-over Refund, Privacy, and Terms Modals */}
      <PolicyModal
        policyType={activePolicy}
        onClose={() => setActivePolicy(null)}
      />

    </div>
  );
}
