import React from 'react';
import { Star } from 'lucide-react';

const FavoriteButton = ({ isFavorite, toggleFavorite, className = '' }) => {
  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        toggleFavorite();
      }}
      className={`p-1.5 rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-accent-500 hover:bg-slate-100 dark:hover:bg-slate-800 ${className}`}
      aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
    >
      <Star 
        className={`w-5 h-5 transition-colors ${
          isFavorite ? 'fill-yellow-400 text-yellow-400' : 'text-slate-400 hover:text-slate-500 dark:text-slate-500 dark:hover:text-slate-400'
        }`} 
      />
    </button>
  );
};

export default FavoriteButton;
