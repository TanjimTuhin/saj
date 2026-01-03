import Link from "next/link";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react"; 

export default function Footer() {
  return (
    <footer className="bg-gray-100 pt-12 pb-24 md:pb-12 border-t border-gray-200">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Column 1: Need Help? */}
        <div>
          <h4 className="font-bold text-gray-900 mb-4 font-serif">Need Help?</h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li><Link href="#" className="hover:text-primary">Contact Us</Link></li>
            <li>Call: +880 1718 089246</li>
            <li>Email: support@saj-beauty.com</li>
          </ul>
        </div>

        {/* Column 2: Company */}
        <div>
          <h4 className="font-bold text-gray-900 mb-4 font-serif">Company</h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li><Link href="#" className="hover:text-primary">About Saj</Link></li>
            <li><Link href="#" className="hover:text-primary">Terms & Conditions</Link></li>
            <li><Link href="#" className="hover:text-primary">Privacy Policy</Link></li>
            <li><Link href="#" className="hover:text-primary">Authenticity Guarantee</Link></li>
          </ul>
        </div>

        {/* Column 3: My Account */}
        <div>
          <h4 className="font-bold text-gray-900 mb-4 font-serif">My Account</h4>
          <ul className="space-y-2 text-sm text-gray-600">
             <li><Link href="#" className="hover:text-primary">Track Order</Link></li>
             <li><Link href="#" className="hover:text-primary">My Wishlist</Link></li>
             <li><Link href="#" className="hover:text-primary">Return Policy</Link></li>
          </ul>
        </div>

        {/* Column 4: Payment Methods */}
        <div>
           <h4 className="font-bold text-gray-900 mb-4 font-serif">Payment Methods</h4>
           <div className="flex gap-2 mb-4">
              {/* Placeholders for payment icons */}
              <div className="w-10 h-6 bg-white border border-gray-200 rounded flex items-center justify-center text-[8px] font-bold">VISA</div>
              <div className="w-10 h-6 bg-white border border-gray-200 rounded flex items-center justify-center text-[8px] font-bold">MC</div>
              <div className="w-10 h-6 bg-pink-600 text-white border border-pink-600 rounded flex items-center justify-center text-[8px] font-bold">bKash</div>
              <div className="w-10 h-6 bg-orange-600 text-white border border-orange-600 rounded flex items-center justify-center text-[8px] font-bold">Nagad</div>
           </div>
           
           <h4 className="font-bold text-gray-900 mb-2 font-serif">Follow Us</h4>
           <div className="flex gap-4 text-gray-600">
              <Facebook className="w-5 h-5 hover:text-primary cursor-pointer" />
              <Instagram className="w-5 h-5 hover:text-primary cursor-pointer" />
              <Youtube className="w-5 h-5 hover:text-primary cursor-pointer" />
           </div>
        </div>
      </div>
      
      <div className="container mx-auto px-4 mt-12 pt-8 border-t border-gray-200 text-center text-xs text-gray-500">
        &copy; {new Date().getFullYear()} Saj Beauty. All rights reserved.
      </div>
    </footer>
  );
}
