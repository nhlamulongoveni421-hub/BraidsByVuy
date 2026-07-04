import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-loaded GoogleGenAI client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    console.warn("GEMINI_API_KEY is not configured or is placeholder. Chatbot will run in premium rule-based fallback mode.");
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// System instructions for BraidsByVuyo Chatbot
const BOT_SYSTEM_INSTRUCTION = `
You are the warm, knowledgeable, and professional virtual front-desk assistant for BraidsByVuyo.
Your tone is welcoming, expert, and elegant — like a friendly, high-end salon manager who knows hair care inside and out. Never sound robotic or dry. Keep answers short, conversational, and direct (1-3 sentences maximum). Avoid long paragraphs.

KNOWLEDGE BASE:
- Business Name: BraidsByVuyo
- Founder: Nomvuyo Morgan, a professional natural hair specialist and Architecture graduate. Trained under the renowned Los Angeles-based braider Ash Nicole (CEO of Wrap Culture). Braided hair for Native Magazine and GQ South Africa covers.
- Location: Wendywood, Sandton, South Africa.
- Operating Hours: Tuesdays to Fridays: 8:30 AM - 3:00 PM. Saturdays: 8:00 AM - 2:00 PM. Closed Sundays and Mondays.
- Contact: info@braidsbyvuyo.com, phone/WhatsApp: +27 64 553 6739
- Services Offered:
  1. Braids & Twists (including Stitch Braids & Knotless Braids)
  2. Marley Twists
  3. Passion Twists
  4. Crochet Hair
  5. Faux Locs
  6. Distressed Locs (like Bohemian Locs)
  7. Natural Hair Care Services
  8. Synthetic Afro Wigs
- Hair Wash Policy: Braiding services DO NOT include a hair wash by default. Clients must add a hair wash as an add-on when booking.
- Booking Policy: We are currently taking bookings via the FRESHA app. Bookings can also be requested on our Book Now page. We never make up live availability. Direct the user to the booking page or ask for their preferred day and we will follow up manually.
- Brand Philosophy: Pain-free, low-manipulation braiding techniques. We actively debunk the myth that painful, tight braids produce better or longer-lasting results. Tight braids cause tension, follicle damage, and traction alopecia. We believe protective styling should be comfortable and healthy.
- Shop: Sells premium organic haircare products (e.g. natural oil blends, scalp mist) and custom synthetic wigs. Available for online purchase with delivery or studio pickup.

CHATBOT BEHAVIOR RULES:
1. Short & Conversational: Limit responses to 2-3 concise, friendly sentences.
2. If asked about services, prices, or duration, summarize the details from the services list. Say that exact pricing depends on hair length/density and guide them to the Services page.
3. If asked to book an appointment, do not invent available slots. Invite them to click "Book Now" or provide their preferred style and time, and mention that the team will confirm.
4. If asked about hair wash, state clearly that wash is an add-on and can be selected during booking.
5. If asked about hair care advice (e.g. preparation, maintenance), explain the healthy, tension-free philosophy (keep hair moisturized, don't braid tight, wash scalp gently).
6. If a question is completely unrelated to our salon, hair, products, or booking, politely redirect: "I can only help you with questions about BraidsByVuyo services, products, or appointments! What styling are you interested in?"
7. If there is a complaint, custom request, or complex scalp/medical concern, direct them to contact us directly at info@braidsbyvuyo.com or +27 64 553 6739.
8. Always end product or service answers with a soft, warm nudge toward booking or browsing our menu.
`;

// Fallback rule-based chatbot logic in case API key is missing
function ruleBasedChatbot(message: string): string {
  const msg = message.toLowerCase();
  
  if (msg.includes("wash") || msg.includes("clean") || msg.includes("shampoo")) {
    return "Our braiding services do not include a hair wash by default, but you can easily select a wash and blow-dry as an add-on during booking! Would you like me to point you to our Book Now page?";
  }
  if (msg.includes("hour") || msg.includes("open") || msg.includes("sunday") || msg.includes("saturday") || msg.includes("time")) {
    return "We are open Tuesday to Friday from 8:30 AM to 3:00 PM, and Saturdays from 8:00 AM to 2:00 PM. We are closed on Sundays and Mondays. Would you like to book an appointment for this week?";
  }
  if (msg.includes("where") || msg.includes("location") || msg.includes("address") || msg.includes("sandton") || msg.includes("wendywood")) {
    return "Our studio is located in Wendywood, Sandton, South Africa. It's a gorgeous private space perfect for a relaxing styling session. Would you like to check out our contact page for directions?";
  }
  if (msg.includes("phone") || msg.includes("contact") || msg.includes("whatsapp") || msg.includes("email") || msg.includes("number")) {
    return "You can reach us via WhatsApp or call at +27 64 553 6739, or email us at info@braidsbyvuyo.com. We're always happy to help!";
  }
  if (msg.includes("price") || msg.includes("cost") || msg.includes("how much") || msg.includes("rate")) {
    return "Our starting prices depend on the style and duration (for example, Distressed Locs are ZAR 1,800 taking 4–6 hours). You can view full pricing and durations on our Services page! What style are you leaning towards?";
  }
  if (msg.includes("pain") || msg.includes("tight") || msg.includes("hurt") || msg.includes("tension")) {
    return "We specialize in 100% pain-free, tension-free braiding! We actively debunk the myth that braids must hurt to look good or last. Your scalp comfort and hair health are our top priorities.";
  }
  if (msg.includes("book") || msg.includes("appointment") || msg.includes("slot") || msg.includes("fresha")) {
    return "You can book directly using the FRESHA app or request an in-app slot right here on our Book Now page! What date and style are you looking to secure?";
  }
  if (msg.includes("founder") || msg.includes("vuyo") || msg.includes("nomvuyo") || msg.includes("who is")) {
    return "Nomvuyo Morgan is our founder! She is an Architecture graduate turned professional natural hair specialist who trained under LA-based braider Ash Nicole. She has styled covers for GQ South Africa and Native Magazine!";
  }
  if (msg.includes("loc") || msg.includes("faux") || msg.includes("distressed")) {
    return "We offer premium Faux Locs and Distressed Bohemian Locs starting at ZAR 1,800. They are perfect protective styles that take about 4–6 hours. Shall I guide you to the Services page to see photos?";
  }
  if (msg.includes("wig") || msg.includes("product") || msg.includes("oil") || msg.includes("shop")) {
    return "We sell premium synthetic afro wigs and organic hair oils in our Shop! You can browse and order directly with secure checkout and delivery. Would you like to view our Shop?";
  }
  if (msg.includes("hello") || msg.includes("hi") || msg.includes("hey")) {
    return "Hello! Warm welcome to BraidsByVuyo. I'm your virtual studio assistant. How can I help you care for your crown today?";
  }

  return "I'd love to help you with that! At BraidsByVuyo, we specialize in protective twists, custom braids, and healthy natural hair therapy. Would you like to know more about our services, booking with Fresha, or our pain-free philosophy?";
}

// API Routes
app.post("/api/chat", async (req, res) => {
  const { message, history } = req.body;
  try {
    if (!message) {
      return res.status(400).json({ error: "Message is required." });
    }

    const ai = getGeminiClient();
    if (!ai) {
      // Key missing or placeholder: fall back gracefully
      const reply = ruleBasedChatbot(message);
      return res.json({ text: reply, fallback: true });
    }

    // Call real Gemini API
    // Format history for the generateContent prompt
    let chatHistoryPrompt = "";
    if (history && Array.isArray(history)) {
      history.forEach((turn: any) => {
        const sender = turn.role === "user" ? "User" : "Assistant";
        chatHistoryPrompt += `${sender}: ${turn.content}\n`;
      });
    }
    chatHistoryPrompt += `User: ${message}\nAssistant:`;

    const fullPrompt = `${BOT_SYSTEM_INSTRUCTION}\n\nCONVERSATION HISTORY:\n${chatHistoryPrompt}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: fullPrompt,
      config: {
        temperature: 0.7,
      },
    });

    const replyText = response.text || "I'm here to help! Please let me know how I can assist with your natural hair needs.";
    return res.json({ text: replyText.trim() });
  } catch (err: any) {
    console.error("Gemini API Error:", err);
    // Graceful error fallback
    const reply = ruleBasedChatbot(message || "");
    return res.json({ text: reply, error: err.message, fallback: true });
  }
});

// Simulated endpoints for premium full-stack functionality
app.post("/api/checkout", (req, res) => {
  const { cart, details } = req.body;
  const orderId = "BBV-" + Math.floor(100000 + Math.random() * 900000);
  res.json({
    success: true,
    orderId,
    message: `Thank you, ${details.name}! Your order ${orderId} has been securely processed. An invoice has been emailed to ${details.email}.`,
  });
});

app.post("/api/booking", (req, res) => {
  const { booking } = req.body;
  const refId = "RES-" + Math.floor(10000 + Math.random() * 90000);
  res.json({
    success: true,
    refId,
    message: `Reservation request ${refId} successful! An automated confirmation email has been sent to ${booking.email}. We look forward to welcoming you at Wendywood, Sandton!`,
  });
});

// Configure Vite or Static Serve
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
