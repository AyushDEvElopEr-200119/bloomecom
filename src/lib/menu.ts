// Mega-menu structure: nav label -> sub-tabs -> link columns + two feature cards.
export type MenuTab = { name: string; cols: [string, string[]][]; cards: [string, string][] };

const collection: [string, string[]] = ["Shop By Collection", ["Everyday Living", "Festive", "Wedding", "Summer", "Winter", "Indigo", "Gifting"]];
const craft: [string, string[]] = ["Shop By Craft", ["Hand Block Print", "Ajrakh", "Chikankari", "Hand Woven", "Dabu", "Maheshwari", "Ikat", "Bagru", "Bagh", "Kalamkari"]];

export const megaMenu: Record<string, { shopAll: string; tabs: MenuTab[] }> = {
  Women: {
    shopAll: "Shop All Womenswear",
    tabs: [
      { name: "New In", cols: [["Shop By Product", ["Shop All Women's New In", "Kurtas & Kurtis", "Kurta Sets", "Saris & Blouses", "Dupattas", "Tops, Shirts, Tunics", "Dresses & Co-ord Sets", "Bottomwear", "Jewellery", "Accessories"]], collection, craft], cards: [["Indian Wear", "w-new1"], ["Western Wear", "w-new2"]] },
      { name: "Indian Wear", cols: [["Shop By Product", ["Shop All Women's Indian Wear", "Best Seller", "Kurtas & Kurtis", "Kurta Sets", "Saris & Blouses", "Dupattas"]], collection, craft], cards: [["Wedding", "w-ind1"], ["Everyday", "w-ind2"]] },
      { name: "Western Wear", cols: [["Shop By Product", ["Shop All Women's Western Wear", "Best Seller", "Tops, Shirts & Tunics", "Dresses, Kaftans & Jumpsuits", "Co-ord Sets", "Jackets & Shrugs"]], collection, craft], cards: [["Party Edit", "w-wes1"], ["Workwear", "w-wes2"]] },
      { name: "Bottomwear", cols: [["Shop By Product", ["Shop All Bottomwear", "Pants", "Palazzos", "Churidars", "Skirts"]], collection, craft], cards: [["Relaxed Fits", "w-bot1"], ["Ethnic Bottoms", "w-bot2"]] },
      { name: "Jewellery", cols: [["Shop By Product", ["Shop All Women's Jewellery", "Best Seller", "Earrings", "Necklace", "Bangles & Bracelets", "Rings", "Anklets & Toe Rings", "Accessories", "Rakhis", "Sets"]], ["Shop By Collection", ["Gifting", "Wedding", "Festive", "Everyday Living"]]], cards: [["Silver Jewellery", "w-jew1"], ["Fashion Jewellery", "w-jew2"]] },
      { name: "Accessories", cols: [["Shop By Product", ["Bags", "Footwear", "Stoles & Scarves", "Masks"]], collection], cards: [["Bags", "w-acc1"], ["Footwear", "w-acc2"]] },
      { name: "Sale", cols: [["Shop By Product", ["Kurtas", "Saris", "Dresses", "Dupattas"]]], cards: [["Up to 50% Off", "w-sale1"], ["Last Few Left", "w-sale2"]] },
    ],
  },
  Men: {
    shopAll: "Shop All Menswear",
    tabs: [
      { name: "New In", cols: [["Shop By Product", ["Shop All Men's New In", "Kurtas", "Nehru Jackets & Jackets", "Ethnic Bottomwear", "Kurta Sets", "Shirts & T-shirts", "Western Bottomwear", "Accessories"]], ["Shop By Material", ["Cotton", "Silk", "Viscose", "Wool", "Leather"]], collection], cards: [["Indian Wear", "m-new1"], ["Western Wear", "m-new2"]] },
      { name: "Indian Wear", cols: [["Shop By Product", ["Shop All Men's Indian Wear", "Kurtas", "Kurta Sets", "Nehru Jackets", "Ethnic Bottomwear"]], collection, craft], cards: [["Festive", "m-ind1"], ["Everyday", "m-ind2"]] },
      { name: "Western Wear", cols: [["Shop By Product", ["Shop All Men's Western Wear", "Best Seller", "Shirts", "T-Shirts", "Pants & Shorts", "Blazers & Jackets", "Sweaters"]], collection, craft], cards: [["Party Edit", "m-wes1"], ["Workwear", "m-wes2"]] },
      { name: "Accessories", cols: [["Shop By Product", ["Footwear", "Bags", "Stoles", "Belts"]]], cards: [["Footwear", "m-acc1"], ["Bags", "m-acc2"]] },
      { name: "Sale", cols: [["Shop By Product", ["Kurtas", "Shirts", "Jackets"]]], cards: [["Up to 50% Off", "m-sale1"], ["Last Few Left", "m-sale2"]] },
    ],
  },
  Kids: { shopAll: "Shop All Kidswear", tabs: [
    { name: "Girls", cols: [["Shop By Product", ["Kurta Sets", "Dresses", "Lehengas", "Tops", "Bottoms"]], collection], cards: [["Festive", "k-g1"], ["Everyday", "k-g2"]] },
    { name: "Boys", cols: [["Shop By Product", ["Kurta Sets", "Shirts", "Pyjamas", "Jackets"]], collection], cards: [["Festive", "k-b1"], ["Everyday", "k-b2"]] },
  ] },
  Home: { shopAll: "Shop All Home", tabs: [
    { name: "Home Linen", cols: [["Shop By Product", ["Bed Linen", "Cushions", "Curtains", "Table Linen", "Bath Linen"]], craft], cards: [["Bed Linen", "h-1"], ["Cushions", "h-2"]] },
    { name: "Décor", cols: [["Shop By Product", ["Lighting", "Wall Décor", "Rugs & Dhurries", "Tableware", "Kitchenware"]]], cards: [["Lighting", "h-3"], ["Tableware", "h-4"]] },
  ] },
  Furniture: { shopAll: "Shop All Furniture", tabs: [
    { name: "Living", cols: [["Shop By Product", ["Sofas", "Chairs", "Side Tables", "Coffee Tables", "Storage"]]], cards: [["Living Room", "f-1"], ["Bedroom", "f-2"]] },
  ] },
  Food: { shopAll: "Shop All Food", tabs: [
    { name: "Organic Food", cols: [["Shop By Product", ["Tea & Coffee", "Spices", "Oils & Ghee", "Grains & Flours", "Snacks", "Honey & Preserves"]]], cards: [["Tea Time", "fd-1"], ["Pantry", "fd-2"]] },
  ] },
  Gifting: { shopAll: "Shop All Gifts", tabs: [
    { name: "Gifts", cols: [["Shop By Occasion", ["Festive", "Wedding", "Corporate", "Birthday"]], ["Shop By Price", ["Under ₹1,000", "₹1,000 – ₹3,000", "Above ₹3,000"]]], cards: [["Hampers", "g-1"], ["Gift Cards", "g-2"]] },
  ] },
};
