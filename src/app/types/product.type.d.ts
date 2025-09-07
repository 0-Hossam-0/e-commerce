export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  stock: number;
  rate: number;
  categories: string[];
  images: string[];
  comments: { userId: string; comment: string; rating: number }[];
  slug: string;
  tempImages?: File[];
}
