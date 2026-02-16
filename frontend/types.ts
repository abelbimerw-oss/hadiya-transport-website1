
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'staff';
}

export interface NewsItem {
  id: string;
  title_en: string;
  title_am: string;
  content_en: string;
  content_am: string;
  author: string;
  date: string;
  imageUrl?: string;
  isFeatured?: boolean;
}

export interface ServiceItem {
  id: string;
  name_en: string;
  name_am: string;
  description_en: string;
  description_am: string;
  icon: string;
  isFeatured?: boolean;
}

export interface Announcement {
  id: string;
  title_en: string;
  title_am: string;
  message_en: string;
  message_am: string;
  priority: 'low' | 'medium' | 'high';
  createdAt: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
}

export interface HomeSettings {
  heroTitle_en: string;
  heroTitle_am: string;
  heroSubtitle_en: string;
  heroSubtitle_am: string;
  heroImageUrl: string;
}
