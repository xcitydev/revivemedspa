import { NextResponse } from "next/server";
import { getReviews } from "@/lib/google-reviews";
import { site } from "@/lib/site";

export async function GET() {
  const { reviews, live } = await getReviews();
  return NextResponse.json({
    rating: site.googleRating,
    totalReviews: site.googleReviewCount,
    live,
    reviews,
  });
}
