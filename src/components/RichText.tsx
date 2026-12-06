import React from 'react';
import { useGuide } from '../context/GuideContext';
import { N64Button } from '../types/guide';
import { ControllerBadge } from './Icons';

const VALID_BUTTONS = new Set<string>([
  'A',
  'B',
  'C-Up',
  'C-Down',
  'C-Left',
  'C-Right',
  'Z',
  'R',
  'L',
  'Start',
  'Stick',
]);

// Renderiza texto rico com suporte a:
// - `[BTN:A]` ou [BTN:A] -> pílula dinâmica Xbox / N64 (remove crases redundantes!)
// - `1F`, `B2`, `gs-004` -> tag editorial limpa
// - **negrito** -> <strong>
// - *termo em inglês* -> <em class="game-term">
export const RichText: React.FC<{ text: string; className?: string }> = ({ text, className }) => {
  const { controllerPreset, xboxMap } = useGuide();

  // Remove crases que envolvam exclusivamente sequências de [BTN:...]
  const normalized = text.replace(/`(\[BTN:[A-Za-z-]+\](?:\s*\+?\s*\[BTN:[A-Za-z-]+\])*)`/g, '$1');

  const tokenRegex = /(\[BTN:[A-Za-z-]+\]|`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g;
  const parts = normalized.split(tokenRegex);

  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (!part) return null;

        if (part.startsWith('[BTN:') && part.endsWith(']')) {
          const btnName = part.slice(5, -1);
          if (VALID_BUTTONS.has(btnName)) {
            return (
              <ControllerBadge
                key={idx}
                button={btnName as N64Button}
                preset={controllerPreset}
                xboxMap={xboxMap}
                size="sm"
              />
            );
          }
          return <code key={idx} className="inline-tag">{btnName}</code>;
        }

        if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
          const inner = part.slice(1, -1);
          // Se contiver botões misturados dentro de crases, renderiza recursivamente
          if (inner.includes('[BTN:')) {
            return <RichText key={idx} text={inner} />;
          }
          return (
            <code key={idx} className="inline-tag">
              {inner}
            </code>
          );
        }

        if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
          return <strong key={idx}>{part.slice(2, -2)}</strong>;
        }

        if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
          return (
            <em key={idx} className="game-term">
              {part.slice(1, -1)}
            </em>
          );
        }

        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </span>
  );
};
