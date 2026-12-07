import React from 'react';
import { ArrowUp, ArrowUpRight, MonitorPlay } from 'lucide-react';
import { projectMeta } from '../data/teamData';
import { usePrefersReducedMotion } from '../hooks/useMotion';
import type { RouteKey } from './Header';

interface FooterProps {
  activeRoute?: RouteKey;
  onNavigate: (route: RouteKey) => void;
  onOpenPresentation: () => void;
}

const REPORT_LINKS: { route: RouteKey; label: string }[] = [
  { route: 'overview', label: 'Thông tin chung của nhóm' },
  { route: 'research', label: 'Nghiên cứu 3 tầng Ignorance & Khảo sát' },
  { route: 'museum', label: 'Bảo tàng 6 Vật chứng & Poster' },
];

const DOSSIER_LINKS: { route: RouteKey; label: string }[] = [
  { route: 'members', label: '8 Hồ sơ cá nhân thành viên' },
  { route: 'identity', label: 'Thiết kế Logo, Thẻ đeo & Thư viện ảnh' },
  { route: 'governance', label: 'Biên bản thành lập & Kế hoạch giao tiếp' },
];

export const Footer: React.FC<FooterProps> = ({
  activeRoute,
  onNavigate,
  onOpenPresentation,
}) => {
  const prefersReducedMotion = usePrefersReducedMotion();

  const handleScrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-lead-col">
            <h2 className="footer-heading">{projectMeta.filmTitle}</h2>
            <p className="footer-quote">“{projectMeta.coreMessage}”</p>
            <div className="footer-cta-row">
              <button type="button" className="btn btn--stage" onClick={onOpenPresentation}>
                <MonitorPlay size={18} aria-hidden="true" />
                Mở Chế độ Trình chiếu trên lớp
              </button>
              <button
                type="button"
                className="btn btn--stage-ghost"
                onClick={() => onNavigate('museum')}
              >
                Khám phá 6 Vật chứng & Phim ngắn
                <ArrowUpRight size={17} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="footer-nav-grid">
            <div className="footer-nav-col">
              <h3 className="footer-nav-title">Báo cáo & Sản phẩm</h3>
              <ul className="footer-nav-list">
                {REPORT_LINKS.map((item) => {
                  const isActive = activeRoute === item.route;
                  return (
                    <li key={item.route}>
                      <button
                        type="button"
                        className={`footer-link${isActive ? ' footer-link--active' : ''}`}
                        aria-current={isActive ? 'page' : undefined}
                        onClick={() => onNavigate(item.route)}
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight size={15} className="footer-link-arrow" aria-hidden="true" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="footer-nav-col">
              <h3 className="footer-nav-title">Hồ sơ Nhóm chuẩn Đề cương</h3>
              <ul className="footer-nav-list">
                {DOSSIER_LINKS.map((item) => {
                  const isActive = activeRoute === item.route;
                  return (
                    <li key={item.route}>
                      <button
                        type="button"
                        className={`footer-link${isActive ? ' footer-link--active' : ''}`}
                        aria-current={isActive ? 'page' : undefined}
                        onClick={() => onNavigate(item.route)}
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight size={15} className="footer-link-arrow" aria-hidden="true" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-meta">
            <span>
              Nhóm <strong>{projectMeta.teamName}</strong> · Đồ án cuối kỳ môn{' '}
              {projectMeta.courseName} ({projectMeta.academicYear})
            </span>
            <span>
              {projectMeta.topicCode}: {projectMeta.topicTitleEn} · Biểu tượng giao diện từ bộ Lucide
              Icons (ISC)
            </span>
          </div>

          <button
            type="button"
            className="footer-top-btn"
            onClick={handleScrollTop}
            aria-label="Cuộn lên đầu trang"
          >
            <ArrowUp size={16} className="footer-top-icon" aria-hidden="true" />
            <span>Lên đầu trang</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
