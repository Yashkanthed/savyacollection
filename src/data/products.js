/* ============================================
   products.js — All product data for Savya Collection
   In a real app this would come from an API / database
   ============================================ */

const PRODUCTS = [
  // ── BOYS ──────────────────────────────────
  { id: 1, name: 'Dino Print Romper', gender: 'boy', ageGroup: '0-2Y', cat: 'Rompers', price: 499, oldPrice: 699, sizes: ['0-3M', '3-6M', '6-12M', '1Y', '2Y'], emoji: '🦕', badge: 'sale', popular: 96, isNew: false },
  { id: 2, name: 'Superhero T-Shirt + Shorts Set', gender: 'boy', ageGroup: '3-5Y', cat: 'Sets', price: 649, oldPrice: null, sizes: ['3Y', '4Y', '5Y'], emoji: '🦸', badge: 'new', popular: 92, isNew: true },
  { id: 3, name: 'Denim Jeans', gender: 'boy', ageGroup: '3-5Y', cat: 'Dungarees', price: 799, oldPrice: 999, sizes: ['3Y', '4Y', '5Y'], emoji: '👖', badge: 'sale', popular: 88, isNew: false },
  { id: 4, name: 'Space Explorer Pyjama Set', gender: 'boy', ageGroup: '6-8Y', cat: 'Sleepwear', price: 549, oldPrice: null, sizes: ['6Y', '7Y', '8Y'], emoji: '🚀', badge: 'new', popular: 84, isNew: true },
  { id: 5, name: 'Striped Cotton Shirt', gender: 'boy', ageGroup: '6-8Y', cat: 'Tops', price: 399, oldPrice: 499, sizes: ['6Y', '7Y', '8Y'], emoji: '👔', badge: 'sale', popular: 79, isNew: false },
  { id: 6, name: 'Cargo Jogger Pants', gender: 'boy', ageGroup: '9-10Y', cat: 'Bottoms', price: 599, oldPrice: null, sizes: ['9Y', '10Y'], emoji: '🩳', badge: null, popular: 81, isNew: false },
  { id: 7, name: 'Dino Knit Sweater', gender: 'boy', ageGroup: '0-2Y', cat: 'Winterwear', price: 749, oldPrice: 899, sizes: ['0-3M', '3-6M', '6-12M', '1Y', '2Y'], emoji: '🧶', badge: 'sale', popular: 90, isNew: false },
  { id: 8, name: 'Party Blazer Set', gender: 'boy', ageGroup: '9-10Y', cat: 'Partywear', price: 1199, oldPrice: null, sizes: ['9Y', '10Y'], emoji: '🎩', badge: 'new', popular: 87, isNew: true },

  // ── GIRLS ─────────────────────────────────
  { id: 9, name: 'Floral Frock Dress', gender: 'girl', ageGroup: '0-2Y', cat: 'Frocks', price: 599, oldPrice: 799, sizes: ['0-3M', '3-6M', '6-12M', '1Y', '2Y'], emoji: '🌸', badge: 'sale', popular: 97, isNew: false },
  { id: 10, name: 'Unicorn Tutu Dress', gender: 'girl', ageGroup: '3-5Y', cat: 'Dresses', price: 799, oldPrice: null, sizes: ['3Y', '4Y', '5Y'], emoji: '🦄', badge: 'new', popular: 95, isNew: true },
  { id: 11, name: 'Rainbow Legging Set', gender: 'girl', ageGroup: '3-5Y', cat: 'Sets', price: 449, oldPrice: 599, sizes: ['3Y', '4Y', '5Y'], emoji: '🌈', badge: 'sale', popular: 89, isNew: false },
  { id: 12, name: 'Princess Party Gown', gender: 'girl', ageGroup: '6-8Y', cat: 'Partywear', price: 1299, oldPrice: null, sizes: ['6Y', '7Y', '8Y'], emoji: '👑', badge: 'new', popular: 93, isNew: true },
  { id: 13, name: 'Butterfly Embroidery Top', gender: 'girl', ageGroup: '6-8Y', cat: 'Tops', price: 349, oldPrice: 499, sizes: ['6Y', '7Y', '8Y'], emoji: '🦋', badge: 'sale', popular: 82, isNew: false },
  { id: 14, name: 'Floral Co-ord Set', gender: 'girl', ageGroup: '9-10Y', cat: 'Sets', price: 699, oldPrice: null, sizes: ['9Y', '10Y'], emoji: '🌺', badge: null, popular: 86, isNew: false },
  { id: 15, name: 'Smocked Baby Dress', gender: 'girl', ageGroup: '0-2Y', cat: 'Frocks', price: 549, oldPrice: 699, sizes: ['0-3M', '3-6M', '6-12M', '1Y', '2Y'], emoji: '🎀', badge: 'sale', popular: 91, isNew: false },
  { id: 16, name: 'Denim Skirt + Top Set', gender: 'girl', ageGroup: '9-10Y', cat: 'Sets', price: 849, oldPrice: null, sizes: ['9Y', '10Y'], emoji: '👗', badge: 'new', popular: 88, isNew: true },
];

export const AGE_GROUPS = ['0-2Y', '3-5Y', '6-8Y', '9-10Y'];
export const CATEGORIES = ['Rompers', 'Sets', 'Dungarees', 'Frocks', 'Dresses', 'Tops', 'Bottoms', 'Sleepwear', 'Winterwear', 'Partywear'];
export const STYLE_TAGS = ['Casual', 'Festive', 'School', 'Sleepwear', 'Party', 'Outdoor'];

export default PRODUCTS;
