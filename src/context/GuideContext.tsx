import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { ControllerPreset, N64Button, OcarinaNote, XboxButtonMapping } from '../types/guide';
import {
  ALL_CHECKABLE_IDS,
  BookmarkState,
  DEFAULT_GUIDE_STATE,
  DEFAULT_XBOX_MAP,
  D_PAD_OCARINA_XBOX_MAP,
  PersistedGuideState,
  decodeSyncPasscode,
  encodeSyncPasscode,
} from '../utils/syncState';

const STORAGE_KEY = 'zelda_oot_official_guide_1998_v1';

interface GuideContextValue {
  checkedSet: Set<string>;
  isChecked: (id: string) => boolean;
  toggleCheck: (id: string) => void;
  completionStats: {
    totalChecked: number;
    totalItems: number;
    percentage: number;
    heartsCount: number;
    skulltulasCount: number;
    chaptersCount: number;
    songsCount: number;
  };
  bookmark: BookmarkState | null;
  setBookmark: (b: BookmarkState | null) => void;
  controllerPreset: ControllerPreset;
  setControllerPreset: (p: ControllerPreset) => void;
  xboxMap: XboxButtonMapping;
  updateXboxButton: (btn: N64Button, label: string) => void;
  applyXboxPreset: (kind: 'default' | 'dpad') => void;
  theme: 'parchment' | 'night';
  toggleTheme: () => void;
  revealAllSpoilers: boolean;
  setRevealAllSpoilers: (val: boolean) => void;
  revealedSpoilers: Set<string>;
  toggleSpoilerCard: (cardId: string) => void;
  scarecrowNotes: OcarinaNote[];
  setScarecrowNotes: (notes: OcarinaNote[]) => void;
  passcode: string;
  importPasscode: (code: string) => boolean;
  resetAllProgress: () => void;
  incomingSyncCode: string | null;
  acceptIncomingSync: () => void;
  dismissIncomingSync: () => void;
}

const GuideContext = createContext<GuideContextValue | null>(null);

function loadInitialState(): PersistedGuideState {
  if (typeof window === 'undefined') return DEFAULT_GUIDE_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_GUIDE_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedGuideState>;
    return {
      checkedIds: Array.isArray(parsed.checkedIds) ? parsed.checkedIds : [],
      bookmark: parsed.bookmark ?? null,
      controllerPreset: parsed.controllerPreset === 'n64' ? 'n64' : 'xbox',
      xboxMap: { ...DEFAULT_XBOX_MAP, ...(parsed.xboxMap ?? {}) },
      theme: parsed.theme === 'night' ? 'night' : 'parchment',
      revealAllSpoilers: Boolean(parsed.revealAllSpoilers),
      scarecrowNotes:
        Array.isArray(parsed.scarecrowNotes) && parsed.scarecrowNotes.length === 8
          ? parsed.scarecrowNotes
          : DEFAULT_GUIDE_STATE.scarecrowNotes,
    };
  } catch {
    return DEFAULT_GUIDE_STATE;
  }
}

export const GuideProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedGuideState>(loadInitialState);
  const [revealedSpoilers, setRevealedSpoilers] = useState<Set<string>>(() => new Set());
  const [incomingSyncCode, setIncomingSyncCode] = useState<string | null>(null);

  // Persistir no localStorage e aplicar atributo de tema no body
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
    document.documentElement.setAttribute('data-guide-theme', state.theme);
  }, [state]);

  // Detectar #sync=... ao abrir link ou escanear QR Code no celular!
  useEffect(() => {
    const checkHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#sync=')) {
        const rawCode = decodeURIComponent(hash.slice('#sync='.length));
        const decoded = decodeSyncPasscode(rawCode);
        if (decoded) {
          setIncomingSyncCode(rawCode);
        }
      }
    };
    checkHash();
    window.addEventListener('hashchange', checkHash);
    return () => window.removeEventListener('hashchange', checkHash);
  }, []);

  const checkedSet = useMemo(() => new Set(state.checkedIds), [state.checkedIds]);

  const isChecked = useCallback((id: string) => checkedSet.has(id), [checkedSet]);

  const toggleCheck = useCallback((id: string) => {
    setState((prev) => {
      const set = new Set(prev.checkedIds);
      if (set.has(id)) {
        set.delete(id);
      } else {
        set.add(id);
      }
      return { ...prev, checkedIds: Array.from(set) };
    });
  }, []);

  const completionStats = useMemo(() => {
    let heartsCount = 0;
    let skulltulasCount = 0;
    let chaptersCount = 0;
    let songsCount = 0;
    let validChecked = 0;
    const validSet = new Set(ALL_CHECKABLE_IDS);

    state.checkedIds.forEach((id) => {
      if (validSet.has(id)) validChecked++;
      if (id.startsWith('hp-')) heartsCount++;
      else if (id.startsWith('gs-')) skulltulasCount++;
      else if (id.startsWith('ch-done-')) chaptersCount++;
      else if (id.startsWith('song-')) songsCount++;
    });

    const totalItems = ALL_CHECKABLE_IDS.length;
    const percentage = Math.round((validChecked / totalItems) * 100);

    return {
      totalChecked: validChecked,
      totalItems,
      percentage,
      heartsCount,
      skulltulasCount,
      chaptersCount,
      songsCount,
    };
  }, [state.checkedIds]);

  const setBookmark = useCallback((bookmark: BookmarkState | null) => {
    setState((prev) => ({ ...prev, bookmark }));
  }, []);

  const setControllerPreset = useCallback((controllerPreset: ControllerPreset) => {
    setState((prev) => ({ ...prev, controllerPreset }));
  }, []);

  const updateXboxButton = useCallback((btn: N64Button, label: string) => {
    setState((prev) => ({
      ...prev,
      xboxMap: { ...prev.xboxMap, [btn]: label },
    }));
  }, []);

  const applyXboxPreset = useCallback((kind: 'default' | 'dpad') => {
    setState((prev) => ({
      ...prev,
      controllerPreset: 'xbox',
      xboxMap: kind === 'dpad' ? { ...D_PAD_OCARINA_XBOX_MAP } : { ...DEFAULT_XBOX_MAP },
    }));
  }, []);

  const toggleTheme = useCallback(() => {
    setState((prev) => ({
      ...prev,
      theme: prev.theme === 'parchment' ? 'night' : 'parchment',
    }));
  }, []);

  const setRevealAllSpoilers = useCallback((revealAllSpoilers: boolean) => {
    setState((prev) => ({ ...prev, revealAllSpoilers }));
  }, []);

  const toggleSpoilerCard = useCallback((cardId: string) => {
    setRevealedSpoilers((prev) => {
      const next = new Set(prev);
      if (next.has(cardId)) next.delete(cardId);
      else next.add(cardId);
      return next;
    });
  }, []);

  const setScarecrowNotes = useCallback((scarecrowNotes: OcarinaNote[]) => {
    setState((prev) => ({ ...prev, scarecrowNotes: scarecrowNotes.slice(0, 8) }));
  }, []);

  const passcode = useMemo(() => encodeSyncPasscode(state), [state]);

  const importPasscode = useCallback((code: string): boolean => {
    const decoded = decodeSyncPasscode(code);
    if (!decoded) return false;
    setState((prev) => ({
      ...prev,
      ...decoded,
      xboxMap: decoded.xboxMap ?? prev.xboxMap,
    }));
    return true;
  }, []);

  const acceptIncomingSync = useCallback(() => {
    if (!incomingSyncCode) return;
    importPasscode(incomingSyncCode);
    setIncomingSyncCode(null);
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
  }, [incomingSyncCode, importPasscode]);

  const dismissIncomingSync = useCallback(() => {
    setIncomingSyncCode(null);
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
  }, []);

  const resetAllProgress = useCallback(() => {
    setState((prev) => ({
      ...DEFAULT_GUIDE_STATE,
      theme: prev.theme,
      controllerPreset: prev.controllerPreset,
      xboxMap: prev.xboxMap,
    }));
    setRevealedSpoilers(new Set());
  }, []);

  const value: GuideContextValue = {
    checkedSet,
    isChecked,
    toggleCheck,
    completionStats,
    bookmark: state.bookmark,
    setBookmark,
    controllerPreset: state.controllerPreset,
    setControllerPreset,
    xboxMap: state.xboxMap,
    updateXboxButton,
    applyXboxPreset,
    theme: state.theme,
    toggleTheme,
    revealAllSpoilers: state.revealAllSpoilers,
    setRevealAllSpoilers,
    revealedSpoilers,
    toggleSpoilerCard,
    scarecrowNotes: state.scarecrowNotes,
    setScarecrowNotes,
    passcode,
    importPasscode,
    resetAllProgress,
    incomingSyncCode,
    acceptIncomingSync,
    dismissIncomingSync,
  };

  return <GuideContext.Provider value={value}>{children}</GuideContext.Provider>;
};

export function useGuide(): GuideContextValue {
  const ctx = useContext(GuideContext);
  if (!ctx) throw new Error('useGuide must be used inside GuideProvider');
  return ctx;
}
