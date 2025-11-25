// Updated Hostel Ranges: KP 1-26, QC 1-15
export const HOSTEL_BLOCKS = [
  ...Array.from({ length: 26 }, (_, i) => `KP-${i + 1}`),
  ...Array.from({ length: 15 }, (_, i) => `QC-${i + 1}`)
];

export const NITEBITE_TAGS = ["Chips/Snacks", "Drinks", "Maggi/Noodles", "Chocolates", "Essentials"];
export const DAY_CATEGORIES = ["Books", "Electronics", "Clothing", "Misc"];

export const INITIAL_PRODUCTS = [];
export const INITIAL_CHEFS = []; // Cleared test profile