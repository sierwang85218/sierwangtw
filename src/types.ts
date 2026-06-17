export interface Product {
  id: string;
  name: string;
  nameEn: string;
  category: "stationery" | "wearable" | "living" | "art" | "accessory";
  price: number;
  imageUrl: string;
  description: string;
  descriptionEn: string;
  concept: string;
  conceptEn: string;
  features: string[];
  featuresEn: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  titleEn: string;
  category: "cis" | "poster" | "mockup" | "graphic";
  imageUrl: string;
  description: string;
  descriptionEn: string;
  details: string[];
  specs: {
    dimensions?: string;
    typography?: string;
    medium?: string;
    year: string;
  };
}

export interface MascotInfo {
  name: string;
  nameEn: string;
  role: string;
  roleEn: string;
  description: string;
  descriptionEn: string;
  concept: string;
  conceptEn: string;
  imageUrl: string;
  personality: { label: string; score: number }[];
  specs: { label: string; value: string; labelEn: string; valueEn: string }[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}
