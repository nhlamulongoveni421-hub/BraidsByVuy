import React, { useState } from "react";
import { ArrowLeft, Clock, Calendar, Share2, Sparkles, Send } from "lucide-react";
import { BlogPost } from "../types";
import { BLOG_POSTS } from "../data";

export default function JournalView() {
  const [activeCategory, setActiveCategory] = useState<"All" | "Haircare Tips" | "Myths" | "Press">("All");
  const [selectedPostSlug, setSelectedPostSlug] = useState<string | null>(null);
  
  // Newsletter state
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  const filteredPosts = activeCategory === "All"
    ? BLOG_POSTS
    : BLOG_POSTS.filter(p => p.category === activeCategory);

  const activePost = BLOG_POSTS.find(p => p.slug === selectedPostSlug);

  // Render individual full blog post
  if (activePost) {
    const p = activePost;
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 font-sans">
        {/* Back Button */}
        <button
          onClick={() => setSelectedPostSlug(null)}
          className="flex items-center space-x-2 text-sm text-charcoal-500 hover:text-charcoal-900 transition-colors mb-8 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span className="uppercase tracking-widest text-xs">Back to Journal</span>
        </button>

        {/* Article Metadata Header */}
        <div className="space-y-4 mb-8">
          <span className="px-3 py-1 bg-gold-100 text-gold-700 text-[10px] uppercase tracking-widest font-bold font-sans">
            {p.category}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-charcoal-900 tracking-tight leading-tight">
            {p.title}
          </h2>
          
          <div className="flex items-center space-x-6 text-xs text-charcoal-500 border-y border-linen-200 py-3 font-sans">
            <span className="flex items-center space-x-1">
              <Calendar className="w-3.5 h-3.5 text-gold-500" />
              <span>{p.date}</span>
            </span>
            <span className="flex items-center space-x-1">
              <Clock className="w-3.5 h-3.5 text-gold-500" />
              <span>{p.readTime}</span>
            </span>
            <span className="text-charcoal-400">By Nomvuyo Morgan</span>
          </div>
        </div>

        {/* Featured Image */}
        <div className="relative mb-12">
          <div className="absolute -top-4 -left-4 w-full h-full border border-gold-200 pointer-events-none -z-10" />
          <img
            src={p.image}
            alt={p.title}
            className="w-full object-cover aspect-[16/9] shadow-sm border border-linen-200"
          />
        </div>

        {/* Article Content - Styled with gorgeous editorial layout */}
        <div className="prose prose-linen prose-headings:font-serif prose-p:font-light prose-p:text-charcoal-700 prose-p:leading-relaxed prose-li:font-light text-sm sm:text-base leading-relaxed space-y-6">
          {p.content.split("\n\n").map((para, index) => {
            if (para.trim().startsWith("###")) {
              const text = para.replace("###", "").trim();
              return (
                <h3 key={index} className="font-serif text-2xl text-charcoal-900 font-bold pt-4 tracking-tight">
                  {text}
                </h3>
              );
            }
            if (para.trim().startsWith("##")) {
              const text = para.replace("##", "").trim();
              return (
                <h2 key={index} className="font-serif text-3xl text-charcoal-900 font-bold pt-6 pb-2 tracking-tight">
                  {text}
                </h2>
              );
            }
            if (para.trim().startsWith("-")) {
              const items = para.split("\n").map(li => li.replace("-", "").trim());
              return (
                <ul key={index} className="list-disc pl-5 space-y-2 text-charcoal-700 font-light font-sans text-sm">
                  {items.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              );
            }
            return (
              <p key={index} className="text-charcoal-700 font-sans leading-relaxed font-light">
                {para.replace(/\*\*/g, "")}
              </p>
            );
          })}
        </div>

        {/* Share Section */}
        <div className="mt-16 pt-8 border-t border-linen-200 flex items-center justify-between text-xs text-charcoal-400">
          <span>Published in Wendywood, Sandton</span>
          <button
            onClick={() => {
              navigator.clipboard.writeText(window.location.href);
              alert("Article link copied to clipboard!");
            }}
            className="flex items-center space-x-1.5 hover:text-charcoal-900 transition-colors"
          >
            <Share2 className="w-4 h-4 text-gold-500" />
            <span className="uppercase tracking-widest font-sans font-bold">Copy Article Link</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 font-sans">
      {/* Editorial Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-xs uppercase tracking-[0.25em] font-medium text-gold-500 block mb-3">
          The Journal
        </span>
        <h2 className="font-serif text-4xl md:text-5xl text-charcoal-900 tracking-tight leading-tight">
          Hair Care Education
        </h2>
        <p className="text-xs text-charcoal-500 mt-3 max-w-md mx-auto leading-relaxed font-light">
          We believe in protecting your crown. Read about braiding myths, deep moisturizing tutorials, and the architecture of hair symmetry.
        </p>
        <div className="h-[1px] w-16 bg-gold-400 mx-auto mt-6" />
      </div>

      {/* Category Pills */}
      <div className="flex justify-center space-x-3 mb-12">
        {(["All", "Haircare Tips", "Myths", "Press"] as const).map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2.5 text-xs font-sans uppercase tracking-widest font-medium transition-all duration-300 border ${
              activeCategory === cat
                ? "bg-charcoal-900 text-white border-charcoal-900"
                : "bg-white text-charcoal-500 border-linen-200 hover:text-charcoal-900"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Blog Post Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
        {filteredPosts.map(p => (
          <div
            key={p.id}
            onClick={() => setSelectedPostSlug(p.slug)}
            className="group bg-white border border-linen-200 overflow-hidden cursor-pointer flex flex-col h-full hover:shadow-md transition-editorial"
          >
            {/* Image Box */}
            <div className="relative overflow-hidden aspect-[16/10] border-b border-linen-100">
              <img
                src={p.image}
                alt={p.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute top-3 left-3 bg-white text-charcoal-900 text-[9px] tracking-widest uppercase font-bold font-sans px-2 py-0.5 border border-linen-200 shadow-sm">
                {p.category}
              </span>
            </div>

            {/* Post details */}
            <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center space-x-4 text-[10px] text-charcoal-400 uppercase font-sans">
                  <span>{p.date}</span>
                  <span>•</span>
                  <span>{p.readTime}</span>
                </div>
                <h3 className="font-serif text-lg text-charcoal-900 font-medium leading-snug group-hover:text-gold-500 transition-colors">
                  {p.title}
                </h3>
                <p className="text-xs text-charcoal-500 line-clamp-3 font-light leading-relaxed">
                  {p.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-linen-100 flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-widest font-sans font-bold text-charcoal-900 group-hover:text-gold-500 transition-colors">
                  Read Article →
                </span>
                <span className="text-[10px] text-charcoal-400 font-sans">
                  By Nomvuyo
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Newsletter block */}
      <div className="max-w-4xl mx-auto bg-linen-100 border border-linen-200 p-8 sm:p-12 text-center space-y-6">
        <Sparkles className="w-6 h-6 text-gold-500 mx-auto" />
        <h3 className="font-serif text-2xl text-charcoal-900">Join the Crown Society</h3>
        <p className="text-xs text-charcoal-500 max-w-md mx-auto leading-relaxed font-light">
          Get weekly natural hair hydration checklists, premium braids parting diagrams, and notifications about available slots at Wendywood.
        </p>

        {subscribed ? (
          <div className="p-4 bg-white border border-gold-400 text-gold-700 text-xs font-semibold max-w-sm mx-auto">
            ✨ Thank you! You've joined the Crown Society newsletter.
          </div>
        ) : (
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row items-center justify-center max-w-md mx-auto gap-3">
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Your email address"
              required
              className="bg-white border border-linen-200 px-4 py-3 text-xs w-full focus:outline-none focus:border-gold-400 focus:bg-white"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-charcoal-900 hover:bg-gold-500 text-white font-sans text-xs uppercase tracking-widest font-bold transition-colors shrink-0 flex items-center justify-center space-x-2 w-full sm:w-auto"
            >
              <span>Subscribe</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
