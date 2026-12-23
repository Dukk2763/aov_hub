import { useEffect, useState } from 'react';

interface HeroPortraitProps {
  name: string;
  className?: string;
}

const HERO_FILE_ALIASES: Record<string, string> = {
  kilgroth: "kil'groth",
  wonderwoman: 'wonder woman',
  'diao chan': 'diaochan',
  'lu bu': 'lubu',
  'sikong zhen': 'sikong',
  'the joker': 'joker',
  brunhilda: 'celica',
  riktor: 'richter',
};

function resolveHeroFile(name: string): string {
  const key = name.trim().toLowerCase();
  return HERO_FILE_ALIASES[key] ?? key;
}

export function HeroPortrait({ name, className }: HeroPortraitProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [name]);

  const fileKey = resolveHeroFile(name);
  const src = `${import.meta.env.BASE_URL}heroes/${encodeURIComponent(fileKey)}.png`;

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
