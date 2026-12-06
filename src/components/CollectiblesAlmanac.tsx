import React, { useMemo, useState } from 'react';
import { BookOpen, Filter, Heart, Moon, Sun } from 'lucide-react';
import { useGuide } from '../context/GuideContext';
import { SIDEQUEST_ITEMS } from '../data/sidequests';
import { GoldSkulltula, HeartPiece, SidequestGroup } from '../types/guide';
import { PencilCheck } from './Icons';
import { RichText } from './RichText';

export const HeartPiecesAlmanac: React.FC<{
  heartPieces: HeartPiece[];
  onJumpToChapter: (slug: string) => void;
}> = ({ heartPieces, onJumpToChapter }) => {
  const { isChecked, toggleCheck, completionStats } = useGuide();
  const [eraFilter, setEraFilter] = useState<'All' | 'Child' | 'Adult'>('All');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'done'>('all');
  const [regionFilter, setRegionFilter] = useState<string>('ALL');

  const regions = useMemo(
    () => Array.from(new Set(heartPieces.map((h) => h.region))),
    [heartPieces]
  );

  const filtered = useMemo(() => {
    return heartPieces.filter((hp) => {
      if (eraFilter === 'Child' && hp.era === 'Adult') return false;
      if (eraFilter === 'Adult' && hp.era === 'Child') return false;
      if (regionFilter !== 'ALL' && hp.region !== regionFilter) return false;
      const done = isChecked(hp.id);
      if (statusFilter === 'pending' && done) return false;
      if (statusFilter === 'done' && !done) return false;
      return true;
    });
  }, [heartPieces, eraFilter, statusFilter, regionFilter, isChecked]);

  const completedContainers = Math.floor(completionStats.heartsCount / 4);
  const remainderQuarters = completionStats.heartsCount % 4;

  return (
    <div className="almanac-page">
      <header className="almanac-hero">
        <div className="almanac-kicker">APÊNDICE II • CATÁLOGO VITAL DE HYRULE</div>
        <h1>Os 36 Pieces of Heart</h1>
        <p>
          Cada 4 pedaços completam um novo <em>Heart Container</em> permanente (somando 9 corações
          extras aos 3 iniciais e aos 8 conquistados em chefes, fechando os <strong>20 Corações</strong>!).
        </p>

        <div className="heart-containers-summary">
          <div className="heart-stat-pill">
            <Heart size={18} className="crimson-icon" />
            <span>
              <strong>{completionStats.heartsCount} / 36</strong> Pedaços Marcados (
              <strong>{completedContainers}</strong> Corações Completos +{' '}
              <strong>{remainderQuarters}/4</strong>)
            </span>
          </div>
        </div>

        <div className="almanac-toolbar">
          <div className="segmented-group">
            <button
              type="button"
              className={eraFilter === 'All' ? 'active' : ''}
              onClick={() => setEraFilter('All')}
            >
              Todas as Eras
            </button>
            <button
              type="button"
              className={eraFilter === 'Child' ? 'active' : ''}
              onClick={() => setEraFilter('Child')}
            >
              Jovem Link
            </button>
            <button
              type="button"
              className={eraFilter === 'Adult' ? 'active' : ''}
              onClick={() => setEraFilter('Adult')}
            >
              Adult Link
            </button>
          </div>

          <div className="segmented-group">
            <button
              type="button"
              className={statusFilter === 'all' ? 'active' : ''}
              onClick={() => setStatusFilter('all')}
            >
              Todos
            </button>
            <button
              type="button"
              className={statusFilter === 'pending' ? 'active' : ''}
              onClick={() => setStatusFilter('pending')}
            >
              Faltam ({36 - completionStats.heartsCount})
            </button>
            <button
              type="button"
              className={statusFilter === 'done' ? 'active' : ''}
              onClick={() => setStatusFilter('done')}
            >
              Coletados ({completionStats.heartsCount})
            </button>
          </div>

          <label className="region-select-wrap">
            <Filter size={14} />
            <select
              value={regionFilter}
              onChange={(e) => setRegionFilter(e.target.value)}
              aria-label="Filtrar por região"
            >
              <option value="ALL">Todas as Regiões ({regions.length})</option>
              {regions.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </label>
        </div>
      </header>

      <div className="collectibles-grid">
        {filtered.map((hp) => {
          const done = isChecked(hp.id);
          return (
            <article key={hp.id} className={`collectible-card ${done ? 'is-done' : ''}`}>
              <div className="collectible-card-top">
                <span className="collectible-num">#{String(hp.number).padStart(2, '0')}</span>
                <span className={`era-pill era-${hp.era.toLowerCase()}`}>
                  {hp.era === 'Child'
                    ? 'Child Link'
                    : hp.era === 'Adult'
                      ? 'Adult Link'
                      : 'Qualquer Era'}
                </span>
                <span className="region-pill">{hp.region}</span>
                <div className="collectible-check-slot">
                  <PencilCheck checked={done} onToggle={() => toggleCheck(hp.id)} size="md" />
                </div>
              </div>

              <h3>{hp.title}</h3>

              {hp.requirements.length > 0 && (
                <div className="req-row">
                  <strong>Requisitos:</strong> {hp.requirements.join(' • ')}
                </div>
              )}

              <p className="collectible-desc">
                <RichText text={hp.howToGet} />
              </p>

              <div className="collectible-footer">
                <button
                  type="button"
                  className="retro-link-btn"
                  onClick={() => onJumpToChapter(hp.chapterSlug)}
                >
                  <BookOpen size={14} />
                  <span>Ir para o Capítulo Recomendado</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};

const SKULLTULA_MILESTONES = [
  { count: 10, reward: "Adult's Wallet (200 Rupees)" },
  { count: 20, reward: 'Stone of Agony' },
  { count: 30, reward: "Giant's Wallet (500 Rupees)" },
  { count: 40, reward: 'Pacote de Bombchus' },
  { count: 50, reward: 'Piece of Heart #12' },
  { count: 100, reward: '200 Rupees Infinitos!' },
];

export const SkulltulasAlmanac: React.FC<{
  skulltulas: GoldSkulltula[];
  onJumpToChapter: (slug: string) => void;
}> = ({ skulltulas, onJumpToChapter }) => {
  const { isChecked, toggleCheck, completionStats } = useGuide();
  const [catFilter, setCatFilter] = useState<'All' | 'Overworld' | 'Dungeon'>('All');
  const [eraFilter, setEraFilter] = useState<'All' | 'Child' | 'Adult'>('All');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'done'>('all');
  const [regionFilter, setRegionFilter] = useState<string>('ALL');

  const regions = useMemo(
    () => Array.from(new Set(skulltulas.map((s) => s.region))),
    [skulltulas]
  );

  const filtered = useMemo(() => {
    return skulltulas.filter((gs) => {
      if (catFilter !== 'All' && gs.category !== catFilter) return false;
      if (eraFilter === 'Child' && gs.era === 'Adult') return false;
      if (eraFilter === 'Adult' && gs.era === 'Child') return false;
      if (regionFilter !== 'ALL' && gs.region !== regionFilter) return false;
      const done = isChecked(gs.id);
      if (statusFilter === 'pending' && done) return false;
      if (statusFilter === 'done' && !done) return false;
      return true;
    });
  }, [skulltulas, catFilter, eraFilter, statusFilter, regionFilter, isChecked]);

  return (
    <div className="almanac-page">
      <header className="almanac-hero">
        <div className="almanac-kicker">APÊNDICE III • A MALDIÇÃO DE KAKARIKO</div>
        <h1>Guia das 100 Gold Skulltulas</h1>
        <p>
          Ouça o raspar característico nas paredes à noite, solte insetos (<em>Bugs</em>) em solos
          macios e explore cada canto dos templos para libertar toda a família na{' '}
          <em>House of Skulltula</em>.
        </p>

        {/* Trilha de Recompensas da House of Skulltula */}
        <div className="skulltula-milestones-bar">
          {SKULLTULA_MILESTONES.map((m) => {
            const unlocked = completionStats.skulltulasCount >= m.count;
            return (
              <div key={m.count} className={`milestone-chip ${unlocked ? 'is-unlocked' : ''}`}>
                <strong>{m.count} Tokens</strong>
                <span>{m.reward}</span>
              </div>
            );
          })}
        </div>

        <div className="almanac-toolbar">
          <div className="segmented-group">
            <button
              type="button"
              className={catFilter === 'All' ? 'active' : ''}
              onClick={() => setCatFilter('All')}
            >
              Todas (100)
            </button>
            <button
              type="button"
              className={catFilter === 'Overworld' ? 'active' : ''}
              onClick={() => setCatFilter('Overworld')}
            >
              Overworld (56)
            </button>
            <button
              type="button"
              className={catFilter === 'Dungeon' ? 'active' : ''}
              onClick={() => setCatFilter('Dungeon')}
            >
              Dungeons (44)
            </button>
          </div>

          <div className="segmented-group">
            <button
              type="button"
              className={eraFilter === 'All' ? 'active' : ''}
              onClick={() => setEraFilter('All')}
            >
              Ambas Eras
            </button>
            <button
              type="button"
              className={eraFilter === 'Child' ? 'active' : ''}
              onClick={() => setEraFilter('Child')}
            >
              Child
            </button>
            <button
              type="button"
              className={eraFilter === 'Adult' ? 'active' : ''}
              onClick={() => setEraFilter('Adult')}
            >
              Adult
            </button>
          </div>

          <div className="segmented-group">
            <button
              type="button"
              className={statusFilter === 'all' ? 'active' : ''}
              onClick={() => setStatusFilter('all')}
            >
              Todas
            </button>
            <button
              type="button"
              className={statusFilter === 'pending' ? 'active' : ''}
              onClick={() => setStatusFilter('pending')}
            >
              Faltam ({100 - completionStats.skulltulasCount})
            </button>
            <button
              type="button"
              className={statusFilter === 'done' ? 'active' : ''}
              onClick={() => setStatusFilter('done')}
            >
              Pegas ({completionStats.skulltulasCount})
            </button>
          </div>

          <label className="region-select-wrap">
            <Filter size={14} />
            <select
              value={regionFilter}
              onChange={(e) => setRegionFilter(e.target.value)}
              aria-label="Filtrar Skulltulas por área"
            >
              <option value="ALL">Todas as Áreas &amp; Dungeons ({regions.length})</option>
              {regions.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </label>
        </div>
      </header>

      <div className="collectibles-grid">
        {filtered.map((gs) => {
          const done = isChecked(gs.id);
          return (
            <article key={gs.id} className={`collectible-card ${done ? 'is-done' : ''}`}>
              <div className="collectible-card-top">
                <span className="collectible-num gold">
                  #{String(gs.number).padStart(3, '0')}
                </span>
                <span className={`era-pill era-${gs.era.toLowerCase()}`}>
                  {gs.era === 'Both' ? 'Child/Adult' : gs.era}
                </span>
                {gs.timeOfDay !== 'Any' && (
                  <span className="time-pill">
                    {gs.timeOfDay === 'Night' ? <Moon size={12} /> : <Sun size={12} />}
                    {gs.timeOfDay === 'Night' ? 'Noite' : 'Dia'}
                  </span>
                )}
                <div className="collectible-check-slot">
                  <PencilCheck checked={done} onToggle={() => toggleCheck(gs.id)} size="md" />
                </div>
              </div>

              <div className="skulltula-area-title">{gs.region}</div>
              <h3>{gs.locationDetail}</h3>

              {gs.requirements.length > 0 && (
                <div className="req-row">
                  <strong>Precisa:</strong> {gs.requirements.join(' • ')}
                </div>
              )}

              <p className="collectible-desc">
                <RichText text={gs.howToGet} />
              </p>

              <div className="collectible-footer">
                <button
                  type="button"
                  className="retro-link-btn"
                  onClick={() => onJumpToChapter(gs.chapterSlug)}
                >
                  <BookOpen size={14} />
                  <span>Ver no Capítulo</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};

const SIDEQUEST_TABS: { key: SidequestGroup; label: string; subtitle: string }[] = [
  {
    key: 'biggoron',
    label: "Biggoron's Sword (11 Passos)",
    subtitle: 'A sequência completa de trocas cronometradas para forjar a espada mais forte do jogo.',
  },
  {
    key: 'bottles',
    label: 'As 4 Empty Bottles',
    subtitle: 'Onde conquistar todas as 4 garrafas para guardar Fadas, Blue Fire, Peixes e Poções.',
  },
  {
    key: 'upgrades',
    label: 'Great Fairies & Upgrades',
    subtitle: 'Todas as 6 Grandes Fadas, carteiras de Rupees, bolsas de munição, escamas e Ice Arrows.',
  },
  {
    key: 'masks',
    label: 'Happy Mask Shop',
    subtitle: 'Como vender todas as máscaras na infância e liberar a lendária Mask of Truth.',
  },
  {
    key: 'beans',
    label: 'Os 10 Magic Beans',
    subtitle: 'Todos os 10 solos macios para plantar na infância e alcançar segredos no futuro.',
  },
];

export const SidequestsAlmanac: React.FC<{
  onJumpToChapter: (slug: string) => void;
}> = ({ onJumpToChapter }) => {
  const { isChecked, toggleCheck } = useGuide();
  const [activeGroup, setActiveGroup] = useState<SidequestGroup>('biggoron');

  const currentTab = SIDEQUEST_TABS.find((t) => t.key === activeGroup) ?? SIDEQUEST_TABS[0];
  const items = SIDEQUEST_ITEMS.filter((i) => i.questGroup === activeGroup);

  return (
    <div className="almanac-page">
      <header className="almanac-hero">
        <div className="almanac-kicker">APÊNDICE IV • SEGREDOS DO MESTRE AVENTUREIRO</div>
        <h1>Sidequests, Garrafas &amp; Upgrades</h1>
        <p>{currentTab.subtitle}</p>

        <div className="almanac-toolbar">
          <div className="segmented-group wrap">
            {SIDEQUEST_TABS.map((t) => (
              <button
                key={t.key}
                type="button"
                className={activeGroup === t.key ? 'active' : ''}
                onClick={() => setActiveGroup(t.key)}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <div className="collectibles-grid single-col-optional">
        {items.map((item) => {
          const done = isChecked(item.id);
          return (
            <article key={item.id} className={`collectible-card ${done ? 'is-done' : ''}`}>
              <div className="collectible-card-top">
                {item.stepNumber !== undefined && (
                  <span className="collectible-num">Passo {item.stepNumber}</span>
                )}
                <span className={`era-pill era-${item.era.toLowerCase()}`}>
                  {item.era === 'Both' ? 'Child / Adult' : `${item.era} Link`}
                </span>
                <span className="region-pill">{item.location}</span>
                <div className="collectible-check-slot">
                  <PencilCheck checked={done} onToggle={() => toggleCheck(item.id)} size="md" />
                </div>
              </div>

              <h3>{item.title}</h3>

              {item.requirements && (
                <div className="req-row">
                  <strong>Atenção / Requisitos:</strong> {item.requirements}
                </div>
              )}

              <p className="collectible-desc">
                <RichText text={item.description} />
              </p>

              <div className="collectible-footer">
                {item.reward && (
                  <span className="reward-badge">Recompensa: {item.reward}</span>
                )}
                {item.chapterSlug && (
                  <button
                    type="button"
                    className="retro-link-btn"
                    onClick={() => onJumpToChapter(item.chapterSlug!)}
                  >
                    <BookOpen size={14} />
                    <span>Ver no Capítulo</span>
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
