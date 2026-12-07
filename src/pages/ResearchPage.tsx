import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Brain,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Layers,
  MessageSquareQuote,
  Share2,
  SlidersHorizontal,
} from 'lucide-react';
import {
  actionFrameworkSteps,
  ignoranceLayers,
  rootCauses,
  surveyDataset,
} from '../data/researchData';
import { evidenceItems } from '../data/evidenceData';
import { CausalFlowDiagram } from '../components/CausalFlowDiagram';
import type { RouteKey } from '../components/Header';
import '../styles/visual-story.css';

interface ResearchPageProps {
  onNavigate: (route: RouteKey) => void;
}

type CompareLens = 'history' | 'attitude' | 'solution';

const SURVEY_EVIDENCE_CODE: Record<string, string> = {
  'sv-ask-in-class': 'VC-01',
  'sv-ai-unverified': 'VC-03',
  'sv-share-news': 'VC-04',
  'sv-contract-check': 'VC-05',
};

const VOX_SHORT_LABELS: Record<string, string> = {
  'vp-01': 'Học tập · VC-01',
  'vp-02': 'Mạng xã hội · VC-04',
  'vp-03': 'Sử dụng AI · VC-03',
};

const LAYER_RESPONSIBILITY_NOTE: Record<'invincible' | 'vincible' | 'affected', string> = {
  invincible:
    'Chưa có lỗi đạo đức ở điểm xuất phát vì thiếu điều kiện tiếp cận; trách nhiệm nằm ở thái độ cầu thị khi đã thấy giới hạn.',
  vincible:
    'Chịu trách nhiệm trực tiếp vì công cụ kiểm chứng ở ngay trước mắt nhưng đã bỏ qua do ngại hỏi, vội vàng hoặc chủ quan.',
  affected:
    'Mức độ trách nhiệm cao nhất vì đã nhận biết rủi ro sai lệch nhưng chủ động chọn "không biết" để bảo vệ sự tiện lợi trước mắt.',
};

export const ResearchPage: React.FC<ResearchPageProps> = ({ onNavigate }) => {
  const [compareLens, setCompareLens] = useState<CompareLens>('history');
  const [focusedLayerId, setFocusedLayerId] = useState<string>('vincible');
  const [activeDiagramNode, setActiveDiagramNode] = useState<string>('vincible');
  const [activeSurveyId, setActiveSurveyId] = useState<string>(surveyDataset.indicators[0].id);
  const [voxIndex, setVoxIndex] = useState<number>(0);

  const internalCauses = rootCauses.filter((c) => c.group === 'internal');
  const externalCauses = rootCauses.filter((c) => c.group === 'external');

  const activeSurvey =
    surveyDataset.indicators.find((item) => item.id === activeSurveyId) ??
    surveyDataset.indicators[0];
  const linkedSurveyEvidence = evidenceItems.find(
    (ev) => ev.code === SURVEY_EVIDENCE_CODE[activeSurvey.id]
  );

  const voxQuotes = surveyDataset.voxPopQuotes;
  const activeVox = voxQuotes[voxIndex] ?? voxQuotes[0];

  const getBadgeClass = (tone: 'invincible' | 'vincible' | 'affected') => {
    if (tone === 'invincible') return 'status-badge status-badge--invincible';
    if (tone === 'affected') return 'status-badge status-badge--affected';
    return 'status-badge status-badge--vincible';
  };

  const getEvidenceByCode = (code: string) =>
    evidenceItems.find((item) => item.code === code);

  const handlePrevVox = () => {
    setVoxIndex((prev) => (prev - 1 + voxQuotes.length) % voxQuotes.length);
  };

  const handleNextVox = () => {
    setVoxIndex((prev) => (prev + 1) % voxQuotes.length);
  };

  return (
    <div>
      {/* Section 1: 3 Layers of Ignorance with Interactive Criteria Comparator & Guided Focus Ring */}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2>Giải mã bản chất 3 tầng nhận thức của Ignorance</h2>
              <p className="section-lead">
                Trong nghiên cứu nhận thức luận và đạo đức học, sự thiếu hiểu biết không chỉ là
                khoảng trống dữ liệu, mà được phân định theo{' '}
                <strong>thái độ của con người trước sự thật</strong>.
              </p>
            </div>
            <button
              type="button"
              className="btn btn--secondary"
              onClick={() => onNavigate('museum')}
            >
              Đối chiếu sang 6 Vật chứng phim
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>

          {/* Interactive Criteria Selector Bar */}
          <div className="vs-compare-toolbar">
            <span className="vs-compare-label">
              <SlidersHorizontal size={16} color="var(--accent-primary)" aria-hidden="true" />
              So sánh nhanh theo tiêu chí:
            </span>
            <div className="vs-compare-pills" role="group" aria-label="Chọn tiêu chí so sánh 3 tầng">
              <button
                type="button"
                aria-pressed={compareLens === 'history'}
                className={`vs-compare-btn ${compareLens === 'history' ? 'vs-compare-btn--active' : ''}`}
                onClick={() => setCompareLens('history')}
              >
                Dẫn chứng lịch sử
              </button>
              <button
                type="button"
                aria-pressed={compareLens === 'attitude'}
                className={`vs-compare-btn ${compareLens === 'attitude' ? 'vs-compare-btn--active' : ''}`}
                onClick={() => setCompareLens('attitude')}
              >
                Thái độ & Trách nhiệm
              </button>
              <button
                type="button"
                aria-pressed={compareLens === 'solution'}
                className={`vs-compare-btn ${compareLens === 'solution' ? 'vs-compare-btn--active' : ''}`}
                onClick={() => setCompareLens('solution')}
              >
                Hướng hóa giải
              </button>
            </div>
          </div>

          {/* Guided Active Tier Progression Strip */}
          <div className="vs-layer-track" role="group" aria-label="Chọn tầng nhận thức tiêu điểm">
            {ignoranceLayers.map((layer, index) => {
              const isFocused = focusedLayerId === layer.id;
              return (
                <button
                  key={layer.id}
                  type="button"
                  aria-pressed={isFocused}
                  className={`vs-tier-step-btn ${isFocused ? `vs-tier-step-btn--${layer.tone}` : ''}`}
                  onClick={() => {
                    setFocusedLayerId(layer.id);
                    setActiveDiagramNode(layer.id);
                  }}
                >
                  <span>
                    <span className="mono" style={{ marginRight: '8px', fontSize: '0.78rem' }}>
                      0{index + 1}
                    </span>
                    {layer.englishTerm.replace(' Ignorance', '')}
                  </span>
                  <span style={{ fontSize: '0.78rem', opacity: 0.88 }}>
                    {layer.linkedEvidenceCodes.length} vật chứng
                  </span>
                </button>
              );
            })}
          </div>

          {/* 3 Layer Cards with Guided Focus Ring */}
          <div className="card-grid-3">
            {ignoranceLayers.map((layer) => {
              const isFocused = focusedLayerId === layer.id;
              return (
                <article
                  key={layer.id}
                  className={`surface-card vs-layer-card ${
                    isFocused ? `vs-layer-card--focused-${layer.tone}` : ''
                  }`}
                  onClick={() => {
                    setFocusedLayerId(layer.id);
                    setActiveDiagramNode(layer.id);
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '8px',
                      flexWrap: 'wrap',
                    }}
                  >
                    <span className="mono" style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                      {layer.tierLabel}
                    </span>
                    <span className={getBadgeClass(layer.tone)}>{layer.vietnameseTerm}</span>
                  </div>

                  <div>
                    <h3 style={{ fontSize: '1.32rem', marginBottom: '4px' }}>{layer.englishTerm}</h3>
                    <p
                      style={{
                        fontWeight: 600,
                        color: 'var(--text-primary)',
                        marginBottom: '8px',
                      }}
                    >
                      {layer.attitudeCore}
                    </p>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem', margin: 0 }}>
                      {layer.definition}
                    </p>
                  </div>

                  {/* Dynamic Lens Panel (Level 2 inside Level 1 Card) */}
                  <div key={`${layer.id}-${compareLens}`} className="lit-panel vs-layer-lens-panel">
                    {compareLens === 'history' && (
                      <>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            gap: '8px',
                            marginBottom: '6px',
                          }}
                        >
                          <strong
                            style={{ fontFamily: 'var(--font-display)', fontSize: '0.92rem' }}
                          >
                            {layer.historicalCase.title}
                          </strong>
                          <span
                            className="mono"
                            style={{
                              fontSize: '0.78rem',
                              color: 'var(--text-muted)',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {layer.historicalCase.period}
                          </span>
                        </div>
                        <p
                          style={{
                            fontSize: '0.92rem',
                            color: 'var(--text-secondary)',
                            marginBottom: '8px',
                          }}
                        >
                          {layer.historicalCase.story}
                        </p>
                        <p
                          style={{
                            fontSize: '0.89rem',
                            fontWeight: 600,
                            color: 'var(--text-primary)',
                            margin: 0,
                          }}
                        >
                          Bài học: {layer.historicalCase.takeaway}
                        </p>
                      </>
                    )}

                    {compareLens === 'attitude' && (
                      <>
                        <span className="vs-layer-lens-heading">
                          Ranh giới thái độ & Trách nhiệm cá nhân
                        </span>
                        <p
                          style={{
                            fontSize: '0.92rem',
                            color: 'var(--text-primary)',
                            marginBottom: '8px',
                          }}
                        >
                          {LAYER_RESPONSIBILITY_NOTE[layer.tone]}
                        </p>
                        <p
                          style={{
                            fontSize: '0.86rem',
                            color: 'var(--text-secondary)',
                            margin: 0,
                          }}
                        >
                          <strong>Gắn với hồ sơ lịch sử:</strong> {layer.historicalCase.title} (
                          {layer.historicalCase.period}).
                        </p>
                      </>
                    )}

                    {compareLens === 'solution' && (
                      <>
                        <span className="vs-layer-lens-heading">
                          Cách chuyển hóa tầng {layer.englishTerm.replace(' Ignorance', '')}
                        </span>
                        <p
                          style={{
                            fontSize: '0.93rem',
                            color: 'var(--text-primary)',
                            fontWeight: 600,
                            marginBottom: '8px',
                          }}
                        >
                          {layer.canBeChangedHow}
                        </p>
                        <p
                          style={{
                            fontSize: '0.86rem',
                            color: 'var(--text-secondary)',
                            margin: 0,
                          }}
                        >
                          <strong>Đúc kết từ {layer.historicalCase.title}:</strong>{' '}
                          {layer.historicalCase.takeaway}
                        </p>
                      </>
                    )}
                  </div>

                  {/* Direct Evidence Code Links to Film Museum */}
                  <div className="vs-evidence-link-row">
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                      Vật chứng liên hệ trong phim:
                    </span>
                    <div className="vs-evidence-link-chips">
                      {layer.linkedEvidenceCodes.map((code) => {
                        const ev = getEvidenceByCode(code);
                        return (
                          <button
                            key={code}
                            type="button"
                            className="vs-evidence-link-btn"
                            title={ev ? `${ev.code} — ${ev.title}` : code}
                            onClick={(e) => {
                              e.stopPropagation();
                              onNavigate('museum');
                            }}
                          >
                            <span className="mono" style={{ color: 'var(--accent-primary)' }}>
                              {code}
                            </span>
                            {ev && <span>{ev.title}</span>}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 2: Interactive Bowtie Causal Flow Diagram + Synced Root Causes */}
      <section className="section section--subtle">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2>Vì sao người trẻ dễ mắc kẹt trong sự thiếu hiểu biết?</h2>
              <p className="section-lead">
                Sự cộng hưởng giữa lối tắt tâm lý bên trong bộ não và cơ chế khuếch đại của môi
                trường số bên ngoài khiến tư duy phản biện dễ bị tê liệt. Chọn một nút bất kỳ trong
                sơ đồ để lần theo mạch nhân quả và hướng hóa giải.
              </p>
            </div>
          </div>

          <CausalFlowDiagram
            selectedNodeId={activeDiagramNode}
            onSelectNode={setActiveDiagramNode}
            onNavigate={onNavigate}
          />

          {/* Flat Level-1 Reference Breakdown Synced with Bowtie Diagram */}
          <div className="vs-causes-columns">
            <div>
              <div className="vs-cause-col-head">
                <Brain size={21} color="var(--accent-primary)" aria-hidden="true" />
                <h3 style={{ margin: 0 }}>Cơ chế Nội tại (Bên trong tâm lý cá nhân)</h3>
              </div>

              <div className="vs-cause-list">
                {internalCauses.map((item) => {
                  const isActive = activeDiagramNode === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={isActive}
                      className={`vs-cause-btn ${isActive ? 'vs-cause-btn--active-internal' : ''}`}
                      onClick={() => setActiveDiagramNode(item.id)}
                    >
                      <strong
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: '1rem',
                          color: 'var(--text-primary)',
                        }}
                      >
                        {item.name}
                      </strong>
                      <span style={{ fontSize: '0.93rem', color: 'var(--text-secondary)' }}>
                        {item.mechanism}
                      </span>
                      <span style={{ fontSize: '0.88rem', color: 'var(--text-primary)' }}>
                        <strong>Biểu hiện thực tế:</strong> {item.realExampleInStudentLife}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="vs-cause-col-head">
                <Share2 size={21} color="var(--state-blind-ink)" aria-hidden="true" />
                <h3 style={{ margin: 0 }}>Áp lực Ngoại cảnh (Môi trường số & Đám đông)</h3>
              </div>

              <div className="vs-cause-list">
                {externalCauses.map((item) => {
                  const isActive = activeDiagramNode === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={isActive}
                      className={`vs-cause-btn ${isActive ? 'vs-cause-btn--active-external' : ''}`}
                      onClick={() => setActiveDiagramNode(item.id)}
                    >
                      <strong
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: '1rem',
                          color: 'var(--text-primary)',
                        }}
                      >
                        {item.name}
                      </strong>
                      <span style={{ fontSize: '0.93rem', color: 'var(--text-secondary)' }}>
                        {item.mechanism}
                      </span>
                      <span style={{ fontSize: '0.88rem', color: 'var(--text-primary)' }}>
                        <strong>Biểu hiện thực tế:</strong> {item.realExampleInStudentLife}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Interactive Survey Indicators & Manual Vox-Pop Switcher */}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2>Kết quả Khảo sát & Góc nhìn thực tế sinh viên (Vox-pop)</h2>
              <p className="section-lead">{surveyDataset.methodologyNote}</p>
            </div>
          </div>

          {surveyDataset.isPendingOfficialNumbers && (
            <div className="notice-banner" role="status">
              <AlertTriangle size={20} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
              <div>
                <strong>Khung biểu đồ sẵn sàng cập nhật số liệu chính thức:</strong> Các thanh tỉ lệ
                dưới đây đang hiển thị dữ liệu khung minh họa cấu trúc trình chiếu. Ngay khi nhóm
                khóa biểu mẫu Google Forms, chỉ cần điền con số thống kê thật vào tệp{' '}
                <code>src/data/researchData.ts</code> để biểu đồ tự động cập nhật.
              </div>
            </div>
          )}

          <div className="card-grid-2">
            {/* Left Card: Interactive Animated Survey Indicators + Film Situation Breakdown */}
            <div className="surface-card">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                  gap: '12px',
                  flexWrap: 'wrap',
                }}
              >
                <h3 style={{ margin: 0 }}>Chỉ số hành vi nhận thức trong sinh viên</h3>
                <span className="mono" style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  {surveyDataset.sampleSizeLabel}
                </span>
              </div>

              <div className="survey-bar-list" style={{ gap: '8px' }}>
                {surveyDataset.indicators.map((ind, idx) => {
                  const isActive = ind.id === activeSurvey.id;
                  return (
                    <button
                      key={ind.id}
                      type="button"
                      aria-pressed={isActive}
                      className={`vs-survey-item-btn ${isActive ? 'vs-survey-item-btn--active' : ''}`}
                      onClick={() => setActiveSurveyId(ind.id)}
                      onMouseEnter={() => setActiveSurveyId(ind.id)}
                      onFocus={() => setActiveSurveyId(ind.id)}
                    >
                      <div className="survey-bar-head">
                        <span style={{ fontWeight: 600, fontSize: '0.96rem', color: 'var(--text-primary)' }}>
                          {ind.questionTopic}
                        </span>
                        <span
                          className="mono"
                          style={{
                            fontWeight: 700,
                            fontSize: '1.08rem',
                            color: 'var(--accent-primary)',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {ind.percentage}%
                        </span>
                      </div>
                      <div
                        className="survey-bar-track"
                        role="progressbar"
                        aria-valuenow={ind.percentage}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={ind.questionTopic}
                      >
                        <div
                          className="survey-bar-fill vs-survey-bar-fill"
                          style={{
                            width: `${ind.percentage}%`,
                            animationDelay: `${idx * 70}ms`,
                          }}
                        />
                      </div>
                      <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                        {ind.relatedEvidence} · {ind.unitLabel}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Survey → Exact Film Situation Link Strip (Level 2 lit-panel) */}
              <div key={activeSurvey.id} className="lit-panel vs-survey-link-box" aria-live="polite">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '8px',
                    flexWrap: 'wrap',
                  }}
                >
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontFamily: 'var(--font-display)',
                      fontSize: '0.84rem',
                      fontWeight: 700,
                      color: 'var(--accent-primary)',
                    }}
                  >
                    <Layers size={15} aria-hidden="true" />
                    Liên kết trực tiếp tới tình huống phim
                  </span>
                  {linkedSurveyEvidence && (
                    <span className="evidence-code">{linkedSurveyEvidence.code}</span>
                  )}
                </div>

                {linkedSurveyEvidence && (
                  <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-primary)' }}>
                    <strong>{linkedSurveyEvidence.title}</strong> ({linkedSurveyEvidence.setting}):{' '}
                    {linkedSurveyEvidence.subtitle}.
                  </p>
                )}

                <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  Ghi chú nguồn: {activeSurvey.note}.
                </p>

                <div>
                  <button
                    type="button"
                    className="btn btn--secondary btn--compact"
                    onClick={() => onNavigate('museum')}
                  >
                    Mở tình huống trong Bảo tàng
                    <ArrowRight size={15} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Card: Interactive Manual-Only Vox-Pop Switcher (NEVER auto-rotating) */}
            <div className="surface-card">
              <div className="vs-vox-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <MessageSquareQuote size={22} color="var(--accent-primary)" aria-hidden="true" />
                  <h3 style={{ margin: 0 }}>Ghi nhận góc nhìn sinh viên — Vox-pop (Part 2)</h3>
                </div>
                <span className="mono" style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--accent-primary)' }}>
                  0{voxIndex + 1} / 0{voxQuotes.length}
                </span>
              </div>

              <div className="vs-vox-tabs" role="tablist" aria-label="Chọn lát cắt khảo sát Vox-pop">
                {voxQuotes.map((vp, index) => {
                  const isSelected = index === voxIndex;
                  return (
                    <button
                      key={vp.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      className={`vs-vox-tab-btn ${isSelected ? 'vs-vox-tab-btn--active' : ''}`}
                      onClick={() => setVoxIndex(index)}
                    >
                      {VOX_SHORT_LABELS[vp.id] ?? `Mẫu 0${index + 1}`}
                    </button>
                  );
                })}
              </div>

              <div key={activeVox.id} className="lit-panel vs-vox-stage" role="tabpanel" aria-live="polite">
                <div
                  style={{
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    color: 'var(--accent-primary)',
                  }}
                >
                  {activeVox.context}
                </div>

                <p className="vs-vox-question">Câu hỏi khảo sát: “{activeVox.question}”</p>

                <blockquote className="vs-vox-quote">“{activeVox.studentResponse}”</blockquote>

                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', margin: 0 }}>
                  <strong style={{ color: 'var(--text-primary)' }}>Nhận định của nhóm:</strong>{' '}
                  {activeVox.observation}
                </p>
              </div>

              <div className="vs-vox-controls">
                <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                  Chuyển thủ công giữa 3 lát cắt khảo sát sinh viên
                </span>
                <div className="vs-vox-nav-group">
                  <button
                    type="button"
                    className="btn btn--secondary btn--compact"
                    aria-label="Xem ghi nhận Vox-pop trước"
                    onClick={handlePrevVox}
                  >
                    <ChevronLeft size={16} aria-hidden="true" />
                    Trước
                  </button>
                  <button
                    type="button"
                    className="btn btn--secondary btn--compact"
                    aria-label="Xem ghi nhận Vox-pop tiếp theo"
                    onClick={handleNextVox}
                  >
                    Sau
                    <ChevronRight size={16} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Core Question Answer on Dark Stage */}
      <section className="section section--stage">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2>Trả lời câu hỏi cốt lõi: “Ignorance – Can it be Changed? How?”</h2>
              <p className="section-lead">
                Sự thiếu hiểu biết hoàn toàn <strong>CÓ THỂ THAY ĐỔI ĐƯỢC</strong> — không phải bằng
                cách nhồi nhét thụ động mọi thông tin trên đời, mà bằng việc thiết lập lại thứ tự ưu
                tiên trước mỗi quyết định.
              </p>
            </div>
            <button type="button" className="btn btn--stage" onClick={() => onNavigate('museum')}>
              Trải nghiệm Tua Ngược 6 Vật chứng
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>

          <div className="vs-steps-grid">
            {actionFrameworkSteps.map((item) => (
              <div key={item.step} className="vs-step-card-wrap">
                <div className="vs-step-card">
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <span
                      className="mono"
                      style={{ color: '#8ed1b7', fontWeight: 600, fontSize: '0.88rem' }}
                    >
                      {item.step}
                    </span>
                    <CheckCircle2 size={19} color="#8ed1b7" aria-hidden="true" />
                  </div>
                  <h3 style={{ color: '#f4f0e8', margin: 0 }}>{item.title}</h3>
                  <p style={{ color: '#d5cfc2', fontSize: '0.98rem', margin: 0 }}>
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
