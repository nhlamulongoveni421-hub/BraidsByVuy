import { Star, ShieldCheck, Heart, MessageSquare, Instagram, ExternalLink, ArrowRight, Sparkles } from "lucide-react";
import { Service, BlogPost, Review } from "../types";
import { SERVICES, BLOG_POSTS, REVIEWS } from "../data";

interface HomeViewProps {
  onNavigate: (viewId: string) => void;
  onSelectService: (serviceId: string) => void;
}

export default function HomeView({ onNavigate, onSelectService }: HomeViewProps) {
  
  // Grab latest 3 blog posts
  const latestBlogs = BLOG_POSTS.slice(0, 3);
  // Grab high impact reviews
  const topReviews = REVIEWS.slice(0, 3);

  // Mapped Instagram feed photos representing Sandton salon outcomes
  const instagramFeed = [
    {
      id: "ig1",
      url: "/src/assets/images/vuyo_braids_trio_1783146642521.jpg",
      likes: "142",
      comments: "12"
    },
    {
      id: "ig2",
      url: "/src/assets/images/vuyo_afro_puff_1783146653316.jpg",
      likes: "218",
      comments: "24"
    },
    {
      id: "ig3",
      url: "/src/assets/images/vuyo_locs_updo_1783146665652.jpg",
      likes: "194",
      comments: "15"
    },
    {
      id: "ig4",
      url: "/src/assets/images/vuyo_afro_bubbles_1783146676353.jpg",
      likes: "305",
      comments: "38"
    }
  ];

  return (
    <div className="font-sans text-charcoal-900 bg-linen-50">
      
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-linen-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-32 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Hero Left Content */}
          <div className="space-y-6 md:space-y-8 z-10">
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-gold-500 block">
               bespoke natural hair atelier
            </span>
            <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl text-charcoal-900 tracking-tight leading-tight md:leading-none">
              Wear your crown with structural grace.
            </h2>
            <p className="text-sm md:text-base text-charcoal-600 font-light leading-relaxed max-w-lg">
              Sandton's sanctuary for premium natural protective hair braiding. Merging architectural precision with ancient hair wellness. Founded by Nomvuyo Morgan.
            </p>

            {/* CONSOLIDATED CTA BUTTONS */}
            <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
              <button
                onClick={() => onNavigate("book-now")}
                className="w-full sm:w-auto text-center px-8 py-4 bg-charcoal-900 hover:bg-gold-500 text-white font-sans text-xs uppercase tracking-widest font-bold transition-colors duration-300 shadow-md"
              >
                Book Now
              </button>
              <button
                onClick={() => onNavigate("services")}
                className="w-full sm:w-auto text-center px-8 py-4 bg-transparent hover:bg-linen-100 border border-linen-300 text-charcoal-900 font-sans text-xs uppercase tracking-widest font-bold transition-all duration-300"
              >
                View Services
              </button>
            </div>
          </div>

          {/* Hero Right Image Frame */}
          <div className="relative justify-self-center lg:justify-self-end w-full max-w-[480px]">
            {/* Magazine-style Staggered Backplate */}
            <div className="absolute -top-4 -left-4 w-full h-full border border-gold-400/30 -z-10" />
            <img
              src="/src/assets/images/vuyo_braids_trio_1783146642521.jpg"
              alt="Bespoke Knotless Box Braids by Nomvuyo"
              className="w-full object-cover aspect-[4/5] shadow-md border border-linen-200"
            />
            
            {/* Subtle overlay badge */}
            <div className="absolute bottom-6 left-6 bg-white/95 border border-linen-200 px-5 py-3 shadow-lg flex items-center space-x-2.5 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-gold-400 animate-ping" />
              <p className="text-[10px] uppercase tracking-widest font-bold text-charcoal-900 font-sans">
                Signature Stitch Braids
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* TRUST SECTION */}
      <section className="bg-white border-b border-linen-200 py-10 md:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center divide-y lg:divide-y-0 lg:divide-x divide-linen-200">
            
            <div className="space-y-1 py-4 lg:py-0">
              <p className="font-serif text-3xl md:text-4xl text-charcoal-900 font-bold">500+</p>
              <p className="text-[10px] uppercase tracking-wider text-charcoal-500 font-semibold font-sans">Happy Clients</p>
              <p className="text-[9px] text-charcoal-400 font-light">Sandton & Wendywood circles</p>
            </div>

            <div className="space-y-1 py-4 lg:py-0">
              <p className="font-serif text-3xl md:text-4xl text-charcoal-900 font-bold flex items-center justify-center">
                <span>4.9</span>
                <span className="text-gold-500 text-lg ml-1">★</span>
              </p>
              <p className="text-[10px] uppercase tracking-wider text-charcoal-500 font-semibold font-sans">Verified Rating</p>
              <p className="text-[9px] text-charcoal-400 font-light">Outstanding client satisfaction</p>
            </div>

            <div className="space-y-1 py-4 lg:py-0">
              <div className="flex justify-center text-gold-500 mb-1">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <p className="text-[10px] uppercase tracking-wider text-charcoal-500 font-semibold font-sans">Professional Care</p>
              <p className="text-[9px] text-charcoal-400 font-light">Architecture honors & LA-certified</p>
            </div>

            <div className="space-y-1 py-4 lg:py-0">
              <div className="flex justify-center text-gold-500 mb-1">
                <Sparkles className="w-6 h-6" />
              </div>
              <p className="text-[10px] uppercase tracking-wider text-charcoal-500 font-semibold font-sans">Tension-Free Braiding</p>
              <p className="text-[9px] text-charcoal-400 font-light">Protects delicate edges & follicles</p>
            </div>

          </div>
        </div>
      </section>

      {/* PRESS / CREDIBILITY STRIP */}
      <section className="bg-linen-100 border-b border-linen-200 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[10px] uppercase tracking-[0.25em] font-semibold text-charcoal-400 mb-4 font-sans">
            featured & trusted by leaders in publishing
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-60">
            <span className="font-serif italic text-base md:text-lg font-bold tracking-widest text-charcoal-800">
              GQ SOUTH AFRICA
            </span>
            <span className="font-sans uppercase text-sm md:text-base tracking-[0.3em] font-extrabold text-charcoal-800">
              NATIVE MAGAZINE
            </span>
            <span className="font-serif font-black text-base md:text-lg tracking-tight text-charcoal-800">
              News24
            </span>
          </div>
        </div>
      </section>

      {/* THREE SERVICE PILLARS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.2em] font-medium text-gold-500 block mb-2">Our Foundation</span>
          <h3 className="font-serif text-3xl md:text-4xl text-charcoal-900 tracking-tight">The Three Service Pillars</h3>
          <p className="text-xs text-charcoal-500 mt-2 font-light">
            Every thread we braid follows a strict protocol of natural scalp hydration and tension-free geometric symmetry.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Pillar 1: Protective Styling */}
          <div className="bg-white border border-linen-200 p-8 shadow-sm hover:shadow-md transition-editorial space-y-4">
            <span className="text-gold-500 font-serif text-3xl font-extrabold">01</span>
            <h4 className="font-serif text-xl font-bold text-charcoal-900">Protective Styling</h4>
            <p className="text-xs text-charcoal-500 leading-relaxed font-light">
              Pain-free geometric masterpieces including Stitch Braids, lightweight knotless locks, and robust twists. Handcrafted with precision to protect delicate follicles.
            </p>
            <button
              onClick={() => onNavigate("services")}
              className="text-xs uppercase tracking-widest font-sans font-bold text-gold-500 hover:text-charcoal-900 transition-colors flex items-center space-x-1"
            >
              <span>Explore Styles</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          {/* Pillar 2: Natural Hair Care */}
          <div className="bg-white border border-linen-200 p-8 shadow-sm hover:shadow-md transition-editorial space-y-4">
            <span className="text-gold-500 font-serif text-3xl font-extrabold">02</span>
            <h4 className="font-serif text-xl font-bold text-charcoal-900">Natural Hair Care</h4>
            <p className="text-xs text-charcoal-500 leading-relaxed font-light">
              Bespoke hydrating oil rituals, deep moisture mist therapy, and organic scalp exfoliation. Designed to let your natural 4C hair flourish from roots to tips.
            </p>
            <button
              onClick={() => onNavigate("services")}
              className="text-xs uppercase tracking-widest font-sans font-bold text-gold-500 hover:text-charcoal-900 transition-colors flex items-center space-x-1"
            >
              <span>View Treatments</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          {/* Pillar 3: Synthetic Afro Wigs */}
          <div className="bg-white border border-linen-200 p-8 shadow-sm hover:shadow-md transition-editorial space-y-4">
            <span className="text-gold-500 font-serif text-3xl font-extrabold">03</span>
            <h4 className="font-serif text-xl font-bold text-charcoal-900">Synthetic Afro Wigs</h4>
            <p className="text-xs text-charcoal-500 leading-relaxed font-light">
              Signature custom wigs crafted in dense, organic-like synthetic textures. Ideal for low-manipulation styles that mimic dense natural afro configurations.
            </p>
            <button
              onClick={() => onNavigate("shop")}
              className="text-xs uppercase tracking-widest font-sans font-bold text-gold-500 hover:text-charcoal-900 transition-colors flex items-center space-x-1"
            >
              <span>Shop Wigs</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

        </div>
      </section>

      {/* FOUNDER SHORT INTRODUCTION TEASER */}
      <section className="bg-linen-100 border-y border-linen-200 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 relative">
            <div className="absolute -top-4 -left-4 w-full h-full border border-gold-400/20 -z-10" />
            <img
              src="/src/assets/images/vuyo_locs_updo_1783146665652.jpg"
              alt="Nomvuyo Morgan, founder of BraidsByVuyo"
              className="w-full object-cover aspect-square shadow-sm border border-linen-200"
            />
          </div>

          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs uppercase tracking-widest text-gold-500 font-sans font-bold">MEET THE FOUNDER</span>
            <h3 className="font-serif text-3xl md:text-4xl text-charcoal-900 tracking-tight leading-snug">
              Architecture graduate turned natural hair specialist.
            </h3>
            <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed font-light">
              Nomvuyo Morgan merged her university training in design structural symmetry with ancient geometric protective braiding. Certified under legendary Los Angeles master braider Ash Nicole (CEO of Wrap Culture), she has styled editorial campaigns and magazine covers across South Africa.
            </p>
            <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed font-light">
              Vuyo’s mission is deep haircare education — ensuring each knotless partition is lightweight and supports deep hydration and health first.
            </p>
            <div className="pt-2">
              <button
                onClick={() => onNavigate("about")}
                className="text-xs uppercase tracking-widest font-sans font-bold text-charcoal-950 hover:text-gold-500 transition-colors flex items-center space-x-1"
              >
                <span>Read Nomvuyo’s Full Story</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* MOCK INSTAGRAM FEED EMBED */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-[0.2em] font-medium text-gold-500 block mb-2">Our Digital Diary</span>
          <h3 className="font-serif text-3xl text-charcoal-900 tracking-tight">On Instagram</h3>
          <p className="text-xs text-charcoal-500 mt-2 font-light">
            Follow our digital community diary <a href="https://instagram.com/braidsbyvuyo" target="_blank" referrerPolicy="no-referrer" className="text-gold-500 font-bold hover:underline">@braidsbyvuyo</a> for styling inspirations, client before/after loops, and scalp therapy checklists.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {instagramFeed.map(feed => (
            <a
              key={feed.id}
              href="https://instagram.com/braidsbyvuyo"
              target="_blank"
              rel="noopener noreferrer"
              referrerPolicy="no-referrer"
              className="group relative block aspect-square overflow-hidden border border-linen-200"
            >
              <img
                src={feed.url}
                alt="Instagram Feed Image"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              {/* Premium Hover overlay */}
              <div className="absolute inset-0 bg-charcoal-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4 text-white text-xs">
                <span className="flex items-center space-x-1">
                  <Heart className="w-4 h-4 fill-white text-white" />
                  <span>{feed.likes}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <MessageSquare className="w-4 h-4 fill-white text-white" />
                  <span>{feed.comments}</span>
                </span>
                <ExternalLink className="w-3.5 h-3.5 text-gold-400 absolute top-3 right-3" />
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* CLIENT TESTIMONIALS SECTION */}
      <section className="bg-linen-100 border-t border-linen-200 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.2em] font-medium text-gold-500 block mb-2">Verified Echoes</span>
            <h3 className="font-serif text-3xl text-charcoal-900">What Our Clients Say</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {topReviews.map((rev, idx) => (
              <div key={idx} className="bg-white border border-linen-200 p-8 shadow-sm flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <div className="flex text-gold-500">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-gold-500" />
                    ))}
                  </div>
                  <p className="text-xs text-charcoal-700 italic font-sans leading-relaxed">
                    "{rev.comment}"
                  </p>
                </div>
                <div>
                  <h5 className="text-xs font-bold text-charcoal-900 uppercase tracking-wider">{rev.name}</h5>
                  <p className="text-[10px] text-charcoal-400 font-sans mt-0.5">{rev.date} • Sandton Studio Client</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* JOURNAL TEASERS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] font-medium text-gold-500 block mb-2">The Archive</span>
            <h3 className="font-serif text-3xl text-charcoal-900">Journal & Hair Wisdom</h3>
          </div>
          <button
            onClick={() => onNavigate("journal")}
            className="text-xs uppercase tracking-widest font-sans font-bold text-gold-500 hover:text-charcoal-900 transition-colors mt-4 md:mt-0"
          >
            Read All Articles →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {latestBlogs.map(blog => (
            <div
              key={blog.id}
              onClick={() => {
                onNavigate("journal");
              }}
              className="group cursor-pointer bg-white border border-linen-200 overflow-hidden flex flex-col h-full hover:shadow-md transition-editorial"
            >
              <img
                src={blog.image}
                alt={blog.title}
                className="w-full object-cover aspect-[16/10] group-hover:scale-105 transition-transform duration-500 border-b border-linen-100"
              />
              <div className="p-6 flex flex-col justify-between flex-grow space-y-3">
                <div className="space-y-1">
                  <span className="text-[9px] uppercase tracking-widest font-sans font-bold text-gold-500">{blog.category}</span>
                  <h4 className="font-serif text-base text-charcoal-900 font-semibold leading-snug group-hover:text-gold-500 transition-colors">
                    {blog.title}
                  </h4>
                  <p className="text-xs text-charcoal-500 line-clamp-2 font-light leading-relaxed">
                    {blog.excerpt}
                  </p>
                </div>
                <div className="text-[10px] text-charcoal-400 font-sans uppercase font-medium pt-3 border-t border-linen-100">
                  {blog.date} • {blog.readTime}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
