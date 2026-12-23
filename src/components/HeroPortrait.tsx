import { useState } from 'react';

interface HeroPortraitProps {
  name: string;
  className?: string;
}

export function HeroPortrait({ name, className }: HeroPortraitProps) {
  const [failed, setFailed] = useState(false);
  const src = `${import.meta.env.BASE_URL}heroes/${name.toLowerCase()}.png`;

  if (failed) {
    const initials = name
      .split(/\s+/)
      .map((w) => w[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
    return (
      <div className={`hero-fallback ${className || ''}`} aria-label={name}>
        <span className="font-display">{initials}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      loading="lazy"
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
