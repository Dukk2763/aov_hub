import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Flame,
  Maximize2,
  Quote,
  Trophy,
  X,
} from 'lucide-react';
import { AIC_HISTORY_CHAPTERS, AIC_HISTORY_META } from '../data/aicHistory';
import { LeagueLogo } from './LeagueLogo';
import { TeamLogo } from './TeamLogo';

export function AicHistoryGallery() {
  const [activeIdx, setActiveIdx] = useState<number>(AIC_HISTORY_CHAPTERS.length - 1);
  const [lightbox, setLightbox] = useState<{ src: string; caption: string } | null>(null);

  const chapter = AIC_HISTORY_CHAPTERS[activeIdx];

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  const handlePrev = () => {
    setActiveIdx((i) => (i === 0 ? AIC_HISTORY_CHAPTERS.length - 1 : i - 1));
  };

  const handleNext = () => {
    setActiveIdx((i) => (i === AIC_HISTORY_CHAPTERS.length - 1 ? 0 : i + 1));
  };

  return (
    <section id="aic-history" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-kicker">
              <Flame size={15} /> {AIC_HISTORY_META.seriesTag}
            </div>
            <h2 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <LeagueLogo code="AIC" size={42} />
              <span>{AIC_HISTORY_META.headline} (2017 – 2025)</span>
            </h2>
            <p className="section-subtitle">{AIC_HISTORY_META.intro}</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'flex-end' }}>
            <div className="filter-bar" aria-label="Chuyển giữa các trang lịch sử giải quốc tế">
              <Link to="/aic-history" className="filter-tab active">
                AIC (9 mùa)
              </Link>
              <Link to="/apl-history" className="filter-tab">
                APL (6 mùa)
              </Link>
              <Link to="/awc-history" className="filter-tab">
                AWC (3 mùa)
              </Link>
            </div>

            <a
              href={AIC_HISTORY_META.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
              style={{ padding: '8px 14px', fontSize: '0.8rem' }}
            >
              Xem bài gốc Cao Thủ Liên Quân <ExternalLink size={14} />
            </a>
          </div>
        </div>

        {/* Cover & Infographic Overview Pair */}
        <div className="aic-overview-pair">
          <button
            type="button"
            className="aic-poster-card"
            onClick={() =>
              setLightbox({
                src: AIC_HISTORY_META.coverImage,
                caption: '9 Nhà Vô Địch Trong Lịch Sử AIC — Kỷ niệm 10 năm Liên Quân Mobile',
              })
            }
          >
            <img src={AIC_HISTORY_META.coverImage} alt="9 Nhà Vô Địch Lịch Sử AIC Cover" loading="lazy" />
            <span className="aic-zoom-chip">
              <Maximize2 size={13} /> Ảnh bìa AIC History #9
            </span>
          </button>

          <button
            type="button"
            className="aic-poster-card"
            onClick={() =>
              setLightbox({
                src: AIC_HISTORY_META.infographicImage,
                caption: 'Infographic 9 Nhà Vô Địch AIC (2017–2025): SMG, JT, FL, MAD, BRU, VGM, TLN, BAC, FS',
              })
            }
          >
            <img
              src={AIC_HISTORY_META.infographicImage}
              alt="Infographic 9 Nhà Vô Địch AIC 2017-2025"
              loading="lazy"
            />
            <span className="aic-zoom-chip">
              <Maximize2 size={13} /> Infographic 9 Nhà Vô Địch
            </span>
          </button>
        </div>

        {/* 9-Chapter Year Selector */}
        <div className="aic-year-strip" role="tablist" aria-label="Chọn năm AIC">
          {AIC_HISTORY_CHAPTERS.map((item, idx) => (
            <button
              key={item.year}
              type="button"
              role="tab"
              aria-selected={idx === activeIdx}
              className={`aic-year-pill ${idx === activeIdx ? 'active' : ''}`}
              onClick={() => setActiveIdx(idx)}
            >
              <TeamLogo code={item.championCode} size={24} />
              <div style={{ textAlign: 'left' }}>
                <div className="font-display aic-year-num">{item.year}</div>
                <div className="aic-year-team">{item.championCode}</div>
              </div>
            </button>
          ))}
        </div>

        {/* Featured Artwork & Iconic Caster Moment */}
        <div className="aic-stage">
          <div className="aic-artwork-frame">
            <button
              type="button"
              className="aic-artwork-trigger"
              onClick={() =>
                setLightbox({
                  src: chapter.image,
                  caption: `AIC ${chapter.year}: ${chapter.title} (${chapter.matchup})`,
                })
              }
            >
              <img src={chapter.image} alt={`Tranh kỷ niệm Chung kết AIC ${chapter.year}`} />
              <span className="aic-zoom-chip">
                <Maximize2 size={13} /> Phóng to ảnh gốc
              </span>
            </button>

            <div className="aic-nav-controls">
              <button type="button" className="aic-nav-btn" aria-label="Năm trước" onClick={handlePrev}>
                <ChevronLeft size={18} />
              </button>
              <span className="font-display" style={{ fontSize: '0.84rem', color: 'var(--gold-bright)' }}>
                AIC {chapter.year} · {activeIdx + 1} / {AIC_HISTORY_CHAPTERS.length}
              </span>
              <button type="button" className="aic-nav-btn" aria-label="Năm sau" onClick={handleNext}>
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div className="aic-story-panel">
            <div className="aic-story-head">
              <span className="hof-badge AIC">AIC {chapter.year}</span>
              <span className="t-tier-pill">{chapter.region}</span>
              <span className="score-pill">{chapter.score}</span>
            </div>

            <h3 className="aic-story-title">{chapter.title}</h3>
            <div className="aic-story-sub">{chapter.subtitle}</div>

            <div className="aic-champ-bar">
              <TeamLogo code={chapter.championCode} size={36} />
              <div>
                <div style={{ fontSize: '0.72rem', color: 'var(--gold-bright)', fontWeight: 700 }}>
                  <Trophy size={12} style={{ display: 'inline', marginRight: '4px' }} />
                  NHÀ VÔ ĐỊCH AIC {chapter.year}
                </div>
                <div style={{ fontWeight: 700, fontSize: '0.98rem' }}>{chapter.matchup}</div>
              </div>
            </div>

            <blockquote className="aic-quote-box">
              <Quote size={18} color="var(--gold)" style={{ flexShrink: 0, marginTop: '2px' }} />
              <p>{chapter.casterQuote}</p>
            </blockquote>

            <div className="aic-story-body">
              {chapter.story.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
        </div>

        {/* All 9 Commemorative Artworks Quick Grid */}
        <div className="aic-thumb-grid">
          {AIC_HISTORY_CHAPTERS.map((item, idx) => (
            <button
              key={`thumb-${item.year}`}
              type="button"
              className={`aic-thumb-card ${idx === activeIdx ? 'active' : ''}`}
              onClick={() => setActiveIdx(idx)}
            >
              <img src={item.image} alt={`AIC ${item.year} — ${item.champion}`} loading="lazy" />
              <div className="aic-thumb-overlay">
                <span className="font-display aic-thumb-year">AIC {item.year}</span>
                <span className="aic-thumb-champ">{item.champion}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {lightbox && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightbox(null)}
        >
          <div className="aic-lightbox" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              aria-label="Đóng ảnh"
              onClick={() => setLightbox(null)}
            >
              <X size={20} />
            </button>
            <img src={lightbox.src} alt={lightbox.caption} />
            <div className="aic-lightbox-caption">{lightbox.caption}</div>
          </div>
        </div>
      )}
    </section>
  );
}
