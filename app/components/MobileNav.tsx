"use client";
import { useState } from "react";

import { Home, LayoutGrid, Tag, Percent, User } from "lucide-react";
import Link from "next/link";

export default function MobileNav() {
  const [showCategories, setShowCategories] = useState(false);

  // Import categories if possible, or hardcode generic ones if simpler for now. 
  // Since I can't easily import 'categories' from '@/app/lib/data' without checking tsconfig aliases, 
  // I will assume standard relative import or just hardcode the navigation logic or try to use the imported data if I add the import.
  // Actually, I'll add the import statement in a separate replacement chunk if needed, but here I'm replacing the whole component body basically.

  // Let's rewrite the component to include the import and the logic.
  // Wait, I can't add imports with this tool if I only target the function.
  // I should check if I can replace the whole file or just the function.
  // The tool replaces a chunk. I'll replace the whole file content to be safe and clean.
  return (
    <>
      {/* Category Sheet/Dropdown */}
      <div
        className={`fixed inset-x-0 bottom-[60px] bg-white z-40 transition-transform duration-300 ease-in-out border-t border-gray-200 rounded-t-2xl shadow-[-10px_0_30px_rgba(0,0,0,0.1)] ${showCategories ? "translate-y-0" : "translate-y-[110%]"
          }`}
        style={{ maxHeight: '70vh', overflowY: 'auto' }}
      >
        <div className="p-4">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-playfair font-bold text-lg">Categories</h3>
            <button onClick={() => setShowCategories(false)} className="text-gray-400">✕</button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Link href="/makeup" onClick={() => setShowCategories(false)} className="p-3 bg-gray-50 rounded-lg text-sm font-medium text-gray-700 hover:bg-primary/5 hover:text-primary">Makeup</Link>
            <Link href="/skincare" onClick={() => setShowCategories(false)} className="p-3 bg-gray-50 rounded-lg text-sm font-medium text-gray-700 hover:bg-primary/5 hover:text-primary">Skincare</Link>
            <Link href="/hair-care" onClick={() => setShowCategories(false)} className="p-3 bg-gray-50 rounded-lg text-sm font-medium text-gray-700 hover:bg-primary/5 hover:text-primary">Hair Care</Link>
            <Link href="/personal-care" onClick={() => setShowCategories(false)} className="p-3 bg-gray-50 rounded-lg text-sm font-medium text-gray-700 hover:bg-primary/5 hover:text-primary">Personal Care</Link>
            <Link href="/mens-grooming" onClick={() => setShowCategories(false)} className="p-3 bg-gray-50 rounded-lg text-sm font-medium text-gray-700 hover:bg-primary/5 hover:text-primary">Men's Grooming</Link>
            <Link href="/fragrance" onClick={() => setShowCategories(false)} className="p-3 bg-gray-50 rounded-lg text-sm font-medium text-gray-700 hover:bg-primary/5 hover:text-primary">Fragrance</Link>
          </div>
        </div>
      </div>

      {/* Backdrop */}
      {showCategories && (
        <div
          className="fixed inset-0 bg-black/50 z-30 opacity-100 transition-opacity"
          onClick={() => setShowCategories(false)}
        />
      )}

      {/* Bottom Nav */}
      <div className="fixed bottom-0 w-full bg-white z-50 border-t border-gray-200 flex justify-around py-3 md:hidden">
        <Link href="/" onClick={() => setShowCategories(false)} className="flex flex-col items-center gap-1 text-gray-600 hover:text-primary active:text-primary">
          <Home className="w-5 h-5" />
          <span className="text-[10px]">Home</span>
        </Link>
        <button
          onClick={() => setShowCategories(!showCategories)}
          className={`flex flex-col items-center gap-1 hover:text-primary ${showCategories ? "text-primary" : "text-gray-600"}`}
        >
          <LayoutGrid className="w-5 h-5" />
          <span className="text-[10px]">Categories</span>
        </button>
        <Link href="#" className="flex flex-col items-center gap-1 text-gray-600 hover:text-primary">
          <Tag className="w-5 h-5" />
          <span className="text-[10px]">Brands</span>
        </Link>
        <Link href="#" className="flex flex-col items-center gap-1 text-gray-600 hover:text-primary">
          <Percent className="w-5 h-5" />
          <span className="text-[10px]">Offers</span>
        </Link>
        <Link href="#" className="flex flex-col items-center gap-1 text-gray-600 hover:text-primary">
          <User className="w-5 h-5" />
          <span className="text-[10px]">Profile</span>
        </Link>
      </div>
    </>
  );
}
