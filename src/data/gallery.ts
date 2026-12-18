import type { StaticImageData } from "next/image";
import p1 from "@/assets/p1.jpeg";
import p2 from "@/assets/p2.jpeg";
import p3 from "@/assets/p3.jpeg";
import p4 from "@/assets/p4.jpeg";

// The gallery is a list of albums. Each album is one card: its videos play first, then its photos.
//
// To add a photo:  put it in src/assets/, import it above (import devfest from "@/assets/devfest.jpg"),
//                  then add { type: "image", src: devfest, alt: "...", caption: "..." } to an album's items.
// To add a video:  put the .mp4 in public/gallery/, then add
//                  { type: "video", src: "/gallery/my-video.mp4", alt: "...", caption: "..." }.
//                  Keep videos short (under ~10 seconds) and small (a few MB).
// To add an album: copy an album block below. Newest albums first; the home page shows the first 2.
// The Gallery section and its nav link appear automatically once there is at least one album.
// Only add photos of other people if they're happy to be on your site.

export const categories = ["Conference", "Office", "Team", "Events", "Life"] as const;
export type Category = (typeof categories)[number];

// caption is the slide's title; description is the line of text under it.
export type Media =
  | { type: "image"; src: StaticImageData; alt: string; caption?: string; description?: string }
  | { type: "video"; src: string; alt: string; caption?: string; description?: string };

export type Album = {
  id: string;
  title: string;
  description?: string;
  category: Category;
  date?: string; // free text, e.g. "Nov 2026"
  items: Media[]; // videos are always shown first, then photos, in the order listed
};

const list: Album[] = [
  {
    id: "events-2026",
    title: "Conferences and events",
    description: "Panelist at Aadhaar Samvaad 2026 in Kolkata, Black Hat India 2026, and the FIDO conference on passkeys at Google.",
    category: "Conference",
    date: "2026",
    items: [
      { type: "video", src: "/gallery/v1.mp4", alt: "Short clip of a laptop on a hotel room desk in Kolkata", caption: "Aadhaar Samvaad 2026, Kolkata", description: "Getting ready in Kolkata for Aadhaar Samvaad 2026." },
      { type: "image", src: p4, alt: "Anuj smiling in a hotel lobby, wearing an Aadhaar Samvaad 2026 panelist badge", caption: "Panelist at Aadhaar Samvaad 2026", description: "Sharing the work behind the Aadhaar app and the FaceAuth SDK." },
      { type: "image", src: p1, alt: "Anuj with a VIP delegate badge at the Black Hat India entrance", caption: "VIP delegate at Black Hat India", description: "Talks and briefings on the latest in offensive and defensive security." },
      { type: "image", src: p2, alt: "Anuj in front of the neon Black Hat India 2026 photo wall", caption: "Black Hat India 2026", description: "Where security researchers and practitioners from across the industry meet." },
      { type: "image", src: p3, alt: "Anuj beside a large illuminated G sign in the Google office lobby, at the FIDO conference", caption: "FIDO conference at Google", description: "Attended the FIDO conference at Google on passkey authentication." },
    ],
  },
];

// Videos first, then photos, keeping the listed order within each.
export const albums: Album[] = list.map((a) => ({
  ...a,
  items: [...a.items.filter((m) => m.type === "video"), ...a.items.filter((m) => m.type === "image")],
}));
