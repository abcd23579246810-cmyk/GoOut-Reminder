interface IconProps {
  name: string;
  className?: string;
  filled?: boolean;
  ariaHidden?: boolean;
}

export function Icon({ name, className = '', filled = false, ariaHidden = true }: IconProps) {
  return (
    <span
      className={`material-symbols-outlined ${filled ? 'is-filled' : ''} ${className}`}
      aria-hidden={ariaHidden}
    >
      {name}
    </span>
  );
}
