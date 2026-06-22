import React from 'react';
import { BookOpen, Bookmark } from 'lucide-react';

interface BookCoverProps {
  title: string;
  subtitle: string;
  colorTheme: 'red' | 'sage' | 'violet' | 'gold' | 'sky';
  size?: 'sm' | 'md' | 'lg';
  isLocked?: boolean;
}

export default function BookCover({
  title,
  subtitle,
  colorTheme,
  size = 'md',
  isLocked = false,
}: BookCoverProps) {
  // Theme sweet candy pastel maps matching our cute stickers
  const themeClasses = {
    red: {
      bg: 'from-[#FF8DA1] to-[#FF4D6D]',
      text: 'text-white',
      accent: 'bg-[#C9184A]',
      border: 'border-[#FFB3C1]/30',
      badge: 'bg-[#FFF0F2] text-[#FF4D6D]',
    },
    sage: {
      bg: 'from-[#A8D0BC] to-[#73A98F]',
      text: 'text-white',
      accent: 'bg-[#407B5E]',
      border: 'border-[#C1E3D6]/30',
      badge: 'bg-[#EEF7F2] text-[#52876D]',
    },
    violet: {
      bg: 'from-[#9F8CB6] to-[#6D5D90]',
      text: 'text-white',
      accent: 'bg-[#4A3B68]',
      border: 'border-[#E1D6ED]/30',
      badge: 'bg-[#F4EFFC] text-[#6D5D90]',
    },
    gold: {
      bg: 'from-[#FBC490] to-[#E99D50]',
      text: 'text-white',
      accent: 'bg-[#C27E33]',
      border: 'border-[#FEE6CF]/30',
      badge: 'bg-[#FFF7EF] text-[#E99D50]',
    },
    sky: {
      bg: 'from-[#99C5DC] to-[#6598B4]',
      text: 'text-white',
      accent: 'bg-[#3A6B88]',
      border: 'border-[#D1E6F0]/30',
      badge: 'bg-[#EFF6FB] text-[#6598B4]',
    },
  }[colorTheme];

  const dimensions = {
    sm: 'w-24 h-36 text-[10px]',
    md: 'w-40 h-56 text-xs',
    lg: 'w-48 h-68 text-sm',
  }[size];

  return (
    <div
      className={`relative rounded-2xl shadow-md flex flex-col justify-between overflow-hidden cursor-pointer transition-all duration-300 transform hover:-translate-y-1.5 hover:shadow-lg border-2 border-white/50 ${dimensions} bg-gradient-to-br ${themeClasses.bg} ${themeClasses.border}`}
    >
      {/* Texture Layer - cute sparkly stars */}
      <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#fff_1.5px,transparent_1.5px)] [background-size:12px_12px] pointer-events-none" />

      {/* Cute binding overlay */}
      <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-r from-black/10 via-transparent to-white/10 pointer-events-none" />

      {/* Sweet Star Overlay instead of vintage boarders */}
      <div className="absolute top-2 right-2 text-white/50 animate-heart-pulse text-xs select-none">
        ⭐
      </div>

      {/* Top Banner Details */}
      <div className="relative p-3 pt-4 z-0">
        <span className={`inline-block px-2 py-0.5 rounded-full text-[8px] font-bold tracking-wider uppercase mb-1.5 font-display shadow-xs ${themeClasses.badge}`}>
          PsLE Review 💕
        </span>
        <h3 className={`font-display font-medium leading-tight text-balance ${size === 'sm' ? 'text-xs' : 'text-sm'} ${themeClasses.text}`}>
          {title}
        </h3>
      </div>

      {/* Bottom Cover Graphic and Iconography */}
      <div className="relative p-3 flex justify-between items-end">
        <div className="flex flex-col">
          <span className={`text-[8px] font-bold tracking-wide uppercase opacity-90 font-sans ${themeClasses.text}`}>
            {subtitle}
          </span>
          <span className="text-[7px] opacity-75 font-mono mt-0.5">Vol. III</span>
        </div>
        <div className={`p-1.5 rounded-lg ${themeClasses.accent} bg-opacity-30`}>
          <BookOpen className={`w-3.5 h-3.5 ${themeClasses.text}`} />
        </div>
      </div>
    </div>
  );
}
