export interface Review {
  id: string;
  user: string;
  rating: number;
  comment: string;
  date: string;
  verified?: boolean;
}

export interface Product {
  id: number;
  title: string;
  brand: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  badge?: string;
  category: string;
  reviewsList?: Review[];
  description?: string;
  verified?: boolean;
}

const dummyReviews: Review[] = [
  { id: "1", user: "Sadia A.", rating: 5, comment: "Absolutely love this! authentic product.", date: "2 days ago", verified: true },
  { id: "2", user: "Nusrat J.", rating: 4, comment: "Great quality, but fast delivery expected.", date: "1 week ago", verified: true },
  { id: "3", user: "Farhana K.", rating: 5, comment: "Will order again. reliable shop.", date: "2 weeks ago", verified: true },
];

export const products: Product[] = [
  // MAKEUP
  {
    id: 101,
    title: "Saj Velvet Matte Lipstick - Shade 04",
    brand: "Saj Cosmetics",
    price: 450,
    originalPrice: 650,
    rating: 4.5,
    reviews: 120,
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=500&h=625&fit=crop",
    badge: "SALE",
    category: "makeup",
    description: "Experience the luxurious velvet matte finish with Saj Cosmetics. Long-lasting, hydrating, and highly pigmented lipstick for every occasion.",
    reviewsList: dummyReviews
  },
  {
    id: 102,
    title: "Saj Kohl Kajal",
    brand: "Saj Cosmetics",
    price: 250,
    originalPrice: 350,
    rating: 4.6,
    reviews: 200,
    image: "https://images.unsplash.com/photo-1631214500115-598fc2cb8d2d?w=500&h=625&fit=crop",
    badge: "B1G1",
    category: "makeup",
    description: "Intense black kohl kajal that stays all day. Smudge-proof and water-resistant formula suitable for sensitive eyes.",
    reviewsList: dummyReviews
  },
  { id: 103, title: "Liquid Foundation - Ivory", brand: "Maybelline", price: 850, originalPrice: 1050, rating: 4.4, reviews: 310, image: "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=500&h=625&fit=crop", category: "makeup", reviewsList: dummyReviews, description: "Full coverage liquid foundation that matches your skin tone perfectly for a natural finish." },
  { id: 104, title: "Volumizing Mascara", brand: "L'Oreal", price: 790, originalPrice: 900, rating: 4.7, reviews: 150, image: "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?w=500&h=625&fit=crop", badge: "NEW", category: "makeup", reviewsList: dummyReviews, description: "Get voluminous lashes with our special formula mascara. Clump-free and long-wearing." },
  { id: 105, title: "Eyeshadow Palette - Nude", brand: "Technic", price: 650, originalPrice: 850, rating: 4.3, reviews: 80, image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=500&h=625&fit=crop", category: "makeup", reviewsList: dummyReviews, description: "Versatile eyeshadow palette with nude shades perfect for everyday looks or smokey eyes." },

  // SKINCARE
  { id: 201, title: "Vitamin C Serum", brand: "The Ordinary", price: 999, originalPrice: 1200, rating: 4.8, reviews: 340, image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&h=625&fit=crop", badge: "-20%", category: "skincare", reviewsList: dummyReviews, description: "Brightening Vitamin C serum to reduce dark spots and even out skin tone." },
  { id: 202, title: "Hydrating Face Wash", brand: "CeraVe", price: 1250, originalPrice: 1500, rating: 4.7, reviews: 85, image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500&h=625&fit=crop", badge: "HOT", category: "skincare", reviewsList: dummyReviews, description: "Gentle hydrating face wash that cleanses without stripping natural moisture." },
  { id: 203, title: "Aloe Vera Gel", brand: "Nature's Way", price: 350, originalPrice: 450, rating: 4.5, reviews: 500, image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=500&h=625&fit=crop", category: "skincare", reviewsList: dummyReviews, description: "Pure Aloe Vera gel for soothing and hydrating skin and hair." },
  { id: 204, title: "Sunscreen SPF 50", brand: "Neutrogena", price: 1100, originalPrice: 1300, rating: 4.6, reviews: 220, image: "https://images.unsplash.com/photo-1526947425960-945c6e72858f?w=500&h=625&fit=crop", badge: "SUMMER", category: "skincare", reviewsList: dummyReviews, description: "Broad spectrum SPF 50 sunscreen to protect against UVA and UVB rays." },
  { id: 205, title: "Night Repair Cream", brand: "Estee Lauder", price: 4500, originalPrice: 5000, rating: 4.9, reviews: 60, image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=500&h=625&fit=crop", category: "skincare", reviewsList: dummyReviews, description: "Advanced night repair cream that works while you sleep to rejuvenate your skin." },

  // HAIR CARE
  { id: 301, title: "Argan Oil Hair Serum", brand: "Streax", price: 450, originalPrice: 550, rating: 4.4, reviews: 120, image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&h=625&fit=crop", category: "hair-care", reviewsList: dummyReviews, description: "Enriched with Argan Oil to control frizz and add shine to your hair." },
  { id: 302, title: "Anti-Dandruff Shampoo", brand: "Head & Shoulders", price: 650, originalPrice: 700, rating: 4.3, reviews: 400, image: "https://images.unsplash.com/photo-1631730486784-5456119f69ae?w=500&h=625&fit=crop", category: "hair-care", reviewsList: dummyReviews, description: "Classic anti-dandruff shampoo for flake-free and healthy scalp." },
  { id: 303, title: "Hair Straightener", brand: "Philips", price: 3500, originalPrice: 4200, rating: 4.7, reviews: 90, image: "https://images.unsplash.com/photo-1562967670-b184e565979f?w=500&h=625&fit=crop", badge: "-15%", category: "hair-care", reviewsList: dummyReviews, description: "Ceramic plate hair straightener for smooth and sleek hair styling." },

  // PERSONAL CARE
  { id: 401, title: "Shea Butter Body Lotion", brand: "Dove", price: 550, originalPrice: 650, rating: 4.6, reviews: 250, image: "https://images.unsplash.com/photo-1616245220698-c13f689f02c6?w=500&h=625&fit=crop", category: "personal-care", reviewsList: dummyReviews, description: "Deeply moisturizing body lotion with shea butter for soft skin." },
  { id: 402, title: "Shower Gel - Lavender", brand: "Lux", price: 350, originalPrice: 400, rating: 4.4, reviews: 180, image: "https://images.unsplash.com/photo-1600350702678-750587a8b417?w=500&h=625&fit=crop", category: "personal-care", reviewsList: dummyReviews, description: "Relaxing lavender scented shower gel for a refreshing bath." },

  // MEN'S GROOMING
  { id: 501, title: "Men's Face Wash", brand: "Nivea Men", price: 390, originalPrice: 450, rating: 4.5, reviews: 150, image: "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=500&h=625&fit=crop", category: "mens-grooming", reviewsList: dummyReviews, description: "Deep cleansing face wash formulated specifically for men's skin." },
  { id: 502, title: "Beard Oil", brand: "Beardo", price: 499, originalPrice: 600, rating: 4.3, reviews: 100, image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&h=625&fit=crop", badge: "HOT", category: "mens-grooming", reviewsList: dummyReviews, description: "Nourishing beard oil to soften and tame your beard." },

  // MOM & BABY
  { id: 601, title: "Baby Lotion", brand: "Johnson's", price: 450, originalPrice: 500, rating: 4.8, reviews: 600, image: "https://images.unsplash.com/photo-1556228722-dca889505c56?w=500&h=625&fit=crop", category: "mom-baby", reviewsList: dummyReviews, description: "Mild and gentle lotion for baby's delicate skin." },
  { id: 602, title: "Diaper Pants (L) - 50 Pcs", brand: "Pampers", price: 1600, originalPrice: 1800, rating: 4.7, reviews: 300, image: "https://images.unsplash.com/photo-1555026986-e3d646b9a24a?w=500&h=625&fit=crop", category: "mom-baby", reviewsList: dummyReviews, description: "Absorbent diaper pants for comfortable and leak-proof protection." },

  // FRAGRANCE
  { id: 701, title: "Eternity for Men", brand: "Calvin Klein", price: 4500, originalPrice: 5500, rating: 4.6, reviews: 80, image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=500&h=625&fit=crop", badge: "LUXURY", category: "fragrance", reviewsList: dummyReviews, description: "Classic and refreshing fragrance for the modern man." },
  { id: 702, title: "Bloom Perfume", brand: "Gucci", price: 6500, originalPrice: 7000, rating: 4.8, reviews: 45, image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=500&h=625&fit=crop", badge: "NEW", category: "fragrance", reviewsList: dummyReviews, description: "Rich floral scent capturing the spirit of the contemporary woman." },
];

export const comboPacks: Product[] = [
  { id: 801, title: "Ultimate Glow Kit (Serum + Cream + Wash)", brand: "Saj Specials", price: 1999, originalPrice: 2800, rating: 4.9, reviews: 45, image: "https://images.unsplash.com/photo-1556228578-f6d3388c42a5?w=500&h=625&fit=crop", badge: "COMBO", category: "combo" },
  { id: 802, title: "Daily Essentials Combo", brand: "Dove & Nivea", price: 850, originalPrice: 1100, rating: 4.6, reviews: 120, image: "https://images.unsplash.com/photo-1564594386975-d227d921359c?w=500&h=625&fit=crop", badge: "SAVE 20%", category: "combo" },
  { id: 803, title: "Party Ready Makeup Kit", brand: "Maybelline", price: 2500, originalPrice: 3200, rating: 4.7, reviews: 30, image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=500&h=625&fit=crop", badge: "BESTSELLER", category: "combo" },
];

export const categories = [
  { name: "Makeup", slug: "makeup", image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=500&h=500&fit=crop" },
  { name: "Skincare", slug: "skincare", image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=500&h=500&fit=crop" },
  { name: "Hair Care", slug: "hair-care", image: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=500&h=500&fit=crop" },
  { name: "Personal Care", slug: "personal-care", image: "https://images.unsplash.com/photo-1556228722-0d85915d2638?w=500&h=500&fit=crop" },
  { name: "Men's Grooming", slug: "mens-grooming", image: "https://images.unsplash.com/photo-1621607512214-68297480165e?w=500&h=500&fit=crop" },
  { name: "Mom & Baby", slug: "mom-baby", image: "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=500&h=500&fit=crop" },
  { name: "Fragrance", slug: "fragrance", image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=500&h=500&fit=crop" },
];
