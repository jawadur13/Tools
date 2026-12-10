import { ogImage, ogSize } from "@/lib/og";
import { site } from "@/lib/site";
import { tools } from "@/tools/registry";

// Required by `output: "export"`: rendered once, at build time. The file has
// no extension, so public/_headers gives it its image/png type.
export const dynamic = "force-static";

export const alt = `${site.name} — ${site.tagline}`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({
    eyebrow: `${tools.length} free tools`,
    title: site.tagline,
    subtitle: "Compress images, merge PDFs, make QR codes and more — free, fast and private.",
  });
}
