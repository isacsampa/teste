// @ts-nocheck
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { Heart } from "lucide-react";

interface CountdownProps {
  startDateStr: string; // Format: "YYYY-MM-DD" or "YYYY-MM-DDTHH:mm"
}

interface TimeDifference {
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function Countdown({ startDateStr }: CountdownProps) {
  const [elapsed, setElapsed] = useState<TimeDifference>({
    years: 0,
    months: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTime = () => {
      const now = new Date();
      // Ensure we parse the start date in the local timezone or properly parsed
      const start = new Date(startDateStr);
      
      if (isNaN(start.getTime())) {
        return;
      }

      // If the start date is in the future, count down to it. Otherwise, count up from it.
      const isFuture = start.getTime() > now.getTime();
      const firstDate = isFuture ? now : start;
      const secondDate = isFuture ? start : now;

      let years = secondDate.getFullYear() - firstDate.getFullYear();
      let months = secondDate.getMonth() - firstDate.getMonth();
      let days = secondDate.getDate() - firstDate.getDate();
      let hours = secondDate.getHours() - firstDate.getHours();
      let minutes = secondDate.getMinutes() - firstDate.getMinutes();
      let seconds = secondDate.getSeconds() - firstDate.getSeconds();

      if (seconds < 0) {
        seconds += 60;
        minutes--;
      }
      if (minutes < 0) {
        minutes += 60;
        hours--;
      }
      if (hours < 0) {
        hours += 24;
        days--;
      }
      if (days < 0) {
        // days of prior month
        const prevMonth = new Date(secondDate.getFullYear(), secondDate.getMonth(), 0);
        days += prevMonth.getDate();
        months--;
      }
      if (months < 0) {
        months += 12;
        years--;
      }

      setElapsed({ years, months, days, hours, minutes, seconds });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [startDateStr]);

  const cards = [
    { value: elapsed.years, label: elapsed.years === 1 ? "Ano" : "Anos" },
    { value: elapsed.months, label: elapsed.months === 1 ? "Mês" : "Meses" },
    { value: elapsed.days, label: elapsed.days === 1 ? "Dia" : "Dias" },
    { value: elapsed.hours, label: elapsed.hours === 1 ? "Hora" : "Horas" },
    { value: elapsed.minutes, label: elapsed.minutes === 1 ? "Minuto" : "Minutos" },
    { value: elapsed.seconds, label: elapsed.seconds === 1 ? "Segundo" : "Segundos" },
  ];

  return (
    <div className="w-full">
      <div className="flex items-center gap-2 mb-4 text-burgundy-light font-medium tracking-wide">
        <Heart className="w-4 h-4 fill-burgundy text-burgundy animate-pulse-slow" />
        <span className="text-sm font-semibold tracking-widest uppercase">Contador de Amor</span>
      </div>
      
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 sm:gap-4">
        {cards.map((card, index) => (
          <div 
            key={index}
            className="bg-cozy-pink/60 backdrop-blur-xs tinted-shadow-md rounded-2xl p-3 sm:p-4 border border-rose-blush/40 flex flex-col items-center justify-center transition-all duration-300 hover:shadow-lg hover:border-rose-blush group"
          >
            <span className="text-3xl sm:text-4xl font-serif font-bold text-burgundy tracking-tight transition-transform duration-300 group-hover:scale-110">
              {String(card.value).padStart(2, "0")}
            </span>
            <span className="text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-widest mt-1 sm:mt-2 text-center">
              {card.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
