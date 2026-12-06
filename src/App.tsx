import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  Compass,
  Gamepad2,
  Heart,
  Menu,
  Moon,
  Music,
  QrCode,
  Search,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import { ChapterView } from './components/ChapterView';
import {
  HeartPiecesAlmanac,
  SidequestsAlmanac,
  SkulltulasAlmanac,
} from './components/CollectiblesAlmanac';
import { CoverView } from './components/CoverView';
import { TriforceCrest } from './components/Icons';
import { ControllerModal, SearchModal, SyncModal } from './components/Modals';
import { OcarinaAlmanac } from './components/OcarinaAlmanac';
import { GuideProvider, useGuide } from './context/GuideContext';
import { CHAPTERS_ADULT } from './data/chaptersAdult';
import { CHAPTERS_CHILD } from './data/chaptersChild';
import { HEART_PIECES } from './data/heartPieces';
import { GOLD_SKULLTULAS } from './data/skulltulas';

type ActiveView = 'cover' | 'chapter' | 'ocarina' | 'hearts' | 'skulltulas' | 'sidequests';

const GuideInnerApp: React.FC = () => {
  const {
    isChecked,
    completionStats,
    controllerPreset,
    theme,
    toggleTheme,
    incomingSyncCode,
    acceptIncomingSync,
    dismissIncomingSync,
  } = useGuide();

  const allChapters = useMemo(
    () => [...CHAPTERS_CHILD, ...CHAPTERS_ADULT].sort((a, b) => a.chapterNumber - b.chapterNumber),
    []
  );

  const [activeView, setActiveView] = useState<ActiveView>('cover');
  const [activeChapterSlug, setActiveChapterSlug] = useState<string>('prologue');
  const [searchOpen, setSearchOpen] = useState(false);
  const [controllerModalOpen, setControllerModalOpen] = useState(false);
  const [syncModalOpen, setSyncModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Atalho global Ctrl+K / Cmd+K para busca instantânea
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const openChapter = (slug: string) => {
    setActiveChapterSlug(slug);
    setActiveView('chapter');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateView = (view: ActiveView) => {
    setActiveView(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentChapterIndex = allChapters.findIndex((c) => c.slug === activeChapterSlug);
  const currentChapter = allChapters[currentChapterIndex] ?? allChapters[0];
  const prevChapter = currentChapterIndex > 0 ? allChapters[currentChapterIndex - 1] : null;
  const nextChapter =
    currentChapterIndex >= 0 && currentChapterIndex < allChapters.length - 1
      ? allChapters[currentChapterIndex + 1]
      : null;

  const renderBinderContent = () => (
    <>
      <div className="binder-progress-widget">
        <div className="binder-prog-top">
          <span>PROGRESSO 100%</span>
          <span>{completionStats.percentage}%</span>
        </div>
        <div className="binder-mini-bar">
          <div
            className="binder-mini-fill"
            style={{ width: `${completionStats.percentage}%` }}
          />
        </div>
        <div className="binder-prog-sub">
          <span>♥ {completionStats.heartsCount}/36</span>
          <span>✦ {completionStats.skulltulasCount}/100</span>
          <span>♪ {completionStats.songsCount}/12</span>
        </div>
      </div>

      <ul className="binder-nav-list">
        <li>
          <button
            type="button"
            className={`binder-nav-btn ${activeView === 'cover' ? 'is-active' : ''}`}
            onClick={() => navigateView('cover')}
          >
            <BookOpen size={15} />
            <span>Capa &amp; Sumário</span>
          </button>
        </li>
      </ul>

      <div className="binder-group-label">Parte I • Jovem Link</div>
      <ul className="binder-nav-list">
        {allChapters
          .filter((c) => c.era === 'Prologue' || c.era === 'Child')
          .map((ch) => (
            <li key={ch.slug}>
              <button
                type="button"
                className={`binder-nav-btn ${
                  activeView === 'chapter' && activeChapterSlug === ch.slug ? 'is-active' : ''
                }`}
                onClick={() => openChapter(ch.slug)}
              >
                <span className="binder-ch-badge">
                  {ch.chapterNumber === 0 ? '00' : String(ch.chapterNumber).padStart(2, '0')}
                </span>
                <span>{ch.title}</span>
                {isChecked(`ch-done-${ch.chapterNumber}`) && (
                  <span className="binder-done-dot">✓</span>
                )}
              </button>
            </li>
          ))}
      </ul>

      <div className="binder-group-label">Parte II • Herói do Tempo</div>
      <ul className="binder-nav-list">
        {allChapters
          .filter((c) => c.era === 'Adult')
          .map((ch) => (
            <li key={ch.slug}>
              <button
                type="button"
                className={`binder-nav-btn ${
                  activeView === 'chapter' && activeChapterSlug === ch.slug ? 'is-active' : ''
                }`}
                onClick={() => openChapter(ch.slug)}
              >
                <span className="binder-ch-badge">
                  {String(ch.chapterNumber).padStart(2, '0')}
                </span>
                <span>{ch.title}</span>
                {isChecked(`ch-done-${ch.chapterNumber}`) && (
                  <span className="binder-done-dot">✓</span>
                )}
              </button>
            </li>
          ))}
      </ul>

      <div className="binder-group-label">Parte III • Almanaques 100%</div>
      <ul className="binder-nav-list">
        <li>
          <button
            type="button"
            className={`binder-nav-btn ${activeView === 'ocarina' ? 'is-active' : ''}`}
            onClick={() => navigateView('ocarina')}
          >
            <Music size={15} />
            <span>Cancioneiro da Ocarina</span>
          </button>
        </li>
        <li>
          <button
            type="button"
            className={`binder-nav-btn ${activeView === 'hearts' ? 'is-active' : ''}`}
            onClick={() => navigateView('hearts')}
          >
            <Heart size={15} />
            <span>36 Pieces of Heart</span>
          </button>
        </li>
        <li>
          <button
            type="button"
            className={`binder-nav-btn ${activeView === 'skulltulas' ? 'is-active' : ''}`}
            onClick={() => navigateView('skulltulas')}
          >
            <Award size={15} />
            <span>100 Gold Skulltulas</span>
          </button>
        </li>
        <li>
          <button
            type="button"
            className={`binder-nav-btn ${activeView === 'sidequests' ? 'is-active' : ''}`}
            onClick={() => navigateView('sidequests')}
          >
            <Sparkles size={15} />
            <span>Sidequests &amp; Biggoron</span>
          </button>
        </li>
      </ul>
    </>
  );

  return (
    <div className="guide-app-shell">
      {/* Barra Editorial Superior */}
      <header className="top-editorial-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
          <button
            type="button"
            className="top-tool-btn"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Abrir sumário de capítulos"
          >
            <Menu size={17} />
            <span className="top-tool-label-hide-sm">Índice</span>
          </button>

          <button
            type="button"
            className="brand-cluster"
            onClick={() => navigateView('cover')}
          >
            <TriforceCrest size={26} />
            <div className="brand-titles">
              <span className="brand-eyebrow">Official Player’s Almanac • 1998</span>
              <span className="brand-name">Zelda: Ocarina of Time</span>
            </div>
          </button>
        </div>

        <div className="top-utilities-bar">
          <button
            type="button"
            className="top-tool-btn mobile-hide-btn"
            onClick={() => setSearchOpen(true)}
            title="Buscar em todo o guia (Ctrl+K)"
          >
            <Search size={15} />
            <span className="top-tool-label-hide-sm">Buscar</span>
            <kbd>Ctrl+K</kbd>
          </button>

          <button
            type="button"
            className="top-tool-btn"
            onClick={() => setControllerModalOpen(true)}
            title="Alternar ou configurar botões Xbox / N64"
          >
            <Gamepad2 size={15} />
            <span>{controllerPreset === 'xbox' ? 'Xbox' : 'N64'}</span>
          </button>

          <button
            type="button"
            className="top-tool-btn mobile-hide-btn"
            onClick={() => setSyncModalOpen(true)}
            title="Sincronizar progresso via QR Code / Passcode"
          >
            <QrCode size={15} />
            <span className="top-tool-label-hide-sm">Sync QR</span>
          </button>

          <button
            type="button"
            className="top-tool-btn"
            onClick={toggleTheme}
            title={
              theme === 'parchment'
                ? 'Mudar para Modo Tomo Noturno (quarto escuro)'
                : 'Voltar para Pergaminho Clássico'
            }
          >
            {theme === 'parchment' ? <Moon size={15} /> : <Sun size={15} />}
          </button>
        </div>
      </header>

      {/* Aviso de Sincronização Detectada via QR Code / Link */}
      {incomingSyncCode && (
        <div className="incoming-sync-toast">
          <span>
            <strong>Passcode de Sincronização detectado!</strong> Deseja carregar o progresso deste
            QR Code/link neste dispositivo?
          </span>
          <div className="incoming-sync-actions">
            <button
              type="button"
              className="retro-btn btn-gold"
              onClick={acceptIncomingSync}
            >
              Importar Progresso
            </button>
            <button
              type="button"
              className="retro-btn btn-secondary"
              onClick={dismissIncomingSync}
            >
              Ignorar
            </button>
          </div>
        </div>
      )}

      {/* Área Principal: Índice Lateral (PC) + Páginas */}
      <div className="guide-workspace">
        <aside className="desktop-binder-sidebar">{renderBinderContent()}</aside>

        <main className="magazine-stage">
          {activeView === 'cover' && (
            <CoverView
              chapters={allChapters}
              onOpenChapter={openChapter}
              onNavigateView={navigateView}
              onOpenSync={() => setSyncModalOpen(true)}
            />
          )}

          {activeView === 'chapter' && currentChapter && (
            <ChapterView
              chapter={currentChapter}
              prevChapter={prevChapter}
              nextChapter={nextChapter}
              heartPieces={HEART_PIECES}
              skulltulas={GOLD_SKULLTULAS}
              onSelectChapter={openChapter}
              onNavigateView={navigateView}
            />
          )}

          {activeView === 'ocarina' && <OcarinaAlmanac onJumpToChapter={openChapter} />}

          {activeView === 'hearts' && (
            <HeartPiecesAlmanac
              heartPieces={HEART_PIECES}
              onJumpToChapter={openChapter}
            />
          )}

          {activeView === 'skulltulas' && (
            <SkulltulasAlmanac
              skulltulas={GOLD_SKULLTULAS}
              onJumpToChapter={openChapter}
            />
          )}

          {activeView === 'sidequests' && (
            <SidequestsAlmanac onJumpToChapter={openChapter} />
          )}
        </main>
      </div>

      {/* Gaveta de Sumário no Celular */}
      {mobileMenuOpen && (
        <div className="mobile-drawer-backdrop" onClick={() => setMobileMenuOpen(false)}>
          <aside className="mobile-binder-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="mobile-sheet-head">
              <strong>Sumário da Revista</strong>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Fechar sumário da revista"
                style={{ color: '#fff' }}
              >
                <X size={20} />
              </button>
            </div>
            {renderBinderContent()}
          </aside>
        </div>
      )}

      {/* Barra Inferior Fixa para Mobile */}
      <nav className="mobile-bottom-nav" aria-label="Navegação rápida mobile">
        <button
          type="button"
          className={`mobile-tab-btn ${
            activeView === 'cover' || activeView === 'chapter' ? 'is-active' : ''
          }`}
          onClick={() =>
            activeView === 'chapter' ? setMobileMenuOpen(true) : navigateView('chapter')
          }
        >
          <Compass size={19} />
          <span>Jornada</span>
        </button>

        <button
          type="button"
          className={`mobile-tab-btn ${activeView === 'ocarina' ? 'is-active' : ''}`}
          onClick={() => navigateView('ocarina')}
        >
          <Music size={19} />
          <span>Ocarina</span>
        </button>

        <button
          type="button"
          className={`mobile-tab-btn ${
            activeView === 'hearts' || activeView === 'skulltulas' || activeView === 'sidequests'
              ? 'is-active'
              : ''
          }`}
          onClick={() => {
            if (activeView === 'hearts') navigateView('skulltulas');
            else if (activeView === 'skulltulas') navigateView('sidequests');
            else navigateView('hearts');
          }}
        >
          <Award size={19} />
          <span>100% ({completionStats.percentage}%)</span>
        </button>

        <button
          type="button"
          className="mobile-tab-btn"
          onClick={() => setSearchOpen(true)}
        >
          <Search size={19} />
          <span>Busca</span>
        </button>

        <button
          type="button"
          className="mobile-tab-btn"
          onClick={() => setSyncModalOpen(true)}
        >
          <QrCode size={19} />
          <span>Save/QR</span>
        </button>
      </nav>

      {/* Modais */}
      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        chapters={allChapters}
        heartPieces={HEART_PIECES}
        skulltulas={GOLD_SKULLTULAS}
        onOpenChapter={openChapter}
        onNavigateView={navigateView}
      />

      <ControllerModal
        open={controllerModalOpen}
        onClose={() => setControllerModalOpen(false)}
      />

      <SyncModal open={syncModalOpen} onClose={() => setSyncModalOpen(false)} />
    </div>
  );
};

export const App: React.FC = () => (
  <GuideProvider>
    <GuideInnerApp />
  </GuideProvider>
);

export default App;
