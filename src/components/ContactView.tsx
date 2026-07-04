import React, { useState } from "react";
import { Mail, PhoneCall, Clock, MapPin, Send, CheckCircle2, RefreshCw } from "lucide-react";
import LocalMap from "./LocalMap";

export default function ContactView() {
  const [formDetails, setFormDetails] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "Styling Consultation Request",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formDetails),
      });
      const data = await res.json();
      if (data.success) {
        setSubmitSuccess(true);
        setFormDetails({
          name: "",
          email: "",
          phone: "",
          subject: "Styling Consultation Request",
          message: "",
        });
      }
    } catch (err) {
      console.error("Contact dispatch failed:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 font-sans">
      
      {/* Editorial Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-xs uppercase tracking-[0.25em] font-medium text-gold-500 block mb-3">
          Atelier Coordinates
        </span>
        <h2 className="font-serif text-4xl md:text-5xl text-charcoal-900 tracking-tight leading-tight">
          Connect with Vuyo's Studio
        </h2>
        <p className="text-xs text-charcoal-500 mt-3 max-w-md mx-auto leading-relaxed font-light">
          Have a question about our protective configurations, custom wig orders, or scalp therapy services? We are here to guide you.
        </p>
        <div className="h-[1px] w-16 bg-gold-400 mx-auto mt-6" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        
        {/* Left Column: Coordinates details & map (lg:col-span-5) */}
        <div className="lg:col-span-5 space-y-8">
          
          <div className="space-y-6">
            <h3 className="font-serif text-2xl text-charcoal-900 font-bold border-b border-linen-200 pb-2">Our Coordinates</h3>
            
            <div className="space-y-4">
              
              {/* Phone Coordinate */}
              <div className="flex items-start space-x-3.5">
                <PhoneCall className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-charcoal-900 uppercase tracking-widest">WhatsApp Line</h4>
                  <a 
                    href="https://wa.me/27645536739" 
                    target="_blank" 
                    referrerPolicy="no-referrer"
                    className="text-sm text-charcoal-600 hover:text-gold-500 transition-colors"
                  >
                    +27 64 553 6739
                  </a>
                  <p className="text-[10px] text-charcoal-400 mt-0.5">Quick consultation & hair checklists</p>
                </div>
              </div>

              {/* Email Coordinate */}
              <div className="flex items-start space-x-3.5">
                <Mail className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-charcoal-900 uppercase tracking-widest">Inbox Dispatch</h4>
                  <a 
                    href="mailto:info@braidsbyvuyo.com" 
                    className="text-sm text-charcoal-600 hover:text-gold-500 transition-colors"
                  >
                    info@braidsbyvuyo.com
                  </a>
                  <p className="text-[10px] text-charcoal-400 mt-0.5">Corporate events & custom styling contracts</p>
                </div>
              </div>

              {/* Hours Coordinate */}
              <div className="flex items-start space-x-3.5">
                <Clock className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-charcoal-900 uppercase tracking-widest">Atelier Hours</h4>
                  <p className="text-sm text-charcoal-600">Tues–Fri: 8:30 AM – 03:00 PM</p>
                  <p className="text-sm text-charcoal-600">Saturday: 8:00 AM – 02:00 PM</p>
                  <p className="text-sm text-red-500 font-medium">Closed Sundays & Mondays</p>
                </div>
              </div>

            </div>
          </div>

          {/* Local Styled Map Embed */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-charcoal-900 uppercase tracking-widest">Studio Address</h4>
            <LocalMap />
          </div>

        </div>

        {/* Right Column: Contact form (lg:col-span-7) */}
        <div className="lg:col-span-7">
          <div className="bg-white p-6 sm:p-8 border border-linen-200">
            <h3 className="font-serif text-2xl text-charcoal-900 mb-2">Send Vuyo a Message</h3>
            <p className="text-xs text-charcoal-500 mb-8 font-light">
              Submit your inquiry and Nomvuyo's styling coordinators will get back to you within 2 working hours.
            </p>

            {submitSuccess ? (
              <div className="text-center py-12 space-y-4 bg-linen-50 border border-gold-400/30 p-6">
                <div className="w-12 h-12 bg-green-100 border border-green-300 rounded-full flex items-center justify-center mx-auto text-green-600">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="font-serif text-xl text-charcoal-900 font-bold">Inquiry Dispatched!</h4>
                <p className="text-xs text-charcoal-600 max-w-sm mx-auto leading-relaxed font-light">
                  Thank you for reaching out. A copy of your request was sent to your email address. Vuyo's coordinators will email or WhatsApp you shortly.
                </p>
                <button
                  onClick={() => setSubmitSuccess(false)}
                  className="px-6 py-2 border border-charcoal-900 hover:bg-charcoal-900 hover:text-white transition-colors text-xs uppercase tracking-widest font-semibold"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2 sm:col-span-1">
                    <label className="block text-[10px] uppercase font-sans font-bold text-charcoal-500 mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Naledi Dlamini"
                      value={formDetails.name}
                      onChange={e => setFormDetails({ ...formDetails, name: e.target.value })}
                      className="w-full bg-white border border-linen-200 p-3 text-xs focus:outline-none focus:border-gold-400"
                    />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <label className="block text-[10px] uppercase font-sans font-bold text-charcoal-500 mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. naledi@domain.co.za"
                      value={formDetails.email}
                      onChange={e => setFormDetails({ ...formDetails, email: e.target.value })}
                      className="w-full bg-white border border-linen-200 p-3 text-xs focus:outline-none focus:border-gold-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-sans font-bold text-charcoal-500 mb-1">WhatsApp Phone Number</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +27 72 123 4567"
                    value={formDetails.phone}
                    onChange={e => setFormDetails({ ...formDetails, phone: e.target.value })}
                    className="w-full bg-white border border-linen-200 p-3 text-xs focus:outline-none focus:border-gold-400"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-sans font-bold text-charcoal-500 mb-1">Consultation Topic</label>
                  <select
                    value={formDetails.subject}
                    onChange={e => setFormDetails({ ...formDetails, subject: e.target.value })}
                    className="w-full bg-white border border-linen-200 p-3 text-xs focus:outline-none focus:border-gold-400 text-charcoal-700"
                  >
                    <option value="Styling Consultation Request">Styling Consultation Request</option>
                    <option value="Scalp Hair Care Treatment">Scalp Hair Care Treatment</option>
                    <option value="Afralon Custom Wig Inquiry">Afralon Custom Wig Inquiry</option>
                    <option value="Press or Campaign Event Proposal">Press or Campaign Event Proposal</option>
                    <option value="Other Studio Question">Other Studio Question</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-sans font-bold text-charcoal-500 mb-1">Your Message</label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Describe your hair type (e.g. 4C thick), desired length, or any specific questions you have..."
                    value={formDetails.message}
                    onChange={e => setFormDetails({ ...formDetails, message: e.target.value })}
                    className="w-full bg-white border border-linen-200 p-3 text-xs focus:outline-none focus:border-gold-400"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-charcoal-900 hover:bg-gold-500 text-white text-xs uppercase tracking-widest font-bold transition-all flex items-center justify-center space-x-2 shadow-sm"
                >
                  {isSubmitting ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Dispatching Message...</span>
                    </>
                  ) : (
                    <>
                      <span>Dispatch Message</span>
                      <Send className="w-3.5 h-3.5 text-gold-400" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
