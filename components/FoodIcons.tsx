import React from 'react';

export const FoodIcon: React.FC<{ id: string }> = ({ id }) => {
  const commonProps = {
    className: "w-24 h-24 mx-auto mb-4 drop-shadow-md transition-transform duration-300 group-hover:scale-110",
    viewBox: "0 0 100 100",
    fill: "none",
    stroke: "#630f0f",
    strokeWidth: "2",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (id) {
    case '1': // Pani Puri
      return (
        <svg {...commonProps}>
          <circle cx="30" cy="60" r="15" fill="#fdf6e3" />
          <circle cx="70" cy="60" r="15" fill="#fdf6e3" />
          <circle cx="50" cy="40" r="15" fill="#fdf6e3" />
          <path d="M50 85 C 50 95, 20 95, 20 85 L 20 75 L 80 75 L 80 85 C 80 95, 50 95, 50 85" fill="#4a7c59" stroke="none" opacity="0.8" /> {/* Bowl Base */}
          <path d="M20 75 L 80 75" />
          <path d="M40 30 L 45 35" strokeWidth="1"/> {/* Cracks */}
        </svg>
      );
    case '2': // Samosa Chaat
      return (
        <svg {...commonProps}>
           <path d="M50 20 L 80 80 L 20 80 Z" fill="#e3c099" />
           <path d="M50 20 L 50 80" strokeOpacity="0.3" />
           {/* Chutney spills */}
           <path d="M45 40 Q 30 50 35 60" stroke="#4a7c59" strokeWidth="3" />
           <path d="M55 45 Q 65 55 60 70" stroke="#b91c1c" strokeWidth="3" />
        </svg>
      );
    case '3': // Aloo Tikki
      return (
        <svg {...commonProps}>
           <ellipse cx="50" cy="60" rx="35" ry="25" fill="#e3c099" />
           <path d="M30 60 L 70 60" strokeOpacity="0.3" />
           <path d="M35 50 L 65 50" strokeOpacity="0.3" />
           <path d="M35 70 L 65 70" strokeOpacity="0.3" />
           {/* Steam */}
           <path d="M50 25 Q 60 15 50 5" stroke="#ccc" />
        </svg>
      );
    case '4': // Dahi Puri
      return (
        <svg {...commonProps}>
          <circle cx="50" cy="50" r="30" fill="#fdf6e3" />
          {/* Yogurt topping */}
          <path d="M30 40 Q 50 20 70 40" fill="#fff" stroke="none" />
          <path d="M30 40 Q 50 60 70 40" fill="#fff" stroke="none" />
          <circle cx="50" cy="35" r="2" fill="red" stroke="none"/>
          <circle cx="45" cy="45" r="2" fill="green" stroke="none"/>
        </svg>
      );
    case '5': // Amritsari Kulcha
      return (
        <svg {...commonProps}>
          <circle cx="50" cy="50" r="40" fill="#f3dcb8" />
          <circle cx="50" cy="50" r="30" strokeDasharray="4 4" opacity="0.5" />
          {/* Seeds */}
          <circle cx="40" cy="40" r="1" fill="black" stroke="none" />
          <circle cx="60" cy="35" r="1" fill="black" stroke="none" />
          <circle cx="50" cy="60" r="1" fill="black" stroke="none" />
        </svg>
      );
    case '6': // Chole Bhature
      return (
        <svg {...commonProps}>
          <ellipse cx="40" cy="50" rx="30" ry="40" fill="#fcf4e4" transform="rotate(-10 40 50)" /> {/* Bhatura */}
          <path d="M60 60 Q 70 90 95 60 Q 90 40 60 60" fill="#654321" /> {/* Chole Bowl */}
        </svg>
      );
    case '7': // Makki Di Roti
      return (
        <svg {...commonProps}>
           <circle cx="50" cy="50" r="38" fill="#F4C430" stroke="#d97706" />
           <path d="M30 50 L 70 50" stroke="#d97706" opacity="0.5" />
           <path d="M50 30 L 50 70" stroke="#d97706" opacity="0.5" />
           {/* Butter */}
           <rect x="40" y="40" width="10" height="10" fill="#fff" stroke="none" transform="rotate(15 45 45)"/>
        </svg>
      );
    case '8': // Jalebi
      return (
        <svg {...commonProps}>
          <path d="M50 50 m-25 0 a 25 25 0 1 0 50 0 a 25 25 0 1 0 -50 0" fill="none" stroke="transparent" />
          <path d="M50 50 L50 50 
                   M50 50 A 5 5 0 0 1 55 55 
                   A 10 10 0 0 1 45 65
                   A 15 15 0 0 1 35 45
                   A 20 20 0 0 1 65 30
                   A 25 25 0 0 1 75 60" 
                   stroke="#ea580c" strokeWidth="4" fill="none" />
        </svg>
      );
    case '9': // Lassi
      return (
        <svg {...commonProps}>
           <path d="M30 20 L 70 20 L 65 90 L 35 90 Z" fill="#fff" />
           <line x1="30" y1="30" x2="70" y2="30" />
           {/* Malai */}
           <path d="M32 20 Q 50 15 68 20" fill="#fdf6e3" stroke="none"/>
           {/* Straw */}
           <line x1="60" y1="20" x2="80" y2="5" strokeWidth="3" />
        </svg>
      );
    case '10': // Chai
      return (
        <svg {...commonProps}>
           <path d="M30 40 L 30 80 Q 30 90 40 90 L 60 90 Q 70 90 70 80 L 70 40 Z" fill="#92400e" />
           <path d="M70 50 Q 85 50 85 65 Q 85 80 70 80" fill="none" strokeWidth="3" />
           {/* Steam */}
           <path d="M40 30 Q 50 20 40 10" stroke="#ccc" />
           <path d="M60 30 Q 70 20 60 10" stroke="#ccc" />
        </svg>
      );
    default:
      return (
        <svg {...commonProps}>
          <circle cx="50" cy="50" r="40" />
        </svg>
      );
  }
};