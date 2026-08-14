export type Review = {
  author: string;
  rating: number;
  date: string;
  location: "Highland Village" | "Highland Park";
  text: string;
  /** True when the text is a trimmed excerpt of a longer Google review. */
  excerpt?: boolean;
};

/**
 * Real Google reviews collected from both Revive locations (Aug 2026).
 * Excerpts are trimmed at sentence boundaries; full reviews live on Google.
 * When GOOGLE_PLACES_API_KEY is set, /api/reviews layers live reviews on top.
 */
export const seedReviews: Review[] = [
  {
    author: "Wes and Robin Herbol",
    rating: 5,
    date: "April 2026",
    location: "Highland Village",
    text: "Jenny Fugere and practice is amazing. She, and all staff, are extremely personable — almost like I have been going there for 50 years. Each patient is like their only business. My wife now has a female primary care professional and facility, and I have no problem going to a female physician also.",
  },
  {
    author: "Anna",
    rating: 5,
    date: "April 2026",
    location: "Highland Village",
    text: "I started a new healthcare plan this year and needed to find an amazing Primary Care Physician — and if you need one too, look no further than the amazing staff and team at Revive.",
    excerpt: true,
  },
  {
    author: "Dawn Conover",
    rating: 5,
    date: "June 2026",
    location: "Highland Village",
    text: "I saw Amanda Thompson, nurse practitioner, and she was awesome. She sat down and took time to tell me about herself, then asked me to tell her about myself. She helped me feel comfortable as it was my first appointment.",
    excerpt: true,
  },
  {
    author: "Dare Akinwole",
    rating: 5,
    date: "March 2026",
    location: "Highland Park",
    text: "The staff were courteous and friendly. FNP Mulikat was great at attending to my visit. Had my blood drawn by Lucy for my annual checkup, and I didn't feel a thing — it was almost as if the needle wasn't there. Excellent technique. Highly recommend.",
  },
  {
    author: "Vanessa Gonzales",
    rating: 5,
    date: "September 2025",
    location: "Highland Park",
    text: "I had the BEST primary care experience. From the moment I walked through the door every woman was so kind. Dr. Riley was very personable — she makes you feel like she's known you forever while she shares her knowledge.",
    excerpt: true,
  },
  {
    author: "Vicki Culpepper",
    rating: 5,
    date: "2025",
    location: "Highland Park",
    text: "Alyssa and Cindy are always eager to help and very professional. I will definitely be referring my friends and family for all their skin care and weight loss needs! As a bonus, it doesn't break the bank!",
  },
  {
    author: "Randall Burnett",
    rating: 4,
    date: "April 2026",
    location: "Highland Park",
    text: "The inside is nice, clean and welcoming. The staff there were very helpful and kind. I have found a new PCP.",
    excerpt: true,
  },
];
