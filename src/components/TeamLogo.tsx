import { useState, type CSSProperties } from 'react';

const REAL_LOGO_FILES: Record<string, string> = {
  SGP: '/logos/sgp.png',
  FL: '/logos/fl.png',
  FPL: '/logos/fpl.png',
  BME: '/logos/bme.png',
  VGM: '/logos/vgm.png',
  BRU: '/logos/bru.png',
  FS: '/logos/fs.png',
  BAC: '/logos/bac.png',
  MON: '/logos/bac.png',
  EA: '/logos/ea.png',
  TLN: '/logos/tln.png',
  DCG: '/logos/dcg.png',
  FW: '/logos/fw.png',
  ANK: '/logos/ank.png',
  TEN: '/logos/ten.png',
  BMG: '/logos/bmg.png',
  ONE: '/logos/one.png',
  HKA: '/logos/hka.png',
  KG: '/logos/kg.png',
  MAD: '/logos/mad.png',
  VCF: '/logos/vcf.png',
  SMG: '/logos/smg.png',
  JT: '/logos/jt.png',
  GTV: '/logos/gtv.png',
  PA: '/logos/pa.png',
  AHQ: '/logos/ahq.png',
  TXO: '/logos/txo.png',
  BRO: '/logos/bro.png',
  BOX: '/logos/box.png',
  BZ: '/logos/bz.png',
  EVOS: '/logos/evos.png',
  DEWA: '/logos/dewa.png',
  MHD: '/logos/mhd.png',
  ARC: '/logos/arc.png',
  GG: '/logos/gg.png',
  IGP: '/logos/igp.png',
  HTVC: '/logos/igp.png',
  ADN: '/logos/adn.png',
  TDC: '/logos/tdc.png',
  APR: '/logos/apr.png',
  GAM: '/logos/gam.png',
  PSG: '/logos/psg.png',
  SPN: '/logos/spn.png',
  KOG: '/logos/kog.png',
  SLX: '/logos/slx.png',
  MOP: '/logos/mop.png',
  ME: '/logos/me.png',
  OPT: '/logos/opt.png',
  OP: '/logos/opt.png',
};

interface TeamLogoProps {
  code: string;
  size?: number;
  style?: CSSProperties;
}

export function TeamLogo({ code, size = 44, style }: TeamLogoProps) {
  const normalized = code.toUpperCase().split('/')[0].trim();
  const rawLogoSrc = REAL_LOGO_FILES[normalized];
  const logoSrc = rawLogoSrc ? `${import.meta.env.BASE_URL}${rawLogoSrc.replace(/^\//, '')}` : undefined;
  const [imgFailed, setImgFailed] = useState(false);

  if (logoSrc && !imgFailed) {
    return (
      <span
        style={{
          width: size,
          height: size,
          borderRadius: Math.max(8, Math.round(size * 0.22)),
          background: 'rgba(255, 255, 255, 0.045)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: Math.max(3, Math.round(size * 0.1)),
          flexShrink: 0,
          overflow: 'hidden',
          ...style,
        }}
      >
        <img
          src={logoSrc}
          alt={`Logo ${normalized}`}
          loading="lazy"
          onError={() => setImgFailed(true)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            display: 'block',
          }}
        />
      </span>
    );
  }

  const short = normalized.slice(0, 3);
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ flexShrink: 0, ...style }}
      aria-label={`Logo đội tuyển ${short}`}
    >
      <path
        d="M32 4L54 13V33C54 47 44 55 32 60C20 55 10 47 10 33V13L32 4Z"
        fill="#141a29"
        stroke="#d9a441"
        strokeWidth="2.5"
      />
      <text
        x="32"
        y="38"
        textAnchor="middle"
        fill="#f4f6fb"
        fontFamily="Chakra Petch, sans-serif"
        fontWeight="700"
        fontSize={short.length >= 3 ? '15' : '18'}
        letterSpacing="0.04em"
      >
        {short}
      </text>
    </svg>
  );
}
