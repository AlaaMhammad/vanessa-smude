export function VanessaLogo({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#db2777" />
          <stop offset="100%" stopColor="#9333ea" />
        </linearGradient>
      </defs>
      
      {/* Simple V Letter */}
      <path 
        d="M 60 60 L 100 140 L 140 60" 
        stroke="url(#logoGradient)" 
        strokeWidth="8" 
        strokeLinecap="round" 
        strokeLinejoin="round"
        fill="none"
      />
      
      {/* Minimalist crown accent */}
      <path 
        d="M 85 50 L 100 45 L 115 50" 
        stroke="url(#logoGradient)" 
        strokeWidth="3" 
        strokeLinecap="round" 
        fill="none"
      />
    </svg>
  );
}
