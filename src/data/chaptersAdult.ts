import type { Chapter } from '../types/guide';

export const CHAPTERS_ADULT: Chapter[] = [
  // =========================================================================
  // CAPÍTULO 8 — O DESPERTAR DO HERÓI: HOOKSHOT, EPONA & RUMO À FLORESTA
  // =========================================================================
  {
    slug: 'ch-08-hero-awakening',
    chapterNumber: 8,
    pageRange: 'Págs. 68–75',
    era: 'Adult',
    title: 'O Despertar do Herói',
    subtitle: 'Hookshot, Epona & Rumo à Floresta',
    bannerImage: './images/banner-hyrule-field.jpg',
    relic: {
      name: 'Light Medallion',
      icon: 'light-medallion',
    },
    summaryChecklistLabel:
      'Preparação do Herói do Tempo: Light Medallion, Hookshot, Song of Storms, Epona & Minuet of Forest',
    keyItems: [
      'Master Sword',
      'Light Medallion',
      'Hookshot',
      'Song of Storms',
      'Epona',
      'Minuet of Forest',
    ],
    introDropCap:
      'Sete longos anos passaram-se em um piscar de olhos. Quando a poeira luminosa do *Sacred Realm* se dissipa, o garoto de *Kokiri Forest* já não existe mais: diante do ancião *Rauru* ergue-se o verdadeiro *Hero of Time*, armado com a sagrada *Master Sword* e pronto para reclamar um reino mergulhado em sombras por *Ganondorf*. Antes de mergulhar no primeiro grande templo da fase adulta, porém, todo aventureiro veterano sabe que a preparação faz a lenda. Nas próximas páginas, vamos equipar você com o indispensável *Hookshot*, desvendar o paradoxo temporal da *Song of Storms*, saltar os muros de *Lon Lon Ranch* no lombo da fiel *Epona* e abrir caminho até os portões assombrados do *Forest Temple*!',
    tacticalMap: {
      title: 'Rota do Despertar em Hyrule (Era Adulta)',
      subtitle: 'Do Temple of Time aos portões sagrados de Sacred Forest Meadow',
      theme: 'hyrule',
      zones: [
        { label: 'Temple of Time & Market', x: 36, y: 11, w: 30, h: 14, shape: 'octagon' },
        { label: 'Hyrule Field', x: 30, y: 34, w: 36, h: 24, shape: 'ellipse' },
        { label: 'Lon Lon Ranch', x: 10, y: 38, w: 18, h: 20, shape: 'ellipse' },
        { label: 'Kakariko & Windmill', x: 68, y: 16, w: 22, h: 18, shape: 'rect' },
        { label: 'Graveyard (Dampé)', x: 70, y: 40, w: 20, h: 18, shape: 'rect' },
        { label: 'Lost Woods & Meadow', x: 54, y: 66, w: 34, h: 20, shape: 'rect' },
      ],
      connections: [
        { from: 1, to: 2 },
        { from: 2, to: 3 },
        { from: 3, to: 4 },
        { from: 4, to: 5, dashed: true },
        { from: 5, to: 6 },
        { from: 6, to: 7 },
      ],
      nodes: [
        { id: 1, x: 51, y: 18, label: '1. Temple of Time (Sheik)', kind: 'start' },
        { id: 2, x: 76, y: 24, label: '2. Kakariko Village', kind: 'item' },
        { id: 3, x: 80, y: 49, label: '3. Túmulo de Dampé (Hookshot)', kind: 'item' },
        { id: 4, x: 82, y: 28, label: '4. Windmill (Song of Storms)', kind: 'puzzle' },
        { id: 5, x: 19, y: 48, label: '5. Lon Lon Ranch (Epona)', kind: 'item' },
        { id: 6, x: 48, y: 46, label: '6. Planície & Big Poes', kind: 'secret' },
        { id: 7, x: 71, y: 76, label: '7. Sacred Forest Meadow', kind: 'key' },
      ],
    },
    sections: [
      {
        id: 'ch08-sec-01',
        stepNumber: 1,
        heading: 'Sete Anos Depois — Chamber of Sages & O Encontro com Sheik',
        paragraphs: [
          'Você desperta no coração etéreo da *Chamber of Sages*, último bastião intocado do *Sacred Realm*. *Rauru*, o ancestral Sábio da Luz, explica que apenas um guerreiro em idade adulta poderia empunhar a *Master Sword*; por isso seu espírito permaneceu selado durante sete anos enquanto *Ganondorf* usurpava o trono de Hyrule. Você recebe o **Light Medallion**, primeiro selo da aliança dos Sábios.',
          'De volta ao *Temple of Time*, uma figura misteriosa envolta em bandagens dos *Sheikah* aguarda junto ao pedestal. Apresentando-se como **Sheik**, o sobrevivente revela que você precisa despertar mais cinco Sábios nos templos espalhados por Hyrule — começando por uma garota que você conhece muito bem nas profundezas de *Kokiri Forest*. Antes de ir à floresta, saia pela praça arruinada do *Market*, agora infestada por **ReDeads** famintos sob o céu tempestuoso do *Ganon’s Castle*.',
        ],
        bullets: [
          'Congelando os *ReDeads*: Se o olhar paralisante de um *ReDead* travar Link no meio da praça, mexa rapidamente `[BTN:Stick]` e toque `[BTN:A]` ou `[BTN:B]` para se soltar — ou saque a *Ocarina of Time* preventivamente e toque a *Sun’s Song* (`[BTN:C-Right] [BTN:C-Down] [BTN:C-Up]`) para paralisar todos os mortos-vivos da tela!',
          'Novo alcance e postura: Pressione `[BTN:Start]` para admirar seu novo inventário! Como *Adult Link*, seus itens de infância (*Boomerang*, *Fairy Slingshot* e *Deku Sticks*) ficam guardados, mas a *Master Sword* dobra seu poder de corte e o *Hylian Shield* agora protege de pé com `[BTN:R]`, permitindo refletir projéteis na altura do peito.',
        ],
        callouts: [
          {
            type: 'story-spoiler',
            title: 'O Preço de Abrir a Door of Time',
            body: 'Ao erguer a *Master Sword* no Capítulo 7, Link abriu involuntariamente a passagem para o *Sacred Realm*. Como o coração de *Ganondorf* era desequilibrado pela ambição, a *Triforce* fragmentou-se ao toque do vilão: ele ficou apenas com a *Triforce of Power*, enquanto a *Sabedoria* e a *Coragem* buscaram dois escolhidos pelo destino.',
          },
        ],
      },
      {
        id: 'ch08-sec-02',
        stepNumber: 2,
        heading: 'Kakariko Village — Refúgio dos Sobreviventes & Início das Trocas',
        paragraphs: [
          'Cruze a ponte levadiça até *Hyrule Field* e siga diretamente a nordeste rumo às escadarias de **Kakariko Village**. Ao contrário da capital devastada, a vila ao pé da *Death Mountain* prosperou e acolheu os comerciantes refugiados do *Market*, incluindo o *Bazaar*, a *Potion Shop* e uma nova *Shooting Gallery* em fase final de construção.',
          'Antes de subir para o cemitério, aproveite dois minutos em *Kakariko* para dar a largada na lendária corrente de trocas da **Biggoron’s Sword**: converse com a *Cucco Lady* (*Anju*), de pé ao lado do cercado perto da rampa do *Graveyard*, para receber o **Pocket Egg**.',
        ],
        bullets: [
          'Chocando o ovo na hora: Equipe o *Pocket Egg* em um botão C e toque a *Sun’s Song* (`[BTN:C-Right] [BTN:C-Down] [BTN:C-Up]`) duas vezes para avançar até a manhã seguinte — o ovo chocará no **Pocket Cucco**!',
          'Acordando o dorminhoco: Desça até a casa no canto inferior direito da vila, use o *Pocket Cucco* ao lado da cama para despertar **Talon** no susto e devolva a ave à *Cucco Lady* para receber **Cojiro**, o raro galo azul que usaremos mais adiante.',
        ],
        callouts: [
          {
            type: 'on-the-way',
            title: 'No Caminho (100%) — Trocas de Kakariko & Telhados com Hookshot',
            body: 'Garanta já o *Pocket Egg* e o galo *Cojiro*! Assim que pegarmos o *Hookshot* daqui a cinco minutos no *Graveyard*, lembre-se de passar pelos telhados de *Kakariko*: puxe-se de telhado em telhado até o homem sentado sobre a *Potion Shop* para ganhar um **Piece of Heart** e, à noite, dispare o *Hookshot* na *Gold Skulltula* no alto da casa de *Impa*!',
            linkedCheckIds: ['bs-01', 'bs-02', 'hp-10', 'gs-027'],
          },
        ],
      },
      {
        id: 'ch08-sec-03',
        stepNumber: 3,
        heading: 'A Corrida Fantasma de Dampé — Conquistando o Hookshot!',
        paragraphs: [
          'Suba a ladeira leste para entrar no **Graveyard** (se estiver de dia, toque a *Sun’s Song* para cair a noite, ou mesmo de dia caminhe até a fileira esquerda de lápides). Procure o túmulo cercado por **pequenas flores roxas** no lado oeste — o antigo túmulo do coveiro *Dampé*! Agarre a lápide segurando `[BTN:A]` e puxe `[BTN:Stick]` para trás para revelar uma escadaria subterrânea.',
          'Lá embaixo, o espírito bem-humorado de **Dampé** desafia você a acompanhá-lo pelos corredores escuros! Não tente lutar contra os *Keese* pelo caminho: mantenha os olhos cravados na lanterna do fantasma, role continuamente com `[BTN:A]` nas retas e desvie das chamas azuis que ele solta para trás. Alcance *Dampé* antes que a grade de ferro se feche no salão final para receber seu "tesouro de lembrança": o espetacular **Hookshot**!',
        ],
        bullets: [
          'Saída pelo Bloco Azul: Atrás do baú do *Hookshot*, suba diante do grande bloco azul gravado com o emblema da *Door of Time* e toque a **Song of Time** (`[BTN:C-Right] [BTN:A] [BTN:C-Down]`). O bloco desaparecerá, revelando uma escadaria que desemboca direto no alto do **Kakariko Windmill**!',
          'Colheita imediata no moinho: Antes de pular lá para baixo, salte pelos blocos giratórios da engrenagem central do moinho até a plataforma lateral para coletar um **Piece of Heart** dando sopa!',
        ],
        callouts: [
          {
            type: 'puzzle-seal',
            title: 'Segredo da Segunda Corrida em ≤ 1:00!',
            body: 'Quer faturar outro *Piece of Heart* agora mesmo? Volte ao túmulo de *Dampé* e desafie o fantasma uma **segunda vez**, agora valendo contra o relógio de **01:00**! O truque profissional de 1998: equipe a *Master Sword* na mão apenas por segurança, use rolamentos seguidos (`[BTN:A]`) colado à parede interna de cada curva, salte em diagonal sobre as raízes da descida final (sem pisar nos calombos que atrasam Link!) e mantenha distância de um passo das chamas dele para cruzar a porta em cerca de `00:54`!',
          },
          {
            type: 'on-the-way',
            title: 'No Caminho (100%) — Os 4 Tesouros do Graveyard & Windmill',
            body: 'Com o *Hookshot* equipado, faça a limpa completa: (1) pegue o *Piece of Heart* na plataforma alta interna do *Windmill*; (2) suba na folha voadora do *Magic Bean* plantado na infância no canto esquerdo do *Graveyard* e quebre o caixote no paredão alto rolando com `[BTN:A]` para outro *Piece of Heart*; (3) vença a segunda corrida de *Dampé* em até 1 minuto; e (4) à noite, use o *Hookshot* para puxar o símbolo da *Gold Skulltula* no muro leste do cemitério!',
            linkedCheckIds: ['hp-11', 'hp-15', 'hp-16', 'gs-029'],
          },
        ],
      },
      {
        id: 'ch08-sec-04',
        stepNumber: 4,
        heading: 'O Paradoxo do Moinho — Aprendendo a Song of Storms',
        paragraphs: [
          'Desça ao térreo do **Kakariko Windmill**, onde o músico **Guru-Guru** gira furiosamente sua caixa de música a manivela. Puxe sua *Ocarina of Time* bem na frente dele! Furioso ao lembrar de um "garotinho de verde que bagunçou o moinho sete anos atrás com uma melodia maldita", ele ensina exatamente essa canção a você: a poderosa **Song of Storms** (`[BTN:A] [BTN:C-Down] [BTN:C-Up] [BTN:A] [BTN:C-Down] [BTN:C-Up]`).',
          'Sim, você acabou de presenciar um dos paradoxos temporais mais geniais da história dos videogames! Essa tempestade em forma de música drena o poço de *Kakariko* quando tocada no passado — feito que guardaremos estrategicamente para o **Capítulo 12** (*Bottom of the Well & Shadow Temple*), mas que já abre segredos opcionais valiosos caso você queira dar um pulinho na infância mais tarde.',
        ],
        callouts: [
          {
            type: 'on-the-way',
            title: 'No Caminho (100%) — Song of Storms & Os Sapos de Zora’s River',
            body: 'Aprender a *Song of Storms* no moinho completa sua sexta melodia regular! Dica para quando você voltar a ser *Child Link* no futuro: dê um pulo no tronco submerso de *Zora’s River* e toque a *Song of Storms* para os cinco sapos cantores ganharem um **Piece of Heart** imediato; em seguida, toque as outras 5 canções regulares (*Zelda’s Lullaby*, *Epona’s Song*, *Saria’s Song*, *Sun’s Song* e *Song of Time*) para engordar todos os cinco sapos e vença o minigame da mosca para faturar um segundo **Piece of Heart**!',
            linkedCheckIds: ['song-06', 'hp-23', 'hp-24'],
          },
        ],
      },
      {
        id: 'ch08-sec-05',
        stepNumber: 5,
        heading: 'Libertando Epona das Mãos de Ingo em Lon Lon Ranch!',
        paragraphs: [
          'Com pelo menos **70 Rupees** na carteira, atravesse *Hyrule Field* até **Lon Lon Ranch**, no coração do mapa. Os tempos mudaram: *Ganondorf* entregou o rancho ao ganancioso **Ingo**, que expulsou *Talon* e pretende dar a melhor égua do curral como presente ao Rei do Mal! Fale com *Ingo* no portão do cercado, pague **10 Rupees** para cavalgar e, assim que entrar no pasto, saque a *Ocarina* e toque a **Epona’s Song** (`[BTN:C-Up] [BTN:C-Left] [BTN:C-Right]`).',
          'Reconhecendo a melodia de *Malon*, a formosa **Epona** trota direto até você! Suba na sela com `[BTN:A]`. Na primeira sessão de treino, apenas acostume-se com o galope até o relógio acabar; em seguida, pague mais **10 Rupees**, chame *Epona* novamente com a *Ocarina*, monte nela e **converse com Ingo de cima da sela** (`[BTN:Z] + [BTN:A]`) para aceitar a aposta de **50 Rupees** em uma corrida de uma volta!',
        ],
        bullets: [
          'Regra de Ouro das Cenouras: Observe as **6 cenouras** no topo da tela. Pressionar `[BTN:A]` consome uma cenoura para dar arrancada — **JAMAIS gaste a sexta e última cenoura!** Se zerar o marcador, *Epona* refuga e perde toda a embalo. Mantenha sempre 1 ou 2 cenouras na reserva e pressione `[BTN:A]` no exato instante em que uma cenoura recarregar!',
          'Tomando a cerca interna nas curvas: Na largada, use 3 cenouras rápidas para emparelhar com *Ingo* e **feche a porta colando na cerca de madeira interna** na primeira curva! Se *Ingo* tentar ultrapassar por fora, mantenha a linha interna com calma sem esbarrar na cerca — nas retas finais, queime as cenouras restantes para cruzar a faixa!',
          'A Segunda Corrida & O Grande Salto: Inconformado com a derrota, *Ingo* dobra a aposta oferecendo a própria *Epona*! Repita a tática de guardar a última cenoura e cortar rente à cerca interna. Quando você vencer pela segunda vez, *Ingo* trancará os portões do rancho num ataque de fúria: recue para ganhar espaço, alinhe *Epona* em linha reta contra o portão principal (ou contra os muros baixos laterais leste/oeste do rancho!), acelere com `[BTN:A]` até o galope máximo e salte rumo à liberdade!',
        ],
        callouts: [
          {
            type: 'navi-tip',
            title: 'Sua Companheira por Toda Hyrule Field',
            body: 'Agora basta tocar a *Epona’s Song* em qualquer área aberta (*Hyrule Field*, *Lake Hylia* ou *Gerudo Valley*) para sua égua surgir a galope! Além de atropelar *Poes* e *Stalchildren* sem sofrer dano, ela salta cercas altas e será indispensável para cruzar a ponte quebrada de *Gerudo Valley* e entregar itens cronometrados.',
          },
        ],
      },
      {
        id: 'ch08-sec-06',
        stepNumber: 6,
        heading: 'Galopando por Hyrule Field & A Caçada aos 10 Big Poes',
        paragraphs: [
          'Experimente o poder de cruzar *Hyrule Field* de ponta a ponta em segundos! Ao passar pela antiga guarita da entrada do *Market* (logo após a ponte levadiça), dê uma espiada lá dentro: um colecionador sinistro abriu a **Ghost Shop**, pagando Rupees por espíritos comuns e registrando pontos especiais em um cartão de fidelidade para quem trouxer os raros **Big Poes**.',
          'Ainda não podemos abatê-los neste exato minuto porque precisamos do *Fairy Bow* — que conquistaremos já no próximo capítulo dentro do *Forest Temple*! Mas marque bem na memória onde os fantasmas gigantes costumam assombrar a planície.',
        ],
        callouts: [
          {
            type: 'on-the-way',
            title: 'No Caminho (100%) — A Quarta Empty Bottle (10 Big Poes)',
            body: 'Assim que sair vitorioso do *Forest Temple* com o *Fairy Bow* no Capítulo 9, monte em *Epona* com pelo menos uma garrafa vazia e cace os **10 Big Poes** pelos pontos clássicos de *Hyrule Field* (placa de *Kakariko*, árvore solitária perto de *Lon Lon Ranch*, pedregulho cinza perto da ponte leste, arbustos ao sul, mureta em V e bifurcação de *Gerudo Valley*). Dois tiros de flecha de cima da sela derrubam cada *Big Poe*; vender todos os 10 rende **1.000 pontos** e a cobiçada **Empty Bottle #4**!',
            linkedCheckIds: ['bt-04'],
          },
        ],
      },
      {
        id: 'ch08-sec-07',
        stepNumber: 7,
        heading: 'Kokiri Forest Sitiada, Labirinto dos Moblins & Minuet of Forest',
        paragraphs: [
          'Siga para o extremo leste de *Hyrule Field* e entre em **Kokiri Forest**, hoje irreconhecível sob raízes gigantescas, *Octoroks* e ferozes *Deku Babas*. Escale os cipós à esquerda até a entrada de **Lost Woods** e avance pela velha sequência da floresta: **Direita → Esquerda → Direita → Esquerda → Frente → Esquerda → Direita**. No meio do caminho, **Mido** barrara sua passagem; puxe a *Ocarina* e toque a **Saria’s Song** (`[BTN:C-Down] [BTN:C-Right] [BTN:C-Left]`) para provar sua amizade com *Saria* e ganhar passagem livre.',
          'Em **Sacred Forest Meadow**, o antigo labirinto de pedras dos *Mad Scrubs* agora é patrulhado por brutais **Moblins** armados de lança! Assim que um *Moblin* avistar Link em linha reta, ele abaixa a cabeça e dispara em investida furiosa: não tente defender a lança — espere ele virar de costas para avançar ou trave a mira com `[BTN:Z]` e acerte **dois disparos rápidos de Hookshot** para eliminá-lo sem arranhões! No corredor final diante da escadaria, um gigantesco **Club Moblin** bate a clava no chão criando ondas de choque de pedra: corra em ziguezague colado às paredes esquerda e direita para desviar das ondas, role para trás das costas dele e desfira cortes com a *Master Sword*!',
          'No topo da clareira silenciosa, onde *Saria* costumava tocar no tronco cortado, **Sheik** surge entre as folhas e ensina sua primeira canção de teleporte sagrado: o **Minuet of Forest** (`[BTN:A] [BTN:C-Up] [BTN:C-Left] [BTN:C-Right] [BTN:C-Left] [BTN:C-Right]`). Para alcançar o portal elevado do templo, mire o **Hookshot** no galho seco da árvore bem acima do muro quebrado e puxe-se para o início de sua primeira grande provação adulta!',
        ],
        callouts: [
          {
            type: 'on-the-way',
            title: 'No Caminho (100%) — Minuet of Forest & As 3 Skulltulas da Floresta',
            body: 'Além de registrar o *Minuet of Forest*, visite a floresta durante a **noite** com seu novo *Hookshot* para embolsar três *Gold Skulltulas* fáceis: (1) atrás do telhado da *House of Twins* em *Kokiri Forest*; (2) subindo na folha voadora do *Magic Bean* perto da ponte de *Lost Woods* (Esquerda → Esquerda da entrada); e (3) no alto do muro lateral leste de *Sacred Forest Meadow* visto de cima das paredes do labirinto dos *Moblins*!',
            linkedCheckIds: ['song-07', 'gs-003', 'gs-010', 'gs-011'],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CAPÍTULO 9 — FOREST TEMPLE: A MANSÃO ASSOMBRADA NA MATA
  // =========================================================================
  {
    slug: 'ch-09-forest-temple',
    chapterNumber: 9,
    pageRange: 'Págs. 76–85',
    era: 'Adult',
    title: 'Forest Temple',
    subtitle: 'A Mansão Assombrada na Mata',
    bannerImage: './images/banner-forest.jpg',
    relic: {
      name: 'Forest Medallion',
      icon: 'forest-medallion',
    },
    summaryChecklistLabel:
      'Detonado Completo: Chave da Entrada, 5 Small Keys, Fairy Bow, As 4 Irmãs Poe & Phantom Ganon',
    keyItems: [
      'Small Keys (x5)',
      'Dungeon Map',
      'Compass',
      'Fairy Bow',
      'Boss Key',
      'Forest Medallion',
    ],
    introDropCap:
      'Basta ouvir os primeiros acordes hipnóticos que ecoam pelas pedras cobertas de musgo para perceber que o *Forest Temple* não se parece com nada que você enfrentou na infância. Metade fortaleza medieval engolida pela selva, metade mansão mal-assombrada onde corredores inteiros entortam em noventa graus, este santuário exige olhos atentos do teto ao chão. Quatro travessas irmãs fantasmas — *Joelle*, *Beth*, *Amy* e *Meg* — roubaram as chamas coloridas do elevador central, trancando o caminho até o espírito maligno nas raízes do templo. Prepare o escudo, confira as flechas e não dê um passo sequer sem pegar a primeira chave escondida logo na entrada!',
    tacticalMap: {
      title: 'Planta Tática — Forest Temple (1F–2F & B1–B2)',
      subtitle: 'As 4 chamas das Irmãs Poe, corredores torcidos e o porão giratório',
      theme: 'forest',
      zones: [
        { label: 'Átrio das Árvores (1F)', x: 36, y: 74, w: 28, h: 14, shape: 'rect' },
        { label: 'Salão Central (4 Tochas)', x: 34, y: 44, w: 32, h: 22, shape: 'octagon' },
        { label: 'Pátio Nordeste & Poço', x: 68, y: 28, w: 22, h: 30, shape: 'rect' },
        { label: 'Pátio Noroeste & Blocos', x: 10, y: 28, w: 22, h: 30, shape: 'rect' },
        { label: 'Galerias & Corredores Torcidos (2F)', x: 12, y: 10, w: 76, h: 14, shape: 'rect' },
        { label: 'Porão Giratório & Boss (B2)', x: 36, y: 28, w: 28, h: 12, shape: 'ellipse' },
      ],
      connections: [
        { from: 1, to: 2 },
        { from: 2, to: 3 },
        { from: 3, to: 4 },
        { from: 4, to: 5 },
        { from: 5, to: 6 },
        { from: 6, to: 7 },
        { from: 7, to: 8 },
      ],
      nodes: [
        { id: 1, x: 50, y: 81, label: '1. Átrio (Small Key #1!)', kind: 'key' },
        { id: 2, x: 50, y: 55, label: '2. Salão Central & Stalfos', kind: 'start' },
        { id: 3, x: 79, y: 43, label: '3. Pátio NE & Dreno do Poço', kind: 'puzzle' },
        { id: 4, x: 21, y: 43, label: '4. Blocos Oeste & Fairy Bow', kind: 'item' },
        { id: 5, x: 70, y: 17, label: '5. Joelle & Beth (2 Chamas)', kind: 'key' },
        { id: 6, x: 30, y: 17, label: '6. Boss Key & Enigma de Amy', kind: 'puzzle' },
        { id: 7, x: 50, y: 48, label: '7. Meg (4ª Chama) & Elevador', kind: 'puzzle' },
        { id: 8, x: 50, y: 34, label: '8. Porão B2 & Phantom Ganon', kind: 'boss' },
      ],
    },
    sections: [
      {
        id: 'ch09-sec-01',
        stepNumber: 1,
        heading: 'PARE! A Primeira Chave Escondida nos Cipós da Entrada!',
        paragraphs: [
          'Logo na **primeira sala aberta** do *Forest Temple*, dois ferozes **Wolfos** saltam das sombras para emboscá-lo. Segure `[BTN:Z]`, levante o escudo com `[BTN:R]` até o lobo errar a patada dupla e contra-ataque imediatamente nas costas dele com um *Jump Attack* (`[BTN:Z] + [BTN:A]`) para abatê-lo de um golpe só!',
          '**ATENÇÃO REDOBRADA ANTES DE AVANÇAR**: não atravesse a porta norte ainda! Em 1998, milhares de jogadores travaram na metade do *Forest Temple* porque passaram direto pela **Small Key #1**, escondida bem acima da sua cabeça nesta exata sala! Olhe para a parede direita coberta de cipós, elimine a aranha com o *Hookshot* e escale até o galho alto da árvore direita; caminhe pela ramagem e salte para o topo da árvore vizinha onde repousa o pequeno baú com a **Small Key #1**!',
        ],
        callouts: [
          {
            type: 'navi-tip',
            title: 'A Chave Mais Esquecida da Floresta!',
            body: 'Pegar a **Small Key #1** no topo da árvore da sala inicial garante que você nunca precise voltar toda a masmorra a pé quando chegar aos corredores trancados do segundo andar!',
          },
          {
            type: 'on-the-way',
            title: 'No Caminho (100%) — As 2 Primeiras Skulltulas do Templo',
            body: 'Enquanto escala os cipós direitos do átrio rumo à primeira chave, derrube a **Gold Skulltula #63** logo no alto da folhagem! Em seguida, ao entrar no *Salão Central*, olhe para a parede norte à direita da escadaria norte e puxe o token da **Gold Skulltula #64** com o *Hookshot*!',
            linkedCheckIds: ['gs-063', 'gs-064'],
          },
        ],
      },
      {
        id: 'ch09-sec-02',
        stepNumber: 2,
        heading: 'O Salão das Quatro Tochas, Stalfos & O Bloco do Tempo',
        paragraphs: [
          'Atravesse o corredor — derrubando a *Big Skulltula* do teto com o *Hookshot* — para chegar ao imponente **Salão Central**. Em uma cena sinistra, as quatro **Poe Sisters** roubam o fogo das tochas centrais e fogem pelos corredores, desativando o elevador que leva ao porão do chefe.',
          'Antes de explorar os pátios laterais, suba a escadaria **norte** bem à sua frente até uma arena circular onde dois cavaleiros esqueletos **Stalfos** erguem suas espadas e escudos! Os *Stalfos* são esgrimistas perigosos: mantenha `[BTN:Z]` pressionado, espere o esqueleto baixar a guarda para golpear (ou dê um salto lateral quando ele pular!) e acerte um *Jump Attack* (`[BTN:Z] + [BTN:A]`). Derrote ambos para fazer surgir o baú com a **Small Key #2**.',
          'Volte ao *Salão Central* e entre no corredor **leste** bloqueado por um enorme bloco azul: suba na pequena borda, saque a *Ocarina* e toque a **Song of Time** (`[BTN:C-Right] [BTN:A] [BTN:C-Down]`) para dissolver o obstáculo e sair ao ar livre no **Pátio Nordeste**.',
        ],
      },
      {
        id: 'ch09-sec-03',
        stepNumber: 3,
        heading: 'Drenando o Poço no Pátio Nordeste & Escalada dos Blocos Oeste',
        paragraphs: [
          'No **Pátio Nordeste**, elimine o *Octorok* no riacho e escale os cipós da parede à direita (após abater a aranha gigante) até uma porta no segundo andar. Lá dentro flutua uma **Blue Bubble** — caveira envolta em chamas azuis que amaldiçoam Link (impedindo de sacar a espada por alguns segundos se encostar!). O segredo: proteja-se com o **Hylian Shield** (`[BTN:R]`) ou acerte o **Hookshot** nela para apagar o fogo azul instantaneamente, finalizando com dois golpes de espada para conquistar o **Dungeon Map**!',
          'Saia pela porta seguinte para uma varanda externa acima do **Pátio Noroeste**. Use o *Hookshot* no alvo da sacada vizinha e pise no **interruptor enferrujado** na beirada: toda a água do poço lá embaixo é drenada! Desça direto pelo fundo seco do poço, siga o túnel subterrâneo e abra o baú contendo a **Small Key #3**!',
          'Retorne ao *Salão Central* (usando os cipós ou subindo de volta) e destranque a **porta oeste** (`Small Key #1`). Atravesse a sala das aranhas gigantes até o amplo **Salão dos Blocos Empurráveis**: siga as setas pintadas no chão! Empurre primeiro o bloco azul no térreo até o fim, escale pela alcova direita, puxe/empurre o bloco vermelho e, no patamar superior, empurre o segundo bloco azul até encaixá-lo no buraco, criando um degrau perfeito até a escada do `2F`!',
        ],
        callouts: [
          {
            type: 'on-the-way',
            title: 'No Caminho (100%) — Skulltulas dos Pátios Nordeste & Noroeste',
            body: 'Nos jardins internos você garante mais duas *Gold Skulltulas*: da varanda onde fica o interruptor que drena o poço, vire-se ou volte à sacada alta do *Pátio Nordeste* e dispare o *Hookshot* no arco de pedra isolado na água (`gs-065`); já a `gs-066` aguarda no alto de um pilar de pedra no *Pátio Noroeste*, facilmente alcançada com o *Hookshot* quando você cruzar a passarela superior da masmorra!',
            linkedCheckIds: ['gs-065', 'gs-066'],
          },
        ],
      },
      {
        id: 'ch09-sec-04',
        stepNumber: 4,
        heading: 'O Corredor Torcido & A Conquista do Fairy Bow!',
        paragraphs: [
          'No topo da sala dos blocos, destranque a porta (`Small Key #2`) para encarar um espetáculo arquitetônico de tirar o fôlego: o **Corredor Torcido Oeste**, cujas paredes estão giradas em 90 graus! Salte pelas plataformas laterais sobre o abismo, destranque a porta no fundo (`Small Key #3`) e fique de ouvidos bem abertos na sala seguinte: um assobio agudo vindo do teto anuncia o ataque de um **Wallmaster**! Mantenha Link correndo em círculos enquanto a sombra crescer aos seus pés e, assim que a mãozona pousar no tapete, fatie-a com a *Master Sword* antes que ela arraste você de volta à entrada do templo!',
          'Desça a escadaria curva da galeria superior até um salão nobre onde **três Stalfos** guardam o tesouro principal da masmorra! O primeiro luta sozinho; ao cair, **dois Stalfos surgem juntos** com uma regra implacável: se você derrotar um e demorar mais de 10 segundos para derrubar o segundo, os ossos do primeiro se remontam! Enfraqueça os dois esqueletos deixando ambos por um fio antes de aplicar o golpe fatal nos dois em sequência. O grande baú revela o lendário **Fairy Bow**!',
        ],
        callouts: [
          {
            type: 'navi-tip',
            title: 'Atalho Rápido de Mira com o Arco',
            body: 'Com `[BTN:Z]` travado em um inimigo, um toque rápido no botão C onde está o *Fairy Bow* dispara uma flecha teleguiada instantânea! Sem `[BTN:Z]`, o jogo entra em visão em primeira pessoa para tiros cirúrgicos com `[BTN:Stick]`.',
          },
          {
            type: 'on-the-way',
            title: 'No Caminho (100%) — Big Quiver (40 Flechas) em Kakariko!',
            body: 'Assim que sair do *Forest Temple* com o *Fairy Bow*, passe na recém-inaugurada **Shooting Gallery** de *Kakariko Village* durante o dia: acertar todos os 10 Rubis nas prateleiras rende a **Big Quiver**, ampliando sua aljava para 40 flechas (e você também já pode caçar os 10 *Big Poes* com *Epona*!).',
            linkedCheckIds: ['up-11'],
          },
        ],
      },
      {
        id: 'ch09-sec-05',
        stepNumber: 5,
        heading: 'Caçada nos Quadros: Joelle (Vermelha), Beth (Azul) & A Boss Key!',
        paragraphs: [
          'As duas galerias com escadarias imediatamente antes e depois da sala do *Fairy Bow* escondem as duas primeiras irmãs fantasmas dentro das pinturas na parede! Comece voltando uma porta para a **Galeria Leste (Joelle, Chama Vermelha)**: pare no pé da escada — **sem chegar perto demais dos quadros**, ou o fantasma foge para outra moldura! — e dispare uma flecha certeira na pintura onde a *Poe* brilha. Repita nos outros dois quadros e **Joelle** descerá com sua lanterna para o duelo! Trave `[BTN:Z]` quando ela estiver visível (se ela ficar invisível ao mirar, solte `[BTN:Z]` por um segundo!) e crive-a com 5 flechas ou cortes de espada para reacender a **Tocha Vermelha** e ganhar a **Small Key #4**!',
          'Agora atravesse a sala do *Fairy Bow* para a **Galeria Oeste (Beth, Chama Azul)** e acerte novamente os três quadros à distância! Derrote **Beth** da mesma forma para acender a **Tocha Azul** e coletar a **Compass**!',
          'Destranque a porta no topo da galeria de *Beth* (`Small Key #4`) e saia na borda superior do **Corredor Torcido Oeste**. Olhe para a parede acima à direita e dispare uma flecha bem no centro do **Olho Dourado**: as paredes do corredor giram de volta ao normal! Salte lá embaixo no piso plano e abra o baú dourado e azul para conquistar a **Boss Key**!',
        ],
      },
      {
        id: 'ch09-sec-06',
        stepNumber: 6,
        heading: 'Floormaster, Corredor Leste & O Enigma dos Blocos de Amy (Verde)',
        paragraphs: [
          'Pule pelo buraco no chão ao lado do baú da *Boss Key* para enfrentar um traiçoeiro **Floormaster**! Quando golpeada, a mão gigante se divide em **três mãozinhas rápidas**: se qualquer uma agarrar o pescoço de Link, ela suga energia e volta ao tamanho gigante! Carregue um *Spin Attack* (segure `[BTN:B]`) assim que a mão grande se partir para eliminar as três cópias de uma só vez e faturar a **Small Key #5** (a última chave do templo!).',
          'Saia para o *Pátio Noroeste*, suba os degraus de volta à passarela alta até retornar à galeria de *Joelle*, pule para a passarela inferior onde um olho congelado bloqueia a parede acima da porta norte: posicione-se no degrau alinhado à **tocha acesa** e dispare uma flecha **através do fogo da tocha** para derreter o gelo do olho! Isso entorta o **Corredor Leste**, abrindo um buraco no chão que despenca direto sobre o tabuleiro de xadrez no *Pátio Nordeste*!',
          'Elimine as *Green Bubbles* no tabuleiro, destranque a última porta (`Small Key #5`), atravesse a sala do teto prensador correndo de interruptor em interruptor nos quadrados seguros durante as pausas do teto, incendie a pintura congelada disparando outra flecha através da tocha acesa e enfrente o desafio de **Amy (Chama Verde)**!',
        ],
        callouts: [
          {
            type: 'puzzle-seal',
            title: 'Selo de Enigma — Montando o Quadro de Amy em 60 Segundos!',
            body: 'Quatro blocos caem do teto formando um quebra-cabeça deslizante com **01:00 no cronômetro** (e há um quinto bloco falso que **não** faz parte da figura!). Não perca segundos preciosos empurrando a peça errada: olhe para as bordas roxas da moldura e monte o retrato de *Amy* de baixo para cima na grade central 2x2 (dois blocos com a túnica inferior na base + dois blocos com o capuz e a lanterna no topo). Assim que a pintura se completar, **Amy** salta da pedra — derrote-a para acender a **Tocha Verde**!',
          },
        ],
      },
      {
        id: 'ch09-sec-07',
        stepNumber: 7,
        heading: 'Meg, a Quarta Irmã Poe & O Elevador Central',
        paragraphs: [
          'Siga pelo atalho direto que retorna ao **Salão Central**, onde três das quatro tochas já ardem em vermelho, azul e verde! Caminhe até o centro do elevador apagado para fazer surgir a última e mais astuta das irmãs: **Meg (Chama Roxa)**!',
        ],
        callouts: [
          {
            type: 'puzzle-seal',
            title: 'Selo de Enigma — Qual das 4 Megs é a Verdadeira?',
            body: '*Meg* cria três ilusões idênticas e as quatro cercam Link girando em carrossel — se você atirar em uma cópia falsa, ela desaparece rindo! **A Dica Infalível**: preste atenção total no exato segundo em que as quatro *Megs* aparecem ao seu redor. **A única Meg que dá uma pirueta rápida em torno do próprio eixo** antes de começar a rodar o círculo é a verdadeira! Mire nela com o *Fairy Bow* e acerte 4 flechadas (repetindo a observação a cada rodada) para acender a **Tocha Roxa** e destravar o elevador rumo ao subsolo!',
          },
        ],
      },
      {
        id: 'ch09-sec-08',
        stepNumber: 8,
        heading: 'O Porão Giratório (`B2`) & O Duelo contra Phantom Ganon',
        paragraphs: [
          'Suba no elevador central para descer até a câmara circular do subsolo (`B2`). Quatro barras salientes brotam das paredes: cada vez que você empurrar as barras em sentido anti-horário, **as paredes inteiras da sala giram**, revelando diferentes alcovas secretas atrás das aberturas!',
          'Siga esta sequência limpa em três giros: (1) empurre uma vez, entre na alcova aberta para eliminar a *Skulltula* e pisar no interruptor de chão; (2) empurre outra vez para alinhar a alcova da grade de ferro e dispare uma flecha no **Olho Dourado** (aproveitando para pegar a última *Gold Skulltula* do templo na sala anexa!); (3) empurre uma última vez até expor o cristal no alto da abertura acima da grade, acerte-o com uma flecha para erguer os portões da saída sul e atravesse a **Boss Door** rumo ao quadro vivo de **Phantom Ganon**!',
          'Com o fantasma do Rei Gerudo destruído, **Saria** desperta como a Sábia da Floresta e entrega a você o **Forest Medallion**! Ao retornar a *Kokiri Forest*, um pequeno e falante broto — o **Deku Tree Sprout** — irrompe diante da árvore morta para revelar a emocionante verdade sobre o nascimento de Link.',
        ],
        callouts: [
          {
            type: 'on-the-way',
            title: 'No Caminho (100%) — A 5ª e Última Skulltula do Forest Temple',
            body: 'No porão giratório antes do chefe, uma das rotações das paredes abre acesso a uma saleta lateral escura na borda norte: derrote a **Gold Skulltula #67** na parede e puxe o símbolo com o *Hookshot* para fechar 5/5 no *Forest Temple*!',
            linkedCheckIds: ['gs-067'],
          },
          {
            type: 'story-spoiler',
            title: 'A Revelação do Deku Tree Sprout',
            body: 'O *Deku Tree Sprout* revela por que Link era o único morador de *Kokiri Forest* que envelheceu sete anos: Link não é um *Kokiri*, e sim um **Hylian**! Fugindo das chamas de uma guerra feroz antes do início do jogo, sua mãe ferida confiou o bebê recém-nascido à proteção da *Great Deku Tree*.',
          },
        ],
      },
    ],
    boss: {
      name: 'Phantom Ganon',
      title: 'Evil Spirit from Beyond',
      recommendedGear: [
        'Fairy Bow (Fase 1)',
        'Master Sword (Fase 2)',
        'Hookshot (alternativa caso acabem as flechas)',
        'Empty Bottle (com Fairy ou até para rebater magia!)',
      ],
      overview:
        'Montado em seu corcel negro e armado com um tridente espectral, o espectro criado por *Ganondorf* transforma uma galeria hexagonal cercada por seis pinturas idênticas da floresta em um campo de caça mortal antes de desafiar seus reflexos no lendário "tênis de energia" da série Zelda!',
      sealedWeaknessAndTactics: [
        '**Fase 1 (Caçada nos Quadros)**: Posicione Link bem no centro do brasão da Triforce no piso e segure o **Fairy Bow** armado em primeira pessoa. Dois cavaleiros galoparão ao mesmo tempo por duas pinturas diferentes — **ignore o clone mais pálido/arroxeado que faz a curva e some na borda da tela**, e dispare uma flecha bem na cara do **Phantom Ganon verdadeiro** no exato instante em que um redemoinho roxo brilhar e ele saltar da moldura! Três flechadas certeiras banem o cavalo para o além.',
        '**Fase 2 (Tênis de Energia Elétrica!)**: Flutuando sobre a arena, *Phantom Ganon* arremessa esferas crepitantes de trovão. Trave a mira com `[BTN:Z]` e golpeie com a **Master Sword** (`[BTN:B]`) uma fração de segundo antes da esfera tocar o peito de Link! Continue rebatendo o rali cada vez mais veloz até a bola explodir no fantasma; corra imediatamente até ele caído no chão e aplique **Jump Attacks** (`[BTN:Z] + [BTN:A]`) ou estocadas agachadas rápidas (`[BTN:R] + [BTN:B]`).',
        '**Esquiva da Investida & Segredo da Garrafa**: Quando ele rodopiar no ar em mergulho de lança, role para o lado (`[BTN:Z] + [BTN:Stick] + [BTN:A]`) no último segundo e corte suas costas! *Curiosidade clássica de 1998*: balançar uma **Empty Bottle** também rebate as esferas elétricas de *Phantom Ganon*!',
      ],
    },
  },

  // =========================================================================
  // CAPÍTULO 10 — GORON CITY, CRATERA & FIRE TEMPLE
  // =========================================================================
  {
    slug: 'ch-10-fire-temple',
    chapterNumber: 10,
    pageRange: 'Págs. 86–95',
    era: 'Adult',
    title: 'Goron City, Cratera & Fire Temple',
    subtitle: 'A Fúria Vulcânica da Death Mountain & O Martelo Lendário',
    bannerImage: './images/banner-fire-mountain.jpg',
    relic: {
      name: 'Fire Medallion',
      icon: 'fire-medallion',
    },
    summaryChecklistLabel:
      'Detonado Completo: Prelude of Light, Goron Tunic, Bolero of Fire, Megaton Hammer, Double Magic & Volvagia',
    keyItems: [
      'Prelude of Light',
      'Goron Tunic',
      'Bolero of Fire',
      'Small Keys (x8)',
      'Dungeon Map',
      'Compass',
      'Megaton Hammer',
      'Boss Key',
      'Double Magic',
      'Fire Medallion',
    ],
    introDropCap:
      'Olhe para o norte de *Hyrule Field* e você verá o sinal de alerta gravado no próprio céu: uma coroa de nuvens vermelhas incandescentes ferve sobre o cume da *Death Mountain*! Furioso com a resistência da orgulhosa tribo da montanha, *Ganondorf* trancafiou todos os Gorons nas celas ardentes do *Fire Temple* e ressuscitou *Volvagia*, o lendário dragão comedor de Gorons, para servir de exemplo a quem ousar desafiá-lo. Enquanto o valente chefe *Darunia* marchou sozinho para enfrentar o monstro de mãos limpas, cabe a você vestir a túnica vermelha, resgatar os anciãos da tribo e empunhar o lendário *Megaton Hammer*!',
    tacticalMap: {
      title: 'Planta Tática — Cratera & Fire Temple (1F até 5F)',
      subtitle: 'Escalada pelas celas dos Gorons até o anel estreito do Megaton Hammer',
      theme: 'cavern',
      zones: [
        { label: 'Goron City & Cratera', x: 10, y: 72, w: 30, h: 16, shape: 'ellipse' },
        { label: '1F Átrio & Ponte de Lava', x: 46, y: 68, w: 42, h: 18, shape: 'rect' },
        { label: '2F Mar de Lava & Grades', x: 52, y: 48, w: 36, h: 16, shape: 'rect' },
        { label: '3F Labirinto das Pedras', x: 12, y: 44, w: 34, h: 20, shape: 'octagon' },
        { label: '4F–5F Anel Estreito de Fogo', x: 14, y: 14, w: 38, h: 22, shape: 'ellipse' },
        { label: '1F Cripta Oeste & Volvagia', x: 56, y: 14, w: 32, h: 26, shape: 'octagon' },
      ],
      connections: [
        { from: 1, to: 2 },
        { from: 2, to: 3 },
        { from: 3, to: 4 },
        { from: 4, to: 5 },
        { from: 5, to: 6 },
        { from: 6, to: 7 },
        { from: 7, to: 8 },
      ],
      nodes: [
        { id: 1, x: 19, y: 80, label: '1. Goron City (Goron Tunic)', kind: 'item' },
        { id: 2, x: 33, y: 80, label: '2. Cratera (Bolero of Fire)', kind: 'start' },
        { id: 3, x: 67, y: 77, label: '3. 1F Darunia & Ponte de Lava', kind: 'key' },
        { id: 4, x: 70, y: 56, label: '4. 2F Elevador de Fogo & Grades', kind: 'key' },
        { id: 5, x: 29, y: 54, label: '5. 3F Labirinto & Parede Falsa', kind: 'puzzle' },
        { id: 6, x: 33, y: 25, label: '6. 5F Anel do Megaton Hammer', kind: 'item' },
        { id: 7, x: 72, y: 33, label: '7. Boss Key & Double Magic', kind: 'key' },
        { id: 8, x: 72, y: 20, label: '8. Pilar Central & Volvagia', kind: 'boss' },
      ],
    },
    sections: [
      {
        id: 'ch10-sec-01',
        stepNumber: 1,
        heading: 'Prelude of Light & Parando o Pequeno Link em Goron City!',
        paragraphs: [
          'Antes de subir a montanha, faça uma parada obrigatória no **Temple of Time**! Assim que você se aproximar do pedestal com o *Forest Medallion* no inventário, **Sheik** aparece para ensinar o **Prelude of Light** (`[BTN:C-Up] [BTN:C-Right] [BTN:C-Up] [BTN:C-Right] [BTN:C-Left] [BTN:C-Up]`) — além de servir como teleporte direto ao templo, a partir deste exato instante você pode fincar a *Master Sword* de volta na pedra sempre que desejar viajar sete anos ao passado como *Child Link*!',
          'Escale a *Death Mountain Trail* passando por *Kakariko Village* até entrar em **Goron City**, agora silenciosa e com todas as portas seladas, exceto por um único jovem Goron rolando em alta velocidade pelo segundo andar! Fique ao lado de um dos arcos de pedra por onde ele passa, puxe uma **Bomb** (`[BTN:A]` para soltar no chão com antecedência) e cronometre a explosão bem na trajetória dele.',
          'Atordoado, o garoto revela seu nome — **Link**, batizado por *Darunia* em homenagem ao herói que salvou a caverna dos Dodongos sete anos atrás! Converse com ele **duas vezes** (perguntando sobre os Gorons e sobre o dragão): emocionado, ele presenteia você com a indispensável **Goron Tunic** (vista-a imediatamente no menu `[BTN:Start]` para anular qualquer cronômetro de calor vulcânico!) e destranca os aposentos de *Darunia* no andar térreo!',
        ],
        callouts: [
          {
            type: 'on-the-way',
            title: 'No Caminho (100%) — Prelude of Light, Goron City & Dodongo’s Cavern',
            body: 'Registre o *Prelude of Light* (`song-12`) e, durante a noite em *Goron City*, suba até as pontes de corda do último andar e olhe atrás da plataforma central suspensa para puxar a **Gold Skulltula #40** com o *Hookshot*! Além disso, como você já possui o *Hookshot* e a *Scarecrow’s Song*, uma passadinha rápida na escadaria principal de *Dodongo’s Cavern* permite chamar *Pierre* na alcova alta para coletar a última aranha pendente da infância (`gs-036`)!',
            linkedCheckIds: ['song-12', 'gs-040', 'gs-036'],
          },
        ],
      },
      {
        id: 'ch10-sec-02',
        stepNumber: 2,
        heading: 'Atalho Secreto até a Cratera & O Bolero of Fire',
        paragraphs: [
          'Desça ao quarto de *Darunia* no fundo de *Goron City*, agarre o pedestal da estátua sagrada (`[BTN:A]` + `[BTN:Stick]` para trás) e puxe-o até revelar a passagem secreta direta para o coração ardente da **Death Mountain Crater**! Com a *Goron Tunic* vestida, você pode passear sobre rocha incandescente pelo tempo que quiser.',
          'Corra até a ponte de madeira partida sobre o mar de magma: olhe para cima, mire o **Hookshot** na viga de madeira transversal acima do vão e puxe-se para o outro lado! **Sheik** salta das alturas no pedestal central e ensina a hipnótica melodia vulcânica: o **Bolero of Fire** (`[BTN:C-Down] [BTN:A] [BTN:C-Down] [BTN:A] [BTN:C-Right] [BTN:C-Down] [BTN:C-Right] [BTN:C-Down]`).',
        ],
        callouts: [
          {
            type: 'on-the-way',
            title: 'No Caminho (100%) — Bolero of Fire, Magic Bean #9 & Pico Vulcânico!',
            body: '**Dica de Ouro para 100%!** Como *Child Link* não aguenta mais de alguns segundos no calor da cratera, a única forma de alcançar o solo fofo ao lado deste pedestal é usar o *Bolero of Fire*! Quando quiser (ou logo antes/depois do templo), volte a ser criança via *Prelude of Light*, teleporte-se com o *Bolero of Fire*, solte insetos no canteiro para a **Gold Skulltula #42** e plante imediatamente o **Magic Bean #9** (`mb-09`)! Ao retornar como *Adult Link*, suba na folha voadora ali mesmo para alcançar o topo do cone vulcânico central e faturar o **Piece of Heart #20** (`hp-20`)!',
            linkedCheckIds: ['song-08', 'mb-09', 'gs-042', 'hp-20'],
          },
        ],
      },
      {
        id: 'ch10-sec-03',
        stepNumber: 3,
        heading: '1F Entrada do Fire Temple, Reencontro com Darunia & A Ponte de Lava',
        paragraphs: [
          'Desça a escada de ferro logo atrás do pedestal de teleporte para adentrar o **Fire Temple**! No salão inicial (`1F`), suba primeiro a escadaria à **esquerda** (proteja-se dos *Fire Keese* com o *Hylian Shield* para não correr risco algum!). Diante da *Boss Door*, você reencontra o destemido **Darunia**, que pede que você liberte seu povo enquanto ele entra desarmado para tentar deter *Volvagia*. Antes de sair dessa câmara, pule plataformas laterais sobre a lava à esquerda, pise no interruptor para abrir a cela do **Goron #1** (ouça sempre os conselhos dos anciãos!) e abra o baú da **Small Key #1**.',
          'Volte ao saguão de entrada e destranque a porta à **direita** (`Small Key #1`) rumo ao grandioso salão da **Ponte de Lava**:',
        ],
        bullets: [
          '**Goron #2 (Lado Oeste)**: Cruze a ponte oscilante e salte para a plataforma da esquerda; pise no botão para libertar o segundo ancião e pegar a **Small Key #2**.',
          '**Goron #3 (Parede Sul Explosiva)**: Pule sobre as tábuas da ponte até a parede de pedra de cor diferente ao sul, deposite uma **Bomb** para explodir a passagem oculta e liberte o terceiro Goron para obter a **Small Key #3**!',
          '**Sala dos Ladrilhos Voadores (Sudeste)**: Pule até a borda sudeste diante do bloco azul da *Door of Time*, toque a **Song of Time** para reposicionar o bloco como degrau e suba na saleta — mas **cuidado com o Like Like** (derrote-o de longe com flechas para que ele jamais engula sua *Goron Tunic*!), desviando dos ladrilhos voadores com o escudo erguido.',
        ],
        callouts: [
          {
            type: 'on-the-way',
            title: 'No Caminho (100%) — Primeira Skulltula do Fire Temple',
            body: 'Dentro da saleta aberta pela *Song of Time* ao lado da Ponte de Lava, derrote o *Like Like* à distância com duas flechas e colha a **Gold Skulltula #68** na parede dos fundos!',
            linkedCheckIds: ['gs-068'],
          },
        ],
      },
      {
        id: 'ch10-sec-04',
        stepNumber: 4,
        heading: '2F Elevador de Fogo & A Escalada das Lesmas Flamejantes',
        paragraphs: [
          'Do outro lado da Ponte de Lava, destranque a porta leste (`Small Key #2`), escale a grade metálica (derrubando a lesma de fogo *Torch Slug* com o *Hookshot*) e salte para o alto da estrutura central: empurre o grande bloco de pedra para fora da borda até ele cair exatamente **em cima do gêiser de fogo**! Suba sobre o bloco e deixe o jato de chamas erguer Link como um elevador até o `2F`!',
          'Destranque a porta seguinte (`Small Key #3`) para alcançar a caverna vertical de lava e grades: suba no bloco central à esquerda, pule para a alcova do cristal e acerte-o para apagar o fogo no topo da primeira grade; escale rapidamente, elimine o *Torch Slug* da segunda grade alta com o *Hookshot* e atravesse a porta rumo ao `3F`!',
        ],
      },
      {
        id: 'ch10-sec-05',
        stepNumber: 5,
        heading: '3F O Labirinto de Pedras Rolantes & O Segredo da Parede Falsa',
        paragraphs: [
          'Bem-vindo ao imenso **Labirinto de Pedras Rolantes (`3F`)**, onde pedregulhos colossais patrulham corredores estreitos! Mantenha a câmera alta e conquiste três chaves vitais nesta área:',
        ],
        bullets: [
          '**Goron #4 (`Small Key #4`)**: Siga imediatamente colado à **parede direita (leste)** até o primeiro nicho, pise no botão da jaula e resgate o quarto ancião.',
          '**Goron #5 (`Small Key #5`)**: Aguarde a pedra gigante passar e corra pelo corredor norte até a cela central para libertar o quinto Goron.',
          '**Dungeon Map & Passarela Superior**: Volte para o lado oeste do labirinto e destranque a porta sudoeste (`Small Key #4`). Atravesse a sala inclinada e destranque/acesse a porta leste para ver o baú atrás das grades (se já tem o *Fairy Bow*, dispare uma flecha no **Olho Dourado** acima da porta para abrir a grade e pegar o **Dungeon Map** agora mesmo!). Saia pela porta superior que leva ao **topo dos muros** do Labirinto de Pedras!',
          '**Goron #6 (`Small Key #6`)**: Caminhando por cima das paredes do labirinto, salte até o interruptor perto da borda norte para abrir a jaula logo abaixo; desça com cuidado na plataforma e resgate o sexto Goron!',
        ],
        callouts: [
          {
            type: 'puzzle-seal',
            title: 'Selo de Segredo — A Parede Falsa & O Chamado de Pierre!',
            body: 'Dois segredos lendários moram neste labirinto! Primeiro, no térreo da parede leste (entre os dois Gorons da direita), bata a espada na pedra para ouvir um **som oco** — exploda essa **parede falsa** com uma *Bomb* para revelar a **Gold Skulltula #69**! Segundo, quando estiver lá em cima caminhando pelos muros do labirinto, pare na ponta leste onde **Navi fica verde e voa até uma grade inalcançável**: toque sua **Scarecrow’s Song** para fazer brotar *Pierre*, puxe-se até ele com o *Hookshot* e suba pelo elevador secreto ao `4F` e à cúpula do `5F`!',
          },
          {
            type: 'on-the-way',
            title: 'No Caminho (100%) — As 3 Skulltulas do Labirinto & Cúpula 5F',
            body: 'Explodir a parede falsa no `3F` rende a `gs-069`; chamar o espantalho *Pierre* para alcançar o elevador oculto garante a `gs-070` na parede de escalada do `4F` e, continuando até a sala redonda de caveiras no `5F`, a `gs-071` (além de um baú gordo de **200 Rupees**)!',
            linkedCheckIds: ['gs-069', 'gs-070', 'gs-071'],
          },
        ],
      },
      {
        id: 'ch10-sec-06',
        stepNumber: 6,
        heading: 'Cortina de Fogo, Flare Dancer & A Corrida do Megaton Hammer!',
        paragraphs: [
          'No alto dos muros do labirinto (`3F`), destranque a porta oeste (`Small Key #5`) para entrar no salão da **Cortina de Fogo**! Assim que você pular para as plataformas centrais, uma parede colossal de chamas surge às suas costas perseguindo Link: pule sem hesitar para a esquerda (entrando rápido na porta destrancada lateral se quiser garantir já a **Compass**!) e, em seguida, suba na borda direita para destrancar a porta (`Small Key #6`).',
          'Corra pelo corredor longo até o `4F`, onde um anel de fogo bloqueia a escada alta à frente: olhe para o piso rachado no canto direito e exploda-o com uma *Bomb* (útil atalho de descida mais tarde), ou corra até o botão do outro lado da sala e dispare de volta pela passarela curvada antes que as chamas se fechem no topo da escada! Você entrará na arena circular do subchefe **Flare Dancer**.',
          '**Como Vencer o Flare Dancer**: Trave `[BTN:Z]` no bailarino flamejante que salta do braseiro central e **arranque seu núcleo da roupa de fogo com o Hookshot** (ou jogue uma *Bomb*)! A criaturinha preta sairá correndo em desespero ao redor do pilar central: corra no sentido **contrário** ao dela para interceptá-la de frente e golpeie sem parar com a *Master Sword*! Se ela pular de volta no braseiro, repita o puxão de *Hookshot* até ela explodir, ativando o elevador para o `5F`!',
          'Suba ao `5F`, pise no botão de cristal no pé da escadaria e prepare os nervos para o momento mais tenso da masmorra: **uma corrida contra o relógio por uma passarela espiral estreitíssima**, sem corrimão e suspensa sobre quatro andares de abismo! Alinhe a câmera atrás de Link com `[BTN:Z]`, **não aperte `[BTN:A]` para rolar nas curvas** e mantenha `[BTN:Stick]` firme pelo centro da trilha até cruzar a barreira apagada e abrir o baú do poderoso **Megaton Hammer**!',
        ],
        callouts: [
          {
            type: 'navi-tip',
            title: 'Equilíbrio Frio no Anel do 5º Andar',
            body: 'Você tem tempo de sobra para cruzar a espiral caminhando em velocidade normal! Quase todas as quedas acontecem porque o jogador tenta rolar com `[BTN:A]` na curva fechada final — corra limpo com `[BTN:Stick]` e o martelo é seu na primeira tentativa!',
          },
        ],
      },
      {
        id: 'ch10-sec-07',
        stepNumber: 7,
        heading: 'Derrubando o Pilar Central, Boss Key & Double Magic na Cratera!',
        paragraphs: [
          'Com o **Megaton Hammer** nas mãos, esmague o pequeno totem de pedra ao lado da plataforma do baú para despencar ao andar inferior! Carregue um pequeno caixote até o botão azul para abrir a porta, esmague o grande bloco quadrado rachado no piso para voltar ao `3F` e bata com o martelo no **interruptor enferrujado** ao lado da porta (se quiser a 8ª chave opcional, toque a *Song of Time* na beirada para descer o bloco azul sobre o botão no chão e libertar o **Goron #7**!).',
          'Volte um passo até o alto da sala da Cortina de Fogo e caminhe até o **enorme pilar quadrado de pedra** no meio da plataforma central: desfira uma marretada certeira com o **Megaton Hammer**! Os blocos despencam quatro andares direto até o saguão do `1F`, formando a ponte definitiva para a porta do chefe!',
          'Pule lá para baixo até o **Átrio de Entrada (`1F`)** e aproxime-se do totem de pedra carrancudo que bloqueava a passagem inferior esquerda desde o começo do templo: pulverize a estátua com o *Megaton Hammer*! Lá dentro, derrote os *Fire Keese* e *Lizalfos*, esmague o botão enferrujado, destranque a porta seguinte, esmague o piso até enfrentar um segundo **Flare Dancer** e desça à última cela para libertar o **Goron #8** e receber a cobiçada **Boss Key**!',
          '**Desvio Imperdível de 1 Minuto**: Esta cela tem saída direta para o átrio de entrada! Antes de cruzar a porta de *Volvagia*, saia do *Fire Temple* por um instante, vire à **esquerda** (oeste) rumo à ponte quebrada da cratera, esmague os **dois pedregulhos vermelhos** que bloqueiam a caverna com o *Megaton Hammer* e toque a *Zelda’s Lullaby* na *Great Fairy’s Fountain* para ganhar **Double Magic** — dobrando sua barra verde de magia exatamente a tempo da batalha contra o dragão!',
        ],
        callouts: [
          {
            type: 'on-the-way',
            title: 'No Caminho (100%) — Última Skulltula do Templo, Double Magic & Trilha da Montanha',
            body: 'Logo ao esmagar o totem de pedra no `1F` rumo à *Boss Key*, olhe na parede direita da primeira saleta para pegar a **Gold Skulltula #72** (5/5 no *Fire Temple*!). Fora do templo, garanta a **Double Magic** (`up-04`) na cratera e, na próxima vez que passar à noite pela *Death Mountain Trail*, esmague as duas rochas vermelhas (uma acima de *Dodongo’s Cavern* e outra na subida das pedras cadentes) com o *Megaton Hammer* para revelar `gs-032` e `gs-033`!',
            linkedCheckIds: ['gs-072', 'up-04', 'gs-032', 'gs-033'],
          },
        ],
      },
      {
        id: 'ch10-sec-08',
        stepNumber: 8,
        heading: 'O Covil Subterrâneo de Volvagia & O Despertar do Sábio do Fogo',
        paragraphs: [
          'Reentre no saguão do *Fire Temple*, suba a escadaria esquerda, salte sobre o topo do pilar central que você derrubou lá do `3F` (quebre os vasos nos cantos para encher corações e capturar uma *Fairy* em garrafa!) e abra a **Boss Door** para pisar na ilha octogonal cercada de lava fervente onde habita **Volvagia**!',
          'Após esmagar o crânio da serpente ancestral, a nuvem vermelha sobre a *Death Mountain* se dissolve em céu limpo. Na *Chamber of Sages*, seu "irmão juramentado" **Darunia** desperta como o Sábio do Fogo e entrega a você o ardente **Fire Medallion**!',
        ],
      },
    ],
    boss: {
      name: 'Volvagia',
      title: 'Subterranean Lava Dragon',
      recommendedGear: [
        'Megaton Hammer (arma principal!)',
        'Goron Tunic (obrigatória contra o calor extremo!)',
        'Master Sword ou Fairy Bow (golpes extras)',
        'Empty Bottle com Fairy',
      ],
      overview:
        'Ressuscitado por *Ganondorf* para devorar a tribo Goron, o colossal dragão de fogo mergulha e emerge por nove poços incandescentes sobre uma plataforma cercada de magma — transformando o combate em um eletrizante jogo de reflexos com o *Megaton Hammer*!',
      sealedWeaknessAndTactics: [
        '**Fase 1 (Marretada na Cabeça!)**: Fique no centro da plataforma observando os **9 buracos de lava**: faíscas e chamas jorram do buraco exato de onde *Volvagia* vai brotar! Se apenas a **cabeça** dele sair olhando para os lados, corra pela diagonal (sem pisar na chama da borda!), trave `[BTN:Z]` e **afunde o crânio dele com o Megaton Hammer**! Com o dragão tonto estatelado na pedra, emende imediatamente um **Jump Attack** (`[BTN:Z] + [BTN:A]`) com a *Master Sword* ou uma segunda marretada lateral!',
        '**Fase 2 (Voo Rasante & Chuva de Rochas)**: Se *Volvagia* erguer o corpo inteiro rumo ao teto, prepare-se para dois ataques aéreos: contra o sopro de fogo rasante, corra em arco acompanhando a borda; já quando ele subir até o teto escuro para derrubar pedregulhos vulcânicos, **pendure-se na beirada externa da plataforma octogonal**! Pendurado na borda, nem as pedras cadentes nem o bafo de fogo conseguem acertar Link!',
        '**Cuidado com a Finta Final**: Depois de sofrer três ou quatro combos pesados, *Volvagia* passa a **fingir** que vai sair de um buraco (soltando faíscas e recuando) antes de brotar em outro! Espere ver a juba de fogo sair da lava antes de correr com o *Megaton Hammer* em punho!',
      ],
    },
  },

  // =========================================================================
  // CAPÍTULO 11 — ICE CAVERN & WATER TEMPLE: O GUIA DEFINITIVO SEM TRAVAR!
  // =========================================================================
  {
    slug: 'ch-11-water-temple',
    chapterNumber: 11,
    pageRange: 'Págs. 96–107',
    era: 'Adult',
    title: 'Ice Cavern & Water Temple',
    subtitle: 'O Guia Definitivo Sem Travar!',
    bannerImage: './images/banner-water-sanctuary.jpg',
    relic: {
      name: 'Water Medallion',
      icon: 'water-medallion',
    },
    summaryChecklistLabel:
      'Rota Infalível: Ice Cavern, Iron Boots, Zora Tunic, Os 3 Níveis da Água, Dark Link, Longshot, Morpha & Fire Arrows',
    keyItems: [
      'Iron Boots',
      'Serenade of Water',
      'Zora Tunic',
      'Small Keys (x6)',
      'Dungeon Map',
      'Compass',
      'Longshot',
      'Boss Key',
      'Water Medallion',
      'Fire Arrows',
    ],
    introDropCap:
      'Um silêncio glacial tomou conta das cachoeiras de *Zora’s Domain*: toda a tribo aquática jaz aprisionada sob um espesso manto de gelo amaldiçoado, enquanto ao sul o imenso *Lake Hylia* secou até virar uma poça rasa ao redor de uma ilha solitária. Respire fundo, aventureiro — você está prestes a encarar o lendário *Water Temple* do Nintendo 64, a masmorra mais temida e comentada de 1998! Mas guarde qualquer receio: estruturamos este capítulo como o **mapa mestre definitivo**, guiando cada mudança nos **3 níveis da água** em ordem cirúrgica para que nunca falte uma única chave no seu bolso — incluindo o famoso alçapão submerso da Torre Central que enganou gerações inteiras!',
    tacticalMap: {
      title: 'Planta Tática — Ice Cavern & Os 3 Níveis do Water Temple',
      subtitle: 'Sincronia perfeita entre Nível Baixo (1F), Médio (2F) e Alto (3F)',
      theme: 'water',
      zones: [
        { label: "Ice Cavern (Zora's Fountain)", x: 10, y: 12, w: 26, h: 16, shape: 'octagon' },
        { label: 'Torre Central (1F–3F)', x: 38, y: 40, w: 24, h: 24, shape: 'octagon' },
        { label: '1F Leste (Ruto & Nível Baixo)', x: 68, y: 44, w: 22, h: 18, shape: 'rect' },
        { label: 'B1 Subsolo da Torre (Chave!)', x: 38, y: 70, w: 24, h: 16, shape: 'rect' },
        { label: '3F Salão das Ilusões (Dark Link)', x: 40, y: 12, w: 28, h: 18, shape: 'ellipse' },
        { label: 'B1 Rio de Redemoinhos & Norte', x: 10, y: 54, w: 22, h: 28, shape: 'rect' },
        { label: '3F Rampa de Lâminas & Morpha', x: 72, y: 14, w: 18, h: 20, shape: 'octagon' },
      ],
      connections: [
        { from: 1, to: 2 },
        { from: 2, to: 3 },
        { from: 3, to: 4 },
        { from: 4, to: 5 },
        { from: 5, to: 6 },
        { from: 6, to: 7 },
        { from: 7, to: 8, dashed: true },
      ],
      nodes: [
        { id: 1, x: 23, y: 20, label: '1. Ice Cavern & Zora Tunic', kind: 'item' },
        { id: 2, x: 79, y: 53, label: '2. Ruto & Nível Baixo (1F)', kind: 'start' },
        { id: 3, x: 50, y: 78, label: '3. Nível Médio & Chave Oculta!', kind: 'key' },
        { id: 4, x: 22, y: 38, label: '4. Nível Alto (3F) & Cascata', kind: 'puzzle' },
        { id: 5, x: 54, y: 21, label: '5. Dark Link & Longshot', kind: 'item' },
        { id: 6, x: 21, y: 68, label: '6. Redemoinhos & Boss Key', kind: 'key' },
        { id: 7, x: 81, y: 24, label: '7. Rampa Final & Morpha', kind: 'boss' },
        { id: 8, x: 79, y: 78, label: '8. Sol Nascente (Fire Arrows)', kind: 'secret' },
      ],
    },
    sections: [
      {
        id: 'ch11-sec-01',
        stepNumber: 1,
        heading: 'Zora’s Fountain Congelada, Ice Cavern & A Zora Tunic Gratuita!',
        paragraphs: [
          'Suba as margens de *Zora’s River* (usando os saltos e plataformas até a cachoeira congelada) para entrar em uma irreconhecível **Zora’s Domain** petrificada pelo gelo! Passe por trás do trono onde **King Zora** está preso em um bloco de gelo vermelho até alcançar **Zora’s Fountain**, onde o *Lord Jabu-Jabu* desapareceu dando lugar a blocos flutuantes de gelo. Salte de iceberg em iceberg (pegando o **Piece of Heart** visível no caminho!) até a entrada da cintilante **Ice Cavern**.',
          'Dentro da caverna de cristal, destrua os *Freezards* de gelo com cortes rápidos da *Master Sword* e colete as **5 Silver Rupees** na sala da hélice giratória de gelo para abrir a grade norte. Na encruzilhada central, visite primeiro o **ramo leste**: encha **pelo menos 2 ou 3 Empty Bottles** na fonte sagrada de **Blue Fire**! Derrame o fogo azul nos cristais vermelhos dessa ala para coletar o **Dungeon Map**, a **Compass** e um **Piece of Heart** congelado.',
          'Avance para o grande salão dos **Blocos de Gelo Deslizantes**: empurre o bloco da cavidade em sequência (Leste → Sul → Oeste → Norte, ou contornando as bordas para coletar todas as **5 Silver Rupees** suspensas e reabastecer suas garrafas de *Blue Fire* na fonte lateral!). Derreta a barreira vermelha oeste, derrote o ágil **White Wolfos** na câmara final (esquive o bote e acerte um *Jump Attack* nas costas!), abra o baú das pesadas **Iron Boots** e aprenda com **Sheik** a suave **Serenade of Water** (`[BTN:A] [BTN:C-Down] [BTN:C-Right] [BTN:C-Right] [BTN:C-Left]`)!',
          'Caia pelo fosso de água atrás do baú calçando as *Iron Boots* para sair da caverna (aproveite para afundar até o leito profundo de *Zora’s Fountain* atrás de outro **Piece of Heart**!). Em seguida, volte imediatamente ao trono de *Zora’s Domain* e despeje uma garrafa de **Blue Fire** sobre o **King Zora**: agradecido e preocupado com *Ruto*, o rei presenteia você gratuitamente com a **Zora Tunic** (economizando 300 Rupees da loja!) para respirar indefinidamente debaixo d’água!',
        ],
        callouts: [
          {
            type: 'navi-tip',
            title: 'Guarde uma Garrafa Extra de Blue Fire!',
            body: 'Antes de deixar a *Ice Cavern*, saia com **duas garrafas cheias de Blue Fire**: uma descongelará o *King Zora* agora mesmo para ganhar a *Zora Tunic*, e a segunda pode descongelar a entrada da *Zora Shop* (ou ficar guardada caso o *King Zora* ainda precise ser descongelado para a receita da *Biggoron’s Sword*!).',
          },
          {
            type: 'on-the-way',
            title: 'No Caminho (100%) — Ice Cavern, Zora’s Fountain & Rio Zora',
            body: 'Conquiste todos os segredos gelados de uma só vez: registre a `song-09` (*Serenade of Water*); pegue `hp-26` no iceberg externo, `hp-27` afundando no leito de *Zora’s Fountain* com as *Iron Boots* e `hp-28` derretendo o gelo vermelho na sala da bússola da *Ice Cavern*; não deixe passar as **3 Gold Skulltulas da Ice Cavern** (`gs-060` na sala da lâmina giratória, `gs-061` na sala da bússola e `gs-062` no salão do bloco deslizante); e, à noite, use o *Hookshot* nas paredes altas de *Zora’s River* (`gs-045` e `gs-046`) e na borda da cachoeira congelada de *Zora’s Domain* (`gs-047`)!',
            linkedCheckIds: [
              'song-09',
              'hp-26',
              'hp-27',
              'hp-28',
              'gs-045',
              'gs-046',
              'gs-047',
              'gs-060',
              'gs-061',
              'gs-062',
            ],
          },
        ],
      },
      {
        id: 'ch11-sec-02',
        stepNumber: 2,
        heading: 'Entrando no Water Temple — Os 3 Níveis da Água & Encontro com Ruto',
        paragraphs: [
          'Toque a **Serenade of Water** para se teletransportar até a ilha central de *Lake Hylia*. Vista a **Zora Tunic** e as **Iron Boots** no menu `[BTN:Start]`, afunde no lago raso, acerte o **Cristal Azul** acima do portão submerso com o **Hookshot** e entre no **Water Temple**!',
          'Antes de dar o primeiro passo, entenda a arquitetura genial da masmorra: o templo gira ao redor de uma **Torre Central** de três andares, e **três Brasões da Triforce** permitem alterar o nível da água tocando a *Zelda’s Lullaby* (`[BTN:C-Left] [BTN:C-Up] [BTN:C-Right]`): (1) **Nível Baixo (`1F`)** no alto da torre lateral leste; (2) **Nível Médio (`2F`)** dentro da própria *Torre Central*; e (3) **Nível Alto (`3F`)** na galeria oeste. Basta seguir nossa ordem sem pular nenhuma sala!',
          '**Ciclo 1 — Drenando para o Nível Baixo (`1F`)**: Do `3F` inicial, pule na água com as *Iron Boots* até afundar ao piso térreo (`1F`) e entre no **corredor leste marcado por duas tochas acesas**. Lá no fim, tire as *Iron Boots* para boiar pelo poço vertical até encontrar a decidida **Princess Ruto**! Tire as botas novamente para flutuar atrás dela até a sala no topo (`3F`) e toque a **Zelda’s Lullaby** diante do Brasão da Triforce — **toda a água desce ao Nível Baixo (`1F`)**!',
        ],
        bullets: [
          '**Dungeon Map (Ainda no 3F Leste)**: Antes de descer, entre na porta ao lado do brasão de *Ruto*, derrote os ouriços espinhosos *Spikes* (defenda com `[BTN:R]` para fazê-los retrair os espinhos e acerte o *Hookshot* ou a espada!) e abra o baú do **Dungeon Map**.',
          '**Small Key #1 (1F Leste, onde estava Ruto)**: Desça de volta ao salão onde você encontrou *Ruto*, fique atrás do braseiro aceso central e dispare **duas flechas através da chama** para acender as duas tochas apagadas! Na sala aberta, derrote as 3 ostras **Shell Blades** (acerte o músculo interno rosa com o *Hookshot* quando abrirem a concha!) para pegar a **Small Key #1**.',
          '**Small Key #2 (1F Corredor Sul)**: Volte ao pátio principal no `1F` e entre na passagem **sul**: empurre o grande bloco cinza até ele cair na água rasa lá no fundo, nade pelo túnel, acerte o cristal submerso com a espada ou *Hookshot* para ativar o gêiser de água, puxe-se para a saleta lateral, acerte o cristal novamente de cima da borda seca para baixar o jato e pegue a **Small Key #2**!',
        ],
        callouts: [
          {
            type: 'on-the-way',
            title: 'No Caminho (100%) — Primeira Skulltula do Water Temple (`B1` Sul)',
            body: 'No início do corredor sul do `1F`/`B1` (antes do bloco empurrável), plante uma **Bomb** sobre o ladrilho quadrado rachado no chão, caia pelo buraco, nade até a grade fechada e solte um **Spin Attack** carregado (`[BTN:B]`) colado às barras — a lâmina atravessa a grade para acionar o cristal lá dentro, liberando a **Gold Skulltula #73**!',
            linkedCheckIds: ['gs-073'],
          },
        ],
      },
      {
        id: 'ch11-sec-03',
        stepNumber: 3,
        heading: 'Nível Médio (`2F`) & A Chave Oculta no Subsolo da Torre Central!!',
        paragraphs: [
          'Retorne ao fundo do salão principal (`1F`) e use a `Small Key #1` para destrancar a porta da **Torre Central**. Use o *Hookshot* para alcançar o patamar elevado diante do Brasão da Triforce e toque a **Zelda’s Lullaby** — a água sobe até o **Nível Médio (`2F`)**!',
          '**PARE TUDO E OLHE PARA O CHÃO AGORA MESMO!** Na cena em que a água sobe dentro da *Torre Central*, repare que o **bloco flutuante marrom subiu junto com a água, revelando um alçapão escuro bem embaixo dele no fundo da torre**! Calce imediatamente as **Iron Boots**, afunde por esse buraco secreto até o subsolo (`B1`) da *Torre Central*, puxe o interruptor na boca da estátua de dragão com o **Hookshot**, elimine rapidamente os *Shell Blades* e *Spikes* que caem do teto e tire as botas para flutuar pelo vão recém-aberto até o baú da **Small Key #3**!',
          'Com essa chave garantida, saia da *Torre Central* nadando no **Nível Médio (`2F`)** e aproveite para colher mais dois itens antes de subir a água:',
        ],
        bullets: [
          '**Small Key #4 (`2F` Parede Rachada Sul/Oeste)**: Nade até o corredor externo do `2F` (logo abaixo de onde ficava o brasão do nível baixo ou na varanda sul do `2F` onde o piso/parede tem uma rachadura visível): plante uma **Bomb** na parede rachada seca do `2F` Sul e abra o baú da **Small Key #4**!',
          '**Compass (`2F` Corredor Leste)**: Entre na alcova aberta a leste no `2F` (flanqueada por potes azuis), acerte o cristal com uma flecha ou *Hookshot* para erguer o gêiser sob o baú, suba no jato e atire novamente no cristal para abrir a redoma da **Compass**!',
        ],
        callouts: [
          {
            type: 'puzzle-seal',
            title: 'Selo Anti-Trava — A Chave Mais Infame de 1998!',
            body: '99% dos casos em que alguém acha que "quebrou o *Water Temple* por gastar uma chave na porta errada" têm exatamente a mesma causa: esquecer de afundar com as **Iron Boots** pelo buraco aberto sob o bloco flutuante **dentro da Torre Central** quando a água sobe ao *Nível Médio*! Pegando esta **Small Key #3** agora, você está 100% blindado contra qualquer travamento!',
          },
        ],
      },
      {
        id: 'ch11-sec-04',
        stepNumber: 4,
        heading: 'Subindo para o Nível Alto (`3F`) & O Abismo das Plataformas Móveis',
        paragraphs: [
          'Ainda no *Nível Médio (`2F`)*, nade até o **corredor oeste**, destranque a porta (`Small Key #2`) e suba no jato de água que lança Link direto ao `3F` Oeste! Diante do terceiro Brasão da Triforce, toque a **Zelda’s Lullaby** para elevar as águas ao **Nível Alto (`3F`)**!',
          'Agora nade até a porta trancada do **3F Oeste** e abra-a (`Small Key #3`) para encarar o vertiginoso **Abismo da Cachoeira de Plataformas**! Salte na plataforma descendente e mire o **Hookshot** rapidamente de bloco em bloco (subindo como uma escada rolante ao contrário!) até alcançar o patamar superior e destrancar a porta no topo (`Small Key #4`).',
          'Você entra na **Sala das Estátuas de Dragão**: pise no botão da entrada, use o *Hookshot* para ir até a cabeça de dragão central, atire no **Cristal** para subir a água, puxe-se para o alvo alto na parede leste, passe por cima da barreira, atire no cristal mais uma vez para baixar a água, puxe-se pela estátua norte (eliminando os *Tektites* azuis com flechas!) e suba os degraus envoltos em névoa branca!',
        ],
      },
      {
        id: 'ch11-sec-05',
        stepNumber: 5,
        heading: 'O Espelho das Águas — Duelo Épico contra Dark Link & O Longshot!',
        paragraphs: [
          'Você pisa em um lago infinito e silencioso sob céu enevoado, com uma única árvore seca erguendo-se em uma ilhota central. Ao caminhar sobre a água rasa até a porta trancada da margem oposta, repare em um detalhe arrepiante: **o reflexo de Link desapareceu da água**! Vire-se de volta para a árvore central — lá está sua própria sombra viva, **Dark Link**, aguardando de espada em punho!',
          'Derrote seu sósia sombrio para dissipar toda a ilusão da sala! Atravesse a porta destravada ao norte para abrir o baú contendo o fabuloso **Longshot** — versão aprimorada do *Hookshot* com o **dobro de alcance da corrente**! Logo atrás do baú, toque a **Song of Time** (`[BTN:C-Right] [BTN:A] [BTN:C-Down]`) para remover o bloco azul do chão e revelar uma passagem secreta para as profundezas!',
        ],
        callouts: [
          {
            type: 'puzzle-seal',
            title: 'Selo de Combate — Como Derrotar Dark Link Sem Ser Espelhado!',
            body: 'Se você segurar `[BTN:Z]` (*Z-Target*) e golpear normalmente com a *Master Sword*, **Dark Link** imita cada movimento, trava lâmina com lâmina e chega a pular em cima da sua espada para contra-atacar! Use uma destas **3 Táticas de Mestre**: **(1) Megaton Hammer** — como *Dark Link* não possui martelo, dê uma finta de escudo e esmague-o com o *Megaton Hammer*! **(2) Din’s Fire (`up-02`)** — solte ondas de fogo repetidas vezes (com *Double Magic*, você vence sem levar um único arranhão, pois é 100% indefensável!); ou **(3) Cortes Sem Z-Target** — solte `[BTN:Z]` completamente e desfira cortes horizontais inclinados com `[BTN:B]` mirando nas pernas dele!',
          },
        ],
      },
      {
        id: 'ch11-sec-06',
        stepNumber: 6,
        heading: 'O Rio de Redemoinhos, Último Ciclo & A Conquista da Boss Key!',
        paragraphs: [
          'Desça pelo buraco aberto atrás do baú do *Longshot* direto para o turbulento **Rio de Redemoinhos (`B1`)**! Calce as *Iron Boots* para caminhar pelo fundo desviando dos vórtices que sugam Link (ou puxe-se pelos alvos nas paredes com o *Longshot*), suba no patamar seco diante da grade fechada, dispare uma flecha no **Olho Dourado** do outro lado e **use imediatamente o Longshot no baú lá dentro** para atravessar a grade antes que ela se feche, pegando a **Small Key #5**!',
          'Siga o túnel de saída de volta ao salão principal e execute um rápido **segundo giro pelos níveis da água** usando todo o alcance do seu novo **Longshot**:',
        ],
        bullets: [
          '**1. Baixe a água ao Nível Baixo** (flutuando pelo túnel leste da *Ruto* até o `3F` Leste e tocando *Zelda’s Lullaby*): desça ao **Corredor Norte do `1F`**, atravesse os espinhos com o **Longshot**, atire no cristal para abrir o portão e entre na **Sala das Pedras Rolantes**. Nade pelo canal direito, empurre/puxe o bloco submerso na saleta lateral até encaixar no botão, e pegue a **Small Key #6** (última chave!) na alcova esquerda!',
          '**2. Suba a água ao Nível Médio** (entrando na *Torre Central* e tocando *Zelda’s Lullaby*): saia para o **Corredor Oeste do `2F`** e destranque a porta inferior oeste (`Small Key #5`, aquela atrás da grade com olho dourado/ferrões!). Puxe-se sobre o bloco móvel desviando das lâminas laterais, acerte o cristal, destranque a última porta (`Small Key #6`), atravesse o rio de pedregulhos rolantes e *Tektites*, exploda a parede rachada à direita para empurrar o bloco por trás até cair sobre o interruptor submerso e suba pelo gêiser recém-aberto para conquistar a **Boss Key**!',
        ],
        callouts: [
          {
            type: 'on-the-way',
            title: 'No Caminho (100%) — As 4 Skulltulas do Longshot (5/5 no Templo!)',
            body: 'Com o **Longshot** equipado, você alcança facilmente as 4 *Gold Skulltulas* restantes do *Water Temple*: (1) `gs-076` na parede esquerda logo na entrada do *Rio de Redemoinhos*; (2) `gs-077` atrás da grade de ferro da cachoeira na *Sala das Pedras Rolantes* (`1F` Norte); (3) `gs-074` bem no topo interno das vigas da *Torre Central*; e (4) `gs-075` na parede rochosa alta do *Abismo das Plataformas Móveis* (`3F` Oeste)!',
            linkedCheckIds: ['gs-074', 'gs-075', 'gs-076', 'gs-077'],
          },
        ],
      },
      {
        id: 'ch11-sec-07',
        stepNumber: 7,
        heading: 'A Rampa das Lâminas Deslizantes & O Covil de Morpha',
        paragraphs: [
          'Volte uma última vez ao **Brasão Oeste (`2F` → jato ao `3F`)** e toque a **Zelda’s Lullaby** para devolver a água ao **Nível Alto (`3F`)**! Nade até o patamar norte do `3F` e dispare o **Longshot** na estátua de dragão diante da íngreme **Rampa das Lâminas**.',
          'Quebre os potes na base para estocar corações ou fadas, alinhe Link **exatamente pelo centro da rampa** (nunca pise nas faixas azuis laterais escorregadias!), espere as três lâminas horizontais se cruzarem e corra sem parar rumo ao topo para destrancar a **Boss Door** e encarar a ameba aquática **Morpha**!',
        ],
      },
      {
        id: 'ch11-sec-08',
        stepNumber: 8,
        heading: 'Lake Hylia Restaurado & As Fire Arrows no Sol Nascente!',
        paragraphs: [
          'Destruído o núcleo de *Morpha*, **Princess Ruto** desperta na *Chamber of Sages* como a Sábia da Água (prometendo seu amor eterno, mas deixando as formalidades para depois!) e entrega o **Water Medallion**. Em uma das cenas mais belas do Nintendo 64, as águas cristalinas voltam a encher **Lake Hylia** até as margens sob o olhar atento de *Sheik*!',
          '**Conquista Imediata das Fire Arrows**: Não saia da ilhota das duas colunas! Pise sobre a **placa de pedra quadrada** diante da árvore seca (cuja inscrição diz: *"When water fills the lake, shoot for the morning light"*). Toque a *Sun’s Song* caso já tenha passado do amanhecer e, assim que o **sol despontar no horizonte leste**, aponte o **Fairy Bow** bem no centro do disco solar e dispare uma flecha! Uma estrela cadente cairá na pequena ilha em frente — nade até lá para empunhar as flamejantes **Fire Arrows**!',
        ],
        callouts: [
          {
            type: 'on-the-way',
            title: 'No Caminho (100%) — Golden Scale, Laboratório & Segredos de Lake Hylia!',
            body: 'Com *Lake Hylia* cheio e o *Longshot* em mãos, feche o pacote aquático 100%: (1) entre no **Fishing Pond** e pesque um tucunaré gigante de **15 libras ou mais** perto do tronco submerso central para ganhar a **Golden Scale** (`up-12`); (2) mergulhe até tocar o fundo da piscina do **Lakeside Laboratory** com a *Golden Scale* (`[BTN:A]`, sem *Iron Boots*!) e fale com o cientista para ganhar o `hp-31`, depois calce as *Iron Boots* lá dentro e quebre o caixote do fundo rolando para `gs-058`; (3) suba ao teto do laboratório pela folha do *Magic Bean* (ou chamando *Pierre*!) para o `hp-30`; (4) à noite, dispare o *Longshot* no galho mais alto da árvore seca da ilha central para `gs-059`; e (5) exploda uma bomba junto à árvore solitária no canto noroeste de *Hyrule Field* (antes da ponte de *Kakariko*) e mergulhe com as *Iron Boots* para comprar/pegar o `hp-08`!',
            linkedCheckIds: ['up-12', 'hp-30', 'hp-31', 'hp-08', 'gs-058', 'gs-059'],
          },
        ],
      },
    ],
    boss: {
      name: 'Morpha',
      title: 'Giant Aquatic Amoeba',
      recommendedGear: [
        'Longshot (essencial para puxar o núcleo!)',
        'Master Sword',
        'Kokiri Boots (mantenha agilidade máxima fora d’água!)',
      ],
      overview:
        'O parasita que secou *Lake Hylia* controla a própria água da piscina como tentáculos constritores gigantescos capazes de arremessar Link contra os espinhos da parede — mas uma tática clássica de posicionamento transforma esse monstro em presa fácil!',
      sealedWeaknessAndTactics: [
        '**O Segredo do Canto da Sala (Imunidade Quase Total!)**: Esqueça as quatro plataformas quadradas centrais, onde dois tentáculos podem cercar e agarrar Link causando 3 corações de dano! Assim que a luta começar, corra para **qualquer um dos 4 cantos externos** da passarela de pedra (cuidando apenas para não encostar nos espinhos da borda): a essa distância máxima, os tentáculos de água de *Morpha* não conseguem alcançar você!',
        '**Puxão de Longshot + Encurralamento**: Segure `[BTN:Z]` para travar a mira no **núcleo vermelho pulsante** dentro da água. No momento em que ele subir por um tentáculo ou boiar perto da borda, dispare o **Longshot** para arrancá-lo da piscina direto para o piso seco!',
        '**Trava no Canto com Cortes Rápidos**: Enquanto o núcleo vermelho quica desesperado tentando voltar à água, posicione Link entre ele e a piscina, prensando-o contra o canto dos espinhos com uma saraivada de cortes horizontais (`[BTN:B]`), *Jump Attacks* (`[BTN:Z] + [BTN:A]`) ou estocadas agachadas (`[BTN:R] + [BTN:B]`) — em dois puxões bem encaixados, *Morpha* evapora sem tocar em você!',
      ],
    },
  },

  // =========================================================================
  // CAPÍTULO 12 — BOTTOM OF THE WELL, BIGGORON'S SWORD & SHADOW TEMPLE
  // =========================================================================
  {
    slug: 'ch-12-shadow-temple',
    chapterNumber: 12,
    pageRange: 'Págs. 108–119',
    era: 'Adult',
    title: "Bottom of the Well, Biggoron's Sword & Shadow Temple",
    subtitle: 'A Verdade Oculta sob Kakariko & A Travessia do Barco Fantasma',
    bannerImage: './images/banner-shadow-spirit.jpg',
    relic: {
      name: 'Shadow Medallion',
      icon: 'shadow-medallion',
    },
    summaryChecklistLabel:
      'Detonado Completo: Nocturne of Shadow, Lens of Truth, Biggoron’s Sword, Hover Boots, Barco Fantasma & Bongo Bongo',
    keyItems: [
      'Nocturne of Shadow',
      'Lens of Truth',
      "Biggoron's Sword",
      'Hover Boots',
      'Small Keys (x5)',
      'Dungeon Map',
      'Compass',
      'Boss Key',
      'Shadow Medallion',
    ],
    introDropCap:
      'Com os medalhões da Floresta, do Fogo e da Água pulsando em sua bolsa, retorne a *Kakariko Village* e prepare-se para uma das cenas mais sombrias do jogo: chamas engolem os telhados da vila enquanto uma abominação invisível explode as tábuas do velho poço, lançando *Sheik* e Link pelos ares antes de fugir rumo às criptas proibidas atrás do cemitério! Para enxergar um inimigo que não tem forma aos olhos mortais, precisaremos viajar sete anos ao passado, secar o fundo fétido do poço em busca da lendária *Lens of Truth*, forjar a indestrutível *Biggoron’s Sword* no topo da montanha e embarcar no Barco Fantasma rumo às entranhas do *Shadow Temple*!',
    tacticalMap: {
      title: 'Planta Tática — Poço de Kakariko & Shadow Temple (B1–B4)',
      subtitle: 'Da Lens of Truth no passado até o tambor subterrâneo de Bongo Bongo',
      theme: 'shadow',
      zones: [
        { label: 'Kakariko & Bottom of the Well', x: 10, y: 12, w: 26, h: 18, shape: 'octagon' },
        { label: 'B1 Paredes Falsas & Hover Boots', x: 42, y: 12, w: 46, h: 16, shape: 'rect' },
        { label: 'B2 Guilhotinas & Ceifadores', x: 54, y: 36, w: 34, h: 18, shape: 'rect' },
        { label: 'B3 Espinhos & Túnel de Vento', x: 12, y: 38, w: 34, h: 20, shape: 'rect' },
        { label: 'B4 Cais do Barco Fantasma', x: 14, y: 66, w: 40, h: 18, shape: 'ellipse' },
        { label: 'B4 Estátua & Tambor (Boss)', x: 60, y: 64, w: 28, h: 22, shape: 'octagon' },
      ],
      connections: [
        { from: 1, to: 2, dashed: true },
        { from: 1, to: 3 },
        { from: 3, to: 4 },
        { from: 4, to: 5 },
        { from: 5, to: 6 },
        { from: 6, to: 7 },
        { from: 7, to: 8 },
      ],
      nodes: [
        { id: 1, x: 20, y: 21, label: '1. Poço (Lens of Truth)', kind: 'item' },
        { id: 2, x: 32, y: 21, label: "2. Biggoron's Sword!", kind: 'secret' },
        { id: 3, x: 65, y: 20, label: '3. Entrada & Hover Boots', kind: 'item' },
        { id: 4, x: 71, y: 45, label: '4. B2 Beamos & Guilhotinas', kind: 'puzzle' },
        { id: 5, x: 29, y: 48, label: '5. B3 Espinhos & Ventiladores', kind: 'key' },
        { id: 6, x: 34, y: 75, label: '6. B4 Barco Fantasma', kind: 'puzzle' },
        { id: 7, x: 68, y: 71, label: '7. Labirinto Invisível & Boss Key', kind: 'key' },
        { id: 8, x: 80, y: 79, label: '8. Estátua Explosiva & Bongo Bongo', kind: 'boss' },
      ],
    },
    sections: [
      {
        id: 'ch12-sec-01',
        stepNumber: 1,
        heading: 'Nocturne of Shadow & Drenando o Bottom of the Well no Passado!',
        paragraphs: [
          'Ao entrar em **Kakariko Village** portando os três primeiros medalhões elementais, o demônio das sombras escapa do poço e **Impa** corre sozinha para selá-lo no templo. Assim que recobrar os sentidos, **Sheik** ensina a sombria **Nocturne of Shadow** (`[BTN:C-Left] [BTN:C-Right] [BTN:C-Right] [BTN:A] [BTN:C-Left] [BTN:C-Right] [BTN:C-Down]`). Ainda **não** vá ao templo sem antes buscar o Olho da Verdade!',
          'Toque o *Prelude of Light* para voltar ao *Temple of Time*, devolva a *Master Sword* ao pedestal para tornar-se **Child Link** e corra até o **Kakariko Windmill**! Diante do músico *Guru-Guru*, toque a **Song of Storms** (`[BTN:A] [BTN:C-Down] [BTN:C-Up]`): o moinho dispara em rotação frenética e **seca completamente o poço da vila**! Desça a escada no fundo seco para entrar na minidungeon **Bottom of the Well**.',
          'Rota Relâmpago para a **Lens of Truth**: rasteje pelo buraco inicial, derrote a *Big Skulltula* e **atravesse direto a parede pintada ao fundo — ela é uma ilusão!** No corredor circular, siga até o topo norte diante da estátua jorrando água verde e toque a **Zelda’s Lullaby** sobre o Brasão da Triforce para secar os canais! Volte imediatamente à frente sul do anel, pule na vala seca recém-drenada e rasteje pelo buraco até a cova macabra do subchefe **Dead Hand**!',
          '**Como Vencer Dead Hand**: Caminhe perto de um dos braços brancos compridos que brotam do chão e **deixe que ele agarre Link** de propósito — isso atrai o grotesco corpo de *Dead Hand* para perto! Sacuda `[BTN:Stick]` e aperte `[BTN:A]`/`[BTN:B]` rapidamente para se soltar e, quando o monstro **abaixar a cabeça gigante para morder**, desfira um **Jump Attack com Deku Stick** (`[BTN:Z] + [BTN:A]`, que causa o quadruplo do corte normal da *Kokiri Sword*!) ou cortes repetidos de espada na cara dele! Abra o baú que aparece para conquistar a reveladora **Lens of Truth**!',
        ],
        callouts: [
          {
            type: 'on-the-way',
            title: 'No Caminho (100%) — As 3 Skulltulas do Poço, Cofres do Market & 50 Tokens!',
            body: 'Antes de sair do *Bottom of the Well*, ative sua nova **Lens of Truth** para catar 3 *Small Keys* (uma na urna da ala oeste dos caixões acendendo tocha, uma atrás de parede falsa sul/central e uma nos potes) e abrir as duas portas trancadas centrais mais a jaula do *Like Like* a nordeste para fechar `gs-078`, `gs-079` e `gs-080`! E já que você está como *Child Link* com a *Lens of Truth*: (1) passe à noite na **Treasure Chest Shop** do *Market* e enxergue através dos baús para vencer na primeira tentativa o **Piece of Heart #06** (`hp-06`); (2) toque a *Song of Storms* ao lado da árvore na subida do *Hyrule Castle* e exploda as paredes da gruta para `gs-016`; e (3) confira a *House of Skulltula* em *Kakariko* caso já tenha batido **50 Tokens** para embolsar o `hp-12`!',
            linkedCheckIds: ['song-11', 'gs-078', 'gs-079', 'gs-080', 'hp-06', 'gs-016', 'hp-12'],
          },
        ],
      },
      {
        id: 'ch12-sec-02',
        stepNumber: 2,
        heading: 'Janela Perfeita — Forjando a Lendária Biggoron’s Sword!',
        paragraphs: [
          'De volta à era de **Adult Link**, faça uma pausa gloriosa de 15 minutos antes do *Shadow Temple*: você já tem *Epona*, *Longshot*, *King Zora* descongelado e a trilha da *Death Mountain* livre de rochas flamejantes — ou seja, **todas as estradas de Hyrule estão abertas** para concluir a sequência de trocas da **Biggoron’s Sword**, a espada gigante de duas mãos que causa **o dobro do dano da Master Sword** e jamais quebra!',
          'Regra absoluta nas três entregas com cronômetro na tela: **PROIBIDO tocar Warp Songs da Ocarina**, ou os ingredientes estragam na hora! Use sempre **Epona** para cruzar *Hyrule Field* a toda velocidade:',
        ],
        bullets: [
          '**Passos 3 a 5 (`Cojiro` → `Odd Mushroom` → `Odd Potion` → `Poacher’s Saw`)**: Leve o galo azul *Cojiro* (obtido em *Kakariko* no Cap. 8) até a primeira sala à **esquerda** de *Lost Woods* e acorde **Grog**; corra em **3 minutos** com *Epona* até *Kakariko*, atravesse a *Potion Shop* pelos fundos (ou puxe-se ao telhado com *Hookshot*) para entregar o cogumelo à **Granny** pela *Odd Potion*; volte ao tronco de *Grog* em *Lost Woods* e fale com a garotinha Kokiri para ganhar a **Poacher’s Saw**!',
          '**Passos 6 e 7 (`Broken Goron’s Sword` → `Prescription`)**: Salte a ponte quebrada de *Gerudo Valley* a oeste com *Epona* (ou *Longshot*) e entregue a serra ao mestre carpinteiro **Mutoh** pela *Broken Goron’s Sword*; suba ao cume da *Death Mountain Trail* (fora da cratera) e mostre a lâmina ao colossal **Biggoron** para receber a **Prescription**!',
          '**Passos 8 a 11 (`Eyeball Frog` → `Eye Drops` → `Biggoron’s Sword`!)**: Mostre a receita ao **King Zora** em *Zora’s Domain* e corra em **3 minutos** por *Zora’s River* + *Epona* até o cientista do *Lakeside Laboratory* em *Lake Hylia*; receba o **World’s Finest Eye Drops** e dispare na corrida final de **4 minutos** (*Epona* por *Hyrule Field* → *Kakariko* → escale *Death Mountain Trail*!) até o **Biggoron**! Com o **Claim Check** em mãos, toque a **Sun’s Song 6 vezes seguidas** ali mesmo para avançar três dias e erga a indestrutível **Biggoron’s Sword**!',
        ],
        callouts: [
          {
            type: 'on-the-way',
            title: 'No Caminho (100%) — Os 9 Passos Finais da Biggoron’s Sword',
            body: 'Concluir do *Odd Mushroom* (`bs-03`) até a entrega do *Claim Check* (`bs-11`) coloca em suas mãos a arma corpo a corpo mais devastadora de *Ocarina of Time* — você vai sentir a diferença brutal já contra os *Dead Hands*, *Stalfos* e *Bongo Bongo* no *Shadow Temple*!',
            linkedCheckIds: [
              'bs-03',
              'bs-04',
              'bs-05',
              'bs-06',
              'bs-07',
              'bs-08',
              'bs-09',
              'bs-10',
              'bs-11',
            ],
          },
        ],
      },
      {
        id: 'ch12-sec-03',
        stepNumber: 3,
        heading: 'Abrindo o Shadow Temple, Paredes Falsas & As Hover Boots (`B1`)',
        paragraphs: [
          'Toque a **Nocturne of Shadow** para se teletransportar ao patamar alto nos fundos do *Graveyard*. Desça a escadaria até a câmara circular cercada por **24 tochas apagadas**: suba no pedestal central de pedra e conjure **Din’s Fire** (`up-02`)! Uma única onda de chamas acende todas as 24 tochas simultaneamente, abrindo o portão de pedra do **Shadow Temple**!',
          'No corredor inicial (`B1`), use o *Longshot* para cruzar o abismo sobre o alvo e **caminhe direto através do rosto demoníaco pintado na parede — é uma ilusão!** Você chega ao salão da **Estátua de Pássaro Falante**. Ligue e desligue rapidamente a **Lens of Truth** (um toque rápido consome quase zero de magia!): antes de mexer na estátua, explore o labirinto de paredes falsas ao redor deste andar!',
        ],
        bullets: [
          '**Dungeon Map & Compass**: Atravesse as paredes ilusórias a oeste/norte (guiando-se pela *Lens of Truth* no minimapa!) para derrotar o *ReDead* e os *Keese* pelo **Dungeon Map**, e elimine os dois *Gibdos* (toque *Sun’s Song* para congelá-los!) na câmara sul pela **Compass**.',
          '**Conquista das Hover Boots**: Exploda a parede rachada a leste ou atravesse a parede falsa sudeste do labirinto até a arena circular de ossos do **Dead Hand** adulto! Com a *Biggoron’s Sword* (ou *Master Sword*), três sequências de *Jump Attack* quando ele abaixar o pescoço liquidam a fera, revelando o baú das **Hover Boots** (botas aladas que permitem correr no ar por quase dois segundos antes de cair!).',
          '**Enigma das Caveiras**: Volte à estátua de pássaro central e ligue a *Lens of Truth*: de todas as caveiras espetadas ao redor, **apenas UMA permanece visível** (a caveira verdadeira!). Empurre a alavanca da estátua até o **bico do pássaro apontar exatamente para essa caveira verdadeira**, destrancando a grade do outro lado do abismo!',
        ],
        callouts: [
          {
            type: 'puzzle-seal',
            title: 'Selo de Magia — O Toque Fantasma da Lens of Truth!',
            body: 'Você não precisa deixar a *Lens of Truth* ligada o tempo inteiro drenando sua barra verde! Dar apenas **dois toques rápidos no botão C** (liga/desliga em meio segundo) revela todas as plataformas e paredes falsas da sala sem gastar praticamente nenhum ponto de magia!',
          },
        ],
      },
      {
        id: 'ch12-sec-04',
        stepNumber: 4,
        heading: 'Descida a `B2` — Lâminas Invisíveis, Espinhos Cadentes & Guilhotinas!',
        paragraphs: [
          'Calce as **Hover Boots** no menu `[BTN:Start]`, pegue embalo diante da estátua do pássaro e **corra pelo vazio direto para dentro da bocarra gigante** do outro lado do abismo! Desça a rampa até a encruzilhada guardada por um olho laser **Beamos**: espere o feixe girar e arremesse uma **Bomb** para explodi-lo.',
          'Ative a *Lens of Truth* para enxergar duas passagens falsas antes de prosseguir:',
        ],
        bullets: [
          '**Sala da Foice Giratória Invisível (`Small Key #1`)**: Atravesse a parede falsa **leste**! Com a *Lens of Truth* ativa para ver a lâmina ceifadora invisível no centro da sala (ou mantendo o escudo baixo agachado), colete as **5 Silver Rupees** nos cantos e abra a porta da alcova para pegar a **Small Key #1**.',
          '**Cela dos Espinhos Cadentes (`Small Key #2`)**: Atravesse a parede falsa **sul/sudeste**! Ligue a *Lens of Truth* para descobrir um **bloco de pedra escondido** dentro do nicho lateral da parede: puxe-o para fora e empurre-o pelo trilho central — o bloco funciona como guarda-chuva impedindo que as duas prensas de espinhos esmaguem Link! Empurre até o fim, suba no topo do bloco quando a prensa levantar e salte para a alcova do botão que faz surgir a **Small Key #2**!',
          '**A Caverna das Guilhotinas**: Volte ao *Beamos*, exploda a parede **norte** com uma *Bomb*, destranque a porta (`Small Key #1`) e desça a longa rampa até a gigantesca **Caverna das Guilhotinas**! Passe sob cada lâmina pendular logo após ela subir, derrote o **Stalfos** na plataforma suspensa central e ative a *Lens of Truth* na beirada leste!',
        ],
        callouts: [
          {
            type: 'on-the-way',
            title: 'No Caminho (100%) — As 2 Primeiras Skulltulas do Shadow Temple',
            body: 'Nessas duas salas de chaves moram duas *Gold Skulltulas*: `gs-081` na parede da sala da foice invisível e `gs-082` dentro de uma das celas abertas na sala das prensas de espinhos cadentes!',
            linkedCheckIds: ['gs-081', 'gs-082'],
          },
        ],
      },
      {
        id: 'ch12-sec-05',
        stepNumber: 5,
        heading: 'Espinhos Invisíveis, Crânio Flamejante & O Corredor de Vento (`B3`)',
        paragraphs: [
          'Na beirada leste da *Caverna das Guilhotinas*, use as *Hover Boots* + *Lens of Truth* para saltar na **plataforma flutuante invisível** até a porta leste! Na sala seguinte, desvie dos **espinhos invisíveis no chão** com a *Lens of Truth*, congele os *ReDeads* com a *Sun’s Song* e colete as **5 Silver Rupees** (usando o *Longshot* para puxar as moedas suspensas no ar!) para abrir a câmara do **Crânio Gigante Flamejante**: suba na borda lateral e **jogue uma Bomb dentro do topo aberto do crânio** para explodi-lo e revelar a **Small Key #3**!',
          'Volte às plataformas invisíveis da *Caverna das Guilhotinas* e siga agora para a porta trancada **norte** (`Small Key #2`). Na sala dos *Keese* e foice invisível (`B3`), use o **Longshot** no alvo do teto e nas paredes para juntar as **5 Silver Rupees** e suba para o temido **Corredor dos Ventiladores Gigantes**!',
          '**Tática das Duas Botas no Vento**: Alterne com precisão! Calce as **Iron Boots** para caminhar pesadamente sem ser empurrado pelas rajadas laterais, e troque para as **Hover Boots** nos momentos em que os ventiladores frontais desligam para correr sobre os abismos! No final do túnel, olhe para a parede esquerda com a **Lens of Truth**: há uma **porta secreta invisível** do outro lado do precipício! Calce as *Hover Boots*, fique de costas para o último ventilador gigante e deixe o jato de vento soprar Link planando direto para dentro da passagem oculta!',
        ],
      },
      {
        id: 'ch12-sec-06',
        stepNumber: 6,
        heading: 'O Cais Subterrâneo & O Embarque no Barco Fantasma (`B4`)',
        paragraphs: [
          'Logo após a passagem de vento, congele e derrote os dois *Gibdos*; antes de sair, plante uma **Bomb** no **monte de entulho no canto esquerdo** e ligue a *Lens of Truth* para enxergar o baú invisível contendo a **Small Key #4**!',
          'Destranque a porta seguinte (`Small Key #3`) para emergir no monumental **Cais do Barco Fantasma**! Puxe o grande bloco gravado da alcova esquerda e empurre-o ao longo do trilho até encostar na escada quebrada à direita; suba pelo bloco, escale até a plataforma suspensa sobre a proa da embarcação e salte para o convés!',
          'Posicione-se sobre o **Brasão da Triforce** no bico do navio e toque a **Zelda’s Lullaby** (`[BTN:C-Left] [BTN:C-Up] [BTN:C-Right]`): as velas negras se enchem de vento espectral e o **Barco Fantasma** desliza silenciosamente pelo rio dos mortos! Na metade da travessia, **dois Stalfos** saltam no convés — derrote-os rapidamente (ou prepare-se para pular!) e, assim que a música acelerar e Navi gritar que o navio vai naufragar, **salte imediatamente para o cais de pedra à esquerda** antes que o barco despenque no abismo!',
        ],
        callouts: [
          {
            type: 'on-the-way',
            title: 'No Caminho (100%) — As Últimas 3 Skulltulas do Shadow Temple!',
            body: 'Feche 5/5 no *Shadow Temple* ao longo desta travessia: (1) `gs-083` atrás do *Crânio Gigante Flamejante* onde pegamos a 3ª chave; (2) `gs-084` antes de zarpar no *Barco Fantasma* — toque a **Scarecrow’s Song** na passarela alta acima da escada para chamar *Pierre* na viga distante e puxe-se com o *Longshot*; e (3) `gs-085` atrás da fileira de **Três Crânios Giratórios** na sala oeste do labirinto logo após desembarcar do navio!',
            linkedCheckIds: ['gs-083', 'gs-084', 'gs-085'],
          },
        ],
      },
      {
        id: 'ch12-sec-07',
        stepNumber: 7,
        heading: 'Labirinto Invisível, Paredes de Madeira & A Boss Key!',
        paragraphs: [
          'Do píer onde você saltou do barco, entre na porta sul para encarar o **Labirinto de Paredes Invisíveis**! Mantenha a **Lens of Truth** piscando para enxergar o traçado translúcido das divisórias e vigiar os *Floormasters* furtivos:',
        ],
        bullets: [
          '**Porta Norte (Paredes de Espinhos de Madeira → Boss Key!)**: Assim que entrar, duas enormes paredes de madeira cravadas de espinhos começam a se fechar para esmagar Link! Não entre em pânico: pare no meio da sala e conjure **Din’s Fire** (`up-02`) na hora — o fogo reduz ambas as paredes de madeira a cinzas instantaneamente! Elimine o *ReDead* e abra os dois baús para conquistar a **Boss Key**!',
          '**Porta Leste (Floormaster Invisível → Small Key #5)**: Ligue a *Lens of Truth* para enxergar o **Floormaster invisível** no canto da sala, destrua-o mais suas três mãozinhas com um *Spin Attack* da *Biggoron’s Sword* e pegue a quinta e última chave, **Small Key #5**!',
        ],
      },
      {
        id: 'ch12-sec-08',
        stepNumber: 8,
        heading: 'Derrubando a Estátua de Pássaro & O Tambor de Bongo Bongo!',
        paragraphs: [
          'Volte ao píer aberto do cânion subterrâneo e olhe para a margem oposta: ao pé de uma **imensa Estátua de Pássaro de Pedra**, crescem várias **Bomb Flowers**! Saque o **Fairy Bow**, mire com precisão em uma das *Bomb Flowers* do outro lado do abismo e dispare uma flecha (ou uma *Fire Arrow*) — a explosão em cadeia derruba a estátua colossal sobre o precipício, formando uma ponte perfeita!',
          'Atravesse por cima da estátua caída, destranque a última porta (`Small Key #5`) e equipe **Lens of Truth + Hover Boots**: salte de bloco invisível em bloco invisível sobre o vazio negro até a **Boss Door**! Pule pelo longo poço vertical até aterrissar sobre a pele esticada de um tambor gigante nas trevas, onde aguarda **Bongo Bongo**! Com a vitória, sua leal protetora **Impa** desperta como a Sábia das Sombras e entrega o **Shadow Medallion**!',
        ],
      },
    ],
    boss: {
      name: 'Bongo Bongo',
      title: 'Phantom Shadow Beast',
      recommendedGear: [
        'Fairy Bow (indispensável para atordoar mãos e olho!)',
        'Lens of Truth (revela o núcleo invisível!)',
        "Biggoron's Sword ou Master Sword",
        'Kokiri Boots (melhor tração!) ou Hover Boots',
      ],
      overview:
        'A criatura monstruosa que escapou do poço de *Kakariko* bate um ritmo hipnótico sobre um colossal tambor suspenso no ácido: cada batida das duas mãos gigantes faz Link quicar no ar enquanto a cabeça ciclópica permanece invisível nas sombras!',
      sealedWeaknessAndTactics: [
        '**Dica das Botas Antes do Combate**: Retire as *Hover Boots* e volte para as **Kokiri Boots** normais! Embora as *Hover Boots* amorteçam levemente o quique do tambor, elas fazem Link derrapar como sabão na hora de correr até o olho atordoado.',
        '**Passo 1 — Crave Flechas nas Duas Mãos**: Trave `[BTN:Z]` na **primeira mão gigante** e dispare uma flecha rápida com o **Fairy Bow** — ela fica azul e paralisada! Troque imediatamente a mira `[BTN:Z]` para a **segunda mão** e acerte outra flecha antes que ela feche o punho ou varra o tambor!',
        '**Passo 2 — Lens of Truth + Tiro na Córnea!**: Com as duas mãos azuis batendo tontas na borda, **ligue a Lens of Truth** na hora: o olho vermelho aberto de *Bongo Bongo* vem voando em investida direta contra você! Arme o **Fairy Bow** e dispare uma flecha **bem no centro do olho aberto** antes que ele atropele Link!',
        '**Passo 3 — Desligue a Lente e Esmague!**: Assim que o monstro desabar atordoado no couro do tambor, desligue a *Lens of Truth* para poupar magia, corra até o olho caído e descarregue **Jump Attacks** (`[BTN:Z] + [BTN:A]`) seguidos de estocadas rápidas — com a **Biggoron’s Sword**, apenas **duas rodadas** aniquilam o demônio das sombras! (Acabaram as flechas no meio da luta? Carregue um *Spin Attack* quando ele vier de olho aberto para atordoá-lo na espada!)',
      ],
    },
  },

  // =========================================================================
  // CAPÍTULO 13 — GERUDO'S FORTRESS, HAUNTED WASTELAND & SPIRIT TEMPLE
  // =========================================================================
  {
    slug: 'ch-13-spirit-temple',
    chapterNumber: 13,
    pageRange: 'Págs. 120–131',
    era: 'Adult',
    title: "Gerudo's Fortress, Haunted Wasteland & Spirit Temple",
    subtitle: 'Ladras do Deserto, Duas Eras no Tempo & A Deusa da Areia',
    bannerImage: './images/banner-shadow-spirit.jpg',
    relic: {
      name: 'Spirit Medallion',
      icon: 'spirit-medallion',
    },
    summaryChecklistLabel:
      'Detonado em Duas Eras: Gerudo Card, Wasteland, Requiem of Spirit, Silver Gauntlets, Mirror Shield & Twinrova',
    keyItems: [
      'Gerudo Membership Card',
      'Requiem of Spirit',
      "Nayru's Love",
      'Small Keys (x5)',
      'Silver Gauntlets',
      'Mirror Shield',
      'Dungeon Map & Compass',
      'Boss Key',
      'Spirit Medallion',
    ],
    introDropCap:
      'Sob o sol escaldante do extremo oeste, além do abismo vertiginoso de *Gerudo Valley*, ergue-se a cidadela das guerreiras ladras que juraram lealdade a *Ganondorf* — e mais adiante, oculta por uma tempestade eterna de areia, repousa a colossal estátua da Deusa da Areia: o *Spirit Temple*. Prepare sua *Ocarina of Time*, pois esta é a masmorra mais engenhosa de toda a jornada! Esculpido para desafiar o próprio fluxo do tempo, metade do templo só pode ser desbravada pelo ágil *Child Link*, abrindo no passado o caminho e as manoplas prateadas que *Adult Link* usará sete anos no futuro para refletir a luz do sol nas profundezas da rocha!',
    tacticalMap: {
      title: 'Planta Tática — Deserto & Spirit Temple (Child + Adult)',
      subtitle: 'Da Fortaleza Gerudo ao templo dividido entre Infância (Oeste) e Futuro (Leste)',
      theme: 'desert',
      zones: [
        { label: "Gerudo's Fortress & Wasteland", x: 10, y: 72, w: 34, h: 16, shape: 'rect' },
        { label: 'Desert Colossus (Oásis)', x: 50, y: 72, w: 38, h: 16, shape: 'ellipse' },
        { label: 'Ala Oeste — Child Link', x: 10, y: 38, w: 26, h: 26, shape: 'rect' },
        { label: 'Salão da Deusa Central', x: 38, y: 34, w: 26, h: 30, shape: 'octagon' },
        { label: 'Ala Leste — Adult Link', x: 66, y: 38, w: 24, h: 26, shape: 'rect' },
        { label: '4F Espelhos & Twinrova', x: 34, y: 10, w: 36, h: 18, shape: 'octagon' },
      ],
      connections: [
        { from: 1, to: 2 },
        { from: 2, to: 3 },
        { from: 3, to: 4 },
        { from: 4, to: 5, dashed: true },
        { from: 5, to: 6 },
        { from: 6, to: 7 },
        { from: 7, to: 8 },
      ],
      nodes: [
        { id: 1, x: 19, y: 80, label: '1. Fortaleza (4 Carpinteiros)', kind: 'key' },
        { id: 2, x: 36, y: 80, label: '2. Wasteland (Poe Guia)', kind: 'puzzle' },
        { id: 3, x: 69, y: 80, label: '3. Colossus & Requiem', kind: 'start' },
        { id: 4, x: 23, y: 51, label: '4. Child: Silver Gauntlets', kind: 'item' },
        { id: 5, x: 78, y: 51, label: '5. Adult: Mirror Shield', kind: 'item' },
        { id: 6, x: 51, y: 50, label: '6. Luz Solar & Boss Key', kind: 'key' },
        { id: 7, x: 44, y: 19, label: '7. Rosto Solar & Nabooru', kind: 'puzzle' },
        { id: 8, x: 60, y: 19, label: '8. Santuário de Twinrova', kind: 'boss' },
      ],
    },
    sections: [
      {
        id: 'ch13-sec-01',
        stepNumber: 1,
        heading: 'Saltando Gerudo Valley & Resgatando os 4 Carpinteiros!',
        paragraphs: [
          'Chame **Epona** na entrada oeste de *Hyrule Field* e entre a todo galope em **Gerudo Valley**! As ladras derrubaram a ponte pênsil sobre o cânion, mas para sua égua isso é brincadeira: alinhe-se no centro das tábuas, queime duas cenouras com `[BTN:A]` e salte o precipício de ponta a ponta (se estiver a pé, o **Longshot** também alcança o pilar de madeira da margem oeste!).',
          'Suba até a imponente **Gerudo’s Fortress**. Se uma sentinela avistar Link, ela sopra o apito e tranca você na cela do topo (de onde basta usar o *Longshot* no parapeito de madeira da janela para escapar!). Seu objetivo é infiltrar-se pelas portas da cidadela, **nocauteando sentinelas de longe com uma flecha do Fairy Bow** (ou *Hookshot*), para libertar os **4 Carpinteiros** aprisionados — cada resgate convoca uma feroz guarda de elite armada com duas cimitarras!',
        ],
        bullets: [
          '**Como Vencer as Guardas Gerudo**: Segure `[BTN:Z]` e **jamais ataque de frente enquanto ela gira as lâminas**! Cuidado especial com o **salto alto seguido de corte vertical**: esse golpe ignora o escudo e joga Link direto na cadeia! Dê um mortal para trás (`[BTN:Z] + [BTN:Stick]` para trás + `[BTN:A]`) quando ela pular e contra-ataque com um **Jump Attack** ou crive-a de flechas à distância para pegar a chave de cada cela!',
          '**Rota Rápida dos 4 Carpinteiros**: **(1) Ichiro** está logo na primeira porta inferior à esquerda no térreo (`1F`); **(2) Jiro** fica subindo a rampa externa após a cela de *Ichiro* e entrando na cozinha do `2F` (use o *Longshot* nas vigas do teto acima do caldeirão de sopa!); **(3) Sabooro** aguarda saindo da cozinha para o terraço central e entrando na porta à esquerda/baixo; e **(4) Shiro** está escondido descendo da beirada norte do terraço superior para uma alcova isolada abaixo!',
          '**Livre Trânsito no Deserto**: Ao derrotar a quarta guarda, a subcomandante **Aveil** aparece impressionada com sua bravura e concede o **Gerudo Membership Card** — a partir de agora, todas as guerreiras saúdam Link como irmão de armas e os carpinteiros consertam definitivamente a ponte de *Gerudo Valley*!',
        ],
        callouts: [
          {
            type: 'on-the-way',
            title: 'No Caminho (100%) — Telhado, Horseback Archery, Ice Arrows & 4 Skulltulas!',
            body: 'A fortaleza esconde prêmios fantásticos! (1) Suba ao terraço mais alto da cidadela e chame *Pierre* (*Scarecrow’s Song*) ou plane com as *Hover Boots* da torre de vigia até o grande baú no telhado central para o `hp-34`; (2) cavalgue com *Epona* no campo leste de **Horseback Archery** (20 Rupees): marcar **1.000+ pontos** dá o `hp-35` e bater **1.500+ pontos** garante a **Biggest Quiver** (`up-11`, 50 flechas!); (3) mais tarde, depois de pegar as *Silver Gauntlets*, pague 10 Rupees no portão térreo para vencer o labirinto opcional **Gerudo Training Ground** e conquistar as **Ice Arrows** (`up-14` — dica de ouro: se levar 7 chaves ao salão central de portas trancadas, **abra sempre a trilha de portas da ESQUERDA**!); e (4) à noite, colete `gs-088` (atrás da tenda dos carpinteiros), `gs-089` (arco de pedra no vale), `gs-090` (parede alta leste da fortaleza) e `gs-091` (alvo norte do campo de arquearia)!',
            linkedCheckIds: [
              'hp-34',
              'hp-35',
              'up-11',
              'up-14',
              'gs-088',
              'gs-089',
              'gs-090',
              'gs-091',
            ],
          },
        ],
      },
      {
        id: 'ch13-sec-02',
        stepNumber: 2,
        heading: 'Atravessando a Tempestade — Haunted Wasteland!',
        paragraphs: [
          'Suba na torre do portão oeste de *Gerudo’s Fortress* e fale com a vigia para erguer a grade rumo à implacável **Haunted Wasteland**! Qualquer passo em falso na tempestade de areia devolve Link à entrada, então siga à risca as três etapas da travessia:',
        ],
        bullets: [
          '**1. O Rio de Areia Movediça**: Calce imediatamente as **Hover Boots** (ou mire o **Longshot** no caixote de madeira da margem oposta!) e cruze correndo sobre o tapete mortal de areia movediça.',
          '**2. A Trilha das Bandeiras**: **Nunca perca os mastros de vista!** Caminhe rigorosamente em linha reta de uma bandeira vermelha até a próxima, sem desviar, até avistar uma pequena **Construção de Pedra** no meio das dunas.',
          '**3. Seguindo o Poe Guia**: Suba no teto da construção de pedra e **ligue a Lens of Truth**! Um **Poe Guia** amistoso surgirá flutuando no ar: mantenha a *Lens of Truth* piscando e corra colado à cauda do fantasma através do vendaval (desviando dos *Leevers* que brotam da areia!) até desembocar a salvo sob o céu azul do **Desert Colossus**!',
        ],
        callouts: [
          {
            type: 'on-the-way',
            title: 'No Caminho (100%) — O Abrigo de Pedra da Wasteland',
            body: 'Antes de subir no teto da construção de pedra para seguir o *Poe Guia*, desça as escadas internas do abrigo e acerte a **Gold Skulltula #92** na parede com o *Longshot*!',
            linkedCheckIds: ['gs-092'],
          },
        ],
      },
      {
        id: 'ch13-sec-03',
        stepNumber: 3,
        heading: 'Desert Colossus, Requiem of Spirit & A Magia Nayru’s Love!',
        paragraphs: [
          'Diante de você ergue-se o monumental **Spirit Temple** esculpido na encosta do *Desert Colossus*! Entre rapidamente pela porta principal apenas para constatar que a ala esquerda exige rastejar por uma fenda minúscula e a ala direita é bloqueada por um rochedo pesado demais — e **saia imediatamente de volta para o deserto**!',
          'Uma tempestade de areia sopra sobre as mãos da estátua e **Sheik** aparece para ensinar a última melodia de teleporte da aventura: o grandioso **Requiem of Spirit** (`[BTN:A] [BTN:C-Down] [BTN:A] [BTN:C-Right] [BTN:C-Down] [BTN:A]`), capaz de transportar tanto *Adult Link* quanto *Child Link* direto para a porta do templo sem nunca mais precisar cruzar o deserto a pé!',
          'Antes de viajar ao passado, corra até o **paredão rochoso nordeste do Desert Colossus**, plante uma **Bomb** exatamente na parede rachada **entre duas palmeiras** e toque a *Zelda’s Lullaby* na fonte interna para receber da Grande Fada o feitiço **Nayru’s Love** (`up-05`) — um cristal azul invulnerável que anula 100% de dano físico!',
        ],
        callouts: [
          {
            type: 'on-the-way',
            title: 'No Caminho (100%) — Requiem, Nayru’s Love, Oásis & O 10º Magic Bean!',
            body: 'Limpe todo o *Desert Colossus* entre as duas viagens: (1) registre `song-10` e pegue `up-05` (*Nayru’s Love*); (2) ao sul, suba na pedra ao lado do oásis seco e toque a **Song of Storms** para encher o lago de fadas (à noite, pegue `gs-094` na palmeira do oásis!); (3) assim que voltar aqui como **Child Link** no próximo passo, solte insetos no solo fofo à esquerda da entrada do templo (`gs-093`) e plante o **décimo e último Magic Bean** (`mb-10`); e (4) ao retornar como *Adult Link*, suba nessa folha voadora para colher `gs-095` na colina rochosa e saltar sobre o grande arco central de pedra para conquistar o **Piece of Heart #36** (`hp-36`)!',
            linkedCheckIds: ['song-10', 'up-05', 'mb-10', 'hp-36', 'gs-093', 'gs-094', 'gs-095'],
          },
        ],
      },
      {
        id: 'ch13-sec-04',
        stepNumber: 4,
        heading: 'Parte I (Child Link) — Ala Oeste, Nabooru & As Silver Gauntlets!',
        paragraphs: [
          'Toque o *Prelude of Light* rumo ao *Temple of Time*, devolva a *Master Sword* ao pedestal para voltar a ser **Child Link** e toque o **Requiem of Spirit** para surgir no *Desert Colossus* sete anos no passado! (Não esqueça de plantar seu *Magic Bean #10* lá fora!). Entre no **Spirit Temple** e suba a escadaria esquerda para conhecer **Nabooru**, orgulhosa ladra solitária que se recusa a servir *Ganondorf*. Aceite buscar o tesouro do templo para ela e rasteje pelo túnel estreito que ela libera!',
        ],
        bullets: [
          '**Ponte da Grade & Small Key #1**: Derrote o *Armos* e os morcegos de fogo; olhe através da grade metálica ao norte e lance o **Boomerang** fazendo curva no **Cristal** para abaixar a ponte! Na sala seguinte, atravesse para o canto nordeste, dispare uma semente de *Slingshot* ou *Boomerang* no cristal para girar o fogo, ou atraia/exploda um **Bombchu** contra o **pedregulho rachado na parede alta** para deixar a luz do sol bater no sol do piso — pegue a **Small Key #1** no baú!',
          '**Poço de Escalada & Bloco do Sol (`Small Key #2`)**: Rasteje pelo túnel e destranque a porta (`Small Key #1`). Escale o alto muro cravado de aranhas até o `2F`, elimine os lagartos *Lizalfos* (ou reflita luz explodindo o teto!) e empurre o **Bloco com Emblema do Sol** para fora da sombra até encostar no **feixe de luz solar** perto da varanda! Na sala da estátua seguinte, acenda as duas tochas no pé da escada com *Din’s Fire* ou *Deku Sticks* para ganhar a **Small Key #2**.',
          '**Primeiro Duelo contra o Iron Knuckle!**: Suba a escadaria, destranque a porta (`Small Key #2`) e encare o intimidador cavaleiro **Iron Knuckle** sentado no trono! **Tática Letal**: um único golpe do machado gigante arranca **4 corações inteiros** e ignora o escudo! Aproxime-se um passo para provocar o golpe lento do cavaleiro, dê um **mortal para trás** (`[BTN:Z] + [BTN:Stick]` para trás + `[BTN:A]`) e salte imediatamente de volta com um **Jump Attack**! Na metade da vida, a armadura pesada se despedaça e ele passa a andar mais rápido — mantenha o ritmo *"provoca → mortal para trás → Jump Attack"* até derrubá-lo!',
          '**As Silver Gauntlets**: Saia pelo corredor atrás do trono direto na **Mão Direita externa do Desert Colossus**! Enquanto você assiste às bruxas *Koume* e *Kotake* sequestrarem *Nabooru*, abra o grande baú na palma de pedra para conquistar as reluzentes **Silver Gauntlets**!',
        ],
        callouts: [
          {
            type: 'on-the-way',
            title: 'No Caminho (100%) — As 3 Skulltulas de Child Link & Gruta de Zora’s Fountain!',
            body: 'Na metade infantil do templo, colete todas as 3 *Gold Skulltulas* com o *Boomerang*: (1) `gs-096` presa na própria grade metálica da primeira sala; (2) `gs-097` na parede oposta ao fosso depois de subir o muro de escalada; e (3) `gs-098` no alto da parede logo acima da porta trancada que leva ao *Iron Knuckle*! Além disso, assim que voltar a ser *Adult Link* usando as novas *Silver Gauntlets*, lembre-se de passar uma noite na entrada de *Zora’s Fountain* e erguer o pedregulho cinza gigante na direita para achar a caverna secreta da `gs-050`!',
            linkedCheckIds: ['gs-096', 'gs-097', 'gs-098', 'gs-050'],
          },
        ],
      },
      {
        id: 'ch13-sec-05',
        stepNumber: 5,
        heading: 'Parte II (Adult Link) — Ala Leste, Salão da Deusa & O Mirror Shield!',
        paragraphs: [
          'Volte ao *Temple of Time* (`Prelude of Light`), empunhe novamente a *Master Sword* como **Adult Link** — agora calçando as poderosas **Silver Gauntlets**! — e teleporte-se via **Requiem of Spirit** de volta ao *Spirit Temple*. Suba os degraus da **direita** e empurre o gigantesco **bloco cinza prateado** até cair no fosso, liberando toda a ala adulta!',
        ],
        bullets: [
          '**Compass & Small Key #3**: Atire no cristal do teto para abrir as duas portas laterais. Na **esquerda**, toque a *Zelda’s Lullaby* no Brasão da Triforce e use o *Longshot* para alcançar o baú da **Compass** sobre o pilar central; na **direita**, esquive das pedras rolantes usando as *Hover Boots* para juntar as **5 Silver Rupees** (tocando a *Song of Time* na alcova do bloco azul!) e acender as tochas que abrem a porta da **Small Key #3**!',
          '**O Grandioso Salão da Estátua Central (`Dungeon Map` & `Small Key #4`)**: Destranque a porta oeste (`Small Key #3`), elimine o *Like Like* no corredor e adentre o colossal **Salão da Deusa da Areia**! Suba a escadaria até o patamar leste: toque a *Zelda’s Lullaby* sobre a mão direita da estátua para fazer surgir um baú na outra mão (ou acenda as tochas embaixo para o **Dungeon Map**!), puxe-se com o *Longshot* até o baú na palma para pegar uma chave ou empurre o bloco cinza das *Silver Gauntlets* no corredor superior sobre o botão enferrujado para destravar o elevador central e garantir a **Small Key #4**!',
          '**Múmias Anubis & O Segundo Iron Knuckle**: Suba a escadaria nordeste (`Small Key #4`). Na sala das sarcófagos flutuantes **Anubis**, não desperdice espada: elas copiam seus movimentos espelhados e só morrem para **fogo**! Dispare uma **Fire Arrow** em cada uma (ou conjure **Din’s Fire** / pise no botão de fogo quando elas cruzarem o círculo central!). Na sala seguinte com 4 estátuas *Armos*, acorde uma delas e deixe que ela pise no botão azul enquanto você corre pela porta aberta, derrote o **Iron Knuckle** branco no salão do trono leste e saia na **Mão Esquerda externa do Colosso** para conquistar o reluzente **Mirror Shield**!',
        ],
        callouts: [
          {
            type: 'on-the-way',
            title: 'No Caminho (100%) — As Últimas 2 Skulltulas (5/5 no Spirit Temple!)',
            body: 'Garanta as duas *Gold Skulltulas* adultas do templo: (1) `gs-099` atrás do bloco azul na sala das pedras rolantes e *Silver Rupees* (toque a *Song of Time*!); e (2) `gs-100` no nicho alto oeste do *Salão da Estátua Central* — pare na beirada oeste do `2F`/`3F`, toque a **Scarecrow’s Song** para invocar *Pierre* no balcão inacessível e puxe-se com o *Longshot*!',
            linkedCheckIds: ['gs-099', 'gs-100'],
          },
        ],
      },
      {
        id: 'ch13-sec-06',
        stepNumber: 6,
        heading: 'Enigmas de Luz Solar & A Armadilha da Boss Key!',
        paragraphs: [
          'Equipe o **Mirror Shield** no menu `[BTN:Start]` (adeus ao risco de ter seu escudo engolido por *Like Likes*!). Volte uma sala para dentro a partir da mão externa, posicione Link sob o feixe de luz solar e segure `[BTN:R]` + `[BTN:Stick]` para **refletir o raio de sol direto no Emblema do Sol** na parede direita — a porta abre para o baú da **Small Key #5** (última chave!).',
          'Volte ao corredor anterior e destranque a porta oeste (`Small Key #5`) para encarar a **Parede Móvel de Escalada**: elimine os *Beamos* com bombas, escale o primeiro trecho e, da metade para cima, mire o **Longshot** direto na faixa superior móvel para subir ao `4F` sem ser derrubado pelos espinhos!',
          'Toque a **Zelda’s Lullaby** diante da porta com a Triforce para entrar na sala dos *Torch Slugs*: repare na **porta falsa** na parede norte! Plante uma **Bomb** nela para arrancar a madeira falsa e expor um **Olho Dourado** atrás das grades — acerte-o com uma flecha, puxe-se com o *Longshot* pelas plataformas de gelo recém-criadas até o botão alto que desliga a barreira de chamas lá embaixo (ignore o baú falso que congela!) e abra o grande baú verdadeiro da **Boss Key**!',
        ],
      },
      {
        id: 'ch13-sec-07',
        stepNumber: 7,
        heading: 'Derretendo o Rosto do Colosso & O Mistério do Cavaleiro Prateado',
        paragraphs: [
          'Suba as escadas laterais na saída da sala da *Boss Key*, encoste na grade metálica e solte um **Spin Attack** (`[BTN:B]` carregado) para atingir o cristal do outro lado das barras! Você entra na **Sala Circular dos Espelhos (`4F`)**: derrote os inimigos e empurre os **dois grandes espelhos giratórios** laterais até que o feixe de luz solar faça um "L" perfeito e **dispare para fora através das grades sul** rumo ao vão central do templo!',
          'Pule lá fora sobre a plataforma suspensa agora banhada de sol, bem de frente para o rosto gigantesco da estátua da Deusa da Areia! Segure `[BTN:R]` com o **Mirror Shield** e mire o facho de luz bem no **Rosto Solar da Estátua Gigante**: a pedra se desfaz ao calor sagrado, revelando uma grade secreta dentro da face do colosso! Mire o **Longshot** direto nessa grade e puxe-se para a antecâmara final, onde as gêmeas **Twinrova** ordenam que seu último campeão — um letal **Iron Knuckle** — destrua você!',
        ],
        callouts: [
          {
            type: 'story-spoiler',
            title: 'Quem Estava Dentro da Armadura Final?',
            body: 'Ao despedaçar a última peça da armadura desse *Iron Knuckle*, você descobre uma reviravolta chocante: durante todos esses sete anos, **Koume** e **Kotake** mantiveram **Nabooru** sob lavagem cerebral dentro da armadura de ferro como serva de *Ganondorf*! Furiosas ao vê-la recobrar a memória, as bruxas a desintegram num feixe de magia negra e fogem para o altar superior.',
          },
        ],
      },
      {
        id: 'ch13-sec-08',
        stepNumber: 8,
        heading: 'O Altar das Feiticeiras Gêmeas & O Sexto Medalhão!',
        paragraphs: [
          'Atravesse a *Boss Door* e suba na plataforma central do santuário para enfrentar as mães adotivas de *Ganondorf*, **Koume** (Feiticeira da Chama) e **Kotake** (Feiticeira do Gelo) — juntas conhecidas como **Twinrova**!',
          'Após o hilário epílogo em que as duas velhinhas de 400 anos sobem discutindo para o além, **Nabooru** desperta são e salva na *Chamber of Sages* como a Sábia do Espírito, presenteando Link com o **Spirit Medallion**! Todos os seis medalhões estão reunidos — e a voz solene de *Rauru* convoca você de volta ao **Temple of Time** para o capítulo derradeiro da lenda!',
        ],
      },
    ],
    boss: {
      name: 'Twinrova',
      title: 'Sorceress Sisters (Koume & Kotake)',
      recommendedGear: [
        'Mirror Shield (arma central obrigatória!)',
        "Master Sword ou Biggoron's Sword",
        'Kokiri Boots',
      ],
      overview:
        'Uma das batalhas de chefe mais criativas e divertidas da história da Nintendo! As bruxas gêmeas atacam primeiro separadas com feixes opostos de Fogo e Gelo e, ao serem atingidas pela magia uma da outra, fundem-se na poderosa **Twinrova**, exigindo que você carregue seu *Mirror Shield* como um canhão elemental!',
      sealedWeaknessAndTactics: [
        '**Fase 1 (Fogo contra Gelo, Gelo contra Fogo!)**: Fique no centro da plataforma principal. Quando **Koume (Vermelha)** carregar um raio de fogo, trave `[BTN:Z]` ou segure `[BTN:R]` e incline `[BTN:Stick]` para **rebater o feixe de fogo direto no corpo de Kotake (Azul)** que voa ao redor — e vice-versa, rebatendo o raio de gelo de *Kotake* em cima de *Koume*! Quatro acertos cruzados forçam a fusão!',
        '**Fase 2 (Absorva 3 Disparos do MESMO Elemento!)**: Fundida em um só corpo, **Twinrova** passa a disparar tiros individuais de Fogo ou de Gelo. Segure `[BTN:Z] + [BTN:R]` para **absorver 3 cargas seguidas do MESMO elemento** dentro do seu *Mirror Shield*! **Atenção Total**: se você já absorveu 2 tiros de Fogo e ela mudar o cajado para disparar Gelo no 3º tiro, **solte o escudo e role para o lado com `[BTN:A]`** (absorver o elemento oposto cancela sua carga e explode em Link!), esperando até ela voltar a disparar o 3º tiro igual!',
        '**Descarregando a Rajada & Castigo na Plataforma**: No exato instante da 3ª carga idêntica, o *Mirror Shield* dispara automaticamente uma torrente colossal de Fogo ou Gelo por vários segundos! Mantenha `[BTN:Z]` cravado em *Twinrova* para derrubá-la tonta em uma das plataformas laterais, salte até lá e finalize com **Jump Attacks** (`[BTN:Z] + [BTN:A]`) da *Biggoron’s Sword* ou *Master Sword*!',
      ],
    },
  },

  // =========================================================================
  // CAPÍTULO 14 — GANON'S CASTLE & A BATALHA PELO DESTINO DE HYRULE
  // =========================================================================
  {
    slug: 'ch-14-ganon-castle',
    chapterNumber: 14,
    pageRange: 'Págs. 132–142',
    era: 'Adult',
    title: "Ganon's Castle",
    subtitle: 'A Batalha pelo Destino de Hyrule',
    bannerImage: './images/banner-final-castle.jpg',
    relic: {
      name: 'Triforce',
      icon: 'triforce',
    },
    summaryChecklistLabel:
      'Ato Final: Light Arrows, As 6 Barreiras Elementais, Golden Gauntlets, Double Defense, Ganondorf, Fuga & Ganon',
    keyItems: [
      'Light Arrows',
      'Golden Gauntlets',
      'Double Defense',
      'Small Keys (x2)',
      'Boss Key',
      'Master Sword',
    ],
    introDropCap:
      'Toda a sua jornada desde aquela manhã tranquila em *Kokiri Forest* conduziu a este momento. Com os seis Sábios despertos no *Sacred Realm*, retornar às colunas silenciosas do *Temple of Time* revela o maior segredo guardado durante sete anos, entrega às suas mãos as sagradas *Light Arrows* e desencadeia o desafio direto do Rei do Mal! Sobre o abismo incandescente onde um dia brilhou o *Hyrule Castle*, a Ponte Arco-Íris estende-se rumo às seis barreiras sombrias do *Ganon’s Castle*. Afie sua lâmina, encha suas garrafas com fadas e conquiste a defesa máxima — o destino de Hyrule está em suas mãos, *Hero of Time*!',
    tacticalMap: {
      title: "Planta Tática — Ganon's Castle & A Torre Final",
      subtitle: 'Ordem ideal das 6 Barreiras Elementais, Double Defense e escalada ao trono',
      theme: 'castle',
      zones: [
        { label: 'Ponte Arco-Íris & Ruínas', x: 36, y: 76, w: 28, h: 12, shape: 'rect' },
        { label: 'Anel das 6 Barreiras', x: 26, y: 40, w: 48, h: 30, shape: 'octagon' },
        { label: 'Alas Forest, Water & Shadow', x: 10, y: 42, w: 14, h: 28, shape: 'rect' },
        { label: 'Alas Fire, Light & Spirit', x: 76, y: 42, w: 14, h: 28, shape: 'rect' },
        { label: 'Fonte Externa (Double Defense)', x: 10, y: 74, w: 22, h: 14, shape: 'ellipse' },
        { label: "Ganon's Tower (Subida)", x: 38, y: 22, w: 24, h: 14, shape: 'rect' },
        { label: 'Trono & Ruínas (Ganon!)', x: 32, y: 8, w: 36, h: 12, shape: 'octagon' },
      ],
      connections: [
        { from: 1, to: 2 },
        { from: 2, to: 3 },
        { from: 3, to: 4, dashed: true },
        { from: 4, to: 5, dashed: true },
        { from: 3, to: 5 },
        { from: 5, to: 6 },
        { from: 6, to: 7 },
        { from: 7, to: 8 },
      ],
      nodes: [
        { id: 1, x: 50, y: 82, label: '1. Light Arrows & Ponte', kind: 'start' },
        { id: 2, x: 17, y: 49, label: '2. Forest & Water Trials', kind: 'puzzle' },
        { id: 3, x: 17, y: 63, label: '3. Shadow (Golden Gauntlets)', kind: 'item' },
        { id: 4, x: 21, y: 81, label: '4. Exterior: Double Defense!', kind: 'secret' },
        { id: 5, x: 83, y: 49, label: '5. Fire & Light Trials', kind: 'puzzle' },
        { id: 6, x: 83, y: 63, label: '6. Spirit Trial', kind: 'puzzle' },
        { id: 7, x: 50, y: 29, label: "7. Subida da Ganon's Tower", kind: 'key' },
        { id: 8, x: 50, y: 14, label: '8. Ganondorf, Fuga & Ganon!', kind: 'boss' },
      ],
    },
    sections: [
      {
        id: 'ch14-sec-01',
        stepNumber: 1,
        heading: 'Revelação no Temple of Time, Light Arrows & A Ponte Arco-Íris',
        paragraphs: [
          'Toque o **Prelude of Light** para retornar ao **Temple of Time**. Diante do altar, **Sheik** aguarda você para revelar toda a verdade sobre a divisão da *Triforce* e entregar a arma suprema forjada pelos deuses contra o mal: as sagradas **Light Arrows** (com o *Fairy Bow* na mão, pressione `[BTN:R]` enquanto mira para alternar rapidamente entre flechas normais, *Fire*, *Ice* e *Light*!).',
          'Antes que a conversa termine, o próprio *Ganondorf* faz tremer o santuário das trevas da sua torre e desafia Link para o duelo final! Saia correndo pela praça do *Market* e avance ao norte rumo à cratera de lava onde se ergue o ameaçador **Ganon’s Castle**. Ao se aproximar da beirada do abismo, os seis medalhões brilham em uníssono e os Sábios constroem a cintilante **Ponte Arco-Íris** até os portões da fortaleza!',
        ],
        callouts: [
          {
            type: 'story-spoiler',
            title: 'A Verdadeira Identidade de Sheik & O Cristal Vermelho',
            body: 'Envolto em luz dourada, *Sheik* desfaz o disfarce *Sheikah* revelando ser ninguém menos que a própria **Princess Zelda**, portadora da *Triforce of Wisdom*! Ao mostrar sua marca sagrada, porém, *Ganondorf* localiza a princesa à distância, aprisiona *Zelda* dentro de um cristal vermelho levitante e a sequestra para o topo de sua torre.',
          },
          {
            type: 'on-the-way',
            title: 'No Caminho (100%) — A Centésima Gold Skulltula!',
            body: 'Antes de cruzar a *Ponte Arco-Íris* para entrar no castelo, vire à esquerda nos destroços externos e olhe atrás do **arco de tijolos em ruínas** solitário perto da lava: lá está a **Gold Skulltula #100** (`gs-017`), encerrando a lendária caçada de todas as 100 aranhas douradas de Hyrule!',
            linkedCheckIds: ['gs-017'],
          },
        ],
      },
      {
        id: 'ch14-sec-02',
        stepNumber: 2,
        heading: 'O Anel das Seis Barreiras: Forest Trial & Water Trial',
        paragraphs: [
          'Após eliminar os dois *Beamos* da antessala, você chega à rotunda colossal do castelo: **seis feixes coloridos de energia maligna** alimentam o escudo impenetrável da torre central! (Dica: descendo sob a plataforma central há uma fonte secreta de *Business Scrubs* e fadas gratuitas para reabastecer munição e poções!). **Atenção à Ordem Estratégica**: você DEVE concluir a **Barreira das Sombras (Roxa)** *antes* das barreiras de **Fogo** e **Luz**, pois é lá que estão as **Golden Gauntlets**!',
        ],
        bullets: [
          '**1. Forest Barrier (Portal Verde)**: Na Sala 1, derrote o *Wolfos*, acenda todas as tochas do piso com **Din’s Fire** e dispare imediatamente uma **Fire Arrow** na tocha apagada acima da porta norte antes que o fogo se apague! Na Sala 2, calce as **Hover Boots**, espere os ventiladores gigantes pararem de soprar para flutuar de plataforma em plataforma, toque a **Song of Time** na beirada direita para materializar o bloco azul, recolha as **5 Silver Rupees** e dispare uma **Light Arrow** no núcleo de trevas para libertar *Saria* e destruir a 1ª Barreira!',
          '**2. Water Barrier (Portal Azul)**: Na Sala 1, destrua os *Freezards* e **encha duas Empty Bottles com Blue Fire** na chama azul central antes de derreter a grade vermelha! Na Sala 2 (**Enigma dos Blocos de Gelo em 2:00**), siga esta sequência exata: empurre o **Bloco mais distante (leste)** para frente contra a parede e depois para o sul até ele cair e **tampar o buraco no gelo**; agora empurre o **segundo Bloco** para o leste, deslize-o para o sul passando por cima do buraco tampado, encaixe-o no recuo da parede sul e empurre-o para oeste até a plataforma alta! Suba nele, derreta o gelo vermelho com sua garrafa de **Blue Fire**, esmague o botão enferrujado com o **Megaton Hammer** e dispare uma **Light Arrow** para libertar *Ruto* e quebrar a 2ª Barreira!',
        ],
      },
      {
        id: 'ch14-sec-03',
        stepNumber: 3,
        heading: 'Shadow Barrier (Roxa) & A Conquista das Golden Gauntlets!',
        paragraphs: [
          'Entre no **Portal Roxo (Shadow Trial)** à direita! Logo na borda inicial, saque o arco e dispare uma **Fire Arrow** através do abismo na **tocha apagada à direita** — plataformas brancas luminosas se materializam temporariamente! Corra por elas até o patamar do *Like Like*, ignore-o ou solte uma bomba e mire imediatamente o **Longshot** no grande baú da ilha esquerda para conquistar as supremas **Golden Gauntlets**!',
          'Agora **ligue a Lens of Truth**: da ilha do baú das manoplas, caminhe pela **estreita passarela invisível** rumo ao sul/oeste até pisar no botão que abre a grade lá nos fundos! Volte com cuidado até a plataforma do *Like Like* (usando o *Longshot* na tocha apagada à direita se precisar!), siga pela **segunda ponte invisível** ao norte até a porta aberta, esmague o botão enferrujado atrás da cortina com o **Megaton Hammer** e crive uma **Light Arrow** no orbe para libertar *Impa* e romper a 3ª Barreira!',
        ],
      },
      {
        id: 'ch14-sec-04',
        stepNumber: 4,
        heading: 'Desvio Obrigatório Lá Fora — Conquistando a Double Defense!',
        paragraphs: [
          'Com as **Golden Gauntlets** equipadas nas mãos de Link, faça um desvio de ouro de 90 segundos: **saia pela porta principal do Ganon’s Castle**, cruze a *Ponte Arco-Íris* de volta às ruínas externas e vire à **esquerda** (exatamente no paredão sem saída onde ficava a fonte de *Din’s Fire* sete anos atrás)!',
          'Diante da entrada repousa um **colossal monólito de granito negro** de dezenas de toneladas: agarre-o com `[BTN:A]` e veja Link erguê-lo sobre a cabeça e arremessá-lo longe como um graveto! Entre na última *Great Fairy’s Fountain*, toque a *Zelda’s Lullaby* e receba o aprimoramento definitivo de sobrevivência: **Double Defense** (`up-06`), que reveste todos os seus corações com uma **borda branca indestrutível**, cortando pela metade todo dano recebido até o fim do jogo!',
        ],
        callouts: [
          {
            type: 'on-the-way',
            title: 'No Caminho (100%) — A Sexta e Última Great Fairy (Double Defense)',
            body: 'Com **20 Corações de Borda Branca** (`Double Defense`) somados à barra dupla de magia (`Double Magic`), Link atinge o ápice absoluto de poder possível em *Ocarina of Time* antes das lutas finais!',
            linkedCheckIds: ['up-06'],
          },
        ],
      },
      {
        id: 'ch14-sec-05',
        stepNumber: 5,
        heading: 'Fire Barrier & Light Barrier (O Segredo do Salão Falso!)',
        paragraphs: [
          'Reentre no anel central do castelo para derrubar as barreiras que exigiam a força titânica das *Golden Gauntlets*:',
        ],
        bullets: [
          '**4. Fire Barrier (Portal Vermelho)**: Vista **Goron Tunic + Hover Boots**! Salte pelas plataformas que afundam no mar de lava recolhendo as **5 Silver Rupees**: uma fica sobre o gêiser central, três ao redor do lago e a mais importante espera na plataforma direita sob um **imenso pilar cinza** — erga e arremesse esse monólito na lava com as **Golden Gauntlets** (criando inclusive uma ponte!) para pegar a moeda atrás dele, puxe-se com o **Longshot** até a saída e dispare uma **Light Arrow** para libertar *Darunia*!',
          '**5. Light Barrier (Portal Amarelo — Sob o Monólito!)**: Agarre e arremesse o enorme pilar cinza que bloqueia a entrada da ala da Luz! **Sala 1**: ligue a **Lens of Truth**, derrote os morcegos e a aranha invisível e abra o baú invisível da **Small Key #1**; **Sala 2**: toque a **Zelda’s Lullaby** no Brasão da Triforce pela **Small Key #2**; **Sala 3**: junte as **5 Silver Rupees** nas paredes e use o **Longshot** no alvo do teto central para pegar a última moeda no nicho superior!',
        ],
        callouts: [
          {
            type: 'puzzle-seal',
            title: 'Selo de Enigma — Não Gaste Magia no Orbe Falso da Luz!',
            body: 'Ao entrar na 4ª sala da *Light Barrier*, você verá um pedestal de barreira... mas atirar *Light Arrows* nele não faz nada! Ligue a **Lens of Truth**: a **parede inteira atrás do pedestal é uma ilusão**! Atravesse a parede falsa para chegar à câmara verdadeira e aí sim dispare sua **Light Arrow** para libertar *Rauru*!',
          },
        ],
      },
      {
        id: 'ch14-sec-06',
        stepNumber: 6,
        heading: 'Spirit Barrier — Destruindo a Sexta e Última Barreira!',
        paragraphs: [
          'Só resta o **Portal Laranja (Spirit Trial)**! Na **Sala 1**, desvie dos discos de lâminas ao redor da estátua *Armos* central para coletar as **5 Silver Rupees** — para pegar a moeda presa no fundo, mire o **Longshot** nas **teias/alvos do teto** passando por cima! Na **Sala 2**, solte um *Spin Attack* rente à grade para bater no cristal e abrir o baú de **Bombchus**: mire para o buraco inferior na grade ao fundo e solte um **Bombchu** reto pelo chão para explodir no segundo cristal além das barras!',
          'Na **Sala 3**, olhe para cima e dispare uma **Fire Arrow** na **teia de aranha do teto**, fazendo um facho de sol iluminar o centro da câmara! Segure `[BTN:R]` com o **Mirror Shield**: cuidado com os **3 sóis falsos** nas paredes (que derrubam *Wallmasters* do teto!) e aponte o reflexo solar diretamente para o **único Emblema do Sol verdadeiro** (à esquerda da entrada/norte) para erguer a grade final! Dispare sua sexta **Light Arrow** para despertar *Nabooru* — o escudo negro ao redor da torre central se estilhaça por completo!',
        ],
      },
      {
        id: 'ch14-sec-07',
        stepNumber: 7,
        heading: "Subindo a Ganon's Tower — Guardas de Elite & A Boss Key Final",
        paragraphs: [
          'Atravesse o portão central rumo à sinistra escadaria em espiral da **Ganon’s Tower**, enquanto as notas graves do órgão de tubos tocado pelo próprio *Ganondorf* ficam mais altas a cada andar vencido!',
        ],
        bullets: [
          '**1º Salão de Guarda (Dinolfos)**: Quatro ferozes lagartos blindados **Dinolfos** cercam você! Defenda o corte ou o sopro de fogo e finalize cada um rapidamente com **Jump Attacks** (`[BTN:Z] + [BTN:A]`) da *Biggoron’s Sword* ou *Master Sword*.',
          '**2º Salão de Guarda (Dupla Stalfos & Boss Key)**: Derrote os **dois Stalfos** quase simultaneamente (lembre-se da regra dos 10 segundos antes que o primeiro se remonte!) e abra o grande baú no canto para pegar a última **Boss Key** do jogo!',
          '**3º Salão de Guarda (Par de Iron Knuckles — Preto e Branco!)**: Não corra para o fundo da sala! Caminhe devagar até acordar **apenas o Iron Knuckle Preto** primeiro, atraia-o para perto da porta de entrada e vença-o no duelo limpo antes de despertar o **Iron Knuckle Branco**!',
        ],
        callouts: [
          {
            type: 'navi-tip',
            title: 'Preparação Definitiva Antes da Sala do Trono!',
            body: 'Quebre todos os potes antes da *Boss Door* para encher magia, flechas e corações, e cheque o menu `[BTN:Start]`: calce as **Kokiri Boots** (nunca lute o chefe final de *Hover Boots*!), vista o **Hylian Shield** ou **Mirror Shield**, tenha a **Master Sword** pronta (ou *Biggoron’s Sword* + *Light Arrows* nos botões C) e garanta fadas ou *Blue Potion* nas garrafas!',
          },
        ],
      },
      {
        id: 'ch14-sec-08',
        stepNumber: 8,
        heading: 'O Clímax em Três Atos — Ganondorf, O Colapso & A Fera Ganon!',
        paragraphs: [
          'Empurre a porta final no topo da torre para interromper o recital de órgão de **Ganondorf** diante do cristal suspenso da **Princess Zelda**! As três partes da *Triforce* ressoam nas mãos de *Ganondorf* (*Poder*), *Zelda* (*Sabedoria*) e *Link* (*Coragem*), curando todos os seus corações antes do **Ato I**: o duelo mortal nos céus contra o **Great King of Evil Ganondorf**! (Confira abaixo o dossiê tático completo das duas batalhas!).',
          '**Ato II — A Fuga de 3 Minutos do Castelo em Colapso!**: Com *Ganondorf* derrubado, ele usa seu último fôlego para demolir toda a fortaleza! Um cronômetro implacável de **03:00** surge na tela enquanto **Princess Zelda** guia a descida: **nunca deixe Zelda muito para trás**, pois apenas a magia dela abre as grades seladas pelo caminho! Desça as rampas externas desviando das rochas incandescentes; quando um anel de fogo prender *Zelda* na ponte da cripta e **dois Stalfos** atacarem, aniquile os dois esqueletos em segundos com *Jump Attacks* para libertá-la e cruze os portões externos a tempo de ver *Ganon’s Castle* desabar em escombros!',
          '**Ato III — O Renascimento de Ganon sob a Lua Cheia!**: Um estrondo sacode as ruínas. Recusando a derrota, *Ganondorf* ergue a *Triforce of Power* brilhando intensamente na mão ensanguentada e se transforma no titânico demônio de duas espadas **Ganon** — desarmando Link e jogando a **Master Sword** para fora de um anel de fogo intransponível! Lute com unhas e dentes usando a *Biggoron’s Sword* ou o *Megaton Hammer* até derrubar as chamas, recupere a sagrada *Lâmina Banidora do Mal* e, quando *Zelda* imobilizar a fera em um feixe dourado de luz, pressione `[BTN:Z] + [BTN:B]` para cravar o golpe lendário que sela o mal no Vazio através do poder unido dos Sábios!',
          'Parabéns, **Hero of Time**! Assista aos créditos lendários de 1998 — da festa de todas as tribos em *Lon Lon Ranch* ao reencontro silencioso no pátio do castelo — sabendo que você dominou cada segredo, melodia e masmorra de *The Legend of Zelda: Ocarina of Time*!',
        ],
      },
    ],
    boss: {
      name: 'Great King of Evil Ganondorf & Ganon',
      title: 'Dark Lord & King of Evil (Confronto Duplo Final)',
      recommendedGear: [
        'Master Sword (obrigatória para o golpe de misericórdia!)',
        'Light Arrows (atordoamento essencial nas duas fases!)',
        "Biggoron's Sword ou Megaton Hammer (enquanto estiver sem a Master Sword!)",
        'Double Defense, Double Magic & Fairies em Bottles',
      ],
      overview:
        'O confronto supremo de *Ocarina of Time* divide-se em dois atos inesquecíveis separados pela fuga da torre em chamas: primeiro o duelo de reflexos e relâmpagos contra o feiticeiro **Ganondorf** no topo do castelo; depois, sob trovões na escuridão das ruínas, a batalha épica contra a forma demoníaca colossal **Ganon**!',
      sealedWeaknessAndTactics: [
        '**Parte 1 — Ganondorf (Corra para os Cantos & Rebata o Relâmpago!)**: Assim que a luta começar, **saia imediatamente do centro da sala** e pule para uma das **quatro alcovas nos cantos**, pois o soco de *Ganondorf* no chão derruba quase todos os ladrilhos centrais! Trave `[BTN:Z]` e rebata a esfera elétrica dourada dele com a **Master Sword** (`[BTN:B]`) até eletrocutá-lo! **Contra a Chuva Negra de 5 Esferas**: quando ele erguer os dois braços carregando um vórtice escuro gigante, segure `[BTN:B]` para carregar um **Spin Attack** e solte no instante em que os 5 projéteis chegarem — o giro devolve **todas as cinco esferas de uma vez** no peito dele!',
        '**Flecha de Luz + Castigo Aéreo**: No exato segundo em que *Ganondorf* chiar paralisado pelos raios no ar, dispare uma **Light Arrow** (`[BTN:Z]` + botão do arco)! Ele despenca estatelado no altar central: pule até lá (ou puxe-se na capa dele com o *Longshot*!) e despeje **Jump Attacks** (`[BTN:Z] + [BTN:A]`) com a *Biggoron’s Sword* ou *Master Sword*!',
        '**Parte 2 — Ganon Sem a Master Sword (Role Entre as Pernas!)**: Preso na arena sem a *Master Sword*, equipe a **Biggoron’s Sword** (ou o **Megaton Hammer**)! Trave `[BTN:Z]` no rosto de **Ganon**: você pode cegá-lo disparando uma **Light Arrow na testa dele** OU usar a manobra clássica sem gastar magia — **corra de frente e role com `[BTN:A]` exatamente por baixo das pernas do monstro** quando ele levantar os dois espadões! Nas costas dele, golpeie sem parar a **cauda brilhante**! *(Acabou a magia ou as flechas? Deixe Ganon derrubar os pilares de pedra das ruínas com as espadas — eles soltam potes de magia, flechas e corações!)*',
        '**Recuperando a Master Sword & O Golpe Final**: Após 8 acertos na cauda, *Ganon* cai de joelhos e a barreira de fogo baixa por alguns segundos — **corra imediatamente até a Master Sword fincada na pedra** e abra `[BTN:Start]` para equipá-la! Acerte mais 8 cortes da **Master Sword** na cauda; quando **Princess Zelda** prender *Ganon* em um pilar de luz sagrada, trave `[BTN:Z]` e aperte `[BTN:B]` para selar a história de Hyrule para todo o sempre!',
      ],
    },
  },
];
