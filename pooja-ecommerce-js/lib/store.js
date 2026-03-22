'use client';

import { createContext, useContext, useReducer } from 'react';

export const products = [
  {
    id: 1,
    name: 'Premium Brass Diya Set',
    category: 'Diyas & Lamps',
    price: 899,
    originalPrice: 1299,
    description: 'Handcrafted pure brass diya set with intricate engravings. Perfect for daily puja and festive occasions.',
    image: 'https://images.unsplash.com/photo-1605021640285-ad4e79e9bbf1?w=500&q=80',
    badge: 'Best Seller',
    rating: 4.8,
    reviews: 324,
    inStock: true,
    features: ['Pure Brass', 'Set of 5', 'Handcrafted', 'Festive Gift'],
  },
  {
    id: 2,
    name: 'Sandalwood Agarbatti Box',
    category: 'Incense & Agarbatti',
    price: 349,
    originalPrice: 499,
    description: 'Premium sandalwood incense sticks with long-lasting fragrance. Made with natural ingredients.',
    image: 'https://images.unsplash.com/photo-1591994843349-f415893b3a6b?w=500&q=80',
    badge: 'New',
    rating: 4.6,
    reviews: 187,
    inStock: true,
    features: ['Natural Ingredients', '100 Sticks', '2hr Burn Time', 'Eco-friendly'],
  },
  {
    id: 3,
    name: 'Silver-Plated Puja Thali',
    category: 'Puja Thali Sets',
    price: 1599,
    originalPrice: 2199,
    description: 'Elegantly crafted silver-plated thali set complete with all puja essentials.',
    image: 'https://images.unsplash.com/photo-1612528443702-f6741f70a049?w=500&q=80',
    badge: 'Premium',
    rating: 4.9,
    reviews: 512,
    inStock: true,
    features: ['Silver Plated', '7-piece Set', 'Gift Boxed', 'Tarnish Resistant'],
  },
  {
    id: 4,
    name: 'Rose & Jasmine Dhoop Cones',
    category: 'Incense & Agarbatti',
    price: 249,
    description: 'Aromatic dhoop cones blending rose and jasmine for a divine atmosphere.',
    image: 'https://images.unsplash.com/photo-1574484284002-952d92456975?w=500&q=80',
    rating: 4.5,
    reviews: 98,
    inStock: true,
    features: ['Natural Flowers', '50 Cones', 'Long Lasting', 'Smokeless'],
  },
  {
    id: 5,
    name: 'Marble Ganesh Murti',
    category: 'Idols & Murtis',
    price: 3499,
    originalPrice: 4500,
    description: 'Hand-carved white marble Ganesh idol with gold detailing. Auspicious for home & office.',
    image: 'https://images.unsplash.com/photo-1598971457999-ca4ef48a9a71?w=500&q=80',
    badge: 'Exclusive',
    rating: 5.0,
    reviews: 63,
    inStock: true,
    features: ['Pure Marble', 'Hand Carved', 'Gold Details', '12 inch'],
  },
  {
    id: 6,
    name: 'Camphor Tablets Pack',
    category: 'Camphor & Dhoop',
    price: 199,
    description: 'Pure camphor tablets for aarti and air purification. Smokeless formula.',
    image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&q=80',
    rating: 4.7,
    reviews: 445,
    inStock: true,
    features: ['100% Pure', '50 Tablets', 'Smokeless', 'Air Purifying'],
  },
  {
    id: 7,
    name: 'Copper Kalash Set',
    category: 'Puja Accessories',
    price: 799,
    originalPrice: 999,
    description: 'Pure copper kalash with lid and coconut base. Essential for all religious ceremonies.',
    image: 'https://images.unsplash.com/photo-1540932239986-30128078f3c5?w=500&q=80',
    rating: 4.6,
    reviews: 231,
    inStock: true,
    features: ['Pure Copper', 'With Lid', 'Anti-Bacterial', 'Ceremonial Grade'],
  },
  {
    id: 8,
    name: 'Festive Puja Kit',
    category: 'Gift Sets',
    price: 2499,
    originalPrice: 3299,
    description: 'Complete puja kit with 25+ items. Perfect Diwali & wedding gift set.',
    image: 'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=500&q=80',
    badge: 'Gift Set',
    rating: 4.8,
    reviews: 178,
    inStock: true,
    features: ['25+ Items', 'Gift Wrapped', 'All Occasions', 'Premium Quality'],
  },
];

export const categories = [
  'All',
  'Diyas & Lamps',
  'Incense & Agarbatti',
  'Puja Thali Sets',
  'Idols & Murtis',
  'Camphor & Dhoop',
  'Puja Accessories',
  'Gift Sets',
];

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.items.find((i) => i.id === action.product.id);
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.id === action.product.id ? { ...i, quantity: i.quantity + 1 } : i
          ),
        };
      }
      return { items: [...state.items, { ...action.product, quantity: 1 }] };
    }
    case 'REMOVE_ITEM':
      return { items: state.items.filter((i) => i.id !== action.id) };
    case 'UPDATE_QTY':
      if (action.quantity <= 0) {
        return { items: state.items.filter((i) => i.id !== action.id) };
      }
      return {
        items: state.items.map((i) =>
          i.id === action.id ? { ...i, quantity: action.quantity } : i
        ),
      };
    case 'CLEAR_CART':
      return { items: [] };
    default:
      return state;
  }
}

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });
  const totalItems = state.items.reduce((s, i) => s + i.quantity, 0);
  const totalPrice = state.items.reduce((s, i) => s + i.price * i.quantity, 0);

  return (
    <CartContext.Provider value={{ state, dispatch, totalItems, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
