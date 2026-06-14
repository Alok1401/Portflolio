import React from 'react';

interface LiveProjectButtonProps {
  onClick?: () => void;
  className?: string;
}

export const LiveProjectButton: React.FC<LiveProjectButtonProps> = ({ onClick, className = "" }) => {
  return (
    <button
      onClick={onClick}
      className={`rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest 
        px-8 py-3 sm:px-10 sm:py-3.5 
        text-sm sm:text-base 
        hover:bg-[#D7E2EA]/10 transition-all duration-200 active:scale-95 cursor-pointer select-none ${className}`}
    >
      Live Project
    </button>
  );
};
