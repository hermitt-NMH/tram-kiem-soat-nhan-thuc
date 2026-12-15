import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  EyeOff,
  FileWarning,
  Film,
  Play,
  Rewind,
  RotateCcw,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import { projectMeta, teamMembers } from '../data/teamData';
import {
  actionFrameworkSteps,
  ignoranceLayers,
  rootCauses,
  surveyDataset,
} from '../data/researchData';
import { evidenceItems, filmChapters, toVideoEmbedUrl } from '../data/evidenceData';
import { SmartAsset } from './SmartAsset';
import type { RouteKey } from './Header';
import '../styles/museum-deck.css';

interface PresentationDeckProps {
  onClose: () => void;
  onJumpToRoute: (route: RouteKey) => void;
}

const SLIDE_TITLES = [
  'Đặt vấn đề & Đội ngũ',
  'Khảo sát & Vox-pop',
  '3 tầng Ignorance',
  'Nguyên nhân tâm lý – xã hội',
  '6 Vật chứng & Tua ngược',
  'Video AI & Poster',
  'Giải pháp & Thông điệp kết',
];

export const PresentationDeck: React.FC<PresentationDeckProps> = ({
  onClose,
  onJumpToRoute,
}) => {
  const [slideIndex, setSlideIndex] = useState(0);
  const [navDirection, setNavDirection] = useState<'initial' | 'next' | 'prev'>('initial');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [showInlineVideo, setShowInlineVideo] = useState(false);

  const slideVideoEmbedUrl = toVideoEmbedUrl(projectMeta.links.youtubeVideoUrl);

  const [activeEvIndex, setActiveEvIndex] = useState(0);
  const [deckRewoundMap, setDeckRewoundMap] = useState<Record<string, boolean>>({});
  const [deckInteractedMap, setDeckInteractedMap] = useState<Record<string, boolean>>({});
  const [deckPulse, setDeckPulse] = useState<'rewind' | 'blind' | undefined>(undefined);

  const deckBodyRef = useRef<HTMLDivElement | null>(null);
  const pulseTimerRef = useRef<number | null>(null);

  const totalSlides = SLIDE_TITLES.length;
  const currentEv = evidenceItems[activeEvIndex];
  const isCurrentEvRewound = Boolean(deckRewoundMap[currentEv.id]);
  const hasCurrentEvInteracted = Boolean(deckInteractedMap[currentEv.id]);

  const clearPulseTimer = useCallback(() => {
    if (pulseTimerRef.current !== null) {
      window.clearTimeout(pulseTimerRef.current);
      pulseTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearPulseTimer();
  }, [clearPulseTimer]);

  const goToSlide = useCallback(
    (targetIndex: number) => {
      const clamped = Math.max(0, Math.min(totalSlides - 1, targetIndex));
      setSlideIndex((prev) => {
        if (clamped === prev) return prev;
        setNavDirection(clamped > prev ? 'next' : 'prev');
        return clamped;
      });
      setDrawerOpen(false);
      setShowInlineVideo(false);
      if (deckBodyRef.current) {
        deckBodyRef.current.scrollTop = 0;
      }
    },
    [totalSlides]
  );

  const setEvidenceRewindState = useCallback(
    (evId: string, targetState: boolean) => {
      setDeckRewoundMap((prev) => {
        const current = Boolean(prev[evId]);
        if (current === targetState) return prev;
        clearPulseTimer();
        setDeckInteractedMap((im) => ({ ...im, [evId]: true }));
        setDeckPulse(targetState ? 'rewind' : 'blind');
        pulseTimerRef.current = window.setTimeout(() => {
          setDeckPulse(undefined);
          pulseTimerRef.current = null;
        }, 340);
        return { ...prev, [evId]: targetState };
      });
    },
    [clearPulseTimer]
  );

  const toggleCurrentEvidenceRewind = useCallback(() => {
    const evId = evidenceItems[activeEvIndex].id;
    setDeckRewoundMap((prev) => {
      const nextState = !Boolean(prev[evId]);
      clearPulseTimer();
      setDeckInteractedMap((im) => ({ ...im, [evId]: true }));
      setDeckPulse(nextState ? 'rewind' : 'blind');
      pulseTimerRef.current = window.setTimeout(() => {
        setDeckPulse(undefined);
        pulseTimerRef.current = null;
      }, 340);
      return { ...prev, [evId]: nextState };
    });
  }, [activeEvIndex, clearPulseTimer]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTextField =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if (e.key === 'Escape') {
        if (drawerOpen) {
          setDrawerOpen(false);
        } else {
          onClose();
        }
        return;
      }

      if (isTextField || e.ctrlKey || e.metaKey || e.altKey) return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        goToSlide(slideIndex + 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        goToSlide(slideIndex - 1);
      } else if ((e.key === 'r' || e.key === 'R') && slideIndex === 4) {
        e.preventDefault();
        toggleCurrentEvidenceRewind();
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [drawerOpen, goToSlide, onClose, slideIndex, toggleCurrentEvidenceRewind]);

  const progressRatio = (slideIndex + 1) / totalSlides;

  return (
    <div
      className="deck-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Chế độ trình chiếu báo cáo đồ án"
    >
      {/* Top Control Bar + Linear Station Progress Track (01–07) */}
      <div className="mk-deck-topbar-wrap">
        <div className="deck-topbar mk-deck-topbar">
          <div className="mk-deck-topbar-left">
            <span className="mk-deck-station-code">
              TRẠM 0{slideIndex + 1} / 0{totalSlides}
            </span>
            <strong className="mk-deck-station-title">{SLIDE_TITLES[slideIndex]}</strong>
          </div>

          <div className="mk-deck-topbar-right">
            <span className="mk-deck-shortcut-hint">
              {slideIndex === 4 ? (
                <>
                  <span>Phím</span>
                  <kbd className="mk-kbd">R</kbd>
                  <span>Tua ngược ·</span>
                  <kbd className="mk-kbd">←</kbd>
                  <kbd className="mk-kbd">→</kbd>
                  <span>chuyển trạm</span>
                </>
              ) : (
                <>
                  <span>Dùng</span>
                  <kbd className="mk-kbd">←</kbd>
                  <kbd className="mk-kbd">→</kbd>
                  <span>để chuyển trạm</span>
                </>
              )}
            </span>
            <button
              type="button"
              className="btn btn--secondary btn--compact mk-deck-close-btn"
              onClick={onClose}
              aria-label="Thoát trình chiếu"
            >
              <X size={16} aria-hidden="true" />
              <span className="mk-deck-close-label">Thoát trình chiếu (Esc)</span>
            </button>
          </div>
        </div>

        <div
          className="mk-deck-progress-track"
          role="progressbar"
          aria-label="Tiến độ trạm trình chiếu"
          aria-valuemin={1}
          aria-valuemax={totalSlides}
          aria-valuenow={slideIndex + 1}
        >
          <div
            className="mk-deck-progress-fill"
            style={{ transform: `scaleX(${progressRatio})` }}
          />
          <div className="mk-deck-progress-notches" aria-hidden="true">
            {SLIDE_TITLES.slice(0, -1).map((title, idx) => (
              <span
                key={title}
                className="mk-deck-progress-notch"
                style={{ left: `${((idx + 1) / totalSlides) * 100}%` }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Main Slide Canvas with Directional Glide Choreography */}
      <div className="deck-body mk-deck-body" ref={deckBodyRef}>
        <div
          key={slideIndex}
          className={[
            'deck-slide',
            'mk-slide-stage',
            navDirection === 'next' ? 'mk-slide-stage--next' : '',
            navDirection === 'prev' ? 'mk-slide-stage--prev' : '',
          ]
            .filter(Boolean)
            .join(' ')}
        >
          {/* SLIDE 1: Opening & Team */}
          {slideIndex === 0 && (
            <div style={{ display: 'grid', gap: '28px' }}>
              <div>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '12px' }}>
                  <span className="meta-pill meta-pill--accent">{projectMeta.topicCode}</span>
                  <span className="meta-pill">Nhóm {projectMeta.teamName} (8 thành viên)</span>
                  <span className="meta-pill">Video AI + Đồ họa · 8 thành viên lồng tiếng</span>
                </div>
                <h2 style={{ fontSize: 'clamp(2rem, 3.8vw, 3.1rem)', marginBottom: '12px' }}>
                  {projectMeta.topicTitleEn}
                </h2>
                <p style={{ fontSize: '1.22rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                  Tác phẩm Video AI & Lồng tiếng: {projectMeta.filmTitle} ({projectMeta.filmSetting})
                </p>
              </div>

              <div
                className="surface-card"
                style={{ borderColor: 'var(--accent-primary)', backgroundColor: '#F3F8F9' }}
              >
                <p style={{ fontSize: '1.22rem', fontWeight: 600, maxWidth: 'none' }}>
                  “{projectMeta.openingHook}”
                </p>
              </div>

              <div className="card-grid-4">
                {teamMembers.map((m) => (
                  <div
                    key={m.id}
                    className="lit-panel"
                    style={{
                      backgroundColor: m.isLeader ? '#EDF6F8' : 'var(--bg-card)',
                      borderColor: m.isLeader ? 'var(--accent-primary)' : undefined,
                    }}
                  >
                    <div
                      className="mono"
                      style={{ fontSize: '0.78rem', color: 'var(--accent-primary)', fontWeight: 700 }}
                    >
                      MSSV {m.studentId}
                      {m.isLeader ? ' · Nhóm trưởng ★' : ''}
                    </div>
                    <div style={{ fontWeight: 700, fontSize: '0.96rem', marginTop: '3px' }}>
                      {m.fullName}
                    </div>
                    <div
                      style={{
                        fontSize: '0.82rem',
                        color: 'var(--text-secondary)',
                        marginTop: '2px',
                      }}
                    >
                      {m.filmRole}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SLIDE 2: Survey & Vox-pop */}
          {slideIndex === 1 && (
            <div style={{ display: 'grid', gap: '24px' }}>
              <div>
                <h2>Thực trạng từ Khảo sát & Phóng sự Vox-pop sinh viên</h2>
                <p className="section-lead">
                  {surveyDataset.isPendingOfficialNumbers
                    ? 'Khung biểu đồ trình chiếu (sẵn sàng cập nhật số liệu Google Forms chính thức của nhóm):'
                    : `Khảo sát thực tế (${surveyDataset.sampleSizeLabel}):`}
                </p>
              </div>

              <div className="card-grid-2">
                <div className="surface-card">
                  <h3>Tỷ lệ gặp bẫy nhận thức trong học tập & đời sống</h3>
                  <div className="survey-bar-list">
                    {surveyDataset.indicators.map((ind) => (
                      <div key={ind.id} className="survey-bar-item">
                        <div className="survey-bar-head">
                          <span style={{ fontWeight: 600 }}>{ind.questionTopic}</span>
                          <span
                            className="mono"
                            style={{
                              fontWeight: 800,
                              fontSize: '1.2rem',
                              color: 'var(--accent-primary)',
                            }}
                          >
                            {ind.percentage}%
                          </span>
                        </div>
                        <div className="survey-bar-track">
                          <div className="survey-bar-fill" style={{ width: `${ind.percentage}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="surface-card">
                  <h3>5 Phát hiện trọng tâm từ Khảo sát (N = 33)</h3>
                  <div style={{ display: 'grid', gap: '10px' }}>
                    {surveyDataset.keyFindings.slice(0, 4).map((f) => (
                      <div key={f.id} className="lit-panel" style={{ padding: '12px 14px' }}>
                        <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                          <span className="mono" style={{ fontWeight: 800, color: 'var(--state-blind-ink)', fontSize: '1.05rem' }}>
                            {f.metric}
                          </span>
                          <strong style={{ fontSize: '0.94rem', color: 'var(--text-primary)' }}>
                            {f.title}
                          </strong>
                        </div>
                        <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '4px', marginBottom: 0 }}>
                          {f.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SLIDE 3: 3 Layers of Ignorance */}
          {slideIndex === 2 && (
            <div style={{ display: 'grid', gap: '24px' }}>
              <div>
                <h2>Cơ sở lý thuyết: 3 Tầng Nhận thức của Ignorance</h2>
                <p className="section-lead">
                  Ignorance không chỉ là thiếu thông tin, mà là thái độ ứng xử của mỗi người trước sự thật.
                </p>
              </div>

              <div className="card-grid-3">
                {ignoranceLayers.map((layer) => (
                  <div key={layer.id} className="surface-card">
                    <span
                      className={`status-badge status-badge--${layer.tone}`}
                      style={{ alignSelf: 'flex-start' }}
                    >
                      {layer.vietnameseTerm}
                    </span>
                    <h3 style={{ fontSize: '1.45rem' }}>{layer.englishTerm}</h3>
                    <p style={{ fontSize: '1.02rem', fontWeight: 600 }}>{layer.attitudeCore}</p>
                    <div className="lit-panel" style={{ marginTop: 'auto' }}>
                      <strong style={{ display: 'block', marginBottom: '4px' }}>
                        Dẫn chứng: {layer.historicalCase.title} ({layer.historicalCase.period})
                      </strong>
                      <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)' }}>
                        {layer.historicalCase.takeaway}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SLIDE 4: Internal & External Root Causes */}
          {slideIndex === 3 && (
            <div style={{ display: 'grid', gap: '24px' }}>
              <div>
                <h2>Giải phẫu Nguyên nhân: Vì sao chúng ta sập bẫy mù quáng?</h2>
              </div>

              <div className="card-grid-2">
                <div className="surface-card">
                  <h3 style={{ color: 'var(--accent-primary)', fontSize: '1.35rem' }}>
                    Bên trong: Lối tắt nhận thức của bộ não
                  </h3>
                  {rootCauses
                    .filter((c) => c.group === 'internal')
                    .map((item) => (
                      <div key={item.id} className="lit-panel">
                        <strong>{item.name}</strong>
                        <p
                          style={{
                            fontSize: '0.98rem',
                            color: 'var(--text-secondary)',
                            marginTop: '4px',
                          }}
                        >
                          {item.mechanism}
                        </p>
                      </div>
                    ))}
                </div>

                <div className="surface-card">
                  <h3 style={{ color: 'var(--state-blind-ink)', fontSize: '1.35rem' }}>
                    Bên ngoài: Thuật toán & Áp lực đám đông
                  </h3>
                  {rootCauses
                    .filter((c) => c.group === 'external')
                    .map((item) => (
                      <div key={item.id} className="lit-panel">
                        <strong>{item.name}</strong>
                        <p
                          style={{
                            fontSize: '0.98rem',
                            color: 'var(--text-secondary)',
                            marginTop: '4px',
                          }}
                        >
                          {item.mechanism}
                        </p>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          )}

          {/* SLIDE 5: Interactive 6 Evidence Spotlight with Shared Tape-Rewind Delight & R Shortcut */}
          {slideIndex === 4 && (
            <div style={{ display: 'grid', gap: '20px' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '12px',
                }}
              >
                <h2 style={{ margin: 0 }}>Đối chiếu trực tiếp 6 Vật chứng trong Video AI</h2>
                <div
                  className="mk-deck-ev-tabs"
                  role="tablist"
                  aria-label="Chọn vật chứng trình chiếu"
                >
                  {evidenceItems.map((ev, idx) => {
                    const isSelected = activeEvIndex === idx;
                    const evDone = Boolean(deckRewoundMap[ev.id]);
                    return (
                      <button
                        key={ev.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        className={`mk-deck-ev-tab ${isSelected ? 'mk-deck-ev-tab--active' : ''}`}
                        onClick={() => {
                          clearPulseTimer();
                          setDeckPulse(undefined);
                          setActiveEvIndex(idx);
                        }}
                      >
                        <span>{ev.code}</span>
                        {evDone && <span className="mk-deck-ev-dot" aria-hidden="true" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <article
                className={[
                  'mk-evidence-card',
                  isCurrentEvRewound ? 'mk-evidence-card--rewound' : 'mk-evidence-card--blind',
                  deckPulse === 'rewind' ? 'mk-evidence-card--pulse-rewind' : '',
                  deckPulse === 'blind' ? 'mk-evidence-card--pulse-blind' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                <div className="mk-deck-rewind-header">
                  <div style={{ flex: '1 1 320px' }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: '8px',
                        marginBottom: '10px',
                      }}
                    >
                      <span className="evidence-code">{currentEv.code}</span>
                      <span className="meta-pill">{currentEv.dossierLabel}</span>
                      <span className={`status-badge status-badge--${currentEv.ignoranceType}`}>
                        {currentEv.ignoranceName}
                      </span>
                      <span
                        className={[
                          'mk-state-chip',
                          isCurrentEvRewound ? 'mk-state-chip--rewound' : 'mk-state-chip--blind',
                          deckPulse === 'rewind' ? 'mk-state-chip--sweep-rewind' : '',
                          deckPulse === 'blind' ? 'mk-state-chip--sweep-blind' : '',
                        ]
                          .filter(Boolean)
                          .join(' ')}
                      >
                        {isCurrentEvRewound ? 'Đã tua ngược' : 'Đang niêm phong'}
                      </span>
                    </div>

                    <h3 style={{ fontSize: 'clamp(1.35rem, 2.2vw, 1.7rem)', marginBottom: '4px' }}>
                      Vật chứng {currentEv.number}: {currentEv.title}
                    </h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', margin: 0 }}>
                      {currentEv.subtitle}
                    </p>
                  </div>

                  <div className="mk-deck-rewind-control-col">
                    <div
                      className={[
                        'mk-rewind-switch',
                        isCurrentEvRewound ? 'mk-rewind-switch--rewound' : '',
                        deckPulse === 'rewind' ? 'mk-rewind-switch--pulse-rewind' : '',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                      role="group"
                      aria-label={`Chế độ Tua Ngược cho ${currentEv.title}`}
                    >
                      <span className="mk-rewind-thumb" aria-hidden="true" />
                      <button
                        type="button"
                        className={`mk-rewind-option ${
                          !isCurrentEvRewound ? 'mk-rewind-option--blind-active' : ''
                        }`}
                        aria-pressed={!isCurrentEvRewound}
                        onClick={() => setEvidenceRewindState(currentEv.id, false)}
                      >
                        <EyeOff size={16} className="mk-rewind-icon" aria-hidden="true" />
                        <span>Lựa chọn ban đầu (Part 1)</span>
                      </button>
                      <button
                        type="button"
                        className={`mk-rewind-option ${
                          isCurrentEvRewound ? 'mk-rewind-option--rewind-active' : ''
                        }`}
                        aria-pressed={isCurrentEvRewound}
                        onClick={() => setEvidenceRewindState(currentEv.id, true)}
                      >
                        <RotateCcw
                          size={16}
                          className="mk-rewind-icon mk-rewind-icon--ccw"
                          aria-hidden="true"
                        />
                        <span>Sau khi Tua Ngược (Part 3)</span>
                      </button>
                    </div>

                    <span className="mk-deck-r-hint">
                      <span>Nhấn phím</span>
                      <kbd className="mk-kbd mk-kbd--light">R</kbd>
                      <span>để kích hoạt Tua Ngược Quyết Định nhanh</span>
                    </span>
                  </div>
                </div>

                {/* Archival Tape-Rewind Timecode Strip */}
                <div
                  className={[
                    'mk-timecode-strip',
                    isCurrentEvRewound
                      ? 'mk-timecode-strip--rewound'
                      : 'mk-timecode-strip--blind',
                    deckPulse === 'rewind' ? 'mk-timecode-strip--pulse-rewind' : '',
                    deckPulse === 'blind' ? 'mk-timecode-strip--pulse-blind' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  aria-hidden="true"
                >
                  <span
                    className={`mk-timecode-label ${
                      !isCurrentEvRewound
                        ? 'mk-timecode-label--blind-on'
                        : 'mk-timecode-label--off'
                    }`}
                  >
                    PART 1 · NIÊM PHONG
                  </span>
                  <span className="mk-timecode-center">
                    <Rewind size={15} aria-hidden="true" />
                  </span>
                  <span
                    className={`mk-timecode-label ${
                      isCurrentEvRewound
                        ? 'mk-timecode-label--rewind-on'
                        : 'mk-timecode-label--off'
                    }`}
                  >
                    TUA NGƯỢC · PART 3
                  </span>
                </div>

                {!isCurrentEvRewound ? (
                  <div
                    key={`${currentEv.id}-deck-blind`}
                    className={`mk-dialogue-panel mk-dialogue-panel--blind ${
                      hasCurrentEvInteracted ? 'mk-dialogue-panel--enter-blind' : ''
                    }`}
                    style={{ padding: '20px' }}
                  >
                    <strong style={{ color: 'var(--state-blind-ink)', fontSize: '1.08rem' }}>
                      [Part 1 — Lựa chọn ban đầu] {currentEv.blindState.behaviorSummary}
                    </strong>
                    {currentEv.blindState.dialogueExcerpt.map((d, i) => (
                      <p key={i} style={{ fontSize: '1.08rem', margin: 0, maxWidth: 'none' }}>
                        <strong>{d.speaker}:</strong> “{d.line}”
                      </p>
                    ))}
                    <div
                      className="mk-verdict-divider"
                      style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}
                    >
                      <FileWarning
                        size={18}
                        color="var(--state-blind-ink)"
                        style={{ flexShrink: 0, marginTop: '3px' }}
                        aria-hidden="true"
                      />
                      <p
                        style={{
                          fontWeight: 700,
                          color: 'var(--state-blind-ink)',
                          margin: 0,
                          fontSize: '1.02rem',
                          maxWidth: 'none',
                        }}
                      >
                        Phán quyết {currentEv.blindState.keeperSpeaker}:{' '}
                        {currentEv.blindState.keeperVerdict}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div
                    key={`${currentEv.id}-deck-rewind`}
                    className={`mk-dialogue-panel mk-dialogue-panel--rewind ${
                      hasCurrentEvInteracted ? 'mk-dialogue-panel--enter-rewind' : ''
                    }`}
                    style={{ padding: '20px' }}
                  >
                    <strong style={{ color: 'var(--state-rewind-ink)', fontSize: '1.08rem' }}>
                      [Part 3 — Đảo ngược ưu tiên] {currentEv.rewindState.priorityShift}
                    </strong>
                    {currentEv.rewindState.rewoundDialogue.map((d, i) => (
                      <p key={i} style={{ fontSize: '1.08rem', margin: 0, maxWidth: 'none' }}>
                        <strong>{d.speaker}:</strong> “{d.line}”
                      </p>
                    ))}
                    <div className="mk-outcome-divider">
                      <ShieldCheck
                        size={20}
                        style={{ flexShrink: 0, marginTop: '2px' }}
                        aria-hidden="true"
                      />
                      <span style={{ fontSize: '1.04rem' }}>
                        Kết quả sau khi nâng cấp nhận thức: {currentEv.rewindState.outcome}
                      </span>
                    </div>
                  </div>
                )}
              </article>
            </div>
          )}

          {/* SLIDE 6: Film Structure & Poster */}
          {slideIndex === 5 && (
            <div style={{ display: 'grid', gap: '24px' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '12px',
                }}
              >
                <div>
                  <h2 style={{ marginBottom: '4px' }}>Sản phẩm Nhóm: Video dựng AI & Poster</h2>
                  <p className="section-lead">{projectMeta.filmVersion}</p>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '10px' }}>
                    <span className="meta-pill meta-pill--accent">
                      Video dựng hoàn toàn bằng công cụ AI + Motion Graphic
                    </span>
                    <span className="meta-pill">8 thành viên trực tiếp thu âm & lồng tiếng</span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  {slideVideoEmbedUrl && (
                    <button
                      type="button"
                      className={showInlineVideo ? 'btn btn--secondary' : 'btn btn--primary'}
                      onClick={() => setShowInlineVideo((prev) => !prev)}
                    >
                      <Play size={18} aria-hidden="true" />
                      {showInlineVideo ? 'Quay lại Poster & 4 hồi' : 'Phát Video ngay trong Slide'}
                    </button>
                  )}
                  <button
                    type="button"
                    className={slideVideoEmbedUrl ? 'btn btn--secondary' : 'btn btn--primary'}
                    onClick={() => {
                      onClose();
                      onJumpToRoute('museum');
                      window.setTimeout(() => {
                        document.getElementById('video-san-pham')?.scrollIntoView({
                          behavior: 'smooth',
                          block: 'start',
                        });
                      }, 120);
                    }}
                  >
                    <Film size={18} aria-hidden="true" />
                    Mở khung phát Video AI toàn trang
                  </button>
                </div>
              </div>

              {showInlineVideo && slideVideoEmbedUrl ? (
                <div className="mk-video-stage" style={{ marginBottom: 0 }}>
                  <iframe
                    src={slideVideoEmbedUrl}
                    title={projectMeta.filmTitle}
                    style={{ width: '100%', height: '100%', border: 0 }}
                    allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : (
                <div className="mk-deck-poster-split">
                  <div
                    style={{
                      borderRadius: '10px',
                      overflow: 'hidden',
                      border: '1px solid var(--border-strong)',
                      aspectRatio: '764 / 1024',
                      maxWidth: '280px',
                      width: '100%',
                      marginInline: 'auto',
                      backgroundColor: '#121A22',
                    }}
                  >
                    <SmartAsset
                      src={projectMeta.brandAssets.posterImage}
                      alt="Poster đồ án"
                      variant="poster"
                      fit="contain"
                    />
                  </div>

                  <div style={{ display: 'grid', gap: '12px' }}>
                    {filmChapters.map((ch) => (
                      <div
                        key={ch.timeRange}
                        className="surface-card"
                        style={{ padding: '16px 20px', gap: '6px' }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            flexWrap: 'wrap',
                            gap: '8px',
                          }}
                        >
                          <strong style={{ fontFamily: 'var(--font-display)' }}>{ch.title}</strong>
                          <span className="evidence-code">{ch.timeRange}</span>
                        </div>
                        <p style={{ fontSize: '0.96rem', color: 'var(--text-secondary)' }}>
                          {ch.summary}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* SLIDE 7: Conclusion & Core Message */}
          {slideIndex === 6 && (
            <div style={{ display: 'grid', gap: '28px' }}>
              <div>
                <h2>Kết luận: Liệu Ignorance có thể thay đổi được không?</h2>
                <p className="section-lead">
                  Câu trả lời là <strong>CÓ</strong> — khi người trẻ chủ động thay đổi thứ tự ưu tiên trước mỗi quyết định.
                </p>
              </div>

              <div className="card-grid-3">
                {actionFrameworkSteps.map((s) => (
                  <div key={s.step} className="surface-card">
                    <span className="evidence-code" style={{ alignSelf: 'flex-start' }}>
                      {s.step}
                    </span>
                    <h3>{s.title}</h3>
                    <p style={{ fontSize: '0.98rem', color: 'var(--text-secondary)' }}>
                      {s.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mk-final-plaque">
                <span className="mk-final-speaker">
                  Thông điệp cốt lõi từ 8 thành viên {projectMeta.teamName}
                </span>
                <p
                  className="mk-final-core-message"
                  style={{ borderTop: 'none', paddingTop: 0, fontSize: 'clamp(1.2rem, 2.1vw, 1.48rem)' }}
                >
                  “{projectMeta.coreMessage}”
                </p>
                <p className="mk-final-lead-quote">
                  Trân trọng cảm ơn Thầy/Cô và các bạn đã lắng nghe phần trình bày của nhóm!
                </p>
                <div className="mk-crew-signoff">
                  <Users size={14} aria-hidden="true" />
                  <span>{teamMembers.map((m) => m.fullName).join(' · ')}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Control Bar with Slide Quick-Jump Strip (Desktop) & Drawer (Mobile) */}
      <div className="mk-deck-footer-shell">
        {drawerOpen && (
          <div
            className="mk-deck-drawer"
            role="region"
            aria-label="Chọn nhanh trạm trình chiếu"
          >
            <div className="mk-deck-drawer-list">
              {SLIDE_TITLES.map((title, i) => (
                <button
                  key={title}
                  type="button"
                  className={`mk-deck-drawer-item ${
                    i === slideIndex ? 'mk-deck-drawer-item--active' : ''
                  }`}
                  aria-current={i === slideIndex ? 'step' : undefined}
                  onClick={() => goToSlide(i)}
                >
                  <span className="mk-deck-drawer-num">0{i + 1}</span>
                  <span>{title}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mk-deck-footer">
          <button
            type="button"
            className="btn btn--secondary btn--compact mk-deck-nav-btn"
            disabled={slideIndex === 0}
            aria-label="Trạm trước"
            onClick={() => goToSlide(slideIndex - 1)}
            style={{ opacity: slideIndex === 0 ? 0.45 : 1 }}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span className="mk-deck-nav-label">Trạm trước</span>
          </button>

          {/* Desktop Quick-Jump Station Strip (hover/focus shows station title) */}
          <div className="mk-deck-jump-strip" role="navigation" aria-label="Chuyển nhanh 7 trạm">
            {SLIDE_TITLES.map((title, i) => {
              const isActive = i === slideIndex;
              return (
                <div key={title} className="mk-deck-jump-item">
                  <button
                    type="button"
                    className={`mk-deck-jump-btn ${isActive ? 'mk-deck-jump-btn--active' : ''}`}
                    aria-label={`Tới trạm 0${i + 1}: ${title}`}
                    aria-current={isActive ? 'step' : undefined}
                    onClick={() => goToSlide(i)}
                  >
                    <span>0{i + 1}</span>
                    {isActive && <span className="mk-deck-jump-active-label">· {title}</span>}
                  </button>
                  {!isActive && (
                    <span className="mk-deck-jump-tooltip" role="tooltip">
                      0{i + 1} · {title}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Mobile Quick-Jump Drawer Button */}
          <button
            type="button"
            className="mk-deck-drawer-trigger"
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen((prev) => !prev)}
          >
            <span className="mono">
              0{slideIndex + 1}/0{totalSlides}
            </span>
            <span>Chọn trạm</span>
            {drawerOpen ? (
              <ChevronDown size={16} aria-hidden="true" />
            ) : (
              <ChevronUp size={16} aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            className="btn btn--primary btn--compact mk-deck-nav-btn"
            disabled={slideIndex === totalSlides - 1}
            aria-label="Trạm tiếp theo"
            onClick={() => goToSlide(slideIndex + 1)}
            style={{ opacity: slideIndex === totalSlides - 1 ? 0.45 : 1 }}
          >
            <span className="mk-deck-nav-label">Trạm tiếp theo</span>
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};
