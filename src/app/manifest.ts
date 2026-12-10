import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// Required by `output: "export"`: written once, at build time.
export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.name,
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: site.colors.paper,
    theme_color: site.colors.accent,
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
