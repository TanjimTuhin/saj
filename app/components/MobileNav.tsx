"use client";

import { Home, LayoutGrid, Tag, Percent, User } from "lucide-react";
import Link from "next/link";

export default function MobileNav() {
  return (
    <div className="fixed bottom-0 w-full bg-white z-50 border-t border-gray-200 flex justify-around py-3 md:hidden">
      <Link href="/" className="flex flex-col items-center gap-1 text-gray-600 hover:text-primary">
        <Home className="w-5 h-5" />
        <span className="text-[10px]">Home</span>
      </Link>
      <button className="flex flex-col items-center gap-1 text-gray-600 hover:text-primary">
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
  );
}
