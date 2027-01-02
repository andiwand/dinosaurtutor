/* Die Leseübung auf Deutsch, in der Form, die reading.js beschreibt. "|" trennt Silben. */
READ.de = (() => {
  /* Artikel, Wort mit Silben, Zeichnung */
  const WORT = Object.fromEntries(
    [
      ['die', 'Son|ne', 'sun'],
      ['der', 'Mond', 'moon'],
      ['der', 'Stern', 'star'],
      ['die', 'Wol|ke', 'cloud'],
      ['der', 'Baum', 'tree'],
      ['die', 'Blu|me', 'flower'],
      ['der', 'Pilz', 'mushroom'],
      ['das', 'Blatt', 'leaf'],
      ['das', 'Haus', 'house'],
      ['der', 'Hut', 'hat'],
      ['der', 'Ball', 'ball'],
      ['das', 'Boot', 'boat'],
      ['das', 'Buch', 'book'],
      ['der', 'Vul|kan', 'volcano'],
      ['der', 'Ap|fel', 'apple'],
      ['das', 'Au|to', 'car'],
      ['die', 'Ba|na|ne', 'banana'],
      ['die', 'Bir|ne', 'pear'],
      ['die', 'To|ma|te', 'tomato'],
      ['die', 'Ka|rot|te', 'carrot'],
      ['die', 'Ra|ke|te', 'rocket'],
      ['die', 'Schne|cke', 'snail'],
      ['die', 'Schlan|ge', 'snake'],
      ['der', 'Re|gen|schirm', 'umbrella'],
      ['der', 'Fisch', 'fish'],
      ['die', 'Lei|ter', 'ladder'],
      ['die', 'Ker|ze', 'candle'],
      ['der', 'Schlüs|sel', 'key'],
      ['der', 'Kno|chen', 'bone'],
      ['die', 'Trom|mel', 'drum'],
      ['die', 'Tas|se', 'cup'],
      ['die', 'Bril|le', 'glasses'],
      ['die', 'Kro|ne', 'crown'],
      ['der', 'Di|no', 'dino'],
    ].map(word => [plain(word[1]), word]),
  );

  const FARBE = [
    ['blau|e', 1],
    ['ro|te', 6],
    ['grü|ne', 4],
    ['gel|be', 7],
  ];
  const NEBEN = [
    ['dem Baum', 'tree'],
    ['dem Haus', 'house'],
    ['der Blu|me', 'flower'],
    ['dem Au|to', 'car'],
    ['dem Pilz', 'mushroom'],
  ];
  const KOPF = [
    ['ei|ne Kro|ne', 3],
    ['ei|ne ro|te Hau|be', 1],
    ['ei|nen brau|nen Hut', 2],
    ['ei|nen blau|en Spitz|hut', 0],
  ];
  const HAT = [
    ['ei|nen Ball', 'ball'],
    ['ein Buch', 'book'],
    ['ei|nen Ap|fel', 'apple'],
    ['ei|ne Ker|ze', 'candle'],
    ['ei|ne Ka|rot|te', 'carrot'],
    ['ei|nen Schlüs|sel', 'key'],
  ];
  const ZAHL = [
      ['Zwei', 2],
      ['Drei', 3],
      ['Vier', 4],
    ],
    WETTER = [
      ['in der Son|ne', 'sun'],
      ['im Re|gen', 'rain'],
      ['in der Nacht', 'night'],
    ];

  const STIMMT = [
    ['Ein Fisch lebt im Was|ser.', 1],
    ['Die Son|ne scheint in der Nacht.', 0],
    ['Ei|ne Schne|cke ist schnel|ler als ein Au|to.', 0],
    ['Ein Ku|chen schmeckt süß.', 1],
    ['Im Win|ter kann es schnei|en.', 1],
    ['Ein Baum hat Schu|he an.', 0],
    ['Der T-Rex hat|te gro|ße Zäh|ne.', 1],
    ['Ei|ne Wo|che hat sie|ben Ta|ge.', 1],
    ['Ba|na|nen wach|sen un|ter dem Bett.', 0],
    ['Ein Hund kann bel|len.', 1],
    ['Mit den Oh|ren kann man hö|ren.', 1],
    ['Ein Schiff fährt auf der Wie|se.', 0],
    ['Di|nos le|gen Ei|er.', 1],
    ['Ei|ne Kat|ze hat sechs Bei|ne.', 0],
    ['Eis ist heiß.', 0],
    ['Aus ei|nem Vul|kan kann La|va kom|men.', 1],
    ['Ein E|le|fant passt in ei|ne Ta|sche.', 0],
    ['Ein Fahr|rad hat zwei Rä|der.', 1],
    ['Der Mond ist ein Stück Kä|se.', 0],
    ['Vö|gel kön|nen Nes|ter bau|en.', 1],
    ['Man putzt die Zäh|ne mit ei|nem Be|sen.', 0],
    ['Nach dem Mon|tag kommt der Diens|tag.', 1],
    ['Ei|ne Lei|ter hat Spros|sen.', 1],
    ['Im Som|mer tra|gen wir di|cke Hand|schu|he.', 0],
  ];

  const SATZ = [
    'Der Di|no frisst ein Blatt.',
    'Das Ei liegt im Nest.',
    'Heu|te scheint die Son|ne.',
    'Der T-Rex brüllt sehr laut.',
    'Im Wald wach|sen vie|le Pil|ze.',
    'Der klei|ne Di|no sucht sei|ne Ma|ma.',
    'Am A|bend wird es dun|kel.',
    'Mei|ne O|ma bäckt ei|nen Ku|chen.',
    'Der Vul|kan spuckt hei|ße La|va.',
    'Wir bau|en ei|ne ho|he Burg.',
    'Auf dem Baum sitzt ein Vo|gel.',
    'Das Ba|by schläft in der Höh|le.',
    'Mein Hund hat ein wei|ches Fell.',
    'Im Fluss schwimmt ein gro|ßer Fisch.',
  ];

  /* was sich reimt; kein Wort reimt sich auf eines aus einem anderen Paar */
  const REIM = [
    ['Haus', 'Maus'],
    ['Ho|se', 'Do|se'],
    ['Hand', 'Sand'],
    ['Tisch', 'Fisch'],
    ['Ha|se', 'Na|se'],
    ['Kopf', 'Topf'],
    ['Hund', 'Mund'],
    ['Baum', 'Traum'],
    ['Kat|ze', 'Tat|ze'],
    ['Bein', 'Stein'],
    ['Wol|le', 'Rol|le'],
    ['Buch', 'Tuch'],
    ['Ton|ne', 'Son|ne'],
    ['Fla|sche', 'Ta|sche'],
    ['Schlan|ge', 'Zan|ge'],
    ['Wut', 'Hut'],
  ];

  const GEGENTEIL = [
    ['groß', 'klein'],
    ['heiß', 'kalt'],
    ['hell', 'dun|kel'],
    ['laut', 'lei|se'],
    ['schnell', 'lang|sam'],
    ['alt', 'jung'],
    ['lang', 'kurz'],
    ['schwer', 'leicht'],
    ['nass', 'tro|cken'],
    ['voll', 'leer'],
    ['dick', 'dünn'],
    ['o|ben', 'un|ten'],
    ['auf', 'zu'],
    ['fröh|lich', 'trau|rig'],
    ['Tag', 'Nacht'],
    ['sau|ber', 'schmut|zig'],
  ];

  const STORY = [
    {
      t: 'Das Ei im Sand',
      x: 'Tim spielt am See. Er gräbt ein tie|fes Loch. Da fin|det er ein gro|ßes, grü|nes Ei. Tim legt sei|ne Ja|cke um das Ei. Es soll warm blei|ben. Am A|bend macht es knack! Ein klei|ner Di|no schaut her|aus und niest.',
      q: [
        ['Wo spielt Tim?', ['am See', 'im Wald', 'in der Schu|le']],
        ['Wel|che Far|be hat das Ei?', ['grün', 'blau', 'gelb']],
        [
          'Wo|mit wärmt Tim das Ei?',
          ['mit sei|ner Ja|cke', 'mit ei|nem Feu|er', 'mit hei|ßem Was|ser'],
        ],
        ['Was macht der klei|ne Di|no?', ['Er niest.', 'Er weint.', 'Er schläft.']],
      ],
    },
    {
      t: 'Rudi und der Vulkan',
      x: 'Ru|di ist ein T-Rex. Er wohnt ne|ben ei|nem Vul|kan. Je|den Mor|gen legt er ein Ei auf ei|nen hei|ßen Stein. Nach drei Mi|nu|ten ist das Früh|stück fer|tig. Heu|te ist der Stein kalt. Der Vul|kan schläft noch. Da|rum isst Ru|di ei|nen Ap|fel.',
      q: [
        ['Wo wohnt Ru|di?', ['ne|ben ei|nem Vul|kan', 'ne|ben ei|nem See', 'auf ei|nem Baum']],
        ['Wo|rauf legt Ru|di das Ei?', ['auf ei|nen Stein', 'auf ein Blatt', 'auf ei|nen Tel|ler']],
        [
          'Wa|rum ist der Stein kalt?',
          ['Der Vul|kan schläft.', 'Es hat ge|schneit.', 'Ru|di hat ihn ge|wa|schen.'],
        ],
        ['Was isst Ru|di heu|te?', ['ei|nen Ap|fel', 'ein Ei', 'ei|nen Fisch']],
      ],
    },
    {
      t: 'Der lange Hals',
      x: 'Lo|la ist ein Lang|hals. Sie ist trau|rig. Beim Ver|ste|cken wird sie im|mer zu|erst ge|fun|den. Ihr Hals schaut über je|den Busch! Dann fliegt der Ball auf ei|nen ho|hen Baum. Nie|mand kommt hin|auf. Nur Lo|la holt ihn ganz leicht her|un|ter. Al|le ju|beln.',
      q: [
        ['Wie ist Lo|la am An|fang?', ['trau|rig', 'mü|de', 'wü|tend']],
        ['Was spie|len die Di|nos zu|erst?', ['Ver|ste|cken', 'Fan|gen', 'Kar|ten']],
        ['Wo liegt der Ball dann?', ['auf ei|nem Baum', 'im Fluss', 'hin|ter ei|nem Busch']],
        [
          'Wa|rum kann Lo|la hel|fen?',
          ['Ihr Hals ist lang.', 'Sie kann flie|gen.', 'Sie hat ei|ne Lei|ter.'],
        ],
      ],
    },
    {
      t: 'Ein Geräusch in der Nacht',
      x: 'Es ist Nacht. Ben liegt im Zelt. Drau|ßen macht es: Schmatz, schmatz! Ist das ein Di|no? Ben nimmt sei|ne Ta|schen|lam|pe und schaut hin|aus. Da sitzt ein I|gel. Er frisst Bens Keks. Ben lacht und schenkt ihm ein Stück Bir|ne.',
      q: [
        ['Wo liegt Ben?', ['im Zelt', 'im Bett', 'im Au|to']],
        ['Was nimmt Ben in die Hand?', ['ei|ne Ta|schen|lam|pe', 'ei|nen Stock', 'ein Buch']],
        ['Wer sitzt drau|ßen?', ['ein I|gel', 'ein Di|no', 'ei|ne Kat|ze']],
        ['Was schenkt Ben dem Tier?', ['ein Stück Bir|ne', 'ei|nen Keks', 'ein Glas Milch']],
      ],
    },
    {
      t: 'Der wackelige Zahn',
      x: 'Der T-Rex Max hat ei|nen Wa|ckel|zahn. Er zieht am Zahn. Nichts pas|siert. Sei|ne Freun|din Stef|fi kit|zelt ihn am Bauch. Max muss laut la|chen. Plopp! Der Zahn fliegt in den Fluss. Ein Fisch bringt ihn zu|rück. Jetzt hat Max ei|ne Zahn|lü|cke.',
      q: [
        ['Was hat Max?', ['ei|nen Wa|ckel|zahn', 'Bauch|weh', 'ei|nen Ball']],
        ['Wo wird Max ge|kit|zelt?', ['am Bauch', 'am Fuß', 'am Hals']],
        ['Wo|hin fliegt der Zahn?', ['in den Fluss', 'in den Sand', 'in ein Nest']],
        ['Wer bringt den Zahn zu|rück?', ['ein Fisch', 'ein Vo|gel', 'die Ma|ma']],
      ],
    },
    {
      t: 'Im Museum',
      x: 'Am Sams|tag geht Emil mit O|pa ins Mu|se|um. Dort steht ein rie|si|ger Di|no aus Kno|chen. Emil zählt die Ze|hen. Es sind sechs. O|pa setzt sich auf ei|ne Bank und schläft ein. Er schnarcht laut. „Hör mal“, sagt ein Mäd|chen, „der Di|no schnarcht!“',
      q: [
        ['An wel|chem Tag ge|hen sie ins Mu|se|um?', ['am Sams|tag', 'am Mon|tag', 'am Sonn|tag']],
        ['Was zählt Emil?', ['die Ze|hen', 'die Zäh|ne', 'die Bän|ke']],
        ['Was macht O|pa auf der Bank?', ['Er schläft.', 'Er liest.', 'Er isst.']],
        ['Wer schnarcht wirk|lich?', ['O|pa', 'der Di|no', 'das Mäd|chen']],
      ],
    },
  ];

  return {
    voice: 'de-AT',
    words: WORT,
    spare: ['mo', 'lu', 'fi', 'ro', 'sa', 'be'],
    ask: {
      word: 'Welches Bild passt zum Wort?',
      build: 'Tippe die Silben an. Eine bleibt übrig.',
      scene: 'Welches Bild passt zum Satz?',
      fact: 'Stimmt das?',
      order: 'Tippe die Wörter in der richtigen Reihenfolge an.',
      rhyme: 'Welches Wort reimt sich?',
      opposite: 'Was ist das Gegenteil?',
    },
    yesNo: ['Ja', 'Nein'],
    facts: STIMMT,
    sentences: SATZ,
    rhymes: REIM,
    opposites: GEGENTEIL,
    stories: STORY,
    scenes: {
      colours: FARBE,
      beside: NEBEN,
      hats: KOPF,
      things: HAT,
      numbers: ZAHL,
      weather: WETTER,
      stands: (colour, thing) => `Der ${colour} Di|no steht ne|ben ${thing}.`,
      wears: hat => `Der Di|no trägt ${hat}.`,
      play: (number, weather) => `${number} Di|nos spie|len ${weather}.`,
      has: (one, other) => `Der Di|no hat ${one} und ${other}.`,
    },
    /* der, die or das */
    last() {
      const articles = ['der', 'die', 'das'],
        words = Object.values(WORT);
      return shuffled(
        articles.flatMap((art, i) =>
          dealFresh(
            'articles-' + art,
            words.filter(w => w[0] === art),
            [3, 3, 2][i],
            w => w[1],
          ),
        ),
      ).map(w => ({
        frage: 'der, die oder das?',
        pic: icon(w) + silben(w[1]),
        opts: articles,
        right: articles.indexOf(w[0]),
      }));
    },
  };
})();
