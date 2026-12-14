import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Expand,
  ExternalLink,
  FlipHorizontal2,
  QrCode,
  ShieldCheck,
  X,
} from 'lucide-react';
import { projectMeta, teamMembers } from '../data/teamData';
import {
  brandIdentitySpecs,
  galleryPhotos,
  type GalleryPhoto,
} from '../data/governanceData';
import { SmartAsset, useVerifiedAsset } from '../components/SmartAsset';
import '../styles/people-craft.css';

type LogoSurfaceMode = 'paper' | 'slate' | 'grid';

const LOGO_SURFACES: Array<{
  key: LogoSurfaceMode;
  label: string;
}> = [
  { key: 'paper', label: 'Nền sáng' },
  { key: 'slate', label: 'Nền tối' },
  { key: 'grid', label: 'Nền lưới' },
];

export const IdentityGalleryPage: React.FC = () => {
  const [logoSurface, setLogoSurface] = useState<LogoSurfaceMode>('paper');
  const [selectedBadgeMemberId, setSelectedBadgeMemberId] = useState<string>(teamMembers[0].id);
  const [badgeSide, setBadgeSide] = useState<'front' | 'back'>('front');
  const [customBadgeFailed, setCustomBadgeFailed] = useState<{ front: boolean; back: boolean }>({
    front: false,
    back: false,
  });

  const [galleryFilter, setGalleryFilter] = useState<'all' | 'team' | 'member' | 'bts'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const lightboxCloseBtnRef = useRef<HTMLButtonElement | null>(null);

  const badgeMember =
    teamMembers.find((m) => m.id === selectedBadgeMemberId) || teamMembers[0];

  const hasVerifiedFrontBadge = useVerifiedAsset(projectMeta.brandAssets.badgeFrontImage);
  const hasVerifiedBackBadge = useVerifiedAsset(projectMeta.brandAssets.badgeBackImage);

  const showCustomFront = hasVerifiedFrontBadge && !customBadgeFailed.front;
  const showCustomBack = hasVerifiedBackBadge && !customBadgeFailed.back;

  const memberGalleryItems = teamMembers.map((m) => ({
    id: `mem-photo-${m.id}`,
    category: 'member' as const,
    categoryLabel: 'Chân dung thành viên',
    title: m.fullName,
    dateLabel: m.teamRole,
    contextNote: `Vai lồng tiếng Kịch bản V5: ${m.filmRole}.`,
    imagePath: m.avatarPath,
    codeTag: m.shortName,
    avatarPosition: m.avatarPosition,
    frameBg: undefined as string | undefined,
  }));

  const allGalleryItems = [
    ...galleryPhotos.map((g: GalleryPhoto) => ({
      ...g,
      codeTag: undefined as string | undefined,
      avatarPosition: undefined as string | undefined,
    })),
    ...memberGalleryItems,
  ];

  const combinedGallery = allGalleryItems.filter((item) =>
    galleryFilter === 'all' ? true : item.category === galleryFilter
  );

  const artworkEntries = combinedGallery
    .map((photo, index) => ({ photo, index }))
    .filter(({ photo }) => photo.category !== 'member');
  const memberEntries = combinedGallery
    .map((photo, index) => ({ photo, index }))
    .filter(({ photo }) => photo.category === 'member');

  const teamCount = galleryPhotos.filter((g) => g.category === 'team').length;
  const btsCount = galleryPhotos.filter((g) => g.category === 'bts').length;

  const activeLightboxItem =
    lightboxIndex !== null && combinedGallery[lightboxIndex]
      ? combinedGallery[lightboxIndex]
      : null;
  const isActiveLightboxRealAsset = useVerifiedAsset(activeLightboxItem?.imagePath ?? '');

  useEffect(() => {
    if (lightboxIndex === null) return;
    lightboxCloseBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + combinedGallery.length) % combinedGallery.length
        );
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % combinedGallery.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, combinedGallery.length]);

  const handleFilterChange = (nextFilter: 'all' | 'team' | 'member' | 'bts') => {
    setGalleryFilter(nextFilter);
    setLightboxIndex(null);
  };

  const isFlipped = badgeSide === 'back';

  return (
    <div>
      {/* Section 1: Brand Logo System */}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2>Thiết kế Logo Nhóm</h2>
              <p className="section-lead">
                Biểu trưng chính thức của nhóm <strong>{projectMeta.teamName}</strong> gắn kết bản sắc sinh viên Công nghệ Thông tin — Trường ĐH Khoa học Tự nhiên (HCMUS).
              </p>
            </div>
          </div>

          <div className="pc-logo-shell">
            {/* Left: Clean Logo Showcase with 3 Surface Modes */}
            <div className="surface-card pc-doc-card">
              <div
                className="pc-surface-switcher"
                role="tablist"
                aria-label="Chọn nền xem Logo"
              >
                {LOGO_SURFACES.map((surface) => {
                  const isActive = logoSurface === surface.key;
                  return (
                    <button
                      key={surface.key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`pc-surface-btn ${isActive ? 'pc-surface-btn--active' : ''}`}
                      onClick={() => setLogoSurface(surface.key)}
                    >
                      <span
                        aria-hidden="true"
                        className={`pc-surface-dot pc-surface-dot--${surface.key}`}
                      />
                      <span>{surface.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className={`pc-logo-stage pc-logo-stage--${logoSurface}`}>
                <SmartAsset
                  key={logoSurface}
                  src={
                    logoSurface === 'slate'
                      ? projectMeta.brandAssets.logoDark
                      : projectMeta.brandAssets.logoLight
                  }
                  alt={`Logo nhóm ${projectMeta.teamName}`}
                  variant={logoSurface === 'slate' ? 'logo-dark' : 'logo-light'}
                  logoSurface={logoSurface}
                />
              </div>
            </div>

            {/* Right: Concise Logo Meaning */}
            <div className="surface-card pc-doc-card" style={{ justifyContent: 'space-between' }}>
              <h3 style={{ margin: 0 }}>Ý nghĩa biểu trưng</h3>
              <div style={{ display: 'grid', gap: '14px' }}>
                {brandIdentitySpecs.logoConcept.symbolism.map((sym, idx) => (
                  <div key={idx} className="lit-panel">
                    <strong
                      style={{
                        display: 'block',
                        fontFamily: 'var(--font-display)',
                        fontSize: '0.96rem',
                        marginBottom: '4px',
                        color: 'var(--text-primary)',
                      }}
                    >
                      {sym.element}
                    </strong>
                    <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', margin: 0 }}>
                      {sym.meaning}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Tactile Click-to-Flip Crew Pass */}
      <section className="section section--subtle">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2>Thiết kế Thẻ đeo Nhóm (Crew Pass)</h2>
              <p className="section-lead">
                Chọn từng thành viên bên phải và bấm vào thẻ để lật xem mặt trước và mặt sau.
              </p>
            </div>
          </div>

          <div className="card-grid-2" style={{ alignItems: 'center' }}>
            {/* Interactive Click-to-Flip 2-Sided Crew Badge */}
            <div className="pc-badge-stage">
              <div className="pc-badge-controls" role="group" aria-label="Chọn mặt hiển thị thẻ đeo">
                <button
                  type="button"
                  aria-pressed={!isFlipped}
                  className={`tab-btn ${!isFlipped ? 'tab-btn--active' : ''}`}
                  onClick={() => setBadgeSide('front')}
                >
                  <FlipHorizontal2 size={16} aria-hidden="true" />
                  Mặt trước
                </button>
                <button
                  type="button"
                  aria-pressed={isFlipped}
                  className={`tab-btn ${isFlipped ? 'tab-btn--active' : ''}`}
                  onClick={() => setBadgeSide('back')}
                >
                  <FlipHorizontal2 size={16} aria-hidden="true" />
                  Mặt sau
                </button>
              </div>

              <div className="pc-lanyard-assembly">
                <div className="pc-lanyard-clasp" aria-hidden="true">
                  <div className="pc-lanyard-strap" />
                  <div className="pc-lanyard-metal" />
                  <div className="pc-lanyard-hook" />
                </div>

                <div className="pc-pass-scene">
                  <button
                    type="button"
                    className="pc-pass-trigger"
                    aria-pressed={isFlipped}
                    aria-label={
                      isFlipped
                        ? `Đang xem mặt sau thẻ đeo của ${badgeMember.fullName}. Bấm để lật sang mặt trước.`
                        : `Đang xem mặt trước thẻ đeo của ${badgeMember.fullName}. Bấm để lật sang mặt sau.`
                    }
                    onClick={() => setBadgeSide((prev) => (prev === 'front' ? 'back' : 'front'))}
                  >
                    <div className={`pc-pass-card ${isFlipped ? 'pc-pass-card--flipped' : ''}`}>
                      {/* FRONT FACE */}
                      <div className="pc-pass-face pc-pass-face--front" aria-hidden={isFlipped}>
                        {showCustomFront ? (
                          <img
                            src={projectMeta.brandAssets.badgeFrontImage}
                            alt={`Thiết kế thẻ đeo mặt trước của ${badgeMember.fullName}`}
                            onError={() =>
                              setCustomBadgeFailed((prev) => ({ ...prev, front: true }))
                            }
                            style={{ width: '100%', height: '100%', flex: 1, objectFit: 'cover', display: 'block' }}
                          />
                        ) : (
                          <>
                            <div className="pc-pass-header-front">
                              <div className="pc-pass-slot pc-pass-slot--front" />
                              <div
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  gap: '8px',
                                }}
                              >
                                <img
                                  src={projectMeta.brandAssets.logoDark}
                                  alt=""
                                  style={{ width: '28px', height: '34px', objectFit: 'contain', flexShrink: 0 }}
                                />
                                <div style={{ textAlign: 'left' }}>
                                  <div
                                    style={{
                                      fontFamily: 'var(--font-display)',
                                      fontWeight: 800,
                                      fontSize: '0.82rem',
                                      letterSpacing: '0.02em',
                                    }}
                                  >
                                    {projectMeta.teamName}
                                  </div>
                                  <div className="mono" style={{ fontSize: '0.66rem', opacity: 0.9, marginTop: '1px' }}>
                                    TRẠM KIỂM SOÁT NHẬN THỨC · CREW PASS
                                  </div>
                                </div>
                              </div>
                            </div>

                            <div className="pc-pass-body-front">
                              <div className="pc-pass-avatar">
                                <SmartAsset
                                  key={badgeMember.id}
                                  src={badgeMember.avatarPath}
                                  alt={badgeMember.fullName}
                                  variant="member"
                                  codeTag={badgeMember.shortName}
                                  objectPosition={badgeMember.avatarPosition}
                                />
                              </div>

                              <div>
                                <div
                                  style={{
                                    fontFamily: 'var(--font-display)',
                                    fontWeight: 800,
                                    fontSize: '1.06rem',
                                    color: 'var(--text-primary)',
                                  }}
                                >
                                  {badgeMember.fullName}
                                </div>
                                <div
                                  className="mono"
                                  style={{
                                    fontSize: '0.76rem',
                                    color: 'var(--accent-primary)',
                                    fontWeight: 700,
                                    marginTop: '2px',
                                  }}
                                >
                                  MSSV {badgeMember.studentId}
                                  {badgeMember.isLeader ? ' · Nhóm trưởng' : ''}
                                </div>
                                <div
                                  style={{
                                    fontSize: '0.8rem',
                                    color: 'var(--text-secondary)',
                                    marginTop: '3px',
                                    lineHeight: 1.32,
                                  }}
                                >
                                  {badgeMember.teamRole}
                                </div>
                              </div>

                              <div className="pc-pass-role-pill">
                                Vai lồng tiếng: {badgeMember.filmRole}
                              </div>
                            </div>

                            <div className="pc-pass-footer-front">
                              <div style={{ textAlign: 'left', minWidth: 0 }}>
                                <div style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                                  HCMUS · Khoa CNTT
                                </div>
                                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                                  Kỹ năng mềm {projectMeta.academicYear}
                                </div>
                              </div>
                              <QrCode size={28} color="var(--accent-primary)" aria-hidden="true" style={{ flexShrink: 0 }} />
                            </div>
                          </>
                        )}
                      </div>

                      {/* BACK FACE */}
                      <div className="pc-pass-face pc-pass-face--back" aria-hidden={!isFlipped}>
                        {showCustomBack ? (
                          <img
                            src={projectMeta.brandAssets.badgeBackImage}
                            alt={`Thiết kế thẻ đeo mặt sau của ${badgeMember.fullName}`}
                            onError={() =>
                              setCustomBadgeFailed((prev) => ({ ...prev, back: true }))
                            }
                            style={{ width: '100%', height: '100%', flex: 1, objectFit: 'cover', display: 'block' }}
                          />
                        ) : (
                          <>
                            <div className="pc-pass-header-back">
                              <div className="pc-pass-slot pc-pass-slot--back" />
                              <div
                                style={{
                                  fontFamily: 'var(--font-display)',
                                  fontWeight: 700,
                                  fontSize: '0.92rem',
                                  letterSpacing: '0.03em',
                                }}
                              >
                                NGUYÊN TẮC TÁC NGHIỆP
                              </div>
                              <div className="mono" style={{ fontSize: '0.73rem', color: '#9FB0C0', marginTop: '2px' }}>
                                {projectMeta.topicCode} · {projectMeta.academicYear}
                              </div>
                            </div>

                            <div className="pc-pass-body-back">
                              <div className="pc-pass-slogan-box">
                                <strong style={{ display: 'block', color: '#8ED1B7', marginBottom: '4px', fontSize: '0.82rem' }}>
                                  Phương châm nhóm:
                                </strong>
                                <span style={{ color: '#F4F0E8', lineHeight: 1.45 }}>
                                  “{projectMeta.teamSlogan}”
                                </span>
                              </div>

                              <div style={{ display: 'grid', gap: '10px', color: '#D5CFC2' }}>
                                <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                                  <ShieldCheck size={16} color="#8ED1B7" style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                                  <span>Đúng giờ họp nhóm, thu âm lồng tiếng & dựng video AI; phản hồi trong 24 giờ.</span>
                                </div>
                                <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                                  <ShieldCheck size={16} color="#8ED1B7" style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                                  <span>Tôn trọng quyền riêng tư và xin phép lịch sự khi khảo sát sinh viên.</span>
                                </div>
                                <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                                  <ShieldCheck size={16} color="#8ED1B7" style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                                  <span>Kiểm chứng nguồn dữ liệu trước khi xuất bản vào video và báo cáo.</span>
                                </div>
                              </div>
                            </div>

                            <div className="pc-pass-footer-back">
                              <span>{projectMeta.teamName}</span>
                              <span>HCMUS</span>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </button>
                </div>
              </div>
            </div>

            {/* Badge Member Selector & Structure */}
            <div className="surface-card">
              <h3>Chọn thành viên</h3>
              <div className="pc-member-picker-grid">
                {teamMembers.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    aria-pressed={selectedBadgeMemberId === m.id}
                    className={`tab-btn pc-member-pick-btn ${
                      selectedBadgeMemberId === m.id ? 'tab-btn--active' : ''
                    }`}
                    onClick={() => setSelectedBadgeMemberId(m.id)}
                  >
                    {m.order}. {m.shortName}
                  </button>
                ))}
              </div>

              <div className="lit-panel">
                <strong style={{ display: 'block', fontFamily: 'var(--font-display)', marginBottom: '6px' }}>
                  Thông tin Mặt trước
                </strong>
                <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '0.92rem', display: 'grid', gap: '4px' }}>
                  {brandIdentitySpecs.badgeSpec.frontElements.map((el, i) => (
                    <li key={i}>{el}</li>
                  ))}
                </ul>
              </div>

              <div className="lit-panel">
                <strong style={{ display: 'block', fontFamily: 'var(--font-display)', marginBottom: '6px' }}>
                  Thông tin Mặt sau
                </strong>
                <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '0.92rem', display: 'grid', gap: '4px' }}>
                  {brandIdentitySpecs.badgeSpec.backElements.map((el, i) => (
                    <li key={i}>{el}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Team Artwork & Member Portrait Gallery */}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2>Thư viện Hình ảnh & Ấn phẩm Nhóm</h2>
              <p className="section-lead">
                Các ấn phẩm minh họa chính thức của nhóm và chân dung 8 thành viên.
              </p>
            </div>
          </div>

          <div className="filter-bar" role="group" aria-label="Lọc danh mục hình ảnh" style={{ marginBottom: '28px' }}>
            <button
              type="button"
              aria-pressed={galleryFilter === 'all'}
              className={`tab-btn ${galleryFilter === 'all' ? 'tab-btn--active' : ''}`}
              onClick={() => handleFilterChange('all')}
            >
              Tất cả ({allGalleryItems.length})
            </button>
            <button
              type="button"
              aria-pressed={galleryFilter === 'team'}
              className={`tab-btn ${galleryFilter === 'team' ? 'tab-btn--active' : ''}`}
              onClick={() => handleFilterChange('team')}
            >
              Ấn phẩm & Hình ảnh nhóm ({teamCount})
            </button>
            <button
              type="button"
              aria-pressed={galleryFilter === 'member'}
              className={`tab-btn ${galleryFilter === 'member' ? 'tab-btn--active' : ''}`}
              onClick={() => handleFilterChange('member')}
            >
              Chân dung 8 thành viên ({memberGalleryItems.length})
            </button>
            <button
              type="button"
              aria-pressed={galleryFilter === 'bts'}
              className={`tab-btn ${galleryFilter === 'bts' ? 'tab-btn--active' : ''}`}
              onClick={() => handleFilterChange('bts')}
            >
              Hậu trường dựng AI ({btsCount})
            </button>
          </div>

          <div key={galleryFilter} className="pc-gallery-stack pc-settle">
            {artworkEntries.length > 0 && (
              <div
                className={
                  artworkEntries.length === 1 ? 'pc-gallery-solo' : 'card-grid-2'
                }
              >
                {artworkEntries.map(({ photo, index }) => (
                  <article key={photo.id} className="pc-member-card">
                    <button
                      type="button"
                      className="pc-media-zoom-trigger pc-gallery-artwork-media"
                      style={{ backgroundColor: photo.frameBg || '#121921' }}
                      aria-label={`Phóng to ${photo.title}`}
                      onClick={() => setLightboxIndex(index)}
                    >
                      <div className="pc-member-media-inner">
                        <SmartAsset
                          src={photo.imagePath}
                          alt={photo.title}
                          variant={photo.id === 'gal-team-poster' ? 'poster' : 'gallery'}
                          label={photo.categoryLabel}
                          sublabel={photo.dateLabel}
                          fit="contain"
                        />
                      </div>
                    </button>
                    <div className="pc-member-body">
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '8px',
                          flexWrap: 'wrap',
                        }}
                      >
                        <span className="meta-pill">{photo.categoryLabel}</span>
                        <button
                          type="button"
                          className="btn btn--secondary btn--compact"
                          aria-label={`Phóng to ${photo.title}`}
                          onClick={() => setLightboxIndex(index)}
                        >
                          <Expand size={14} aria-hidden="true" />
                          Xem lớn
                        </button>
                      </div>
                      <h3 style={{ fontSize: '1.05rem', marginBottom: '2px' }}>{photo.title}</h3>
                      <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                        {photo.dateLabel}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {memberEntries.length > 0 && (
              <div className="card-grid-4">
                {memberEntries.map(({ photo, index }) => (
                  <article key={photo.id} className="pc-member-card">
                    <button
                      type="button"
                      className="pc-media-zoom-trigger pc-member-media pc-member-media--portrait"
                      aria-label={`Phóng to chân dung ${photo.title}`}
                      onClick={() => setLightboxIndex(index)}
                    >
                      <div className="pc-member-media-inner">
                        <SmartAsset
                          src={photo.imagePath}
                          alt={photo.title}
                          variant="member"
                          label={photo.categoryLabel}
                          sublabel={photo.dateLabel}
                          codeTag={photo.codeTag}
                          objectPosition={photo.avatarPosition}
                        />
                      </div>
                    </button>
                    <div className="pc-member-body">
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '8px',
                          flexWrap: 'wrap',
                        }}
                      >
                        <span className="meta-pill">{photo.categoryLabel}</span>
                        <button
                          type="button"
                          className="btn btn--secondary btn--compact"
                          aria-label={`Phóng to ${photo.title}`}
                          onClick={() => setLightboxIndex(index)}
                        >
                          <Expand size={14} aria-hidden="true" />
                          Xem lớn
                        </button>
                      </div>
                      <h3 style={{ fontSize: '1.02rem', marginBottom: '2px' }}>{photo.title}</h3>
                      <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                        {photo.dateLabel}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          onClick={() => setLightboxIndex(null)}
        >
          <div className="pc-lightbox-panel" onClick={(e) => e.stopPropagation()}>
            <div className="pc-lightbox-head">
              <div style={{ minWidth: 0 }}>
                <h3 style={{ margin: '0 0 4px' }}>{activeLightboxItem.title}</h3>
                <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  {activeLightboxItem.dateLabel}
                </span>
              </div>
              <div className="pc-lightbox-actions">
                {isActiveLightboxRealAsset && (
                  <a
                    href={activeLightboxItem.imagePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--secondary btn--compact"
                    aria-label={`Mở ảnh gốc ${activeLightboxItem.title} ở tab mới`}
                  >
                    <ExternalLink size={15} aria-hidden="true" />
                    <span className="pc-lightbox-open-label">Mở ảnh gốc</span>
                  </a>
                )}
                <button
                  ref={lightboxCloseBtnRef}
                  type="button"
                  className="btn btn--secondary btn--compact"
                  style={{ minWidth: '44px', minHeight: '44px', flexShrink: 0 }}
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Đóng cửa sổ xem ảnh"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div
              key={activeLightboxItem.id}
              className="pc-lightbox-stage pc-media-settle"
              style={{ backgroundColor: activeLightboxItem.frameBg || '#121921' }}
            >
              <SmartAsset
                key={activeLightboxItem.id}
                src={activeLightboxItem.imagePath}
                alt={activeLightboxItem.title}
                variant={
                  activeLightboxItem.category === 'member'
                    ? 'member'
                    : activeLightboxItem.id === 'gal-team-poster'
                      ? 'poster'
                      : 'gallery'
                }
                label={activeLightboxItem.title}
                sublabel={activeLightboxItem.dateLabel}
                codeTag={activeLightboxItem.codeTag}
                fit="contain"
              />
            </div>

            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', margin: 0 }}>
              {activeLightboxItem.contextNote}
            </p>

            <div className="pc-lightbox-nav">
              <button
                type="button"
                className="btn btn--secondary btn--compact"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + combinedGallery.length) % combinedGallery.length
                  )
                }
              >
                <ArrowLeft size={16} aria-hidden="true" />
                Ảnh trước
              </button>

              <span className="pc-lightbox-counter" aria-live="polite">
                {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                {String(combinedGallery.length).padStart(2, '0')}
              </span>

              <button
                type="button"
                className="btn btn--secondary btn--compact"
                onClick={() => setLightboxIndex((lightboxIndex + 1) % combinedGallery.length)}
              >
                Ảnh tiếp theo
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
