import type { ControllerPreset, N64Button, OcarinaNote, XboxButtonMapping } from '../types/guide';

export const DEFAULT_XBOX_MAP: XboxButtonMapping = {
  A: 'A',
  B: 'B',
  'C-Up': 'RS ↑',
  'C-Down': 'RS ↓',
  'C-Left': 'RS ←',
  'C-Right': 'RS →',
  Z: 'LT',
  R: 'RT',
  L: 'LB',
  Start: 'Menu',
  Stick: 'LS',
};

export const D_PAD_OCARINA_XBOX_MAP: XboxButtonMapping = {
  ...DEFAULT_XBOX_MAP,
  'C-Up': 'D-Pad ↑',
  'C-Down': 'D-Pad ↓',
  'C-Left': 'D-Pad ←',
  'C-Right': 'D-Pad →',
};

// Ordem determinística exata de todos os 206 itens marcáveis no guia (26 bytes em bitmask!)
export const ALL_CHECKABLE_IDS: string[] = [
  // 15 Capítulos (0..14)
  ...Array.from({ length: 15 }, (_, i) => `ch-done-${i}`),
  // 36 Pieces of Heart (hp-01..hp-36)
  ...Array.from({ length: 36 }, (_, i) => `hp-${String(i + 1).padStart(2, '0')}`),
  // 100 Gold Skulltulas (gs-001..gs-100)
  ...Array.from({ length: 100 }, (_, i) => `gs-${String(i + 1).padStart(3, '0')}`),
  // 12 Songs (song-01..song-12)
  ...Array.from({ length: 12 }, (_, i) => `song-${String(i + 1).padStart(2, '0')}`),
  // 4 Bottles (bt-01..bt-04)
  ...Array.from({ length: 4 }, (_, i) => `bt-${String(i + 1).padStart(2, '0')}`),
  // 11 Biggoron Sword steps (bs-01..bs-11)
  ...Array.from({ length: 11 }, (_, i) => `bs-${String(i + 1).padStart(2, '0')}`),
  // 4 Mask steps (mk-01..mk-04)
  ...Array.from({ length: 4 }, (_, i) => `mk-${String(i + 1).padStart(2, '0')}`),
  // 10 Magic Beans (mb-01..mb-10)
  ...Array.from({ length: 10 }, (_, i) => `mb-${String(i + 1).padStart(2, '0')}`),
  // 14 Upgrades & Great Fairies (up-01..up-14)
  ...Array.from({ length: 14 }, (_, i) => `up-${String(i + 1).padStart(2, '0')}`),
];

export interface BookmarkState {
  view: 'cover' | 'chapter' | 'ocarina' | 'hearts' | 'skulltulas' | 'sidequests';
  chapterSlug: string;
  sectionId?: string;
  label: string;
}

export interface PersistedGuideState {
  checkedIds: string[];
  bookmark: BookmarkState | null;
  controllerPreset: ControllerPreset;
  xboxMap: XboxButtonMapping;
  theme: 'parchment' | 'night';
  revealAllSpoilers: boolean;
  scarecrowNotes: OcarinaNote[];
}

export const DEFAULT_GUIDE_STATE: PersistedGuideState = {
  checkedIds: [],
  bookmark: null,
  controllerPreset: 'xbox',
  xboxMap: { ...DEFAULT_XBOX_MAP },
  theme: 'parchment',
  revealAllSpoilers: false,
  scarecrowNotes: ['A', 'C-Down', 'C-Right', 'C-Left', 'C-Up', 'C-Right', 'C-Down', 'A'],
};

const NOTE_TO_CODE: Record<OcarinaNote, number> = {
  A: 0,
  'C-Down': 1,
  'C-Right': 2,
  'C-Left': 3,
  'C-Up': 4,
};
const CODE_TO_NOTE: OcarinaNote[] = ['A', 'C-Down', 'C-Right', 'C-Left', 'C-Up'];

const CHAPTER_SLUGS_ORDER = [
  'prologue',
  'ch-01-kokiri',
  'ch-02-deku-tree',
  'ch-03-hyrule-castle',
  'ch-04-kakariko-forest',
  'ch-05-dodongos-cavern',
  'ch-06-zora-waters',
  'ch-07-jabu-jabu',
  'ch-08-hero-awakening',
  'ch-09-forest-temple',
  'ch-10-fire-temple',
  'ch-11-water-temple',
  'ch-12-shadow-temple',
  'ch-13-spirit-temple',
  'ch-14-ganon-castle',
];

const VIEW_ORDER: BookmarkState['view'][] = [
  'cover',
  'chapter',
  'ocarina',
  'hearts',
  'skulltulas',
  'sidequests',
];

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlToBytes(str: string): Uint8Array {
  const clean = str.trim().replace(/^OOT98-/i, '').replace(/-/g, '+').replace(/_/g, '/');
  const pad = clean.length % 4 === 0 ? '' : '='.repeat(4 - (clean.length % 4));
  const binary = atob(clean + pad);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

/**
 * Serializa todo o estado 100% em apenas 34 bytes (~46 caracteres em Base64URL)!
 * Byte 0: Versão (1)
 * Byte 1: Flags (bit0=xbox/n64, bit1=night, bit2=revealAllSpoilers, bit3=hasBookmark, bit4=dpadOcarina)
 * Byte 2: Bookmark View (high nibble) + Chapter Index (low nibble)
 * Bytes 3..6: 8 notas da Scarecrow's Song (4 bits por nota)
 * Bytes 7..32: 26 bytes de bitmask cobrindo todos os 206 itens de 100%!
 */
export function encodeSyncPasscode(state: PersistedGuideState): string {
  const bytes = new Uint8Array(33);
  bytes[0] = 1; // version 1

  const isDpad = state.xboxMap['C-Up']?.startsWith('D-Pad') ? 1 : 0;
  bytes[1] =
    (state.controllerPreset === 'n64' ? 1 : 0) |
    (state.theme === 'night' ? 2 : 0) |
    (state.revealAllSpoilers ? 4 : 0) |
    (state.bookmark ? 8 : 0) |
    (isDpad ? 16 : 0);

  if (state.bookmark) {
    const vIdx = Math.max(0, VIEW_ORDER.indexOf(state.bookmark.view));
    const cIdx = Math.max(0, CHAPTER_SLUGS_ORDER.indexOf(state.bookmark.chapterSlug));
    bytes[2] = ((vIdx & 0x0f) << 4) | (cIdx & 0x0f);
  }

  for (let i = 0; i < 4; i++) {
    const n1 = NOTE_TO_CODE[state.scarecrowNotes[i * 2] ?? 'A'] ?? 0;
    const n2 = NOTE_TO_CODE[state.scarecrowNotes[i * 2 + 1] ?? 'A'] ?? 0;
    bytes[3 + i] = ((n1 & 0x0f) << 4) | (n2 & 0x0f);
  }

  const checkedSet = new Set(state.checkedIds);
  ALL_CHECKABLE_IDS.forEach((id, bitIndex) => {
    if (checkedSet.has(id)) {
      const bytePos = 7 + Math.floor(bitIndex / 8);
      const bitOffset = bitIndex % 8;
      bytes[bytePos] |= 1 << bitOffset;
    }
  });

  return `OOT98-${bytesToBase64Url(bytes)}`;
}

export function decodeSyncPasscode(code: string): Partial<PersistedGuideState> | null {
  try {
    const bytes = base64UrlToBytes(code);
    if (bytes.length < 33 || bytes[0] !== 1) return null;

    const flags = bytes[1];
    const controllerPreset: ControllerPreset = flags & 1 ? 'n64' : 'xbox';
    const theme: 'parchment' | 'night' = flags & 2 ? 'night' : 'parchment';
    const revealAllSpoilers = Boolean(flags & 4);
    const hasBookmark = Boolean(flags & 8);
    const isDpad = Boolean(flags & 16);

    let bookmark: BookmarkState | null = null;
    if (hasBookmark) {
      const vIdx = (bytes[2] >> 4) & 0x0f;
      const cIdx = bytes[2] & 0x0f;
      const view = VIEW_ORDER[vIdx] ?? 'chapter';
      const chapterSlug = CHAPTER_SLUGS_ORDER[cIdx] ?? 'prologue';
      bookmark = {
        view,
        chapterSlug,
        label: view === 'chapter' ? `Cap. ${cIdx}` : 'Almanaque',
      };
    }

    const scarecrowNotes: OcarinaNote[] = [];
    for (let i = 0; i < 4; i++) {
      const n1 = (bytes[3 + i] >> 4) & 0x0f;
      const n2 = bytes[3 + i] & 0x0f;
      scarecrowNotes.push(CODE_TO_NOTE[n1] ?? 'A');
      scarecrowNotes.push(CODE_TO_NOTE[n2] ?? 'A');
    }

    const checkedIds: string[] = [];
    ALL_CHECKABLE_IDS.forEach((id, bitIndex) => {
      const bytePos = 7 + Math.floor(bitIndex / 8);
      const bitOffset = bitIndex % 8;
      if (bytes[bytePos] & (1 << bitOffset)) {
        checkedIds.push(id);
      }
    });

    return {
      checkedIds,
      bookmark,
      controllerPreset,
      xboxMap: isDpad ? { ...D_PAD_OCARINA_XBOX_MAP } : { ...DEFAULT_XBOX_MAP },
      theme,
      revealAllSpoilers,
      scarecrowNotes,
    };
  } catch {
    return null;
  }
}

export function buildSyncUrl(passcode: string): string {
  if (typeof window === 'undefined') return passcode;
  const base = `${window.location.origin}${window.location.pathname}${window.location.search}`;
  return `${base}#sync=${encodeURIComponent(passcode)}`;
}
