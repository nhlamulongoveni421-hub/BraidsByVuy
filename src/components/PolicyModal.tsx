import { X, ShieldCheck } from "lucide-react";

interface PolicyModalProps {
  policyType: string | null;
  onClose: () => void;
}

export default function PolicyModal({ policyType, onClose }: PolicyModalProps) {
  if (!policyType) return null;

  const getPolicyContent = () => {
    switch (policyType) {
      case "refund-returns":
        return {
          title: "Refund & Returns Policy",
          paragraphs: [
            "At BraidsByVuyo, we take deep pride in the architectural integrity and health of each protective hairstyle we craft. Because all hair services are custom-designed and hand-installed, we do not issue monetary refunds for hair styling services completed at our studio.",
            "Guarantee of Redress: If you experience any extreme tightness, loose braids, or styling issues, we provide a 7-day Tension-Free Redress window. Contact our Wendywood coordinator within 7 days of your appointment, and Nomvuyo or a senior braider will modify or correct your braids completely free of charge.",
            "Retail Product Returns: For physical products purchased from our online apothecary (e.g., Crown Hydration Mists or Styling Hair Oils), we accept returns on unopened, unused items in their original packaging within 14 days of purchase. Return shipping or drop-off to our Wendywood, Sandton studio is the responsibility of the customer.",
            "Custom Afralon Wigs: Due to hygienic regulations and custom tailoring parameters, all wig purchases are final sale. We do not accept returns or refunds on synthetic or custom afro wigs. We encourage online consultation prior to order approval."
          ]
        };
      case "privacy":
        return {
          title: "Privacy Policy",
          paragraphs: [
            "Your trust is our highest priority. This Privacy Policy documents how BraidsByVuyo PTY LTD collects and protects your coordinate parameters when you visit braidsbyvuyo.co.za or make bookings.",
            "Information Collection: We collect human-identifiable parameters including your full name, email address, WhatsApp mobile phone number, delivery address, and credit card credentials solely during booking requests, retail checkouts, or journal subscriptions.",
            "Data Usage: Your contact details are strictly used to coordinate appointments, dispatch invoice receipts, process retail delivery coordinates, or send educational hair care tips. We never sell, lease, or distribute your email or WhatsApp number to third-party marketing brokers.",
            "Secure Transactions: All checkout payment parameters are processed through SSL-encrypted gateways. Your credit card CVV and digits are never cached on our servers.",
            "Consent: By submitting forms, you consent to manual slot notifications via WhatsApp or coordinate updates via our email digests."
          ]
        };
      case "terms":
        return {
          title: "Terms of Service",
          paragraphs: [
            "Welcome to BraidsByVuyo. By accessing braidsbyvuyo.co.za, booking protective appointments, or purchasing apothecary items, you agree to comply with the following parameters:",
            "Salon Appointments: To protect our stylists' schedules, appointments requested in-app require manual confirmation by our Wendywood team. We ask for a minimum of 24 hours notice for any rescheduling or cancellations.",
            "Operating Hours: All studio services are completed during operating hours: Tuesdays to Fridays (8:30am–3pm) and Saturdays (8am–2pm). The studio is strictly closed on Sundays and Mondays.",
            "Tension-Free Principle: We operate under a strict non-pain styling protocol. If a client insists on over-tightening or excessive pulling that threatens follicle health, our hair specialists reserve the right to decline or modify the styling parameters to protect root health.",
            "Intellectual Property: All editorial text, hair diagrams, before/after photographs, and branding content are trademarked properties of BraidsByVuyo."
          ]
        };
      default:
        return {
          title: "Salon Guidelines",
          paragraphs: [
            "We welcome you to Sandton’s sanctuary of natural hair wellness. Please cooperate with our coordinators to maintain a quiet, relaxing environment for all clients."
          ]
        };
    }
  };

  const content = getPolicyContent();

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 font-sans bg-charcoal-900/60 backdrop-blur-sm">
      <div className="bg-linen-50 border border-linen-200 p-6 md:p-8 max-w-lg w-full relative shadow-2xl">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-charcoal-500 hover:text-charcoal-900 text-xs font-semibold uppercase"
        >
          Close
        </button>

        <div className="space-y-6">
          <div className="flex items-center space-x-2.5 border-b border-linen-200 pb-4">
            <ShieldCheck className="w-6 h-6 text-gold-500" />
            <h3 className="font-serif text-2xl text-charcoal-900 font-bold">{content.title}</h3>
          </div>

          <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2 no-scrollbar">
            {content.paragraphs.map((p, idx) => (
              <p key={idx} className="text-xs sm:text-sm text-charcoal-600 leading-relaxed font-light">
                {p}
              </p>
            ))}
          </div>

          <div className="pt-4 border-t border-linen-200 text-center">
            <button
              onClick={onClose}
              className="px-6 py-2 bg-charcoal-900 hover:bg-gold-500 text-white text-xs uppercase tracking-widest font-bold transition-colors"
            >
              Acknowledged
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
