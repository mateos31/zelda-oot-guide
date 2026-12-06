export type OcarinaNote = 'A' | 'C-Down' | 'C-Right' | 'C-Left' | 'C-Up';

export type N64Button =
  | 'A'
  | 'B'
  | 'C-Up'
  | 'C-Down'
  | 'C-Left'
  | 'C-Right'
  | 'Z'
  | 'R'
  | 'L'
  | 'Start'
  | 'Stick';

export type ControllerPreset = 'xbox' | 'n64';

export type XboxButtonMapping = Record<N64Button, string>;

export interface HeartPiece {
  id: string; // 'hp-01' .. 'hp-36'
  number: number; // 1 .. 36
  title: string;
  region: string;
  era: 'Child' | 'Adult' | 'Both';
  requirements: string[];
  howToGet: string;
  chapterSlug: string;
}

export interface GoldSkulltula {
  id: string; // 'gs-001' .. 'gs-100'
  number: number; // 1 .. 100
  region: string;
  category: 'Overworld' | 'Dungeon';
  locationDetail: string;
  era: 'Child' | 'Adult' | 'Both';
  timeOfDay: 'Day' | 'Night' | 'Any';
  requirements: string[];
  howToGet: string;
  chapterSlug: string;
}

export interface OcarinaSong {
  id: string; // 'song-01' .. 'song-12'
  name: string;
  category: 'Regular' | 'Warp';
  notes: OcarinaNote[];
  learnedAt: string;
  taughtBy: string;
  effect: string;
  chapterSlug: string;
  staffColor: string;
}

export type SidequestGroup =
  | 'bottles'
  | 'biggoron'
  | 'masks'
  | 'upgrades'
  | 'beans'
  | 'extras';

export interface SidequestItem {
  id: string;
  questGroup: SidequestGroup;
  stepNumber?: number;
  title: string;
  era: 'Child' | 'Adult' | 'Both';
  location: string;
  requirements?: string;
  description: string;
  reward?: string;
  chapterSlug?: string;
}

export interface TacticalMapZone {
  label: string;
  x: number; // 0..100
  y: number; // 0..100
  w: number; // 0..100
  h: number; // 0..100
  shape?: 'rect' | 'ellipse' | 'octagon';
}

export interface TacticalMapConnection {
  from: number;
  to: number;
  dashed?: boolean;
}

export interface TacticalMapNode {
  id: number;
  x: number; // 0..100
  y: number; // 0..100
  label: string;
  kind?: 'start' | 'item' | 'key' | 'puzzle' | 'boss' | 'secret';
}

export interface TacticalMapData {
  title: string;
  subtitle: string;
  theme: 'forest' | 'cavern' | 'hyrule' | 'water' | 'shadow' | 'desert' | 'castle';
  zones: TacticalMapZone[];
  connections: TacticalMapConnection[];
  nodes: TacticalMapNode[];
}

export interface ChapterCallout {
  type: 'navi-tip' | 'on-the-way' | 'puzzle-seal' | 'story-spoiler';
  title: string;
  body: string;
  linkedCheckIds?: string[];
}

export interface ChapterBossBox {
  name: string;
  title: string;
  recommendedGear: string[];
  overview: string;
  sealedWeaknessAndTactics: string[];
}

export interface ChapterSection {
  id: string;
  stepNumber?: number;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  callouts?: ChapterCallout[];
}

export type RelicIconType =
  | 'triforce'
  | 'kokiri-emerald'
  | 'goron-ruby'
  | 'zora-sapphire'
  | 'light-medallion'
  | 'forest-medallion'
  | 'fire-medallion'
  | 'water-medallion'
  | 'shadow-medallion'
  | 'spirit-medallion';

export interface Chapter {
  slug: string;
  chapterNumber: number; // 0 = Manual, 1..14 = Jornada
  pageRange: string;
  era: 'Prologue' | 'Child' | 'Adult';
  title: string;
  subtitle: string;
  bannerImage: string;
  relic?: {
    name: string;
    icon: RelicIconType;
  };
  summaryChecklistLabel: string;
  keyItems: string[];
  introDropCap: string;
  tacticalMap: TacticalMapData;
  sections: ChapterSection[];
  boss?: ChapterBossBox;
}
