import { MetadataRoute } from "next";
import { company } from "@/lib/data";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Pinnacle Living Design | MAA Estates",
    short_name: "Pinnacle Living",
    description: company.tagline,
    start_url: "/",
    display: "standalone",
    background_color: "#0c0a09",
    theme_color: "#0c0a09",
    icons: [
      {
        src: "/favicon.jpeg",
        sizes: "any",
        type: "image/jpeg",
      },
    ],
  };
}
