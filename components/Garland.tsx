import React from 'react';

export const Garland: React.FC = () => {
  return (
    <div className="absolute top-0 left-0 w-full z-20 h-32 pointer-events-none overflow-hidden">
      {/* 
        Toran Pattern: 
        Repeated horizontal pattern of mango leaves and marigolds.
        Increased density and size.
      */}
      <div className="flex w-[120%] -ml-[10%] justify-center items-start">
        {Array.from({ length: 24 }).map((_, i) => (
          <div 
            key={i} 
            className="relative -ml-6 first:ml-0 animate-sway origin-top"
            style={{ 
              animationDelay: `${i * 0.15}s`,
              animationDuration: `3.5s`,
              zIndex: i % 2 === 0 ? 10 : 5 // Layering for depth
            }}
          >
            <svg width="100" height="120" viewBox="0 0 80 100" className="drop-shadow-lg filter saturate-150">
              {/* String */}
              <path d="M0,0 Q40,10 80,0" fill="none" stroke="#5d4037" strokeWidth="4" />
              
              {/* Mango Leaf (Ashoka Leaf) */}
              <path d="M10,0 Q40,90 70,0 Z" fill={i % 2 === 0 ? "#2e5c3e" : "#4a7c59"} /> {/* Alternating Green shades */}
              <path d="M10,0 Q40,90 70,0 Z" fill="none" stroke="#1a3322" strokeWidth="1" opacity="0.3"/>
              
              {/* Leaf Vein */}
              <path d="M40,0 L40,65" stroke="#1a3322" strokeWidth="1" opacity="0.3" />

              {/* Marigold Flower Cluster hanging in front */}
              <g transform="translate(40, 25)">
                {/* Main Flower */}
                <circle r="14" fill={i % 3 === 0 ? "#FF4500" : "#FF8C00"} /> {/* Red-Orange / Dark Orange */}
                <circle r="11" fill={i % 3 === 0 ? "#FF8C00" : "#FFA500"} /> {/* Dark Orange / Orange */}
                <circle r="7" fill={i % 3 === 0 ? "#FFA500" : "#FFD700"} />  {/* Orange / Yellow */}
                
                {/* Small dangles */}
                <line x1="0" y1="14" x2="0" y2="35" stroke="#e65100" strokeWidth="2" />
                <circle cx="0" cy="35" r="4" fill="#FFD700" />
                <circle cx="0" cy="42" r="2" fill="#FF4500" />
              </g>
            </svg>
          </div>
        ))}
      </div>
    </div>
  );
};