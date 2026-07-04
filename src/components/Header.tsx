import { useState } from "react";
import { Menu, X, ShoppingBag, PhoneCall } from "lucide-react";
import { CartItem } from "../types";

interface HeaderProps {
  currentView: string;
  onNavigate: (view: string) => void;
  cart: CartItem[];
  onOpenCart: () => void;
}

export default function Header({ currentView, onNavigate, cart, onOpenCart }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "services", label: "Services" },
    { id: "shop", label: "Shop" },
    { id: "journal", label: "Journal" },
    { id: "contact", label: "Contact" },
  ];

  const totalCartItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  const handleNavClick = (viewId: string) => {
    onNavigate(viewId);
    setIsOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-linen-50/90 backdrop-blur-md border-b border-linen-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo Brand */}
          <div 
            className="flex-shrink-0 cursor-pointer group"
            onClick={() => handleNavClick("home")}
          >
            <h1 className="font-serif text-2xl tracking-wide text-charcoal-900 group-hover:text-gold-500 transition-colors duration-300">
              BraidsByVuyo
            </h1>
            <p className="text-[10px] uppercase tracking-[0.3em] font-sans text-linen-600 -mt-1 group-hover:text-charcoal-900 transition-colors duration-300">
              SANDTON • SOUTH AFRICA
            </p>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-sm tracking-wider uppercase font-sans font-medium transition-colors duration-300 pb-1 border-b ${
                  currentView === item.id
                    ? "text-charcoal-900 border-gold-400"
                    : "text-charcoal-500 border-transparent hover:text-charcoal-900 hover:border-linen-300"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center space-x-4">
            {/* Quick Contact Line */}
            <a 
              href="https://wa.me/27645536739" 
              target="_blank" 
              referrerPolicy="no-referrer"
              className="hidden lg:flex items-center space-x-2 text-xs uppercase tracking-wider font-sans text-charcoal-600 hover:text-gold-500 transition-colors"
            >
              <PhoneCall className="w-3.5 h-3.5 text-gold-400" />
              <span>+27 64 553 6739</span>
            </a>

            {/* Shopping Bag Button */}
            <button 
              onClick={onOpenCart}
              className="relative p-2 text-charcoal-700 hover:text-gold-500 transition-colors"
              aria-label="Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalCartItems > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-[10px] font-sans font-bold leading-none text-white bg-gold-500 rounded-full">
                  {totalCartItems}
                </span>
              )}
            </button>

            {/* Persistent Book Now CTA */}
            <button
              onClick={() => handleNavClick("book-now")}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-sans uppercase tracking-widest font-bold text-white bg-charcoal-900 hover:bg-gold-500 transition-colors duration-300 shadow-sm"
            >
              Book Now
            </button>

            {/* Mobile Menu Toggle */}
            <div className="md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 text-charcoal-700 hover:text-charcoal-900"
                aria-label="Toggle Menu"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {isOpen && (
        <div className="md:hidden border-t border-linen-200 bg-linen-50/98 backdrop-blur-lg animate-fade-in">
          <div className="px-2 pt-4 pb-6 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`block w-full text-left px-4 py-3 text-sm uppercase tracking-widest font-sans font-medium rounded-sm transition-colors ${
                  currentView === item.id
                    ? "bg-linen-200 text-charcoal-900 font-bold"
                    : "text-charcoal-600 hover:bg-linen-100 hover:text-charcoal-900"
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-4 border-t border-linen-200 px-4 flex flex-col space-y-3">
              <button
                onClick={() => handleNavClick("book-now")}
                className="w-full text-center py-3 text-xs font-sans uppercase tracking-widest font-bold text-white bg-charcoal-900 hover:bg-gold-500 transition-colors rounded-sm"
              >
                Book Now
              </button>
              <a
                href="https://wa.me/27645536739"
                target="_blank"
                referrerPolicy="no-referrer"
                className="w-full text-center py-3 text-xs font-sans uppercase tracking-widest font-medium text-charcoal-700 bg-linen-200 rounded-sm flex items-center justify-center space-x-2"
              >
                <PhoneCall className="w-4 h-4 text-gold-400" />
                <span>Chat via WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
