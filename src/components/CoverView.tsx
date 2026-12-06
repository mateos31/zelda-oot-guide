import React from 'react';
import { BookOpen, Bookmark, Compass, Music, Heart, Award, QrCode } from 'lucide-react';
import { useGuide } from '../context/GuideContext';
import { Chapter } from '../types/guide';
import { PencilCheck, RelicEmblem, TriforceCrest } from './Icons';

export const CoverView: React.FC<{
  chapters: Chapter[];
  onOpenChapter: (slug: string) => void;
  onNavigateView: (view: 'ocarina' | 'hearts' | 'skulltulas' | 'sidequests') => void;
  onOpenSync: () => void;
}> = ({ chapters, onOpenChapter, onNavigateView, onOpenSync }) => {
  const { completionStats, bookmark, isChecked, toggleCheck } = useGuide();

  const childChapters = chapters.filter((c) => c.era === 'Prologue' || c.era === 'Child');
  const adultChapters = chapters.filter((c) => c.era === 'Adult');

  return (
    <div className="cover-spread">
      {/* Cabeçalho estilo capa de revista oficial de 1998 */}
      <div className="magazine-cover-frame">
        <div className="cover-top-ribbon">
          <span>EDIÇÃO ESPECIAL DE COLECIONADOR • Nº 01 • NOVEMBRO 1998</span>
          <span>100% DETONADO OFICIAL ILUSTRADO • PC PORT &amp; N64</span>
        </div>

        <div className="cover-masthead">
          <TriforceCrest size={42} />
          <div>
            <div className="cover-series-label">THE LEGEND OF ZELDA</div>
            <h1 className="cover-main-title">OCARINA OF TIME</h1>
            <p className="cover-subtitle">
              Almanaque Estratégico Completo do Herói do Tempo — Desktop &amp; Mobile
            </p>
          </div>
          <TriforceCrest size={42} />
        </div>

        {/* Arte Principal com Selos de Capa dos Anos 90 */}
        <div className="cover-artwork-box">
          <img
            src="./images/cover-hyrule.jpg"
            alt="Panorama ilustrado de Hyrule em aquarela anos 90"
            className="cover-hero-img"
          />
          <div className="cover-badge-cluster">
            <div className="cover-burst-seal">
              <strong>100%</strong>
              <span>GUIA DEFINITIVO</span>
            </div>
            <ul className="cover-teasers">
              <li>✦ Todos os 36 Pieces of Heart &amp; 100 Gold Skulltulas</li>
              <li>✦ Rota do Water Temple Sem Travar</li>
              <li>✦ Partituras Sonoras para Controle Xbox &amp; N64</li>
              <li>✦ Segredos Protegidos contra Spoilers</li>
            </ul>
          </div>
        </div>

        {/* Ações Rápidas + Retomar Fita Marcadora */}
        <div className="cover-cta-bar">
          <button
            type="button"
            className="retro-btn btn-gold btn-lg"
            onClick={() => onOpenChapter(bookmark?.chapterSlug || 'prologue')}
          >
            <BookOpen size={18} />
            <span>
              {bookmark ? `Continuar da Fita (${bookmark.label})` : 'Iniciar Leitura da Revista'}
            </span>
          </button>

          <button type="button" className="retro-btn btn-secondary" onClick={onOpenSync}>
            <QrCode size={17} />
            <span>Sincronizar PC ↔ Celular</span>
          </button>
        </div>
      </div>

      {/* Painel Resumo de Progresso a Lápis */}
      <section className="progress-dashboard-card">
        <div className="progress-dash-head">
          <div>
            <span className="almanac-kicker">REGISTRO DE AVENTURA (SALVO AUTOMATICAMENTE)</span>
            <h2>Seu Caderno de Progresso 100%</h2>
          </div>
          <div className="progress-big-pct">{completionStats.percentage}%</div>
        </div>

        <div className="progress-bar-track" role="progressbar" aria-valuenow={completionStats.percentage}>
          <div
            className="progress-bar-fill"
            style={{ width: `${completionStats.percentage}%` }}
          />
        </div>

        <div className="progress-metrics-grid">
          <button
            type="button"
            className="metric-tile"
            onClick={() => onOpenChapter('ch-01-kokiri')}
          >
            <Compass size={20} />
            <div>
              <strong>{completionStats.chaptersCount} / 15</strong>
              <span>Capítulos Lidos</span>
            </div>
          </button>

          <button
            type="button"
            className="metric-tile"
            onClick={() => onNavigateView('ocarina')}
          >
            <Music size={20} />
            <div>
              <strong>{completionStats.songsCount} / 12</strong>
              <span>Canções da Ocarina</span>
            </div>
          </button>

          <button
            type="button"
            className="metric-tile"
            onClick={() => onNavigateView('hearts')}
          >
            <Heart size={20} />
            <div>
              <strong>{completionStats.heartsCount} / 36</strong>
              <span>Pieces of Heart</span>
            </div>
          </button>

          <button
            type="button"
            className="metric-tile"
            onClick={() => onNavigateView('skulltulas')}
          >
            <Award size={20} />
            <div>
              <strong>{completionStats.skulltulasCount} / 100</strong>
              <span>Gold Skulltulas</span>
            </div>
          </button>
        </div>

        {bookmark && (
          <div className="bookmark-banner-strip">
            <Bookmark size={16} />
            <span>
              Fita marcadora posicionada em: <strong>{bookmark.label}</strong>
            </span>
            <button
              type="button"
              className="retro-link-btn"
              onClick={() => onOpenChapter(bookmark.chapterSlug)}
            >
              Abrir Página →
            </button>
          </div>
        )}
      </section>

      {/* Sumário Clássico de Almanaque Impresso */}
      <section className="toc-almanac-section">
        <div className="toc-header">
          <span className="almanac-kicker">ÍNDICE GERAL DA EDIÇÃO</span>
          <h2>Sumário Ilustrado da Jornada</h2>
        </div>

        <div className="toc-two-columns">
          <div className="toc-era-block">
            <h3 className="toc-era-title era-child">
              Parte I — O Chamado da Floresta (Child Link)
            </h3>
            <ul className="toc-list">
              {childChapters.map((ch) => {
                const doneId = `ch-done-${ch.chapterNumber}`;
                return (
                  <li key={ch.slug} className="toc-row">
                    <PencilCheck
                      checked={isChecked(doneId)}
                      onToggle={() => toggleCheck(doneId)}
                      size="sm"
                    />
                    <button
                      type="button"
                      className="toc-chapter-btn"
                      onClick={() => onOpenChapter(ch.slug)}
                    >
                      <span className="toc-ch-num">
                        {ch.chapterNumber === 0 ? 'Manual' : `Cap. ${ch.chapterNumber}`}
                      </span>
                      <span className="toc-ch-name">{ch.title}</span>
                      <span className="toc-dots" />
                      <span className="toc-pages">{ch.pageRange}</span>
                    </button>
                    {ch.relic && <RelicEmblem type={ch.relic.icon} size={22} />}
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="toc-era-block">
            <h3 className="toc-era-title era-adult">
              Parte II — O Herói do Tempo (Adult Link)
            </h3>
            <ul className="toc-list">
              {adultChapters.map((ch) => {
                const doneId = `ch-done-${ch.chapterNumber}`;
                return (
                  <li key={ch.slug} className="toc-row">
                    <PencilCheck
                      checked={isChecked(doneId)}
                      onToggle={() => toggleCheck(doneId)}
                      size="sm"
                    />
                    <button
                      type="button"
                      className="toc-chapter-btn"
                      onClick={() => onOpenChapter(ch.slug)}
                    >
                      <span className="toc-ch-num">Cap. {ch.chapterNumber}</span>
                      <span className="toc-ch-name">{ch.title}</span>
                      <span className="toc-dots" />
                      <span className="toc-pages">{ch.pageRange}</span>
                    </button>
                    {ch.relic && <RelicEmblem type={ch.relic.icon} size={22} />}
                  </li>
                );
              })}
            </ul>

            <h3 className="toc-era-title era-appendices" style={{ marginTop: '1.5rem' }}>
              Parte III — Apêndices &amp; Almanaques 100%
            </h3>
            <div className="toc-appendices-grid">
              <button
                type="button"
                className="appendix-toc-card"
                onClick={() => onNavigateView('ocarina')}
              >
                <strong>Apêndice I — Cancioneiro da Ocarina</strong>
                <span>12 Melodias + Estúdio Scarecrow • Págs. 143–146</span>
              </button>
              <button
                type="button"
                className="appendix-toc-card"
                onClick={() => onNavigateView('hearts')}
              >
                <strong>Apêndice II — Os 36 Pieces of Heart</strong>
                <span>Catálogo regional completo • Págs. 147–154</span>
              </button>
              <button
                type="button"
                className="appendix-toc-card"
                onClick={() => onNavigateView('skulltulas')}
              >
                <strong>Apêndice III — As 100 Gold Skulltulas</strong>
                <span>Overworld &amp; Dungeons • Págs. 155–168</span>
              </button>
              <button
                type="button"
                className="appendix-toc-card"
                onClick={() => onNavigateView('sidequests')}
              >
                <strong>Apêndice IV — Sidequests &amp; Upgrades</strong>
                <span>Biggoron’s Sword, Bottles, Máscaras &amp; Fadas • Págs. 169–176</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
