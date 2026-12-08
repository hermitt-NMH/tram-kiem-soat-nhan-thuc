import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  FileCheck2,
  Film,
  IdCard,
  MonitorPlay,
  Radio,
  RotateCcw,
  Users,
} from 'lucide-react';
import { projectMeta, teamMembers } from '../data/teamData';
import { evidenceItems } from '../data/evidenceData';
import type { RouteKey } from '../components/Header';
import '../styles/visual-story.css';

interface OverviewPageProps {
  onNavigate: (route: RouteKey, memberId?: string) => void;
  onOpenPresentation: () => void;
}

type PreviewMode = 'blind' | 'rewind';

export const OverviewPage: React.FC<OverviewPageProps> = ({
  onNavigate,
  onOpenPresentation,
}) => {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const [previewMode, setPreviewMode] = useState<PreviewMode>('blind');
  const [teamArtMode, setTeamArtMode] = useState<'chibi' | 'hcmus'>('chibi');
  const [scanBarStyle, setScanBarStyle] = useState<{ top: number; height: number; ready: boolean }>({
    top: 8,
    height: 36,
    ready: false,
  });

  const listWrapRef = useRef<HTMLDivElement | null>(null);
  const rowRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeEvidence = evidenceItems[selectedIdx] ?? evidenceItems[0];

  const syncScanBar = useCallback(() => {
    const activeRow = rowRefs.current[selectedIdx];
    if (!activeRow) return;
    setScanBarStyle({
      top: activeRow.offsetTop,
      height: activeRow.offsetHeight,
      ready: true,
    });
  }, [selectedIdx]);

  useLayoutEffect(() => {
    syncScanBar();
  }, [syncScanBar]);

  useEffect(() => {
    const el = listWrapRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => {
      syncScanBar();
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [syncScanBar]);

  const handleSelectEvidence = (index: number) => {
    setSelectedIdx(index);
    setPreviewMode('blind');
  };

  return (
    <div>
      {/* Hero Section: Once-on-load choreography + Living Interactive Checkpoint Mini-Scanner */}
      <section className="hero-section vs-hero-section">
        <div className="wrap hero-grid vs-hero-grid">
          <div className="vs-hero-left">
            <div className="vs-hero-stagger-1">
              <div className="hero-meta-row">
                <span className="meta-pill meta-pill--accent">{projectMeta.topicCode}</span>
                <span className="meta-pill">
                  Môn {projectMeta.courseName} ({projectMeta.academicYear})
                </span>
              </div>

              <h1>
                {projectMeta.topicTitleEn}
                <span className="vs-hero-h1-sub">{projectMeta.topicTitleVi}</span>
              </h1>
            </div>

            <div className="vs-hero-stagger-2">
              <div className="hero-quote vs-hero-quote">“{projectMeta.openingHook}”</div>

              <p style={{ color: 'var(--text-secondary)', marginBottom: 0 }}>
                Website báo cáo đồ án của nhóm <strong>{projectMeta.teamName}</strong> — kết nối
                nghiên cứu lý thuyết, khảo sát sinh viên và phim ngắn dựng bằng AI, đồ họa do 8
                thành viên lồng tiếng <strong>“{projectMeta.filmTitle}”</strong>.
              </p>
            </div>

            <div className="vs-hero-stagger-3">
              <div className="hero-actions vs-hero-actions">
                <button type="button" className="btn btn--primary" onClick={onOpenPresentation}>
                  <MonitorPlay size={18} aria-hidden="true" />
                  Bật Chế độ Trình chiếu Báo cáo
                </button>
                <button
                  type="button"
                  className="btn btn--secondary"
                  onClick={() => onNavigate('museum')}
                >
                  <Film size={18} aria-hidden="true" />
                  Vào Bảo tàng 6 Vật chứng & Phim
                </button>
              </div>

              <div className="facts-strip vs-facts-strip">
                <div className="fact-item">
                  <span className="fact-num">08</span>
                  <span className="fact-label">Thành viên phối hợp</span>
                </div>
                <div className="fact-item">
                  <span className="fact-num">06</span>
                  <span className="fact-label">Vật chứng thực tiễn</span>
                </div>
                <div className="fact-item">
                  <span className="fact-num">03</span>
                  <span className="fact-label">Tầng nhận thức Ignorance</span>
                </div>
                <div className="fact-item">
                  <span className="fact-num">8–9p</span>
                  <span className="fact-label">Video AI + Đồ họa & Lồng tiếng</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Living Interactive Checkpoint Mini-Scanner */}
          <aside
            className="checkpoint-card vs-checkpoint-console vs-hero-stagger-4"
            aria-label="Trạm Kiểm Soát Nhận Thức — Máy quét nhanh 6 vật chứng"
          >
            <div className="vs-console-head">
              <div className="vs-console-meta">
                <span className="mono vs-console-tag">TRẠM QUÉT KỊCH BẢN V5</span>
                <span className="status-badge status-badge--rewind">
                  <RotateCcw size={13} aria-hidden="true" />
                  Thử Tua Ngược trực tiếp
                </span>
              </div>
              <h3 className="vs-console-title">{projectMeta.filmSetting}</h3>
              <p className="vs-console-lead">
                Chọn bất kỳ vật chứng nào bên dưới để quét tín hiệu HUD và đảo trạng thái ngay tại
                màn hình mở đầu.
              </p>
            </div>

            {/* Level-2 Lit Scanner Bay (Warm Archival Paper inside Dark Slate Console) */}
            <div className="vs-scanner-bay">
              <div
                ref={listWrapRef}
                className="vs-scanner-list-wrap"
                role="listbox"
                aria-label="Danh sách 6 vật chứng quét nhanh"
              >
                <div
                  className="vs-scan-highlight-bar"
                  aria-hidden="true"
                  style={{
                    transform: `translateY(${scanBarStyle.top}px)`,
                    height: `${scanBarStyle.height}px`,
                    opacity: scanBarStyle.ready ? 1 : 0,
                  }}
                />
                {evidenceItems.map((ev, index) => {
                  const isActive = index === selectedIdx;
                  return (
                    <button
                      key={ev.id}
                      ref={(node) => {
                        rowRefs.current[index] = node;
                      }}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      className={`vs-scanner-row ${isActive ? 'vs-scanner-row--active' : ''}`}
                      onClick={() => handleSelectEvidence(index)}
                    >
                      <span className="vs-scanner-row-main">
                        <span className="mono vs-scanner-code">{ev.code}</span>
                        <span className="vs-scanner-row-title">{ev.title}</span>
                      </span>
                      <span className="mono vs-scanner-tier">
                        {ev.ignoranceName.replace(' Ignorance', '')}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Integrated Live HUD & Rewind Readout */}
              <div
                className={`vs-scanner-readout ${
                  previewMode === 'rewind'
                    ? 'vs-scanner-readout--rewind'
                    : 'vs-scanner-readout--blind'
                }`}
                aria-live="polite"
              >
                <div
                  key={`beam-${activeEvidence.id}-${previewMode}`}
                  className="vs-readout-scan-beam"
                  aria-hidden="true"
                />

                <div className="vs-readout-top">
                  <span
                    className={`mono vs-hud-signal ${
                      previewMode === 'rewind' ? 'vs-hud-signal--rewind' : ''
                    }`}
                  >
                    {previewMode === 'rewind' ? (
                      <CheckCircle2 size={14} style={{ flexShrink: 0 }} aria-hidden="true" />
                    ) : (
                      <Radio size={14} style={{ flexShrink: 0 }} aria-hidden="true" />
                    )}
                    <span>
                      {previewMode === 'rewind'
                        ? `Tua Ngược · ${activeEvidence.code}`
                        : `HUD · ${activeEvidence.hudSignal}`}
                    </span>
                  </span>
                </div>

                <div
                  className="vs-mini-switch"
                  role="group"
                  aria-label={`Chuyển chế độ xem thử cho ${activeEvidence.code}`}
                >
                  <button
                    type="button"
                    aria-pressed={previewMode === 'blind'}
                    className={`vs-mini-switch-btn ${
                      previewMode === 'blind' ? 'vs-mini-switch-btn--blind' : ''
                    }`}
                    onClick={() => setPreviewMode('blind')}
                  >
                    <AlertTriangle size={13} aria-hidden="true" />
                    Lựa chọn ban đầu
                  </button>
                  <button
                    type="button"
                    aria-pressed={previewMode === 'rewind'}
                    className={`vs-mini-switch-btn ${
                      previewMode === 'rewind' ? 'vs-mini-switch-btn--rewind' : ''
                    }`}
                    onClick={() => setPreviewMode('rewind')}
                  >
                    <RotateCcw size={13} aria-hidden="true" />
                    Sau khi Tua Ngược
                  </button>
                </div>

                <div key={`body-${activeEvidence.id}-${previewMode}`} className="vs-readout-body">
                  {previewMode === 'blind' ? (
                    <>
                      <p className="vs-readout-summary">
                        <strong>{activeEvidence.title}:</strong>{' '}
                        {activeEvidence.blindState.behaviorSummary}
                      </p>
                      <p className="vs-readout-outcome">
                        Hệ quả: {activeEvidence.blindState.consequence}
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="vs-readout-summary">
                        <strong>Đảo ưu tiên:</strong> {activeEvidence.rewindState.priorityShift}.{' '}
                        {activeEvidence.rewindState.newBehaviorSummary}
                      </p>
                      <p className="vs-readout-outcome vs-readout-outcome--rewind">
                        Kết quả: {activeEvidence.rewindState.outcome}
                      </p>
                    </>
                  )}
                </div>
              </div>
            </div>

            <button
              type="button"
              className="btn btn--stage"
              style={{ width: '100%' }}
              onClick={() => onNavigate('museum')}
            >
              Mở bàn đối chiếu & Tua ngược 6 vật chứng
              <ArrowRight size={17} aria-hidden="true" />
            </button>
          </aside>
        </div>
      </section>

      {/* Section 2: Asymmetric Editorial Team Information */}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2>Thông tin chung về nhóm {projectMeta.teamName}</h2>
              <p className="section-lead">{projectMeta.teamIntroduction}</p>
            </div>
            <button
              type="button"
              className="btn btn--secondary"
              onClick={() => onNavigate('members')}
            >
              <Users size={17} aria-hidden="true" />
              Xem hồ sơ chi tiết 8 thành viên
            </button>
          </div>

          <div className="vs-team-editorial-grid">
            <div className="vs-editorial-column">
              <div>
                <h3 className="vs-editorial-heading">Ý nghĩa tên nhóm & Tinh thần thực chứng</h3>
                <p style={{ color: 'var(--text-secondary)', marginTop: '10px', marginBottom: 0 }}>
                  {projectMeta.nameOrigin}
                </p>
              </div>

              <div className="vs-motto-band">
                <span className="vs-motto-label">Phương châm hành động của nhóm</span>
                <span className="vs-motto-quote">“{projectMeta.teamSlogan}”</span>
              </div>

              <div>
                <p
                  style={{
                    fontSize: '0.88rem',
                    fontWeight: 600,
                    color: 'var(--text-secondary)',
                    marginBottom: '10px',
                  }}
                >
                  Mở nhanh hồ sơ vai trò kép của từng thành viên:
                </p>
                <div className="vs-roster-strip">
                  {teamMembers.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      className="vs-roster-chip"
                      onClick={() => onNavigate('members', m.id)}
                    >
                      <span className="mono vs-roster-chip-num">0{m.order}</span>
                      <span>{m.shortName}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="surface-card vs-team-photo-card">
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '8px',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div className="filter-bar" role="group" aria-label="Chọn hình minh họa nhóm">
                  <button
                    type="button"
                    className={`tab-btn ${teamArtMode === 'chibi' ? 'tab-btn--active' : ''}`}
                    style={{ minHeight: '38px', padding: '6px 12px', fontSize: '0.82rem' }}
                    onClick={() => setTeamArtMode('chibi')}
                  >
                    Biểu trưng 8 thành viên
                  </button>
                  <button
                    type="button"
                    className={`tab-btn ${teamArtMode === 'hcmus' ? 'tab-btn--active' : ''}`}
                    style={{ minHeight: '38px', padding: '6px 12px', fontSize: '0.82rem' }}
                    onClick={() => setTeamArtMode('hcmus')}
                  >
                    Trường ĐH KHTN (HCMUS)
                  </button>
                </div>
              </div>

              <div
                className="vs-team-photo-frame"
                style={{
                  backgroundColor: teamArtMode === 'chibi' ? '#070B14' : '#EAF3FC',
                  aspectRatio: teamArtMode === 'chibi' ? '1 / 1' : '16 / 10',
                }}
              >
                <div className="vs-team-photo-zoom">
                  <img
                    src={
                      teamArtMode === 'chibi'
                        ? projectMeta.brandAssets.teamIllustration
                        : projectMeta.brandAssets.campusIllustration
                    }
                    alt={
                      teamArtMode === 'chibi'
                        ? `Biểu trưng minh họa 8 thành viên nhóm ${projectMeta.teamName}`
                        : 'Trường Đại học Khoa học Tự nhiên — ĐHQG TP.HCM (HCMUS)'
                    }
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: teamArtMode === 'chibi' ? 'contain' : 'cover',
                      display: 'block',
                    }}
                  />
                </div>
              </div>
              <div className="vs-team-photo-footer">
                <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  {teamArtMode === 'chibi'
                    ? 'Biểu trưng minh họa 8 thành viên (7 nam, 1 nữ) & trợ lý AI (ảnh chụp thật sẽ bổ sung sau).'
                    : `${projectMeta.faculty} — ${projectMeta.institution}.`}
                </span>
                <button
                  type="button"
                  className="btn btn--secondary btn--compact"
                  onClick={() => onNavigate('identity')}
                >
                  Thư viện ảnh
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: 4-Stage Visual Journey Connector Rail */}
      <section className="section section--subtle">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2>Bản đồ nội dung Báo cáo & Tiêu chí Đề cương</h2>
              <p className="section-lead">
                Hành trình đồ án được tổ chức theo 4 chặng liên hoàn — từ cơ sở lý thuyết, sản phẩm
                video AI lồng tiếng đến con người và hệ thống quản trị nhóm.
              </p>
            </div>
          </div>

          <div className="vs-journey-rail">
            {/* Stage 01: Research & Survey */}
            <div className="vs-journey-item">
              <div className="vs-journey-spine" aria-hidden="true">
                <span className="vs-journey-node">01</span>
              </div>
              <article className="vs-journey-card">
                <div className="vs-journey-surface">
                  <div className="vs-journey-copy">
                    <div className="vs-journey-top-meta">
                      <span className="status-badge status-badge--invincible">
                        Phần Báo cáo Nghiên cứu
                      </span>
                      <BookOpenCheck size={20} color="var(--accent-primary)" aria-hidden="true" />
                    </div>
                    <h3 style={{ margin: 0 }}>
                      Cơ sở lý thuyết 3 tầng Ignorance & Khảo sát thực tế (N = 33)
                    </h3>
                    <p style={{ color: 'var(--text-secondary)', margin: 0 }}>
                      Phân tích ranh giới giữa <em>Invincible</em>, <em>Vincible</em> và{' '}
                      <em>Affected Ignorance</em> qua 3 dẫn chứng lịch sử, sơ đồ nhân quả 6 nguyên
                      nhân – 3 bước giải pháp cùng toàn bộ 8 câu hỏi khảo sát sinh viên (N = 33).
                    </p>
                  </div>

                  <div className="vs-journey-deliverables">
                    <ul className="vs-deliverable-list">
                      <li>
                        <span className="vs-deliverable-dot" aria-hidden="true" />
                        <span>3 tầng nhận thức + Helen Keller, Challenger, ngành thuốc lá</span>
                      </li>
                      <li>
                        <span className="vs-deliverable-dot" aria-hidden="true" />
                        <span>Khảo sát N = 33 (94% dùng AI chưa kiểm · 69,7% sợ mất mặt · 100% tin thay đổi được)</span>
                      </li>
                    </ul>
                    <div className="vs-journey-actions">
                      <button
                        type="button"
                        className="btn btn--secondary btn--compact"
                        onClick={() => onNavigate('research')}
                      >
                        Mở chuyên mục Nghiên cứu & Khảo sát
                        <ArrowRight size={16} className="vs-arrow-glide" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            </div>

            {/* Stage 02: Flagship Interactive Museum & Film (Dark Slate Peak Surface) */}
            <div className="vs-journey-item">
              <div className="vs-journey-spine" aria-hidden="true">
                <span className="vs-journey-node vs-journey-node--featured">02</span>
              </div>
              <article className="vs-journey-card">
                <div className="vs-journey-surface vs-journey-surface--stage">
                  <div className="vs-journey-copy">
                    <div className="vs-journey-top-meta">
                      <span className="status-badge status-badge--rewind">
                        Sản phẩm Video AI & Poster
                      </span>
                      <Film size={20} color="#8ed1b7" aria-hidden="true" />
                    </div>
                    <h3 style={{ margin: 0 }}>
                      Bảo tàng 6 Vật chứng tương tác, Video AI 8–9 phút & Poster
                    </h3>
                    <p style={{ margin: 0 }}>
                      Trải nghiệm bàn trưng bày 6 tình huống học tập – đời sống tích hợp công tắc{' '}
                      <strong style={{ color: '#f4f0e8' }}>Tua Ngược Quyết Định</strong> phục vụ
                      thuyết trình, kèm trình phát phim ngắn dựng bằng AI (8 thành viên lồng tiếng)
                      và khu vực trưng bày Poster.
                    </p>
                  </div>

                  <div className="vs-journey-deliverables">
                    <ul className="vs-deliverable-list">
                      <li>
                        <span className="vs-deliverable-dot" aria-hidden="true" />
                        <span>3 vật chứng Học tập (VC-01–03) & 3 vật chứng Đời sống (VC-04–06)</span>
                      </li>
                      <li>
                        <span className="vs-deliverable-dot" aria-hidden="true" />
                        <span>Cấu trúc 4 hồi kịch bản V5 (Video AI + Đồ họa & Lồng tiếng)</span>
                      </li>
                    </ul>
                    <div className="vs-journey-actions">
                      <button
                        type="button"
                        className="btn btn--stage btn--compact"
                        onClick={() => onNavigate('museum')}
                      >
                        Mở Bảo tàng 6 Vật chứng & Sản phẩm
                        <ArrowRight size={16} className="vs-arrow-glide" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            </div>

            {/* Stage 03: People & Brand Identity */}
            <div className="vs-journey-item">
              <div className="vs-journey-spine" aria-hidden="true">
                <span className="vs-journey-node">03</span>
              </div>
              <article className="vs-journey-card">
                <div className="vs-journey-surface">
                  <div className="vs-journey-copy">
                    <div className="vs-journey-top-meta">
                      <span className="status-badge status-badge--blind">
                        Nhận diện & Con người
                      </span>
                      <IdCard size={20} color="var(--accent-primary)" aria-hidden="true" />
                    </div>
                    <h3 style={{ margin: 0 }}>
                      8 Hồ sơ thành viên, Thiết kế Logo, Thẻ đeo & Thư viện ảnh
                    </h3>
                    <p style={{ color: 'var(--text-secondary)', margin: 0 }}>
                      Mỗi thành viên có một trang thông tin riêng biệt nêu rõ vai trò kép trong nhóm
                      và vai lồng tiếng – dựng video AI, kết hợp khu trưng bày Logo, mô hình Thẻ đeo
                      hai mặt và ảnh hậu trường thu âm.
                    </p>
                  </div>

                  <div className="vs-journey-deliverables">
                    <ul className="vs-deliverable-list">
                      <li>
                        <span className="vs-deliverable-dot" aria-hidden="true" />
                        <span>3 Người Gác Trạm & Dẫn chuyện + 5 Thành viên lồng tiếng nhân vật</span>
                      </li>
                      <li>
                        <span className="vs-deliverable-dot" aria-hidden="true" />
                        <span>Thẻ đeo 54×86mm hai mặt, Logo đa nền & Lightbox ảnh hoạt động</span>
                      </li>
                    </ul>
                    <div className="vs-journey-actions">
                      <button
                        type="button"
                        className="btn btn--secondary btn--compact"
                        onClick={() => onNavigate('members')}
                      >
                        Xem 8 Thành viên
                      </button>
                      <button
                        type="button"
                        className="btn btn--secondary btn--compact"
                        onClick={() => onNavigate('identity')}
                      >
                        Logo, Thẻ đeo & Ảnh
                        <ArrowRight size={15} className="vs-arrow-glide" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            </div>

            {/* Stage 04: Governance & 4 Official Forms */}
            <div className="vs-journey-item">
              <div className="vs-journey-spine" aria-hidden="true">
                <span className="vs-journey-node">04</span>
              </div>
              <article className="vs-journey-card">
                <div className="vs-journey-surface">
                  <div className="vs-journey-copy">
                    <div className="vs-journey-top-meta">
                      <span className="meta-pill meta-pill--accent">Chuẩn 4 Biểu mẫu Đề cương</span>
                      <FileCheck2 size={20} color="var(--accent-primary)" aria-hidden="true" />
                    </div>
                    <h3 style={{ margin: 0 }}>
                      Biên bản thành lập, Quy tắc, Kế hoạch giao tiếp & Tiến độ
                    </h3>
                    <p style={{ color: 'var(--text-secondary)', margin: 0 }}>
                      Hệ thống hóa đầy đủ Hợp đồng thành lập nhóm, nguyên tắc ứng xử, cơ chế thưởng
                      – phạt, kế hoạch giao tiếp 24h, kho Google Drive và bảng theo dõi tiến độ định
                      kỳ.
                    </p>
                  </div>

                  <div className="vs-journey-deliverables">
                    <ul className="vs-deliverable-list">
                      <li>
                        <span className="vs-deliverable-dot" aria-hidden="true" />
                        <span>Hợp đồng thành lập nhóm & Nguyên tắc cam kết 24h</span>
                      </li>
                      <li>
                        <span className="vs-deliverable-dot" aria-hidden="true" />
                        <span>Lộ trình 5 giai đoạn từ Khởi động đến Bảo vệ cuối kỳ</span>
                      </li>
                    </ul>
                    <div className="vs-journey-actions">
                      <button
                        type="button"
                        className="btn btn--secondary btn--compact"
                        onClick={() => onNavigate('governance')}
                      >
                        Mở Hồ sơ Quản trị Nhóm
                        <ArrowRight size={16} className="vs-arrow-glide" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
