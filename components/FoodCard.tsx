import React from 'react';
import { MenuItem } from '../types';
import { Ornament } from './Ornament';
import { FoodIcon } from './FoodIcons';

interface FoodCardProps {
  item: MenuItem;
}

export const FoodCard: React.FC<FoodCardProps> = ({ item }) => {
  return (
    <div className="group relative w-full h-full p-6 transition-all duration-300 transform hover:-translate-y-2 hover:scale-[1.02]">
      {/* Card Background with Texture */}
      <div className="absolute inset-0 bg-royal-paper border-2 border-royal-maroon shadow-md group-hover:shadow-[0_10px_20px_rgba(99,15,15,0.3)] transition-shadow duration-300">
        {/* Inner Border */}
        <div className="absolute inset-1 border border-dashed border-royal-maroon/50 pointer-events-none"></div>
        {/* Corner Decor - Tiny Dots */}
        <div className="absolute top-2 left-2 w-2 h-2 bg-royal-maroon rounded-full"></div>
        <div className="absolute top-2 right-2 w-2 h-2 bg-royal-maroon rounded-full"></div>
        <div className="absolute bottom-2 left-2 w-2 h-2 bg-royal-maroon rounded-full"></div>
        <div className="absolute bottom-2 right-2 w-2 h-2 bg-royal-maroon rounded-full"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center h-full justify-between gap-2">
        <div className="w-full">
           {/* Food SVG Icon with Glow */}
           <div className="mt-2 mb-4 relative flex justify-center items-center">
             <div className="absolute inset-0 bg-yellow-400/20 blur-xl rounded-full scale-75 group-hover:scale-100 transition-transform duration-500"></div>
             <div className="relative z-10">
               <FoodIcon id={item.id} />
             </div>
           </div>

          {/* Header Area */}
          <div className="mb-2">
            <h3 className="font-rozha text-2xl text-royal-maroon mb-1 group-hover:text-red-700 transition-colors">
              {item.hindiName}
            </h3>
            <h4 className="font-eczar font-bold text-royal-ink uppercase tracking-wider text-sm">
              {item.englishName}
            </h4>
          </div>

          {/* Separator */}
          <div className="w-16 h-px bg-royal-maroon/30 mx-auto my-2 group-hover:w-24 transition-all duration-500"></div>

          {/* Description */}
          <p className="font-eczar text-royal-ink/80 text-sm leading-relaxed">
            {item.description}
          </p>
        </div>

        {/* Price & Veg Indicator */}
        <div className="mt-4 flex items-center justify-center gap-3 w-full">
            {item.isVegetarian && (
                <div title="Vegetarian" className="border border-green-600 p-[2px] w-5 h-5 flex items-center justify-center bg-white">
                    <div className="w-2.5 h-2.5 bg-green-600 rounded-full"></div>
                </div>
            )}
            <span className="font-rozha text-xl text-royal-maroon bg-yellow-100/50 px-3 py-1 rounded-sm border border-royal-maroon/20">
            ₹{item.price}
            </span>
        </div>
      </div>
    </div>
  );
};