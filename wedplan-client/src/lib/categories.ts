import {
  Landmark,
  Camera,
  Flower2,
  UtensilsCrossed,
  Brush,
  Shirt,
  type LucideIcon,
} from "lucide-react";

export type Category = {
  value: string; // ডাটাবেসে যা সেভ হবে
  title: string;
  description: string;
  image: string;
  icon: LucideIcon;
};

export const categories: Category[] = [
  {
    value: "Wedding Venues",
    title: "Wedding Venues",
    description: "Beautiful places for your big day",
    image: "/images/venues.jpg",
    icon: Landmark,
  },
  {
    value: "Photography & Videography",
    title: "Photography & Videography",
    description: "Capture every precious moment",
    image: "/images/photography.jpg",
    icon: Camera,
  },
  {
    value: "Decoration & Florist",
    title: "Decoration & Florist",
    description: "Stunning decor and fresh flowers",
    image: "/images/decoration.jpg",
    icon: Flower2,
  },
  {
    value: "Catering Services",
    title: "Catering Services",
    description: "Delicious menus for your guests",
    image: "/images/catering.jpg",
    icon: UtensilsCrossed,
  },
  {
    value: "Makeup & Styling",
    title: "Makeup & Styling",
    description: "Look your best on your special day",
    image: "/images/makeup.jpg",
    icon: Brush,
  },
  {
    value: "Wedding Fashion",
    title: "Wedding Fashion",
    description: "Bridal, groom & family outfits",
    image: "/images/fashion.jpg",
    icon: Shirt,
  },
];
