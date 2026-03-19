type TronLogoProps = {
  className?: string;
};

export function TronLogo({ className = "w-8 h-8" }: TronLogoProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="tronGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF060A" />
          <stop offset="100%" stopColor="#CC0508" />
        </linearGradient>
      </defs>

      {/* Outer hexagon */}
      <path
        d="M50 10 L90 35 L90 65 L50 90 L10 65 L10 35 Z"
        fill="#fff"
        opacity={0.2}
      />

      {/* Border */}
      <path
        d="M50 10 L90 35 L90 65 L50 90 L10 65 L10 35 Z"
        stroke="#fff"
        strokeWidth={2}
        fill="none"
      />

      {/* Inner diamond */}
      <path
        d="M50 30 L70 50 L50 70 L30 50 Z"
        fill="#fff"
      />
    </svg>
  );
}