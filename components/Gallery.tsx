"use client"; // Required if using React hooks in Next.js App Router

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const galleryImages = [
  "/unnamed.jpg",
  "/unnamed (1).jpg",
  "/unnamed (2).jpg",
  "/unnamed (3).jpg",
  "/unnamed (4).jpg",
  "/2025-11-13.jpg",
];

export default function Gallery() {
  const [current, setCurrent] = useState(0);

  const prevImage = () => {
    setCurrent((prev) => (prev === 0 ? galleryImages.length - 1 : prev - 1));
  };

  const nextImage = () => {
    setCurrent((prev) => (prev === galleryImages.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="bg-[#4a0000] min-h-screen flex flex-col items-center py-20 px-6 text-white">
      <h2 className="text-4xl font-bold mb-10 text-center">Gallery</h2>

      <div className="relative w-full max-w-4xl">
        {/* Image */}
        <div className="rounded-xl overflow-hidden shadow-lg">
          <img
            src={galleryImages[current]}
            alt={`Gallery Image ${current + 1}`}
            className="w-full h-[500px] object-contain"
          />
        </div>

        {/* Left Arrow */}
        <button
          onClick={prevImage}
          className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-black/50 text-white p-3 rounded-full hover:bg-black/70"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Right Arrow */}
        <button
          onClick={nextImage}
          className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-black/50 text-white p-3 rounded-full hover:bg-black/70"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Optional: Dots navigation */}
      <div className="flex gap-3 mt-6">
        {galleryImages.map((_, index) => (
          <span
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full cursor-pointer ${
              current === index ? "bg-white" : "bg-gray-400"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
