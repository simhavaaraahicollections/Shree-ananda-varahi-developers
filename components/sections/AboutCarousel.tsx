"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface CarouselSlide {
  src: string;
  alt: string;
  title: string;
  subtitle: string;
  badge: string;
}

const slides: CarouselSlide[] = [
  {
    src: "/images/vinayakas-serene-meadows-elevation.jpg",
    alt: "Vinayakas Serene Meadows Narsingi",
    title: "Vinayakas Serene Meadows",
    subtitle: "Exclusive 2 & 3 BHK Luxury Residences • Narsingi",
    badge: "Ongoing Project",
  },
  {
    src: "/images/maa-srinivasam-clubhouse.jpg",
    alt: "Vedamsa MAA Srinivasam Isnapur",
    title: "Vedamsa MAA Srinivasam",
    subtitle: "15,000 Sq. Ft. Clubhouse • Isnapur, Mumbai Hwy",
    badge: "Ongoing Project",
  },
  {
    src: "/images/ayodhya-villas-elevation.png",
    alt: "Ayodhya Villas Architectural Elevation Kollur",
    title: "Ayodhya Villas",
    subtitle: "3 BHK Luxury Villa + Private Theatre Room • Kollur",
    badge: "Ongoing Villa Project",
  },
];

export function AboutCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(nextSlide, 4500);
    return () => clearInterval(interval);
  }, [nextSlide, isPaused]);

  return (
    <div
      className="relative w-full h-[400px] sm:h-[480px] rounded-3xl overflow-hidden border border-stone-800 shadow-2xl group"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Slides */}
      {slides.map((slide, idx) => (
        <div
          key={slide.src}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            idx === currentIndex ? "opacity-100 z-10 scale-100" : "opacity-0 z-0 scale-105 pointer-events-none"
          }`}
        >
          <div className="relative w-full h-full">
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={idx === 0}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-1000 ease-out"
            />
            {/* Gradient overlay for text legibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/95 via-stone-950/30 to-stone-950/10" />

            {/* Top Badge */}
            <div className="absolute top-6 left-6 z-20 pointer-events-none">
              <span className="px-3.5 py-1 bg-amber-500/20 border border-amber-500/40 backdrop-blur-md rounded-full text-amber-300 text-xs font-semibold tracking-wide shadow-sm">
                {slide.badge}
              </span>
            </div>

            {/* Slide Title & Subtitle */}
            <div className="absolute bottom-6 left-6 right-20 z-20 space-y-1.5 pointer-events-none">
              <span className="inline-block px-3 py-0.5 bg-stone-900/80 border border-stone-700/60 backdrop-blur-md rounded-lg text-stone-300 text-xs font-medium tracking-wide">
                {slide.subtitle}
              </span>
              <h3 className="font-serif text-xl sm:text-3xl font-bold text-white tracking-tight drop-shadow-md">
                {slide.title}
              </h3>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          prevSlide();
        }}
        aria-label="Previous slide"
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-stone-900/70 border border-stone-700/80 text-white flex items-center justify-center backdrop-blur-md opacity-80 hover:opacity-100 hover:bg-amber-500 hover:text-stone-950 hover:border-amber-400 transition-all duration-300 shadow-md cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        onClick={(e) => {
          e.stopPropagation();
          nextSlide();
        }}
        aria-label="Next slide"
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-stone-900/70 border border-stone-700/80 text-white flex items-center justify-center backdrop-blur-md opacity-80 hover:opacity-100 hover:bg-amber-500 hover:text-stone-950 hover:border-amber-400 transition-all duration-300 shadow-md cursor-pointer"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-4 right-6 z-30 flex items-center gap-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={(e) => {
              e.stopPropagation();
              setCurrentIndex(idx);
            }}
            aria-label={`Go to slide ${idx + 1}`}
            className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
              idx === currentIndex ? "w-7 bg-amber-400" : "w-2 bg-stone-500/60 hover:bg-stone-400"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

