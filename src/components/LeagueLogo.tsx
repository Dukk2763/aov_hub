import { useState, type CSSProperties } from 'react';

interface LeagueLogoMeta {
  file: string;
  invertOnDark?: boolean;
  fullBleed?: boolean;
}

const LEAGUE_LOGOS: Record<string, LeagueLogoMeta> = {
  AOV: { file: 'leagues/aov.jpg', fullBleed: true },
  AIC: { file: 'leagues/aic.png', invertOnDark: true },
  APL: { file: 'leagues/apl.png', invertOnDark: true },
  AOG: { file: 'leagues/aog.png' },
  RPL: { file: 'leagues/rpl.png', invertOnDark: true },
  GCS: { file: 'leagues/gcs.png' },
  ASL: { file: 'leagues/asl.png' },
  AWC: { file: 'leagues/awc.png' },
  TOG: { file: 'leagues/tog.png' },
};

interface LeagueLogoProps {
  code: string;
  size?: number;
  framed?: boolean;
  style?: CSSProperties;
}

export function LeagueLogo({ code, size = 36, framed = true, style }: LeagueLogoProps) {
  const key = code.toUpperCase().trim();
  const meta = LEAGUE_LOGOS[key];
  const [failed, setFailed] = useState(false);

  if (!meta || failed) {
    return (
      <span
        className="font-display"
        style={{
          width: size,
          height: size,
          borderRadius: Math.max(8, Math.round(size * 0.22)),
          background: 'rgba(217, 164, 65, 0.14)',
          border: '1px solid rgba(217, 164, 65, 0.35)',
          color: 'var(--gold-bright)',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 700,
          fontSize: Math.max(10, Math.round(size * 0.32)),
          flexShrink: 0,
          ...style,
        }}
      >
        {key.slice(0, 3)}
      </span>
    );
  }

  const src = `${import.meta.env.BASE_URL}${meta.file}`;

  return (
    <span
      style={{
        width: size,
        height: size,
        borderRadius: framed ? Math.max(8, Math.round(size * 0.22)) : 0,
        background: framed
          ? meta.fullBleed
            ? '#0b0e24'
            : 'rgba(255, 255, 255, 0.055)'
          : 'transparent',
        border: framed ? '1px solid rgba(255, 255, 255, 0.12)' : 'none',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: framed && !meta.fullBleed ? Math.max(3, Math.round(size * 0.12)) : 0,
        flexShrink: 0,
        overflow: 'hidden',
        ...style,
      }}
    >
      <img
        src={src}
        alt={`Logo ${key}`}
        loading="lazy"
        onError={() => setFailed(true)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: meta.fullBleed ? 'cover' : 'contain',
          display: 'block',
          filter: meta.invertOnDark
            ? 'brightness(0) invert(1) drop-shadow(0 1px 3px rgba(0, 0, 0, 0.35))'
            : undefined,
        }}
      />
    </span>
  );
}
