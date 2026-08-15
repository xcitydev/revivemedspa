import { seedReviews, type Review } from "@/lib/reviews";

/**
 * Google Place IDs for both Revive locations (from Google Maps).
 */
export const placeIds = {
  "Highland Village": "ChIJf_uExW5MDiYRoSEYsFpr4y8",
  "Highland Park": "ChIJSeIRqqufToYRfSMT05Tm3M8",
} as const;

type PlacesApiReview = {
  rating: number;
  text?: { text: string };
  relativePublishTimeDescription?: string;
  authorAttribution?: { displayName?: string };
};

/**
 * Returns reviews for the site. When GOOGLE_PLACES_API_KEY is set, live
 * Google reviews (up to 5 per location — a Places API limit) are layered
 * in front of the curated seed reviews; otherwise seed reviews alone.
 * Results are cached for a day via fetch revalidation.
 */
export async function getReviews(): Promise<{ reviews: Review[]; live: boolean }> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  if (!apiKey) return { reviews: seedReviews, live: false };

  try {
    const live: Review[] = [];
    for (const [location, placeId] of Object.entries(placeIds)) {
      const res = await fetch(
        `https://places.googleapis.com/v1/places/${placeId}?fields=reviews`,
        {
          headers: { "X-Goog-Api-Key": apiKey },
          next: { revalidate: 86400 },
        },
      );
      if (!res.ok) continue;
      const data = (await res.json()) as { reviews?: PlacesApiReview[] };
      for (const r of data.reviews ?? []) {
        if (!r.text?.text) continue;
        live.push({
          author: r.authorAttribution?.displayName ?? "Google user",
          rating: r.rating,
          date: r.relativePublishTimeDescription ?? "",
          location: location as Review["location"],
          text: r.text.text,
        });
      }
    }
    if (live.length === 0) return { reviews: seedReviews, live: false };

    // Live first, then seed reviews not already present from the same author.
    const liveAuthors = new Set(live.map((r) => r.author.toLowerCase()));
    const rest = seedReviews.filter((r) => !liveAuthors.has(r.author.toLowerCase()));
    return { reviews: [...live, ...rest], live: true };
  } catch {
    return { reviews: seedReviews, live: false };
  }
}

export function writeReviewUrl(location: keyof typeof placeIds) {
  return `https://search.google.com/local/writereview?placeid=${placeIds[location]}`;
}
