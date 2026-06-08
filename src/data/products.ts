export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  category: string;
  subcategory: string;
  images: string[];
  colors: string[];
  sizes: string[];
  rating: number;
  reviewCount: number;
  description: string;
  material: string;
  fit: string;
  isNew?: boolean;
  isBestSeller?: boolean;
  isFeatured?: boolean;
  tags: string[];
  inStock: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
  count: number;
  description: string;
}

export const categories: Category[] = [
  {
    id: 'shirts',
    name: 'Shirts',
    slug: 'shirts',
    image: 'https://images.pexels.com/photos/297933/pexels-photo-297933.jpeg',
    count: 48,
    description: 'Premium dress & casual shirts',
  },
  {
    id: 'tshirts',
    name: 'T-Shirts',
    slug: 'tshirts',
    image: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg',
    count: 62,
    description: 'Luxury cotton essentials',
  },
  {
    id: 'jeans',
    name: 'Jeans',
    slug: 'jeans',
    image: 'https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg',
    count: 35,
    description: 'Premium denim collection',
  },
  {
    id: 'hoodies',
    name: 'Hoodies',
    slug: 'hoodies',
    image: 'https://images.pexels.com/photos/5591581/pexels-photo-5591581.jpeg',
    count: 29,
    description: 'Luxury loungewear & streetwear',
  },
  {
    id: 'formal',
    name: 'Formal Wear',
    slug: 'formal',
    image: 'https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg',
    count: 41,
    description: 'Bespoke suits & blazers',
  },
  {
    id: 'casual',
    name: 'Casual Wear',
    slug: 'casual',
    image: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg',
    count: 55,
    description: 'Refined everyday essentials',
  },
  {
    id: 'accessories',
    name: 'Accessories',
    slug: 'accessories',
    image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg',
    count: 33,
    description: 'Watches, belts, ties & more',
  },
  {
    id: 'jackets',
    name: 'Jackets',
    slug: 'jackets',
    image: 'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg',
    count: 27,
    description: 'Premium outerwear collection',
  },
];

export const products: Product[] = [
  {
    id: '1',
    name: 'Onyx Slim-Fit Dress Shirt',
    brand: 'MAISON NOIR',
    price: 189,
    originalPrice: 280,
    category: 'shirts',
    subcategory: 'dress-shirts',
    images: [
      'https://images.pexels.com/photos/297933/pexels-photo-297933.jpeg',
      'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg',
      'https://images.pexels.com/photos/842811/pexels-photo-842811.jpeg',
    ],
    colors: ['#1a1a1a', '#ffffff', '#2c3e50'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    rating: 4.9,
    reviewCount: 247,
    description: 'Crafted from 100% Egyptian cotton, this slim-fit dress shirt embodies understated luxury. The refined weave creates a smooth, lustrous finish that elevates any formal ensemble.',
    material: '100% Egyptian Cotton',
    fit: 'Slim Fit',
    isNew: true,
    isFeatured: true,
    tags: ['formal', 'dress-shirt', 'premium'],
    inStock: true,
  },
  {
    id: '2',
    name: 'Velour Heritage Blazer',
    brand: 'MAISON NOIR',
    price: 545,
    originalPrice: 720,
    category: 'formal',
    subcategory: 'blazers',
    images: [
      'https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg',
      'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg',
      'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg',
    ],
    colors: ['#1a1a1a', '#34495e', '#2c2c2c'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    rating: 4.8,
    reviewCount: 189,
    description: 'A masterpiece of Italian tailoring. The Heritage Blazer features hand-stitched lapels and a structured silhouette that commands presence in any room.',
    material: 'Italian Wool-Cashmere Blend',
    fit: 'Regular Fit',
    isBestSeller: true,
    isFeatured: true,
    tags: ['formal', 'blazer', 'italian'],
    inStock: true,
  },
  {
    id: '3',
    name: 'Noir Essential T-Shirt',
    brand: 'MAISON NOIR',
    price: 95,
    category: 'tshirts',
    subcategory: 'essentials',
    images: [
      'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg',
      'https://images.pexels.com/photos/991509/pexels-photo-991509.jpeg',
      'https://images.pexels.com/photos/1021693/pexels-photo-1021693.jpeg',
    ],
    colors: ['#1a1a1a', '#ffffff', '#808080', '#c0a080'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    rating: 4.7,
    reviewCount: 412,
    description: 'The ultimate luxury essential. Crafted from Supima cotton with a precise 180gsm weight, this T-shirt offers unparalleled comfort and a premium drape.',
    material: '100% Supima Cotton',
    fit: 'Relaxed Fit',
    isNew: true,
    isBestSeller: true,
    tags: ['casual', 'essential', 'cotton'],
    inStock: true,
  },
  {
    id: '4',
    name: 'Sartorial Wool Trousers',
    brand: 'MAISON NOIR',
    price: 320,
    originalPrice: 450,
    category: 'formal',
    subcategory: 'trousers',
    images: [
      'https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg',
      'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg',
      'https://images.pexels.com/photos/1192609/pexels-photo-1192609.jpeg',
    ],
    colors: ['#1a1a1a', '#2c3e50', '#4a4a4a'],
    sizes: ['28', '30', '32', '34', '36', '38'],
    rating: 4.6,
    reviewCount: 156,
    description: 'Italian merino wool trousers with a clean, modern silhouette. Featuring a mid-rise fit and side pockets, designed for the discerning modern gentleman.',
    material: 'Pure Italian Merino Wool',
    fit: 'Tailored Fit',
    isFeatured: true,
    tags: ['formal', 'trousers', 'wool'],
    inStock: true,
  },
  {
    id: '5',
    name: 'Obsidian Slim Denim',
    brand: 'MAISON NOIR',
    price: 215,
    category: 'jeans',
    subcategory: 'slim-fit',
    images: [
      'https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg',
      'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg',
      'https://images.pexels.com/photos/1192609/pexels-photo-1192609.jpeg',
    ],
    colors: ['#1a1a1a', '#2d3748', '#4a5568'],
    sizes: ['28', '30', '32', '34', '36'],
    rating: 4.8,
    reviewCount: 298,
    description: 'Premium Japanese selvedge denim in a modern slim cut. Woven on vintage shuttle looms for exceptional depth of color and character that develops beautifully over time.',
    material: 'Japanese Selvedge Denim',
    fit: 'Slim Fit',
    isNew: true,
    isBestSeller: true,
    tags: ['casual', 'denim', 'japanese'],
    inStock: true,
  },
  {
    id: '6',
    name: 'Cashmere Blend Hoodie',
    brand: 'MAISON NOIR',
    price: 380,
    originalPrice: 520,
    category: 'hoodies',
    subcategory: 'premium',
    images: [
      'https://images.pexels.com/photos/5591581/pexels-photo-5591581.jpeg',
      'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg',
      'https://images.pexels.com/photos/842811/pexels-photo-842811.jpeg',
    ],
    colors: ['#1a1a1a', '#808080', '#c8c8c8', '#c0a080'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    rating: 4.9,
    reviewCount: 203,
    description: 'Unparalleled comfort meets effortless luxury. This cashmere-cotton blend hoodie features a relaxed silhouette with refined details including ribbed cuffs and a kangaroo pocket.',
    material: '70% Cashmere, 30% Cotton',
    fit: 'Relaxed Fit',
    isFeatured: true,
    tags: ['casual', 'cashmere', 'luxury'],
    inStock: true,
  },
  {
    id: '7',
    name: 'Midnight Oxford Shirt',
    brand: 'MAISON NOIR',
    price: 165,
    category: 'shirts',
    subcategory: 'oxford',
    images: [
      'https://images.pexels.com/photos/842811/pexels-photo-842811.jpeg',
      'https://images.pexels.com/photos/297933/pexels-photo-297933.jpeg',
      'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg',
    ],
    colors: ['#1a1a1a', '#ffffff', '#c0c0c0', '#87ceeb'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    rating: 4.7,
    reviewCount: 178,
    description: 'Classic Oxford craftsmanship reimagined for the modern era. The Midnight Oxford features a two-ply construction for exceptional durability and a refined appearance.',
    material: '100% Oxford Cotton',
    fit: 'Regular Fit',
    isNew: false,
    isBestSeller: true,
    tags: ['casual', 'oxford', 'versatile'],
    inStock: true,
  },
  {
    id: '8',
    name: 'Leather Bifold Wallet',
    brand: 'MAISON NOIR',
    price: 195,
    originalPrice: 260,
    category: 'accessories',
    subcategory: 'wallets',
    images: [
      'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg',
      'https://images.pexels.com/photos/842811/pexels-photo-842811.jpeg',
    ],
    colors: ['#1a1a1a', '#8B4513', '#2c2c2c'],
    sizes: ['One Size'],
    rating: 4.8,
    reviewCount: 341,
    description: 'Handcrafted from full-grain Italian leather, this bifold wallet combines timeless design with modern functionality. Features 6 card slots and a full-length bill compartment.',
    material: 'Full-Grain Italian Leather',
    fit: 'One Size',
    isBestSeller: true,
    tags: ['accessories', 'leather', 'wallet'],
    inStock: true,
  },
  {
    id: '9',
    name: 'Merino Crew Neck Sweater',
    brand: 'MAISON NOIR',
    price: 285,
    category: 'casual',
    subcategory: 'knitwear',
    images: [
      'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg',
      'https://images.pexels.com/photos/5591581/pexels-photo-5591581.jpeg',
      'https://images.pexels.com/photos/842811/pexels-photo-842811.jpeg',
    ],
    colors: ['#1a1a1a', '#808080', '#8B4513', '#2c3e50'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    rating: 4.6,
    reviewCount: 224,
    description: 'A study in refined simplicity. This crew neck sweater is knit from extra-fine merino wool, delivering exceptional softness against the skin with a natural temperature-regulating quality.',
    material: 'Extra-Fine Merino Wool',
    fit: 'Regular Fit',
    isNew: true,
    tags: ['casual', 'knitwear', 'merino'],
    inStock: true,
  },
  {
    id: '10',
    name: 'Leather Derby Shoes',
    brand: 'MAISON NOIR',
    price: 475,
    originalPrice: 620,
    category: 'accessories',
    subcategory: 'shoes',
    images: [
      'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg',
      'https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg',
    ],
    colors: ['#1a1a1a', '#8B4513'],
    sizes: ['40', '41', '42', '43', '44', '45'],
    rating: 4.9,
    reviewCount: 167,
    description: 'Goodyear-welted for exceptional durability, these Derby shoes are crafted from premium calf leather. The hand-burnished finish and leather sole elevate any formal or smart-casual ensemble.',
    material: 'Premium Calf Leather',
    fit: 'Standard Width',
    isFeatured: true,
    isBestSeller: true,
    tags: ['accessories', 'shoes', 'leather'],
    inStock: true,
  },
  {
    id: '11',
    name: 'Double-Breasted Overcoat',
    brand: 'MAISON NOIR',
    price: 895,
    originalPrice: 1200,
    category: 'jackets',
    subcategory: 'overcoats',
    images: [
      'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg',
      'https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg',
      'https://images.pexels.com/photos/842811/pexels-photo-842811.jpeg',
    ],
    colors: ['#1a1a1a', '#2c3e50', '#4a4a4a'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    rating: 4.9,
    reviewCount: 129,
    description: 'The pinnacle of outerwear craftsmanship. This double-breasted overcoat is constructed from a heavyweight Italian wool-cashmere blend with a full silk lining.',
    material: 'Italian Wool-Cashmere with Silk Lining',
    fit: 'Structured Fit',
    isNew: true,
    isFeatured: true,
    tags: ['outerwear', 'luxury', 'overcoat'],
    inStock: true,
  },
  {
    id: '12',
    name: 'Silk Pocket Square Set',
    brand: 'MAISON NOIR',
    price: 85,
    category: 'accessories',
    subcategory: 'pocket-squares',
    images: [
      'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg',
      'https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg',
    ],
    colors: ['#ffffff', '#1a1a1a', '#c0a080', '#8B0000'],
    sizes: ['One Size'],
    rating: 4.7,
    reviewCount: 198,
    description: 'A collection of four hand-rolled silk pocket squares, each featuring exclusive patterns designed in collaboration with Italian artisans. The perfect finishing touch for formal attire.',
    material: '100% Italian Silk',
    fit: 'One Size',
    isBestSeller: true,
    tags: ['accessories', 'silk', 'formal'],
    inStock: true,
  },
];

export const getProductById = (id: string): Product | undefined =>
  products.find((p) => p.id === id);

export const getProductsByCategory = (category: string): Product[] =>
  products.filter((p) => p.category === category);

export const getFeaturedProducts = (): Product[] =>
  products.filter((p) => p.isFeatured);

export const getNewArrivals = (): Product[] =>
  products.filter((p) => p.isNew);

export const getBestSellers = (): Product[] =>
  products.filter((p) => p.isBestSeller);

export const getRelatedProducts = (product: Product): Product[] =>
  products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 4);

export const searchProducts = (query: string): Product[] => {
  const q = query.toLowerCase();
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.tags.some((t) => t.includes(q))
  );
};
