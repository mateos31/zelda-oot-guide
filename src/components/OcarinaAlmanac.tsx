import React, { useEffect, useState } from 'react';
import { Volume2, Square, Sparkles, RotateCcw, BookOpen } from 'lucide-react';
import { OCARINA_SONGS } from '../data/songs';
import { useGuide } from '../context/GuideContext';
import { OcarinaNote, OcarinaSong } from '../types/guide';
import {
  OCARINA_STAFF_POSITIONS,
  playOcarinaNote,
  playOcarinaSequence,
  stopActiveSong,
} from '../utils/ocarinaAudio';
import { ControllerBadge, PencilCheck } from './Icons';

const PRACTICE_NOTES: OcarinaNote[] = ['A', 'C-Down', 'C-Right', 'C-Left', 'C-Up'];

const MusicalStaff: React.FC<{
  notes: OcarinaNote[];
  activeNoteIdx: number | null;
  accentColor: string;
  onClickNote?: (note: OcarinaNote, idx: number) => void;
}> = ({ notes, activeNoteIdx, accentColor, onClickNote }) => {
  const { controllerPreset, xboxMap } = useGuide();

  return (
    <div className="ocarina-staff" style={{ borderColor: accentColor }}>
      {/* 4 linhas vermelhas clássicas da pauta de Ocarina of Time */}
      <div className="staff-line" style={{ top: '24%' }} />
      <div className="staff-line" style={{ top: '44%' }} />
      <div className="staff-line" style={{ top: '64%' }} />
      <div className="staff-line" style={{ top: '84%' }} />

      <div className="staff-clef" aria-hidden="true">
        𝄞
      </div>

      <div className="staff-notes-track">
        {notes.map((note, idx) => {
          const topPct = OCARINA_STAFF_POSITIONS[note];
          const isPlaying = activeNoteIdx === idx;
          return (
            <button
              key={idx}
              type="button"
              className={`staff-note-node ${isPlaying ? 'is-playing' : ''}`}
              style={{ top: `${topPct}%` }}
              onClick={() => {
                playOcarinaNote(note);
                onClickNote?.(note, idx);
              }}
              title="Clique para ouvir esta nota"
            >
              <ControllerBadge
                button={note}
                preset={controllerPreset}
                xboxMap={xboxMap}
                size="md"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
};

export const OcarinaAlmanac: React.FC<{
  onJumpToChapter: (slug: string) => void;
}> = ({ onJumpToChapter }) => {
  const {
    isChecked,
    toggleCheck,
    controllerPreset,
    setControllerPreset,
    xboxMap,
    scarecrowNotes,
    setScarecrowNotes,
  } = useGuide();

  const [playingSongId, setPlayingSongId] = useState<string | null>(null);
  const [activeNoteIdx, setActiveNoteIdx] = useState<number | null>(null);
  const [filter, setFilter] = useState<'all' | 'Regular' | 'Warp'>('all');
  const [recordingScarecrow, setRecordingScarecrow] = useState(false);
  const [draftNotes, setDraftNotes] = useState<OcarinaNote[]>([]);

  useEffect(() => {
    return () => stopActiveSong();
  }, []);

  const handlePlaySong = (song: OcarinaSong) => {
    if (playingSongId === song.id) {
      stopActiveSong();
      setPlayingSongId(null);
      setActiveNoteIdx(null);
      return;
    }
    setPlayingSongId(song.id);
    playOcarinaSequence(song.notes, (idx) => {
      setActiveNoteIdx(idx);
      if (idx === null) setPlayingSongId(null);
    });
  };

  const handlePlayScarecrow = () => {
    if (playingSongId === 'scarecrow') {
      stopActiveSong();
      setPlayingSongId(null);
      setActiveNoteIdx(null);
      return;
    }
    setPlayingSongId('scarecrow');
    playOcarinaSequence(scarecrowNotes, (idx) => {
      setActiveNoteIdx(idx);
      if (idx === null) setPlayingSongId(null);
    });
  };

  const handlePracticePadClick = (note: OcarinaNote) => {
    playOcarinaNote(note);
    if (recordingScarecrow) {
      const next = [...draftNotes, note];
      setDraftNotes(next);
      if (next.length === 8) {
        setScarecrowNotes(next);
        setRecordingScarecrow(false);
      }
    }
  };

  const visibleSongs = OCARINA_SONGS.filter((s) => filter === 'all' || s.category === filter);

  return (
    <div className="almanac-page">
      <header className="almanac-hero">
        <div className="almanac-kicker">APÊNDICE I • CANCIONEIRO REAL DE HYRULE</div>
        <h1>Partituras da Ocarina of Time</h1>
        <p>
          Toque em qualquer nota ou no botão <strong>Ouvir Melodia</strong> para escutar o som exato
          da Ocarina e visualizar a sequência no seu controle de <strong>Xbox</strong> ou{' '}
          <strong>Nintendo 64</strong>.
        </p>

        <div className="almanac-toolbar">
          <div className="segmented-group">
            <button
              type="button"
              className={filter === 'all' ? 'active' : ''}
              onClick={() => setFilter('all')}
            >
              Todas (12)
            </button>
            <button
              type="button"
              className={filter === 'Regular' ? 'active' : ''}
              onClick={() => setFilter('Regular')}
            >
              Melodias Sagradas (6)
            </button>
            <button
              type="button"
              className={filter === 'Warp' ? 'active' : ''}
              onClick={() => setFilter('Warp')}
            >
              Canções de Teleporte (6)
            </button>
          </div>

          <div className="segmented-group">
            <button
              type="button"
              className={controllerPreset === 'xbox' ? 'active' : ''}
              onClick={() => setControllerPreset('xbox')}
            >
              Controle Xbox
            </button>
            <button
              type="button"
              className={controllerPreset === 'n64' ? 'active' : ''}
              onClick={() => setControllerPreset('n64')}
            >
              Clássico N64
            </button>
          </div>
        </div>
      </header>

      {/* Teclado de Ocarina Livre + Gravador da Scarecrow's Song */}
      <section className="scarecrow-studio-box">
        <div className="studio-top">
          <div>
            <span className="callout-badge badge-ocarina">
              <Sparkles size={14} /> ESTÚDIO DA OCARINA & SCARECROW’S SONG
            </span>
            <h3>Anote a sua própria Scarecrow’s Song (8 Notas)</h3>
            <p>
              Em <em>Lake Hylia</em>, toque uma melodia livre de 8 notas para <em>Bonooru</em>{' '}
              quando criança (não pode ser toda da mesma nota!) e repita-a quando adulto. Salve a
              sua aqui para nunca esquecer!
            </p>
          </div>

          <div className="studio-actions">
            <button
              type="button"
              className="retro-btn btn-secondary"
              onClick={handlePlayScarecrow}
            >
              {playingSongId === 'scarecrow' ? <Square size={15} /> : <Volume2 size={15} />}
              <span>{playingSongId === 'scarecrow' ? 'Parar' : 'Ouvir Minha Música'}</span>
            </button>
            <button
              type="button"
              className={`retro-btn ${recordingScarecrow ? 'btn-crimson' : 'btn-gold'}`}
              onClick={() => {
                if (recordingScarecrow) {
                  setRecordingScarecrow(false);
                  setDraftNotes([]);
                } else {
                  setDraftNotes([]);
                  setRecordingScarecrow(true);
                }
              }}
            >
              <RotateCcw size={15} />
              <span>
                {recordingScarecrow
                  ? `Gravando (${draftNotes.length}/8)...`
                  : 'Gravar Nova Sequência'}
              </span>
            </button>
          </div>
        </div>

        <MusicalStaff
          notes={recordingScarecrow && draftNotes.length > 0 ? draftNotes : scarecrowNotes}
          activeNoteIdx={playingSongId === 'scarecrow' ? activeNoteIdx : null}
          accentColor="#A67C1E"
        />

        <div className="practice-pad">
          <span className="practice-label">Experimentar Notas:</span>
          {PRACTICE_NOTES.map((note) => (
            <button
              key={note}
              type="button"
              className="practice-note-btn"
              onClick={() => handlePracticePadClick(note)}
            >
              <ControllerBadge
                button={note}
                preset={controllerPreset}
                xboxMap={xboxMap}
                size="md"
              />
            </button>
          ))}
        </div>
      </section>

      {/* Grade das 12 Canções Oficiais */}
      <div className="songs-grid">
        {visibleSongs.map((song) => {
          const learned = isChecked(song.id);
          const isPlaying = playingSongId === song.id;

          return (
            <article
              key={song.id}
              className={`song-card ${learned ? 'is-learned' : ''}`}
              style={{ borderTopColor: song.staffColor }}
            >
              <div className="song-card-header">
                <div>
                  <span className="song-category-tag">
                    {song.category === 'Warp' ? 'Teleporte dos Sábios' : 'Melodia Real'}
                  </span>
                  <h3>{song.name}</h3>
                </div>
                <PencilCheck
                  checked={learned}
                  onToggle={() => toggleCheck(song.id)}
                  label={learned ? 'Aprendida' : 'Marcar'}
                  size="sm"
                />
              </div>

              <MusicalStaff
                notes={song.notes}
                activeNoteIdx={isPlaying ? activeNoteIdx : null}
                accentColor={song.staffColor}
              />

              <p className="song-effect">{song.effect}</p>

              <div className="song-meta-row">
                <span>
                  <strong>Local:</strong> {song.learnedAt} (<em>{song.taughtBy}</em>)
                </span>
              </div>

              <div className="song-card-footer">
                <button
                  type="button"
                  className={`retro-btn ${isPlaying ? 'btn-crimson' : 'btn-gold'}`}
                  onClick={() => handlePlaySong(song)}
                >
                  {isPlaying ? <Square size={15} /> : <Volume2 size={15} />}
                  <span>{isPlaying ? 'Parar' : 'Ouvir Melodia'}</span>
                </button>

                <button
                  type="button"
                  className="retro-link-btn"
                  onClick={() => onJumpToChapter(song.chapterSlug)}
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
