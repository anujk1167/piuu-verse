import { readVisits, recordVisit } from "@/lib/visits";

// The ".server.ts" extension keeps this route out of `npm run export` (see next.config.ts).
export async function POST() {
  try {
    // `next dev` shows the count without adding to it.
    if (process.env.NODE_ENV === "production") recordVisit();
    return Response.json(readVisits());
  } catch (error) {
    console.error("Visit counter failed:", error);
    return Response.json({ error: "Visit counter unavailable" }, { status: 500 });
  }
}
