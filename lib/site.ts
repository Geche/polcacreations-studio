export type NavLink = { label: string; href: string };
export type SocialLink = { label: string; href: string };

export const site = {
  name: "Polca Creations Studio",
  owner: "Lawrence Chege",
  email: "hello@polcacreations.com",
  description:
    "Senior UX designer at Equity Bank Kenya. Solo studio for fintech and product work across East Africa.",
  nav: [
    { label: "Home", href: "/" },
    { label: "Work", href: "/work" },
    { label: "Writing", href: "/writing" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavLink[],
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "Instagram", href: "https://www.instagram.com/" },
  ] satisfies SocialLink[],
} as const;
