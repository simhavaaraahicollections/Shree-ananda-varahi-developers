"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, LayoutGrid, SlidersHorizontal } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface GalleryItem {
  title: string;
  img: string;
  category: string;
}

const galleryItems: GalleryItem[] = [
  { title: "Vedamsa Maa Srinivasam", img: "/images/pinnacle1.jpeg", category: "Elevation" },
  { title: "Luxury Elevation & Living", img: "/images/pinnacle2.jpeg", category: "Architecture" },
  { title: "Project Exterior", img: "/images/hero.jpg", category: "Exterior" },
  { title: "Apartment Interiors", img: "/images/interior.jpg", category: "Interiors" },
  { title: "2 & 3 BHK Homes", img: "/images/project-srinivasam.jpg", category: "Layouts" },
  { title: "Architectural Design", img: "/images/gallery-2.jpg", category: "Architecture" },
  { title: "Amenities & Lifestyle", img: "/images/amenities.jpg", category: "Amenities" },
  { title: "Location & Surroundings", img: "/images/project-garudadri.jpg", category: "Location" },
];

export function GalleryCarousel() {
  const [viewMode, setViewMode] = useState<"carousel" | "grid">("carousel");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % galleryItems.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + galleryItems.length) % galleryItems.length);
  }, []);

  useEffect(() => {
    if (isPaused || viewMode !== "carousel") return;
    const interval = setInterval(nextSlide, 4000);
    return () => clearInterval(interval);
  }, [nextSlide, isPaused, viewMode]);

  return (
    <div className="space-y-6">
      {/* View Switcher Controls */}
      <div className="flex items-center justify-between">
        <span className="text-xs text-stone-400 font-sans tracking-wider uppercase">
          Displaying {galleryItems.length} High-Res Showcase Views
        </span>
        <div className="flex items-center gap-1.5 bg-stone-900/90 border border-stone-800 p-1 rounded-full">
          <button
            onClick={() => setViewMode("carousel")}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
              viewMode === "carousel"
                ? "bg-amber-500 text-stone-950 shadow-sm"
                : "text-stone-400 hover:text-stone-200"
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Carousel Slider</span>
          </button>
          <button
            onClick={() => setViewMode("grid")}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
              viewMode === "grid"
                ? "bg-amber-500 text-stone-950 shadow-sm"
                : "text-stone-400 hover:text-stone-200"
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>Grid View</span>
          </button>
        </div>
      </div>

      {viewMode === "carousel" ? (
        /* Carousel View */
        <div
          className="relative w-full h-[420px] sm:h-[540px] rounded-3xl overflow-hidden border border-stone-800 shadow-2xl group"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {galleryItems.map((item, idx) => (
            <div
              key={item.img}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                idx === currentIndex ? "opacity-100 z-10 scale-100" : "opacity-0 z-0 scale-105 pointer-events-none"
              }`}
            >
              <Image
                src={item.img}
                alt={item.title}
                fill
                priority={idx === 0}
                sizes="(max-width: 1280px) 100vw, 80vw"
                className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/20 to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 z-20 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div className="space-y-1.5">
                  <span className="inline-block px-3 py-1 bg-amber-500/20 border border-amber-500/40 backdrop-blur-md rounded-full text-amber-400 text-xs font-semibold tracking-wide">
                    {item.category} • {idx + 1} of {galleryItems.length}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white tracking-tight drop-shadow-md">
                    {item.title}
                  </h3>
                </div>

                {/* Thumbnails row on slide */}
                <div className="hidden md:flex items-center gap-2 overflow-x-auto py-1 max-w-md">
                  {galleryItems.map((thumb, tIdx) => (
                    <button
                      key={tIdx}
                      onClick={() => setCurrentIndex(tIdx)}
                      className={`relative w-14 h-10 rounded-lg overflow-hidden border transition-all ${
                        tIdx === currentIndex
                          ? "border-amber-400 scale-105 shadow-md"
                          : "border-stone-800 opacity-60 hover:opacity-100"
                      }`}
                    >
                      <Image src={thumb.img} alt={thumb.title} fill className="object-cover" sizes="56px" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}

          {/* Navigation buttons */}
          <button
            onClick={prevSlide}
            aria-label="Previous image"
            className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-stone-900/80 border border-stone-700 text-white flex items-center justify-center backdrop-blur-md opacity-80 hover:opacity-100 hover:bg-amber-500 hover:text-stone-950 hover:border-amber-400 transition-all duration-300 shadow-xl"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={nextSlide}
            aria-label="Next image"
            className="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-stone-900/80 border border-stone-700 text-white flex items-center justify-center backdrop-blur-md opacity-80 hover:opacity-100 hover:bg-amber-500 hover:text-stone-950 hover:border-amber-400 transition-all duration-300 shadow-xl"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Indicator dots */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
            {galleryItems.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === currentIndex ? "w-8 bg-amber-400" : "w-2 bg-stone-500/60 hover:bg-stone-400"
                }`}
              />
            ))}
          </div>
        </div>
      ) : (
        /* Grid View */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {galleryItems.map((item, idx) => (
            <div
              key={idx}
              onClick={() => {
                setCurrentIndex(idx);
                setViewMode("carousel");
              }}
              className="relative h-64 rounded-2xl overflow-hidden border border-stone-800 group bg-stone-950 cursor-pointer shadow-lg hover:border-amber-500/50 transition-all duration-300"
            >
              <Image
                src={item.img}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, 25vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/20 to-transparent opacity-90 group-hover:opacity-75 transition-opacity" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <Badge variant="secondary" className="font-semibold text-xs bg-stone-900/90 border border-stone-700 text-stone-200">
                  {item.title}
                </Badge>
                <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wider bg-stone-950/80 px-2 py-1 rounded">
                  {item.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
