"use client";

import { Search, Heart, ShoppingBag, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Mega Menu Data
const categories = [
  {
    name: "MAKEUP",
    subcategories: [
      { name: "Face", items: ["Foundation", "Concealer", "Face Powder", "Primer", "Blush", "Highlighter", "Setting Spray", "BB & CC Cream"] },
      { name: "Eyes", items: ["Eyeliner", "Mascara", "Kajal", "Eyeshadow Palettes", "Eye Primer", "Eyebrow Pencils"] },
      { name: "Lips", items: ["Liquid Lipstick", "Matte Lipstick", "Lip Gloss", "Lip Liner", "Lip Balm"] },
      { name: "Nails", items: ["Nail Polish", "Nail Art", "Nail Polish Remover"] },
      { name: "Tools", items: ["Makeup Brushes", "Sponges/Beauty Blenders", "Mirrors", "Eyelash Curlers"] },
    ]
  },
  {
    name: "SKINCARE",
    subcategories: [
      { name: "Cleansers", items: ["Face Wash", "Micellar Water", "Cleansing Balms", "Makeup Remover"] },
      { name: "Moisturizers", items: ["Day Cream", "Night Cream", "Face Gels", "Face Oils"] },
      { name: "Treatments", items: ["Face Serums", "Spot Treatments", "Toners"] },
      { name: "Masks", items: ["Sheet Masks", "Clay Masks", "Peel-off Masks", "Sleeping Masks"] },
      { name: "Sun Care", items: ["Sunscreen Cream", "Sunscreen Gel", "Sunscreen Stick"] },
      { name: "Eye Care", items: ["Eye Cream", "Eye Masks/Patches"] },
    ]
  },
  {
    name: "HAIR CARE",
    subcategories: [
      { name: "Wash", items: ["Shampoo", "Conditioner", "Dry Shampoo"] },
      { name: "Treatments", items: ["Hair Oil", "Hair Serums", "Hair Masks/Creams"] },
      { name: "Styling", items: ["Hair Color", "Heat Protection Spray", "Hair Gels/Wax"] },
      { name: "Tools", items: ["Hair Straighteners", "Dryers", "Curlers", "Combs/Brushes"] }
    ]
  },
  {
    name: "PERSONAL CARE",
    subcategories: [
      { name: "Bath & Body", items: ["Body Wash/Shower Gel", "Body Lotions", "Body Butter", "Soaps"] },
      { name: "Hands & Feet", items: ["Hand Cream", "Foot Cream", "Manicure/Pedicure Kits"] },
      { name: "Hygiene", items: ["Intimate Wash", "Sanitary Pads", "Roll-ons/Deodorants"] },
      { name: "Removal", items: ["Razors", "Wax Strips", "Hair Removal Creams"] }
    ]
  },
  {
    name: "MEN'S GROOMING",
    subcategories: [
      { name: "Face", items: ["Men's Face Wash", "Men's Cream/Moisturizer"] },
      { name: "Beard", items: ["Shaving Foam", "After Shave", "Razor/Blades", "Beard Oil"] },
      { name: "Body", items: ["Men's Deodorant", "Body Spray", "Perfume"] }
    ]
  },
  {
    name: "MOM & BABY",
    subcategories: [
      { name: "Baby Skin", items: ["Baby Lotion", "Baby Oil", "Diaper Rash Cream", "Baby Powder"] },
      { name: "Baby Bath", items: ["Baby Shampoo", "Baby Wash", "Baby Soap"] },
      { name: "Diapers", items: ["Taped Diapers", "Pant Diapers", "Wet Wipes"] }
    ]
  },
  {
    name: "FRAGRANCE",
    subcategories: [
      { name: "Women", items: ["Body Mist", "Eau De Parfum (EDP)"] },
      { name: "Men", items: ["Cologne", "Body Spray"] }
    ]
  }
];

function toSlug(name: string) {
  const map: Record<string, string> = {
    "MAKEUP": "makeup",
    "SKINCARE": "skincare",
    "HAIR CARE": "hair-care",
    "PERSONAL CARE": "personal-care",
    "MEN'S GROOMING": "mens-grooming",
    "MOM & BABY": "mom-baby",
    "FRAGRANCE": "fragrance",
  };
  return map[name] ?? name.toLowerCase().replace(/\s+/g, "-").replace(/'/g, "");
}

// ... imports
import { useCart } from "../context/CartContext";

// ... (keep categories and toSlug)

export default function Header() {
  const pathname = usePathname();
  const { cartCount, setIsCartOpen } = useCart();

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm">
      {/* Top Notification Bar */}
      <div className="bg-black text-white text-xs py-1.5 px-4 hidden md:flex justify-between items-center">
        <span>100% Authentic Products</span>
        <span>Cash on Delivery Available Nationwide</span>
        <Link href="#" className="hover:underline">Download App</Link>
      </div>

      {/* Main Header (Desktop) */}
      <div className="hidden md:flex items-center justify-between px-4 lg:px-8 py-4 border-b border-gray-100">
        {/* Logo */}
        <Link href="/" className="text-3xl font-bold font-serif tracking-tight">SAJ</Link>

        {/* Search Bar */}
        <div className="flex-1 max-w-xl mx-8 relative">
          <input
            type="text"
            placeholder="Search for makeup, skincare, brands..."
            className="w-full bg-gray-100 rounded-full py-2.5 pl-5 pr-12 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
          />
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
        </div>

        {/* Icons */}
        <div className="flex items-center gap-6">
          <button className="flex flex-col items-center gap-1 text-gray-700 hover:text-primary">
            <User className="w-6 h-6" />
            <span className="text-xs">Account</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-gray-700 hover:text-primary">
            <Heart className="w-6 h-6" />
            <span className="text-xs">Wishlist</span>
          </button>
          <button
            onClick={() => setIsCartOpen(true)}
            className="flex flex-col items-center gap-1 text-gray-700 hover:text-primary relative"
          >
            <ShoppingBag className="w-6 h-6" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
            <span className="text-xs">Bag</span>
          </button>
        </div>
      </div>

      {/* Mega Menu */}
      <nav className="hidden md:flex justify-center border-b border-gray-100 bg-white relative">
        <ul className="flex">
          {categories.map((cat) => {
            const slug = toSlug(cat.name);
            const isActive = pathname?.startsWith(`/${slug}`);
            const linkClasses = [
              "block px-6 py-3 text-sm font-medium border-b-2 transition-colors",
              isActive ? "text-primary border-primary" : "text-gray-800 hover:text-primary border-transparent hover:border-primary"
            ].join(" ");
            return (
              <li key={cat.name} className="group">
                <Link href={`/${slug}`} className={linkClasses}>
                  {cat.name}
                </Link>
                <div className="absolute left-0 top-full w-full bg-white shadow-lg border-t border-gray-100 hidden group-hover:block p-8 transition-all duration-200 z-50">
                  <div className="container mx-auto grid grid-cols-5 gap-8">
                    {cat.subcategories.map((sub) => (
                      <div key={sub.name}>
                        <h4 className="font-bold text-gray-900 mb-3 text-sm">{sub.name}</h4>
                        <ul className="space-y-2">
                          {sub.items.map((item) => (
                            <li key={item}>
                              <Link href="#" className="text-xs text-gray-600 hover:text-primary hover:underline">
                                {item}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Mobile Header (Simplified) */}
      <div className="md:hidden flex items-center justify-between px-4 py-3 border-b border-gray-100 bg-white">
        <Link href="/" className="text-2xl font-bold font-serif">SAJ</Link>
        <div className="flex gap-4">
          <Search className="w-6 h-6 text-gray-700" />
          <button onClick={() => setIsCartOpen(true)} className="relative">
            <ShoppingBag className="w-6 h-6 text-gray-700" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
