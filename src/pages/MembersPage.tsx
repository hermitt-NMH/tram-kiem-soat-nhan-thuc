import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clapperboard,
  IdCard,
  Mail,
  Mic,
  UserCheck,
} from 'lucide-react';
import { projectMeta, teamMembers, type TeamMember } from '../data/teamData';
import { SmartAsset } from '../components/SmartAsset';
import type { RouteKey } from '../components/Header';
import '../styles/people-craft.css';

interface MembersPageProps {
  selectedMemberId?: string;
  onSelectMember: (memberId?: string) => void;
  onNavigate: (route: RouteKey) => void;
}

type RoleFilterKey = 'all' | 'keeper' | 'actor';

function isStationKeeper(member: TeamMember): boolean {
  return member.filmRole.includes('Người Gác Trạm');
}

const KEEPER_COUNT = teamMembers.filter(isStationKeeper).length;
const ACTOR_COUNT = teamMembers.length - KEEPER_COUNT;

const ROLE_FILTERS: Array<{
  key: RoleFilterKey;
  label: string;
  count: number;
  summary: string;
}> = [
  {
    key: 'all',
    label: 'Tất cả 8 thành viên',
    count: teamMembers.length,
    summary:
      'Đầy đủ 3 Người Gác Trạm thu âm dẫn chuyện – khảo sát sinh viên và 5 thành viên đảm nhận tuyến lồng tiếng nhân vật cho 6 tình huống dựng video AI.',
  },
  {
    key: 'keeper',
    label: 'Người Gác Trạm & Dẫn chuyện',
    count: KEEPER_COUNT,
    summary:
      'Tuyến thu âm dẫn chuyện Trạm Kiểm Soát Nhận Thức, phân tích 3 tầng Ignorance (Motion Graphic) và tổng hợp góc nhìn khảo sát sinh viên.',
  },
  {
    key: 'actor',
    label: 'Tuyến Lồng tiếng Nhân vật',
    count: ACTOR_COUNT,
    summary:
      'Tuyến thu âm và lồng tiếng lời thoại nhân vật qua 6 vật chứng Học tập – Đời sống dựng bằng công cụ AI cùng các phân cảnh Tua Ngược Quyết Định (Part 3A & 3B).',
  },
];

export const MembersPage: React.FC<MembersPageProps> = ({
  selectedMemberId,
  onSelectMember,
  onNavigate,
}) => {
  const [roleFilter, setRoleFilter] = useState<RoleFilterKey>('all');
  const filterBarRef = useRef<HTMLDivElement | null>(null);
  const filterBtnRefs = useRef<Record<RoleFilterKey, HTMLButtonElement | null>>({
    all: null,
    keeper: null,
    actor: null,
  });
  const [indicatorStyle, setIndicatorStyle] = useState<{
    x: number;
    y: number;
    scaleX: number;
    visible: boolean;
  }>({ x: 0, y: 0, scaleX: 1, visible: false });

  const activeMemberIndex = selectedMemberId
    ? teamMembers.findIndex((m) => m.id === selectedMemberId)
    : -1;
  const activeMember = activeMemberIndex >= 0 ? teamMembers[activeMemberIndex] : null;

  const measureIndicator = useCallback(() => {
    const bar = filterBarRef.current;
    const btn = filterBtnRefs.current[roleFilter];
    if (!bar || !btn) {
      setIndicatorStyle((prev) => (prev.visible ? { ...prev, visible: false } : prev));
      return;
    }
    const horizontalInset = 10;
    const targetWidth = Math.max(24, btn.offsetWidth - horizontalInset * 2);
    const x = btn.offsetLeft + horizontalInset;
    const y = btn.offsetTop + btn.offsetHeight - 4;
    setIndicatorStyle({
      x,
      y,
      scaleX: targetWidth / 100,
      visible: true,
    });
  }, [roleFilter]);

  useLayoutEffect(() => {
    if (activeMember) return;
    measureIndicator();
  }, [activeMember, measureIndicator]);

  useEffect(() => {
    if (activeMember) return;
    const bar = filterBarRef.current;
    if (!bar || typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', measureIndicator);
      return () => window.removeEventListener('resize', measureIndicator);
    }
    const observer = new ResizeObserver(() => measureIndicator());
    observer.observe(bar);
    return () => observer.disconnect();
  }, [activeMember, measureIndicator]);

  if (activeMember) {
    const prevMember =
      teamMembers[(activeMemberIndex - 1 + teamMembers.length) % teamMembers.length];
    const nextMember = teamMembers[(activeMemberIndex + 1) % teamMembers.length];
    const activeIsKeeper = isStationKeeper(activeMember);

    return (
      <section className="section">
        <div className="wrap">
          <div className="pc-dossier-header">
            <button
              type="button"
              className="btn btn--secondary btn--compact"
              onClick={() => onSelectMember(undefined)}
            >
              <ArrowLeft size={16} aria-hidden="true" />
              Quay lại danh sách 8 thành viên
            </button>

            <div className="pc-dossier-nav-pair">
              <button
                type="button"
                className="btn btn--secondary btn--compact"
                onClick={() => onSelectMember(prevMember.id)}
              >
                <ArrowLeft size={15} aria-hidden="true" />
                {prevMember.shortName}
              </button>
              <button
                type="button"
                className="btn btn--secondary btn--compact"
                onClick={() => onSelectMember(nextMember.id)}
              >
                {nextMember.shortName}
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Editorial 8-Member Dossier Index Strip */}
          <nav className="pc-dossier-strip" aria-label="Chuyển nhanh hồ sơ 8 thành viên">
            {teamMembers.map((m) => {
              const isCurrent = m.id === activeMember.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  className={`pc-dossier-tab ${isCurrent ? 'pc-dossier-tab--active' : ''}`}
                  aria-current={isCurrent ? 'page' : undefined}
                  onClick={() => onSelectMember(m.id)}
                >
                  <span className="pc-dossier-tab-num">
                    0{m.order}
                    {m.isLeader ? ' ★' : ''}
                  </span>
                  <span className="pc-dossier-tab-name">{m.shortName}</span>
                </button>
              );
            })}
          </nav>

          <div key={activeMember.id} className="pc-detail-grid pc-settle">
            {/* Left Column: Portrait & Core Metadata */}
            <aside className="surface-card" style={{ padding: '20px' }}>
              <div className="pc-detail-portrait-frame">
                <SmartAsset
                  key={activeMember.id}
                  src={activeMember.avatarPath}
                  alt={`Ảnh chân dung ${activeMember.fullName}`}
                  variant="member"
                  codeTag={activeMember.shortName}
                  sublabel={activeMember.filmRole}
                  objectPosition={activeMember.avatarPosition}
                />
              </div>

              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    flexWrap: 'wrap',
                    marginBottom: '10px',
                  }}
                >
                  <span className="evidence-code">MSSV {activeMember.studentId}</span>
                  {activeMember.isLeader && (
                    <span className="meta-pill meta-pill--accent">Nhóm trưởng</span>
                  )}
                  <span
                    className={`pc-member-track ${
                      activeIsKeeper ? 'pc-member-track--keeper' : 'pc-member-track--actor'
                    }`}
                  >
                    {activeIsKeeper ? 'Người Gác Trạm & Dẫn chuyện' : 'Lồng tiếng Nhân vật'}
                  </span>
                </div>
                <h1 style={{ fontSize: '1.55rem', marginBottom: '6px' }}>
                  {activeMember.fullName}
                </h1>
                <p style={{ color: 'var(--text-secondary)', fontWeight: 600, fontSize: '0.96rem' }}>
                  {activeMember.teamRole}
                </p>
              </div>

              <div className="lit-panel" style={{ display: 'grid', gap: '8px', fontSize: '0.92rem' }}>
                <div>
                  <strong>MSSV:</strong> <span className="mono">{activeMember.studentId}</span>
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    overflowWrap: 'anywhere',
                  }}
                >
                  <Mail size={15} color="var(--accent-primary)" aria-hidden="true" style={{ flexShrink: 0 }} />
                  <span>{activeMember.email}</span>
                </div>
                <div>
                  <strong>Nhóm:</strong> {projectMeta.teamName}
                </div>
              </div>

              <button
                type="button"
                className="btn btn--secondary btn--compact"
                style={{ width: '100%' }}
                onClick={() => onNavigate('identity')}
              >
                <IdCard size={16} aria-hidden="true" />
                Xem Thẻ đeo thành viên tại mục Nhận diện
              </button>
            </aside>

            {/* Right Column: Detailed Dossier */}
            <div style={{ display: 'grid', gap: '24px' }}>
              <article className="surface-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Clapperboard size={21} color="var(--accent-primary)" aria-hidden="true" style={{ flexShrink: 0 }} />
                  <h2 style={{ fontSize: '1.35rem', margin: 0 }}>
                    Vai lồng tiếng & Phân đoạn đảm nhận trong Kịch bản V5
                  </h2>
                </div>

                <div className="lit-panel">
                  <strong
                    style={{
                      display: 'block',
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.05rem',
                      marginBottom: '4px',
                    }}
                  >
                    Vai lồng tiếng: {activeMember.filmRole}
                  </strong>
                  <p style={{ color: 'var(--text-secondary)', marginBottom: '12px' }}>
                    {activeMember.scriptSegments}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {activeMember.scenesAppeared.map((sc) => (
                      <span key={sc} className="meta-pill">
                        {sc}
                      </span>
                    ))}
                  </div>
                </div>
              </article>

              <article className="surface-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <UserCheck size={21} color="var(--accent-primary)" aria-hidden="true" style={{ flexShrink: 0 }} />
                  <h2 style={{ fontSize: '1.35rem', margin: 0 }}>
                    Trách nhiệm trong Đồ án & Thế mạnh cá nhân
                  </h2>
                </div>

                <ul style={{ margin: 0, paddingLeft: '20px', display: 'grid', gap: '8px' }}>
                  {activeMember.responsibilities.map((resp, idx) => (
                    <li key={idx}>{resp}</li>
                  ))}
                </ul>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', paddingTop: '6px' }}>
                  {activeMember.strengths.map((st) => (
                    <span key={st} className="status-badge status-badge--rewind">
                      <CheckCircle2 size={14} aria-hidden="true" />
                      {st}
                    </span>
                  ))}
                </div>
              </article>

              <article className="surface-card">
                <h2 style={{ fontSize: '1.35rem', marginBottom: '4px' }}>
                  Góc nhìn cá nhân về đề tài “Ignorance – Can it be Changed? How?”
                </h2>
                <blockquote
                  style={{
                    margin: 0,
                    padding: '16px 20px',
                    backgroundColor: 'var(--bg-subtle)',
                    borderRadius: '8px',
                    fontStyle: 'italic',
                    fontSize: '1.05rem',
                  }}
                >
                  “{activeMember.personalPerspective}”
                </blockquote>
              </article>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const filteredMembers = teamMembers.filter((m) => {
    if (roleFilter === 'keeper') return isStationKeeper(m);
    if (roleFilter === 'actor') return !isStationKeeper(m);
    return true;
  });

  const activeFilterMeta =
    ROLE_FILTERS.find((item) => item.key === roleFilter) || ROLE_FILTERS[0];

  return (
    <div>
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2>Đội ngũ 8 thành viên nhóm {projectMeta.teamName}</h2>
              <p className="section-lead">
                Mỗi thành viên đảm nhận song song hai vai trò: nhiệm vụ chuyên môn trong quá trình làm việc nhóm (nghiên cứu, khảo sát, dựng video AI, thiết kế) và vai thu âm – lồng tiếng nhân vật trong bộ phim <strong>“{projectMeta.filmTitle}”</strong>. Bấm vào từng thẻ để mở hồ sơ chi tiết.
              </p>
            </div>
          </div>

          {/* Interactive Role Filter Bar with Sliding Active Rail */}
          <div className="pc-role-bar-wrap">
            <div
              ref={filterBarRef}
              className="pc-role-filter"
              role="group"
              aria-label="Lọc thành viên theo tuyến dẫn chuyện và lồng tiếng nhân vật"
            >
              {indicatorStyle.visible && (
                <span
                  aria-hidden="true"
                  className="pc-role-indicator"
                  style={{
                    transform: `translate3d(${indicatorStyle.x}px, ${indicatorStyle.y}px, 0) scaleX(${indicatorStyle.scaleX})`,
                  }}
                />
              )}

              {ROLE_FILTERS.map((item) => {
                const isActive = roleFilter === item.key;
                return (
                  <button
                    key={item.key}
                    ref={(el) => {
                      filterBtnRefs.current[item.key] = el;
                    }}
                    type="button"
                    aria-pressed={isActive}
                    className={`pc-role-btn ${isActive ? 'pc-role-btn--active' : ''}`}
                    onClick={() => setRoleFilter(item.key)}
                  >
                    {item.key === 'keeper' && <Mic size={15} aria-hidden="true" />}
                    {item.key === 'actor' && <Clapperboard size={15} aria-hidden="true" />}
                    <span>{item.label}</span>
                    <span className="pc-role-count">{item.count}</span>
                  </button>
                );
              })}
            </div>

            <p className="pc-role-caption" aria-live="polite">
              {activeFilterMeta.summary}
            </p>
          </div>

          <div key={roleFilter} className="card-grid-4 pc-settle">
            {filteredMembers.map((member) => {
              const keeper = isStationKeeper(member);
              return (
                <article key={member.id} className="pc-member-card">
                  <div>
                    <div className="pc-member-media pc-member-media--portrait">
                      <div className="pc-member-media-inner">
                        <SmartAsset
                          src={member.avatarPath}
                          alt={`Chân dung ${member.fullName}`}
                          variant="member"
                          codeTag={member.shortName}
                          sublabel={member.filmRole}
                          objectPosition={member.avatarPosition}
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
                        <span className="evidence-code">MSSV {member.studentId}</span>
                        {member.isLeader && (
                          <span className="meta-pill meta-pill--accent">Nhóm trưởng</span>
                        )}
                      </div>

                      <span
                        className={`pc-member-track ${
                          keeper ? 'pc-member-track--keeper' : 'pc-member-track--actor'
                        }`}
                      >
                        {keeper ? 'Người Gác Trạm & Dẫn chuyện' : 'Lồng tiếng Nhân vật'}
                      </span>

                      <h3 style={{ fontSize: '1.1rem', marginBottom: '2px' }}>{member.fullName}</h3>
                      <p
                        style={{
                          fontSize: '0.9rem',
                          fontWeight: 600,
                          color: 'var(--accent-primary)',
                          marginBottom: '4px',
                        }}
                      >
                        {member.teamRole}
                      </p>
                      <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                        <strong>Vai lồng tiếng:</strong> {member.filmRole}
                      </p>
                    </div>
                  </div>

                  <div className="pc-member-footer">
                    <button
                      type="button"
                      className="btn btn--secondary btn--compact pc-card-cta"
                      onClick={() => onSelectMember(member.id)}
                    >
                      <span>Xem trang cá nhân chi tiết</span>
                      <ArrowRight size={15} className="pc-btn-arrow" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Summary Role Matrix Table */}
      <section className="section section--subtle">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2>Bảng tổng hợp phân vai lồng tiếng & Hạng mục đảm nhận (8 thành viên)</h2>
              <p className="section-lead">
                Đối chiếu nhanh vai trò tổ chức nhóm, vai thu âm lồng tiếng và các phân đoạn đảm nhận trong Kịch bản V5.
              </p>
            </div>
          </div>

          <div className="table-scroll">
            <table className="data-table data-table--stack pc-gov-table">
              <thead>
                <tr>
                  <th>STT</th>
                  <th>Họ và tên / MSSV</th>
                  <th>Phụ trách chính trong nhóm</th>
                  <th>Vai lồng tiếng Kịch bản V5</th>
                  <th>Phân đoạn đảm nhận</th>
                  <th>Hồ sơ</th>
                </tr>
              </thead>
              <tbody>
                {teamMembers.map((m) => (
                  <tr key={m.id} className={m.isLeader ? 'row-leader' : undefined}>
                    <td data-label="STT" className="mono">
                      0{m.order}
                    </td>
                    <td data-label="Họ và tên">
                      <strong>{m.fullName}</strong>
                      <div className="mono" style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 400 }}>
                        MSSV {m.studentId}{m.isLeader ? ' · Nhóm trưởng' : ''}
                      </div>
                    </td>
                    <td data-label="Vai trò nhóm">{m.teamRole}</td>
                    <td data-label="Vai lồng tiếng">{m.filmRole}</td>
                    <td data-label="Phân đoạn">{m.scriptSegments}</td>
                    <td data-label="Trang riêng">
                      <button
                        type="button"
                        className="btn btn--secondary btn--compact"
                        onClick={() => onSelectMember(m.id)}
                      >
                        Mở hồ sơ
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
};
