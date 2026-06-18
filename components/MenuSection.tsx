import React, { useEffect, useRef, useState } from 'react';
import { MenuCategory } from '../types';
import { FoodCard } from './FoodCard';
import { Ornament } from './Ornament';

interface MenuSectionProps {
  category: MenuCategory;
}

export const MenuSection: React.FC<MenuSectionProps> = ({ category }) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // Only animate once
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div 
      ref={sectionRef} 
      className={`my-16 relative transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}
    >
      {/* Section Header */}
      <div className="flex items-center justify-center gap-4 mb-10">
        <Ornament type="mandala" className="w-8 h-8 text-royal-maroon animate-spin-slow hidden md:block" />
        <div className="text-center">
          <h2 className="font-rozha text-3xl md:text-5xl text-royal-maroon mb-1 drop-shadow-sm">
            {category.titleHindi}
          </h2>
          <p className="font-eczar font-bold text-lg text-royal-ink tracking-[0.2em] uppercase">
            {category.titleEnglish}
          </p>
        </div>
        <Ornament type="mandala" className="w-8 h-8 text-royal-maroon animate-spin-slow hidden md:block" />
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-4 md:px-0">
        {category.items.map((item, index) => (
          <div 
            key={item.id} 
            className={`transition-all duration-700`}
            style={{ 
              transitionDelay: isVisible ? `${index * 150}ms` : '0ms',
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(20px)'
            }}
          >
            <FoodCard item={item} />
          </div>
        ))}
      </div>

      {/* Divider */}
      <div className="mt-16 opacity-50 text-royal-maroon">
         <Ornament type="divider" />
      </div>
    </div>
  );
};