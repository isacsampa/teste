// @ts-nocheck
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { X, Search, Heart, ChevronLeft, ChevronRight } from "lucide-react";
import { MemoryPhoto } from "../types";

interface GalleryProps {
  photos: MemoryPhoto[];
}

export default function Gallery({ photos }: GalleryProps) {
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => {
    setActivePhotoIndex(index);
  };

  const closeLightbox = () => {
    setActivePhotoIndex(null);
  };

  const navigateNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePhotoIndex !== null) {
      setActivePhotoIndex((activePhotoIndex + 1) % photos.length);
    }
  };

  const navigatePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePhotoIndex !== null) {
      setActivePhotoIndex((activePhotoIndex - 1 + photos.length) % photos.length);
    }
  };

  return (
    <div>
      {/* Photo Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {photos.map((photo, index) => (
          <div 
            key={photo.id}
            onClick={() => openLightbox(index)}
            className="group relative bg-cream p-3 rounded-2xl tinted-shadow-md border border-rose-blush/30 cursor-pointer overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-burgundy/30"
          >
            {/* Image Container with Zoom effect */}
            <div className="relative overflow-hidden aspect-[4/3] sm:aspect-square rounded-xl bg-gray-100">
              <img 
                src={photo.url} 
                alt={photo.title}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
              />
              
              {/* Overlay with Heart Icon / Search Indicator */}
              <div className="absolute inset-0 bg-burgundy/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                <div className="w-10 h-10 bg-cream/90 rounded-full flex items-center justify-center text-burgundy shadow-md transition-transform duration-300 translate-y-4 group-hover:translate-y-0">
                  <Search className="w-5 h-5" />
                </div>
                <div className="w-10 h-10 bg-burgundy-light rounded-full flex items-center justify-center text-cream shadow-md transition-transform duration-300 translate-y-4 group-hover:translate-y-0 delay-75">
                  <Heart className="w-5 h-5 fill-cream" />
                </div>
              </div>

              {/* Tag overlay */}
              {photo.tag && (
                <span className="absolute top-3 left-3 bg-cream/90 backdrop-blur-md text-burgundy font-semibold text-[10px] tracking-wider px-2 py-1 rounded-full uppercase tinted-shadow-sm">
                  {photo.tag}
                </span>
              )}
            </div>

            {/* Title / Description info */}
            <div className="mt-3 text-center sm:text-left px-1">
              <h4 className="font-serif font-semibold text-lg text-burgundy tracking-tight">
                {photo.title}
              </h4>
              {photo.description && (
                <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                  {photo.description}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activePhotoIndex !== null && (
        <div 
          onClick={closeLightbox}
          className="fixed inset-0 bg-burgundy-dark/95 backdrop-blur-md z-999 flex flex-col items-center justify-center p-4 sm:p-6"
        >
          {/* Close button top right */}
          <button 
            onClick={closeLightbox}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 text-cream/80 hover:text-white p-2 hover:bg-cream/10 rounded-full transition-all duration-300"
            aria-label="Close Lightbox"
          >
            <X className="w-7 h-7" />
          </button>

          {/* Navigation indicators */}
          <button 
            onClick={navigatePrev}
            className="absolute left-4 p-3 bg-cream/10 hover:bg-cream/25 text-cream rounded-full transition-all duration-300 -translate-y-1/2 top-1/2 z-10"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button 
            onClick={navigateNext}
            className="absolute right-4 p-3 bg-cream/10 hover:bg-cream/25 text-cream rounded-full transition-all duration-300 -translate-y-1/2 top-1/2 z-10"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Picture and info container */}
          <div 
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl max-h-[85vh] flex flex-col items-center justify-center animate-fade-in-up"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-black border border-white/10 max-h-[70vh]">
              <img 
                src={photos[activePhotoIndex].url} 
                alt={photos[activePhotoIndex].title}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[70vh] object-contain"
              />
            </div>
            
            <div className="text-center mt-4 text-cream max-w-2xl px-4">
              <span className="text-xs font-semibold uppercase tracking-widest text-rose-blush/80">
                {photos[activePhotoIndex].tag || "Nossa Memória"}
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold mt-1 text-cream">
                {photos[activePhotoIndex].title}
              </h3>
              {photos[activePhotoIndex].description && (
                <p className="text-sm text-rose-blush/90 mt-2 font-serif italic">
                  "{photos[activePhotoIndex].description}"
                </p>
              )}
              
              <div className="mt-4 text-xs text-rose-blush/60 font-semibold uppercase tracking-widest">
                {activePhotoIndex + 1} de {photos.length} de nossas fotos favoritas
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
