import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clapperboard,
  Clock,
  Expand,
  ExternalLink,
  EyeOff,
  FileWarning,
  Rewind,
  RotateCcw,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import {
  evidenceItems,
  filmChapters,
  type DossierGroup,
  type IgnoranceCategory,
} from '../data/evidenceData';
import { projectMeta, teamMembers } from '../data/teamData';
import { SmartAsset } from '../components/SmartAsset';
import '../styles/museum-deck.css';

interface DirectorCueMeta {
  actNumber: string;
  durationLabel: string;
  endRatio: number;
  focusScope: string;
  crew: {
    code: string;
    role: string;
  }[];
}

const ACT_DIRECTOR_META: DirectorCueMeta[] = [
  {
    actNumber: '01',
    durationLabel: '45 giây',
    endRatio: 45 / 540,
    focusScope: 'Mở hồ sơ Trạm Kiểm Soát bằng hình ảnh dựng AI & giới thiệu 6 vật chứng (VC-01 – VC-06)',
    crew: [
      { code: 'Đặng Đức Huy', role: 'Lồng tiếng Người Gác Trạm 1 — Dẫn chuyện mở đầu' },
      { code: '8 thành viên', role: 'Giới thiệu đội hình dựng Video AI & lồng tiếng' },
    ],
  },
  {
    actNumber: '02',
    durationLabel: '3 phút 45 giây',
    endRatio: 270 / 540,
    focusScope: 'Tái hiện bằng Video AI: Hồ sơ Học tập (VC-01 – VC-03) & Hồ sơ Đời sống (VC-04 – VC-06)',
    crew: [
      { code: 'Đặng Đức Huy', role: 'Lồng tiếng Người Gác Trạm 1 (VC-01 – VC-03)' },
      { code: 'Nguyễn Tân Hải Huy', role: 'Lồng tiếng Người Gác Trạm 2 (VC-04 – VC-06)' },
      { code: 'Thành Huy · Đan Thy', role: 'Lồng tiếng nhân vật Hồ sơ Học tập' },
      { code: 'Khánh Hưng · Phương Thế · Mạnh Hùng', role: 'Lồng tiếng Giảng viên & Hồ sơ Đời sống' },
    ],
  },
  {
    actNumber: '03',
    durationLabel: '2 phút 15 giây',
    endRatio: 405 / 540,
    focusScope: 'Vox-pop khảo sát sinh viên · Motion Graphic 3 tầng Ignorance (Helen Keller, Challenger, thuốc lá) · Dunning-Kruger',
    crew: [
      { code: 'Nguyễn Minh Hoàng', role: 'Lồng tiếng Phóng viên Vox-pop & Giải mã tâm lý – xã hội' },
      { code: 'Nguyễn Tân Hải Huy', role: 'Lồng tiếng Người Gác Trạm 2 & Đồ họa 3 tầng Ignorance' },
    ],
  },
  {
    actNumber: '04',
    durationLabel: '2 phút 15 giây',
    endRatio: 1,
    focusScope: 'Hiệu ứng Tua ngược Video AI Part 3A (Học tập) & Part 3B (Đời sống) · Thông điệp kết',
    crew: [
      { code: 'Nguyễn Minh Hoàng', role: 'Lồng tiếng Người Gác Trạm 3 — Mở quyền Tua Ngược & Dẫn kết' },
      { code: 'Thành Huy · Đan Thy', role: 'Lồng tiếng sửa sai Part 3A (Học tập)' },
      { code: 'Khánh Hưng · Phương Thế · Mạnh Hùng', role: 'Lồng tiếng sửa sai Part 3B (Đời sống)' },
      { code: 'Đủ 8 thành viên', role: 'Thu âm đồng thanh thông điệp kết' },
    ],
  },
];

function toYoutubeEmbedUrl(url: string): string | null {
  if (!url) return null;
  if (url.includes('youtube.com/embed/')) return url;
  const shortMatch = url.match(/youtu\.be\/([a-zA-Z0-9_-]+)/);
  if (shortMatch) return `https://www.youtube.com/embed/${shortMatch[1]}`;
  const watchMatch = url.match(/[?&]v=([a-zA-Z0-9_-]+)/);
  if (watchMatch) return `https://www.youtube.com/embed/${watchMatch[1]}`;
  return null;
}

export const MuseumPage: React.FC = () => {
  const [dossierFilter, setDossierFilter] = useState<'all' | DossierGroup>('all');
  const [rewoundMap, setRewoundMap] = useState<Record<string, boolean>>({});
  const [pulseMap, setPulseMap] = useState<Record<string, 'rewind' | 'blind' | undefined>>({});
  const [interactedMap, setInteractedMap] = useState<Record<string, boolean>>({});
  const [activeChapterIdx, setActiveChapterIdx] = useState<number>(0);
  const [posterLightboxOpen, setPosterLightboxOpen] = useState<boolean>(false);

  const timersRef = useRef<Record<string, number>>({});

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      Object.values(timers).forEach((timerId) => window.clearTimeout(timerId));
    };
  }, []);

  useEffect(() => {
    if (!posterLightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPosterLightboxOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [posterLightboxOpen]);

  const triggerPulse = (id: string, dir: 'rewind' | 'blind') => {
    if (timersRef.current[id]) {
      window.clearTimeout(timersRef.current[id]);
    }
    setPulseMap((prev) => ({ ...prev, [id]: dir }));
    setInteractedMap((prev) => ({ ...prev, [id]: true }));
    timersRef.current[id] = window.setTimeout(() => {
      setPulseMap((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
      delete timersRef.current[id];
    }, 340);
  };

  const visibleItems = evidenceItems.filter((item) =>
    dossierFilter === 'all' ? true : item.dossier === dossierFilter
  );

  const totalRewoundCount = evidenceItems.filter((item) => Boolean(rewoundMap[item.id])).length;
  const allVisibleRewound =
    visibleItems.length > 0 && visibleItems.every((item) => Boolean(rewoundMap[item.id]));

  const toggleSingleEvidence = (id: string, targetState: boolean) => {
    const current = Boolean(rewoundMap[id]);
    if (current === targetState) return;
    setRewoundMap((prev) => ({ ...prev, [id]: targetState }));
    triggerPulse(id, targetState ? 'rewind' : 'blind');
  };

  const toggleAllVisible = () => {
    const nextState = !allVisibleRewound;
    const nextMap: Record<string, boolean> = { ...rewoundMap };
    visibleItems.forEach((item) => {
      if (Boolean(rewoundMap[item.id]) !== nextState) {
        nextMap[item.id] = nextState;
        triggerPulse(item.id, nextState ? 'rewind' : 'blind');
      }
    });
    setRewoundMap(nextMap);
  };

  const getIgnoranceBadge = (cat: IgnoranceCategory) => {
    if (cat === 'invincible') return 'status-badge status-badge--invincible';
    if (cat === 'affected') return 'status-badge status-badge--affected';
    return 'status-badge status-badge--vincible';
  };

  const embedUrl = toYoutubeEmbedUrl(projectMeta.links.youtubeVideoUrl);
  const activeChapter = filmChapters[activeChapterIdx] ?? filmChapters[0];
  const activeCueMeta = ACT_DIRECTOR_META[activeChapterIdx] ?? ACT_DIRECTOR_META[0];

  return (
    <div>
      {/* Interactive 6 Evidence Items Section */}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2>Bàn trưng bày 6 Vật chứng & Quyền “Tua Ngược Quyết Định”</h2>
              <p className="section-lead">
                Mỗi vật chứng ghi lại một khoảnh khắc quyết định thực tế của người trẻ. Hãy gạt công tắc trên từng hồ sơ (hoặc bấm nút tua ngược đồng loạt) để đối chiếu giữa <strong>Part 1 (Mù quáng)</strong> và <strong>Part 3 (Nâng cấp nhận thức)</strong>.
              </p>
            </div>
          </div>

          <div className="mk-toolbar">
            <div className="filter-bar" role="group" aria-label="Lọc theo nhóm hồ sơ vật chứng">
              <button
                type="button"
                className={`tab-btn ${dossierFilter === 'all' ? 'tab-btn--active' : ''}`}
                aria-pressed={dossierFilter === 'all'}
                onClick={() => setDossierFilter('all')}
              >
                Tất cả 6 Vật chứng
              </button>
              <button
                type="button"
                className={`tab-btn ${dossierFilter === 'academic' ? 'tab-btn--active' : ''}`}
                aria-pressed={dossierFilter === 'academic'}
                onClick={() => setDossierFilter('academic')}
              >
                Hồ sơ Học tập (VC-01 – VC-03)
              </button>
              <button
                type="button"
                className={`tab-btn ${dossierFilter === 'life' ? 'tab-btn--active' : ''}`}
                aria-pressed={dossierFilter === 'life'}
                onClick={() => setDossierFilter('life')}
              >
                Hồ sơ Đời sống (VC-04 – VC-06)
              </button>
            </div>

            <div className="mk-global-rewind-cluster">
              <div
                className={`mk-rewind-counter ${
                  totalRewoundCount === evidenceItems.length ? 'mk-rewind-counter--complete' : ''
                }`}
                aria-live="polite"
              >
                <CheckCircle2 size={16} aria-hidden="true" />
                <span>
                  Đã tua ngược:{' '}
                  <span className="mk-rewind-counter-num">
                    {totalRewoundCount} / {evidenceItems.length}
                  </span>{' '}
                  vật chứng
                </span>
                <span className="mk-counter-segments" aria-hidden="true">
                  {evidenceItems.map((ev) => (
                    <span
                      key={ev.id}
                      className={`mk-counter-seg ${rewoundMap[ev.id] ? 'mk-counter-seg--done' : ''}`}
                    />
                  ))}
                </span>
              </div>

              <button
                type="button"
                className={allVisibleRewound ? 'btn btn--secondary' : 'btn btn--primary'}
                onClick={toggleAllVisible}
              >
                <RotateCcw size={17} aria-hidden="true" />
                {allVisibleRewound
                  ? 'Đặt lại tất cả về Lựa chọn ban đầu'
                  : 'Tua ngược đồng loạt các vật chứng'}
              </button>
            </div>
          </div>

          <div className="card-grid-2">
            {visibleItems.map((item) => {
              const isRewound = Boolean(rewoundMap[item.id]);
              const pulse = pulseMap[item.id];
              const hasInteracted = Boolean(interactedMap[item.id]);

              return (
                <article
                  key={item.id}
                  className={[
                    'mk-evidence-card',
                    isRewound ? 'mk-evidence-card--rewound' : 'mk-evidence-card--blind',
                    pulse === 'rewind' ? 'mk-evidence-card--pulse-rewind' : '',
                    pulse === 'blind' ? 'mk-evidence-card--pulse-blind' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  <div className="evidence-top-row">
                    <div className="mk-evidence-meta-group">
                      <span className="evidence-code">{item.code}</span>
                      <span className="meta-pill">{item.dossierLabel}</span>
                    </div>

                    <div className="mk-evidence-badges-right">
                      <span className={getIgnoranceBadge(item.ignoranceType)}>
                        {item.ignoranceName}
                      </span>
                      <span
                        className={[
                          'mk-state-chip',
                          isRewound ? 'mk-state-chip--rewound' : 'mk-state-chip--blind',
                          pulse === 'rewind' ? 'mk-state-chip--sweep-rewind' : '',
                          pulse === 'blind' ? 'mk-state-chip--sweep-blind' : '',
                        ]
                          .filter(Boolean)
                          .join(' ')}
                      >
                        {isRewound ? 'Đã tua ngược' : 'Đang niêm phong'}
                      </span>
                    </div>
                  </div>

                  <div>
                    <h3 className="mk-evidence-heading">
                      Vật chứng {item.number}: {item.title}
                    </h3>
                    <p className="mk-evidence-subtitle">{item.subtitle}</p>
                    <div className="mk-evidence-context">
                      <strong>Bối cảnh:</strong> {item.setting} · <strong>Tín hiệu đồ họa:</strong>{' '}
                      <span className="mono">{item.hudSignal}</span>
                    </div>
                  </div>

                  {/* Sliding Active Thumb Rewind Switch */}
                  <div
                    className={[
                      'mk-rewind-switch',
                      isRewound ? 'mk-rewind-switch--rewound' : '',
                      pulse === 'rewind' ? 'mk-rewind-switch--pulse-rewind' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    role="group"
                    aria-label={`Chế độ xem ${item.title}`}
                  >
                    <span className="mk-rewind-thumb" aria-hidden="true" />
                    <button
                      type="button"
                      className={`mk-rewind-option ${!isRewound ? 'mk-rewind-option--blind-active' : ''}`}
                      aria-pressed={!isRewound}
                      onClick={() => toggleSingleEvidence(item.id, false)}
                    >
                      <EyeOff size={15} className="mk-rewind-icon" aria-hidden="true" />
                      <span>Lựa chọn ban đầu (Part 1)</span>
                    </button>
                    <button
                      type="button"
                      className={`mk-rewind-option ${isRewound ? 'mk-rewind-option--rewind-active' : ''}`}
                      aria-pressed={isRewound}
                      onClick={() => toggleSingleEvidence(item.id, true)}
                    >
                      <RotateCcw
                        size={15}
                        className="mk-rewind-icon mk-rewind-icon--ccw"
                        aria-hidden="true"
                      />
                      <span>Sau khi Tua Ngược (Part 3)</span>
                    </button>
                  </div>

                  {/* Archival Tape-Rewind Timecode Strip */}
                  <div
                    className={[
                      'mk-timecode-strip',
                      isRewound ? 'mk-timecode-strip--rewound' : 'mk-timecode-strip--blind',
                      pulse === 'rewind' ? 'mk-timecode-strip--pulse-rewind' : '',
                      pulse === 'blind' ? 'mk-timecode-strip--pulse-blind' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    aria-hidden="true"
                  >
                    <span
                      className={`mk-timecode-label ${
                        !isRewound ? 'mk-timecode-label--blind-on' : 'mk-timecode-label--off'
                      }`}
                    >
                      PART 1 · NIÊM PHONG
                    </span>
                    <span className="mk-timecode-center">
                      <Rewind size={14} aria-hidden="true" />
                    </span>
                    <span
                      className={`mk-timecode-label ${
                        isRewound ? 'mk-timecode-label--rewind-on' : 'mk-timecode-label--off'
                      }`}
                    >
                      TUA NGƯỢC · PART 3
                    </span>
                  </div>

                  {!isRewound ? (
                    <div
                      key={`${item.id}-blind`}
                      className={`mk-dialogue-panel mk-dialogue-panel--blind ${
                        hasInteracted ? 'mk-dialogue-panel--enter-blind' : ''
                      }`}
                    >
                      <p style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--state-blind-ink)' }}>
                        Hành vi ban đầu: {item.blindState.behaviorSummary}
                      </p>

                      {item.blindState.dialogueExcerpt.map((d, idx) => (
                        <div key={idx} className="dialogue-line">
                          <span className="dialogue-speaker">{d.speaker}:</span>
                          <span>“{d.line}”</span>
                        </div>
                      ))}

                      <div className="mk-verdict-divider">
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                            fontWeight: 700,
                            marginBottom: '4px',
                          }}
                        >
                          <FileWarning size={16} color="var(--state-blind-ink)" aria-hidden="true" />
                          <span>Niêm phong từ {item.blindState.keeperSpeaker}:</span>
                        </div>
                        <p style={{ fontSize: '0.92rem', marginBottom: '4px' }}>
                          {item.blindState.keeperVerdict}
                        </p>
                        <p
                          style={{
                            fontSize: '0.88rem',
                            color: 'var(--state-blind-ink)',
                            fontWeight: 600,
                          }}
                        >
                          Hệ quả: {item.blindState.consequence}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div
                      key={`${item.id}-rewind`}
                      className={`mk-dialogue-panel mk-dialogue-panel--rewind ${
                        hasInteracted ? 'mk-dialogue-panel--enter-rewind' : ''
                      }`}
                    >
                      <p style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--state-rewind-ink)' }}>
                        Thay đổi ưu tiên: {item.rewindState.priorityShift}
                      </p>
                      <p style={{ fontSize: '0.94rem', color: 'var(--text-primary)' }}>
                        {item.rewindState.newBehaviorSummary}
                      </p>

                      {item.rewindState.rewoundDialogue.map((d, idx) => (
                        <div key={idx} className="dialogue-line">
                          <span className="dialogue-speaker">{d.speaker}:</span>
                          <span>“{d.line}”</span>
                        </div>
                      ))}

                      <div className="mk-outcome-divider">
                        <ShieldCheck
                          size={18}
                          style={{ flexShrink: 0, marginTop: '2px' }}
                          aria-hidden="true"
                        />
                        <span>Kết quả mới: {item.rewindState.outcome}</span>
                      </div>
                    </div>
                  )}

                  <div className="mk-cast-footer">
                    <Users size={14} aria-hidden="true" />
                    <span>Lồng tiếng phân cảnh: {item.cast.join(' · ')}</span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Film Player & Interactive 4-Act Guided Storyboard Scrubber */}
      <section className="section section--stage">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2>Sản phẩm Video AI: {projectMeta.filmTitle}</h2>
              <p className="section-lead">
                {projectMeta.filmVersion} · Thời lượng dự kiến:{' '}
                <span className="mono">{projectMeta.filmDuration}</span>.
              </p>
            </div>
          </div>

          {/* Video Stage Container */}
          <div
            className={`mk-video-stage ${
              !embedUrl && !projectMeta.links.youtubeVideoUrl ? 'mk-video-stage--placeholder' : ''
            }`}
          >
            {embedUrl ? (
              <iframe
                src={embedUrl}
                title={projectMeta.filmTitle}
                style={{ width: '100%', height: '100%', border: 0 }}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : projectMeta.links.youtubeVideoUrl ? (
              <video
                src={projectMeta.links.youtubeVideoUrl}
                controls
                style={{ width: '100%', height: '100%' }}
              />
            ) : (
              <div className="mk-video-placeholder">
                <div className="mk-video-icon-box">
                  <Clapperboard size={28} color="#F4F0E8" aria-hidden="true" />
                </div>
                <h3 style={{ color: '#F4F0E8', fontSize: '1.4rem', marginBottom: '8px' }}>
                  Video AI sản phẩm chính thức: {projectMeta.filmTitle}
                </h3>
                <p style={{ color: '#D5CFC2', marginInline: 'auto', marginBottom: '16px' }}>
                  Tác phẩm thời lượng 8–9 phút được dựng bằng công cụ tạo video AI kết hợp đồ họa chuyển động (Motion Graphic), với toàn bộ lời thoại do 8 thành viên trực tiếp thu âm và lồng tiếng. Hiện nhóm đang hoàn thiện công đoạn đồng bộ âm thanh lồng tiếng và xuất bản HD.
                </p>
                <span className="mk-stage-pill">
                  Video dựng bằng AI + Motion Graphic · 8 thành viên thu âm & lồng tiếng
                </span>
              </div>
            )}
          </div>

          {/* 9-Minute Luminous Timeline Scrubber Bar */}
          <div className="mk-scrubber-bar-wrap">
            <div className="mk-scrubber-head">
              <div className="mk-scrubber-status">
                <Clock size={16} aria-hidden="true" />
                <span>
                  HỒI {activeCueMeta.actNumber} / 0{filmChapters.length} · {activeChapter.timeRange}
                </span>
              </div>
              <span className="mk-scrubber-total">
                Trục kịch bản 0:00 – 9:00 · Chọn từng hồi để xem bảng chỉ đạo
              </span>
            </div>

            <div
              className="mk-timeline-track"
              role="progressbar"
              aria-label="Tiến độ trục thời gian kịch bản phim"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(activeCueMeta.endRatio * 100)}
            >
              <div
                className="mk-timeline-progress"
                style={{ transform: `scaleX(${activeCueMeta.endRatio})` }}
              />
              <div className="mk-timeline-segment-markers" aria-hidden="true">
                <span className="mk-timeline-notch" style={{ left: '8.33%' }} />
                <span className="mk-timeline-notch" style={{ left: '50%' }} />
                <span className="mk-timeline-notch" style={{ left: '75%' }} />
              </div>
            </div>

            <div className="mk-timeline-ticks" aria-hidden="true">
              <span>0:00</span>
              <span>0:45</span>
              <span>4:30</span>
              <span>6:45</span>
              <span>9:00</span>
            </div>
          </div>

          {/* Guided Storyboard Split: 4-Act Index + Focused Director's Cue Panel */}
          <div className="mk-storyboard-grid">
            <div
              className="mk-act-rail"
              role="tablist"
              aria-label="Cấu trúc 4 hồi kịch bản phim ngắn"
            >
              {filmChapters.map((ch, idx) => {
                const isActive = idx === activeChapterIdx;
                const meta = ACT_DIRECTOR_META[idx] ?? ACT_DIRECTOR_META[0];
                return (
                  <button
                    key={ch.timeRange}
                    type="button"
                    role="tab"
                    id={`film-act-tab-${idx}`}
                    aria-selected={isActive}
                    aria-controls="film-director-cue-panel"
                    className={`mk-act-btn ${isActive ? 'mk-act-btn--active' : ''}`}
                    onClick={() => setActiveChapterIdx(idx)}
                  >
                    <div className="mk-act-btn-top">
                      <span className="mk-act-index">Hồi {meta.actNumber}</span>
                      <span className="mk-act-time">
                        <Clock size={13} aria-hidden="true" />
                        {ch.timeRange}
                      </span>
                    </div>
                    <span className="mk-act-btn-title">{ch.title}</span>
                  </button>
                );
              })}
            </div>

            <div
              key={activeChapter.timeRange}
              id="film-director-cue-panel"
              role="tabpanel"
              aria-labelledby={`film-act-tab-${activeChapterIdx}`}
              className="mk-director-cue"
            >
              <div className="mk-cue-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                  <span className="mk-cue-time-pill">
                    <Clock size={14} aria-hidden="true" />
                    {activeChapter.timeRange}
                  </span>
                  <span className="mk-cue-duration">Thời lượng: {activeCueMeta.durationLabel}</span>
                </div>
                <span className="mono" style={{ fontSize: '0.8rem', color: '#B4C3D2' }}>
                  HỒI {activeCueMeta.actNumber} / 0{filmChapters.length}
                </span>
              </div>

              <h3 className="mk-cue-title">{activeChapter.title}</h3>

              <div className="mk-cue-block">
                <span className="mk-cue-label">Hình thức thể hiện (Video AI & Đồ họa)</span>
                <p className="mk-cue-format">{activeChapter.format}</p>
              </div>

              <div className="mk-cue-block">
                <span className="mk-cue-label">Nhịp kể chuyện chính</span>
                <p className="mk-cue-summary">{activeChapter.summary}</p>
              </div>

              <div className="mk-cue-meta-row">
                <div className="mk-cue-block">
                  <span className="mk-cue-label">Trọng tâm nội dung phân đoạn</span>
                  <p className="mk-cue-summary" style={{ fontSize: '0.92rem' }}>
                    {activeCueMeta.focusScope}
                  </p>
                </div>

                <div className="mk-cue-block">
                  <span className="mk-cue-label">Ê-kíp lồng tiếng & phụ trách phân đoạn</span>
                  <div className="mk-cue-crew-list">
                    {activeCueMeta.crew.map((member) => (
                      <span key={member.code} className="mk-cue-crew-tag">
                        <span className="mk-cue-crew-code">{member.code}</span>
                        <span>{member.role}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mk-cue-nav">
                <button
                  type="button"
                  className="mk-stage-nav-btn"
                  disabled={activeChapterIdx === 0}
                  onClick={() => setActiveChapterIdx((prev) => Math.max(0, prev - 1))}
                >
                  <ChevronLeft size={16} aria-hidden="true" />
                  Hồi trước
                </button>
                <button
                  type="button"
                  className="mk-stage-nav-btn"
                  disabled={activeChapterIdx === filmChapters.length - 1}
                  onClick={() =>
                    setActiveChapterIdx((prev) => Math.min(filmChapters.length - 1, prev + 1))
                  }
                >
                  Hồi kế tiếp
                  <ChevronRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Poster Showcase & Editorial Final Collective Message */}
      <section className="section section--subtle">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2>Ấn phẩm Poster Đồ án & Thông điệp Khép lại</h2>
              <p className="section-lead">
                Tác phẩm Poster cô đọng chủ đề nghiên cứu và hình tượng thị giác của{' '}
                <em>{projectMeta.filmSetting}</em> (chiếm 10% tổng điểm đánh giá đồ án).
              </p>
            </div>
          </div>

          <div className="mk-poster-stage">
            <div className="mk-poster-mount">
              <button
                type="button"
                className="mk-poster-artwork-btn"
                aria-label="Phóng to Poster đồ án toàn màn hình"
                onClick={() => setPosterLightboxOpen(true)}
              >
                <div className="mk-poster-artwork">
                  <SmartAsset
                    src={projectMeta.brandAssets.posterImage}
                    alt={`Poster đồ án ${projectMeta.filmTitle}`}
                    variant="poster"
                    fit="contain"
                  />
                </div>
              </button>
              <button
                type="button"
                className="btn btn--secondary btn--compact"
                style={{ width: '100%', marginTop: '10px' }}
                onClick={() => setPosterLightboxOpen(true)}
              >
                <Expand size={15} aria-hidden="true" />
                Xem Poster toàn màn hình
              </button>
            </div>

            <div className="mk-editorial-column">
              <div className="mk-poster-thesis-card">
                <h3>Ý tưởng thị giác Poster “IGNORANCE — CAN I OVERCOME IT?” & Khúc kết</h3>
                <p>
                  Poster khắc họa <strong>bức tường đá IGNORANCE</strong> sừng sững phía trước được
                  chinh phục qua <strong>3 tầng bậc thang nhận thức</strong> nối tiếp:{' '}
                  <strong>THE NATURE</strong> (hiểu bản chất 3 tầng thiếu hiểu biết) →{' '}
                  <strong>THE PRACTICE</strong> (rèn thực hành đọc chéo nguồn & kiểm chứng) →{' '}
                  <strong>THE SOLUTION</strong> (đảo ngược ưu tiên hướng tới ánh bình minh tri
                  thức), khép lại bằng câu hỏi tự vấn <strong>“CAN I OVERCOME IT?”</strong> —
                  khớp trọn vẹn với 100% sinh viên khảo sát (N = 33) đồng thuận rằng sự thiếu hiểu
                  biết hoàn toàn có thể vượt qua.
                </p>

                <div className="mk-final-plaque">
                  <span className="mk-final-speaker">
                    Lời dẫn khép lại từ Người Gác Trạm 3 (Nguyễn Minh Hoàng) & Tập thể 8 thành viên
                  </span>
                  <p className="mk-final-lead-quote">
                    “Chúng ta không thể chọn nơi mình sinh ra để tránh mọi giới hạn ban đầu, nhưng chúng ta hoàn toàn có quyền chọn cách mình đối diện với sự thật. Đừng biến ‘không biết’ thành tấm khiên che giấu sự lười biếng, cũng đừng để cái tôi biến bạn thành kẻ mù quáng giữa thời đại thừa mứa thông tin.”
                  </p>
                  <p className="mk-final-core-message">“{projectMeta.coreMessage}”</p>
                  <div className="mk-crew-signoff">
                    <Users size={14} aria-hidden="true" />
                    <span>{teamMembers.map((m) => m.fullName).join(' · ')}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {posterLightboxOpen && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Poster đồ án ${projectMeta.filmTitle}`}
          onClick={() => setPosterLightboxOpen(false)}
        >
          <div className="mk-poster-lightbox-panel" onClick={(e) => e.stopPropagation()}>
            <div className="mk-poster-lightbox-head">
              <div>
                <h3 style={{ margin: '0 0 4px' }}>
                  Poster chính thức — IGNORANCE: CAN I OVERCOME IT?
                </h3>
                <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  Ấn phẩm truyền thông chính thức của nhóm {projectMeta.teamName}
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
                <a
                  href={projectMeta.brandAssets.posterImage}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--secondary btn--compact"
                >
                  <ExternalLink size={15} aria-hidden="true" />
                  Mở ảnh gốc
                </a>
                <button
                  type="button"
                  className="btn btn--secondary btn--compact"
                  style={{ minWidth: '44px', minHeight: '44px' }}
                  onClick={() => setPosterLightboxOpen(false)}
                  aria-label="Đóng cửa sổ xem Poster"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="mk-poster-lightbox-stage">
              <SmartAsset
                src={projectMeta.brandAssets.posterImage}
                alt={`Poster đồ án ${projectMeta.filmTitle}`}
                variant="poster"
                fit="contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
