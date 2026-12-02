import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Jai Dhingra — Digital Product Developer",
    short_name: "Jai Dhingra",
    description:
      "Websites, custom software, web applications and AI-powered products built by Jai Dhingra.",
    start_url: "/",
    display: "standalone",
    background_color: "#F3EFE7",
    theme_color: "#F3EFE7",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml"
      }
    ]
  };
}
