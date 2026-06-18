import React from 'react';

interface OrnamentProps {
  type: 'corner-tl' | 'corner-tr' | 'corner-bl' | 'corner-br' | 'divider' | 'mandala';
  className?: string;
}

export const Ornament: React.FC<OrnamentProps> = ({ type, className = '' }) => {
  const color = "currentColor"; // Inherits text color (usually maroon)

  if (type === 'mandala') {
    return (
      <svg className={`w-24 h-24 ${className}`} viewBox="0 0 100 100" fill="none" stroke={color} strokeWidth="1.5">
        <circle cx="50" cy="50" r="45" strokeDasharray="4 2" />
        <circle cx="50" cy="50" r="35" />
        <circle cx="50" cy="50" r="10" />
        <path d="M50 15 L50 85 M15 50 L85 50 M25 25 L75 75 M75 25 L25 75" strokeWidth="0.5" />
        <path d="M50 5 L55 15 H45 Z" fill={color} />
        <path d="M50 95 L55 85 H45 Z" fill={color} />
        <path d="M5 50 L15 55 V45 Z" fill={color} />
        <path d="M95 50 L85 55 V45 Z" fill={color} />
      </svg>
    );
  }

  if (type === 'divider') {
    return (
      <svg className={`w-full h-8 ${className}`} preserveAspectRatio="none" viewBox="0 0 200 20" fill="none" stroke={color}>
         <path d="M0,10 Q50,0 100,10 T200,10" strokeWidth="2" />
         <circle cx="100" cy="10" r="4" fill={color} />
         <circle cx="50" cy="5" r="2" fill={color} />
         <circle cx="150" cy="15" r="2" fill={color} />
      </svg>
    );
  }

  // Corners
  const paths = {
    'corner-tl': "M2,50 L2,2 Q2,2 50,2 M10,50 L10,10 L50,10",
    'corner-tr': "M98,50 L98,2 Q98,2 50,2 M90,50 L90,10 L50,10",
    'corner-bl': "M2,0 L2,48 Q2,48 50,48 M10,0 L10,40 L50,40",
    'corner-br': "M98,0 L98,48 Q98,48 50,48 M90,0 L90,40 L50,40",
  };

  return (
    <svg className={`w-16 h-16 absolute ${className}`} viewBox="0 0 100 50" fill="none" stroke={color} strokeWidth="3">
      <path d={paths[type]} />
    </svg>
  );
};