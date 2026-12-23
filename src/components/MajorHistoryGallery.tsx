import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Flame,
  Maximize2,
  Medal,
  Quote,
  Trophy,
  X,
} from 'lucide-react';
import type { MajorHistoryChapter, MajorHistoryMeta } from '../data/aplAwcHistory';
import { LeagueLogo } from './LeagueLogo';
import { TeamLogo } from './TeamLogo';

interface MajorHistoryGalleryProps {
  meta: MajorHistoryMeta;
  chapters: MajorHistoryChapter[];
}

export function MajorHistoryGallery({ meta, chapters }: MajorHistoryGalleryProps) {
  const [activeIdx, setActiveIdx] = useState<number>(chapters.length - 1);
  const [lightbox, setLightbox] = useState<{ src: string; caption: string } | null>(null);

  const chapter = chapters[activeIdx] || chapters[0];

  useEffect(() => {
    setActiveIdx(chapters.length - 1);
  }, [meta.code, chapters.length]);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  const handlePrev = () => {
    setActiveIdx((i) => (i === 0 ? chapters.length - 1 : i - 1));
  };

  const handleNext = () => {
    setActiveIdx((i) => (i === chapters.length - 1 ? 0 : i + 1));
  };

  return (
    <section id={`${meta.code.toLowerCase()}-history`} className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-kicker">
              <Flame size={15} /> {meta.seriesTag}
            </div>
            <h2 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <LeagueLogo code={meta.code} size={42} />
              <span>
                {meta.headline} ({meta.yearsSpan})
              </span>
            </h2>
            <p className="section-subtitle">{meta.intro}</p>
          </div>

          <div className="filter-bar" aria-label="Chuyển giữa các trang lịch sử giải quốc tế">
            <Link to="/aic-history" className="filter-tab">
              AIC (9 mùa)
            </Link>
            <Link
              to="/apl-history"
              className={`filter-tab ${meta.code === 'APL' ? 'active' : ''}`}
            >
              APL (6 mùa)
            </Link>
            <Link
              to="/awc-history"
              className={`filter-tab ${meta.code === 'AWC' ? 'active' : ''}`}
            >
              AWC &amp; TOG (4 mùa)
            </Link>
          </div>
        </div>

        {/* Year Selector */}
        <div className="aic-year-strip" role="tablist" aria-label={`Chọn năm ${meta.code}`}>
          {chapters.map((item, idx) => (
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

        {/* Featured Artwork & Iconic Moment */}
        <div className="aic-stage">
          <div className="aic-artwork-frame">
            <button
              type="button"
              className="aic-artwork-trigger"
              onClick={() =>
                setLightbox({
                  src: chapter.image,
                  caption: `${meta.code} ${chapter.year}: ${chapter.title} (${chapter.matchup})`,
                })
              }
            >
              <img src={chapter.image} alt={`Tranh kỷ niệm Chung kết ${meta.code} ${chapter.year}`} />
              <span className="aic-zoom-chip">
                <Maximize2 size={13} /> Phóng to ảnh gốc
              </span>
            </button>

            <div className="aic-nav-controls">
              <button type="button" className="aic-nav-btn" aria-label="Năm trước" onClick={handlePrev}>
                <ChevronLeft size={18} />
              </button>
              <span className="font-display" style={{ fontSize: '0.84rem', color: 'var(--gold-bright)' }}>
                {meta.code} {chapter.year} · {activeIdx + 1} / {chapters.length}
              </span>
              <button type="button" className="aic-nav-btn" aria-label="Năm sau" onClick={handleNext}>
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div className="aic-story-panel">
            <div className="aic-story-head">
              <span className={`hof-badge ${meta.code}`}>
                {meta.code} {chapter.year}
              </span>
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
                  NHÀ VÔ ĐỊCH {meta.code} {chapter.year}
                </div>
                <div style={{ fontWeight: 700, fontSize: '0.98rem' }}>{chapter.matchup}</div>
                <div
                  style={{
                    fontSize: '0.76rem',
                    color: 'var(--text-secondary)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px',
                    marginTop: '2px',
                    flexWrap: 'wrap',
                  }}
                >
                  <Medal size={12} color="var(--gold-bright)" />
                  <span>FMVP: {chapter.fmvp}</span>
                  {chapter.fmvpSkin && <span>· Skin: {chapter.fmvpSkin}</span>}
                </div>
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

        {/* All Artworks Quick Grid */}
        <div className="aic-thumb-grid">
          {chapters.map((item, idx) => (
            <button
              key={`thumb-${meta.code}-${item.year}`}
              type="button"
              className={`aic-thumb-card ${idx === activeIdx ? 'active' : ''}`}
              onClick={() => setActiveIdx(idx)}
            >
              <img src={item.image} alt={`${meta.code} ${item.year} — ${item.champion}`} loading="lazy" />
              <div className="aic-thumb-overlay">
                <span className="font-display aic-thumb-year">
                  {meta.code} {item.year}
                </span>
                <span className="aic-thumb-champ">{item.champion}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {lightbox && (
        <div
          className="modal-backdrop lightbox-backdrop"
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
