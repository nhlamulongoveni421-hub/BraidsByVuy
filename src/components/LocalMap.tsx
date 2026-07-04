import { MapPin, Navigation, Compass, Calendar } from "lucide-react";

export default function LocalMap() {
  return (
    <div className="relative w-full bg-linen-100 border border-linen-200 overflow-hidden group shadow-sm">
      {/* High-Fidelity Styled Vector Map Layout */}
      <div className="w-full h-80 relative bg-linen-200 flex items-center justify-center overflow-hidden">
        {/* Decorative Grid Lines to represent streets */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          {/* Main Highway Route (M1 / N3) */}
          <div className="absolute top-[30%] left-0 w-full h-8 bg-charcoal-400 rotate-[-5deg]" />
          {/* Western Service Road */}
          <div className="absolute top-0 left-[25%] w-8 h-full bg-charcoal-400 rotate-[12deg]" />
          {/* Luderitz Road */}
          <div className="absolute top-[45%] left-0 w-full h-4 bg-charcoal-300 rotate-[15deg]" />
          {/* Darwin Street */}
          <div className="absolute top-0 left-[60%] w-6 h-full bg-charcoal-300 rotate-[-8deg]" />
          {/* Grid Intersects */}
          <div className="absolute top-[15%] left-[45%] w-full h-[1px] bg-charcoal-300" />
          <div className="absolute top-[70%] left-0 w-full h-[1px] bg-charcoal-300" />
          <div className="absolute top-0 left-[10%] w-[1px] h-full bg-charcoal-300" />
          <div className="absolute top-0 left-[80%] w-[1px] h-full bg-charcoal-300" />
        </div>

        {/* Sandton landmarks and residential areas */}
        <div className="absolute top-8 left-12 text-[10px] tracking-widest font-sans uppercase text-charcoal-400 select-none">
          Sandton Clinic Area
        </div>
        <div className="absolute bottom-10 right-12 text-[10px] tracking-widest font-sans uppercase text-charcoal-400 select-none">
          Gallo Manor Border
        </div>
        <div className="absolute top-1/2 left-8 text-[10px] tracking-widest font-sans uppercase text-charcoal-400 select-none">
          M1 Freeway
        </div>

        {/* Wendywood, Sandton Studio Marker Pin */}
        <div className="relative z-10 flex flex-col items-center">
          {/* Pulse Ripple Effect */}
          <div className="absolute -inset-4 rounded-full bg-gold-400/30 animate-ping" />
          <div className="absolute -inset-8 rounded-full bg-gold-400/10 animate-soft-pulse" />

          {/* Golden Pin Wrapper */}
          <div className="bg-charcoal-900 text-gold-400 p-3 rounded-full shadow-lg border border-gold-400/50 relative z-20 group-hover:scale-110 transition-transform duration-300">
            <MapPin className="w-8 h-8 fill-gold-400/20" />
          </div>

          {/* Tooltip Card */}
          <div className="mt-4 bg-white px-4 py-2.5 shadow-md border border-linen-200 text-center relative z-20 max-w-[220px]">
            <h4 className="font-serif text-sm font-semibold text-charcoal-900">
              BraidsByVuyo
            </h4>
            <p className="text-[10px] text-charcoal-500 font-sans mt-0.5">
              Wendywood, Sandton, 2144
            </p>
          </div>
        </div>

        {/* Compass Widget decoration */}
        <div className="absolute bottom-4 left-4 bg-white/80 p-2 border border-linen-200 hidden sm:flex items-center space-x-1">
          <Compass className="w-4 h-4 text-gold-500 animate-spin-slow" />
          <span className="text-[9px] font-sans text-charcoal-500 uppercase tracking-widest">
            SANDTON N
          </span>
        </div>

        {/* Real directions helper overlay */}
        <div className="absolute bottom-4 right-4 flex space-x-2">
          <a
            href="https://maps.google.com/?q=Wendywood,Sandton,South+Africa"
            target="_blank"
            rel="noopener noreferrer"
            referrerPolicy="no-referrer"
            className="flex items-center space-x-1.5 bg-white hover:bg-gold-50 text-charcoal-900 border border-linen-200 px-3 py-1.5 text-xs font-sans font-medium transition-colors shadow-sm"
          >
            <Navigation className="w-3.5 h-3.5 text-gold-500" />
            <span>Open Google Maps</span>
          </a>
        </div>
      </div>

      {/* Informative Map Subtitle bar */}
      <div className="bg-linen-50 p-4 border-t border-linen-200 flex flex-col sm:flex-row items-center justify-between text-xs gap-4">
        <div className="flex items-center space-x-2">
          <MapPin className="w-4 h-4 text-gold-500 shrink-0" />
          <span className="text-charcoal-700 font-sans">
            <strong>Address:</strong> Wendywood, Sandton, Johannesburg, South Africa
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <Calendar className="w-4 h-4 text-gold-500 shrink-0" />
          <span className="text-charcoal-600 font-sans text-right">
            Secure private parking available.
          </span>
        </div>
      </div>
    </div>
  );
}
