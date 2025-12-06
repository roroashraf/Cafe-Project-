"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ChevronLeft, ChevronRight } from "lucide-react";

const images = [
  "/2025-11-17 (1).jpg",
  "/2025-11-17 (2).jpg",
];

export default function MenuPage() {
  const [current, setCurrent] = useState(0);

  const prevImage = () => {
    setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextImage = () => {
    setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="bg-[#4a0000] min-h-screen text-white relative">
      <Navbar />

      <main className="py-20 px-10 flex flex-col items-center">
        <h2 className="text-4xl font-bold mb-10 text-center">Our Menu</h2>

        <div className="relative w-full max-w-4xl">
          {/* Image */}
          <div className="rounded-xl overflow-hidden shadow-lg">
            <img
              src={images[current]}
              alt={`Menu Item ${current + 1}`}
              className="w-full h-[400px] object-contain"
            />
          </div>

          {/* Left Arrow */}
          <button
            onClick={prevImage}
            className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Right Arrow */}
          <button
            onClick={nextImage}
            className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </main>

      <Footer />
    </div>
  );
}
