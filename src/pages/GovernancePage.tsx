import React, { useState } from 'react';
import {
  Award,
  CalendarClock,
  Check,
  CheckCircle2,
  Clock,
  ExternalLink,
  FolderTree,
  MessageSquare,
  Scale,
  ShieldAlert,
} from 'lucide-react';
import { projectMeta, teamMembers } from '../data/teamData';
import {
  charterData,
  driveFolderStructure,
  projectRoadmap,
} from '../data/governanceData';
import '../styles/people-craft.css';

type GovTab = 'charter' | 'communication' | 'drive' | 'roadmap';

const GOV_TABS: Array<{ id: GovTab; label: string }> = [
  { id: 'charter', label: '1. Biên bản thành lập & Quy tắc (BM1)' },
  { id: 'communication', label: '2. Kế hoạch giao tiếp & Thưởng – Phạt' },
  { id: 'drive', label: '3. Tổ chức Kho tài liệu trực tuyến' },
  { id: 'roadmap', label: '4. Kế hoạch & Theo dõi tiến độ (BM2–4)' },
];

type PhaseState = 'done' | 'active' | 'upcoming';

function classifyPhaseState(status: string): PhaseState {
  if (status === 'Đã hoàn thành') return 'done';
  if (status.includes('Đang')) return 'active';
  return 'upcoming';
}

export const GovernancePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<GovTab>('charter');
  const [selectedPhaseIndex, setSelectedPhaseIndex] = useState<number>(2);

  const activePhase = projectRoadmap[selectedPhaseIndex] || projectRoadmap[0];
  const completedCount = projectRoadmap.filter(
    (step) => classifyPhaseState(step.status) === 'done'
  ).length;
  const activeCount = projectRoadmap.filter(
    (step) => classifyPhaseState(step.status) === 'active'
  ).length;

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveTab(GOV_TABS[(idx + 1) % GOV_TABS.length].id);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveTab(GOV_TABS[(idx - 1 + GOV_TABS.length) % GOV_TABS.length].id);
    }
  };

  return (
    <div>
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2>Hồ sơ Quản trị Nhóm: Biên bản, Quy tắc & Kế hoạch Giao tiếp</h2>
              <p className="section-lead">
                Hệ thống hóa đầy đủ theo 4 Biểu mẫu hướng dẫn của môn {projectMeta.courseName} ({projectMeta.academicYear}): Hợp đồng thành lập nhóm, Kế hoạch giao tiếp & Thưởng – Phạt, Kho chia sẻ tài liệu và Bảng kế hoạch theo dõi tiến độ.
              </p>
            </div>

            {projectMeta.links.googleDriveFolder ? (
              <a
                href={projectMeta.links.googleDriveFolder}
                target="_blank"
                rel="noreferrer"
                className="btn btn--primary"
              >
                Mở Kho Google Drive Nhóm
                <ExternalLink size={16} aria-hidden="true" />
              </a>
            ) : null}
          </div>

          <div
            className="filter-bar"
            role="tablist"
            aria-label="Các phân mục hồ sơ quản trị nhóm"
            style={{ marginBottom: '32px' }}
          >
            {GOV_TABS.map((tab, idx) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`gov-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`gov-panel-${tab.id}`}
                  className={`tab-btn ${isSelected ? 'tab-btn--active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                >
                  {tab.id === 'charter' && <Scale size={16} aria-hidden="true" />}
                  {tab.id === 'communication' && <MessageSquare size={16} aria-hidden="true" />}
                  {tab.id === 'drive' && <FolderTree size={16} aria-hidden="true" />}
                  {tab.id === 'roadmap' && <CalendarClock size={16} aria-hidden="true" />}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* TAB 1: Team Charter & Core Principles */}
          {activeTab === 'charter' && (
            <div
              key="charter"
              id="gov-panel-charter"
              role="tabpanel"
              aria-labelledby="gov-tab-charter"
              className="pc-settle"
              style={{ display: 'grid', gap: '28px' }}
            >
              <div className="surface-card pc-doc-card">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '12px',
                  }}
                >
                  <div>
                    <h3 style={{ fontSize: '1.35rem', marginBottom: '4px' }}>
                      {charterData.documentTitle}
                    </h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem' }}>
                      {charterData.purposeStatement}
                    </p>
                  </div>
                  <div className="lit-panel" style={{ fontSize: '0.88rem' }}>
                    <div>
                      <strong>Tên nhóm:</strong> {projectMeta.teamName}
                    </div>
                    <div>
                      <strong>Mã nhóm:</strong>{' '}
                      <span className="mono">{projectMeta.teamCode}</span>
                    </div>
                  </div>
                </div>

                <div className="table-scroll">
                  <table className="data-table data-table--stack pc-gov-table">
                    <thead>
                      <tr>
                        <th>STT</th>
                        <th>MSSV</th>
                        <th>Họ và tên (Mã thành viên)</th>
                        <th>Email liên hệ</th>
                        <th>Vai trò chính</th>
                        <th>Xác nhận</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[...teamMembers]
                        .sort((a, b) => a.studentId.localeCompare(b.studentId))
                        .map((m, idx) => (
                          <tr key={m.id} className={m.isLeader ? 'row-leader' : undefined}>
                            <td data-label="STT" className="mono">
                              0{idx + 1}
                            </td>
                            <td data-label="MSSV" className="mono">
                              {m.studentId}
                            </td>
                            <td data-label="Thành viên">
                              {m.fullName} ({m.codeName})
                              {m.isLeader ? ' — Nhóm trưởng' : ''}
                            </td>
                            <td data-label="Email" className="pc-break-cell">{m.email}</td>
                            <td data-label="Vai trò">{m.teamRole}</td>
                            <td data-label="Chữ ký">Đã ký thống nhất</td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="card-grid-3">
                <article className="surface-card pc-doc-card">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <CheckCircle2 size={20} color="var(--state-rewind-ink)" aria-hidden="true" style={{ flexShrink: 0 }} />
                    <h3 style={{ margin: 0 }}>Điều PHẢI LÀM THEO</h3>
                  </div>
                  <ol style={{ margin: 0, paddingLeft: '20px', display: 'grid', gap: '10px', fontSize: '0.95rem' }}>
                    {charterData.rulesMustDo.map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ol>
                </article>

                <article className="surface-card pc-doc-card">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <ShieldAlert size={20} color="var(--state-blind-ink)" aria-hidden="true" style={{ flexShrink: 0 }} />
                    <h3 style={{ margin: 0 }}>Điều KHÔNG ĐƯỢC LÀM</h3>
                  </div>
                  <ol style={{ margin: 0, paddingLeft: '20px', display: 'grid', gap: '10px', fontSize: '0.95rem' }}>
                    {charterData.rulesMustNotDo.map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ol>
                </article>

                <article className="surface-card pc-doc-card">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Award size={20} color="var(--accent-primary)" aria-hidden="true" style={{ flexShrink: 0 }} />
                    <h3 style={{ margin: 0 }}>Điều KHUYẾN KHÍCH LÀM</h3>
                  </div>
                  <ol style={{ margin: 0, paddingLeft: '20px', display: 'grid', gap: '10px', fontSize: '0.95rem' }}>
                    {charterData.rulesShouldDo.map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ol>
                </article>
              </div>
            </div>
          )}

          {/* TAB 2: Communication Plan, Rewards/Penalties & Peer Rubric */}
          {activeTab === 'communication' && (
            <div
              key="communication"
              id="gov-panel-communication"
              role="tabpanel"
              aria-labelledby="gov-tab-communication"
              className="pc-settle"
              style={{ display: 'grid', gap: '28px' }}
            >
              <div className="surface-card pc-doc-card">
                <h3>Kế hoạch Giao tiếp Nội bộ Nhóm</h3>
                <div className="card-grid-2">
                  <div className="lit-panel">
                    <strong>Tần suất họp định kỳ:</strong>
                    <p style={{ fontSize: '0.95rem', marginTop: '4px' }}>
                      {charterData.communicationPlan.weeklyFrequency}
                    </p>
                  </div>
                  <div className="lit-panel">
                    <strong>Thời gian & Hình thức:</strong>
                    <p style={{ fontSize: '0.95rem', marginTop: '4px' }}>
                      {charterData.communicationPlan.scheduleAndVenue}
                    </p>
                  </div>
                </div>

                <div className="table-scroll">
                  <table className="data-table data-table--stack pc-gov-table">
                    <thead>
                      <tr>
                        <th>Kênh giao tiếp</th>
                        <th>Mục đích sử dụng</th>
                        <th>Cam kết phản hồi (SLA)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {charterData.communicationPlan.primaryChannels.map((ch, idx) => (
                        <tr key={idx}>
                          <td data-label="Kênh">
                            <strong>{ch.channel}</strong>
                          </td>
                          <td data-label="Mục đích">{ch.usage}</td>
                          <td data-label="Cam kết">{ch.sla}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div
                  className="lit-panel"
                  style={{
                    backgroundColor: 'var(--state-invincible-bg)',
                    borderColor: 'var(--state-invincible-border)',
                  }}
                >
                  <strong style={{ color: 'var(--state-invincible-ink)' }}>
                    Quy trình xử lý khi thành viên không phản hồi sau 24 giờ:
                  </strong>
                  <p style={{ fontSize: '0.95rem', marginTop: '4px', color: 'var(--text-primary)' }}>
                    {charterData.communicationPlan.escalationRule}
                  </p>
                </div>
              </div>

              <div className="card-grid-2">
                <article className="surface-card pc-doc-card">
                  <h3 style={{ color: 'var(--state-rewind-ink)' }}>Quy tắc Thưởng & Ghi nhận</h3>
                  <ul style={{ margin: 0, paddingLeft: '20px', display: 'grid', gap: '10px', fontSize: '0.95rem' }}>
                    {charterData.rewardsAndPenalties.rewards.map((rw, i) => (
                      <li key={i}>{rw}</li>
                    ))}
                  </ul>
                </article>

                <article className="surface-card pc-doc-card">
                  <h3 style={{ color: 'var(--state-blind-ink)' }}>Quy tắc Nhắc nhở & Chế tài</h3>
                  <ul style={{ margin: 0, paddingLeft: '20px', display: 'grid', gap: '10px', fontSize: '0.95rem' }}>
                    {charterData.rewardsAndPenalties.penalties.map((pn, i) => (
                      <li key={i}>{pn}</li>
                    ))}
                  </ul>
                </article>
              </div>

              <div className="surface-card pc-doc-card">
                <h3>Thang điểm Đánh giá Chéo Thành viên Cuối môn học</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                  Cuối học kỳ, từng thành viên trong 8 người lần lượt đánh giá 7 thành viên còn lại kèm lý do minh bạch dựa trên khung điểm chuẩn của đề cương:
                </p>
                <div className="table-scroll">
                  <table className="data-table data-table--stack pc-gov-table">
                    <thead>
                      <tr>
                        <th>Mức điểm</th>
                        <th>Tiêu chí ghi nhận thực tế</th>
                      </tr>
                    </thead>
                    <tbody>
                      {charterData.peerEvaluationRubric.map((rub, idx) => (
                        <tr key={idx}>
                          <td data-label="Mức điểm" className="mono">
                            <strong>{rub.scoreBand}</strong>
                          </td>
                          <td data-label="Tiêu chí ghi nhận">{rub.criteria}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: Cloud Document Sharing Structure */}
          {activeTab === 'drive' && (
            <div
              key="drive"
              id="gov-panel-drive"
              role="tabpanel"
              aria-labelledby="gov-tab-drive"
              className="surface-card pc-doc-card pc-settle"
            >
              <h3>Phương thức Chia sẻ Tài liệu & Cấu trúc Thư mục Trực tuyến</h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                Toàn bộ tài nguyên dự án được lưu trữ tập trung trên kho Google Drive chung của nhóm, phân tách rõ 6 phân khu để mọi thành viên truy cập đúng phiên bản mới nhất:
              </p>

              <div className="card-grid-2">
                {driveFolderStructure.map((item) => (
                  <div key={item.folder} className="lit-panel" style={{ display: 'grid', gap: '6px' }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                      <FolderTree
                        size={18}
                        color="var(--accent-primary)"
                        aria-hidden="true"
                        style={{ flexShrink: 0, marginTop: '2px' }}
                      />
                      <strong className="mono pc-folder-name">{item.folder}</strong>
                    </div>
                    <p style={{ fontSize: '0.94rem', color: 'var(--text-primary)' }}>
                      {item.description}
                    </p>
                    <span style={{ fontSize: '0.83rem', color: 'var(--text-muted)' }}>
                      <strong>Phân quyền:</strong> {item.access}
                    </span>
                  </div>
                ))}
              </div>

              <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)', paddingTop: '8px' }}>
                <strong>Gắn link kho lưu trữ thật:</strong> Dán đường dẫn thư mục Google Drive chung vào trường{' '}
                <code className="pc-inline-code">googleDriveFolder</code> trong tệp{' '}
                <code className="pc-inline-code">src/data/teamData.ts</code> để kích hoạt nút mở nhanh trên đầu trang.
              </div>
            </div>
          )}

          {/* TAB 4: Interactive Project Roadmap Visual Stepper & Progress Table */}
          {activeTab === 'roadmap' && (
            <div
              key="roadmap"
              id="gov-panel-roadmap"
              role="tabpanel"
              aria-labelledby="gov-tab-roadmap"
              className="surface-card pc-doc-card pc-settle"
            >
              <div className="pc-roadmap-header">
                <div>
                  <h3 style={{ marginBottom: '4px' }}>
                    Lộ trình Triển khai & Theo dõi Tiến độ Đồ án (Biểu mẫu 2–4)
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                    Chọn từng mốc từ Giai đoạn 01 đến Giai đoạn 05 để kiểm tra nhân sự phụ trách, sản phẩm bàn giao và minh chứng xác thực.
                  </p>
                </div>

                <div className="pc-roadmap-summary-row">
                  <span className="status-badge status-badge--rewind">
                    <CheckCircle2 size={14} aria-hidden="true" />
                    {completedCount}/5 đã hoàn thành
                  </span>
                  <span className="status-badge status-badge--invincible">
                    <Clock size={14} aria-hidden="true" />
                    {activeCount} đang triển khai
                  </span>
                </div>
              </div>

              {/* Connected 5-Phase Visual Stepper */}
              <div className="pc-stepper" role="group" aria-label="Tiến trình 5 giai đoạn đồ án">
                <div className="pc-stepper-rail" aria-hidden="true">
                  <span className="pc-stepper-rail-completed" />
                  <span className="pc-stepper-rail-active" />
                </div>

                {projectRoadmap.map((step, index) => {
                  const state = classifyPhaseState(step.status);
                  const isSelected = selectedPhaseIndex === index;
                  return (
                    <button
                      key={step.phase}
                      type="button"
                      aria-pressed={isSelected}
                      className={`pc-step-node pc-step-node--${state} ${
                        isSelected ? 'pc-step-node--selected' : ''
                      }`}
                      onClick={() => setSelectedPhaseIndex(index)}
                    >
                      <span className="pc-step-circle" aria-hidden="true">
                        {state === 'done' ? <Check size={18} strokeWidth={2.5} /> : `0${index + 1}`}
                      </span>
                      <span className="pc-step-meta">
                        <span className="pc-step-phase">{step.phase}</span>
                        <span className="pc-step-title">{step.title}</span>
                        <span className="pc-step-state">{step.status}</span>
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Phase Inspector Callout */}
              <div key={activePhase.phase} className="pc-step-detail pc-settle" aria-live="polite">
                <div className="pc-step-detail-head">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    <span className="evidence-code">{activePhase.phase}</span>
                    <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem' }}>
                      {activePhase.title}
                    </strong>
                  </div>
                  <span
                    className={
                      classifyPhaseState(activePhase.status) === 'done'
                        ? 'status-badge status-badge--rewind'
                        : 'status-badge status-badge--invincible'
                    }
                  >
                    {activePhase.status}
                  </span>
                </div>

                <div className="pc-step-detail-grid">
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                      Sản phẩm đầu ra trọng tâm:
                    </strong>
                    <span>{activePhase.deliverables}</span>
                  </div>
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                      Nhân sự & Minh chứng kiểm tra:
                    </strong>
                    <span>
                      {activePhase.owner} — <em>{activePhase.verification}</em>
                    </span>
                  </div>
                </div>
              </div>

              {/* Full Tabular Matrix for Print & Formal Audit */}
              <div className="table-scroll">
                <table className="data-table data-table--stack pc-gov-table">
                  <thead>
                    <tr>
                      <th>Giai đoạn</th>
                      <th>Hạng mục công việc trọng tâm</th>
                      <th>Nhân sự phụ trách chính</th>
                      <th>Sản phẩm & Minh chứng kiểm tra</th>
                      <th>Trạng thái</th>
                    </tr>
                  </thead>
                  <tbody>
                    {projectRoadmap.map((step, index) => (
                      <tr
                        key={step.phase}
                        className={selectedPhaseIndex === index ? 'pc-roadmap-row--focused' : undefined}
                      >
                        <td data-label="Giai đoạn" className="mono">
                          <strong>{step.phase}</strong>
                        </td>
                        <td data-label="Công việc">
                          <strong>{step.title}</strong>
                          <div
                            style={{
                              fontSize: '0.88rem',
                              color: 'var(--text-secondary)',
                              marginTop: '4px',
                            }}
                          >
                            {step.deliverables}
                          </div>
                        </td>
                        <td data-label="Phụ trách">{step.owner}</td>
                        <td data-label="Minh chứng">{step.verification}</td>
                        <td data-label="Trạng thái">
                          <span
                            className={
                              step.status === 'Đã hoàn thành'
                                ? 'status-badge status-badge--rewind'
                                : 'status-badge status-badge--invincible'
                            }
                          >
                            {step.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
