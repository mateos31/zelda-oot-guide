import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Flame,
  Lock,
  Sparkles,
  Swords,
  Unlock,
} from 'lucide-react';
import { useGuide } from '../context/GuideContext';
import { OCARINA_SONGS } from '../data/songs';
import { SIDEQUEST_ITEMS } from '../data/sidequests';
import { Chapter, ChapterCallout, GoldSkulltula, HeartPiece } from '../types/guide';
import { PencilCheck, RelicEmblem } from './Icons';
import { RichText } from './RichText';
import { TacticalMap } from './TacticalMap';

interface LinkedItemMeta {
  id: string;
  badge: string;
  title: string;
  targetView: 'ocarina' | 'hearts' | 'skulltulas' | 'sidequests';
}

export const ChapterView: React.FC<{
  chapter: Chapter;
  prevChapter: Chapter | null;
  nextChapter: Chapter | null;
  heartPieces: HeartPiece[];
  skulltulas: GoldSkulltula[];
  onSelectChapter: (slug: string) => void;
  onNavigateView: (view: 'cover' | 'ocarina' | 'hearts' | 'skulltulas' | 'sidequests') => void;
}> = ({
  chapter,
  prevChapter,
  nextChapter,
  heartPieces,
  skulltulas,
  onSelectChapter,
  onNavigateView,
}) => {
  const {
    isChecked,
    toggleCheck,
    bookmark,
    setBookmark,
    revealAllSpoilers,
    setRevealAllSpoilers,
    revealedSpoilers,
    toggleSpoilerCard,
  } = useGuide();

  const [activeStep, setActiveStep] = useState<number | null>(null);

  // Mapa rápido para resolver qualquer ID nos boxes "No Caminho (100%)"
  const itemLookup = useMemo(() => {
    const map = new Map<string, LinkedItemMeta>();
    heartPieces.forEach((hp) => {
      map.set(hp.id, {
        id: hp.id,
        badge: `Piece of Heart #${String(hp.number).padStart(2, '0')}`,
        title: hp.title,
        targetView: 'hearts',
      });
    });
    skulltulas.forEach((gs) => {
      map.set(gs.id, {
        id: gs.id,
        badge: `Gold Skulltula #${String(gs.number).padStart(3, '0')}`,
        title: `${gs.region} — ${gs.locationDetail}`,
        targetView: 'skulltulas',
      });
    });
    OCARINA_SONGS.forEach((s) => {
      map.set(s.id, {
        id: s.id,
        badge: 'Canção da Ocarina',
        title: s.name,
        targetView: 'ocarina',
      });
    });
    SIDEQUEST_ITEMS.forEach((sq) => {
      const groupLabels: Record<string, string> = {
        bottles: 'Empty Bottle',
        biggoron: "Biggoron's Sword",
        masks: 'Happy Mask',
        beans: 'Magic Bean',
        upgrades: 'Upgrade / Fada',
      };
      map.set(sq.id, {
        id: sq.id,
        badge: groupLabels[sq.questGroup] || 'Extra',
        title: sq.title,
        targetView: 'sidequests',
      });
    });
    return map;
  }, [heartPieces, skulltulas]);

  const isBookmarkedHere =
    bookmark?.view === 'chapter' && bookmark?.chapterSlug === chapter.slug;

  const handleToggleBookmark = () => {
    if (isBookmarkedHere) {
      setBookmark(null);
    } else {
      setBookmark({
        view: 'chapter',
        chapterSlug: chapter.slug,
        label:
          chapter.chapterNumber === 0
            ? 'Manual do Aventureiro'
            : `Cap. ${chapter.chapterNumber}: ${chapter.title}`,
      });
    }
  };

  const handleSelectMapStep = (stepNum: number) => {
    setActiveStep(stepNum);
    const el = document.getElementById(`step-${chapter.slug}-${stepNum}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const chapterDoneId = `ch-done-${chapter.chapterNumber}`;

  const renderCallout = (callout: ChapterCallout, sectionId: string, idx: number) => {
    const cardKey = `${chapter.slug}-${sectionId}-callout-${idx}`;
    const isSealedType =
      callout.type === 'puzzle-seal' || callout.type === 'story-spoiler';
    const isUnlocked =
      !isSealedType || revealAllSpoilers || revealedSpoilers.has(cardKey);

    const badgeInfo: Record<
      ChapterCallout['type'],
      { label: string; className: string; icon: React.ReactNode }
    > = {
      'navi-tip': {
        label: "HEY! LISTEN! • DICA DA NAVI",
        className: 'callout-navi',
        icon: <Sparkles size={15} />,
      },
      'on-the-way': {
        label: 'NO CAMINHO (ROTA 100%)',
        className: 'callout-ontheway',
        icon: <Flame size={15} />,
      },
      'puzzle-seal': {
        label: 'ENIGMA DO TEMPLO • DICA SELADA',
        className: 'callout-puzzle',
        icon: isUnlocked ? <Unlock size={15} /> : <Lock size={15} />,
      },
      'story-spoiler': {
        label: 'REVELAÇÃO DA HISTÓRIA • SPOILER',
        className: 'callout-spoiler',
        icon: isUnlocked ? <Eye size={15} /> : <EyeOff size={15} />,
      },
    };

    const meta = badgeInfo[callout.type];

    return (
      <aside key={cardKey} className={`editorial-callout ${meta.className}`}>
        <div className="callout-head">
          <span className="callout-kicker">
            {meta.icon}
            <span>{meta.label}</span>
          </span>
          {isSealedType && !revealAllSpoilers && (
            <button
              type="button"
              className="wax-seal-toggle"
              onClick={() => toggleSpoilerCard(cardKey)}
            >
              {isUnlocked ? 'Ocultar Novamente' : 'Quebrar Selo • Revelar'}
            </button>
          )}
        </div>

        <h4>{callout.title}</h4>

        {isUnlocked ? (
          <>
            <p className="callout-body">
              <RichText text={callout.body} />
            </p>

            {callout.linkedCheckIds && callout.linkedCheckIds.length > 0 && (
              <div className="linked-checks-list">
                {callout.linkedCheckIds.map((checkId) => {
                  const item = itemLookup.get(checkId);
                  if (!item) return null;
                  const checked = isChecked(checkId);
                  return (
                    <div
                      key={checkId}
                      className={`linked-check-row ${checked ? 'is-done' : ''}`}
                    >
                      <PencilCheck
                        checked={checked}
                        onToggle={() => toggleCheck(checkId)}
                        size="sm"
                      />
                      <div className="linked-check-info">
                        <span className="linked-check-badge">{item.badge}</span>
                        <span className="linked-check-title">{item.title}</span>
                      </div>
                      <button
                        type="button"
                        className="linked-jump-btn"
                        onClick={() => onNavigateView(item.targetView)}
                        title="Abrir no Almanaque 100%"
                      >
                         Catálogo →
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </>
        ) : (
          <button
            type="button"
            className="sealed-curtain-btn"
            onClick={() => toggleSpoilerCard(cardKey)}
          >
            <Lock size={17} />
            <span>
              {callout.type === 'puzzle-seal'
                ? 'Solução protegida para você tentar resolver primeiro — toque para revelar'
                : 'Momento importante da trama protegido — toque para revelar'}
            </span>
          </button>
        )}
      </aside>
    );
  };

  const bossSealKey = `${chapter.slug}-boss-tactics`;
  const isBossUnlocked = revealAllSpoilers || revealedSpoilers.has(bossSealKey);

  return (
    <article className="magazine-page-sheet">
      {/* Fita Marcadora de Seda no Topo da Folha */}
      <div className="page-running-header">
        <div className="running-left">
          <span className="running-book-title">OCARINA OF TIME • GUIA OFICIAL</span>
          <span className="running-divider">•</span>
          <span className="running-era">
            {chapter.era === 'Prologue'
              ? 'MANUAL BÁSICO'
              : chapter.era === 'Child'
                ? 'PARTE I: JOVEM LINK'
                : 'PARTE II: HERÓI DO TEMPO'}
          </span>
        </div>

        <div className="running-right">
          <button
            type="button"
            className={`spoiler-mode-pill ${revealAllSpoilers ? 'is-open' : ''}`}
            onClick={() => setRevealAllSpoilers(!revealAllSpoilers)}
            title="Alternar se enigmas e táticas de chefes aparecem já abertos"
          >
            {revealAllSpoilers ? <Eye size={14} /> : <EyeOff size={14} />}
            <span>{revealAllSpoilers ? 'Segredos Abertos' : 'Spoilers Protegidos'}</span>
          </button>

          <button
            type="button"
            className={`silk-ribbon-btn ${isBookmarkedHere ? 'is-active' : ''}`}
            onClick={handleToggleBookmark}
          >
            <Bookmark size={15} />
            <span>{isBookmarkedHere ? 'Página Marcada' : 'Marcar Página'}</span>
          </button>
        </div>
      </div>

      {/* Banner Aquarelado de Abertura do Capítulo */}
      <header className="chapter-hero-banner">
        <div className="chapter-banner-media">
          <img src={chapter.bannerImage} alt={chapter.title} className="chapter-banner-img" />
          <div className="chapter-banner-overlay">
            <div className="chapter-num-pill">
              {chapter.chapterNumber === 0
                ? 'MANUAL DE INSTRUÇÕES'
                : `CAPÍTULO ${String(chapter.chapterNumber).padStart(2, '0')} • ${chapter.pageRange}`}
            </div>
            <h1>{chapter.title}</h1>
            <p className="chapter-subtitle">{chapter.subtitle}</p>
          </div>
        </div>

        <div className="chapter-meta-strip">
          <div className="chapter-key-items">
            <span className="meta-strip-label">Destaques &amp; Tesouros:</span>
            {chapter.keyItems.map((item, i) => (
              <span key={i} className="key-item-chip">
                {item}
              </span>
            ))}
          </div>

          <div className="chapter-status-box">
            {chapter.relic && (
              <div className="relic-tag" title={chapter.relic.name}>
                <RelicEmblem type={chapter.relic.icon} size={28} />
                <span>{chapter.relic.name}</span>
              </div>
            )}
            <PencilCheck
              checked={isChecked(chapterDoneId)}
              onToggle={() => toggleCheck(chapterDoneId)}
              label={chapter.summaryChecklistLabel}
            />
          </div>
        </div>
      </header>

      {/* Parágrafo de Abertura com Capitular Iluminada */}
      <div className="editorial-lead-paragraph">
        <p className="drop-cap-text">
          <RichText text={chapter.introDropCap} />
        </p>
      </div>

      {/* Mapa Tático Interativo */}
      <TacticalMap
        map={chapter.tacticalMap}
        activeStep={activeStep}
        onSelectStep={handleSelectMapStep}
      />

      {/* Seções do Passo a Passo */}
      <div className="chapter-sections-flow">
        {chapter.sections.map((sec) => {
          const isHighlightedStep =
            sec.stepNumber !== undefined && activeStep === sec.stepNumber;
          return (
            <section
              key={sec.id}
              id={sec.stepNumber ? `step-${chapter.slug}-${sec.stepNumber}` : sec.id}
              className={`editorial-section ${isHighlightedStep ? 'is-step-highlighted' : ''}`}
            >
              <div className="section-heading-row">
                {sec.stepNumber !== undefined && (
                  <span className="step-medallion-num">{sec.stepNumber}</span>
                )}
                <h2>{sec.heading}</h2>
              </div>

              <div className="section-prose">
                {sec.paragraphs.map((p, pIdx) => (
                  <p key={pIdx}>
                    <RichText text={p} />
                  </p>
                ))}

                {sec.bullets && sec.bullets.length > 0 && (
                  <ul className="editorial-bullet-list">
                    {sec.bullets.map((b, bIdx) => (
                      <li key={bIdx}>
                        <RichText text={b} />
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {sec.callouts && sec.callouts.length > 0 && (
                <div className="section-callouts-stack">
                  {sec.callouts.map((c, cIdx) => renderCallout(c, sec.id, cIdx))}
                </div>
              )}
            </section>
          );
        })}
      </div>

      {/* Caixa Especial de Chefe (Boss Strategy) */}
      {chapter.boss && (
        <section className="boss-dossier-box">
          <div className="boss-dossier-header">
            <div className="boss-title-group">
              <span className="boss-kicker">
                <Swords size={16} /> CONFRONTO DE CHEFE • DOSSIÊ DE BATALHA
              </span>
              <h2>{chapter.boss.name}</h2>
              <p className="boss-epithet">{chapter.boss.title}</p>
            </div>

            <div className="boss-gear-pills">
              <span className="gear-label">Arsenal Essencial:</span>
              {chapter.boss.recommendedGear.map((g, i) => (
                <span key={i} className="gear-chip">
                  {g}
                </span>
              ))}
            </div>
          </div>

          <p className="boss-overview">
            <RichText text={chapter.boss.overview} />
          </p>

          <div className="boss-tactics-seal-area">
            <div className="boss-seal-bar">
              <strong>Ponto Fraco &amp; Estratégia Passo a Passo</strong>
              {!revealAllSpoilers && (
                <button
                  type="button"
                  className="wax-seal-toggle crimson"
                  onClick={() => toggleSpoilerCard(bossSealKey)}
                >
                  {isBossUnlocked ? 'Ocultar Tática' : 'Revelar Tática do Chefe'}
                </button>
              )}
            </div>

            {isBossUnlocked ? (
              <ol className="boss-tactics-list">
                {chapter.boss.sealedWeaknessAndTactics.map((step, idx) => (
                  <li key={idx}>
                    <RichText text={step} />
                  </li>
                ))}
              </ol>
            ) : (
              <button
                type="button"
                className="sealed-curtain-btn boss-curtain"
                onClick={() => toggleSpoilerCard(bossSealKey)}
              >
                <Lock size={18} />
                <span>
                  Quer encarar o chefe às cegas primeiro? Se travar, toque aqui para abrir a
                  estratégia completa!
                </span>
              </button>
            )}
          </div>
        </section>
      )}

      {/* Rodapé de Página Impressa com Navegação de Capítulos */}
      <footer className="magazine-spread-footer">
        <div className="spread-nav-buttons">
          {prevChapter ? (
            <button
              type="button"
              className="spread-nav-card prev"
              onClick={() => {
                onSelectChapter(prevChapter.slug);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <ChevronLeft size={20} />
              <div>
                <span className="nav-dir">PÁGINAS ANTERIORES</span>
                <strong>{prevChapter.title}</strong>
              </div>
            </button>
          ) : (
            <button
              type="button"
              className="spread-nav-card prev"
              onClick={() => onNavigateView('cover')}
            >
              <ChevronLeft size={20} />
              <div>
                <span className="nav-dir">VOLTAR AO INÍCIO</span>
                <strong>Capa &amp; Sumário da Edição</strong>
              </div>
            </button>
          )}

          {nextChapter ? (
            <button
              type="button"
              className="spread-nav-card next"
              onClick={() => {
                onSelectChapter(nextChapter.slug);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <div>
                <span className="nav-dir">PRÓXIMO CAPÍTULO</span>
                <strong>{nextChapter.title}</strong>
              </div>
              <ChevronRight size={20} />
            </button>
          ) : (
            <button
              type="button"
              className="spread-nav-card next"
              onClick={() => {
                onNavigateView('hearts');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <div>
                <span className="nav-dir">APÊNDICES DE 100%</span>
                <strong>Almanaque dos 36 Pieces of Heart</strong>
              </div>
              <ChevronRight size={20} />
            </button>
          )}
        </div>

        <div className="printed-page-folio">
          <span>THE LEGEND OF ZELDA: OCARINA OF TIME — EDIÇÃO DE COLECIONADOR</span>
          <strong>{chapter.pageRange}</strong>
        </div>
      </footer>
    </article>
  );
};
