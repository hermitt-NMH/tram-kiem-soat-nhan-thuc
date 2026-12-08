import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Check, Menu, MonitorPlay, X } from 'lucide-react';
import { projectMeta } from '../data/teamData';
import { useScrollProgress } from '../hooks/useMotion';

export type RouteKey = 'overview' | 'research' | 'museum' | 'members' | 'identity' | 'governance';

interface HeaderProps {
  activeRoute: RouteKey;
  onNavigate: (route: RouteKey, memberId?: string) => void;
  onOpenPresentation: () => void;
}

const NAV_ITEMS: { key: RouteKey; shortLabel: string; fullLabel: string }[] = [
  { key: 'overview', shortLabel: 'Tổng quan', fullLabel: 'Tổng quan dự án & Nhóm' },
  { key: 'research', shortLabel: 'Nghiên cứu', fullLabel: 'Nghiên cứu & Khảo sát' },
  { key: 'museum', shortLabel: '6 Vật chứng', fullLabel: 'Bảo tàng 6 Vật chứng & Phim' },
  { key: 'members', shortLabel: 'Thành viên', fullLabel: 'Hồ sơ 8 Thành viên' },
  { key: 'identity', shortLabel: 'Nhận diện & Ảnh', fullLabel: 'Logo, Thẻ đeo & Thư viện ảnh' },
  { key: 'governance', shortLabel: 'Quản trị', fullLabel: 'Biên bản & Kế hoạch nhóm' },
];

interface IndicatorState {
  x: number;
  width: number;
  visible: boolean;
  animated: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  activeRoute,
  onNavigate,
  onOpenPresentation,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [indicator, setIndicator] = useState<IndicatorState>({
    x: 0,
    width: 0,
    visible: false,
    animated: false,
  });

  const scrollProgress = useScrollProgress();
  const isScrolled = scrollProgress > 0.004;

  const navRef = useRef<HTMLElement | null>(null);
  const navBtnRefs = useRef<Partial<Record<RouteKey, HTMLButtonElement | null>>>({});
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);
  const hasPlacedIndicatorRef = useRef(false);

  const measureIndicator = useCallback(
    (shouldAnimate: boolean) => {
      const navEl = navRef.current;
      const activeEl = navBtnRefs.current[activeRoute];
      if (!navEl || !activeEl || activeEl.offsetWidth === 0) {
        setIndicator((prev) => (prev.visible ? { ...prev, visible: false } : prev));
        return;
      }

      const inset = 8;
      const width = Math.max(12, activeEl.offsetWidth - inset * 2);
      const x = activeEl.offsetLeft + inset;
      const animate = shouldAnimate && hasPlacedIndicatorRef.current;
      hasPlacedIndicatorRef.current = true;

      setIndicator((prev) => {
        if (
          prev.visible &&
          Math.abs(prev.x - x) < 0.5 &&
          Math.abs(prev.width - width) < 0.5 &&
          prev.animated === animate
        ) {
          return prev;
        }
        return { x, width, visible: true, animated: animate };
      });
    },
    [activeRoute]
  );

  useLayoutEffect(() => {
    measureIndicator(true);
  }, [measureIndicator]);

  useEffect(() => {
    const navEl = navRef.current;
    if (!navEl) return;

    const handleResize = () => measureIndicator(false);
    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(navEl);
    }
    window.addEventListener('resize', handleResize, { passive: true });

    let cancelled = false;
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready
        .then(() => {
          if (!cancelled) measureIndicator(false);
        })
        .catch(() => {});
    }

    return () => {
      cancelled = true;
      resizeObserver?.disconnect();
      window.removeEventListener('resize', handleResize);
    };
  }, [measureIndicator]);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const desktopMq = window.matchMedia('(min-width: 1140px)');
    const handleViewportChange = (e: MediaQueryListEvent) => {
      if (e.matches) setMobileOpen(false);
    };
    if (typeof desktopMq.addEventListener === 'function') {
      desktopMq.addEventListener('change', handleViewportChange);
      return () => desktopMq.removeEventListener('change', handleViewportChange);
    }
    desktopMq.addListener(handleViewportChange);
    return () => desktopMq.removeListener(handleViewportChange);
  }, []);

  const handleSelect = (key: RouteKey) => {
    onNavigate(key);
    setMobileOpen(false);
  };

  return (
    <>
      <header className={`site-header${isScrolled ? ' site-header--scrolled' : ''}`}>
        <div className="wrap header-inner">
          <button
            type="button"
            className="brand-button"
            onClick={() => handleSelect('overview')}
            aria-label="Về trang Tổng quan Yêu Khoa Học Chọn Tự Nhiên"
          >
            <span
              className="brand-mark"
              aria-hidden="true"
              style={{ backgroundColor: '#060911', overflow: 'hidden', padding: '2px' }}
            >
              <img
                src={projectMeta.brandAssets.logoOriginal}
                alt=""
                style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
              />
            </span>
            <span className="brand-text-wrap">
              <span className="brand-title">{projectMeta.teamName}</span>
              <span className="brand-sub">{projectMeta.filmSetting}</span>
            </span>
          </button>

          <nav ref={navRef} className="desktop-nav" aria-label="Điều hướng chính">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.key}
                ref={(el) => {
                  navBtnRefs.current[item.key] = el;
                }}
                type="button"
                className={`nav-item ${activeRoute === item.key ? 'nav-item--active' : ''}`}
                aria-current={activeRoute === item.key ? 'page' : undefined}
                onClick={() => handleSelect(item.key)}
              >
                {item.shortLabel}
              </button>
            ))}
            <span
              className={`nav-active-indicator${
                indicator.animated ? ' nav-active-indicator--animated' : ''
              }`}
              aria-hidden="true"
              style={{
                opacity: indicator.visible ? 1 : 0,
                transform: `translate3d(${indicator.x}px, 0, 0) scaleX(${indicator.width})`,
              }}
            />
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="btn btn--primary header-present-btn"
              onClick={() => {
                setMobileOpen(false);
                onOpenPresentation();
              }}
              aria-label="Bật chế độ trình chiếu toàn màn hình"
              title="Bật chế độ trình chiếu toàn màn hình (Phím tắt: P)"
            >
              <MonitorPlay size={18} aria-hidden="true" />
              <span className="present-btn-label">Trình chiếu</span>
            </button>

            <button
              ref={toggleBtnRef}
              type="button"
              className={`mobile-menu-toggle${mobileOpen ? ' mobile-menu-toggle--open' : ''}`}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Đóng danh mục trang' : 'Mở danh mục trang'}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>

        <div className="scroll-progress-rail" aria-hidden="true">
          <span
            className="scroll-progress-fill"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>
      </header>

      <div
        className={`mobile-nav-backdrop${mobileOpen ? ' mobile-nav-backdrop--open' : ''}`}
        aria-hidden="true"
        onClick={() => setMobileOpen(false)}
      />

      <nav
        id="mobile-nav-drawer"
        className={`mobile-nav-drawer${mobileOpen ? ' mobile-nav-drawer--open' : ''}`}
        aria-label="Điều hướng trên thiết bị di động"
        aria-hidden={!mobileOpen}
      >
        <div className="mobile-nav-list">
          {NAV_ITEMS.map((item, idx) => {
            const isActive = activeRoute === item.key;
            return (
              <button
                key={item.key}
                type="button"
                tabIndex={mobileOpen ? 0 : -1}
                className={`mobile-nav-item ${isActive ? 'mobile-nav-item--active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
                style={{ '--drawer-index': idx } as React.CSSProperties}
                onClick={() => handleSelect(item.key)}
              >
                <span>{item.fullLabel}</span>
                {isActive && <Check size={17} className="mobile-nav-check" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
