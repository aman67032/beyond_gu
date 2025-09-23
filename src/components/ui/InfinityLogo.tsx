import React from "react";

export default function InfinityLogo() {
  return (
    <div className="relative w-32 h-32 mx-auto animate-floatPulse">
      <svg viewBox="0 0 200 100" className="absolute inset-0 animate-infinitySpin">
        <defs>
          <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--blue-500)" />
            <stop offset="50%" stopColor="var(--orange-500)" />
            <stop offset="100%" stopColor="var(--red-500)" />
          </linearGradient>
        </defs>
        <path
          d="M20,50 C20,20 60,20 100,50 C140,80 180,80 180,50 C180,20 140,20 100,50 C60,80 20,80 20,50 Z"
          fill="none"
          stroke="url(#grad)"
          strokeWidth="10"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}


