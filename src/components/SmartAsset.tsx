import React, { useEffect, useState } from 'react';

type AssetAvailability = 'pending' | 'ready' | 'missing';
const assetAvailabilityCache = new Map<string, 'ready' | 'missing'>();

/**
 * Eagerly probes whether a client-supplied asset file exists in public/assets/
 * off-DOM so missing stand-in slots immediately render their bespoke architectural
 * SVG with zero unloaded (naturalWidth === 0) <img> elements in the DOM, while
 * seamlessly displaying real files as soon as they are added.
 */
export function useVerifiedAsset(src: string): boolean {
  const [availability, setAvailability] = useState<AssetAvailability>(() => {
    if (!src) return 'missing';
    return assetAvailabilityCache.get(src) ?? 'pending';
  });

  useEffect(() => {
    if (!src) {
      setAvailability('missing');
      return;
    }

    const cached = assetAvailabilityCache.get(src);
    if (cached) {
      setAvailability(cached);
      return;
    }

    let cancelled = false;
    setAvailability('pending');

    const probe = new Image();
    probe.decoding = 'async';
    probe.onload = () => {
      const next: 'ready' | 'missing' = probe.naturalWidth > 0 ? 'ready' : 'missing';
      assetAvailabilityCache.set(src, next);
      if (!cancelled) setAvailability(next);
    };
    probe.onerror = () => {
      assetAvailabilityCache.set(src, 'missing');
      if (!cancelled) setAvailability('missing');
    };
    probe.src = src;

    return () => {
      cancelled = true;
      probe.onload = null;
      probe.onerror = null;
    };
  }, [src]);

  return availability === 'ready';
}

export interface SmartAssetProps {
  src: string;
  alt: string;
  variant: 'member' | 'poster' | 'logo-light' | 'logo-dark' | 'gallery' | 'badge-front' | 'badge-back';
  label?: string;
  sublabel?: string;
  codeTag?: string;
  logoSurface?: 'paper' | 'slate' | 'grid';
  fit?: 'cover' | 'contain';
  objectPosition?: string;
  className?: string;
}

/** Splits long Vietnamese strings cleanly across max 2 lines inside SVG frames. */
function splitSvgLines(text: string, maxCharsPerLine: number): [string, string?] {
  const clean = text.trim();
  if (clean.length <= maxCharsPerLine) return [clean];
  const words = clean.split(/\s+/);
  let line1 = '';
  let splitIdx = 0;

  for (let i = 0; i < words.length; i += 1) {
    const candidate = line1 ? `${line1} ${words[i]}` : words[i];
    if (candidate.length <= maxCharsPerLine) {
      line1 = candidate;
      splitIdx = i + 1;
    } else {
      break;
    }
  }

  if (!line1) {
    return [
      `${clean.slice(0, maxCharsPerLine - 1)}…`,
      clean.slice(maxCharsPerLine - 1, maxCharsPerLine * 2 - 2),
    ];
  }

  const remaining = words.slice(splitIdx).join(' ');
  if (!remaining) return [line1];
  const line2 =
    remaining.length > maxCharsPerLine
      ? `${remaining.slice(0, maxCharsPerLine - 1)}…`
      : remaining;
  return [line1, line2];
}

/**
 * Hiển thị ảnh thật từ public/assets/ ngay khi thành viên nhóm chép file vào.
 * Khi file chưa được thêm, tự động hiển thị đồ họa vector kiến trúc đồng bộ hệ thống Bảo Tàng Thực Chứng
 * (tuyệt đối không để biểu tượng vỡ ảnh, hộp xám trống hoặc nhãn "Sample").
 */
export const SmartAsset: React.FC<SmartAssetProps> = ({
  src,
  alt,
  variant,
  label,
  sublabel,
  codeTag,
  logoSurface,
  fit,
  objectPosition,
  className = '',
}) => {
  const isAssetReady = useVerifiedAsset(src);
  const [renderFailed, setRenderFailed] = useState(false);

  useEffect(() => {
    setRenderFailed(false);
  }, [src]);

  if (src && isAssetReady && !renderFailed) {
    const isLogo = variant === 'logo-light' || variant === 'logo-dark';
    const resolvedFit = fit ?? (isLogo || variant === 'poster' ? 'contain' : 'cover');
    const resolvedPosition =
      objectPosition ?? (variant === 'member' && resolvedFit === 'cover' ? '50% 25%' : '50% 50%');

    return (
      <img
        src={src}
        alt={alt}
        decoding="async"
        draggable={false}
        onError={() => {
          assetAvailabilityCache.set(src, 'missing');
          setRenderFailed(true);
        }}
        style={{
          width: '100%',
          height: '100%',
          objectFit: resolvedFit,
          objectPosition: resolvedPosition,
          padding: isLogo ? '14px' : undefined,
          display: 'block',
        }}
        className={className}
      />
    );
  }

  if (variant === 'logo-light' || variant === 'logo-dark') {
    const surfaceMode = logoSurface || (variant === 'logo-dark' ? 'slate' : 'paper');
    const isDark = surfaceMode === 'slate';
    const isGrid = surfaceMode === 'grid';
    const bg = isDark ? '#161E26' : isGrid ? 'transparent' : '#F7F5F0';
    const fg = isDark ? '#F4F0E8' : '#124E5B';
    const muted = isDark ? '#B9C4CE' : '#4E5F6D';
    const guide = isDark ? '#324150' : '#C7C1B2';
    const accentSeal = isDark ? '#E16552' : '#B83324';
    const accentVerify = isDark ? '#66C79F' : '#156849';

    return (
      <svg
        viewBox="0 0 360 160"
        role="img"
        aria-label={alt}
        style={{ width: '100%', height: '100%', display: 'block' }}
      >
        {bg !== 'transparent' && <rect width="360" height="160" fill={bg} />}

        {/* Architectural corner registration marks */}
        <g stroke={guide} strokeWidth="1.25" fill="none">
          <path d="M12 24 V12 H24" />
          <path d="M336 12 H348 V24" />
          <path d="M12 136 V148 H24" />
          <path d="M336 148 H348 V136" />
        </g>

        {/* Technical proportion guides when viewing on Grid surface */}
        {isGrid && (
          <g stroke="#124E5B" strokeOpacity="0.22" strokeWidth="1" fill="none">
            <line x1="76" y1="18" x2="76" y2="142" strokeDasharray="3 3" />
            <line x1="26" y1="80" x2="334" y2="80" strokeDasharray="3 3" />
            <rect x="34" y="38" width="84" height="84" strokeDasharray="4 3" />
            <text
              x="336"
              y="26"
              textAnchor="end"
              fill="#124E5B"
              fillOpacity="0.6"
              fontFamily="JetBrains Mono, monospace"
              fontSize="8.5"
            >
              9:4 · 1X GRID
            </text>
          </g>
        )}

        {/* Empirical Aperture & Checkpoint Emblem */}
        <g>
          <circle cx="76" cy="80" r="38" stroke={fg} strokeWidth="3.5" fill="none" />
          <circle cx="76" cy="80" r="29" stroke={guide} strokeWidth="1" fill="none" />
          <circle
            cx="76"
            cy="80"
            r="18"
            stroke={fg}
            strokeWidth="2.2"
            strokeDasharray="5 4"
            fill="none"
          />
          <line x1="48" y1="108" x2="104" y2="52" stroke={fg} strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="92" cy="64" r="5.5" fill={accentSeal} />
          <circle cx="60" cy="96" r="3.5" fill={accentVerify} />
          {/* Cardinal calibration ticks */}
          <path d="M76 36 V42 M76 118 V124 M32 80 H38 M114 80 H120" stroke={fg} strokeWidth="2" />
        </g>

        {/* Balanced Vietnamese Wordmark */}
        <text
          x="134"
          y="70"
          fill={fg}
          fontFamily="Be Vietnam Pro, sans-serif"
          fontWeight="800"
          fontSize="17"
          letterSpacing="0.01em"
        >
          YÊU KHOA HỌC
        </text>
        <text
          x="134"
          y="94"
          fill={fg}
          fontFamily="Be Vietnam Pro, sans-serif"
          fontWeight="700"
          fontSize="15"
          letterSpacing="0.015em"
        >
          CHỌN TỰ NHIÊN
        </text>
        <line x1="134" y1="105" x2="316" y2="105" stroke={guide} strokeWidth="1" />
        <text
          x="134"
          y="122"
          fill={muted}
          fontFamily="JetBrains Mono, monospace"
          fontSize="10.5"
          fontWeight="600"
        >
          YKH-CTN · 2026–2027 · 08 CREW
        </text>
      </svg>
    );
  }

  if (variant === 'poster') {
    return (
      <svg
        viewBox="0 0 420 580"
        role="img"
        aria-label={alt}
        style={{ width: '100%', height: '100%', display: 'block' }}
      >
        <rect width="420" height="580" fill="#161E26" />
        <rect
          x="22"
          y="22"
          width="376"
          height="536"
          rx="8"
          stroke="#324150"
          strokeWidth="1.5"
          fill="none"
        />

        {/* Architectural registration crosshairs */}
        <g stroke="#6D8193" strokeWidth="1.25" fill="none">
          <path d="M36 52 V36 H52" />
          <path d="M368 36 H384 V52" />
          <path d="M36 528 V544 H52" />
          <path d="M368 544 H384 V528" />
        </g>

        {/* Station Calibration Reticle */}
        <circle cx="210" cy="218" r="102" stroke="#D5CFC2" strokeOpacity="0.22" strokeWidth="1.5" fill="none" />
        <circle
          cx="210"
          cy="218"
          r="82"
          stroke="#D5CFC2"
          strokeOpacity="0.34"
          strokeWidth="1.5"
          strokeDasharray="4 6"
          fill="none"
        />
        <circle cx="210" cy="218" r="58" stroke="#D95338" strokeWidth="3" fill="none" />
        <path d="M210 160 A58 58 0 0 1 268 218" stroke="#62C79E" strokeWidth="3" fill="none" />
        <path d="M142 218 H278 M210 150 V286" stroke="#F4F0E8" strokeOpacity="0.28" strokeWidth="1.25" />
        <circle cx="210" cy="218" r="5" fill="#F4F0E8" />

        {/* Header Stamp */}
        <rect x="118" y="58" width="184" height="28" rx="4" fill="#202B36" stroke="#364859" />
        <text
          x="210"
          y="76"
          textAnchor="middle"
          fill="#F4F0E8"
          fontFamily="JetBrains Mono, monospace"
          fontSize="11"
          fontWeight="600"
        >
          TRẠM KIỂM SOÁT NHẬN THỨC
        </text>

        {/* Title Lockup */}
        <text
          x="210"
          y="370"
          textAnchor="middle"
          fill="#F4F0E8"
          fontFamily="Be Vietnam Pro, sans-serif"
          fontSize="21.5"
          fontWeight="800"
        >
          BẢO TÀNG CỦA NHỮNG
        </text>
        <text
          x="210"
          y="400"
          textAnchor="middle"
          fill="#E16552"
          fontFamily="Be Vietnam Pro, sans-serif"
          fontSize="21.5"
          fontWeight="800"
        >
          LỰA CHỌN MÙ QUÁNG
        </text>
        <text
          x="210"
          y="434"
          textAnchor="middle"
          fill="#D5CFC2"
          fontFamily="Source Sans 3, sans-serif"
          fontSize="14.5"
        >
          Ignorance – Can it be Changed? How?
        </text>

        <line x1="78" y1="468" x2="342" y2="468" stroke="#324150" strokeWidth="1.2" />

        <text
          x="210"
          y="498"
          textAnchor="middle"
          fill="#F4F0E8"
          fontFamily="Be Vietnam Pro, sans-serif"
          fontSize="12"
          fontWeight="700"
          letterSpacing="0.03em"
        >
          NHÓM YÊU KHOA HỌC CHỌN TỰ NHIÊN
        </text>
        <text
          x="210"
          y="522"
          textAnchor="middle"
          fill="#9FB0C0"
          fontFamily="JetBrains Mono, monospace"
          fontSize="10.5"
        >
          ĐỀ TÀI 03 · KỊCH BẢN V5 · 2026 – 2027
        </text>
      </svg>
    );
  }

  if (variant === 'member') {
    const initials = (codeTag || label || 'Thành viên').slice(0, 18);
    const [roleLine1, roleLine2] = sublabel ? splitSvgLines(sublabel, 34) : [''];
    return (
      <svg
        viewBox="0 0 400 400"
        role="img"
        aria-label={alt}
        style={{ width: '100%', height: '100%', display: 'block' }}
      >
        <rect width="400" height="400" fill="#ECE7DC" />
        <rect
          x="16"
          y="16"
          width="368"
          height="368"
          rx="10"
          fill="#F5F2EA"
          stroke="#D4CEBF"
          strokeWidth="1.5"
        />

        {/* Corner registration ticks */}
        <g stroke="#124E5B" strokeOpacity="0.45" strokeWidth="1.5" fill="none">
          <path d="M28 40 V28 H40" />
          <path d="M360 28 H372 V40" />
          <path d="M28 360 V372 H40" />
          <path d="M360 372 H372 V360" />
        </g>

        {/* Top label line */}
        <text
          x="36"
          y="46"
          fill="#556573"
          fontFamily="Be Vietnam Pro, sans-serif"
          fontSize="10.5"
          fontWeight="600"
        >
          HỒ SƠ THÀNH VIÊN
        </text>
        <text
          x="364"
          y="46"
          textAnchor="end"
          fill="#124E5B"
          fontFamily="Be Vietnam Pro, sans-serif"
          fontSize="10.5"
          fontWeight="600"
        >
          HCMUS
        </text>

        {/* Calibrated Portrait Medallion */}
        <circle
          cx="200"
          cy="148"
          r="60"
          fill="none"
          stroke="#124E5B"
          strokeOpacity="0.22"
          strokeWidth="1.25"
          strokeDasharray="4 4"
        />
        <circle
          cx="200"
          cy="148"
          r="50"
          fill="#124E5B"
          fillOpacity="0.1"
          stroke="#124E5B"
          strokeWidth="2.2"
        />
        <circle cx="200" cy="134" r="19" fill="#124E5B" />
        <path d="M165 182 C172 160, 228 160, 235 182" fill="#124E5B" />

        {/* Name Stamp */}
        <rect x="96" y="226" width="208" height="36" rx="7" fill="#124E5B" />
        <text
          x="200"
          y="250"
          textAnchor="middle"
          fill="#F7F5F0"
          fontFamily="Be Vietnam Pro, sans-serif"
          fontWeight="700"
          fontSize="15"
        >
          {initials}
        </text>

        {/* Role Sublabel (wrapped cleanly across up to 2 lines) */}
        {roleLine1 && (
          <text
            x="200"
            y={roleLine2 ? '294' : '304'}
            textAnchor="middle"
            fill="#3B4A56"
            fontFamily="Be Vietnam Pro, sans-serif"
            fontWeight="600"
            fontSize="13"
          >
            <tspan x="200" dy="0">
              {roleLine1}
            </tspan>
            {roleLine2 && (
              <tspan x="200" dy="20">
                {roleLine2}
              </tspan>
            )}
          </text>
        )}
      </svg>
    );
  }

  // Gallery / archival documentary frame
  const [titleLine1, titleLine2] = splitSvgLines(
    label || 'Tư liệu hoạt động nhóm Yêu Khoa Học Chọn Tự Nhiên',
    42
  );
  const cleanSub = sublabel
    ? sublabel.length > 48
      ? `${sublabel.slice(0, 47)}…`
      : sublabel
    : 'YKH-CTN · 2026 – 2027';

  return (
    <svg
      viewBox="0 0 640 420"
      role="img"
      aria-label={alt}
      style={{ width: '100%', height: '100%', display: 'block' }}
    >
      <rect width="640" height="420" fill="#E8E3D7" />
      <rect
        x="24"
        y="24"
        width="592"
        height="372"
        rx="10"
        stroke="#C5BEAE"
        strokeWidth="1.75"
        fill="#F5F2EA"
      />

      {/* Corner registration brackets */}
      <g stroke="#124E5B" strokeOpacity="0.45" strokeWidth="1.75" fill="none">
        <path d="M44 64 V44 H64" />
        <path d="M576 44 H596 V64" />
        <path d="M44 356 V376 H64" />
        <path d="M576 376 H596 V356" />
      </g>

      {/* Top Archival Plate Coordinates */}
      <text
        x="58"
        y="62"
        fill="#556573"
        fontFamily="JetBrains Mono, monospace"
        fontSize="11.5"
        fontWeight="600"
      >
        TƯ LIỆU LƯU TRỮ · 4:3
      </text>
      <text
        x="582"
        y="62"
        textAnchor="end"
        fill="#124E5B"
        fontFamily="JetBrains Mono, monospace"
        fontSize="11.5"
        fontWeight="600"
      >
        YKH-CTN-2026
      </text>

      {/* Documentary Viewfinder Emblem */}
      <g>
        <rect
          x="266"
          y="108"
          width="108"
          height="78"
          rx="8"
          fill="#124E5B"
          fillOpacity="0.08"
          stroke="#124E5B"
          strokeWidth="2"
        />
        <circle cx="320" cy="147" r="22" fill="none" stroke="#124E5B" strokeWidth="2.4" />
        <circle
          cx="320"
          cy="147"
          r="10"
          fill="none"
          stroke="#124E5B"
          strokeDasharray="3 3"
          strokeWidth="1.5"
        />
        <circle cx="354" cy="122" r="4" fill="#B83324" />
        <path d="M292 147 H298 M342 147 H348 M320 119 V125 M320 169 V175" stroke="#124E5B" strokeWidth="1.75" />
      </g>

      {/* Wrapped Title & Mono Subtitle */}
      <text
        x="320"
        y={titleLine2 ? '240' : '250'}
        textAnchor="middle"
        fill="#162028"
        fontFamily="Be Vietnam Pro, sans-serif"
        fontWeight="700"
        fontSize="18"
      >
        <tspan x="320" dy="0">
          {titleLine1}
        </tspan>
        {titleLine2 && (
          <tspan x="320" dy="26">
            {titleLine2}
          </tspan>
        )}
      </text>

      <line x1="220" y1="286" x2="420" y2="286" stroke="#D5CFC1" strokeWidth="1.25" />

      <text
        x="320"
        y="314"
        textAnchor="middle"
        fill="#556573"
        fontFamily="JetBrains Mono, monospace"
        fontSize="12.5"
        fontWeight="600"
      >
        {cleanSub}
      </text>
    </svg>
  );
};
