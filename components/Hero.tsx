"use client";
import { useEffect, useState } from "react";

const images = ["/cafe1.jpg", "/cafe2.jpg", "/cafe3.jpg"];

export default function Hero() {
  return (
    <div className="relative h-[80vh] w-full overflow-hidden">

      {/* Static Background (no slideshow) */}
      <div
        className="absolute inset-0 bg-cover bg-center parallax transition-opacity duration-1000"
        style={{
          backgroundImage: "url('/cafe-bg.jpg')", // your main image
          filter: "blur(4px) brightness(0.75) saturate(1.2)",
        }}
      />

      {/* Slight dark overlay */}
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm"></div>

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center h-full">
        <h1 className="text-6xl md:text-7xl font-bold text-white drop-shadow-lg animate-fade-in">
          ּٵﯡڃــٻــڼــېْ
        </h1>
      </div>
    </div>
  );
}

