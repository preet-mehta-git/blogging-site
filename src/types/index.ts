export interface BlogPost {
  id: string;
  title: string;
  content: string;
  imageSrc: string;
  imageAlt: string;
}

export interface Comment {
  text: string;
  date: string;
  user: string;
}

export interface SidebarLink {
  label: string;
  href: string;
}

export interface SidebarSection {
  title: string;
  links: SidebarLink[];
}

export interface LegalSection {
  title: string;
  content?: string;
  items?: string[];
}
