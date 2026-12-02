export const siteConfig = {
  name: "Jai Dhingra",
  title: "Jai Dhingra — Digital Product Developer & Technology Partner",
  description:
    "Jai Dhingra is a developer and technology partner building websites, custom software, web applications and AI-powered products. Based in Jaipur, working with businesses anywhere.",
  shortDescription:
    "Websites, custom software and AI-powered products — built properly, from first idea to launch and beyond.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaidhingra.netlify.app").replace(/\/$/, ""),
  email: "jaidhingra402@gmail.com",
  phone: "+91 82792 17748",
  phoneHref: "tel:+918279217748",
  whatsapp: "https://wa.me/918279217748?text=Hi%20Jai%2C%20I%27d%20like%20to%20discuss%20a%20project.",
  linkedin: "https://www.linkedin.com/in/jaidhingra",
  github: "https://github.com/jaidh01",
  location: "Jaipur, India",
  locationLine: "Based in Jaipur. Working with teams anywhere.",
  availability: "Open to selected project conversations."
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" }
] as const;

export const socialLinks = [
  { href: siteConfig.linkedin, label: "LinkedIn" },
  { href: siteConfig.github, label: "GitHub" },
  { href: siteConfig.email ? `mailto:${siteConfig.email}` : "/contact", label: "Email" }
] as const;

export function absoluteUrl(path = "/") {
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}
