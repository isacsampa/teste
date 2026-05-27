// @ts-nocheck
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Quote, Heart } from "lucide-react";

interface LetterProps {
  letterText: string;
  signature: string;
  names: { partnerA: string; partnerB: string };
}

interface FloatingHeart {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
}

export default function Letter({ letterText, signature, names }: LetterProps) {
  const [hearts, setHearts] = useState<FloatingHeart[]>([]);
  const [clickCount, setClickCount] = useState(0);

  // Trigger floating hearts starting from where the user clicks
  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const newHearts: FloatingHeart[] = Array.from({ length: 6 }).map((_, i) => ({
      id: Date.now() + Math.random() + i,
      x: x + (Math.random() * 40 - 20),
      y: y + (Math.random() * 40 - 20),
      size: Math.random() * 16 + 12,
      color: ["#570013", "#800020", "#d4a373", "#ffb3b5"][Math.floor(Math.random() * 4)],
    }));

    setHearts((prev) => [...prev, ...newHearts].slice(-40)); // limit active hearts
    setClickCount((p) => p + 1);
  };

  // Split letter text by double newlines for authentic paragraph formatting
  const paragraphs = letterText.split("\n\n").filter(Boolean);

  return (
    <div 
      onClick={handleClick}
      className="paper-bg rounded-3xl p-8 sm:p-12 md:p-16 tinted-shadow-lg border border-rose-blush/40 relative overflow-hidden cursor-pointer select-none group"
    >
      {/* Absolute Background Quote Indicator */}
      <div className="absolute top-4 left-4 text-rose-blush/20 pointer-events-none">
        <Quote className="w-48 h-48 -rotate-12 transform stroke-[0.5]" />
      </div>

      {/* Floating Hearts Layer */}
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute pointer-events-none transition-all duration-1000 ease-out"
          style={{
            left: `${heart.x}px`,
            top: `${heart.y}px`,
            transform: "translate(-50%, -50%)",
            animation: "floatUpAndFade 1.2s forwards ease-out",
          }}
        >
          <Heart 
            className="fill-current animate-pulse-slow" 
            style={{ 
              width: `${heart.size}px`, 
              height: `${heart.size}px`,
              color: heart.color 
            }} 
          />
        </div>
      ))}

      {/* Love Letter Text */}
      <div className="relative z-10 max-w-2xl mx-auto text-center space-y-6 sm:space-y-8">
        <div className="flex flex-col items-center">
          <Heart className="w-8 h-8 fill-burgundy text-burgundy animate-float mb-4" />
          <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-burgundy tracking-tight">
            Nossa Carta de Amor
          </h2>
          <p className="text-xs text-rose-gold tracking-widest uppercase mt-2 font-semibold">
            {names.partnerA} &amp; {names.partnerB}
          </p>
          <div className="h-[1px] w-16 bg-rose-blush mt-4" />
        </div>

        <div className="font-serif text-base sm:text-lg text-gray-700 leading-relaxed text-left space-y-6">
          {paragraphs.map((para, i) => (
            <p key={i} className="text-justify indent-4">
              {i === 0 ? (
                <span>
                  <span className="text-4xl sm:text-5xl font-bold font-serif text-burgundy mr-1 float-left leading-[0.8] mt-2 block select-none">
                    {para[0]}
                  </span>
                  {para.slice(1)}
                </span>
              ) : (
                para
              )}
            </p>
          ))}
        </div>

        {/* Signature */}
        <div className="pt-8 text-center">
          <div className="font-cursive text-4xl sm:text-5xl text-burgundy select-none animate-pulse-slow">
            {signature}
          </div>
          <div className="text-xs text-gray-400 font-semibold tracking-widest uppercase mt-2">
            Com Amor, Eternamente
          </div>
        </div>
      </div>

      {/* Quick guide watermark bottom */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[10px] text-gray-400 opacity-0 group-hover:opacity-70 transition-opacity pointer-events-none tracking-widest uppercase">
        Clique na carta para espalhar corações ❤️
      </div>

      {/* Styled animation injected as a scoped style tag */}
      <style>{`
        @keyframes floatUpAndFade {
          0% {
            transform: translate(-50%, -50%) scale(0.5) translateY(0);
            opacity: 1;
          }
          100% {
            transform: translate(-50%, -50%) scale(1.2) translateY(-120px) rotate(${Math.random() * 60 - 30}deg);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}
