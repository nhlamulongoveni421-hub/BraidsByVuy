import React, { useState } from "react";
import { Instagram, Youtube, Compass, ArrowRight, Heart } from "lucide-react";

interface FooterProps {
  onNavigate: (view: string) => void;
  onOpenPolicy: (policyName: string) => void;
}

export default function Footer({ onNavigate, onOpenPolicy }: FooterProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-charcoal-900 text-linen-100 font-sans border-t border-charcoal-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand Manifesto column */}
          <div className="space-y-4">
            <h2 className="font-serif text-2xl tracking-wider text-white">
              BraidsByVuyo
            </h2>
            <p className="text-xs text-charcoal-400 leading-relaxed font-light">
              Wendywood’s sanctuary for premium natural hair protective styling. Founded by Nomvuyo Morgan, our core passion lies in the healthy, pain-free design of geometric styling to elevate your natural beauty.
            </p>
            <div className="flex items-center space-x-4 pt-2">
              <a 
                href="https://www.instagram.com/braidsbyvuyo" 
                target="_blank" 
                referrerPolicy="no-referrer"
                className="text-charcoal-400 hover:text-gold-400 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="https://youtube.com" 
                target="_blank" 
                referrerPolicy="no-referrer"
                className="text-charcoal-400 hover:text-gold-400 transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5" />
              </a>
              <a 
                href="https://pinterest.com" 
                target="_blank" 
                referrerPolicy="no-referrer"
                className="text-charcoal-400 hover:text-gold-400 transition-colors"
                aria-label="Pinterest"
              >
                <Compass className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Directory Links column */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg text-white font-medium tracking-wide">
              Navigation
            </h3>
            <ul className="space-y-2 text-sm font-light text-charcoal-400">
              <li>
                <button onClick={() => onNavigate("home")} className="hover:text-gold-400 transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate("about")} className="hover:text-gold-400 transition-colors">
                  About Nomvuyo
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate("services")} className="hover:text-gold-400 transition-colors">
                  Services Menu
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate("shop")} className="hover:text-gold-400 transition-colors">
                  Shop Products & Wigs
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate("journal")} className="hover:text-gold-400 transition-colors">
                  Journal & Myths
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate("contact")} className="hover:text-gold-400 transition-colors">
                  Contact Studio
                </button>
              </li>
            </ul>
          </div>

          {/* Studio Policies Column */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg text-white font-medium tracking-wide">
              Salon Policies
            </h3>
            <ul className="space-y-2 text-sm font-light text-charcoal-400">
              <li>
                <button onClick={() => onOpenPolicy("refund-returns")} className="hover:text-gold-400 transition-colors text-left">
                  Refund & Returns Policy
                </button>
              </li>
              <li>
                <button onClick={() => onOpenPolicy("privacy")} className="hover:text-gold-400 transition-colors text-left">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button onClick={() => onOpenPolicy("terms")} className="hover:text-gold-400 transition-colors text-left">
                  Terms of Service
                </button>
              </li>
              <li>
                <span className="text-gold-400/80">★ Tension-Free Guarantee</span>
              </li>
              <li>
                <span className="text-linen-400/80">★ Natural Hair First</span>
              </li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg text-white font-medium tracking-wide">
              The Journal Digest
            </h3>
            <p className="text-xs text-charcoal-400 leading-relaxed font-light">
              Receive natural haircare wisdom, myth debunks, and Sandton studio slots before anyone else.
            </p>
            {subscribed ? (
              <div className="p-3 bg-charcoal-800 border border-gold-400/30 text-gold-300 text-xs font-light">
                ✨ Success! Thank you for joining our inner circle.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col space-y-2">
                <div className="flex border-b border-charcoal-700 py-1.5 focus-within:border-gold-400 transition-colors">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    required
                    className="bg-transparent text-white text-sm focus:outline-none w-full placeholder-charcoal-500 font-light"
                  />
                  <button type="submit" aria-label="Subscribe" className="text-gold-400 hover:text-white transition-colors ml-2">
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-[10px] text-charcoal-500 font-light">
                  We promise zero spam. Only premium educational hair care.
                </p>
              </form>
            )}
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-charcoal-800 flex flex-col sm:flex-row items-center justify-between text-xs text-charcoal-500 font-light">
          <p>
            © {new Date().getFullYear()} BraidsByVuyo™ (PTY) LTD. All Rights Reserved.
          </p>
          <p className="flex items-center mt-4 sm:mt-0">
            Crafted with <Heart className="w-3.5 h-3.5 text-gold-500 mx-1 fill-gold-500" /> in Wendywood, Sandton
          </p>
        </div>
      </div>
    </footer>
  );
}
