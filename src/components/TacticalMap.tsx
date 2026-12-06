import React from 'react';
import { TacticalMapData } from '../types/guide';

const THEME_PALETTES: Record<
  TacticalMapData['theme'],
  { bg: string; grid: string; zoneFill: string; zoneStroke: string; route: string; text: string }
> = {
  forest: {
    bg: '#E8E3CE',
    grid: '#C5BE9E',
    zoneFill: '#D4DEC8',
    zoneStroke: '#386140',
    route: '#8B3A24',
    text: '#1E3823',
  },
  cavern: {
    bg: '#EBE0D2',
    grid: '#CCAFA0',
    zoneFill: '#DFC9B8',
    zoneStroke: '#7A3022',
    route: '#A3291E',
    text: '#471B13',
  },
  hyrule: {
    bg: '#EFE7D2',
    grid: '#CFC2A3',
    zoneFill: '#DCE2C8',
    zoneStroke: '#4D5E34',
    route: '#963A22',
    text: '#2B2418',
  },
  water: {
    bg: '#DFEAEF',
    grid: '#B2C8D6',
    zoneFill: '#C7DDEA',
    zoneStroke: '#24587A',
    route: '#194A7A',
    text: '#14334A',
  },
  shadow: {
    bg: '#E5DFEB',
    grid: '#BFB4CC',
    zoneFill: '#D3C9DF',
    zoneStroke: '#50366E',
    route: '#73295E',
    text: '#291A3B',
  },
  desert: {
    bg: '#F2E5CC',
    grid: '#D4BC90',
    zoneFill: '#E6CFA3',
    zoneStroke: '#8A541E',
    route: '#9E331E',
    text: '#472B0E',
  },
  castle: {
    bg: '#EAE0DE',
    grid: '#C4AEAB',
    zoneFill: '#D8C5C2',
    zoneStroke: '#6E2222',
    route: '#9C1C1C',
    text: '#381212',
  },
};

const NODE_KIND_COLORS: Record<string, { fill: string; ring: string }> = {
  start: { fill: '#2B6E3F', ring: '#B6E6C4' },
  item: { fill: '#1E5B94', ring: '#B5DCFF' },
  key: { fill: '#B07C18', ring: '#FFE59E' },
  puzzle: { fill: '#6C3B8C', ring: '#E2C6F5' },
  boss: { fill: '#9E221B', ring: '#FFB8B3' },
  secret: { fill: '#8A5A19', ring: '#F5DBA6' },
};

export const TacticalMap: React.FC<{
  map: TacticalMapData;
  activeStep: number | null;
  onSelectStep: (stepNum: number) => void;
}> = ({ map, activeStep, onSelectStep }) => {
  const palette = THEME_PALETTES[map.theme] ?? THEME_PALETTES.hyrule;

  // Mapear coordenadas percentuais (0..100) para viewBox 800x440
  const toX = (pct: number) => Math.max(36, Math.min(764, (pct / 100) * 800));
  const toY = (pct: number) => Math.max(32, Math.min(408, (pct / 100) * 440));

  const nodeById = new Map(map.nodes.map((n) => [n.id, n]));

  return (
    <figure className="tactical-map-card">
      <div className="tactical-map-header">
        <div>
          <span className="tactical-kicker">MAPA TÁTICO ILUSTRADO</span>
          <h4>{map.title}</h4>
          <p>{map.subtitle}</p>
        </div>
        <span className="tactical-hint">Toque em um número para ir ao passo</span>
      </div>

      <div className="tactical-svg-wrap">
        <svg
          viewBox="0 0 800 440"
          className="tactical-svg"
          role="img"
          aria-label={`Mapa tático: ${map.title}`}
        >
          <defs>
            <pattern id={`grid-${map.theme}`} width="40" height="40" patternUnits="userSpaceOnUse">
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke={palette.grid}
                strokeWidth="0.8"
                strokeDasharray="2,2"
              />
            </pattern>
          </defs>

          {/* Fundo cartográfico */}
          <rect x="0" y="0" width="800" height="440" fill={palette.bg} rx="8" />
          <rect x="10" y="10" width="780" height="420" fill={`url(#grid-${map.theme})`} />
          <rect
            x="10"
            y="10"
            width="780"
            height="420"
            fill="none"
            stroke={palette.zoneStroke}
            strokeWidth="2.2"
            rx="4"
          />
          <rect
            x="15"
            y="15"
            width="770"
            height="410"
            fill="none"
            stroke={palette.zoneStroke}
            strokeWidth="0.8"
            opacity="0.6"
          />

          {/* Rosa dos Ventos clássica no canto */}
          <g transform="translate(748, 52)" opacity="0.8">
            <circle cx="0" cy="0" r="22" fill={palette.bg} stroke={palette.zoneStroke} strokeWidth="1.3" />
            <polygon points="0,-18 5,-3 0,-7 -5,-3" fill={palette.route} />
            <polygon points="0,18 4,3 0,7 -4,3" fill={palette.zoneStroke} />
            <polygon points="-18,0 -3,-4 -7,0 -3,4" fill={palette.zoneStroke} />
            <polygon points="18,0 3,-4 7,0 3,4" fill={palette.zoneStroke} />
            <text
              x="0"
              y="-24"
              textAnchor="middle"
              fontSize="10"
              fontWeight="800"
              fill={palette.text}
            >
              N
            </text>
          </g>

          {/* Zonas / Salas */}
          {map.zones.map((z, idx) => {
            const zx = (z.x / 100) * 800;
            const zy = (z.y / 100) * 440;
            const zw = (z.w / 100) * 800;
            const zh = (z.h / 100) * 440;

            return (
              <g key={idx}>
                {z.shape === 'ellipse' ? (
                  <ellipse
                    cx={zx + zw / 2}
                    cy={zy + zh / 2}
                    rx={zw / 2}
                    ry={zh / 2}
                    fill={palette.zoneFill}
                    stroke={palette.zoneStroke}
                    strokeWidth="2"
                  />
                ) : (
                  <rect
                    x={zx}
                    y={zy}
                    width={zw}
                    height={zh}
                    rx="8"
                    fill={palette.zoneFill}
                    stroke={palette.zoneStroke}
                    strokeWidth="2"
                  />
                )}
                <text
                  x={zx + zw / 2}
                  y={zy + 18}
                  textAnchor="middle"
                  fontSize="11.5"
                  fontWeight="700"
                  fill={palette.text}
                  opacity="0.88"
                >
                  {z.label}
                </text>
              </g>
            );
          })}

          {/* Conexões / Rotas */}
          {map.connections.map((conn, idx) => {
            const fromNode = nodeById.get(conn.from);
            const toNode = nodeById.get(conn.to);
            if (!fromNode || !toNode) return null;
            return (
              <line
                key={idx}
                x1={toX(fromNode.x)}
                y1={toY(fromNode.y)}
                x2={toX(toNode.x)}
                y2={toY(toNode.y)}
                stroke={palette.route}
                strokeWidth="2.8"
                strokeDasharray={conn.dashed ? '7,5' : 'none'}
                opacity="0.8"
              />
            );
          })}

          {/* Pontos Numerados Interativos */}
          {map.nodes.map((node) => {
            const cx = toX(node.x);
            const cy = toY(node.y);
            const colors = NODE_KIND_COLORS[node.kind ?? 'start'] ?? NODE_KIND_COLORS.start;
            const isSelected = activeStep === node.id;
            const labelAbove = node.y > 76;
            const cleanLabel = node.label.replace(/^\d+\.\s*/, '');

            return (
              <g
                key={node.id}
                className="tactical-node-group"
                onClick={() => onSelectStep(node.id)}
                style={{ cursor: 'pointer' }}
              >
                {isSelected && (
                  <circle
                    cx={cx}
                    cy={cy}
                    r="21"
                    fill="none"
                    stroke="#D99B26"
                    strokeWidth="3"
                    strokeDasharray="4,3"
                  />
                )}
                <circle
                  cx={cx}
                  cy={cy}
                  r={isSelected ? 16 : 14}
                  fill={colors.fill}
                  stroke="#FFF9EB"
                  strokeWidth="2.5"
                />
                <text
                  x={cx}
                  y={cy + 4.5}
                  textAnchor="middle"
                  fontSize="12.5"
                  fontWeight="800"
                  fill="#FFFDF7"
                >
                  {node.id}
                </text>

                {/* Etiqueta legível */}
                <g transform={`translate(${cx}, ${labelAbove ? cy - 22 : cy + 27})`}>
                  <rect
                    x={-Math.max(36, cleanLabel.length * 3.5)}
                    y="-11"
                    width={Math.max(72, cleanLabel.length * 7)}
                    height="18"
                    rx="4"
                    fill="#FFFBF0"
                    stroke={palette.zoneStroke}
                    strokeWidth="1"
                    opacity="0.94"
                  />
                  <text
                    x="0"
                    y="2"
                    textAnchor="middle"
                    fontSize="10.5"
                    fontWeight="700"
                    fill="#231C14"
                  >
                    {cleanLabel}
                  </text>
                </g>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Legenda compacta dos pontos */}
      <div className="tactical-legend">
        {map.nodes.map((node) => (
          <button
            key={node.id}
            type="button"
            className={`tactical-legend-pill ${activeStep === node.id ? 'is-active' : ''}`}
            onClick={() => onSelectStep(node.id)}
          >
            <span className="legend-num">{node.id}</span>
            <span>{node.label.replace(/^\d+\.\s*/, '')}</span>
          </button>
        ))}
      </div>
    </figure>
  );
};
