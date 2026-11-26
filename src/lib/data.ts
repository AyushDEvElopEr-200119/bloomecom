// Placeholder images — replace with your own photography.
export const img = (seed: string, w = 800, h = 1000) =>
  `https://picsum.photos/seed/bloom-${seed}/${w}/${h}`;

// Placeholder stock videos (Pexels) — replace with your own brand films in /public/videos.
export const videos = {
  hero: "/videos/hero.mp4",
  film: "https://videos.pexels.com/video-files/3753700/3753700-hd_1920_1080_25fps.mp4",
};

export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

export const navLinks = [
  { label: "Women", href: "/collections/women" },
  { label: "Men", href: "/collections/men" },
  { label: "Kids", href: "/collections/kids" },
  { label: "Home", href: "/collections/home" },
  { label: "Furniture", href: "/collections/furniture" },
  { label: "Food", href: "/collections/food" },
  { label: "Gifting", href: "/collections/gifting" },
  { label: "Services", href: "/pages/customer-service" },
];

export const collections: Record<string, string> = {
  all: "All Products", women: "Women", men: "Men", kids: "Kids", home: "Home",
  furniture: "Furniture", food: "Food", gifting: "Gifting", sale: "Sale",
};

export const pillars = [
  { title: "Artisan-Made", text: "Handcrafted by skilled hands across India's craft clusters." },
  { title: "Natural Fibres", text: "Responsibly sourced — cotton, silk, linen and wool." },
  { title: "Sustainable Practices", text: "Low-impact dyes, slow production, less waste." },
  { title: "Giving Back", text: "Our community at the heart of everything we make." },
];

export const crafts = [
  { title: "Prints Pressed by Hand", cta: "Explore Block Print" },
  { title: "Fine Threads of Awadh", cta: "Explore Chikankari" },
  { title: "Stories Drawn in Ink", cta: "Explore Kalamkari" },
  { title: "Patterns Woven in Rhythm", cta: "Explore Ikat" },
  { title: "Earthy Shades of Indigo", cta: "Explore Indigo" },
  { title: "Knots of Colour", cta: "Explore Bandhani" },
];

export type Product = {
  id: number; name: string; cat: string; type: string; price: number; mrp?: number;
  seed: string; colors: string[]; sizes: string[]; badge?: "New" | "Bestseller";
};

const A = ["XS", "S", "M", "L", "XL", "XXL"];
const K = ["2-3Y", "3-4Y", "4-6Y", "6-8Y", "8-10Y", "10-12Y"];
const ONE = ["One Size"];

const base: Omit<Product, "id" | "seed">[] = [
  { name: "Black Cotton Bandhani Shirt", cat: "Bandhani", type: "men", price: 1780, mrp: 1899, colors: ["#1c1c1c", "#7a2632"], sizes: A, badge: "New" },
  { name: "Indigo Block Print Kurta", cat: "Block Print", type: "women", price: 2490, colors: ["#28407a", "#f4efe6"], sizes: A, badge: "Bestseller" },
  { name: "Rust Silk Chanderi Dupatta", cat: "Chanderi", type: "women", price: 1890, mrp: 2290, colors: ["#a4492a"], sizes: ONE },
  { name: "Ivory Chikankari Kurta", cat: "Chikankari", type: "women", price: 3290, colors: ["#f4efe6", "#e7c7c0"], sizes: A, badge: "New" },
  { name: "Olive Khadi Nehru Jacket", cat: "Khadi", type: "men", price: 3790, mrp: 4290, colors: ["#5a6136", "#1c1c1c"], sizes: A },
  { name: "Ajrakh Printed Cotton Stole", cat: "Ajrakh", type: "women", price: 1490, colors: ["#6b1f24"], sizes: ONE },
  { name: "Ikat Handwoven Saree", cat: "Ikat", type: "women", price: 5490, colors: ["#3c5b6f", "#8e3b46"], sizes: ONE, badge: "Bestseller" },
  { name: "White Cotton Pyjama", cat: "Cotton", type: "kids", price: 699, colors: ["#ffffff", "#e8dcc4", "#1c1c1c"], sizes: K, badge: "New" },
  { name: "Mustard Kids Kurta Set", cat: "Cotton", type: "kids", price: 1290, mrp: 1490, colors: ["#d6a23a"], sizes: K },
  { name: "Linen Rust Casual Shirt", cat: "Linen", type: "men", price: 2290, colors: ["#a4492a", "#3f5a3a"], sizes: A },
  { name: "Block Print Cushion Cover", cat: "Home Linen", type: "home", price: 690, colors: ["#28407a", "#a4492a"], sizes: ["16x16 in"] },
  { name: "Handwoven Cotton Bedcover", cat: "Bed Linen", type: "home", price: 3490, mrp: 3990, colors: ["#e8dcc4"], sizes: ["Double", "King"] },
  { name: "Sheesham Wood Side Table", cat: "Furniture", type: "furniture", price: 8990, colors: ["#7a5232"], sizes: ONE },
  { name: "Cane Lounge Chair", cat: "Furniture", type: "furniture", price: 14990, colors: ["#b38955"], sizes: ONE, badge: "New" },
  { name: "Organic Assam Tea 250g", cat: "Organic Food", type: "food", price: 345, colors: [], sizes: ONE },
  { name: "Cold-Pressed Mustard Oil 1L", cat: "Organic Food", type: "food", price: 399, colors: [], sizes: ONE, badge: "Bestseller" },
  { name: "Festive Gift Hamper", cat: "Gifting", type: "gifting", price: 2499, colors: [], sizes: ONE },
  { name: "Brass Diya Gift Set", cat: "Gifting", type: "gifting", price: 1199, mrp: 1399, colors: ["#c9a040"], sizes: ONE },
  { name: "Maroon Mul Kaftan Dress", cat: "Mul Cotton", type: "women", price: 2890, colors: ["#6b1f24", "#28407a"], sizes: A },
  { name: "Beige Cotton Straight Pant", cat: "Cotton", type: "men", price: 1590, colors: ["#d8c7a6", "#1c1c1c"], sizes: A },
];

export const products: Product[] = base.map((p, i) => ({ ...p, id: i + 1, seed: `p${i + 1}` }));

export const offers = [
  "Women · Kurtas starting ₹999", "Men · Shirts starting ₹1,299", "Home · Up to 40% off",
  "Kids · Festive sets ₹899", "Beauty · Buy 2 get 1", "Free shipping above ₹1,000",
];

export const contact = { phone: "1800-000-0000", email: "support@bloom.example", hours: "9.00am to 6.00pm, Monday to Saturday" };
