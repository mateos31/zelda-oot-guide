import fs from 'node:fs';
import path from 'node:path';
import { CHAPTERS_CHILD } from '../src/data/chaptersChild.ts';
import { CHAPTERS_ADULT } from '../src/data/chaptersAdult.ts';
import { HEART_PIECES } from '../src/data/heartPieces.ts';
import { GOLD_SKULLTULAS } from '../src/data/skulltulas.ts';
import { OCARINA_SONGS } from '../src/data/songs.ts';
import { SIDEQUEST_ITEMS } from '../src/data/sidequests.ts';
import {
  ALL_CHECKABLE_IDS,
  DEFAULT_XBOX_MAP,
  decodeSyncPasscode,
  encodeSyncPasscode,
} from '../src/utils/syncState.ts';

const errors: string[] = [];

function assert(cond: boolean, msg: string) {
  if (!cond) errors.push(msg);
}

const allChapters = [...CHAPTERS_CHILD, ...CHAPTERS_ADULT].sort(
  (a, b) => a.chapterNumber - b.chapterNumber
);
const chapterSlugs = new Set(allChapters.map((c) => c.slug));

assert(allChapters.length === 15, `Esperados 15 capítulos (0..14), encontrados ${allChapters.length}`);
allChapters.forEach((ch, idx) => {
  assert(
    ch.chapterNumber === idx,
    `Capítulo fora de sequência: esperado ${idx}, recebido ${ch.chapterNumber} (${ch.slug})`
  );
  const relImg = ch.bannerImage.replace(/^\.\//, '');
  const fullImg = path.resolve('public', relImg);
  assert(fs.existsSync(fullImg), `Imagem de banner ausente no disco: ${fullImg} (${ch.slug})`);

  const nodeIds = new Set(ch.tacticalMap.nodes.map((n) => n.id));
  ch.tacticalMap.connections.forEach((conn) => {
    assert(
      nodeIds.has(conn.from) && nodeIds.has(conn.to),
      `Conexão inválida no mapa tático de ${ch.slug}: ${conn.from} -> ${conn.to}`
    );
  });
});

// Validar 36 Pieces of Heart
assert(
  HEART_PIECES.length === 36,
  `Esperados exatamente 36 Pieces of Heart, encontrados ${HEART_PIECES.length}`
);
HEART_PIECES.forEach((hp, i) => {
  const expectedId = `hp-${String(i + 1).padStart(2, '0')}`;
  assert(hp.id === expectedId, `HeartPiece ID incorreto na pos ${i}: ${hp.id} !== ${expectedId}`);
  assert(hp.number === i + 1, `HeartPiece number incorreto: ${hp.number} !== ${i + 1}`);
  assert(
    chapterSlugs.has(hp.chapterSlug),
    `HeartPiece ${hp.id} aponta para chapterSlug inexistente: ${hp.chapterSlug}`
  );
});

// Validar 100 Gold Skulltulas
assert(
  GOLD_SKULLTULAS.length === 100,
  `Esperadas exatamente 100 Gold Skulltulas, encontradas ${GOLD_SKULLTULAS.length}`
);
GOLD_SKULLTULAS.forEach((gs, i) => {
  const expectedId = `gs-${String(i + 1).padStart(3, '0')}`;
  assert(gs.id === expectedId, `Skulltula ID incorreto na pos ${i}: ${gs.id} !== ${expectedId}`);
  assert(gs.number === i + 1, `Skulltula number incorreto: ${gs.number} !== ${i + 1}`);
  assert(
    chapterSlugs.has(gs.chapterSlug),
    `Skulltula ${gs.id} aponta para chapterSlug inexistente: ${gs.chapterSlug}`
  );
});

// Validar 12 Canções
assert(OCARINA_SONGS.length === 12, `Esperadas 12 canções, encontradas ${OCARINA_SONGS.length}`);

// Validar IDs cruzados nos callouts dos capítulos
const validCheckIds = new Set([
  ...HEART_PIECES.map((h) => h.id),
  ...GOLD_SKULLTULAS.map((g) => g.id),
  ...OCARINA_SONGS.map((s) => s.id),
  ...SIDEQUEST_ITEMS.map((sq) => sq.id),
]);

let linkedRefsCount = 0;
allChapters.forEach((ch) => {
  ch.sections.forEach((sec) => {
    sec.callouts?.forEach((c) => {
      c.linkedCheckIds?.forEach((cid) => {
        linkedRefsCount++;
        assert(
          validCheckIds.has(cid),
          `Callout em ${ch.slug}/${sec.id} referencia ID inexistente: "${cid}"`
        );
      });
    });
  });
});

// Testar codificação/decodificação lossless do Passcode QR
const sampleChecked = ['ch-done-0', 'ch-done-2', 'hp-01', 'hp-36', 'gs-001', 'gs-050', 'gs-100', 'song-01', 'bs-11'];
const encoded = encodeSyncPasscode({
  checkedIds: sampleChecked,
  bookmark: { view: 'chapter', chapterSlug: 'ch-11-water-temple', label: 'Cap. 11' },
  controllerPreset: 'xbox',
  xboxMap: DEFAULT_XBOX_MAP,
  theme: 'night',
  revealAllSpoilers: true,
  scarecrowNotes: ['C-Up', 'C-Left', 'C-Right', 'A', 'C-Down', 'C-Right', 'C-Left', 'C-Up'],
});
const decoded = decodeSyncPasscode(encoded);
assert(Boolean(decoded), 'Falha ao decodificar Passcode de teste');
assert(
  JSON.stringify(decoded?.checkedIds?.sort()) === JSON.stringify([...sampleChecked].sort()),
  'Divergência nos itens marcados após round-trip do Passcode'
);
assert(
  decoded?.bookmark?.chapterSlug === 'ch-11-water-temple',
  'Divergência no bookmark após round-trip do Passcode'
);

if (errors.length > 0) {
  console.error('❌ Falhas de validação encontradas:');
  errors.forEach((e) => console.error('  -', e));
  process.exit(1);
} else {
  console.log('✅ Integridade 100% verificada com sucesso!');
  console.log(`   • ${allChapters.length} Capítulos ilustrados`);
  console.log(`   • ${HEART_PIECES.length} Pieces of Heart`);
  console.log(`   • ${GOLD_SKULLTULAS.length} Gold Skulltulas`);
  console.log(`   • ${OCARINA_SONGS.length} Canções da Ocarina`);
  console.log(`   • ${SIDEQUEST_ITEMS.length} Etapas de Sidequests & Upgrades`);
  console.log(`   • ${linkedRefsCount} Referências cruzadas "No Caminho (100%)" validadas`);
  console.log(`   • ${ALL_CHECKABLE_IDS.length} Bits mapeados no Passcode (${encoded.length} chars: ${encoded})`);
}
