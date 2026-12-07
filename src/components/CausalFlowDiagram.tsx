import React, { useMemo, useState } from 'react';
import { ArrowDown, ArrowRight, Pause, Play } from 'lucide-react';
import {
  actionFrameworkSteps,
  ignoranceLayers,
  rootCauses,
} from '../data/researchData';
import { evidenceItems } from '../data/evidenceData';
import type { RouteKey } from './Header';

export type CausalNodeKind = 'internal' | 'external' | 'layer' | 'solution';

interface CausalNodeDef {
  id: string;
  kind: CausalNodeKind;
  shortLabel: string;
  subLabel: string;
  fullTitle: string;
  roleLabel: string;
  summary: string;
  concreteDetail: string;
  evidenceCodes: string[];
  x: number;
  y: number;
  w: number;
  h: number;
}

interface CausalEdgeDef {
  id: string;
  from: string;
  to: string;
  tone: 'internal' | 'external' | 'solution';
}

interface CausalFlowDiagramProps {
  selectedNodeId?: string;
  onSelectNode?: (nodeId: string) => void;
  onNavigate?: (route: RouteKey) => void;
}

const CAUSE_EDGES: CausalEdgeDef[] = [
  { id: 'e-dk-v', from: 'dunning-kruger', to: 'vincible', tone: 'internal' },
  { id: 'e-dk-a', from: 'dunning-kruger', to: 'affected', tone: 'internal' },
  { id: 'e-cb-v', from: 'confirmation-bias', to: 'vincible', tone: 'internal' },
  { id: 'e-cb-a', from: 'confirmation-bias', to: 'affected', tone: 'internal' },
  { id: 'e-ego-i', from: 'ego-protection', to: 'invincible', tone: 'internal' },
  { id: 'e-ego-v', from: 'ego-protection', to: 'vincible', tone: 'internal' },
  { id: 'e-alg-v', from: 'algorithm-trap', to: 'vincible', tone: 'external' },
  { id: 'e-ec-v', from: 'echo-chamber', to: 'vincible', tone: 'external' },
  { id: 'e-ec-a', from: 'echo-chamber', to: 'affected', tone: 'external' },
  { id: 'e-hd-v', from: 'herd-pressure', to: 'vincible', tone: 'external' },
];

const SOLUTION_EDGES: CausalEdgeDef[] = [
  { id: 'e-i-s1', from: 'invincible', to: 'step-01', tone: 'solution' },
  { id: 'e-v-s1', from: 'vincible', to: 'step-01', tone: 'solution' },
  { id: 'e-v-s2', from: 'vincible', to: 'step-02', tone: 'solution' },
  { id: 'e-v-s3', from: 'vincible', to: 'step-03', tone: 'solution' },
  { id: 'e-a-s1', from: 'affected', to: 'step-01', tone: 'solution' },
  { id: 'e-a-s3', from: 'affected', to: 'step-03', tone: 'solution' },
];

const ALL_EDGES: CausalEdgeDef[] = [...CAUSE_EDGES, ...SOLUTION_EDGES];

const CAUSE_EVIDENCE_MAP: Record<string, string[]> = {
  'dunning-kruger': ['VC-03', 'VC-04'],
  'confirmation-bias': ['VC-05', 'VC-04'],
  'ego-protection': ['VC-01', 'VC-02'],
  'algorithm-trap': ['VC-04'],
  'echo-chamber': ['VC-04', 'VC-03'],
  'herd-pressure': ['VC-06', 'VC-05'],
};

const STEP_EVIDENCE_MAP: Record<string, string[]> = {
  'step-01': ['VC-02', 'VC-01', 'VC-03'],
  'step-02': ['VC-01', 'VC-04', 'VC-05', 'VC-06'],
  'step-03': ['VC-03', 'VC-05', 'VC-06'],
};

const CAUSE_SHORT_LABELS: Record<string, { short: string; sub: string }> = {
  'dunning-kruger': { short: 'Dunning-Kruger', sub: 'Lối tắt nhận thức' },
  'confirmation-bias': { short: 'Thiên kiến xác nhận', sub: 'Chọn tin theo cảm xúc' },
  'ego-protection': { short: 'Sợ sai & Cái tôi', sub: 'Ngại hỏi trên lớp' },
  'algorithm-trap': { short: 'Thuật toán MXH', sub: 'Ưu tiên nội dung sốc' },
  'echo-chamber': { short: 'Buồng vang số', sub: 'Lặp lại 1 luồng tin' },
  'herd-pressure': { short: 'Áp lực đám đông', sub: 'Cả nể mất cảnh giác' },
};

const LAYER_SHORT_LABELS: Record<string, { short: string; sub: string }> = {
  invincible: { short: 'Invincible', sub: 'Khách quan · VC-02' },
  vincible: { short: 'Vincible', sub: 'Có thể vượt qua · 4 VC' },
  affected: { short: 'Affected', sub: 'Cố tình làm ngơ · VC-03' },
};

const STEP_SHORT_LABELS = [
  { id: 'step-01', short: 'Phân định tầng', sub: 'Tách rõ 3 loại nhận thức' },
  { id: 'step-02', short: 'Dừng 30 giây', sub: 'Kiểm chứng nguồn chính thống' },
  { id: 'step-03', short: 'Đảo ưu tiên', sub: 'Sự thật trên sĩ diện & tiện lợi' },
];

export const CausalFlowDiagram: React.FC<CausalFlowDiagramProps> = ({
  selectedNodeId,
  onSelectNode,
  onNavigate,
}) => {
  const [internalSelected, setInternalSelected] = useState<string>('vincible');
  const [isPaused, setIsPaused] = useState<boolean>(false);

  const activeId = selectedNodeId ?? internalSelected;

  const handleSelect = (id: string) => {
    if (onSelectNode) {
      onSelectNode(id);
    } else {
      setInternalSelected(id);
    }
  };

  const nodes = useMemo<CausalNodeDef[]>(() => {
    const internalCauses = rootCauses.filter((c) => c.group === 'internal');
    const externalCauses = rootCauses.filter((c) => c.group === 'external');

    const leftInternal: CausalNodeDef[] = internalCauses.map((c, idx) => ({
      id: c.id,
      kind: 'internal',
      shortLabel: CAUSE_SHORT_LABELS[c.id]?.short ?? c.name,
      subLabel: CAUSE_SHORT_LABELS[c.id]?.sub ?? 'Nội tại',
      fullTitle: c.name,
      roleLabel: 'Nguyên nhân nội tại',
      summary: c.mechanism,
      concreteDetail: `Biểu hiện sinh viên: ${c.realExampleInStudentLife}`,
      evidenceCodes: CAUSE_EVIDENCE_MAP[c.id] ?? [],
      x: 20,
      y: 62 + idx * 58,
      w: 244,
      h: 48,
    }));

    const leftExternal: CausalNodeDef[] = externalCauses.map((c, idx) => ({
      id: c.id,
      kind: 'external',
      shortLabel: CAUSE_SHORT_LABELS[c.id]?.short ?? c.name,
      subLabel: CAUSE_SHORT_LABELS[c.id]?.sub ?? 'Ngoại cảnh',
      fullTitle: c.name,
      roleLabel: 'Áp lực ngoại cảnh',
      summary: c.mechanism,
      concreteDetail: `Biểu hiện sinh viên: ${c.realExampleInStudentLife}`,
      evidenceCodes: CAUSE_EVIDENCE_MAP[c.id] ?? [],
      x: 20,
      y: 266 + idx * 58,
      w: 244,
      h: 48,
    }));

    const centerLayers: CausalNodeDef[] = ignoranceLayers.map((layer, idx) => ({
      id: layer.id,
      kind: 'layer',
      shortLabel: LAYER_SHORT_LABELS[layer.id]?.short ?? layer.englishTerm,
      subLabel: LAYER_SHORT_LABELS[layer.id]?.sub ?? layer.vietnameseTerm,
      fullTitle: `${layer.englishTerm} — ${layer.vietnameseTerm}`,
      roleLabel: `Trạm Kiểm Soát · ${layer.tierLabel}`,
      summary: layer.definition,
      concreteDetail: `Hướng hóa giải: ${layer.canBeChangedHow}`,
      evidenceCodes: layer.linkedEvidenceCodes,
      x: 394,
      y: 106 + idx * 100,
      w: 212,
      h: 76,
    }));

    const rightSolutions: CausalNodeDef[] = actionFrameworkSteps.map((step, idx) => {
      const meta = STEP_SHORT_LABELS[idx] ?? {
        id: `step-0${idx + 1}`,
        short: step.step,
        sub: step.title,
      };
      return {
        id: meta.id,
        kind: 'solution',
        shortLabel: `${step.step}: ${meta.short}`,
        subLabel: meta.sub,
        fullTitle: `${step.step} — ${step.title}`,
        roleLabel: 'Giải pháp Đảo Ưu Tiên',
        summary: step.description,
        concreteDetail: 'Áp dụng trực tiếp khi kích hoạt quyền Tua Ngược Quyết Định ở Part 3.',
        evidenceCodes: STEP_EVIDENCE_MAP[meta.id] ?? [],
        x: 736,
        y: 106 + idx * 100,
        w: 244,
        h: 76,
      };
    });

    return [...leftInternal, ...leftExternal, ...centerLayers, ...rightSolutions];
  }, []);

  const nodeMap = useMemo(() => {
    const map = new Map<string, CausalNodeDef>();
    nodes.forEach((n) => map.set(n.id, n));
    return map;
  }, [nodes]);

  const activePathway = useMemo(() => {
    const activeEdges = new Set<string>();
    const activeNodes = new Set<string>([activeId]);
    const current = nodeMap.get(activeId);

    if (!current) {
      return { activeEdges, activeNodes };
    }

    if (current.kind === 'internal' || current.kind === 'external') {
      const midLayers = new Set<string>();
      CAUSE_EDGES.forEach((e) => {
        if (e.from === activeId) {
          activeEdges.add(e.id);
          activeNodes.add(e.to);
          midLayers.add(e.to);
        }
      });
      SOLUTION_EDGES.forEach((e) => {
        if (midLayers.has(e.from)) {
          activeEdges.add(e.id);
          activeNodes.add(e.to);
        }
      });
    } else if (current.kind === 'layer') {
      CAUSE_EDGES.forEach((e) => {
        if (e.to === activeId) {
          activeEdges.add(e.id);
          activeNodes.add(e.from);
        }
      });
      SOLUTION_EDGES.forEach((e) => {
        if (e.from === activeId) {
          activeEdges.add(e.id);
          activeNodes.add(e.to);
        }
      });
    } else {
      const midLayers = new Set<string>();
      SOLUTION_EDGES.forEach((e) => {
        if (e.to === activeId) {
          activeEdges.add(e.id);
          activeNodes.add(e.from);
          midLayers.add(e.from);
        }
      });
      CAUSE_EDGES.forEach((e) => {
        if (midLayers.has(e.to)) {
          activeEdges.add(e.id);
          activeNodes.add(e.from);
        }
      });
    }

    return { activeEdges, activeNodes };
  }, [activeId, nodeMap]);

  const activeNode = nodeMap.get(activeId) ?? nodes[0];

  const connectedPeerNodes = useMemo(() => {
    return nodes.filter((n) => n.id !== activeId && activePathway.activeNodes.has(n.id));
  }, [nodes, activeId, activePathway]);

  const buildCurvePath = (edge: CausalEdgeDef): string => {
    const fromNode = nodeMap.get(edge.from);
    const toNode = nodeMap.get(edge.to);
    if (!fromNode || !toNode) return '';
    const x1 = fromNode.x + fromNode.w;
    const y1 = fromNode.y + fromNode.h / 2;
    const x2 = toNode.x;
    const y2 = toNode.y + toNode.h / 2;
    const midX = (x1 + x2) / 2;
    return `M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`;
  };

  const getNodeColors = (node: CausalNodeDef, isSelected: boolean, isConnected: boolean) => {
    if (isSelected) {
      if (node.kind === 'external') {
        return { fill: '#ad2d1f', stroke: '#8e2319', title: '#ffffff', sub: '#fcece9' };
      }
      if (node.kind === 'solution') {
        return { fill: '#146346', stroke: '#0f4c36', title: '#ffffff', sub: '#e6f5ee' };
      }
      if (node.kind === 'layer') {
        if (node.id === 'invincible') {
          return { fill: '#854e0e', stroke: '#693d0a', title: '#ffffff', sub: '#fdf3e3' };
        }
        if (node.id === 'affected') {
          return { fill: '#8e2319', stroke: '#6c1911', title: '#ffffff', sub: '#fbe8e6' };
        }
        return { fill: '#ad2d1f', stroke: '#872116', title: '#ffffff', sub: '#fcece9' };
      }
      return { fill: '#124e5b', stroke: '#0c3943', title: '#f7f5f0', sub: '#d8ecef' };
    }

    if (isConnected) {
      if (node.kind === 'external') {
        return { fill: '#fcece9', stroke: '#ad2d1f', title: '#162028', sub: '#8e2319' };
      }
      if (node.kind === 'solution') {
        return { fill: '#e6f5ee', stroke: '#146346', title: '#162028', sub: '#146346' };
      }
      if (node.kind === 'layer') {
        if (node.id === 'invincible') {
          return { fill: '#fdf3e3', stroke: '#854e0e', title: '#162028', sub: '#854e0e' };
        }
        if (node.id === 'affected') {
          return { fill: '#fbe8e6', stroke: '#8e2319', title: '#162028', sub: '#8e2319' };
        }
        return { fill: '#fcece9', stroke: '#ad2d1f', title: '#162028', sub: '#ad2d1f' };
      }
      return { fill: '#e4f0f2', stroke: '#124e5b', title: '#162028', sub: '#124e5b' };
    }

    return { fill: '#ffffff', stroke: '#ded9cc', title: '#162028', sub: '#556573' };
  };

  const getRoleBadgeClass = (kind: CausalNodeKind, id: string) => {
    if (kind === 'external') return 'status-badge status-badge--blind';
    if (kind === 'solution') return 'status-badge status-badge--rewind';
    if (kind === 'layer') {
      if (id === 'invincible') return 'status-badge status-badge--invincible';
      if (id === 'affected') return 'status-badge status-badge--affected';
      return 'status-badge status-badge--vincible';
    }
    return 'meta-pill meta-pill--accent';
  };

  const leftInternalNodes = nodes.filter((n) => n.kind === 'internal');
  const leftExternalNodes = nodes.filter((n) => n.kind === 'external');
  const centerLayerNodes = nodes.filter((n) => n.kind === 'layer');
  const rightSolutionNodes = nodes.filter((n) => n.kind === 'solution');

  const getEvidenceTitle = (code: string) => {
    const found = evidenceItems.find((e) => e.code === code);
    return found ? `${found.code}: ${found.title}` : code;
  };

  return (
    <div
      className={`vs-diagram-shell ${isPaused ? 'vs-diagram--paused' : ''}`}
      aria-label="Sơ đồ nhân quả tương tác từ 6 nguyên nhân qua 3 tầng Ignorance đến 3 bước giải pháp"
    >
      {/* Top Dark Slate Control Bar with Accessible 32px Pause/Play Control */}
      <div className="vs-diagram-toolbar">
        <div className="vs-diagram-toolbar-left">
          <span className="vs-diagram-title">
            Sơ đồ Nhân quả: Nguyên nhân → 3 Tầng Ignorance → Đảo Ưu Tiên
          </span>
          <div className="vs-diagram-legend" aria-hidden="true">
            <span className="vs-legend-item">
              <span className="vs-legend-swatch" style={{ backgroundColor: '#56b9cb' }} />
              Nội tại
            </span>
            <span className="vs-legend-item">
              <span className="vs-legend-swatch" style={{ backgroundColor: '#e26a5b' }} />
              Ngoại cảnh
            </span>
            <span className="vs-legend-item">
              <span className="vs-legend-swatch" style={{ backgroundColor: '#8ed1b7' }} />
              Hóa giải
            </span>
          </div>
        </div>

        <div className="vs-diagram-controls">
          <button
            type="button"
            className={`vs-pause-btn ${isPaused ? 'vs-pause-btn--paused' : ''}`}
            aria-pressed={isPaused}
            aria-label={isPaused ? 'Tiếp tục xung chuyển động luồng nhân quả' : 'Tạm dừng xung chuyển động luồng nhân quả'}
            title={isPaused ? 'Tiếp tục hiệu ứng luồng' : 'Tạm dừng hiệu ứng luồng'}
            onClick={() => setIsPaused((prev) => !prev)}
          >
            {isPaused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
            <span>{isPaused ? 'Phát xung' : 'Tạm dừng'}</span>
          </button>
        </div>
      </div>

      {/* Desktop & Tablet Interactive SVG Bowtie Diagram (>= 768px) */}
      <div className="vs-diagram-svg-wrap">
        <svg
          className="vs-diagram-svg"
          viewBox="0 0 1000 454"
          role="img"
          aria-label="Sơ đồ mạng nhân quả hình nơ kết nối 6 nguyên nhân gốc, 3 tầng nhận thức Ignorance và 3 bước hành động"
        >
          {/* Column Titles */}
          <text x="20" y="24" fill="#556573" fontSize="11.5" fontWeight="700" fontFamily="var(--font-display)">
            NGUYÊN NHÂN GỐC (6)
          </text>
          <text x="500" y="24" textAnchor="middle" fill="#124e5b" fontSize="11.5" fontWeight="700" fontFamily="var(--font-display)">
            TRẠM KIỂM SOÁT NHẬN THỨC
          </text>
          <text x="736" y="24" fill="#146346" fontSize="11.5" fontWeight="700" fontFamily="var(--font-display)">
            GIẢI PHÁP ĐẢO ƯU TIÊN (3)
          </text>

          {/* Left Group Sub-Labels */}
          <text x="20" y="51" fill="#124e5b" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)">
            NỘI TẠI · TÂM LÝ CÁ NHÂN
          </text>
          <text x="20" y="255" fill="#ad2d1f" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)">
            NGOẠI CẢNH · MÔI TRƯỜNG SỐ
          </text>

          {/* Central Core Checkpoint Hub Frame (Bowtie Waist) */}
          <rect
            x="378"
            y="62"
            width="244"
            height="344"
            rx="12"
            fill="#161e26"
            stroke="#324150"
            strokeWidth="1.5"
          />
          <text
            x="500"
            y="88"
            textAnchor="middle"
            fill="#d5cfc2"
            fontSize="10.5"
            fontWeight="600"
            fontFamily="var(--font-mono)"
          >
            3 TẦNG IGNORANCE
          </text>

          {/* Inactive Base Paths First */}
          <g aria-hidden="true">
            {ALL_EDGES.filter((e) => !activePathway.activeEdges.has(e.id)).map((edge) => (
              <path key={edge.id} d={buildCurvePath(edge)} className="vs-edge-base" />
            ))}
          </g>

          {/* Active Highlighted Paths + Animated Comet Pulse */}
          <g aria-hidden="true">
            {ALL_EDGES.filter((e) => activePathway.activeEdges.has(e.id)).map((edge) => {
              const d = buildCurvePath(edge);
              return (
                <g key={edge.id}>
                  <path
                    d={d}
                    className={`vs-edge-base vs-edge-base--active-${edge.tone}`}
                  />
                  <path
                    d={d}
                    pathLength={100}
                    className={`vs-edge-pulse vs-edge-pulse--${edge.tone}`}
                  />
                </g>
              );
            })}
          </g>

          {/* Interactive SVG Nodes (12 total, matching §4.3 <= 12 cap) */}
          {nodes.map((node) => {
            const isSelected = node.id === activeId;
            const isConnected = activePathway.activeNodes.has(node.id);
            const colors = getNodeColors(node, isSelected, isConnected);
            const stateClass = isSelected
              ? 'vs-svg-node--selected'
              : isConnected
                ? 'vs-svg-node--connected'
                : 'vs-svg-node--dim';

            const isCompact = node.h <= 52;
            const titleY = isCompact ? node.y + 20 : node.y + 31;
            const subY = isCompact ? node.y + 37 : node.y + 52;

            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                aria-label={`${node.roleLabel}: ${node.fullTitle}`}
                className={`vs-svg-node ${stateClass}`}
                onClick={() => handleSelect(node.id)}
                onFocus={() => handleSelect(node.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleSelect(node.id);
                  }
                }}
              >
                <rect
                  x={node.x}
                  y={node.y}
                  width={node.w}
                  height={node.h}
                  rx="8"
                  fill={colors.fill}
                  stroke={colors.stroke}
                  strokeWidth={isSelected ? '2' : '1.25'}
                  className="vs-svg-node-box"
                />

                {/* Connection Ports */}
                {(node.kind === 'internal' || node.kind === 'external' || node.kind === 'layer') && (
                  <circle
                    cx={node.x + node.w}
                    cy={node.y + node.h / 2}
                    r="3.5"
                    fill={isConnected ? colors.stroke : '#c5beae'}
                  />
                )}
                {(node.kind === 'layer' || node.kind === 'solution') && (
                  <circle
                    cx={node.x}
                    cy={node.y + node.h / 2}
                    r="3.5"
                    fill={isConnected ? colors.stroke : '#c5beae'}
                  />
                )}

                <text
                  x={node.x + 14}
                  y={titleY}
                  fill={colors.title}
                  fontSize={isCompact ? '13' : '14'}
                  fontWeight="700"
                  fontFamily="var(--font-display)"
                >
                  {node.shortLabel}
                </text>
                <text
                  x={node.x + 14}
                  y={subY}
                  fill={colors.sub}
                  fontSize="11.2"
                  fontWeight="500"
                  fontFamily="var(--font-body)"
                >
                  {node.subLabel}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Mobile Structural Flow (< 768px — Clean stacked nodes, zero horizontal overflow) */}
      <div className="vs-diagram-mobile">
        <div className="vs-mobile-band">
          <span className="vs-mobile-band-title">1. Nguyên nhân Nội tại & Ngoại cảnh</span>
          <div className="vs-mobile-node-grid">
            {[...leftInternalNodes, ...leftExternalNodes].map((node) => {
              const isSelected = node.id === activeId;
              const isConnected = activePathway.activeNodes.has(node.id);
              const selectedClass = isSelected
                ? node.kind === 'external'
                  ? 'vs-mobile-node-btn--selected-external'
                  : 'vs-mobile-node-btn--selected'
                : isConnected
                  ? 'vs-mobile-node-btn--connected'
                  : 'vs-mobile-node-btn--dim';
              return (
                <button
                  key={node.id}
                  type="button"
                  className={`vs-mobile-node-btn ${selectedClass}`}
                  aria-pressed={isSelected}
                  onClick={() => handleSelect(node.id)}
                >
                  <span>{node.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="vs-mobile-connector" aria-hidden="true">
          <ArrowDown size={15} />
          <span className="vs-mobile-connector-dot" />
          <span>Hội tụ tại Trạm Kiểm Soát</span>
        </div>

        <div className="vs-mobile-band">
          <span className="vs-mobile-band-title">2. Trạm Kiểm Soát — 3 Tầng Ignorance</span>
          <div className="vs-mobile-node-grid">
            {centerLayerNodes.map((node) => {
              const isSelected = node.id === activeId;
              const isConnected = activePathway.activeNodes.has(node.id);
              const selectedClass = isSelected
                ? 'vs-mobile-node-btn--selected-external'
                : isConnected
                  ? 'vs-mobile-node-btn--connected'
                  : 'vs-mobile-node-btn--dim';
              return (
                <button
                  key={node.id}
                  type="button"
                  className={`vs-mobile-node-btn ${selectedClass}`}
                  aria-pressed={isSelected}
                  onClick={() => handleSelect(node.id)}
                >
                  <span>{node.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="vs-mobile-connector" aria-hidden="true">
          <ArrowDown size={15} />
          <span className="vs-mobile-connector-dot" />
          <span>Hóa giải bằng Đảo Ưu Tiên</span>
        </div>

        <div className="vs-mobile-band">
          <span className="vs-mobile-band-title">3. Giải pháp Đảo Ưu Tiên (3 Bước)</span>
          <div className="vs-mobile-node-grid">
            {rightSolutionNodes.map((node) => {
              const isSelected = node.id === activeId;
              const isConnected = activePathway.activeNodes.has(node.id);
              const selectedClass = isSelected
                ? 'vs-mobile-node-btn--selected-solution'
                : isConnected
                  ? 'vs-mobile-node-btn--connected'
                  : 'vs-mobile-node-btn--dim';
              return (
                <button
                  key={node.id}
                  type="button"
                  className={`vs-mobile-node-btn ${selectedClass}`}
                  aria-pressed={isSelected}
                  onClick={() => handleSelect(node.id)}
                >
                  <span>{node.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Crisp Live Detail Strip Below Diagram */}
      <div
        key={activeNode.id}
        className="vs-diagram-detail"
        aria-live="polite"
      >
        <div className="vs-detail-main">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <span className={getRoleBadgeClass(activeNode.kind, activeNode.id)}>
              {activeNode.roleLabel}
            </span>
            {activeNode.evidenceCodes.map((code) => (
              <span key={code} className="evidence-code" title={getEvidenceTitle(code)}>
                {code}
              </span>
            ))}
          </div>
          <h3 style={{ margin: '2px 0 0', fontSize: '1.12rem' }}>{activeNode.fullTitle}</h3>
          <p style={{ margin: 0, fontSize: '0.94rem', color: 'var(--text-secondary)' }}>
            {activeNode.summary}
          </p>
          <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-primary)', fontWeight: 500 }}>
            {activeNode.concreteDetail}
          </p>
        </div>

        <div className="vs-detail-side">
          <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
            Mạch liên kết đang kích hoạt ({connectedPeerNodes.length} nút):
          </span>
          <div className="vs-pathway-chips">
            {connectedPeerNodes.map((peer) => (
              <button
                key={peer.id}
                type="button"
                className="vs-pathway-chip"
                onClick={() => handleSelect(peer.id)}
              >
                {peer.shortLabel}
              </button>
            ))}
          </div>
          {onNavigate && (
            <button
              type="button"
              className="btn btn--secondary btn--compact"
              style={{ alignSelf: 'flex-start', marginTop: '2px' }}
              onClick={() => onNavigate('museum')}
            >
              Đối chiếu trên 6 Vật chứng phim
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
