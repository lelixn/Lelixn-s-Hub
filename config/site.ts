export interface SiteConfig {
  name: string;
  title: string;
  description: string;
  url: string;
  author: string;
  navLinks: { name: string; href: string }[];
}

export const SITE_CONFIG: SiteConfig = {
  name: "Lelin Panda",
  title: "Lelin Panda | Full Stack Engineer & System Builder",
  description: "Portfolio of Lelin Panda, a software engineer crafting high-performance web applications, modern developer tools, and scalable backend systems.",
  url: "https://lelinpanda.dev",
  author: "Lelin Panda",
  navLinks: [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Projects", href: "/projects" },
    { name: "Experience", href: "/experience" },
    { name: "Blog", href: "/blog" },
    { name: "Connect", href: "/connect" },
  ],
};
