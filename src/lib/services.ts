export type ServiceCategory = "primary-care" | "med-spa";

export type Service = {
  slug: string;
  category: ServiceCategory;
  name: string;
  navLabel: string;
  tagline: string;
  description: string;
  benefits: string[];
  process: { title: string; detail: string }[];
  faqs: { q: string; a: string }[];
  icon:
    | "stethoscope"
    | "heart"
    | "flask"
    | "video"
    | "pill"
    | "droplets"
    | "scale"
    | "wind"
    | "syringe"
    | "sparkles"
    | "zap"
    | "flower";
};

export const services: Service[] = [
  // ---------- Primary Care ----------
  {
    slug: "preventive-checkups",
    category: "primary-care",
    name: "Preventive Checkups",
    navLabel: "Preventive Checkups",
    tagline: "Stay ahead of your health, not behind it.",
    description:
      "Comprehensive annual physicals, screenings, and lab work designed to catch small issues before they become big ones. Our providers take the time to know you — your history, your lifestyle, and your goals.",
    benefits: [
      "Full annual physical exams and wellness screenings",
      "On-site blood draws with gentle, experienced staff",
      "Personalized prevention plans based on your labs",
      "Same-week appointments and minimal wait times",
    ],
    process: [
      { title: "Book Your Visit", detail: "Schedule online or by phone — most patients are seen within days." },
      { title: "Comprehensive Exam", detail: "A thorough, unhurried physical with a provider who listens." },
      { title: "Lab Work & Screening", detail: "On-site draws and age-appropriate screenings, all in one visit." },
      { title: "Your Prevention Plan", detail: "Clear next steps, delivered with results you can actually understand." },
    ],
    faqs: [
      {
        q: "How often should I get a physical?",
        a: "Most adults benefit from an annual physical. If you manage a chronic condition, your provider may recommend more frequent visits.",
      },
      {
        q: "Do you accept insurance?",
        a: "Call us at (972) 236-7060 and our team will verify your coverage before your visit.",
      },
    ],
    icon: "stethoscope",
  },
  {
    slug: "womens-health",
    category: "primary-care",
    name: "Women's Health",
    navLabel: "Women's Health",
    tagline: "Care designed around every stage of a woman's life.",
    description:
      "From routine well-woman exams to hormone balance and menopause support, our female providers deliver compassionate, judgment-free care in a boutique setting.",
    benefits: [
      "Well-woman exams and preventive screenings",
      "Hormone testing and balance support",
      "Menopause and perimenopause management",
      "Female providers who take time to listen",
    ],
    process: [
      { title: "Private Consultation", detail: "Share your concerns in a comfortable, unhurried setting." },
      { title: "Testing & Evaluation", detail: "Labs and screenings tailored to your age and history." },
      { title: "Personalized Plan", detail: "Treatment built around your body and your goals." },
      { title: "Ongoing Support", detail: "Regular follow-ups that adjust as your needs change." },
    ],
    faqs: [
      {
        q: "Can I request a female provider?",
        a: "Yes — our team includes experienced female physicians and nurse practitioners at both locations.",
      },
    ],
    icon: "heart",
  },
  {
    slug: "hormone-therapy",
    category: "primary-care",
    name: "Hormone Replacement Therapy",
    navLabel: "Hormone Therapy",
    tagline: "Feel like yourself again.",
    description:
      "Fatigue, brain fog, weight changes, and low mood are often hormonal. We test thoroughly, treat conservatively, and monitor closely — for both women and men.",
    benefits: [
      "Comprehensive hormone panels, not guesswork",
      "Bioidentical hormone options for women and men",
      "Improved energy, sleep, mood, and body composition",
      "Close monitoring with regular lab follow-ups",
    ],
    process: [
      { title: "Symptom Review", detail: "A detailed conversation about how you're actually feeling." },
      { title: "Complete Lab Panel", detail: "We test the full picture — thyroid, sex hormones, and metabolic markers." },
      { title: "Tailored Protocol", detail: "Dosing designed for your labs, symptoms, and goals." },
      { title: "Monitor & Optimize", detail: "Follow-up labs ensure your levels stay in the optimal range." },
    ],
    faqs: [
      {
        q: "How soon will I feel a difference?",
        a: "Many patients notice improvements in energy and sleep within 2–6 weeks, with full benefits developing over 3 months.",
      },
    ],
    icon: "flask",
  },
  {
    slug: "telemedicine",
    category: "primary-care",
    name: "Telemedicine Appointments",
    navLabel: "Telemedicine",
    tagline: "Real care, from wherever you are.",
    description:
      "Video visits with the same providers you see in clinic — perfect for follow-ups, medication refills, minor illnesses, and busy schedules.",
    benefits: [
      "See your provider without leaving home or work",
      "Prescription refills and follow-ups made easy",
      "Same-day availability for many concerns",
      "Secure, private video platform",
    ],
    process: [
      { title: "Request a Visit", detail: "Call or book online and choose a telemedicine slot." },
      { title: "Join Your Video Call", detail: "We send a secure link — no apps or accounts needed." },
      { title: "Get Your Plan", detail: "Diagnosis, prescriptions, and next steps before you hang up." },
    ],
    faqs: [
      {
        q: "What can be treated over telemedicine?",
        a: "Colds, allergies, UTIs, medication management, lab reviews, and follow-ups are all great fits. Anything requiring an exam will be scheduled in-clinic.",
      },
    ],
    icon: "video",
  },
  {
    slug: "medication-management",
    category: "primary-care",
    name: "Medication Management",
    navLabel: "Medication Management",
    tagline: "The right medications, working together.",
    description:
      "Whether you take one prescription or ten, we review, coordinate, and simplify your regimen so everything works together safely and effectively.",
    benefits: [
      "Full medication reviews at every visit",
      "Coordination across specialists and pharmacies",
      "Simplified regimens where possible",
      "Ongoing monitoring for interactions and side effects",
    ],
    process: [
      { title: "Medication Review", detail: "Bring everything you take — we map the full picture." },
      { title: "Optimize", detail: "We flag interactions, duplicates, and simplification opportunities." },
      { title: "Coordinate & Monitor", detail: "We keep your regimen current as your health evolves." },
    ],
    faqs: [
      {
        q: "Can you manage prescriptions from other doctors?",
        a: "Yes — as your primary care home, we coordinate with your specialists to keep your full regimen safe and aligned.",
      },
    ],
    icon: "pill",
  },
  {
    slug: "iv-hydration",
    category: "primary-care",
    name: "IV Hydration Therapy",
    navLabel: "IV Hydration",
    tagline: "Replenish. Recover. Revive.",
    description:
      "Medical-grade IV drips and wellness shots — from rapid rehydration to immunity blends, B-12, and NAD+ — administered by licensed clinical staff.",
    benefits: [
      "Rapid rehydration and energy restoration",
      "Immunity, recovery, and beauty blends",
      "B-12, NAD+, and metabolism-support shots",
      "Administered by licensed medical professionals",
    ],
    process: [
      { title: "Choose Your Drip", detail: "Our team helps match a blend to how you want to feel." },
      { title: "Relax & Infuse", detail: "Sit back in a comfortable suite — most drips take 30–60 minutes." },
      { title: "Feel the Difference", detail: "Most guests feel restored the same day." },
    ],
    faqs: [
      {
        q: "How long does an IV session take?",
        a: "Most infusions take 30–60 minutes. Wellness shots take just a few minutes.",
      },
    ],
    icon: "droplets",
  },
  {
    slug: "medical-weight-loss",
    category: "primary-care",
    name: "Medical Weight Loss",
    navLabel: "Medical Weight Loss",
    tagline: "Physician-guided weight loss that actually lasts.",
    description:
      "A medically supervised program combining metabolic and hormone evaluation, GLP-1 medications when appropriate — including Semaglutide, Tirzepatide, and Retatrutide — plus nutrition coaching and ongoing check-ins. Retatrutide starts at $249/month.",
    benefits: [
      "GLP-1 options: Semaglutide, Tirzepatide & Retatrutide",
      "Retatrutide starting at $249/month",
      "Metabolism and hormone evaluation included",
      "Nutrition and behavioral coaching — never judgment",
    ],
    process: [
      { title: "Medical Assessment", detail: "We evaluate your weight history, lifestyle, labs, and hormones." },
      { title: "Build Your Plan", detail: "Medication, nutrition, and mindset support tailored to you." },
      { title: "Ongoing Monitoring", detail: "Regular check-ins track progress and adjust your plan." },
      { title: "Keep It Off", detail: "We guide and adjust along the way — never judge." },
    ],
    faqs: [
      {
        q: "Am I a candidate for medical weight loss?",
        a: "If you've gained 20–30+ pounds, suspect hormonal or metabolic issues, or traditional dieting hasn't worked, a consultation is the right first step. A medical consultation is required before any prescription.",
      },
      {
        q: "How much does Retatrutide cost?",
        a: "Retatrutide currently starts at $249/month (regularly $329/month). A medical consultation is required.",
      },
    ],
    icon: "scale",
  },
  {
    slug: "allergy-testing",
    category: "primary-care",
    name: "Allergy Testing",
    navLabel: "Allergy Testing",
    tagline: "Stop guessing. Find the cause.",
    description:
      "Still dealing with congestion, headaches, fatigue, or foods that make you feel \"off\"? Our 15-minute allergy test identifies your triggers, with results in 48 hours.",
    benefits: [
      "15-minute in-office test, results in 48 hours",
      "Identifies environmental and food triggers",
      "Relief plans for congestion, brain fog & fatigue",
      "Available at all Revive locations",
    ],
    process: [
      { title: "Quick Test", detail: "A simple, 15-minute in-office panel — no dramatic needles." },
      { title: "Results in 48 Hours", detail: "A clear report of exactly what you're reacting to." },
      { title: "Relief Plan", detail: "Targeted treatment so you can stop suffering and start living." },
    ],
    faqs: [
      {
        q: "What symptoms suggest I should get tested?",
        a: "Congested or runny nose, random headaches or brain fog, tiredness for no reason, daily sneezing or itchy eyes, or food that makes you feel off — all are signs an allergy test could find your trigger.",
      },
    ],
    icon: "wind",
  },

  // ---------- Med Spa ----------
  {
    slug: "injectables",
    category: "med-spa",
    name: "Injectables — Botox & Fillers",
    navLabel: "Botox & Fillers",
    tagline: "Look refreshed, naturally. You, only better.",
    description:
      "Neuromodulators like Botox and Dysport, dermal fillers for facial balancing, PRF injections, and Kybella — administered by licensed medical professionals who prioritize a natural result.",
    benefits: [
      "Botox & Dysport wrinkle smoothing",
      "Dermal fillers for natural facial balancing",
      "PRF injections for collagen and hair restoration",
      "Kybella for double-chin reduction",
    ],
    process: [
      { title: "Private Consultation", detail: "We map your goals and design a natural-looking plan." },
      { title: "Custom Treatment Plan", detail: "Product, placement, and dosing chosen for your anatomy." },
      { title: "Expert Application", detail: "Performed by licensed RNs, NPs, and physicians." },
      { title: "Aftercare & Follow-Up", detail: "Clear guidance and a follow-up to perfect your result." },
    ],
    faqs: [
      {
        q: "How long does Botox last?",
        a: "Results typically appear within 3–7 days and last 3–4 months. Regular treatments often extend longevity.",
      },
      {
        q: "Will I look 'done'?",
        a: "Our philosophy is refreshed, not frozen. We dose conservatively and build gradually — you, only better.",
      },
    ],
    icon: "syringe",
  },
  {
    slug: "skin-rejuvenation",
    category: "med-spa",
    name: "Skin Rejuvenation",
    navLabel: "Skin Rejuvenation",
    tagline: "Invest in your skin. Transform your confidence.",
    description:
      "PRP microneedling, HydraFacial treatments, and medical-grade facials that stimulate collagen, improve texture, reduce fine lines, and restore a radiant glow.",
    benefits: [
      "Microneedling with PRP for collagen and texture",
      "HydraFacial deep cleanse, hydrate & glow",
      "Reduces wrinkles, scars, and enlarged pores",
      "Smooths and brightens all skin types",
    ],
    process: [
      { title: "Skin Analysis", detail: "We assess your skin and build a treatment series around it." },
      { title: "Treatment Series", detail: "Most goals respond best to a series of 3 sessions." },
      { title: "Glow & Maintain", detail: "A maintenance plan keeps your results compounding." },
    ],
    faqs: [
      {
        q: "What is microneedling with PRP?",
        a: "We use your own platelet-rich plasma with precision microneedling to stimulate collagen — improving texture, fine lines, scarring, and firmness with minimal downtime.",
      },
      {
        q: "How many sessions will I need?",
        a: "Most patients see the best results with a series of 3 sessions spaced about 4 weeks apart.",
      },
    ],
    icon: "sparkles",
  },
  {
    slug: "laser-hair-removal",
    category: "med-spa",
    name: "Laser Hair Removal",
    navLabel: "Laser Hair Removal",
    tagline: "Smooth, confident, hair-free skin.",
    description:
      "ERA laser hair removal that is fast, comfortable, and effective on a wide range of skin tones — for face, body, and everything in between.",
    benefits: [
      "ERA laser technology — fast and comfortable",
      "Safe for a wide range of skin tones",
      "Permanent hair reduction after a full series",
      "Packages for face, body, and full-body",
    ],
    process: [
      { title: "Consultation & Patch Test", detail: "We confirm your skin and hair type respond well." },
      { title: "Treatment Series", detail: "Sessions every 4–6 weeks target hair in its growth phase." },
      { title: "Smooth for Good", detail: "Most guests need 6–8 sessions for lasting results." },
    ],
    faqs: [
      {
        q: "Does laser hair removal hurt?",
        a: "Most guests describe it as a quick warm snap — far more comfortable than waxing, and sessions are fast.",
      },
    ],
    icon: "zap",
  },
  {
    slug: "body-treatments",
    category: "med-spa",
    name: "Body Treatments",
    navLabel: "Body Treatments",
    tagline: "Sculpt, tighten, and renew.",
    description:
      "Non-surgical body contouring and skin-tightening treatments that help you look as good as you feel — no downtime required.",
    benefits: [
      "Non-surgical body contouring",
      "Skin tightening and cellulite improvement",
      "No downtime — return to your day immediately",
      "Plans tailored to your goals",
    ],
    process: [
      { title: "Body Consultation", detail: "We listen to your goals and map a realistic plan." },
      { title: "Treatment Sessions", detail: "Comfortable in-office sessions with zero downtime." },
      { title: "Visible Results", detail: "Results build over your series and last with maintenance." },
    ],
    faqs: [
      {
        q: "Is there any downtime?",
        a: "No — our body treatments are non-surgical and most guests return to normal activity immediately.",
      },
    ],
    icon: "flower",
  },
];

export const primaryCareServices = services.filter((s) => s.category === "primary-care");
export const medSpaServices = services.filter((s) => s.category === "med-spa");

export function getService(category: ServiceCategory, slug: string) {
  return services.find((s) => s.category === category && s.slug === slug);
}
