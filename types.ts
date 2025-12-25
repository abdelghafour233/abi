
export interface Post {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  category: string;
  date: string;
  image: string;
  published: boolean;
}

export interface AdSenseConfig {
  clientId: string;
  autoAdsEnabled: boolean;
  sidebarAdSlot: string;
  contentAdSlot: string;
}

export type Category = 'تقنية' | 'صحة' | 'نمط حياة' | 'أعمال' | 'علوم';
