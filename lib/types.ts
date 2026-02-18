export interface NavItem {
  label: string;
  href: string;
}

export interface SolutionItem {
  name: string;
  heading: string;
  description: string;
  details: string;
  align: "left" | "right";
}

export interface ScienceItem {
  title: string;
  description: string;
  gradientClass: string;
}

export interface NewsItem {
  title: string;
  date: string;
  description: string;
  featured?: boolean;
}

export interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}
