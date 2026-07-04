import { useState } from "react";
import { Clock, Tag, ShieldCheck, ArrowLeft, Heart, Sparkles } from "lucide-react";
import { Service } from "../types";
import { SERVICES } from "../data";

interface ServicesViewProps {
  onNavigateToBooking: (serviceId: string) => void;
  selectedServiceId: string | null;
  onClearServiceId: () => void;
  onSelectServiceId: (serviceId: string) => void;
}

export default function ServicesView({
  onNavigateToBooking,
  selectedServiceId,
  onClearServiceId,
  onSelectServiceId,
}: ServicesViewProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", "Braids & Twists", "Locs", "Hair Therapy", "Alternative Styling"];

  const filteredServices = activeCategory === "All"
    ? SERVICES
    : SERVICES.filter(s => s.category === activeCategory);

  const activeServiceDetail = SERVICES.find(s => s.id === selectedServiceId);

  // Render individual service page template
  if (activeServiceDetail) {
    const s = activeServiceDetail;
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 font-sans">
        {/* Back Button */}
        <button
          onClick={onClearServiceId}
          className="flex items-center space-x-2 text-sm text-charcoal-500 hover:text-charcoal-900 transition-colors mb-8 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span className="uppercase tracking-widest text-xs">Back to all services</span>
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* Left Column: Premium Hair Portrait */}
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-full h-full border border-gold-200 pointer-events-none -z-10" />
            <img
              src={s.beforeAfterImage}
              alt={`${s.name} Reference`}
              className="w-full object-cover aspect-[4/5] shadow-md border border-linen-200"
            />
            {/* Editorial overlay badge */}
            <div className="absolute top-4 right-4 bg-charcoal-900/90 text-white text-[10px] tracking-widest uppercase font-sans px-3 py-1 border border-gold-400/30 backdrop-blur-sm">
              Featured protective style
            </div>
          </div>

          {/* Right Column: Detailed Hair Styling Specifications */}
          <div className="space-y-6">
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] font-sans font-bold text-gold-500">
                {s.category}
              </span>
              <h2 className="font-serif text-3xl md:text-4xl text-charcoal-900 tracking-tight leading-tight mt-1">
                {s.name}
              </h2>
            </div>

            {/* Price and Duration pill cards */}
            <div className="grid grid-cols-2 gap-4 border-y border-linen-200 py-4">
              <div className="flex items-center space-x-2.5">
                <Tag className="w-5 h-5 text-gold-500 shrink-0" />
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-charcoal-400">INVESTMENT</p>
                  <p className="font-serif text-lg font-bold text-charcoal-900">ZAR {s.price}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2.5">
                <Clock className="w-5 h-5 text-gold-500 shrink-0" />
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-charcoal-400">DURATION</p>
                  <p className="font-serif text-lg font-bold text-charcoal-900">{s.duration}</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-serif text-lg font-semibold text-charcoal-900">Styling Description</h4>
              <p className="text-sm text-charcoal-600 leading-relaxed font-light">
                {s.description}
              </p>
            </div>

            {/* Safe Braiding verification badge */}
            <div className="flex items-start space-x-3 bg-linen-100 p-4 border border-linen-200">
              <ShieldCheck className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
              <div>
                <h5 className="text-xs font-semibold text-charcoal-900">Pain-Free & Safe Braiding Guarantee</h5>
                <p className="text-[11px] text-charcoal-500 font-sans mt-0.5">
                  Designed completely tension-free to promote rich micro-circulation, safeguard delicate roots, and prevent traction alopecia.
                </p>
              </div>
            </div>

            {/* Direct Book now button */}
            <button
              onClick={() => onNavigateToBooking(s.id)}
              className="w-full text-center py-4 bg-charcoal-900 hover:bg-gold-500 text-white font-sans text-xs uppercase tracking-widest font-bold transition-colors duration-300 shadow-sm"
            >
              Book This Style
            </button>
          </div>
        </div>

        {/* Aftercare Section */}
        <div className="mt-16 pt-12 border-t border-linen-200 space-y-6">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-gold-500" />
            <h3 className="font-serif text-2xl text-charcoal-900">Nomvuyo’s Aftercare Guidelines</h3>
          </div>
          <p className="text-xs text-charcoal-500 max-w-2xl font-light">
            How you care for your style at home determines the health of your scalp and the longevity of your protective crown. Follow these rules for the best hair protection:
          </p>
          
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {s.aftercareTips.map((tip, index) => (
              <li key={index} className="bg-white border border-linen-200 p-4 relative pl-10">
                <span className="absolute left-4 top-4 font-serif text-sm font-semibold text-gold-500">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="text-xs text-charcoal-600 font-sans leading-relaxed">{tip}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }

  // Render general services overview menu
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 font-sans">
      {/* Editorial Title */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-xs uppercase tracking-[0.25em] font-medium text-gold-500 block mb-3">
          The Styling Atelier
        </span>
        <h2 className="font-serif text-4xl md:text-5xl text-charcoal-900 tracking-tight leading-tight">
          Protective Styling Menu
        </h2>
        <p className="text-xs text-charcoal-500 mt-3 max-w-md mx-auto leading-relaxed font-light">
          A bespoke collection of pain-free, healthy protective styling options tailored to elevate your crown.
        </p>
        <div className="h-[1px] w-16 bg-gold-400 mx-auto mt-6" />
      </div>

      {/* Categories Filter tab */}
      <div className="flex flex-wrap justify-center gap-2 mb-12">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2.5 text-xs font-sans uppercase tracking-widest font-medium transition-all duration-300 border ${
              activeCategory === cat
                ? "bg-charcoal-900 text-white border-charcoal-900 shadow-sm"
                : "bg-white text-charcoal-500 border-linen-200 hover:text-charcoal-900 hover:border-linen-300"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredServices.map(s => (
          <div
            key={s.id}
            onClick={() => onSelectServiceId(s.id)}
            className="group bg-white border border-linen-200 overflow-hidden cursor-pointer flex flex-col h-full hover:shadow-md transition-editorial"
          >
            {/* Image container */}
            <div className="relative overflow-hidden aspect-[4/3] border-b border-linen-100">
              <img
                src={s.beforeAfterImage}
                alt={s.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-3 left-3 bg-white/90 text-charcoal-900 text-[9px] tracking-widest uppercase font-sans font-bold px-2.5 py-1 backdrop-blur-sm border border-linen-200">
                {s.duration}
              </div>
            </div>

            {/* Styling info */}
            <div className="p-6 flex flex-col flex-grow justify-between">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] uppercase tracking-widest font-sans font-semibold text-gold-500">
                    {s.category}
                  </span>
                  <span className="font-serif text-sm font-bold text-charcoal-900">
                    ZAR {s.price}
                  </span>
                </div>
                <h3 className="font-serif text-xl text-charcoal-900 font-medium group-hover:text-gold-500 transition-colors">
                  {s.name}
                </h3>
                <p className="text-xs text-charcoal-500 line-clamp-3 font-light leading-relaxed">
                  {s.description}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-linen-100 flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-widest font-sans font-bold text-charcoal-900 group-hover:text-gold-500 transition-colors">
                  View Specifications →
                </span>
                <span className="text-[10px] text-charcoal-400 font-sans uppercase font-medium">
                  {s.duration}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
