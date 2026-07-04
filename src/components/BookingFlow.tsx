import React, { useState, useEffect } from "react";
import { Calendar, Clock, User, Heart, ShieldCheck, Mail, CheckCircle2, ChevronRight, PhoneCall, Sparkles } from "lucide-react";
import { Service } from "../types";
import { SERVICES } from "../data";

interface BookingFlowProps {
  initialServiceId: string | null;
  onClearInitialServiceId: () => void;
}

export default function BookingFlow({ initialServiceId, onClearInitialServiceId }: BookingFlowProps) {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedStylist, setSelectedStylist] = useState("Nomvuyo Morgan (Founder)");
  const [bookingDate, setBookingDate] = useState("");
  const [bookingTime, setBookingTime] = useState("");
  
  // Add-on states
  const [addWash, setAddWash] = useState(false);
  const [addSteam, setAddSteam] = useState(false);

  // User contact details
  const [clientDetails, setClientDetails] = useState({
    name: "",
    email: "",
    phone: "",
    notes: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingRef, setBookingRef] = useState<string | null>(null);

  useEffect(() => {
    if (initialServiceId) {
      const match = SERVICES.find(s => s.id === initialServiceId);
      if (match) {
        setSelectedService(match);
        setStep(2); // Jump straight to scheduling if service is pre-selected
      }
    }
  }, [initialServiceId]);

  const stylists = [
    { name: "Nomvuyo Morgan (Founder)", bio: "Natural hair expert, certified under Ash Nicole (LA)" },
    { name: "Thando Ndlovu (Senior Braider)", bio: "Master of geometric stitch configurations" },
    { name: "Lerato Khumalo (Protective Stylist)", bio: "Specializes in pain-free, lightweight twists" },
  ];

  const timeSlots = [
    "08:30 AM", "09:30 AM", "10:30 AM", "11:30 AM", "12:30 PM", "01:30 PM", "02:30 PM"
  ];

  const handleServiceSelect = (service: Service) => {
    setSelectedService(service);
    setStep(2);
  };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Calculate total price with add-ons
    const basePrice = selectedService ? selectedService.price : 0;
    const addOnPrice = (addWash ? 250 : 0) + (addSteam ? 150 : 0);
    const finalPrice = basePrice + addOnPrice;

    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          booking: {
            ...clientDetails,
            service: selectedService?.name,
            stylist: selectedStylist,
            date: bookingDate,
            time: bookingTime,
            addWash,
            addSteam,
            finalPrice,
          }
        }),
      });
      const data = await res.json();
      if (data.success) {
        setBookingRef(data.refId);
        setStep(4);
      }
    } catch (err) {
      console.error("Booking request failed:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const totalCalculatedCost = () => {
    if (!selectedService) return 0;
    return selectedService.price + (addWash ? 250 : 0) + (addSteam ? 150 : 0);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 font-sans">
      
      {/* FRESHA APP PROMINENT REDIRECT BANNER */}
      <div className="bg-linen-100 border-2 border-gold-400/40 p-6 sm:p-8 mb-12 text-center relative overflow-hidden shadow-sm">
        <div className="absolute top-0 right-0 bg-gold-400 text-charcoal-900 text-[9px] tracking-widest uppercase font-bold px-3 py-1 font-sans">
          Recommended
        </div>
        <div className="max-w-2xl mx-auto space-y-4">
          <span className="text-[10px] uppercase tracking-widest font-bold text-gold-600 block">Instant Live Booking</span>
          <h3 className="font-serif text-2xl text-charcoal-900 leading-snug">
            Book Instantly via the FRESHA App
          </h3>
          <p className="text-xs text-charcoal-600 max-w-lg mx-auto leading-relaxed font-light">
            While we upgrade our in-house payment calendar systems, you can secure real-time slots and view our active designer schedules immediately via the <strong>Fresha Platform</strong>. It's safe, fast, and instant!
          </p>
          <a
            href="https://www.fresha.com"
            target="_blank"
            referrerPolicy="no-referrer"
            className="inline-flex items-center justify-center px-8 py-3.5 bg-charcoal-900 hover:bg-gold-500 text-white text-xs uppercase tracking-widest font-bold transition-all duration-300 shadow-md"
          >
            <span>Book Instantly on Fresha</span>
            <ChevronRight className="w-4 h-4 ml-2" />
          </a>
        </div>
      </div>

      <div className="text-center max-w-xl mx-auto mb-12">
        <span className="text-xs uppercase tracking-[0.2em] font-medium text-gold-500 block mb-2">
          In-House Reservations
        </span>
        <h2 className="font-serif text-3xl text-charcoal-900 tracking-tight">
          Reservation Request Portal
        </h2>
        <p className="text-xs text-charcoal-500 mt-2 font-light">
          Or submit an in-app request form below and our studio coordinators will manually confirm your date within 2 hours.
        </p>
      </div>

      {/* Progress Steps Indicators */}
      {step < 4 && (
        <div className="flex items-center justify-center space-x-4 mb-10 text-xs">
          <div className="flex items-center space-x-2">
            <span className={`w-6 h-6 rounded-full flex items-center justify-center font-bold border ${step === 1 ? "bg-charcoal-900 text-white border-charcoal-900" : "bg-white text-charcoal-400 border-linen-200"}`}>1</span>
            <span className={`${step === 1 ? "text-charcoal-900 font-bold" : "text-charcoal-400"}`}>Service</span>
          </div>
          <span className="text-linen-300">/</span>
          <div className="flex items-center space-x-2">
            <span className={`w-6 h-6 rounded-full flex items-center justify-center font-bold border ${step === 2 ? "bg-charcoal-900 text-white border-charcoal-900" : "bg-white text-charcoal-400 border-linen-200"}`}>2</span>
            <span className={`${step === 2 ? "text-charcoal-900 font-bold" : "text-charcoal-400"}`}>Calendar</span>
          </div>
          <span className="text-linen-300">/</span>
          <div className="flex items-center space-x-2">
            <span className={`w-6 h-6 rounded-full flex items-center justify-center font-bold border ${step === 3 ? "bg-charcoal-900 text-white border-charcoal-900" : "bg-white text-charcoal-400 border-linen-200"}`}>3</span>
            <span className={`${step === 3 ? "text-charcoal-900 font-bold" : "text-charcoal-400"}`}>Contact</span>
          </div>
        </div>
      )}

      {/* Step 1: Select Styling Service */}
      {step === 1 && (
        <div className="space-y-6">
          <h3 className="font-serif text-xl text-charcoal-900 border-b border-linen-200 pb-2">Select Your Styling Profile</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SERVICES.map(s => (
              <div
                key={s.id}
                onClick={() => handleServiceSelect(s)}
                className="p-5 bg-white border border-linen-200 hover:border-gold-400 hover:shadow-sm cursor-pointer transition-editorial flex justify-between items-start"
              >
                <div className="space-y-1 pr-4">
                  <span className="text-[9px] uppercase tracking-widest font-sans font-semibold text-gold-500">{s.category}</span>
                  <h4 className="font-serif text-base font-semibold text-charcoal-900">{s.name}</h4>
                  <p className="text-xs text-charcoal-500 line-clamp-2 font-light leading-relaxed">{s.description}</p>
                </div>
                <div className="text-right shrink-0">
                  <span className="font-serif text-sm font-bold text-charcoal-900 block">ZAR {s.price}</span>
                  <span className="text-[10px] text-charcoal-400 uppercase font-sans mt-0.5 block">{s.duration}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Step 2: Stylist, Date & Time Selection */}
      {step === 2 && selectedService && (
        <div className="space-y-8 bg-white p-6 sm:p-8 border border-linen-200">
          <div className="flex justify-between items-start border-b border-linen-100 pb-4">
            <div>
              <p className="text-[10px] uppercase tracking-wider text-charcoal-400">SELECTED STYLING</p>
              <h4 className="font-serif text-xl text-charcoal-900 font-bold">{selectedService.name}</h4>
              <p className="text-xs text-gold-500 font-sans font-medium mt-0.5">ZAR {selectedService.price} • {selectedService.duration}</p>
            </div>
            <button
              onClick={() => {
                onClearInitialServiceId();
                setSelectedService(null);
                setStep(1);
              }}
              className="text-xs text-charcoal-500 hover:text-charcoal-900 uppercase tracking-widest font-semibold"
            >
              Change Style
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left Column: Stylist list */}
            <div className="space-y-4">
              <h4 className="font-serif text-base font-semibold text-charcoal-900 flex items-center space-x-2">
                <User className="w-4 h-4 text-gold-500" />
                <span>Choose Your Stylist</span>
              </h4>
              <div className="space-y-3">
                {stylists.map(sty => (
                  <label
                    key={sty.name}
                    className={`block p-4 border rounded-sm cursor-pointer transition-colors ${selectedStylist === sty.name ? "border-gold-400 bg-gold-50/20" : "border-linen-200 hover:border-linen-300"}`}
                  >
                    <div className="flex items-center space-x-3">
                      <input
                        type="radio"
                        name="stylist"
                        value={sty.name}
                        checked={selectedStylist === sty.name}
                        onChange={() => setSelectedStylist(sty.name)}
                        className="text-gold-500 focus:ring-gold-400"
                      />
                      <div>
                        <h5 className="text-xs font-semibold text-charcoal-900">{sty.name}</h5>
                        <p className="text-[10px] text-charcoal-500 mt-0.5">{sty.bio}</p>
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Right Column: Date & Time Picker */}
            <div className="space-y-6">
              <h4 className="font-serif text-base font-semibold text-charcoal-900 flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-gold-500" />
                <span>Preferred Date & Hour</span>
              </h4>

              <div className="space-y-3">
                <div>
                  <label className="block text-[10px] uppercase font-sans font-bold text-charcoal-500 mb-1">Select Day (Tues - Sat)</label>
                  <input
                    type="date"
                    required
                    value={bookingDate}
                    onChange={e => setBookingDate(e.target.value)}
                    className="w-full bg-white border border-linen-200 p-3 text-xs focus:outline-none focus:border-gold-400"
                  />
                  <p className="text-[10px] text-charcoal-400 mt-1">
                    Operating Hours: Tue–Fri: 8:30am–3pm, Sat: 8am–2pm. Closed Sun & Mon.
                  </p>
                </div>

                {bookingDate && (
                  <div>
                    <label className="block text-[10px] uppercase font-sans font-bold text-charcoal-500 mb-1">Select Time Slot</label>
                    <div className="grid grid-cols-3 gap-2">
                      {timeSlots.map(time => (
                        <button
                          key={time}
                          type="button"
                          onClick={() => setBookingTime(time)}
                          className={`p-2 border text-center text-xs font-semibold transition-colors ${bookingTime === time ? "bg-charcoal-900 text-white border-charcoal-900" : "bg-white text-charcoal-600 border-linen-200 hover:border-linen-300"}`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Step 2 Actions */}
          <div className="pt-6 border-t border-linen-100 flex justify-between">
            <button
              onClick={() => setStep(1)}
              className="text-xs text-charcoal-500 hover:text-charcoal-900 uppercase font-bold"
            >
              Previous Step
            </button>
            <button
              disabled={!bookingDate || !bookingTime}
              onClick={() => setStep(3)}
              className="px-6 py-2.5 bg-charcoal-900 text-white text-xs uppercase tracking-widest font-bold disabled:opacity-40 disabled:hover:bg-charcoal-900 hover:bg-gold-500 transition-colors"
            >
              Enter Contact Info
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Contact details & healthy hair options */}
      {step === 3 && selectedService && (
        <form onSubmit={handleBookingSubmit} className="space-y-8 bg-white p-6 sm:p-8 border border-linen-200">
          <div className="border-b border-linen-100 pb-4">
            <h4 className="font-serif text-lg text-charcoal-900 font-bold">Reservation Summary</h4>
            <p className="text-xs text-charcoal-500 font-sans mt-1">
              {selectedService.name} with {selectedStylist} on <strong>{bookingDate}</strong> at <strong>{bookingTime}</strong>.
            </p>
          </div>

          {/* Add-on Upgrades */}
          <div className="space-y-4">
            <h4 className="font-serif text-base font-semibold text-charcoal-900 flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-gold-500" />
              <span>Healthy Hair Care Add-ons</span>
            </h4>
            <p className="text-[11px] text-charcoal-500 leading-relaxed -mt-1 font-light">
              Braiding services do not include a hair wash by default. Ensure your scalp is cared for with our botanical add-ons:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className={`p-4 border rounded-sm cursor-pointer flex justify-between items-start transition-colors ${addWash ? "border-gold-400 bg-gold-50/10" : "border-linen-200 hover:border-linen-300"}`}>
                <div className="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    checked={addWash}
                    onChange={e => setAddWash(e.target.checked)}
                    className="mt-1 text-gold-500 focus:ring-gold-400 rounded-sm"
                  />
                  <div>
                    <h5 className="text-xs font-semibold text-charcoal-900">Sulfate-Free Wash & Blowout</h5>
                    <p className="text-[10px] text-charcoal-500 mt-0.5">Gentle cleansing & thermal stretching</p>
                  </div>
                </div>
                <span className="text-xs font-serif font-bold text-charcoal-900 shrink-0">+ZAR 250</span>
              </label>

              <label className={`p-4 border rounded-sm cursor-pointer flex justify-between items-start transition-colors ${addSteam ? "border-gold-400 bg-gold-50/10" : "border-linen-200 hover:border-linen-300"}`}>
                <div className="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    checked={addSteam}
                    onChange={e => setAddSteam(e.target.checked)}
                    className="mt-1 text-gold-500 focus:ring-gold-400 rounded-sm"
                  />
                  <div>
                    <h5 className="text-xs font-semibold text-charcoal-900">Deep Steam Moisture Therapy</h5>
                    <p className="text-[10px] text-charcoal-500 mt-0.5">Hydration layer expander for 4C hair</p>
                  </div>
                </div>
                <span className="text-xs font-serif font-bold text-charcoal-900 shrink-0">+ZAR 150</span>
              </label>
            </div>
          </div>

          {/* Client Details fields */}
          <div className="space-y-4 pt-4 border-t border-linen-100">
            <h4 className="font-serif text-base font-semibold text-charcoal-900 flex items-center space-x-2">
              <Mail className="w-4 h-4 text-gold-500" />
              <span>Your Coordinates</span>
            </h4>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2 sm:col-span-1">
                <label className="block text-[10px] uppercase font-sans font-bold text-charcoal-500 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Lerato Molefe"
                  value={clientDetails.name}
                  onChange={e => setClientDetails({ ...clientDetails, name: e.target.value })}
                  className="w-full bg-white border border-linen-200 p-3 text-xs focus:outline-none focus:border-gold-400"
                />
              </div>
              <div className="col-span-2 sm:col-span-1">
                <label className="block text-[10px] uppercase font-sans font-bold text-charcoal-500 mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="e.g., lerato@domain.co.za"
                  value={clientDetails.email}
                  onChange={e => setClientDetails({ ...clientDetails, email: e.target.value })}
                  className="w-full bg-white border border-linen-200 p-3 text-xs focus:outline-none focus:border-gold-400"
                />
              </div>
              <div className="col-span-2">
                <label className="block text-[10px] uppercase font-sans font-bold text-charcoal-500 mb-1">WhatsApp Mobile Phone</label>
                <input
                  type="tel"
                  required
                  placeholder="e.g., +27 64 553 6739"
                  value={clientDetails.phone}
                  onChange={e => setClientDetails({ ...clientDetails, phone: e.target.value })}
                  className="w-full bg-white border border-linen-200 p-3 text-xs focus:outline-none focus:border-gold-400"
                />
              </div>
              <div className="col-span-2">
                <label className="block text-[10px] uppercase font-sans font-bold text-charcoal-500 mb-1">Hair Notes & Specific Scalp Concerns (Optional)</label>
                <textarea
                  rows={3}
                  placeholder="Specify hair density, specific styling lengths, or any tender areas/scalp concerns..."
                  value={clientDetails.notes}
                  onChange={e => setClientDetails({ ...clientDetails, notes: e.target.value })}
                  className="w-full bg-white border border-linen-200 p-3 text-xs focus:outline-none focus:border-gold-400"
                />
              </div>
            </div>
          </div>

          {/* Step 3 Actions */}
          <div className="pt-6 border-t border-linen-100 flex justify-between items-center">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="text-xs text-charcoal-500 hover:text-charcoal-900 uppercase font-bold"
            >
              Previous Step
            </button>
            <div className="flex items-center space-x-6">
              <span className="text-right">
                <p className="text-[9px] uppercase tracking-wider text-charcoal-400">ESTIMATED TOTAL</p>
                <p className="font-serif text-lg font-bold text-charcoal-900">ZAR {totalCalculatedCost()}</p>
              </span>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-8 py-3.5 bg-charcoal-900 hover:bg-gold-500 text-white text-xs uppercase tracking-widest font-bold transition-colors shadow-md"
              >
                {isSubmitting ? "Requesting Slot..." : "Request Reservation"}
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Step 4: Booking Successful Confirmation */}
      {step === 4 && selectedService && (
        <div className="bg-white border border-linen-200 p-8 md:p-12 text-center space-y-6">
          <div className="w-16 h-16 bg-green-100 border border-green-300 rounded-full flex items-center justify-center mx-auto text-green-600 animate-bounce">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <span className="text-[10px] uppercase tracking-[0.25em] font-sans font-bold text-gold-500 block">
              Reservation Dispatched
            </span>
            <h3 className="font-serif text-3xl text-charcoal-900 font-bold">
              Appointment Requested Successfully!
            </h3>
            <p className="text-xs text-charcoal-500 tracking-wider">REFERENCE CODE: {bookingRef}</p>
          </div>

          <div className="max-w-md mx-auto p-5 bg-linen-100 border border-linen-200 text-left space-y-3 font-sans text-xs">
            <h5 className="font-serif font-bold text-sm text-charcoal-900 border-b border-linen-300 pb-1.5">Booking Recipient Summary</h5>
            <p><strong>Client:</strong> {clientDetails.name}</p>
            <p><strong>Style Selected:</strong> {selectedService.name}</p>
            <p><strong>Upgraded Add-ons:</strong> {addWash ? "Sulfate-free Wash & Blow" : ""} {addSteam ? (addWash ? "& Deep Steam Condition" : "Deep Steam Condition") : (!addWash ? "None" : "")}</p>
            <p><strong>Stylist Assigned:</strong> {selectedStylist}</p>
            <p><strong>Scheduled Slot:</strong> {bookingDate} at {bookingTime}</p>
            <p className="pt-2 border-t border-linen-300 text-right">
              <strong>Est. Total Due at Studio:</strong> <span className="font-serif font-bold text-sm text-charcoal-900">ZAR {totalCalculatedCost()}</span>
            </p>
          </div>

          <p className="text-xs text-charcoal-600 max-w-sm mx-auto leading-relaxed font-light">
            An automated confirmation email has been dispatched to <strong>{clientDetails.email}</strong>. Our Wendywood coordinator will call or WhatsApp you within 2 hours to confirm your private chair slot.
          </p>

          <div className="pt-4 flex justify-center space-x-4">
            <button
              onClick={() => {
                onClearInitialServiceId();
                setSelectedService(null);
                setStep(1);
                setBookingRef(null);
              }}
              className="px-6 py-2.5 bg-charcoal-900 hover:bg-gold-500 text-white text-xs uppercase tracking-widest font-bold transition-colors"
            >
              Book Another Style
            </button>
            <a
              href="https://wa.me/27645536739"
              target="_blank"
              referrerPolicy="no-referrer"
              className="inline-flex items-center px-6 py-2.5 bg-transparent text-charcoal-700 border border-linen-300 text-xs uppercase tracking-widest font-medium hover:border-gold-400 transition-colors"
            >
              <PhoneCall className="w-3.5 h-3.5 mr-2 text-gold-500" />
              <span>WhatsApp Studio</span>
            </a>
          </div>
        </div>
      )}

    </div>
  );
}
