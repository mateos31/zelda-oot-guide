import React from 'react';
import { ControllerPreset, N64Button, RelicIconType, XboxButtonMapping } from '../types/guide';

export const TriforceCrest: React.FC<{ size?: number; className?: string }> = ({
  size = 28,
  className = '',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 56"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <polygon points="32,2 17,28 47,28" fill="#D9A738" stroke="#7A5610" strokeWidth="2" />
    <polygon points="17,28 2,54 32,54" fill="#D9A738" stroke="#7A5610" strokeWidth="2" />
    <polygon points="47,28 32,54 62,54" fill="#D9A738" stroke="#7A5610" strokeWidth="2" />
    <polygon points="32,7 22,25 42,25" fill="#F4CF67" opacity="0.55" />
  </svg>
);

export const RelicEmblem: React.FC<{ type: RelicIconType; size?: number }> = ({
  type,
  size = 32,
}) => {
  if (type === 'triforce') return <TriforceCrest size={size} />;

  const palette: Record<
    Exclude<RelicIconType, 'triforce'>,
    { fill: string; highlight: string; border: string; symbol: string }
  > = {
    'kokiri-emerald': { fill: '#1F8A4C', highlight: '#6EE7A0', border: '#0E4826', symbol: '✦' },
    'goron-ruby': { fill: '#B8252A', highlight: '#FF8589', border: '#5A0D10', symbol: '◆' },
    'zora-sapphire': { fill: '#1E64B4', highlight: '#82C4FF', border: '#0D315C', symbol: '❖' },
    'light-medallion': { fill: '#D9A738', highlight: '#FFF1A8', border: '#74530D', symbol: '☀' },
    'forest-medallion': { fill: '#2B8A44', highlight: '#92EDA8', border: '#144922', symbol: '❈' },
    'fire-medallion': { fill: '#C83725', highlight: '#FFA08E', border: '#64170D', symbol: '🜂' },
    'water-medallion': { fill: '#2374AB', highlight: '#9ED8FF', border: '#103956', symbol: '❄' },
    'shadow-medallion': { fill: '#6F3D96', highlight: '#CFA8F5', border: '#381B4F', symbol: '☾' },
    'spirit-medallion': { fill: '#D07A22', highlight: '#FFD08A', border: '#6B3B0A', symbol: '❂' },
  };

  const p = palette[type];
  const isStone = type.endsWith('emerald') || type.endsWith('ruby') || type.endsWith('sapphire');

  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      {isStone ? (
        <>
          <polygon
            points="24,3 42,16 35,43 13,43 6,16"
            fill="#E3B34C"
            stroke="#6C4C10"
            strokeWidth="2.5"
          />
          <polygon points="24,9 36,19 31,38 17,38 12,19" fill={p.fill} stroke={p.border} strokeWidth="2" />
          <polygon points="24,11 31,19 24,27 17,19" fill={p.highlight} opacity="0.55" />
        </>
      ) : (
        <>
          <polygon
            points="24,2 39,9 46,24 39,39 24,46 9,39 2,24 9,9"
            fill={p.fill}
            stroke="#C99A2E"
            strokeWidth="3"
          />
          <circle cx="24" cy="24" r="14" fill="none" stroke={p.highlight} strokeWidth="1.5" opacity="0.7" />
          <text
            x="24"
            y="29"
            textAnchor="middle"
            fontSize="15"
            fontWeight="bold"
            fill="#FFF8E5"
          >
            {p.symbol}
          </text>
        </>
      )}
    </svg>
  );
};

export const PencilCheck: React.FC<{
  checked: boolean;
  onToggle: () => void;
  label?: string;
  size?: 'sm' | 'md';
}> = ({ checked, onToggle, label, size = 'md' }) => {
  const boxDim = size === 'sm' ? 20 : 24;
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onToggle();
      }}
      className={`pencil-check-btn ${checked ? 'is-checked' : ''} size-${size}`}
      aria-pressed={checked}
      title={checked ? 'Desmarcar conclusão' : 'Riscar a lápis como concluído'}
    >
      <span
        className="pencil-box"
        style={{ width: boxDim, height: boxDim }}
        aria-hidden="true"
      >
        {checked && (
          <svg viewBox="0 0 28 28" width={boxDim} height={boxDim} className="pencil-stroke-svg">
            <path
              d="M4 15.5 C7.5 18.5, 9.5 21.5, 11.5 23.5 C15.5 15.5, 20.5 8.5, 25.5 3.5"
              fill="none"
              stroke="#B22B22"
              strokeWidth="3.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </span>
      {label && <span className="pencil-label">{label}</span>}
    </button>
  );
};

const N64_LABELS: Record<N64Button, { text: string; variant: string }> = {
  A: { text: 'A', variant: 'n64-a' },
  B: { text: 'B', variant: 'n64-b' },
  'C-Up': { text: 'C▲', variant: 'n64-c' },
  'C-Down': { text: 'C▼', variant: 'n64-c' },
  'C-Left': { text: 'C◄', variant: 'n64-c' },
  'C-Right': { text: 'C►', variant: 'n64-c' },
  Z: { text: 'Z', variant: 'n64-z' },
  R: { text: 'R', variant: 'n64-shoulder' },
  L: { text: 'L', variant: 'n64-shoulder' },
  Start: { text: 'START', variant: 'n64-start' },
  Stick: { text: '3D Stick', variant: 'n64-shoulder' },
};

function getXboxVariant(mappedLabel: string): string {
  const upper = mappedLabel.trim().toUpperCase();
  if (upper === 'A') return 'xbox-a';
  if (upper === 'B') return 'xbox-b';
  if (upper === 'X') return 'xbox-x';
  if (upper === 'Y') return 'xbox-y';
  if (upper.startsWith('RS')) return 'xbox-rs';
  if (upper.startsWith('D-PAD')) return 'xbox-dpad';
  return 'xbox-trigger';
}

export const ControllerBadge: React.FC<{
  button: N64Button;
  preset: ControllerPreset;
  xboxMap: XboxButtonMapping;
  size?: 'sm' | 'md' | 'lg';
}> = ({ button, preset, xboxMap, size = 'sm' }) => {
  if (preset === 'n64') {
    const info = N64_LABELS[button] ?? { text: button, variant: 'n64-shoulder' };
    return (
      <span
        className={`ctrl-pill ${info.variant} ctrl-${size}`}
        title={`Botão N64: ${button} (Xbox: ${xboxMap[button]})`}
      >
        {info.text}
      </span>
    );
  }

  const label = xboxMap[button] || button;
  const variant = getXboxVariant(label);
  return (
    <span
      className={`ctrl-pill ${variant} ctrl-${size}`}
      title={`Controle Xbox: ${label} (Original N64: ${N64_LABELS[button]?.text ?? button})`}
    >
      {label}
    </span>
  );
};
