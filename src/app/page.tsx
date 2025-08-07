"use client";

import Image from "next/image";
import { useState } from "react";

const menImages = [
  "/pexels-abdulkadir-muhammad-sani-2150944758-32408475.jpg",
  "/pexels-balljinder-singh-666149-1902329.jpg",
  "/pexels-brianjiz-7466567.jpg",
  "/pexels-brunounreal-18159439.jpg",
  "/pexels-bynikolavu-11337582.jpg",
  "/pexels-cottonbro-5103044.jpg",
  "/pexels-halidenurk-27962054.jpg",
  "/pexels-harrisonhaines-3536435.jpg",
  "/pexels-keval-padhiyar-245700856-23542300.jpg",
  "/pexels-lokmansevim-14044049.jpg",
  "/pexels-mert-coskun-386432351-31438167.jpg",
  "/pexels-pavel-danilyuk-8638867.jpg",
  "/pexels-qamar-rehman-434381455-15624580.jpg",
  "/pexels-serinus-27868587.jpg",
  "/pexels-skylight-views-2151863365-32517698.jpg",
  "/pexels-tnarg-3965622.jpg",
];

const menProducts = menImages.map((img, idx) => ({
  id: idx + 1,
  name: `Men's Clothing ${idx + 1}`,
  category: "Men",
  price: 29.99 + idx * 5,
  image: img,
}));

const womenProducts = [
  {
    id: 1,
    name: "Women's Summer Dress",
    category: "Women",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 2,
    name: "Women's Blazer",
    category: "Women",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=400&q=80",
  },
];

export default function Home() {
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [activeSection, setActiveSection] = useState("Men");

  const products = activeSection === "Men" ? menProducts : womenProducts;

  const addToCart = (product) => {
    setCart((prev) => {
      const found = prev.find((item) => item.id === product.id);
      if (found) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-gray-100 dark:from-black dark:to-gray-900">
      {/* Navigation */}
      <nav className="flex justify-between items-center py-6 px-4 md:px-16 shadow-sm bg-white/80 dark:bg-black/80 sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <Image src="/favicon.ico" alt="Logo" width={32} height={32} />
          <span className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">SF Fashion</span>
        </div>
        <ul className="flex gap-6 text-lg font-medium text-gray-700 dark:text-gray-200 items-center">
          <li
            className={`hover:text-blue-600 cursor-pointer transition ${activeSection === "Home" ? "text-blue-600 font-bold" : ""}`}
            onClick={() => setActiveSection("Home")}
          >
            Home
          </li>
          <li
            className={`hover:text-blue-600 cursor-pointer transition ${activeSection === "Men" ? "text-blue-600 font-bold" : ""}`}
            onClick={() => setActiveSection("Men")}
          >
            Men
          </li>
          <li
            className={`hover:text-blue-600 cursor-pointer transition ${activeSection === "Women" ? "text-blue-600 font-bold" : ""}`}
            onClick={() => setActiveSection("Women")}
          >
            Women
          </li>
          <li
            className={`hover:text-blue-600 cursor-pointer transition ${activeSection === "Contact" ? "text-blue-600 font-bold" : ""}`}
            onClick={() => setActiveSection("Contact")}
          >
            Contact
          </li>
          <li className="relative ml-4">
            <button
              className="flex items-center gap-2 px-3 py-1 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition shadow"
              onClick={() => setShowCart((v) => !v)}
              aria-label="View cart"
            >
              <svg width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-1.35 2.7A1 1 0 0 0 6.53 17h10.94a1 1 0 0 0 .88-1.47L17 13M7 13V6h10v7"/></svg>
              <span className="ml-1 font-bold">{cartCount}</span>
            </button>
            {/* Cart Modal */}
            {showCart && (
              <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-gray-900 rounded-xl shadow-lg p-6 z-50 border border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-bold mb-4 text-gray-900 dark:text-white">Your Cart</h3>
                {cart.length === 0 ? (
                  <p className="text-gray-500 dark:text-gray-300">Cart is empty.</p>
                ) : (
                  <ul className="divide-y divide-gray-200 dark:divide-gray-700 mb-4">
                    {cart.map((item) => (
                      <li key={item.id} className="flex items-center justify-between py-2">
                        <div className="flex items-center gap-3">
                          <Image src={item.image} alt={item.name} width={40} height={40} className="rounded" />
                          <div>
                            <div className="font-semibold text-gray-900 dark:text-white">{item.name}</div>
                            <div className="text-xs text-gray-500 dark:text-gray-300">x{item.qty}</div>
                          </div>
                        </div>
                        <div className="flex flex-col items-end">
                          <span className="font-bold text-blue-600 dark:text-pink-400">${(item.price * item.qty).toFixed(2)}</span>
                          <button className="text-xs text-red-500 hover:underline mt-1" onClick={() => removeFromCart(item.id)}>Remove</button>
                        </div>
          </li>
                    ))}
                  </ul>
                )}
                <div className="flex justify-between items-center font-semibold text-gray-900 dark:text-white border-t pt-4">
                  <span>Total:</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                <button className="mt-4 w-full py-2 bg-blue-600 text-white rounded-full font-semibold shadow hover:bg-blue-700 transition">Checkout</button>
              </div>
            )}
          </li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between gap-8 px-4 md:px-16 py-16 bg-gradient-to-r from-blue-100/60 to-pink-100/60 dark:from-blue-900/40 dark:to-pink-900/40">
        <div className="flex-1">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 text-gray-900 dark:text-white leading-tight">
            Discover the Latest in <span className="text-blue-600 dark:text-pink-400">Men's</span> & <span className="text-pink-500 dark:text-blue-400">Women's</span> Fashion
          </h1>
          <p className="text-lg md:text-2xl text-gray-700 dark:text-gray-200 mb-6 max-w-xl">
            Shop the trendiest styles and elevate your wardrobe with our exclusive collection.
          </p>
          <button className="px-8 py-3 bg-blue-600 text-white rounded-full font-semibold shadow hover:bg-blue-700 transition">Shop Now</button>
        </div>
        <div className="flex-1 flex justify-center">
          <Image
            src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80"
            alt="Fashion Hero"
            width={350}
            height={350}
            className="rounded-2xl shadow-lg object-cover"
            priority
          />
        </div>
      </section>

      {/* Product Listing */}
      <section className="px-4 md:px-16 py-12">
        <h2 className="text-3xl font-bold mb-8 text-center text-gray-900 dark:text-white">
          {activeSection === "Men" ? "Men's Clothing" : activeSection === "Women" ? "Women's Clothing" : "Featured Products"}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 flex flex-col items-center hover:scale-105 transition-transform"
        >
          <Image
                src={product.image}
                alt={product.name}
                width={200}
                height={200}
                className="rounded-lg object-cover mb-4"
              />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 text-center">{product.name}</h3>
              <span className="text-sm text-gray-500 dark:text-gray-300 mb-2">{product.category}</span>
              <span className="text-xl font-bold text-blue-600 dark:text-pink-400 mb-4">${product.price.toFixed(2)}</span>
              <button className="w-full py-2 bg-blue-600 text-white rounded-full font-semibold shadow hover:bg-blue-700 transition" onClick={() => addToCart(product)}>Add to Cart</button>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-gray-500 dark:text-gray-400 bg-white/80 dark:bg-black/80 mt-12">
        &copy; {new Date().getFullYear()} SF Fashion. All rights reserved.
      </footer>
    </div>
  );
}
