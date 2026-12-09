export type Service = {
  _id: string;
  serviceName: string;
  category: string;
  description?: string;
  price: number;
  location: string;
  images: string[];
  vendor?: { name: string; businessName?: string };
};
