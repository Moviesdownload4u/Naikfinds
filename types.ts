export interface Product {
  id: string;
  title: string;
  image: string;
  badge?: 'Amazon' | 'Official Website' | 'Black Friday';
  link: string;
}

export interface SocialLink {
  icon: React.ReactNode;
  url: string;
  label: string;
}
