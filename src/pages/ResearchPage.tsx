import React, { useState } from 'react';
import {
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
  'sv-ai-unverified': 'VC-03',
  'sv-face-barrier': 'VC-01',
  'sv-share-news': 'VC-04',
  'sv-ask-in-class': 'VC-01',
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
  const [activeQuestionId, setActiveQuestionId] = useState<string>(
    surveyDataset.fullSurveyQuestions[0].id
  );
  const [voxIndex, setVoxIndex] = useState<number>(0);

  const activeQuestion =
    surveyDataset.fullSurveyQuestions.find((q) => q.id === activeQuestionId) ??
    surveyDataset.fullSurveyQuestions[0];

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

          <div
            className="lit-panel"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
              marginBottom: '24px',
              backgroundColor: 'var(--state-rewind-bg)',
              borderColor: 'var(--state-rewind-border)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <CheckCircle2 size={20} color="var(--state-rewind-ink)" aria-hidden="true" />
              <strong style={{ color: 'var(--state-rewind-ink)', fontFamily: 'var(--font-display)' }}>
                Dữ liệu khảo sát thực tế đã hoàn tất: {surveyDataset.sampleSizeLabel}
              </strong>
            </div>
            <span className="mono" style={{ fontSize: '0.82rem', color: 'var(--state-rewind-ink)' }}>
              100% tin Ignorance thay đổi được · 94.0% xác nhận lạm dụng AI · 69.7% sợ mất mặt
            </span>
          </div>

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

          {/* Interactive Full 8-Question Survey Explorer (N = 33) */}
          <div className="surface-card" style={{ marginTop: '28px' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
                gap: '12px',
                flexWrap: 'wrap',
              }}
            >
              <div>
                <h3 style={{ marginBottom: '4px' }}>
                  Tra cứu chi tiết toàn bộ 8 câu hỏi khảo sát thực tế (N = 33 sinh viên)
                </h3>
                <p style={{ fontSize: '0.94rem', color: 'var(--text-secondary)', margin: 0 }}>
                  Chọn từng câu hỏi để xem phân bố phiếu bầu chính xác và nhận định thực nghiệm của nhóm.
                </p>
              </div>
              <span className="evidence-code">{activeQuestion.validNote}</span>
            </div>

            <div className="filter-bar" role="tablist" aria-label="Chọn câu hỏi khảo sát từ Câu 1 đến Câu 8">
              {surveyDataset.fullSurveyQuestions.map((q) => {
                const isSelected = q.id === activeQuestion.id;
                return (
                  <button
                    key={q.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`tab-btn ${isSelected ? 'tab-btn--active' : ''}`}
                    style={{ minHeight: '40px', padding: '6px 12px', fontSize: '0.84rem' }}
                    onClick={() => setActiveQuestionId(q.id)}
                  >
                    <span className="mono">{q.numberLabel}</span>
                    <span>· {q.shortTitle}</span>
                  </button>
                );
              })}
            </div>

            <div key={activeQuestion.id} className="lit-panel" style={{ display: 'grid', gap: '14px' }}>
              <p style={{ fontWeight: 700, fontSize: '1.02rem', color: 'var(--text-primary)', margin: 0 }}>
                {activeQuestion.numberLabel}: {activeQuestion.questionText}
              </p>

              <div className="survey-bar-list" style={{ gap: '12px' }}>
                {activeQuestion.options.map((opt, idx) => (
                  <div key={idx} className="survey-bar-item">
                    <div className="survey-bar-head">
                      <span style={{ fontSize: '0.94rem', fontWeight: opt.highlight ? 700 : 500 }}>
                        {opt.label}
                      </span>
                      <span
                        className="mono"
                        style={{
                          fontWeight: 700,
                          fontSize: '0.95rem',
                          color: opt.highlight ? 'var(--state-blind-ink)' : 'var(--accent-primary)',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {opt.count}/33 ({opt.percentage.toFixed(1)}%)
                      </span>
                    </div>
                    <div className="survey-bar-track">
                      <div
                        className="survey-bar-fill"
                        style={{
                          width: `${opt.percentage}%`,
                          backgroundColor: opt.highlight ? 'var(--state-blind-ink)' : 'var(--accent-primary)',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <p
                style={{
                  margin: 0,
                  paddingTop: '10px',
                  borderTop: '1px solid var(--border-subtle)',
                  fontSize: '0.92rem',
                  color: 'var(--text-primary)',
                }}
              >
                <strong>Phát hiện trọng tâm:</strong> {activeQuestion.keyTakeaway}
              </p>
            </div>
          </div>

          {/* Survey N=33 -> Script V5 Transformation Matrix */}
          <div className="surface-card" style={{ marginTop: '28px' }}>
            <div>
              <h3 style={{ marginBottom: '4px' }}>
                Chuyển hóa dữ liệu khảo sát (N = 33) vào Kịch bản V5 “Trạm Kiểm Soát Nhận Thức”
              </h3>
              <p style={{ fontSize: '0.94rem', color: 'var(--text-secondary)', margin: 0 }}>
                Mọi tình huống trọng tâm trong bộ phim đều bắt nguồn từ số liệu định lượng thực tế, bổ sung thêm Vật chứng 02 (Invincible Ignorance) và Vật chứng 06 (an toàn đời sống) để hoàn thiện bức tranh lý thuyết.
              </p>
            </div>

            <div className="table-scroll">
              <table className="data-table data-table--stack">
                <thead>
                  <tr>
                    <th style={{ width: '24%' }}>Nhóm câu hỏi (N = 33)</th>
                    <th style={{ width: '31%' }}>Kết quả nổi bật</th>
                    <th>Cách hiện thực hóa trong Kịch bản V5</th>
                  </tr>
                </thead>
                <tbody>
                  {surveyDataset.scriptMappingMatrix.map((row, idx) => (
                    <tr key={idx}>
                      <td data-label="Nhóm khảo sát">
                        <strong>{row.surveyGroup}</strong>
                      </td>
                      <td data-label="Kết quả nổi bật">{row.highlightResult}</td>
                      <td data-label="Ứng dụng Kịch bản V5">{row.scriptApplication}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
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
