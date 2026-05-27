// @ts-nocheck
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Coffee, Compass, Gift, Heart, Calendar } from "lucide-react";
import { TimelineEvent } from "../types";

interface TimelineProps {
  events: TimelineEvent[];
}

export default function Timeline({ events }: TimelineProps) {
  // Map standard icon strings to Lucide elements
  const renderIcon = (iconName: string) => {
    switch (iconName.toLowerCase()) {
      case "coffee":
      case "cafe":
      case "local_cafe":
        return <Coffee className="w-5 h-5 text-burgundy" />;
      case "plane":
      case "flight":
      case "compass":
        return <Compass className="w-5 h-5 text-burgundy" />;
      case "gift":
        return <Gift className="w-5 h-5 text-burgundy" />;
      case "heart":
      case "favorite":
        return <Heart className="w-5 h-5 text-burgundy fill-burgundy/20" />;
      default:
        return <Calendar className="w-5 h-5 text-burgundy" />;
    }
  };

  return (
    <div className="relative py-8">
      {/* Center line (only on MD large screens) */}
      <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[2px] bg-rose-blush/60 -translate-x-1/2 z-0" />

      <div className="space-y-12 md:space-y-16">
        {events.map((event, index) => {
          const isEven = index % 2 === 0;

          return (
            <div 
              key={event.id}
              className={`relative flex flex-col md:flex-row items-start md:items-center justify-between z-10 group`}
            >
              {/* Dot / Icon on timeline line */}
              <div 
                className="absolute left-6 md:left-1/2 -translate-x-1/2 w-12 h-12 bg-cream border-2 border-rose-blush rounded-full flex items-center justify-center shadow-md shadow-burgundy/5 transition-all duration-300 group-hover:scale-110 group-hover:border-burgundy z-20"
              >
                {renderIcon(event.icon)}
              </div>

              {/* Side content positioning for desktop */}
              {/* Left side content (only even items go to left on desktop) */}
              <div className={`w-full md:w-[45%] pl-16 md:pl-0 ${isEven ? "md:text-right md:pr-12" : "md:order-last md:text-left md:pl-12"}`}>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-burgundy-light/10 text-burgundy font-semibold text-xs tracking-wider rounded-full uppercase mb-3">
                  <Calendar className="w-3.5 h-3.5" />
                  {event.date}
                </div>
                
                <h3 className="text-xl sm:text-2xl font-serif font-semibold text-burgundy mb-2">
                  {event.title}
                </h3>
                
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-xl md:inline-block">
                  {event.description}
                </p>
                
                {event.tag && (
                  <span className="block mt-2 text-xs font-semibold text-rose-gold tracking-widest uppercase">
                    {event.tag}
                  </span>
                )}
              </div>

              {/* Spacer for desktop layout (the other side is empty) */}
              <div className="hidden md:block w-[45%]" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
