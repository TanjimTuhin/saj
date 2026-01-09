import Image from "next/image";
import Link from "next/link";
import ProductCard from "./components/ProductCard";
import { ChevronRight } from "lucide-react";
import { products, comboPacks, categories } from "./lib/data";

// Mock Data for Concerns (Keep local as it's UI specific)
const concerns = [
    { name: "Acne & Pimples", image: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=200&h=200&fit=crop" },
    { name: "Dull Skin", image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=200&h=200&fit=crop" },
    { name: "Hair Fall", image: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=200&h=200&fit=crop" },
    { name: "Dry Skin", image: "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=200&h=200&fit=crop" },
    { name: "Oil Control", image: "https://images.unsplash.com/photo-1505944270255-72b8c68c6a70?w=200&h=200&fit=crop" },
    { name: "Pores", image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=200&h=200&fit=crop" },
];

const topBrands = ["CeraVe", "The Ordinary", "L'Oreal", "Maybelline", "Neutrogena", "Technic", "PinkFlash"];

export default function Home() {
    // Get some featured products from our data
    const flashSaleProducts = products.filter(p => p.badge === "SALE" || p.badge === "HOT" || p.badge === "B1G1").slice(0, 5);
    const editorChoiceProducts = products.slice(0, 10); // Just take first 10 for now

    return (
        <div className="bg-secondary min-h-screen pb-20 md:pb-0">

            {/* Section 1: Hero Carousel */}
            <section className="relative w-full h-[200px] md:h-[400px] bg-gray-200 overflow-hidden">
                {/* Placeholder for Carousel */}
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-r from-pink-100 to-purple-100">
                    <div className="text-center px-4">
                        <h2 className="text-3xl md:text-5xl font-bold font-serif text-gray-900 mb-4">Winter Skincare Sale</h2>
                        <p className="text-lg md:text-xl text-gray-700 mb-6">Up to 50% Off on Top Brands</p>
                        <button className="bg-primary text-white px-8 py-3 rounded-full font-semibold hover:bg-pink-700 transition-colors">
                            Shop Now
                        </button>
                    </div>
                </div>
                {/* Dots (Fake) */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary"></div>
                    <div className="w-2 h-2 rounded-full bg-gray-300"></div>
                    <div className="w-2 h-2 rounded-full bg-gray-300"></div>
                </div>
            </section>

            {/* Section 2: Shop By Concern */}
            <section className="container mx-auto px-4 py-8">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold font-serif">Shop By Concern</h3>
                </div>
                <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
                    {concerns.map((concern, idx) => (
                        <div key={idx} className="flex flex-col items-center min-w-[80px] cursor-pointer group">
                            <div className="w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden border-2 border-transparent group-hover:border-primary transition-all mb-3 relative">
                                <Image src={concern.image} alt={concern.name} fill className="object-cover" />
                            </div>
                            <span className="text-xs md:text-sm text-center font-medium text-gray-700 group-hover:text-primary">{concern.name}</span>
                        </div>
                    ))}
                </div>
            </section>

            {/* Shop By Category (New Section) */}
            <section className="container mx-auto px-4 py-8">
                <h3 className="text-xl font-bold font-serif mb-6">Shop by Category</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
                    {categories.map((cat) => (
                        <Link key={cat.slug} href={`/${cat.slug}`} className="group block">
                            <div className="aspect-square relative rounded-lg overflow-hidden mb-2">
                                <Image src={cat.image} alt={cat.name} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                            </div>
                            <span className="text-sm font-medium text-gray-800 group-hover:text-primary block text-center">{cat.name}</span>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Section 3: Flash Sale */}
            <section className="bg-pink-100 py-8 mb-8">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row gap-8 items-center">
                        {/* Timer */}
                        <div className="flex-shrink-0 text-center md:text-left">
                            <h3 className="text-2xl font-bold text-primary mb-2 font-serif">Flash Sale</h3>
                            <p className="text-gray-600 mb-4 text-sm">Ending in</p>
                            <div className="flex gap-2 justify-center md:justify-start">
                                <div className="bg-white px-3 py-2 rounded shadow text-center">
                                    <span className="block text-xl font-bold text-gray-900">02</span>
                                    <span className="text-[10px] text-gray-500">Hours</span>
                                </div>
                                <div className="text-2xl font-bold text-primary">:</div>
                                <div className="bg-white px-3 py-2 rounded shadow text-center">
                                    <span className="block text-xl font-bold text-gray-900">45</span>
                                    <span className="text-[10px] text-gray-500">Mins</span>
                                </div>
                                <div className="text-2xl font-bold text-primary">:</div>
                                <div className="bg-white px-3 py-2 rounded shadow text-center">
                                    <span className="block text-xl font-bold text-gray-900">12</span>
                                    <span className="text-[10px] text-gray-500">Secs</span>
                                </div>
                            </div>
                            <button className="mt-6 text-primary font-semibold flex items-center gap-1 text-sm hover:underline">
                                See All <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>

                        {/* Products Scroll */}
                        <div className="flex-grow w-full overflow-x-auto pb-4">
                            <div className="flex gap-4 w-max">
                                {flashSaleProducts.map((product) => (
                                    <div key={product.id} className="w-[160px] md:w-[200px]">
                                        <ProductCard product={product} />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Combo Packs (New Special Feature) */}
            <section className="container mx-auto px-4 mb-12">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-2xl font-bold font-serif text-gray-900">Super Saver Combos</h3>
                    <Link href="#" className="text-primary text-sm font-semibold hover:underline">View All</Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {comboPacks.map((pack) => (
                        <div key={pack.id} className="flex gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                            <div className="w-32 h-32 relative flex-shrink-0 rounded-lg overflow-hidden">
                                <Image src={pack.image} alt={pack.title} fill className="object-cover" />
                                <span className="absolute top-0 left-0 bg-primary text-white text-[10px] font-bold px-2 py-1">{pack.badge}</span>
                            </div>
                            <div className="flex flex-col justify-between">
                                <div>
                                    <span className="text-xs text-gray-500 uppercase">{pack.brand}</span>
                                    <h4 className="font-bold text-gray-900 text-sm mb-1 line-clamp-2">{pack.title}</h4>
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className="text-primary font-bold">৳{pack.price}</span>
                                        <span className="text-gray-400 text-xs line-through">৳{pack.originalPrice}</span>
                                    </div>
                                </div>
                                <button className="text-xs font-bold text-white bg-black py-2 px-4 rounded hover:bg-gray-800 transition-colors">
                                    ADD TO BAG
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Section 4: Top Brands */}
            <section className="container mx-auto px-4 mb-12">
                <h3 className="text-xl font-bold font-serif mb-6 text-center">Top Brands</h3>
                <div className="grid grid-cols-3 md:grid-cols-7 gap-4">
                    {topBrands.map((brand, i) => (
                        <div key={i} className="bg-white border border-gray-100 h-20 flex items-center justify-center rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer p-2 text-center">
                            <span className="font-bold text-gray-700 text-sm md:text-base">{brand}</span>
                        </div>
                    ))}
                </div>
            </section>

            {/* Section 5: Editor's Choice */}
            <section className="container mx-auto px-4 mb-12">
                <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
                    <h3 className="text-xl font-bold font-serif">Editors Choice</h3>
                    <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
                        <button className="px-4 py-1.5 rounded-full bg-primary text-white text-sm whitespace-nowrap">All</button>
                        <button className="px-4 py-1.5 rounded-full bg-white border border-gray-200 text-gray-600 text-sm hover:border-primary hover:text-primary whitespace-nowrap transition-colors">Makeup</button>
                        <button className="px-4 py-1.5 rounded-full bg-white border border-gray-200 text-gray-600 text-sm hover:border-primary hover:text-primary whitespace-nowrap transition-colors">Skin</button>
                        <button className="px-4 py-1.5 rounded-full bg-white border border-gray-200 text-gray-600 text-sm hover:border-primary hover:text-primary whitespace-nowrap transition-colors">Hair</button>
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {editorChoiceProducts.map((product, idx) => (
                        <div key={idx}>
                            <ProductCard product={product} />
                        </div>
                    ))}
                </div>
            </section>

        </div>
    );
}
