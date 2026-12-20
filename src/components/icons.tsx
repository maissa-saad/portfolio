type IconProps = {
  className?: string;
};

export function Sparkle({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 0C12.8 7 17 11.2 24 12C17 12.8 12.8 17 12 24C11.2 17 7 12.8 0 12C7 11.2 11.2 7 12 0Z" />
    </svg>
  );
}

export function Heart({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 21s-7.5-4.6-9.6-9.2C.8 8.4 2.7 4.5 6.4 4.5c2.1 0 3.8 1.1 5.6 3.2 1.8-2.1 3.5-3.2 5.6-3.2 3.7 0 5.6 3.9 4 7.3C19.5 16.4 12 21 12 21z" />
    </svg>
  );
}

/* Five-petal flower: petals use currentColor, the center is a soft butter yellow. */
export function Flower({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      aria-hidden="true"
      className={className}
    >
      <g fill="currentColor">
        <circle cx="24" cy="11" r="9" />
        <circle cx="24" cy="11" r="9" transform="rotate(72 24 24)" />
        <circle cx="24" cy="11" r="9" transform="rotate(144 24 24)" />
        <circle cx="24" cy="11" r="9" transform="rotate(216 24 24)" />
        <circle cx="24" cy="11" r="9" transform="rotate(288 24 24)" />
      </g>
      <circle cx="24" cy="24" r="6" fill="#fff1cf" />
    </svg>
  );
}
