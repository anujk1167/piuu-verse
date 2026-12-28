import { permanentRedirect } from "next/navigation";

// The security story moved to the blog. Keep this address working for old links.
export default function SecurityStoryMoved() {
  permanentRedirect("/blog/java-checks-fell-in-minutes");
}
