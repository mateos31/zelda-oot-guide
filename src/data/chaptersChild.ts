import type { Chapter } from '../types/guide';

export const CHAPTERS_CHILD: Chapter[] = [
  // =========================================================================
  // PRÓLOGO (0) — MANUAL DO AVENTUREIRO & REINO DE HYRULE
  // =========================================================================
  {
    slug: 'prologue',
    chapterNumber: 0,
    pageRange: 'Págs. 04–09',
    era: 'Prologue',
    title: 'Manual do Aventureiro & Reino de Hyrule',
    subtitle: 'Comandos (PC Port Xbox & N64), segredos de combate e geografia de Hyrule',
    bannerImage: './images/cover-hyrule.jpg',
    relic: { name: 'Triforce of Courage', icon: 'triforce' },
    summaryChecklistLabel: 'Manual lido e controles configurados',
    keyItems: ['Z-Targeting', 'Jump Attack', 'Ciclo Dia/Noite', 'Mapa de Hyrule'],
    introDropCap:
      'Antes de despertar na cabana suspensa de *Kokiri Forest* e atender ao chamado urgente da *Great Deku Tree*, vale dedicar alguns minutos ao nosso Manual de Campo oficial. Criado para acompanhar sua jogatina no **PC Port com controle de Xbox** (ou no clássico **Nintendo 64** — alterne a notação quando quiser na barra superior!), este prefácio reúne as técnicas de espada, defesa e exploração que transformam qualquer iniciante em um verdadeiro *Hero of Time*.',
    tacticalMap: {
      title: 'Mapa Geral de Hyrule — As 7 Grandes Regiões',
      subtitle: 'Visão panorâmica das rotas conectadas por Hyrule Field',
      theme: 'hyrule',
      zones: [
        { label: 'Hyrule Castle & Market', x: 38, y: 6, w: 26, h: 19 },
        { label: 'Death Mountain & Goron City', x: 70, y: 6, w: 25, h: 24 },
        { label: 'Kakariko & Graveyard', x: 67, y: 34, w: 26, h: 21 },
        { label: 'Hyrule Field & Lon Lon Ranch', x: 30, y: 31, w: 33, h: 35, shape: 'ellipse' },
        { label: "Zora's River & Domain", x: 71, y: 58, w: 25, h: 18 },
        { label: 'Kokiri Forest & Lost Woods', x: 65, y: 78, w: 31, h: 18 },
        { label: 'Gerudo Valley & Deserto', x: 4, y: 28, w: 22, h: 36 },
        { label: 'Lake Hylia', x: 16, y: 70, w: 30, h: 24, shape: 'ellipse' },
      ],
      connections: [
        { from: 1, to: 2 },
        { from: 2, to: 3 },
        { from: 2, to: 4 },
        { from: 4, to: 5 },
        { from: 2, to: 6 },
        { from: 2, to: 7 },
        { from: 2, to: 8, dashed: true },
      ],
      nodes: [
        { id: 1, x: 80, y: 86, label: 'Kokiri Forest', kind: 'start' },
        { id: 2, x: 46, y: 49, label: 'Lon Lon Ranch', kind: 'item' },
        { id: 3, x: 51, y: 15, label: 'Market / Castelo', kind: 'key' },
        { id: 4, x: 78, y: 44, label: 'Kakariko Village', kind: 'item' },
        { id: 5, x: 83, y: 17, label: 'Death Mountain', kind: 'boss' },
        { id: 6, x: 83, y: 67, label: "Zora's River", kind: 'puzzle' },
        { id: 7, x: 31, y: 81, label: 'Lake Hylia', kind: 'secret' },
        { id: 8, x: 15, y: 46, label: 'Gerudo Valley', kind: 'boss' },
      ],
    },
    sections: [
      {
        id: 'pro-sec-01',
        stepNumber: 1,
        heading: 'Dominando o Controle (Xbox PC Port ↔ Nintendo 64)',
        paragraphs: [
          'Em *Ocarina of Time*, o botão `[BTN:A]` é **sensível ao contexto**: seu ícone muda no canto superior direito da tela conforme o que está diante de Link — abrir portas, empurrar blocos, montar em *Epona*, rolar para correr mais rápido ou falar com moradores. Já `[BTN:B]` empunha sua espada e executa cortes ágeis em qualquer direção.',
          'Os quatro botões amarelos **C** (`[BTN:C-Up]`, `[BTN:C-Down]`, `[BTN:C-Left]`, `[BTN:C-Right]`) cumprem três papéis fundamentais: `[BTN:C-Up]` conversa com **Navi** ou ativa a visão em primeira pessoa; os outros três equipam itens no menu `[BTN:Start]` (estilingue, bombas, arco, garrafas, Ocarina); e, ao sacar a *Ocarina*, todos os quatro + `[BTN:A]` se transformam nas **5 notas musicais**!',
        ],
        bullets: [
          '**Mira Travada (`[BTN:Z]`)**: Trava a câmera e os olhos de Link em inimigos, placas e personagens, permitindo esquivar lateralmente e dar saltos para trás (*Backflip*).',
          '**Escudo (`[BTN:R]`)**: Bloqueia flechas, pedras e nozes de *Deku Scrubs* (rebatendo-as de volta!). Como criança usando *Hylian Shield*, segurar `[BTN:R]` faz Link se agachar como um casco de tartaruga impenetrável contra rochas vulcânicas!',
          '**Subtela (`[BTN:Start]`)**: Alterna entre 4 abas: *Select Item*, *Equipment*, *Quest Status* (onde ficam músicas, Pedras Espirituais, Medalhões e contador de *Gold Skulltulas*) e *Map*.',
        ],
        callouts: [
          {
            type: 'navi-tip',
            title: 'Personalize seus Botões de Xbox a Qualquer Hora!',
            body: 'Por padrão, este guia exibe o mapeamento clássico do *Ship of Harkinian* (Analógico Direito = Botões C). Se você prefere tocar a Ocarina no *D-Pad* ou usa `[BTN:B]` em outro botão do Xbox, clique em **Xbox / N64** na barra superior para customizar cada ícone instantaneamente!',
          },
        ],
      },
      {
        id: 'pro-sec-02',
        stepNumber: 2,
        heading: 'Técnicas Secretas de Combate dos Mestres de 1998',
        paragraphs: [
          'Muitos jogadores atravessam Hyrule apertando apenas `[BTN:B]` repetidamente, mas o sistema de combate de *Ocarina of Time* esconde golpes capazes de cortar o tempo de batalha pela metade:',
        ],
        bullets: [
          '**Jump Attack (`[BTN:Z]` + `[BTN:A]`) — Dobro de Dano!**: Com a espada na mão e mirando em um inimigo, aperte `[BTN:A]` para um ataque aéreo devastador que causa **2x o dano** de um golpe normal! Ideal contra chefes atordoados.',
          '**O Segredo do Deku Stick**: Quando *Child Link* usa um **Deku Stick** em um *Jump Attack*, ele causa o equivalente ao dano da **Master Sword** — o dobro da *Kokiri Sword*! Um único *Jump Attack* com graveto vaporiza *Queen Gohma* e *Stalfos* muito mais rápido.',
          '**Esquiva & Backflip**: Segurando `[BTN:Z]`, incline `[BTN:Stick]` para o lado ou para trás e pressione `[BTN:A]` para saltar fora do alcance de machados e investidas.',
          '**Spin Attack**: Segure `[BTN:B]` até a lâmina reluzir e solte (ou gire `[BTN:Stick]` em 360° e aperte `[BTN:B]` rapidamente para um giro instantâneo sem tempo de carga!).',
        ],
      },
      {
        id: 'pro-sec-03',
        stepNumber: 3,
        heading: 'Como Usar os Boxes "No Caminho (100%)" e Selos Anti-Spoiler',
        paragraphs: [
          'Enquanto você lê cada capítulo da campanha, encontrará caixas verdes chamadas **NO CAMINHO (ROTA 100%)**. Elas avisam exatamente quais *Pieces of Heart*, *Gold Skulltulas*, *Empty Bottles* e *Magic Beans* já estão ao alcance naquela região — assim você conquista 100% com o mínimo de idas e vindas!',
          'Sempre que você riscar a lápis um item dentro de um capítulo, ele já aparece automaticamente marcado lá nos **Apêndices de 100%** (e vice-versa). Já os enigmas mais difíceis, fraquezas de chefes e reviravoltas de história ficam lacrados atrás de cartões **Quebrar Selo • Revelar**, para que você decida quando pedir a resposta!',
        ],
        callouts: [
          {
            type: 'navi-tip',
            title: 'Ciclo Dia/Noite & Regras de Tempo em Hyrule',
            body: 'O relógio só corre enquanto você está em **Hyrule Field** e áreas abertas externas (o tempo para dentro de vilas, lojas e dungeons!). **Gold Skulltulas** externas só aparecem à **noite**, enquanto lojas como o *Shooting Gallery* e *Happy Mask Shop* abrem de **dia**. Assim que aprender a *Sun’s Song* no Capítulo 4, você controlará o sol e a lua quando quiser!',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CAPÍTULO 1 — KOKIRI FOREST
  // =========================================================================
  {
    slug: 'ch-01-kokiri',
    chapterNumber: 1,
    pageRange: 'Págs. 10–15',
    era: 'Child',
    title: 'Kokiri Forest: O Chamado da Floresta',
    subtitle: 'A Kokiri Sword, os primeiros 40 Rupees e o Deku Shield',
    bannerImage: './images/banner-forest.jpg',
    summaryChecklistLabel: 'Equipado com Kokiri Sword & Deku Shield',
    keyItems: ['Kokiri Sword', 'Deku Shield', '40 Rupees'],
    introDropCap:
      'Após um pesadelo sombrio sob chuva e trovões, a pequena fada azul **Navi** irrompe na casa na árvore de Link trazendo uma ordem solene: a protetora *Great Deku Tree* precisa vê-lo imediatamente. Porém, o orgulhoso líder **Mido** bloqueia o caminho leste até que você prove estar pronto para o perigo munido de uma espada e um escudo!',
    tacticalMap: {
      title: 'Mapa de Kokiri Forest',
      subtitle: 'Rota rápida para conquistar espada, 40 Rupees e escudo em 5 minutos',
      theme: 'forest',
      zones: [
        { label: 'Casa do Link', x: 40, y: 60, w: 20, h: 18 },
        { label: 'Centro de Treino (Espada)', x: 8, y: 62, w: 26, h: 28 },
        { label: 'Kokiri Shop & Riacho', x: 58, y: 24, w: 24, h: 26 },
        { label: 'Trilha da Deku Tree (Mido)', x: 74, y: 56, w: 22, h: 24 },
        { label: 'Casa do Mido & Saída Oeste', x: 10, y: 18, w: 32, h: 26 },
      ],
      connections: [
        { from: 1, to: 2 },
        { from: 2, to: 3 },
        { from: 3, to: 4 },
        { from: 4, to: 5 },
      ],
      nodes: [
        { id: 1, x: 50, y: 70, label: 'Casa do Link', kind: 'start' },
        { id: 2, x: 20, y: 77, label: 'Kokiri Sword', kind: 'item' },
        { id: 3, x: 25, y: 31, label: 'Rupees na Casa Mido', kind: 'secret' },
        { id: 4, x: 70, y: 37, label: 'Kokiri Shop (Escudo)', kind: 'item' },
        { id: 5, x: 85, y: 68, label: 'Passar por Mido', kind: 'boss' },
      ],
    },
    sections: [
      {
        id: 'ch01-sec-01',
        stepNumber: 1,
        heading: 'Despertar & O Encontro com Saria',
        paragraphs: [
          'Desça a escada da casa de Link para conversar com sua melhor amiga **Saria**, radiante por você finalmente ter recebido uma fada. Antes de sair correndo, aproveite para testar o salto automático: sempre que você corre em direção a uma plataforma próxima, Link salta sozinho sem precisar apertar botão algum!',
        ],
      },
      {
        id: 'ch01-sec-02',
        stepNumber: 2,
        heading: 'O Labirinto da Kokiri Sword',
        paragraphs: [
          'Siga para o sudoeste da vila, passando ao lado da casa dos irmãos *Know-It-All*, e suba a pequena rampa cercada com uma placa indicando o **Kokiri Training Center**. No fundo esquerdo há um pequeno túnel rente ao chão: aproxime-se e pressione `[BTN:A]` para rastejar até a clareira escondida!',
          'Desvie da enorme pedra rolante (espere ela passar pelo corredor central e corra para a esquerda) e abra o grande baú ornamentado no canto para conquistar a lendária **Kokiri Sword**! Abra o menu `[BTN:Start]` na aba *Equipment* e equipe a lâmina no botão `[BTN:B]`.',
        ],
        callouts: [
          {
            type: 'on-the-way',
            title: 'No Caminho (100%) — Primeira Gold Skulltula da Vila!',
            body: 'A vila guarda duas *Gold Skulltulas* acessíveis na infância: a primeira (`gs-001`) surge atrás da *Know-It-All Brothers’ House* assim que escurecer (você poderá pegá-la ao retornar de *Hyrule Field* à noite ou após a *Deku Tree*). Já `gs-002` requer uma garrafa com *Bugs* no solo macio atrás da loja — volte aqui quando tiver sua primeira *Empty Bottle*!',
            linkedCheckIds: ['gs-001', 'gs-002'],
          },
        ],
      },
      {
        id: 'ch01-sec-03',
        stepNumber: 3,
        heading: 'Juntando 40 Rupees em Tempo Recorde',
        paragraphs: [
          'Para comprar o **Deku Shield** (40 Rupees) na *Kokiri Shop*, não perca tempo cortando dezenas de moitas! Siga este circuito clássico das revistas de 1998 e feche o valor em menos de um minuto:',
        ],
        bullets: [
          '**Casa do Mido (Noroeste)**: Entre na casa de *Mido* e abra os **4 baús** para embolsar 4 Rupees fáceis; depois dê a volta por trás da casa dele para achar uma **Blue Rupee (5 Rupees)** escondida!',
          '**Pedras do Riacho**: Pule consecutivamente em todas as 4 pedras redondas saindo da ponte em direção ao sul sem cair na água — ao pisar na última, uma **Blue Rupee (5 Rupees)** brota no ar!',
          '**Telhado da Loja & Cercas**: Suba a rampa atrás da *Kokiri Shop* e salte no telhado da loja para pegar uma **Red Rupee (20 Rupees)** atrás da cerca no andar de cima! Só isso + as moedas pelo caminho já supera os 40 Rupees.',
        ],
      },
      {
        id: 'ch01-sec-04',
        stepNumber: 4,
        heading: 'Comprando o Deku Shield & Encarando Mido',
        paragraphs: [
          'Entre na **Kokiri Shop** (o cogumelo gigante à direita do riacho), selecione o **Deku Shield** por 40 Rupees e equipe-o imediatamente no menu `[BTN:Start]`. Agora vá ao caminho leste e fale com **Mido**: contrariado, ele sai da frente e abre a trilha para o coração da floresta.',
          'Derrote os dois **Deku Babas** carnívoros pelo corredor (trave `[BTN:Z]` e acerte um corte com `[BTN:B]` para coletar *Deku Sticks* preciosos!) até alcançar a clareira solene da **Great Deku Tree**. Após ouvir seu pedido de socorro contra uma maldição interna, caminhe boca adentro para iniciar sua primeira masmorra!',
        ],
      },
    ],
  },

  // =========================================================================
  // CAPÍTULO 2 — INSIDE THE DEKU TREE
  // =========================================================================
  {
    slug: 'ch-02-deku-tree',
    chapterNumber: 2,
    pageRange: 'Págs. 16–23',
    era: 'Child',
    title: 'Inside the Deku Tree',
    subtitle: 'Fairy Slingshot, a grande teia central e o confronto contra Queen Gohma',
    bannerImage: './images/banner-forest.jpg',
    relic: { name: "Kokiri's Emerald", icon: 'kokiri-emerald' },
    summaryChecklistLabel: 'Deku Tree purificada & Kokiri’s Emerald conquistada',
    keyItems: ['Dungeon Map', 'Fairy Slingshot', 'Compass', "Kokiri's Emerald"],
    introDropCap:
      'A primeira masmorra de *Ocarina of Time* é uma aula magistral de design: cada andar do tronco oco da *Great Deku Tree* ensina um fundamento que você usará até o castelo de Ganondorf — escalar cipós, rebater projéteis com o escudo, manipular fogo em *Deku Sticks* e mirar em olhos ocultos acima das portas. Respire fundo e suba!',
    tacticalMap: {
      title: 'Planta Esquemática — Inside the Deku Tree (3F → B2)',
      subtitle: 'Da subida pelos cipós até o mergulho na teia rumo ao covil de Queen Gohma',
      theme: 'forest',
      zones: [
        { label: 'Tronco Central (1F–3F)', x: 35, y: 12, w: 30, h: 42, shape: 'ellipse' },
        { label: 'Sala do Estilingue (2F Oeste)', x: 6, y: 16, w: 24, h: 28 },
        { label: 'Sala da Bússola (3F Leste)', x: 70, y: 16, w: 24, h: 28 },
        { label: 'Subsolo Alagado (B1)', x: 20, y: 60, w: 60, h: 18 },
        { label: 'Corredor 2-3-1 & Covil (B2)', x: 30, y: 81, w: 40, h: 16 },
      ],
      connections: [
        { from: 1, to: 2 },
        { from: 2, to: 3 },
        { from: 3, to: 4 },
        { from: 4, to: 5 },
        { from: 5, to: 6 },
      ],
      nodes: [
        { id: 1, x: 50, y: 44, label: 'Entrada & Cipós (1F)', kind: 'start' },
        { id: 2, x: 18, y: 30, label: 'Fairy Slingshot (2F)', kind: 'item' },
        { id: 3, x: 82, y: 30, label: 'Compass & Salto (3F)', kind: 'key' },
        { id: 4, x: 34, y: 69, label: 'Tochas & Teias (B1)', kind: 'puzzle' },
        { id: 5, x: 66, y: 69, label: 'Enigma Deku Scrubs', kind: 'puzzle' },
        { id: 6, x: 50, y: 89, label: 'Boss: Queen Gohma', kind: 'boss' },
      ],
    },
    sections: [
      {
        id: 'ch02-sec-01',
        stepNumber: 1,
        heading: 'Subindo o Tronco & Conquistando o Dungeon Map (1F → 2F)',
        paragraphs: [
          'Logo no salão central (`1F`), note a enorme teia de aranha no chão — você ainda não tem altura suficiente para rompê-la. Escale a parede de cipós até o **2º andar (`2F`)**, contorne a borda para abrir o baú contendo o **Dungeon Map** e entre na porta oeste.',
        ],
      },
      {
        id: 'ch02-sec-02',
        stepNumber: 2,
        heading: 'O Primeiro Deku Scrub & O Fairy Slingshot (2F)',
        paragraphs: [
          'Um **Deku Scrub** dispara nozes de dentro de uma moita! Segure `[BTN:Z]` para travar a mira e mantenha `[BTN:R]` erguido: a noz ricocheteia direto na cara dele! Corra para conversar com o inimigo rendido e destrancar a porta seguinte.',
          'Na sala da plataforma oscilante, espere o balanço aproximar-se, salte até o baú central e conquiste o precioso **Fairy Slingshot**! Equipe-o em um botão C e olhe para cima da porta por onde entrou: atire uma *Deku Seed* na **escada de madeira enrolada** no alto para fazê-la cair e escapar de volta ao tronco central.',
        ],
      },
      {
        id: 'ch02-sec-03',
        stepNumber: 3,
        heading: 'Compass, A Grande Teia & O Mergulho para o Subsolo (3F → B1)',
        paragraphs: [
          'De volta ao `2F`, elimine as *Skullwalltulas* nos cipós com o *Fairy Slingshot* e suba ao **3º andar (`3F`)**. Entre pela porta única: pise no botão no chão para erguer as plataformas e alcance rapidamente o baú com a **Compass** (e pegue a primeira *Gold Skulltula* da dungeon na parede!). Para abrir a saída, acenda um **Deku Stick** na tocha acesa e toque nas duas tochas apagadas.',
          'Volte ao beiral do `3F`, observe a **grande teia esticada lá embaixo no centro do 1F** e salte correndo direto para o meio dela! O impacto da queda de dois andares rasga a teia e mergulha Link direto na lagoa do **subsolo (`B1`)**!',
        ],
        callouts: [
          {
            type: 'on-the-way',
            title: 'No Caminho (100%) — 3 das 4 Gold Skulltulas da Deku Tree!',
            body: 'Antes de seguir para o chefe, garanta as 3 aranhas alcançáveis agora: `gs-004` na parede da sala da *Compass* (`3F`), `gs-005` na grade metálica da lagoa do `B1` e `gs-006` nos cipós do `B1` ao lado do bloco que você empurra na água! *(A 4ª aranha, `gs-007`, fica atrás de uma parede rachada no B1 — volte aqui depois que tiver Bombas e o Boomerang!)*',
            linkedCheckIds: ['gs-004', 'gs-005', 'gs-006'],
          },
        ],
      },
      {
        id: 'ch02-sec-04',
        stepNumber: 4,
        heading: 'Subsolo B1 — Olho Oculto, Fogo na Teia & Tronco Giratório',
        paragraphs: [
          'No `B1`, pise no botão no canto da borda para acender uma tocha, pegue fogo com um **Deku Stick** e passe por cima da teia no chão lateral (ou atravesse a água rasa) para queimar a teia que bloqueia a porta norte. Na sala do *Deku Scrub*, acerte o **olho dourado acima da porta** com o *Fairy Slingshot* para erguer as grades!',
          'Na sala do **tronco com espinhos girando sobre a água**, mergulhe (`[BTN:A]`) para apertar o botão submerso e baixar o nível da água temporariamente; corra na plataforma flutuante por baixo do tronco, derrote a *Big Skulltula* e empurre o bloco para formar um atalho até a sala das tochas. Por fim, use um *Deku Stick* em chamas para queimar a **teia no chão** da câmara do bloco e cair no **B2**!',
        ],
      },
      {
        id: 'ch02-sec-05',
        stepNumber: 5,
        heading: 'O Enigma dos Três Deku Scrubs Irmãos (B2)',
        paragraphs: [
          'Lá embaixo no `B2`, três *Deku Scrubs* alinhados vigiam a porta final do chefe! Se você rebater as nozes na ordem errada, eles se escondem novamente e reiniciam o desafio. Lembra da dica misteriosa que o primeiro *Deku Scrub* lá em cima contou sobre *"2-3-1"*?',
        ],
        callouts: [
          {
            type: 'puzzle-seal',
            title: 'Ordem Exata dos Três Deku Scrubs',
            body: 'Rebata a noz com `[BTN:R]` nesta sequência exata (olhando de frente para eles): primeiro o **do MEIO (2)**, depois o **da DIREITA (3)** e por último o **da ESQUERDA (1)**! Fale com o último sobrevivente para abrir a entrada do covil de *Queen Gohma*.',
          },
        ],
      },
      {
        id: 'ch02-sec-06',
        stepNumber: 6,
        heading: 'O Covil de Queen Gohma & A Despedida da Grande Árvore',
        paragraphs: [
          'Caminhe até o centro da câmara escura e olhe para cima usando `[BTN:C-Up]` até focar no gigantesco olho vermelho brilhando no teto — o confronto contra **Queen Gohma** começa imediatamente! Ao vencer, colete o **Heart Container**, entre no portal azul de luz e receba a **Kokiri’s Emerald** junto à história lendária da criação de Hyrule.',
          'Ao deixar *Kokiri Forest* pela ponte oeste, **Saria** presenteia Link com a **Fairy Ocarina** — sua fiel companheira musical para toda a primeira metade da aventura!',
        ],
      },
    ],
    boss: {
      name: 'Queen Gohma',
      title: 'Parasitic Armored Arachnid',
      recommendedGear: ['Fairy Slingshot', 'Deku Nuts (opcional)', 'Deku Sticks (dano duplo!)', 'Kokiri Sword'],
      overview:
        'A aranha colossal causadora da maldição da *Great Deku Tree* alterna entre perseguir Link pelo chão e escalar as paredes para botar ovos no teto. Observe sempre a cor de seu único olho gigante!',
      sealedWeaknessAndTactics: [
        '**Passo 1 — Atordoe o Olho Vermelho**: Mantenha `[BTN:Z]` travado em *Queen Gohma*. Assim que ela parar e seu olho **brilhar em vermelho vivo**, dispare imediatamente uma semente com o **Fairy Slingshot** (ou arremesse uma **Deku Nut** no chão perto dela!) para derrubá-la tonta!',
        '**Passo 2 — Castigo Máximo com Deku Stick!**: Com *Gohma* caída no chão, saque um **Deku Stick** (ou sua *Kokiri Sword*) e execute **Jump Attacks** (`[BTN:Z] + [BTN:A]`) direto no olho! Com *Deku Sticks*, ela cai em uma única rodada de ataques!',
        '**Passo 3 — Se Ela Subir no Teto**: Continue com `[BTN:Z]` travado enquanto ela escala. Quando parar no teto e o olho ficar **vermelho** (antes de soltar os ovos), acerte uma semente do *Fairy Slingshot* para derrubá-la violentamente no chão — mais uma janela longa de ataques gratuitos!',
      ],
    },
  },

  // =========================================================================
  // CAPÍTULO 3 — HYRULE FIELD, MARKET, HYRULE CASTLE & LON LON RANCH
  // =========================================================================
  {
    slug: 'ch-03-hyrule-castle',
    chapterNumber: 3,
    pageRange: 'Págs. 24–31',
    era: 'Child',
    title: 'Hyrule Field, Market, Castelo & Lon Lon Ranch',
    subtitle: "Infiltração no Hyrule Castle, Zelda's Lullaby, Epona's Song e a 1ª Garrafa",
    bannerImage: './images/banner-hyrule-field.jpg',
    summaryChecklistLabel: "Zelda's Lullaby, Epona's Song e Bottle #1 obtidas",
    keyItems: ["Zelda's Lullaby", "Zelda's Letter", "Epona's Song", 'Empty Bottle #1'],
    introDropCap:
      'Pela primeira vez, o horizonte inteiro de *Hyrule Field* se abre sob o céu azul ao som da fanfarra de aventura! Depois da breve conversa com a sábia coruja **Kaepora Gaebora**, sua missão é alcançar o movimentado *Market* antes do pôr do sol, infiltrar-se nos jardins reais para encontrar a **Princess Zelda** e ainda conhecer a jovem **Malon** e sua potra **Epona** no coração da planície.',
    tacticalMap: {
      title: 'Rota da Capital & Rancho Central',
      subtitle: 'Da ponte do Market até os jardins do Castelo e o rancho da família de Talon',
      theme: 'hyrule',
      zones: [
        { label: 'Hyrule Castle Courtyard', x: 35, y: 6, w: 30, h: 18 },
        { label: 'Trilha & Portão do Castelo', x: 35, y: 27, w: 30, h: 16 },
        { label: 'Hyrule Market (Praça)', x: 33, y: 46, w: 34, h: 20 },
        { label: 'Lon Lon Ranch (Centro do Campo)', x: 32, y: 72, w: 36, h: 22, shape: 'ellipse' },
      ],
      connections: [
        { from: 1, to: 2 },
        { from: 2, to: 3 },
        { from: 3, to: 4 },
        { from: 4, to: 5 },
        { from: 1, to: 6, dashed: true },
      ],
      nodes: [
        { id: 1, x: 50, y: 56, label: 'Market (Malon / Ovo)', kind: 'start' },
        { id: 2, x: 50, y: 35, label: 'Subir Cipós do Portão', kind: 'puzzle' },
        { id: 3, x: 50, y: 22, label: 'Acordar Talon (Cucco)', kind: 'key' },
        { id: 4, x: 50, y: 12, label: "Princess Zelda & Lullaby", kind: 'item' },
        { id: 5, x: 40, y: 83, label: "Lon Lon: Epona's Song", kind: 'item' },
        { id: 6, x: 60, y: 83, label: 'Bottle #1 & Heart #01', kind: 'secret' },
      ],
    },
    sections: [
      {
        id: 'ch03-sec-01',
        stepNumber: 1,
        heading: 'Chegando ao Market & Recebendo o Weird Egg',
        paragraphs: [
          'Corra direto para o norte cruzando *Hyrule Field* (role repetidamente com `[BTN:A]` para chegar antes de anoitecer — se a ponte levadiça subir, basta esperar amanhecer ou subir nas correntes da ponte para coletar Rupees extras!). Na entrada do *Market*, entre na **Guard House** (casa cheia de potes à direita) para quebrar o caixote do canto e pegar uma *Gold Skulltula*!',
          'Na praça central, fale com a garota ruiva **Malon** parada diante da saída norte (ou siga para o caminho do castelo onde ela estará perto das vinhas): ela lhe confiará o **Weird Egg** para acordar seu pai preguiçoso **Talon**, que dormiu no castelo.',
        ],
        callouts: [
          {
            type: 'on-the-way',
            title: 'No Caminho (100%) — Tesouros do Market (Dia e Noite)',
            body: 'Ainda no *Market*, aproveite para: (1) quebrar o caixote na *Guard House* para `gs-014`; (2) vencer o **Shooting Gallery** de dia (20 Rupees, 10 alvos) para ganhar a **Big Bullet Bag** (`up-09`); e (3) à **noite**, caminhar perto da barraca do bazar para que o **cachorrinho branco Richard** siga você até a casa da senhora no *Back Alley* em troca do *Piece of Heart* `hp-04`!',
            linkedCheckIds: ['gs-014', 'up-09', 'hp-04'],
          },
        ],
      },
      {
        id: 'ch03-sec-02',
        stepNumber: 2,
        heading: 'Escalando o Portão & Driblando os Guardas do Castelo',
        paragraphs: [
          'Siga para o norte do *Market* rumo ao **Hyrule Castle**. Role de frente contra a **primeira árvore solitária** na entrada da alameda para derrubar `gs-015`! Avance até o portão fechado: como o guarda não deixa crianças passarem, **escale as vinhas** na parede de pedra à direita da guarita e pule pelo muro alto até a encosta verde.',
          'Desça pela trilha mantendo-se sempre longe do campo de visão dos soldados (use a inclinação do gramado à direita para passar por cima deles sem ser visto!), salte sobre o pequeno muro de tijolos junto ao fosso e nade até a margem do castelo.',
        ],
      },
      {
        id: 'ch03-sec-03',
        stepNumber: 3,
        heading: 'Acordando Talon & Entrando pelo Esgoto do Fosso',
        paragraphs: [
          'Ao amanhecer (espere o sol nascer se ainda for noite), o **Weird Egg** choca e vira uma **Cucco**! Caminhe até o homem de bigode roncando ao lado das duas caixas de leite — **Talon** — e use a *Cucco* bem perto dele para acordá-lo num susto!',
          'Agora que ele saiu correndo, empurre as **duas caixas de leite** (colocando uma na água e outra rente à parede) para subir na mureta de pedra e rastejar (`[BTN:A]`) pelo pequeno túnel de drenagem direto para os jardins internos do castelo!',
        ],
      },
      {
        id: 'ch03-sec-04',
        stepNumber: 4,
        heading: "A Infiltração no Jardim & O Encontro com Princess Zelda",
        paragraphs: [
          'Atravesse o jardim interno evitando os guardas que patrulham em sentido horário — use as moitas e a fonte central como cobertura (cuidado: se um guarda pegar você, volta para a entrada do castelo!). No pátio final, **Princess Zelda** olha pela janela espionando um sinistro visitante de armadura negra.',
          'Após revelar seu plano de reunir as três *Spiritual Stones*, ela entrega a **Zelda’s Letter** (seu passe livre para *Death Mountain*!). Na saída do pátio, a guarda-costas **Impa** ensina a melodia mais importante de toda a aventura: **Zelda’s Lullaby** (`[BTN:C-Left] [BTN:C-Up] [BTN:C-Right]` duas vezes)!',
        ],
        callouts: [
          {
            type: 'on-the-way',
            title: 'No Caminho (100%) — Primeira Melodia Sagrada!',
            body: 'Marque **Zelda’s Lullaby** (`song-01`) no seu cancioneiro e a *Gold Skulltula* da árvore da entrada (`gs-015`).',
            linkedCheckIds: ['song-01', 'gs-015'],
          },
        ],
      },
      {
        id: 'ch03-sec-05',
        stepNumber: 5,
        heading: "Desvio de Ouro: Lon Lon Ranch (Epona's Song & Bottle #1)",
        paragraphs: [
          'Antes de rumar a *Kakariko*, faça uma visita obrigatória a **Lon Lon Ranch** bem no centro de *Hyrule Field* durante o **dia**! Entre no curral central, aproxime-se de **Malon** ao lado da pequena potra **Epona** e saque sua *Fairy Ocarina*: ela ensinará a doce **Epona’s Song** (`[BTN:C-Up] [BTN:C-Left] [BTN:C-Right]` duas vezes)!',
          'Em seguida, entre na casa à esquerda da entrada do rancho e fale com **Talon** para jogar o minigame das **Super Cuccos** (10 Rupees): encontre as 3 galinhas especiais em 30 segundos para conquistar sua **1ª Empty Bottle** (`bt-01`, cheia de leite)! Por fim, vá ao fundo esquerdo do cercado externo, entre na **Torre de Pedra / Silo** e empurre os caixotes para revelar o buraco escondido com o **Piece of Heart #01**!',
        ],
        callouts: [
          {
            type: 'on-the-way',
            title: 'No Caminho (100%) — Pacote Completo de Lon Lon Ranch',
            body: 'Ainda no rancho, role contra a árvore no canto do curral (`gs-018`) e, quando anoitecer, olhe atrás da cerca de madeira perto do estábulo (`gs-019`)! *(As outras duas Skulltulas altas do rancho, `gs-020` e `gs-021`, ficam muito mais fáceis assim que você pegar o Boomerang no Cap. 7!)*',
            linkedCheckIds: ['song-02', 'bt-01', 'hp-01', 'gs-018', 'gs-019'],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CAPÍTULO 4 — KAKARIKO VILLAGE, GRAVEYARD, LOST WOODS & SACRED FOREST MEADOW
  // =========================================================================
  {
    slug: 'ch-04-kakariko-forest',
    chapterNumber: 4,
    pageRange: 'Págs. 32–39',
    era: 'Child',
    title: 'Kakariko Village, Graveyard & Lost Woods',
    subtitle: "Sun's Song, Hylian Shield grátis, 2ª Garrafa e Saria's Song na floresta",
    bannerImage: './images/banner-hyrule-field.jpg',
    summaryChecklistLabel: "Sun's Song, Saria's Song e Bottle #2 conquistadas",
    keyItems: ['Empty Bottle #2', "Sun's Song", 'Hylian Shield (Grátis)', "Saria's Song"],
    introDropCap:
      'Aos pés da imponente *Death Mountain* repousa a pacata **Kakariko Village**, lar de antigos segredos da Família Real e da família amaldiçoada da *House of Skulltula*. Antes de subir a montanha vulcânica, vamos garantir equipamentos preciosos sem gastar um único Rupee, dominar o poder de transformar dia em noite e revisitar nossa amiga **Saria** nas profundezas labirínticas de *Lost Woods*.',
    tacticalMap: {
      title: 'Circuito Kakariko, Cemitério & Labirinto de Lost Woods',
      subtitle: 'Da vila aos túmulos reais e o retorno musical a Sacred Forest Meadow',
      theme: 'forest',
      zones: [
        { label: 'Kakariko Village (Vila & Moinho)', x: 8, y: 12, w: 36, h: 36 },
        { label: 'Graveyard (Túmulo Real)', x: 52, y: 12, w: 40, h: 36 },
        { label: 'Lost Woods (Labirinto)', x: 10, y: 58, w: 40, h: 32 },
        { label: 'Sacred Forest Meadow', x: 58, y: 58, w: 34, h: 32 },
      ],
      connections: [
        { from: 1, to: 2 },
        { from: 2, to: 3 },
        { from: 3, to: 4 },
        { from: 4, to: 5, dashed: true },
        { from: 5, to: 6 },
      ],
      nodes: [
        { id: 1, x: 24, y: 24, label: 'Guarda & 7 Cuccos', kind: 'key' },
        { id: 2, x: 26, y: 40, label: 'House of Skulltula', kind: 'secret' },
        { id: 3, x: 64, y: 34, label: 'Hylian Shield Grátis', kind: 'item' },
        { id: 4, x: 80, y: 24, label: "Royal Tomb (Sun's Song)", kind: 'item' },
        { id: 5, x: 30, y: 74, label: 'Lost Woods & Skull Kids', kind: 'puzzle' },
        { id: 6, x: 75, y: 74, label: "Saria's Song", kind: 'item' },
      ],
    },
    sections: [
      {
        id: 'ch04-sec-01',
        stepNumber: 1,
        heading: 'Mostrando a Carta de Zelda & As 7 Cuccos de Anju (Bottle #2)',
        paragraphs: [
          'Chegue a *Kakariko Village* (leste de *Hyrule Field*), suba a escadaria até o portão norte rumo a *Death Mountain* e mostre **Zelda’s Letter** ao guarda: ele abre o portão imediatamente e ainda comenta sobre a **Happy Mask Shop** no *Market* (que acaba de abrir para negócio!).',
          'Enquanto estiver de dia na vila, fale com **Anju** (*Cucco Lady*) perto do cercado à direita e reúna suas **7 Cuccos** espalhadas para conquistar sua **2ª Empty Bottle** (`bt-02`)! Aproveite também para capturar alguns **Bugs** (insetos no chão embaixo de pedras perto da entrada da vila) dentro de uma garrafa — você vai precisar deles para *Gold Skulltulas* em solos macios!',
        ],
        callouts: [
          {
            type: 'on-the-way',
            title: 'No Caminho (100%) — 5 Gold Skulltulas de Kakariko + Keaton Mask!',
            body: 'Você pode limpar quase toda a vila de uma só vez: role na árvore da entrada (`gs-022`); à **noite**, acerte as 4 aranhas na pilha de tijolos da construção (`gs-023`), na parede da *House of Skulltula* (`gs-024`), na escada da torre de vigia com *Slingshot* (`gs-025`) e na lateral da casa de *Impa* (`gs-026`)! Quando passar pelo *Market*, pegue a *Keaton Mask* (`mk-01`) e venda ao guarda do portão por 15 Rupees!',
            linkedCheckIds: ['bt-02', 'mk-01', 'gs-022', 'gs-023', 'gs-024', 'gs-025', 'gs-026'],
          },
        ],
      },
      {
        id: 'ch04-sec-02',
        stepNumber: 2,
        heading: "Graveyard: Hylian Shield Grátis & A Tumba Real (Sun's Song)",
        paragraphs: [
          'Entre no **Graveyard** ao leste da vila. À **noite**, puxe para trás a lápide com flores à esquerda na fileira superior: lá embaixo repousa um baú contendo o **Hylian Shield** totalmente de graça (poupando 80 Rupees do *Market*!).',
          'Agora caminhe até o grande monumento no fundo do cemitério — a **Royal Family’s Tomb** —, pise sobre o símbolo da *Triforce* e toque **Zelda’s Lullaby**! Um raio parte a lápide, revelando uma cripta secreta: acabe com os *Keese* na primeira sala para abrir a porta, atravesse o corredor dos *ReDeads* correndo pela lateral (se um deles gritar e paralisar Link, sacuda `[BTN:Stick]` e aperte os botões rápido!) e leia a inscrição dos Irmãos Compositores no fundo para aprender a indispensável **Sun’s Song** (`song-04`)!',
        ],
        callouts: [
          {
            type: 'on-the-way',
            title: 'No Caminho (100%) — Segredos do Graveyard',
            body: 'Com a *Sun’s Song* nas mãos, faça o limpa no cemitério agora: (1) puxe a outra lápide com flores na fileira traseira, derrote o *ReDead* e toque *Sun’s Song* no baú secreto para `hp-14`; (2) entre 18h e 21h, pague 10 Rupees para **Dampé** cavar nos lotes de terra até desenterrar `hp-13`; e (3) despeje *Bugs* da sua garrafa no solo macio à esquerda para `gs-028`!',
            linkedCheckIds: ['song-04', 'hp-13', 'hp-14', 'gs-028'],
          },
        ],
      },
      {
        id: 'ch04-sec-03',
        stepNumber: 3,
        heading: 'Cruzando Lost Woods (O Mistério da Música)',
        paragraphs: [
          'Antes de encarar os Gorons em *Death Mountain*, volte rapidamente a *Kokiri Forest* e suba pela passagem alta ao norte para entrar em **Lost Woods**. Se escolher o túnel errado, você volta imediatamente à entrada — o segredo clássico está nos ouvidos: aproxime-se de cada passagem e siga sempre aquela em que a melodia alegre da flauta tocar mais alto!',
          'Na **primeira sala à esquerda**, suba no tronco diante do *Skull Kid* (voltaremos a ele em segundos com a canção da Saria!). Mais uma sala à esquerda, sob a ponte, dois *Skull Kids* desafiam você em um jogo de memória musical na Ocarina que vale um **Piece of Heart** (`hp-03`)!',
        ],
        callouts: [
          {
            type: 'puzzle-seal',
            title: 'Caminho Exato em Lost Woods até Sacred Forest Meadow',
            body: 'A partir da entrada principal de *Lost Woods*, tome esta sequência exata de túneis: **Direita → Esquerda → Direita → Esquerda → Frente → Esquerda → Direita**!',
          },
        ],
      },
      {
        id: 'ch04-sec-04',
        stepNumber: 4,
        heading: "Sacred Forest Meadow & Saria's Song",
        paragraphs: [
          'Logo na entrada de *Sacred Forest Meadow*, um feroz **Wolfos** salta diante do portão! Defenda sua patada com `[BTN:R]` e contra-ataque com *Jump Attack* (`[BTN:Z] + [BTN:A]`) para abrir a grade. Percorra o labirinto de sebes desviando das nozes dos *Mad Scrubs* até encontrar **Saria** sentada diante do templo misterioso.',
          'Ela ensinará **Saria’s Song** (`[BTN:C-Down] [BTN:C-Right] [BTN:C-Left]` duas vezes) — além de permitir conversar com ela de qualquer lugar de Hyrule, essa é a melodia favorita do líder Goron **Darunia**!',
        ],
        callouts: [
          {
            type: 'on-the-way',
            title: 'No Caminho (100%) — Recompensas Imediatas em Lost Woods!',
            body: 'Na volta para *Kokiri Forest*, dê uma passada rápida nos desvios de *Lost Woods*: (1) toque *Saria’s Song* para o *Skull Kid* solitário (1 sala à esquerda da entrada) para ganhar `hp-02`; (2) vença o jogo musical dos dois *Skull Kids* perto da ponte para `hp-03`; (3) acerte 3x 100 pontos no alvo pendurado na árvore (1 sala à direita) para a *Bullet Bag*; e (4) solte *Bugs* nos dois solos macios (`gs-008` perto da ponte e `gs-009` no *Forest Stage*)!',
            linkedCheckIds: ['song-03', 'hp-02', 'hp-03', 'gs-008', 'gs-009'],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CAPÍTULO 5 — DEATH MOUNTAIN, GORON CITY & DODONGO'S CAVERN
  // =========================================================================
  {
    slug: 'ch-05-dodongos-cavern',
    chapterNumber: 5,
    pageRange: 'Págs. 40–49',
    era: 'Child',
    title: "Death Mountain, Goron City & Dodongo's Cavern",
    subtitle: "Goron's Bracelet, Bomb Bag, o crânio gigante e King Dodongo",
    bannerImage: './images/banner-fire-mountain.jpg',
    relic: { name: "Goron's Ruby", icon: 'goron-ruby' },
    summaryChecklistLabel: "Dodongo's Cavern vencida & Goron's Ruby conquistado",
    keyItems: ["Goron's Bracelet", 'Bomb Bag', "Goron's Ruby", 'Spin Attack', "Din's Fire"],
    introDropCap:
      'Uma nuvem de fumaça vermelha paira sobre o cume de *Death Mountain*, e os robustos Gorons sofrem de fome desde que uma pedra colossal selou sua mina de rochas saborosas. Munido de *Saria’s Song* e do *Hylian Shield*, suba a trilha vulcânica para conquistar a confiança de **Darunia**, dominar o poder explosivo das bombas e descer às entranhas ardentes de *Dodongo’s Cavern*!',
    tacticalMap: {
      title: "Mapa Tático — Goron City & Dodongo's Cavern",
      subtitle: 'Da dança de Darunia ao grande crânio central e o covil de King Dodongo',
      theme: 'cavern',
      zones: [
        { label: 'Goron City & Sala de Darunia', x: 6, y: 8, w: 30, h: 28 },
        { label: 'Salão Central do Crânio (1F)', x: 42, y: 40, w: 28, h: 32, shape: 'ellipse' },
        { label: 'Ala Leste (Baby Dodongos)', x: 74, y: 38, w: 22, h: 32 },
        { label: 'Ala Oeste (Lizalfos & Bomb Bag)', x: 6, y: 42, w: 30, h: 34 },
        { label: 'Ponte dos Olhos & Chefe (2F/B1)', x: 38, y: 78, w: 34, h: 18 },
      ],
      connections: [
        { from: 1, to: 2 },
        { from: 2, to: 3 },
        { from: 3, to: 4 },
        { from: 4, to: 5 },
        { from: 5, to: 6 },
      ],
      nodes: [
        { id: 1, x: 20, y: 22, label: "Darunia (Goron Bracelet)", kind: 'item' },
        { id: 2, x: 56, y: 56, label: 'Entrada da Caverna', kind: 'start' },
        { id: 3, x: 85, y: 54, label: 'Escadaria de Bombas', kind: 'puzzle' },
        { id: 4, x: 20, y: 58, label: 'Lizalfos & Bomb Bag', kind: 'item' },
        { id: 5, x: 56, y: 46, label: 'Explodir Olhos do Crânio', kind: 'key' },
        { id: 6, x: 56, y: 87, label: 'Boss: King Dodongo', kind: 'boss' },
      ],
    },
    sections: [
      {
        id: 'ch05-sec-01',
        stepNumber: 1,
        heading: "Subindo a Montanha & Animando Darunia em Goron City",
        paragraphs: [
          'Passe pelo portão norte de *Kakariko Village* e suba **Death Mountain Trail** derrotando *Tektites* (se vir uma parede cinza rachada à direita no meio da subida, lembre-se dela assim que tiver bombas!). Entre em **Goron City** no topo da primeira encosta.',
          'Desça até o piso mais baixo diante da grande porta fechada, fique sobre o tapete da *Triforce* e toque **Zelda’s Lullaby** para entrar na câmara de **Darunia**. O líder está mal-humorado demais para conversar — saque a Ocarina e toque **Saria’s Song**! Empolgado pela batida da floresta, *Darunia* dança euforicamente e presenteia Link com a **Goron’s Bracelet**, permitindo arrancar *Bomb Flowers*!',
        ],
        callouts: [
          {
            type: 'on-the-way',
            title: 'No Caminho (100%) — Vaso Giratório de Goron City',
            body: 'Pegue um *Deku Stick*, acenda na tocha da sala de *Darunia* e corra acendendo todas as **4 tochas** ao redor do andar térreo de *Goron City* para fazer o enorme vaso no centro girar! Suba um andar, jogue uma *Bomb Flower* dentro do topo do vaso enquanto gira e acerte a cara feliz para ganhar o *Piece of Heart* `hp-18`! (Antes de sair da cidade, pegue também uma *Bomb Flower* na varanda externa à direita da entrada e arremesse por cima da cerca sobre a grande pedra abaixo para abrir a entrada de *Dodongo’s Cavern*!)',
            linkedCheckIds: ['hp-18'],
          },
        ],
      },
      {
        id: 'ch05-sec-02',
        stepNumber: 2,
        heading: "Entrando em Dodongo's Cavern & A Escadaria Explosiva",
        paragraphs: [
          'Exploda a parede logo na entrada usando a *Bomb Flower* lateral e pule pelos pilares sobre a lava até o colossal **Salão do Crânio de Dodongo**. Observe o beiral à direita: siga pela porta leste (abrindo a parede com *Bomb Flower*), derrote os **Baby Dodongos** (eles explodem ao morrer, abrindo a passagem se estiverem perto de rachaduras!) e pegue o **Dungeon Map**.',
          'Na grande sala da escadaria de pedra bloqueada por uma fila de *Bomb Flowers*, note uma pequena lacuna no meio da fileira: arranque a *Bomb Flower* lateral e coloque-a exatamente no espaço vazio para disparar uma reação em cadeia que desce a imensa escadaria até o `2F`!',
        ],
        callouts: [
          {
            type: 'on-the-way',
            title: 'No Caminho (100%) — Skulltulas da Ala Leste & Escadaria',
            body: 'Exploda a parede rachada no corredor dos *Baby Dodongos* para `gs-034`, e pegue `gs-035` nos cipós ao lado da escadaria gigante! (A alcova muito alta ali em cima, `gs-036`, só será alcançável quando adulto com *Scarecrow’s Song* + *Hookshot*.)',
            linkedCheckIds: ['gs-034', 'gs-035'],
          },
        ],
      },
      {
        id: 'ch05-sec-03',
        stepNumber: 3,
        heading: 'Duelo contra Lizalfos & Conquistando a Bomb Bag (2F)',
        paragraphs: [
          'Suba a escadaria gigante ao `2F`, entre à direita, empurre a estátua **Armos** certa sobre o botão (as outras acordam se tocadas!) e avance pelo corredor de fogo até a arena dos dois ágeis lagartos **Lizalfos**! Mantenha `[BTN:Z]` e `[BTN:R]` erguidos, espere o salto deles e contra-ataque com *Jump Attack* para vencer sem arranhões.',
          'Na sala seguinte, atire com o *Fairy Slingshot* nos dois olhos dourados para apagar os pilares de fogo, passe pela segunda dupla de *Lizalfos* e alcance o grande baú reluzente contendo a **Bomb Bag**! Agora você pode carregar e plantar bombas em qualquer lugar de Hyrule!',
        ],
        callouts: [
          {
            type: 'on-the-way',
            title: 'No Caminho (100%) — Skulltula das Lâminas',
            body: 'Ao cruzar a ponte acima do salão central após pegar a *Bomb Bag*, exploda a parede falsa na sala das lâminas móveis (`gs-037`) antes de acender os olhos do crânio!',
            linkedCheckIds: ['gs-037'],
          },
        ],
      },
      {
        id: 'ch05-sec-04',
        stepNumber: 4,
        heading: 'Iluminando os Olhos do Crânio Gigante & O Chefe',
        paragraphs: [
          'Pise no botão na ponte metálica do `2F` para erguer um atalho permanente, depois olhe para os **dois buracos na ponte** diretamente acima das órbitas vazias da gigantesca caveira de pedra abaixo!',
        ],
        callouts: [
          {
            type: 'puzzle-seal',
            title: 'Como Abrir a Boca do Crânio de Dodongo',
            body: 'Fique ao lado de cada buraco da ponte, saque uma **Bomb** e deixe-a cair lá embaixo (aperte `[BTN:A]` parado perto da borda para soltar sem arremessar longe) — quando ambas as órbitas se acenderem em vermelho vivo, a boca colossal se escancara lá no `1F`!',
          },
        ],
      },
      {
        id: 'ch05-sec-05',
        stepNumber: 5,
        heading: 'O Labirinto de Blocos & King Dodongo',
        paragraphs: [
          'Entre pela boca aberta do crânio gigante! No corredor interno (`gs-038` fica atrás da parede bombardeável perto da estátua *Armos* à direita!), suba pela beirada da sala de blocos, empurre o bloco cinza lá do topo para dentro do encaixe no centro da sala (abrindo a porta final) e exploda o **quadrado rachado no centro do chão** para cair na arena de lava de **King Dodongo**!',
          'Com a derrota do dinossauro, *Darunia* nomeia Link seu *"Irmão de Sangue"* e entrega a segunda Pedra Espiritual: o reluzente **Goron’s Ruby**!',
        ],
        callouts: [
          {
            type: 'on-the-way',
            title: 'No Caminho (100%) — Colheita Explosiva Pós-Caverna!',
            body: 'Agora que você possui a **Bomb Bag**, antes de seguir para o rio dos Zoras, faça esta ronda rápida de 5 minutos que rende upgrades gigantescos: (1) **Suba ao topo da Death Mountain** defendendo as pedras cadentes com o *Hylian Shield* agachado (`[BTN:R]`) para ganhar **Spin Attack & Barra de Magia** (`up-01`) na *Great Fairy*! (2) Entre rapidinho na cratera para pegar `hp-19` no paredão e `gs-041` no caixote! (3) Deixe a coruja levar você voando do topo direto ao telhado da casa de *Impa* em *Kakariko* para `hp-09`! (4) Exploda o pedregulho no caminho do *Hyrule Castle* para ganhar a magia **Din’s Fire** (`up-02`)! (5) Pegue ainda `hp-17` sobre a caverna, `gs-030` na parede da subida, `gs-039` no labirinto de pedras de *Goron City* (e pare o Goron rolante no 3º andar com bomba para a *Big Bomb Bag* `up-10`!), `hp-05` no *Bombchu Bowling* e `mk-02`/`mk-03` na *Happy Mask Shop*!',
            linkedCheckIds: ['up-01', 'up-02', 'up-10', 'hp-17', 'hp-19', 'hp-09', 'hp-05', 'gs-030', 'gs-038', 'gs-039', 'gs-041', 'mk-02', 'mk-03'],
          },
        ],
      },
    ],
    boss: {
      name: 'King Dodongo',
      title: 'Infernal Dinosaur',
      recommendedGear: ['Bomb Bag (cheia!)', 'Hylian Shield', 'Kokiri Sword ou Deku Sticks'],
      overview:
        'O descomunal dinossauro blindado patrulha um anel de pedra ao redor de um poço de lava, alternando entre inspirar profundamente para cuspir fogo e se enrolar em uma roda espinhosa mortal!',
      sealedWeaknessAndTactics: [
        '**Passo 1 — Alimente o Monstro com Bombas**: Mantenha-se a meia distância. Quando *King Dodongo* abrir bem a bocarra e começar a **sugar o ar** antes do jato de fogo, arremesse uma **Bomb** (ou uma *Bomb Flower* da arena) direto dentro da garganta dele!',
        '**Passo 2 — Ataque Enquanto Ele Tomba**: A explosão interna derruba o gigante de lado — corra imediatamente e acerte **Jump Attacks** (`[BTN:Z] + [BTN:A]`) com a espada ou *Deku Stick*!',
        '**Passo 3 — Sobrevivendo ao Rolo Compressor**: Logo após levantar, ele se enrola e rola em alta velocidade pela borda da arena. Basta encostar na beirada interna perto da lava (ou se agachar sob o **Hylian Shield** segurando `[BTN:R]`) para sair totalmente ileso até a próxima bocada!',
      ],
    },
  },

  // =========================================================================
  // CAPÍTULO 6 — ZORA'S RIVER, ZORA'S DOMAIN & LAKE HYLIA
  // =========================================================================
  {
    slug: 'ch-06-zora-waters',
    chapterNumber: 6,
    pageRange: 'Págs. 50–57',
    era: 'Child',
    title: "Zora's River, Zora's Domain & Lake Hylia",
    subtitle: 'Magic Beans, Silver Scale, a garrafa de Ruto e o caminho até Lord Jabu-Jabu',
    bannerImage: './images/banner-water-sanctuary.jpg',
    summaryChecklistLabel: "Silver Scale, Ruto's Letter e acesso a Zora's Fountain liberados",
    keyItems: ['Magic Beans', 'Silver Scale', "Empty Bottle #3 (Ruto's Letter)", "Scarecrow's Song"],
    introDropCap:
      'A busca pela terceira e última *Spiritual Stone* leva Link às águas cristalinas do leste de Hyrule. Ao longo das corredeiras de *Zora’s River*, descobriremos o excêntrico vendedor de *Magic Beans*, a majestosa gruta azulada de *Zora’s Domain* e um pedido de socorro selado dentro de uma garrafa no fundo de *Lake Hylia*.',
    tacticalMap: {
      title: 'Rota das Águas — Rio Zora, Domínio & Lake Hylia',
      subtitle: 'Da compra dos Magic Beans até o mergulho pela garrafa de Ruto',
      theme: 'water',
      zones: [
        { label: "Zora's River (Corredeiras & Sapos)", x: 6, y: 46, w: 38, h: 36 },
        { label: "Zora's Domain (Salão Real)", x: 52, y: 12, w: 40, h: 36 },
        { label: "Zora's Fountain (Jabu-Jabu)", x: 58, y: 54, w: 34, h: 24 },
        { label: 'Lake Hylia (Atalho Aquático)', x: 8, y: 10, w: 36, h: 30, shape: 'ellipse' },
      ],
      connections: [
        { from: 1, to: 2 },
        { from: 2, to: 3 },
        { from: 3, to: 4 },
        { from: 4, to: 5 },
        { from: 5, to: 6 },
      ],
      nodes: [
        { id: 1, x: 16, y: 68, label: 'Magic Beans & Cucco', kind: 'item' },
        { id: 2, x: 36, y: 56, label: "Zelda's Lullaby (Cachoeira)", kind: 'puzzle' },
        { id: 3, x: 72, y: 26, label: 'Diving Game (Silver Scale)', kind: 'item' },
        { id: 4, x: 26, y: 24, label: "Lake Hylia: Ruto's Letter", kind: 'key' },
        { id: 5, x: 72, y: 38, label: 'Entregar Carta ao Rei', kind: 'key' },
        { id: 6, x: 75, y: 66, label: 'Peixe para Jabu-Jabu', kind: 'boss' },
      ],
    },
    sections: [
      {
        id: 'ch06-sec-01',
        stepNumber: 1,
        heading: "Zora's River: Magic Beans & O Voo da Cucco",
        paragraphs: [
          'Siga para o leste de *Hyrule Field* até a entrada de **Zora’s River** e exploda as rochas que bloqueiam a passagem. Role na árvore da entrada (`gs-043`) e converse com o simpático comerciante gordinho à esquerda vendendo **Magic Beans** — plante o primeiro (`mb-01`) bem ao lado dele e compre quantos feijões seu bolso permitir (vale plantar `mb-02` a `mb-07` em suas viagens de infância!).',
          'Agarre a **Cucco** perto da entrada e carregue-a rio acima (se ela escapar, volte à entrada que outra aparece): com ela nas mãos, você alcança facilmente os dois *Pieces of Heart* suspensos do rio (`hp-21` no pilar do meio e `hp-22` no platô alto à direita da cachoeira!). No final do rio, pise sobre o símbolo da *Triforce* diante da cachoeira gigante e toque **Zelda’s Lullaby** para abrir a cortina d’água rumo a **Zora’s Domain**!',
        ],
        callouts: [
          {
            type: 'on-the-way',
            title: "No Caminho (100%) — Extras de Zora's River",
            body: 'Garanta já `hp-21`, `hp-22`, `mb-01`, `gs-043` (árvore de entrada) e `gs-044` (escada perto da cachoeira à noite). E aproveite para ir plantando seus *Magic Beans* (`mb-02` a `mb-07`) conforme passar por *Kokiri*, *Lost Woods*, *Graveyard*, *Death Mountain* e *Lake Hylia*!',
            linkedCheckIds: ['hp-21', 'hp-22', 'mb-01', 'gs-043', 'gs-044'],
          },
        ],
      },
      {
        id: 'ch06-sec-02',
        stepNumber: 2,
        heading: "Zora's Domain: Silver Scale & O Baú da Cachoeira",
        paragraphs: [
          'Suba a rampa em espiral dentro da belíssima gruta de **Zora’s Domain**, converse brevemente com o preocupado **King Zora** no trono e vire à esquerda para encontrar o Zora organizador do **Diving Game** no topo da cachoeira!',
          'Pague 20 Rupees e mergulhe lá embaixo coletando todas as **5 Rupees azuis** no fundo da piscina antes que o tempo acabe (pressione `[BTN:A]` para afundar!). Volte para falar com ele e receba a **Silver Scale** (`up-12`), que permite mergulhar muito mais fundo!',
        ],
        callouts: [
          {
            type: 'on-the-way',
            title: "No Caminho (100%) — Piece of Heart das Tochas de Zora's Domain",
            body: 'Antes de deixar a gruta, acenda um *Deku Stick* na tocha ao lado do *King Zora* (ou na loja), desça correndo e acenda todas as tochas apagadas — incluindo as duas na água rasa atrás da cachoeira do térreo — para revelar o baú com `hp-25`!',
            linkedCheckIds: ['up-12', 'hp-25'],
          },
        ],
      },
      {
        id: 'ch06-sec-03',
        stepNumber: 3,
        heading: "Mergulho até Lake Hylia: Ruto's Letter, Pescaria & Espantalho!",
        paragraphs: [
          'Ainda na parte baixa de *Zora’s Domain*, entre no túnel aquático à esquerda da loja e **mergulhe profundamente** (`[BTN:A]`) pelo portal submerso — um atalho mágico leva Link direto para **Lake Hylia**!',
          'Bem ali perto dos pilares submersos no fundo do lago brilha uma garrafa: mergulhe novamente para resgatar sua **3ª Empty Bottle** contendo a **Ruto’s Letter** (`bt-03`)! Antes de retornar a *Zora’s Domain*, aproveite a viagem em *Lake Hylia* para duas paradas clássicas:',
        ],
        bullets: [
          '**Gravar sua Scarecrow’s Song**: Aproxime-se do espantalho **Bonooru** próximo ao *Lakeside Laboratory*, saque a Ocarina e toque uma melodia própria de **8 notas** (anote-a no nosso **Apêndice da Ocarina**!). Ela destrava atalhos e *Gold Skulltulas* raras quando você for adulto!',
          '**Fishing Pond (`hp-29`)**: Entre na cabana de pesca na margem leste (20 Rupees), lance a isca perto dos troncos no centro e pesque um peixe de **10 libras ou mais** para ganhar um *Piece of Heart*!',
        ],
        callouts: [
          {
            type: 'on-the-way',
            title: 'No Caminho (100%) — Tesouros de Lake Hylia & Hyrule Field',
            body: 'Plante um *Magic Bean* (`mb-07`) ao lado do laboratório (solte *Bugs* antes para `gs-056`!), pegue `gs-055` à noite na ilhota dos pilares de pedra, `hp-29` na pescaria e, ao voltar por *Hyrule Field*, exploda o chão dentro da cerca quadrada perto da entrada do lago para comprar `hp-07` por 10 Rupees!',
            linkedCheckIds: ['bt-03', 'hp-29', 'hp-07', 'mb-07', 'gs-055', 'gs-056'],
          },
        ],
      },
      {
        id: 'ch06-sec-04',
        stepNumber: 4,
        heading: 'Entregando a Carta & A Oferenda ao Lord Jabu-Jabu',
        paragraphs: [
          'Volte pelo túnel aquático até *Zora’s Domain* e **use a garrafa com Ruto’s Letter diante do King Zora**: em uma das animações mais demoradas e hilárias de 1998 (*"mweep... mweep... mweep..."*), o monarca desliza lentamente para o lado, liberando sua garrafa vazia e abrindo a passagem para **Zora’s Fountain**!',
          'Antes de subir até a baleia guardiã **Lord Jabu-Jabu**, **capture um peixe vivo** nadando na água rasa de *Zora’s Domain* usando uma *Empty Bottle*! Em *Zora’s Fountain*, fique diante da boca fechada do gigante e **solte o peixe na água** — *Lord Jabu-Jabu* abre a bocarra para abocanhá-lo e engole Link junto, dando início à 3ª masmorra!',
        ],
      },
    ],
  },

  // =========================================================================
  // CAPÍTULO 7 — INSIDE JABU-JABU'S BELLY & TEMPLE OF TIME
  // =========================================================================
  {
    slug: 'ch-07-jabu-jabu',
    chapterNumber: 7,
    pageRange: 'Págs. 58–67',
    era: 'Child',
    title: "Inside Jabu-Jabu's Belly & Temple of Time",
    subtitle: 'Resgatando Princess Ruto, o Boomerang, Barinade e o despertar na Master Sword',
    bannerImage: './images/banner-water-sanctuary.jpg',
    relic: { name: "Zora's Sapphire", icon: 'zora-sapphire' },
    summaryChecklistLabel: '3 Pedras Espirituais reunidas & Door of Time aberta',
    keyItems: ['Boomerang', "Zora's Sapphire", 'Ocarina of Time', 'Song of Time', 'Master Sword'],
    introDropCap:
      'As entranhas orgânicas de *Lord Jabu-Jabu* pulsam com eletricidade e parasitas invasores! Além de enfrentar choques de *Biri* e *Bari*, Link terá de escoltar a temperamental **Princess Ruto** nos ombros para acionar botões duplos, conquistar o versátil **Boomerang** e preparar o grande ponto de virada da história no *Temple of Time*.',
    tacticalMap: {
      title: "Anatomia Tática — Inside Jabu-Jabu's Belly",
      subtitle: 'Da queda com Ruto ao Boomerang, os 3 tentáculos e a câmara de Barinade',
      theme: 'water',
      zones: [
        { label: 'Estômago & Poço dos Buracos (1F)', x: 24, y: 12, w: 52, h: 26 },
        { label: 'Câmara da Princesa Ruto (B1)', x: 24, y: 44, w: 52, h: 22 },
        { label: 'Sala do Boomerang & Tentáculos', x: 6, y: 70, w: 42, h: 24 },
        { label: 'Bigocto & Covil de Barinade', x: 54, y: 70, w: 40, h: 24 },
      ],
      connections: [
        { from: 1, to: 2 },
        { from: 2, to: 3 },
        { from: 3, to: 4 },
        { from: 4, to: 5 },
        { from: 5, to: 6 },
      ],
      nodes: [
        { id: 1, x: 35, y: 24, label: 'Entrada & Elevador', kind: 'start' },
        { id: 2, x: 50, y: 55, label: 'Resgatar Princess Ruto', kind: 'key' },
        { id: 3, x: 25, y: 82, label: 'Stingers & Boomerang', kind: 'item' },
        { id: 4, x: 64, y: 24, label: '3 Tentáculos Parasitas', kind: 'puzzle' },
        { id: 5, x: 66, y: 82, label: 'Minichefe: Bigocto', kind: 'key' },
        { id: 6, x: 85, y: 82, label: 'Boss: Barinade', kind: 'boss' },
      ],
    },
    sections: [
      {
        id: 'ch07-sec-01',
        stepNumber: 1,
        heading: 'Encontrando Princess Ruto no Subsolo B1',
        paragraphs: [
          'Acerte o nó de carne pendurado no teto da entrada com o *Fairy Slingshot* para abrir a primeira passagem, desvie das águas-vivas *Biri* (não as corte com a espada sem proteção para não levar choque!) e atravesse a sala do elevador central até a **Câmara dos Buracos**.',
          'Fale com **Princess Ruto** — teimosa, ela cai no buraco central! Pule atrás dela até o **B1**, converse **duas vezes** com ela até ela aceitar ser carregada no colo (`[BTN:A]`) e leve-a pela porta aberta. (Dica: se você soltar *Ruto* e ela sumir, basta voltar à primeira sala do `B1`!).',
        ],
        callouts: [
          {
            type: 'on-the-way',
            title: 'No Caminho (100%) — 3 Gold Skulltulas Iniciais de Jabu-Jabu',
            body: 'Na sala onde você eleva o nível da água pisando no botão e acerta o nó do teto, há `gs-051` nos cipós; e na sala do poço do `B1` onde *Ruto* caiu (que você volta a visitar descendo pelo buraco direito do 1F!), há duas juntas nas paredes: `gs-052` e `gs-053`!',
            linkedCheckIds: ['gs-051', 'gs-052', 'gs-053'],
          },
        ],
      },
      {
        id: 'ch07-sec-02',
        stepNumber: 2,
        heading: 'O Boomerang & Os Três Tentáculos Parasitas',
        paragraphs: [
          'Com *Ruto* nos ombros, retorne ao grande salão dos buracos no `1F` usando a plataforma elevada, atravesse o corredor dos **3 tentáculos bloqueando passagens** e entre na sala à direita (pise no botão azul colocando *Ruto* sobre ele — ou solte-a em cima do botão azul para manter a porta aberta!).',
          'Derrote as quatro arraias **Stingers** (atire quando saltarem da água ou acerte com *Deku Nuts*!) para revelar o grande baú do **Boomerang**! A partir de agora, o *Boomerang* destrói *Biris*, atordoa inimigos, busca itens através de grades e corta os três **Tentáculos Parasitas**: comece pelo **vermelho** (sala esquerda → *Dungeon Map*), depois o **azul** (sala direita → *Compass*) e por fim o **verde**!',
        ],
      },
      {
        id: 'ch07-sec-03',
        stepNumber: 3,
        heading: 'Minichefe Bigocto & A Câmara de Barinade',
        paragraphs: [
          'Retorne ao salão dos buracos agora desobstruído e pule no buraco mais à **esquerda** (aquele antes guardado pelo tentáculo verde!) para cair numa plataforma elevada do `B1`. Coloque *Ruto* diante da *Zora’s Sapphire* — ela é raptada para o andar de cima e o octópode blindado **Bigocto** desce para o combate!',
        ],
        callouts: [
          {
            type: 'puzzle-seal',
            title: 'Como Derrotar o Minichefe Bigocto Sem Dificuldade',
            body: 'Atire o **Boomerang** nele assim que ele começar a girar ou avançar: ele trava de costas revelando seu **núcleo verde brilhante**! Corra para trás dele e acerte um *Jump Attack* com *Deku Stick* ou espada — apenas dois ou três acertos resolvem!',
          },
        ],
      },
      {
        id: 'ch07-sec-04',
        stepNumber: 4,
        heading: 'Plataformas de Choque & O Chefe Barinade',
        paragraphs: [
          'Suba na plataforma central após derrotar *Bigocto*, use o **Boomerang** para paralisar as duas plataformas gelatinosas azuis e atravessá-las (pegue a 4ª e última *Gold Skulltula* da dungeon, `gs-054`, nos cipós da sala seguinte!) e acerte o interruptor de carne escondido atrás da membrana usando o *Boomerang* em arco para abrir a porta de **Barinade**!',
          'Ao derrotar o parasita elétrico, *Princess Ruto* entrega a terceira e última Pedra Espiritual: o reluzente **Zora’s Sapphire**!',
        ],
        callouts: [
          {
            type: 'on-the-way',
            title: 'No Caminho (100%) — Fechamento da Infância Antes da Master Sword!',
            body: 'Agora com o **Boomerang** e as 3 Pedras em mãos, vale fazer uma última turnê opcional como *Child Link* antes de avançar a história: (1) pegue **Farore’s Wind** (`up-03`) explodindo a parede na ilha sudeste de *Zora’s Fountain* (e `gs-048`/`gs-049`); (2) visite **Gerudo Valley** com uma *Cucco* para `hp-32`, `hp-33`, `mb-08`, `gs-086` e `gs-087`; (3) complete a **Happy Mask Shop** vendendo o *Bunny Hood* ao corredor de *Hyrule Field* (`mk-04`) e pegue o **Deku Nut Upgrade** no *Forest Stage* com a *Mask of Truth* (`up-08` — faça antes da *Master Sword*!); e (4) colete com o *Boomerang* as últimas aranhas infantis: `gs-007` (Deku Tree), `gs-020`/`gs-021` (Lon Lon), `gs-029` (Graveyard) e `gs-057` (Lake Hylia)!',
            linkedCheckIds: ['gs-054', 'up-03', 'mk-04', 'up-08', 'hp-32', 'hp-33', 'mb-08', 'gs-007', 'gs-048', 'gs-049'],
          },
        ],
      },
      {
        id: 'ch07-sec-05',
        stepNumber: 5,
        heading: 'O Retorno ao Castelo, Song of Time & O Temple of Time',
        paragraphs: [
          'Aproxime-se da ponte levadiça do **Hyrule Market**: o céu escurece em uma tempestade repentina e uma cena inesquecível muda o destino de Hyrule para sempre! Após o confronto na ponte, mergulhe no fosso diante do castelo para resgatar a sagrada **Ocarina of Time** e aprender em visão a solene **Song of Time** (`[BTN:C-Right] [BTN:A] [BTN:C-Down]` duas vezes)!',
          'Siga para o leste do *Market* e entre na majestosa catedral branca — o **Temple of Time**. Posicione-se diante do Altar do Tempo, toque a **Song of Time** (`song-05`) para encaixar as três Pedras Espirituais e abrir a monumental *Door of Time*. Na câmara interior repousa a lendária **Master Sword**: aproxime-se do pedestal e pressione `[BTN:A]` para empunhar a Lâmina Banidora do Mal!',
        ],
        callouts: [
          {
            type: 'story-spoiler',
            title: 'O Preço da Master Sword — A Virada da História!',
            body: 'Ao retirar a *Master Sword*, Link descobre tarde demais que abriu o caminho para o **Sacred Realm**, permitindo que **Ganondorf** roubasse a *Triforce*! Por ser jovem demais para empunhar a espada, o espírito de Link fica selado por **7 longos anos** até despertar como **Adult Link**, o *Hero of Time* — com toda Hyrule transformada pelas trevas!',
            linkedCheckIds: ['song-05'],
          },
        ],
      },
    ],
    boss: {
      name: 'Barinade',
      title: 'Bio-Electric Anemone',
      recommendedGear: ['Boomerang (indispensável!)', 'Kokiri Sword ou Deku Sticks', 'Empty Bottle com Fairy (precaução)'],
      overview:
        'A anêmona bioelétrica gigante gira no centro do estômago de *Jabu-Jabu*, protegida por uma cortina rotativa de *Biris* eletrizados e ancorada ao teto por três tentáculos pulsantes!',
      sealedWeaknessAndTactics: [
        '**Fase 1 — Corte os 3 Tentáculos do Teto**: Mantenha-se em movimento lateral contínuo (`[BTN:Z]` travado + andar de lado) para escapar dos raios elétricos! Mire em cada um dos **3 tentáculos grossos** que ligam *Barinade* ao teto e arremesse o **Boomerang** para cortá-los um a um.',
        '**Fase 2 — Quebre o Escudo de Águas-Vivas**: Solta no chão, *Barinade* cerca-se de uma roda de *Biris*. Trave `[BTN:Z]` no corpo central e acerte o **Boomerang** para paralisar o núcleo, depois use o próprio *Boomerang* para eliminar os *Biris* ao redor!',
        '**Fase 3 — Ataque Final no Núcleo Azul**: Assim que a barreira de *Biris* desaparecer (na primeira e na segunda leva!), atordoe *Barinade* com o **Boomerang** enquanto ela corre pela arena e descarregue **Jump Attacks** (`[BTN:Z] + [BTN:A]`) com *Deku Sticks* ou espada até derreter a anêmona!',
      ],
    },
  },
];
