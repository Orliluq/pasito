interface IconProps {
  className?: string;
  size?: number;
}

export function LightbulbIcon({ className = '', size = 24 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M9 21h6M12 3a6 6 0 00-6 6c0 2.5 1.5 4.5 3 6v2a2 2 0 002 2h2a2 2 0 002-2v-2c1.5-1.5 3-3.5 3-6a6 6 0 00-6-6z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
