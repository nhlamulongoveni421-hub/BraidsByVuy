import { Award, GraduationCap, CheckCircle, Flame } from "lucide-react";

interface AboutViewProps {
  onNavigate: (view: string) => void;
}

export default function AboutView({ onNavigate }: AboutViewProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 font-sans">
      {/* Editorial Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
        <span className="text-xs uppercase tracking-[0.25em] font-medium text-gold-500 block mb-3">
          Behind the Crown
        </span>
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-charcoal-900 tracking-tight leading-tight">
          Designing structures of natural beauty
        </h2>
        <div className="h-[1px] w-24 bg-gold-400 mx-auto mt-6" />
      </div>

      {/* Two-Column Founder Focus */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center mb-24 md:mb-32">
        <div className="relative">
          {/* Staggered Frame */}
          <div className="absolute -top-4 -left-4 w-full h-full border border-gold-200/50 pointer-events-none -z-10" />
          <img
            src="/src/assets/images/vuyo_locs_updo_1783146665652.jpg"
            alt="Nomvuyo Morgan - Founder of BraidsByVuyo"
            className="w-full object-cover aspect-[4/5] shadow-md border border-linen-200"
          />
          <div className="absolute bottom-6 left-6 bg-white border border-linen-200 px-6 py-4 shadow-lg hidden sm:block">
            <h4 className="font-serif text-lg text-charcoal-900 font-semibold">Nomvuyo Morgan</h4>
            <p className="text-[10px] uppercase tracking-widest text-gold-500 font-sans mt-0.5">Founder & Specialist</p>
          </div>
        </div>

        <div className="space-y-6">
          <span className="text-xs uppercase tracking-widest text-charcoal-400 font-sans font-semibold">FOUNDER BIOGRAPHY</span>
          <h3 className="font-serif text-3xl text-charcoal-900 leading-snug">
            Nomvuyo Morgan — Architecture Graduate & Natural Hair Specialist
          </h3>
          
          <div className="text-charcoal-700 text-sm md:text-base leading-relaxed space-y-4 font-light">
            <p>
              Nomvuyo Morgan is a professional natural hair specialist and Architecture graduate. Initially a self-taught braider, she received formal styling training under the well-renowned Los Angeles-based braider and hair specialist <strong>Ash Nicole, CEO of Wrap Culture</strong>.
            </p>
            <p>
              Merging structural architectural integrity with ancient African hair configurations, Vuyo has worked on prominent natural hair campaigns and has braided hair for covers of <strong>Native Magazine</strong> and <strong>GQ South Africa</strong>.
            </p>
            <p className="border-l-2 border-gold-400 pl-4 italic text-charcoal-600 font-serif text-base py-1">
              "My passion is in educating men and women alike about healthy hair care, debunking toxic beauty myths, and creating a pure love for one's natural hair through online platforms and personalized consultations."
            </p>
          </div>

          {/* Quick Credentials badges */}
          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-linen-200">
            <div className="flex items-start space-x-2.5">
              <GraduationCap className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
              <div>
                <h5 className="text-xs font-semibold text-charcoal-900">Arch Honors Graduate</h5>
                <p className="text-[10px] text-charcoal-500">Structural symmetrical design</p>
              </div>
            </div>
            <div className="flex items-start space-x-2.5">
              <Award className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
              <div>
                <h5 className="text-xs font-semibold text-charcoal-900">L.A. Certified</h5>
                <p className="text-[10px] text-charcoal-500">Trained under Ash Nicole (Wrap Culture)</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Salon History Section */}
      <div className="bg-linen-100 border border-linen-200 p-8 md:p-12 mb-24 md:mb-32">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <span className="text-xs uppercase tracking-widest text-gold-500 font-sans font-semibold block">THE BRAND EVOLUTION</span>
          <h3 className="font-serif text-3xl text-charcoal-900">The BraidsByVuyo Story</h3>
          
          <div className="text-charcoal-600 text-sm md:text-base leading-relaxed space-y-4 font-light text-left sm:text-center">
            <p>
              BraidsByVuyo is a braiding and healthy hair consultation service, which specialises in pain-free, protective, and alternative styling for all occasions.
            </p>
            <p>
              It was founded in 2015 as a student-based braiding service, widely celebrated for its unique faux loc installations. It currently houses numerous styling options that cater to eccentric and professional styles fit for all environments and personalities.
            </p>
            <p>
              Today, Braidsbyvuyo stands out as a unique haven for natural hair enthusiasts, offering an array of pain-free and protective styles tailored for every occasion. With a focus on nurturing and revitalizing afro hair, our salon provides specialized treatments that promote healthy growth, ensuring each client leaves feeling confident and beautiful.
            </p>
          </div>
        </div>
      </div>

      {/* Studio Interior & Client Experience Grid */}
      <div className="mb-24 md:mb-32">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-widest text-charcoal-400 font-sans font-bold block mb-2">STUDIO GALLERY</span>
          <h3 className="font-serif text-3xl text-charcoal-900">A Sanctuary in Wendywood</h3>
          <p className="text-xs text-charcoal-500 mt-2 font-light">
            Designed to feel like an oasis. Generous space, warm lighting, and a soothing acoustic environment for a total luxury escape.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="overflow-hidden group border border-linen-200">
            <img
              src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=600"
              alt="Studio Interior Warm Neutral styling chairs"
              className="w-full object-cover aspect-[4/3] group-hover:scale-105 transition-transform duration-500"
            />
            <div className="p-3 bg-white text-center border-t border-linen-100">
              <span className="text-[10px] tracking-widest uppercase font-sans text-charcoal-500">Styling Sanctuary</span>
            </div>
          </div>
          <div className="overflow-hidden group border border-linen-200">
            <img
              src="/src/assets/images/vuyo_afro_bubbles_1783146676353.jpg"
              alt="Natural protective braided hair"
              className="w-full object-cover aspect-[4/3] group-hover:scale-105 transition-transform duration-500"
            />
            <div className="p-3 bg-white text-center border-t border-linen-100">
              <span className="text-[10px] tracking-widest uppercase font-sans text-charcoal-500">Clients' Crown Detail</span>
            </div>
          </div>
          <div className="overflow-hidden group border border-linen-200">
            <img
              src="/src/assets/images/vuyo_afro_puff_1783146653316.jpg"
              alt="Founder hair therapy"
              className="w-full object-cover aspect-[4/3] group-hover:scale-105 transition-transform duration-500"
            />
            <div className="p-3 bg-white text-center border-t border-linen-100">
              <span className="text-[10px] tracking-widest uppercase font-sans text-charcoal-500">Hair Care Consulting</span>
            </div>
          </div>
        </div>
      </div>

      {/* Our Guarantees section (Bento structure) */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-24 text-center">
        <div className="p-6 bg-white border border-linen-200 flex flex-col items-center">
          <CheckCircle className="w-8 h-8 text-gold-500 mb-3" />
          <h4 className="font-serif text-lg text-charcoal-900 font-semibold">Tension-Free Braiding</h4>
          <p className="text-[11px] text-charcoal-500 font-sans mt-1">Zero pain, zero follicle pull. We protect your edges at all costs.</p>
        </div>
        <div className="p-6 bg-white border border-linen-200 flex flex-col items-center">
          <CheckCircle className="w-8 h-8 text-gold-500 mb-3" />
          <h4 className="font-serif text-lg text-charcoal-900 font-semibold">500+ Happy Clients</h4>
          <p className="text-[11px] text-charcoal-500 font-sans mt-1">Nurturing a supportive community of natural hair lovers in Sandton.</p>
        </div>
        <div className="p-6 bg-white border border-linen-200 flex flex-col items-center">
          <CheckCircle className="w-8 h-8 text-gold-500 mb-3" />
          <h4 className="font-serif text-lg text-charcoal-900 font-semibold">4.9/5 Star Rating</h4>
          <p className="text-[11px] text-charcoal-500 font-sans mt-1">Consistently rated for outstanding professionalism and healthy hair outcomes.</p>
        </div>
        <div className="p-6 bg-white border border-linen-200 flex flex-col items-center">
          <CheckCircle className="w-8 h-8 text-gold-500 mb-3" />
          <h4 className="font-serif text-lg text-charcoal-900 font-semibold">Organic Hair Care</h4>
          <p className="text-[11px] text-charcoal-500 font-sans mt-1">We feed your hair pure cold-pressed oils, rosewater, and natural aloe juice.</p>
        </div>
      </div>

      {/* Book Now Call to Action */}
      <div className="text-center bg-charcoal-900 text-white p-12 md:p-16 border border-charcoal-800 flex flex-col items-center">
        <Flame className="w-8 h-8 text-gold-400 mb-4 animate-bounce" />
        <h3 className="font-serif text-3xl md:text-4xl text-white mb-4">
          Ready to experience tension-free beauty?
        </h3>
        <p className="text-xs text-charcoal-400 max-w-lg mx-auto mb-8 leading-relaxed font-light">
          Whether you want a geometric stitch config, thick marley twists, or a deep natural hair therapy session, we are ready to welcome you in Wendywood.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={() => onNavigate("book-now")}
            className="px-8 py-3.5 bg-gold-400 text-charcoal-900 font-sans text-xs uppercase tracking-widest font-bold hover:bg-white hover:text-charcoal-900 transition-colors duration-300 shadow-md"
          >
            Request Booking
          </button>
          <a
            href="https://wa.me/27645536739"
            target="_blank"
            referrerPolicy="no-referrer"
            className="px-8 py-3.5 bg-transparent text-white border border-charcoal-700 font-sans text-xs uppercase tracking-widest font-medium hover:border-gold-400 transition-colors duration-300"
          >
            Chat with Vuyo
          </a>
        </div>
      </div>
    </div>
  );
}
