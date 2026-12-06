import React, { useEffect, useMemo, useState } from 'react';
import QRCode from 'qrcode';
import {
  Check,
  Copy,
  Gamepad2,
  QrCode,
  RotateCcw,
  Search,
  Sparkles,
  Upload,
  X,
} from 'lucide-react';
import { useGuide } from '../context/GuideContext';
import { OCARINA_SONGS } from '../data/songs';
import { SIDEQUEST_ITEMS } from '../data/sidequests';
import { Chapter, GoldSkulltula, HeartPiece, N64Button } from '../types/guide';
import { buildSyncUrl } from '../utils/syncState';
import { ControllerBadge } from './Icons';

interface SearchEntry {
  id: string;
  kind: 'Capítulo' | 'Canção' | 'Heart Piece' | 'Skulltula' | 'Sidequest';
  title: string;
  subtitle: string;
  action: () => void;
}

export const SearchModal: React.FC<{
  open: boolean;
  onClose: () => void;
  chapters: Chapter[];
  heartPieces: HeartPiece[];
  skulltulas: GoldSkulltula[];
  onOpenChapter: (slug: string) => void;
  onNavigateView: (view: 'ocarina' | 'hearts' | 'skulltulas' | 'sidequests') => void;
}> = ({
  open,
  onClose,
  chapters,
  heartPieces,
  skulltulas,
  onOpenChapter,
  onNavigateView,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (open) setQuery('');
  }, [open]);

  const index = useMemo<SearchEntry[]>(() => {
    const list: SearchEntry[] = [];

    chapters.forEach((ch) => {
      list.push({
        id: `ch-${ch.slug}`,
        kind: 'Capítulo',
        title: `${ch.chapterNumber === 0 ? 'Manual' : `Cap. ${ch.chapterNumber}`}: ${ch.title}`,
        subtitle: `${ch.subtitle} • ${ch.keyItems.join(', ')}`,
        action: () => {
          onOpenChapter(ch.slug);
          onClose();
        },
      });
      ch.sections.forEach((sec) => {
        list.push({
          id: `sec-${ch.slug}-${sec.id}`,
          kind: 'Capítulo',
          title: `${sec.heading} (${ch.title})`,
          subtitle: sec.paragraphs[0]?.replace(/`?\[BTN:[^\]]+\]`?|`|\*/g, '').slice(0, 120) ?? '',
          action: () => {
            onOpenChapter(ch.slug);
            onClose();
            setTimeout(() => {
              const targetId = sec.stepNumber
                ? `step-${ch.slug}-${sec.stepNumber}`
                : sec.id;
              document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
            }, 120);
          },
        });
      });
    });

    OCARINA_SONGS.forEach((s) => {
      list.push({
        id: s.id,
        kind: 'Canção',
        title: s.name,
        subtitle: `${s.learnedAt} • ${s.effect}`,
        action: () => {
          onNavigateView('ocarina');
          onClose();
        },
      });
    });

    heartPieces.forEach((hp) => {
      list.push({
        id: hp.id,
        kind: 'Heart Piece',
        title: `Piece of Heart #${String(hp.number).padStart(2, '0')} — ${hp.title}`,
        subtitle: `${hp.region} (${hp.era})`,
        action: () => {
          onNavigateView('hearts');
          onClose();
        },
      });
    });

    skulltulas.forEach((gs) => {
      list.push({
        id: gs.id,
        kind: 'Skulltula',
        title: `Gold Skulltula #${String(gs.number).padStart(3, '0')} — ${gs.region}`,
        subtitle: `${gs.locationDetail} (${gs.era})`,
        action: () => {
          onNavigateView('skulltulas');
          onClose();
        },
      });
    });

    SIDEQUEST_ITEMS.forEach((sq) => {
      list.push({
        id: sq.id,
        kind: 'Sidequest',
        title: sq.title,
        subtitle: `${sq.location} • ${sq.reward ?? ''}`,
        action: () => {
          onNavigateView('sidequests');
          onClose();
        },
      });
    });

    return list;
  }, [chapters, heartPieces, skulltulas, onOpenChapter, onNavigateView, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return index.slice(0, 12);
    return index
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) || item.subtitle.toLowerCase().includes(q)
      )
      .slice(0, 24);
  }, [query, index]);

  if (!open) return null;

  return (
    <div className="retro-modal-backdrop" onClick={onClose}>
      <div className="retro-modal-dialog" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title-row">
            <Search size={19} />
            <h3>Índice Remissivo &amp; Busca Rápida</h3>
          </div>
          <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Fechar">
            <X size={18} />
          </button>
        </div>

        <div className="search-input-box">
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Busque por templo, Hookshot, Biggoron, Water Temple, Kakariko, música..."
          />
        </div>

        <div className="search-results-scroll">
          {results.length === 0 ? (
            <p className="empty-search-msg">Nenhum tópico encontrado para “{query}”.</p>
          ) : (
            results.map((r) => (
              <button
                key={r.id}
                type="button"
                className="search-result-item"
                onClick={r.action}
              >
                <span className="search-kind-tag">{r.kind}</span>
                <div>
                  <strong>{r.title}</strong>
                  <p>{r.subtitle}</p>
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

const EDITABLE_BUTTONS: { key: N64Button; desc: string }[] = [
  { key: 'A', desc: 'Botão de Ação / Ataque de Salto (N64 A)' },
  { key: 'B', desc: 'Golpe de Espada (N64 B)' },
  { key: 'C-Up', desc: 'Nota C▲ / Olhar / Navi' },
  { key: 'C-Down', desc: 'Nota C▼ / Item C-Baixo' },
  { key: 'C-Left', desc: 'Nota C◄ / Item C-Esquerda' },
  { key: 'C-Right', desc: 'Nota C► / Item C-Direita' },
  { key: 'Z', desc: 'Z-Targeting / Mira (N64 Z)' },
  { key: 'R', desc: 'Defender com Escudo (N64 R)' },
  { key: 'Start', desc: 'Menu de Subtela (N64 Start)' },
];

export const ControllerModal: React.FC<{
  open: boolean;
  onClose: () => void;
}> = ({ open, onClose }) => {
  const {
    controllerPreset,
    setControllerPreset,
    xboxMap,
    updateXboxButton,
    applyXboxPreset,
  } = useGuide();

  if (!open) return null;

  return (
    <div className="retro-modal-backdrop" onClick={onClose}>
      <div className="retro-modal-dialog" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title-row">
            <Gamepad2 size={20} />
            <h3>Notação de Controle (PC Port Xbox ↔ N64)</h3>
          </div>
          <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Fechar">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body-content">
          <p className="modal-helper">
            Escolha como os botões devem aparecer nos capítulos e nas partituras da Ocarina. Se você
            alterou algum comando no seu <em>PC Port</em>, pode editar o texto de qualquer botão
            abaixo!
          </p>

          <div className="segmented-group" style={{ marginBottom: '1rem' }}>
            <button
              type="button"
              className={controllerPreset === 'xbox' ? 'active' : ''}
              onClick={() => setControllerPreset('xbox')}
            >
              Controle Xbox (PC Port)
            </button>
            <button
              type="button"
              className={controllerPreset === 'n64' ? 'active' : ''}
              onClick={() => setControllerPreset('n64')}
            >
              Nintendo 64 Clássico
            </button>
          </div>

          {controllerPreset === 'xbox' && (
            <>
              <div className="preset-quick-row">
                <span>Predefinições rápidas:</span>
                <button
                  type="button"
                  className="retro-btn btn-secondary"
                  onClick={() => applyXboxPreset('default')}
                >
                  Padrão Ship of Harkinian (Analógico Direito = C)
                </button>
                <button
                  type="button"
                  className="retro-btn btn-secondary"
                  onClick={() => applyXboxPreset('dpad')}
                >
                  C-Buttons / Ocarina no D-Pad (Setas)
                </button>
              </div>

              <div className="controller-map-grid">
                {EDITABLE_BUTTONS.map(({ key, desc }) => (
                  <label key={key} className="ctrl-map-row">
                    <div className="ctrl-map-info">
                      <strong>{desc}</strong>
                      <span>Prévia: </span>
                      <ControllerBadge
                        button={key}
                        preset={controllerPreset}
                        xboxMap={xboxMap}
                        size="sm"
                      />
                    </div>
                    <input
                      type="text"
                      value={xboxMap[key]}
                      maxLength={10}
                      onChange={(e) => updateXboxButton(key, e.target.value)}
                    />
                  </label>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export const SyncModal: React.FC<{
  open: boolean;
  onClose: () => void;
}> = ({ open, onClose }) => {
  const { passcode, importPasscode, completionStats, resetAllProgress } = useGuide();
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [inputCode, setInputCode] = useState('');
  const [copiedKind, setCopiedKind] = useState<'url' | 'code' | null>(null);
  const [importStatus, setImportStatus] = useState<'idle' | 'ok' | 'err'>('idle');

  const syncUrl = useMemo(() => buildSyncUrl(passcode), [passcode]);

  useEffect(() => {
    if (!open) return;
    setImportStatus('idle');
    QRCode.toDataURL(syncUrl, {
      width: 240,
      margin: 2,
      color: {
        dark: '#231C14',
        light: '#FFF9EB',
      },
    })
      .then(setQrDataUrl)
      .catch(() => setQrDataUrl(''));
  }, [open, syncUrl]);

  if (!open) return null;

  const handleCopy = async (text: string, kind: 'url' | 'code') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKind(kind);
      setTimeout(() => setCopiedKind(null), 2200);
    } catch {
      // ignore
    }
  };

  const handleImport = () => {
    const raw = inputCode.trim();
    const extracted = raw.includes('#sync=')
      ? decodeURIComponent(raw.split('#sync=')[1])
      : raw;
    const ok = importPasscode(extracted);
    setImportStatus(ok ? 'ok' : 'err');
    if (ok) {
      setInputCode('');
    }
  };

  return (
    <div className="retro-modal-backdrop" onClick={onClose}>
      <div className="retro-modal-dialog" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title-row">
            <QrCode size={20} />
            <h3>Passcode Retrô &amp; Sincronização PC ↔ Celular</h3>
          </div>
          <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Fechar">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body-content">
          <p className="modal-helper">
            Todo o seu progresso ({completionStats.percentage}% concluído, fita marcadora, botões e{' '}
            <em>Scarecrow’s Song</em>) cabe em um <strong>Passcode</strong> compacto estilo anos 90!
            Aponte a câmera do celular para o QR Code abaixo ou envie o link/código.
          </p>

          <div className="sync-qr-showcase">
            {qrDataUrl && (
              <div className="qr-frame">
                <img src={qrDataUrl} alt="QR Code de sincronização do guia" width={196} height={196} />
              </div>
            )}

            <div className="sync-code-panel">
              <label className="passcode-label">Seu Passcode Atual:</label>
              <code className="passcode-box">{passcode}</code>

              <div className="sync-btn-group">
                <button
                  type="button"
                  className="retro-btn btn-gold"
                  onClick={() => handleCopy(syncUrl, 'url')}
                >
                  {copiedKind === 'url' ? <Check size={15} /> : <Copy size={15} />}
                  <span>{copiedKind === 'url' ? 'Link Copiado!' : 'Copiar Link de Sync'}</span>
                </button>

                <button
                  type="button"
                  className="retro-btn btn-secondary"
                  onClick={() => handleCopy(passcode, 'code')}
                >
                  {copiedKind === 'code' ? <Check size={15} /> : <Copy size={15} />}
                  <span>{copiedKind === 'code' ? 'Código Copiado!' : 'Copiar Passcode'}</span>
                </button>
              </div>
            </div>
          </div>

          <hr className="editorial-divider" />

          <div className="sync-import-section">
            <h4>
              <Upload size={16} /> Carregar Passcode de Outro Dispositivo
            </h4>
            <div className="sync-import-row">
              <input
                type="text"
                value={inputCode}
                onChange={(e) => setInputCode(e.target.value)}
                placeholder="Cole aqui o código OOT98-... ou o link completo"
              />
              <button type="button" className="retro-btn btn-gold" onClick={handleImport}>
                Restaurar
              </button>
            </div>
            {importStatus === 'ok' && (
              <p className="sync-feedback ok">
                <Sparkles size={14} /> Progresso restaurado com sucesso!
              </p>
            )}
            {importStatus === 'err' && (
              <p className="sync-feedback err">
                Passcode inválido. Verifique se copiou todos os caracteres começando com OOT98-.
              </p>
            )}
          </div>

          <div className="danger-reset-row">
            <button
              type="button"
              className="retro-link-btn danger"
              onClick={() => {
                if (window.confirm('Deseja limpar todas as marcações de lápis deste navegador?')) {
                  resetAllProgress();
                }
              }}
            >
              <RotateCcw size={13} />
              <span>Limpar Marcações do Caderno</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
