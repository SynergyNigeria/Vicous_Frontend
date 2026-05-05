export interface APICategory {
  id: number;
  name: string;
  slug: string;
  image_url: string | null;
}

export interface APIProduct {
  id: number;
  name: string;
  slug: string;
  category: APICategory | null;
  price: string;
  description: string;
  image_url: string | null;
  badge: string;
  is_featured: boolean;
  created_at: string;
}
