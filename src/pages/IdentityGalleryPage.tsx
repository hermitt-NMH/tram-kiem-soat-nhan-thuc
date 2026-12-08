import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Expand,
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

interface BrandSwatch {
  hex: string;
  name: string;
  roleTitle: string;
  roleDetail: string;
  contrastNote: string;
}

const BRAND_SWATCHES: BrandSwatch[] = [
  {
    hex: '#0E5CAD',
    name: 'Xanh Khoa Học HCMUS (Logo)',
    roleTitle: 'Màu nhận diện biểu tượng số 8 vô cực & bản sắc CNTT',
    roleDetail:
      'Sắc xanh biểu trưng trên Logo chính thức của nhóm Yêu Khoa Học Chọn Tự Nhiên — thích ứng sắc xanh sáng phát quang trên nền tối và xanh coban đậm sắc nét trên nền sáng.',
    contrastNote: 'Tương phản 6,4:1 (AA+) trên nền giấy hồ sơ #F7F5F0',
  },
  {
    hex: '#124E5B',
    name: 'Xanh Hải Quân Thực Chứng',
    roleTitle: 'Màu điều hướng & hành động chính trên giao diện',
    roleDetail:
      'Dành cho nút hành động trọng tâm, thanh điều hướng đang chọn, vòng tiêu điểm bàn phím và nền thẻ đeo.',
    contrastNote: 'Tương phản 8,6:1 (AAA) trên nền giấy hồ sơ #F7F5F0',
  },
  {
    hex: '#B83324',
    name: 'Đỏ Niêm Phong Vật Chứng',
    roleTitle: 'Cảnh báo lựa chọn mù quáng (Part 1)',
    roleDetail:
      'Đánh dấu trạng thái lựa chọn ban đầu chưa kiểm chứng, tầng Vincible Ignorance và điểm chốt niêm phong trên 6 vật chứng.',
    contrastNote: 'Tương phản 5,4:1 (AA+) trên nền cảnh báo #FCECE9',
  },
  {
    hex: '#156849',
    name: 'Xanh Lục Kiểm Chứng',
    roleTitle: 'Trạng thái sau Tua Ngược (Part 3)',
    roleDetail:
      'Biểu thị quyết định đã nâng cấp nhận thức sau khi kiểm chứng thông tin, lộ trình hoàn thành và khung giải pháp 3 bước.',
    contrastNote: 'Tương phản 6,1:1 (AA+) trên nền xác nhận #E6F5EE',
  },
];

const LOGO_SURFACES: Array<{
  key: LogoSurfaceMode;
  label: string;
  fileHint: string;
  surfaceCode: string;
  usageNote: string;
}> = [
  {
    key: 'paper',
    label: 'Nền giấy hồ sơ',
    fileHint: 'logo-light.png',
    surfaceCode: '#F7F5F0 · Archival Paper',
    usageNote: 'Dùng trên cuốn báo cáo in ấn, tài liệu học thuật và thẻ đeo mặt trước.',
  },
  {
    key: 'slate',
    label: 'Nền than đá điện ảnh',
    fileHint: 'logo-dark.png',
    surfaceCode: '#161E26 · Slate Cinema',
    usageNote: 'Dùng trên khung mở đầu video 8–9 phút, Poster đồ án và mặt sau thẻ đeo.',
  },
  {
    key: 'grid',
    label: 'Nền lưới tỷ lệ kỹ thuật',
    fileHint: 'logo-light.png · 9:4 Grid',
    surfaceCode: '1X Scale · Vùng an toàn',
    usageNote: 'Kiểm tra cân bằng khoảng trống, trục đồng tâm thấu kính và chữ viết tiếng Việt.',
  },
];

export const IdentityGalleryPage: React.FC = () => {
  const [logoSurface, setLogoSurface] = useState<LogoSurfaceMode>('paper');
  const [selectedSwatchHex, setSelectedSwatchHex] = useState<string>(BRAND_SWATCHES[0].hex);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);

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
    dateLabel: m.filmRole,
    contextNote: `Đặt ảnh chân dung tại public/assets/members/${m.id}.jpg để tự động hiển thị.`,
    imagePath: m.avatarPath,
    codeTag: m.shortName,
  }));

  const allGalleryItems = [
    ...galleryPhotos.map((g: GalleryPhoto) => ({
      ...g,
      codeTag: undefined,
    })),
    ...memberGalleryItems,
  ];

  const combinedGallery = allGalleryItems.filter((item) =>
    galleryFilter === 'all' ? true : item.category === galleryFilter
  );

  const teamCount = galleryPhotos.filter((g) => g.category === 'team').length;
  const btsCount = galleryPhotos.filter((g) => g.category === 'bts').length;

  const activeLightboxItem =
    lightboxIndex !== null && combinedGallery[lightboxIndex]
      ? combinedGallery[lightboxIndex]
      : null;

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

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

  const handleSwatchClick = (hex: string) => {
    setSelectedSwatchHex(hex);
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(hex).catch(() => {
        /* Clipboard unavailable in restricted contexts — still update inspected swatch */
      });
    }
    setCopiedHex(hex);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedHex(null);
    }, 2000);
  };

  const activeSurfaceMeta =
    LOGO_SURFACES.find((s) => s.key === logoSurface) || LOGO_SURFACES[0];
  const activeSwatch =
    BRAND_SWATCHES.find((s) => s.hex === selectedSwatchHex) || BRAND_SWATCHES[0];

  const isFlipped = badgeSide === 'back';
  const normalizedBadgeDimensions = brandIdentitySpecs.badgeSpec.dimensions.replace(
    /^chuẩn\s+/i,
    ''
  );

  return (
    <div>
      {/* Section 1: Brand Logo System & Interactive Surface Switcher */}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2>Thiết kế Logo & Hệ thống Nhận diện Nhóm</h2>
              <p className="section-lead">
                Bộ nhận diện thị giác kết nối tinh thần thực chứng của tên nhóm <strong>{projectMeta.teamName}</strong> với bối cảnh <strong>{projectMeta.filmSetting}</strong>.
              </p>
            </div>
          </div>

          <div className="pc-logo-shell">
            {/* Left: Interactive Logo Stage with Background Surface Switcher */}
            <div className="surface-card pc-doc-card">
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '10px',
                }}
              >
                <h3 style={{ margin: 0 }}>Kiểm chứng hiển thị Logo theo bề mặt</h3>
                <span className="mono" style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  {activeSurfaceMeta.fileHint}
                </span>
              </div>

              <div
                className="pc-surface-switcher"
                role="tablist"
                aria-label="Chọn bề mặt kiểm thử hiển thị Logo"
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
                  alt={`Logo nhóm ${projectMeta.teamName} trên ${activeSurfaceMeta.label}`}
                  variant={logoSurface === 'slate' ? 'logo-dark' : 'logo-light'}
                  logoSurface={logoSurface}
                />
              </div>

              <div className="pc-logo-meta-row">
                <span className="mono" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                  {activeSurfaceMeta.surfaceCode}
                </span>
                <span>{activeSurfaceMeta.usageNote}</span>
              </div>
            </div>

            {/* Right: Interactive Brand Color Swatch Copy & Role Inspector */}
            <div className="surface-card pc-doc-card">
              <div>
                <h3 style={{ marginBottom: '4px' }}>Bảng màu nhận diện chuẩn xác</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  Bấm vào từng mã màu để sao chép mã Hex và kiểm tra vai trò ứng dụng trong hệ thống.
                </p>
              </div>

              <div className="pc-swatch-list">
                {BRAND_SWATCHES.map((swatch) => {
                  const isSelected = selectedSwatchHex === swatch.hex;
                  const isCopied = copiedHex === swatch.hex;
                  return (
                    <button
                      key={swatch.hex}
                      type="button"
                      className={`pc-swatch-chip ${isSelected ? 'pc-swatch-chip--active' : ''}`}
                      aria-pressed={isSelected}
                      onClick={() => handleSwatchClick(swatch.hex)}
                    >
                      <span
                        aria-hidden="true"
                        className="pc-swatch-block"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <span>
                        <span className="pc-swatch-title">{swatch.name}</span>
                        <span className="pc-swatch-hex">{swatch.hex}</span>
                      </span>
                      <span
                        className={`pc-swatch-copy-tag ${
                          isCopied ? 'pc-swatch-copy-tag--copied' : ''
                        }`}
                      >
                        {isCopied ? (
                          <>
                            <Check size={13} aria-hidden="true" />
                            Đã chép
                          </>
                        ) : (
                          <>
                            <Copy size={13} aria-hidden="true" />
                            Chép mã
                          </>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="pc-swatch-detail" aria-live="polite">
                <strong style={{ display: 'block', fontFamily: 'var(--font-display)', marginBottom: '4px' }}>
                  {activeSwatch.name} (<span className="mono">{activeSwatch.hex}</span>) — {activeSwatch.roleTitle}
                </strong>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                  {activeSwatch.roleDetail}
                </p>
                <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--accent-primary)', fontWeight: 600 }}>
                  {activeSwatch.contrastNote}
                </span>
              </div>
            </div>
          </div>

          <div className="card-grid-3">
            {brandIdentitySpecs.logoConcept.symbolism.map((sym, idx) => (
              <article key={idx} className="surface-card">
                <h3 style={{ fontSize: '1.1rem' }}>{sym.element}</h3>
                <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)' }}>{sym.meaning}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Tactile Click-to-Flip Crew Pass (54x86mm) */}
      <section className="section section--subtle">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2>Thiết kế Thẻ đeo Nhóm (Crew Pass — Mặt trước & Mặt sau)</h2>
              <p className="section-lead">
                Quy cách {normalizedBadgeDimensions}. Chọn từng thành viên bên phải và bấm trực tiếp vào thẻ đeo (hoặc nút chuyển mặt) để lật xem hai mặt.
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
                  Mặt trước thẻ đeo
                </button>
                <button
                  type="button"
                  aria-pressed={isFlipped}
                  className={`tab-btn ${isFlipped ? 'tab-btn--active' : ''}`}
                  onClick={() => setBadgeSide('back')}
                >
                  <FlipHorizontal2 size={16} aria-hidden="true" />
                  Mặt sau thẻ đeo
                </button>
              </div>

              <div className="pc-lanyard-assembly">
                {/* Realistic Lanyard Ribbon & Swivel Clasp */}
                <div className="pc-lanyard-clasp" aria-hidden="true">
                  <div className="pc-lanyard-strap" />
                  <div className="pc-lanyard-metal" />
                  <div className="pc-lanyard-hook" />
                </div>

                {/* Click-Triggered 3D Flip Stage (Zero Hover Tilt) */}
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
                                <div className="mono" style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                                  ID: YKH-0{badgeMember.order}
                                </div>
                                <div
                                  className="mono"
                                  style={{
                                    fontSize: '0.69rem',
                                    color: 'var(--text-muted)',
                                    overflow: 'hidden',
                                    textOverflow: 'ellipsis',
                                    whiteSpace: 'nowrap',
                                  }}
                                >
                                  #/thanh-vien/{badgeMember.id}
                                </div>
                              </div>
                              <QrCode size={30} color="var(--accent-primary)" aria-hidden="true" style={{ flexShrink: 0 }} />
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
                              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.92rem' }}>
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
                                  <span>Đúng giờ họp nhóm, thu âm lồng tiếng & dựng video AI; phản hồi thông báo trong vòng 24 giờ.</span>
                                </div>
                                <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                                  <ShieldCheck size={16} color="#8ED1B7" style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                                  <span>Xin phép lịch sự người tham gia khi khảo sát ý kiến sinh viên tại trường.</span>
                                </div>
                                <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                                  <ShieldCheck size={16} color="#8ED1B7" style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                                  <span>Kiểm chứng nguồn dữ liệu trước khi xuất bản vào video và báo cáo.</span>
                                </div>
                              </div>
                            </div>

                            <div className="pc-pass-footer-back">
                              <span>Nhóm sản xuất {projectMeta.teamName}</span>
                              <span className="mono" style={{ color: '#8ED1B7', fontWeight: 600 }}>
                                YKH-0{badgeMember.order}
                              </span>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </button>
                </div>
              </div>

              <p className="pc-pass-hint">
                Bấm trực tiếp vào thẻ đeo hoặc nút phía trên để lật hai mặt (54 × 86 mm).
              </p>
            </div>

            {/* Badge Controls & Specifications */}
            <div className="surface-card">
              <h3>Chọn thành viên để xem Thẻ đeo tương ứng</h3>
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
                  Cấu trúc thông tin Mặt trước:
                </strong>
                <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '0.92rem', display: 'grid', gap: '4px' }}>
                  {brandIdentitySpecs.badgeSpec.frontElements.map((el, i) => (
                    <li key={i}>{el}</li>
                  ))}
                </ul>
              </div>

              <div className="lit-panel">
                <strong style={{ display: 'block', fontFamily: 'var(--font-display)', marginBottom: '6px' }}>
                  Cấu trúc thông tin Mặt sau:
                </strong>
                <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '0.92rem', display: 'grid', gap: '4px' }}>
                  {brandIdentitySpecs.badgeSpec.backElements.map((el, i) => (
                    <li key={i}>{el}</li>
                  ))}
                </ul>
              </div>

              <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                <strong>Ghi chú cho Tổ thiết kế Thẻ đeo:</strong> Khi hoàn tất bản thiết kế đồ họa, lưu hai mặt thành{' '}
                <code className="pc-inline-code">public/assets/badges/the-deo-mat-truoc.png</code> và{' '}
                <code className="pc-inline-code">the-deo-mat-sau.png</code> để tự động thay thế khung mô phỏng bên trái.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Team & Member Photo Gallery + Keyboard Lightbox */}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2>Thư viện Hình ảnh Nhóm, Thành viên & Hậu trường</h2>
              <p className="section-lead">
                Lưu trữ hình ảnh chính thức của tập thể 8 thành viên và nhật ký minh chứng xuyên suốt quá trình họp nhóm, khảo sát sinh viên, thu âm lồng tiếng và dựng video AI cho 6 vật chứng.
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
              Ảnh tập thể nhóm ({teamCount})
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
              Hậu trường & Họp nhóm ({btsCount})
            </button>
          </div>

          <div key={galleryFilter} className="card-grid-3 pc-settle">
            {combinedGallery.map((photo, idx) => (
              <article key={photo.id} className="pc-member-card">
                <div className="pc-member-media">
                  <div className="pc-member-media-inner">
                    <SmartAsset
                      src={photo.imagePath}
                      alt={photo.title}
                      variant={photo.category === 'member' ? 'member' : 'gallery'}
                      label={photo.categoryLabel}
                      sublabel={photo.dateLabel}
                      codeTag={photo.codeTag}
                    />
                  </div>
                </div>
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
                      onClick={() => setLightboxIndex(idx)}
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
        </div>
      </section>

      {/* Lightbox Modal with Prev/Next Keyboard & Button Navigation */}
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

            <div key={activeLightboxItem.id} className="pc-lightbox-stage pc-media-settle">
              <SmartAsset
                key={activeLightboxItem.id}
                src={activeLightboxItem.imagePath}
                alt={activeLightboxItem.title}
                variant={activeLightboxItem.category === 'member' ? 'member' : 'gallery'}
                label={activeLightboxItem.title}
                sublabel={activeLightboxItem.dateLabel}
                codeTag={activeLightboxItem.codeTag}
              />
            </div>

            <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', margin: 0 }}>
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
                <span className="pc-kbd-hint"> · Phím ← / →</span>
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
