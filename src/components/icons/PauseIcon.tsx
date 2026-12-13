interface IconProps {
  className?: string;
  size?: number;
}

export function PauseIcon({ className = '', size = 24 }: IconProps) {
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
      <rect
        x="6"
        y="4"
        width="4"
        height="16"
        rx="1"
        fill="currentColor"
      />
      <rect
        x="14"
        y="4"
        width="4"
        height="16"
        rx="1"
        fill="currentColor"
      />
    </svg>
  );
}
