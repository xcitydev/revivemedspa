export type Faq = {
  q: string;
  a: string;
  keywords: string[];
};

/**
 * General FAQs — shown on the contact page and used as the chatbot's
 * rule-based fallback when no ANTHROPIC_API_KEY is configured.
 */
export const generalFaqs: Faq[] = [
  {
    q: "Where are you located?",
    a: "We have two locations: Highland Village at 2570 FM 407 #160, Highland Village, TX 75077 — (972) 236-7060, and Highland Park at 3330 Douglas Ave, Dallas, TX 75219 — (469) 638-9368. We proudly serve Highland Village, Highland Park, Frisco, McKinney, Colleyville and the surrounding DFW area.",
    keywords: ["location", "address", "where", "directions", "near", "dallas", "frisco", "mckinney", "colleyville"],
  },
  {
    q: "What are your hours?",
    a: "Highland Village: Mon–Fri 8 AM–12 PM and 1–5 PM, Sat 8 AM–2 PM. Highland Park: Mon–Fri 9 AM–6 PM, Sat 9 AM–2 PM. Both locations are closed Sundays.",
    keywords: ["hours", "open", "close", "time", "when", "sunday", "saturday", "weekend"],
  },
  {
    q: "How do I book an appointment?",
    a: "You can [book an appointment](/contact) right on this site, or call Highland Village at (972) 236-7060 or Highland Park at (469) 638-9368. Same-week appointments are usually available.",
    keywords: ["book", "appointment", "schedule", "consultation", "visit", "reserve", "get started"],
  },
  {
    q: "What services do you offer?",
    a: "We're one destination with two paths to wellness: Primary Care (preventive checkups, women's health, hormone therapy, telemedicine, medication management, IV hydration, allergy testing, medical weight loss) and Med Spa (Botox & fillers, PRP microneedling, HydraFacial, laser hair removal, body treatments).",
    keywords: ["services", "offer", "treatments", "what do you do", "menu"],
  },
  {
    q: "How much does medical weight loss cost?",
    a: "Retatrutide currently starts at $249/month (regularly $329/month), and new patients get 50% off their first month of our medical weight loss program. Semaglutide and Tirzepatide options are also available. A medical consultation is required before any prescription.",
    keywords: ["weight loss", "retatrutide", "semaglutide", "tirzepatide", "glp", "ozempic", "cost", "price"],
  },
  {
    q: "How much is Botox?",
    a: "Botox pricing depends on the areas treated and units needed — book a free consultation and we'll build a plan for your goals. Our current Skin Rejuvenation Package includes 10% off Botox up to 40 units.",
    keywords: ["botox", "dysport", "filler", "injectable", "units", "price", "cost"],
  },
  {
    q: "What is microneedling with PRP?",
    a: "We use your own platelet-rich plasma with precision microneedling to stimulate collagen — improving texture, fine lines, scarring, and pore size. Our current package is 3 sessions for $799 (normally $1,200+).",
    keywords: ["microneedling", "prp", "vampire facial", "collagen", "skin"],
  },
  {
    q: "Do you do allergy testing?",
    a: "Yes — our allergy test takes just 15 minutes with results in 48 hours. It identifies triggers behind congestion, headaches, brain fog, fatigue, and food sensitivities. Call (972) 236-7060 to schedule.",
    keywords: ["allergy", "allergies", "sneezing", "congestion", "testing", "food sensitivity"],
  },
  {
    q: "Do you accept insurance?",
    a: "Coverage varies by plan and service. Call us at (972) 236-7060 and our team will verify your insurance before your visit. Med spa services are typically self-pay.",
    keywords: ["insurance", "coverage", "accept", "aetna", "cigna", "united", "blue cross", "medicare"],
  },
  {
    q: "Do you offer telemedicine?",
    a: "Yes — we offer secure video visits with the same providers you'd see in clinic, great for follow-ups, refills, and minor illnesses.",
    keywords: ["telemedicine", "virtual", "video", "online visit", "telehealth", "remote"],
  },
  {
    q: "What are your current specials?",
    a: "Current offers include: 3 PRP microneedling sessions for $799 (normally $1,200+), the Skin Rejuvenation Package at $1,800, Retatrutide from $249/month, and 50% off your first month of medical weight loss. See them all on our [specials page](/specials) or [book now](/contact).",
    keywords: ["special", "deal", "promo", "discount", "offer", "package", "sale"],
  },
  {
    q: "What ratings do you have?",
    a: "Our patients have given us a 4.8-star average across 540+ Google reviews between our two locations. You can read them on our reviews page.",
    keywords: ["review", "rating", "stars", "google", "testimonial", "reputation"],
  },
];
