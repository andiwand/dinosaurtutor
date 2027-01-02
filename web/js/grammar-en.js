/* English grammar: word types, questions, filling in, changing words and stories. It offers the same functions as GRAM_DE in grammar-de.js. */
const GRAM_EN = (() => {
  /* ---------- content ----------
     The number after a word is its type: 1 noun, 2 verb, 3 adjective, 4 adverb. Others have none. */
  const EASY = [
    'The small3 dragon1 sleeps2 quietly4',
    'A brave3 knight1 slowly4 opens2 the door1',
    'The old3 wizard1 carefully4 reads2 a book1',
    'My hungry3 dog1 eats2 quickly4',
    'The fairy1 sings2 a happy3 song1',
    'A tiny3 mouse1 quickly4 hides2',
    'The queen1 wears2 a golden3 crown1',
    'The white3 unicorn1 jumps2 gracefully4',
    'The green3 frog1 croaks2 happily4',
    'The witch1 cooks2 a strange3 soup1',
    'A clever3 owl1 silently4 watches2 the forest1',
    'The moon1 shines2 brightly4',
    'The giant1 snores2 loudly4',
    'The children1 build2 a tall3 tower1',
    'A shy3 ghost1 softly4 closes2 the window1',
    'The cold3 wind1 blows2 wildly4',
    'The princess1 bravely4 climbs2 the mountain1',
    'The pirate1 finds2 an old3 map1',
    'The blue3 dinosaur1 suddenly4 sneezes2',
    'The cat1 waits2 patiently4',
  ];
  /* adjectives in -ly, adverbs without it, and words that can be more than one type */
  const HARD = [
    'The friendly3 giant1 waves2 cheerfully4',
    'Our race1 was2 long3',
    'The unicorn1 runs2 fast4',
    'The fast3 train1 never4 stops2',
    'She often4 drinks2 cold3 water1',
    'They always4 water2 the flowers1',
    'His dream1 was2 strange3',
    'I sometimes4 dream2 of dragons1',
    'The lonely3 star1 glows2 faintly4',
    'Yesterday4 we played2 a funny3 trick1',
    'The smell1 was2 awful3',
    'These flowers1 smell2 wonderful3',
    'He answered2 the hard3 question1 well4',
    'The twins1 worked2 hard4',
    'Her quick3 answer1 surprised2 us',
    'The silly3 monkey1 soon4 lost2 its balance1',
  ];
  /* eight steps each; the word with the number is the one in question */
  const STORY = [
    [
      'The Sleepy Dragon',
      [
        'A dragon1 lived in a cave near our village',
        'He was very sleepy3',
        'He snored loudly4 every day',
        'The noise woke2 the whole village',
        'So a clever3 girl went up to the cave',
        'She tickled2 the dragon on his nose',
        'The dragon suddenly4 sneezed',
        'Now he sleeps on a soft pillow1 and nobody hears him',
      ],
    ],
    [
      'The Cake Thief',
      [
        'The elf baked2 a cake for her birthday',
        'The cake1 smelled of honey',
        'A hungry3 bear came out of the forest',
        'He quietly4 climbed through the window',
        'The bear ate2 the whole cake',
        'Then the elf came home and was very sad3',
        'The bear1 said sorry to her',
        'Together they happily4 baked a new one',
      ],
    ],
    [
      'A Unicorn at School',
      [
        'On Monday a unicorn1 stood in our classroom',
        'The teacher gave it a chair, but the chair was tiny3',
        'The unicorn politely4 sat on the floor',
        'At lunch it ate2 the head teacher’s sandwich',
        'The head teacher angrily4 called the fire brigade',
        'But the children1 had an idea',
        'Now the unicorn cuts2 the grass of the school',
        'The grass has never been so short3',
      ],
    ],
    [
      'The Lost Star',
      [
        'One night a little star fell2 from the sky',
        'It landed softly4 in the grass',
        'The star1 missed its family',
        'Its light became weak3',
        'A kind3 owl heard it crying',
        'The owl carried2 the star up into the sky',
        'The star’s mother1 hugged it',
        'Since then it always4 shines for the owl',
      ],
    ],
  ];

  const TYPES = [
    ,
    {
      n: 'Noun',
      a: 'a noun',
      what: 'A noun names a person, an animal, a place or a thing.',
      tip: 'Does the word name a person, an animal, a place or a thing? You can often put “the” in front of it.',
      ex: 'dragon, queen, forest',
    },
    {
      n: 'Verb',
      a: 'a verb',
      what: 'A verb says what someone does, or what is.',
      tip: 'Does the word say what someone does? You can often put “yesterday” in the sentence, and then the verb changes: runs, ran.',
      ex: 'run, sing, is',
    },
    {
      n: 'Adjective',
      a: 'an adjective',
      what: 'An adjective says what someone or something is like.',
      tip: 'What is the dragon like? Small, green, friendly! An adjective belongs to a noun.',
      ex: 'small, green, friendly',
    },
    {
      n: 'Adverb',
      a: 'an adverb',
      what: 'An adverb often says how, when or how often something happens.',
      tip: 'How, when or how often does it happen? Many adverbs end in -ly, but not all of them.',
      ex: 'quietly, soon, often',
    },
  ];

  /* Parts of a sentence, divided by |. First character: 1 who, 2 what, 3 where, 4 when,
     v the verb in the past and, after /, as it is in a question. */
  const PARTS = [
    [
      '1the pirate|vhid/hide|2the treasure|3in a cave|4last night',
      '1the fairy|vlost/lose|2her wand|3in the forest|4yesterday',
      '1the knight|vfound/find|2a key|3under the bridge|4this morning',
      '1the witch|vcooked/cook|2a soup|3in the garden|4at midnight',
      '1the children|vbuilt/build|2a castle|3on the beach|4last summer',
      '1the dragon|vate/eat|2ten pizzas|3at the party|4on Friday',
      '1the queen|vread/read|2a letter|3in her tower|4after dinner',
      '1the wizard|vdropped/drop|2his hat|3on the stairs|4an hour ago',
      '1the giant|vplanted/plant|2a tree|3behind his house|4in spring',
      '1my brother|vsaw/see|2a unicorn|3at the lake|4before breakfast',
      '1the cook|vburned/burn|2the soup|3in the palace kitchen|4at noon',
      '1Grandma|vtold/tell|2a story|3by the fire|4in the evening',
    ],
    [
      '4at sunrise|1the sailors|vsaw/see|2an island',
      '3under the old bed|1Mia|vdiscovered/discover|2a secret door',
      '4during the storm|1the captain|vlost/lose|2his map',
      '4on her birthday|1Grandma|vbaked/bake|2a giant cake',
      '3behind the waterfall|1the explorers|vfound/find|2a cave|4last week',
      '4before the race|1the jockey|vate/eat|2a big salad',
      '3in the attic|1the twins|vopened/open|2an old box|4on Sunday',
      '4when the bell rang|1the pupils|vpacked/pack|2their bags',
      '3on top of the hill|1a shepherd|vsang/sing|2a song|4at full moon',
      '3at the museum|1our teacher|vtouched/touch|2a dinosaur bone',
      '4after the party|1the king|vwashed/wash|2the dishes|3in the kitchen',
      '3in the middle of the desert|1the travellers|vdrank/drink|2cold lemonade',
    ],
  ];
  const ASK = [, 'Who?', 'What?', 'Where?', 'When?'];
  const ASK_TIP = [
    ,
    'Who? asks for a person or an animal.',
    'What? asks for a thing.',
    'Where? asks for a place.',
    'When? asks for a time.',
  ];

  /* [sentence with _, what belongs there, wrong ones, why] */
  const an = word => [`_ ${word}`, 'an', ['a'], `“${word}” starts with a vowel sound: an ${word}.`];
  const a = word => [
    `_ ${word}`,
    'a',
    ['an'],
    `“${word}” starts with a consonant sound: a ${word}.`,
  ];
  const FILL = [
    {
      tip: 'Say it aloud. Before a vowel sound (a, e, i, o, u) it is “an”. Listen to the sound, not the letter!',
      list: [
        ...['owl', 'egg', 'elephant', 'island', 'umbrella', 'angry bear', 'old map', 'hour'].map(
          an,
        ),
        ...[
          'dragon',
          'castle',
          'unicorn',
          'yellow egg',
          'big apple',
          'horse',
          'funny owl',
          'uniform',
        ].map(a),
      ],
    },
    {
      tip: 'Who is it about? I am / I have. He, she, it: is / has. We, you, they: are / have.',
      list: [
        [
          'The dragons _ hungry.',
          'are',
          ['is', 'am', 'has'],
          'There are several dragons: they are.',
        ],
        ['The unicorn _ a golden horn.', 'has', ['have', 'are', 'is'], 'One unicorn: it has.'],
        ['I _ not afraid of ghosts.', 'am', ['is', 'are', 'has'], 'It is always: I am.'],
        ['My sister _ very brave.', 'is', ['are', 'am', 'have'], 'One sister: she is.'],
        [
          'The knights _ shiny swords.',
          'have',
          ['has', 'are', 'is'],
          'Several knights: they have.',
        ],
        ['You _ my best friend.', 'are', ['is', 'am', 'has'], 'It is always: you are.'],
        ['The witch and the cat _ at home.', 'are', ['is', 'am', 'has'], 'Two of them: they are.'],
        ['We _ three apples.', 'have', ['has', 'are', 'is'], 'It is always: we have.'],
        ['The egg _ still warm.', 'is', ['are', 'am', 'have'], 'One egg: it is.'],
        ['I _ a pet snail.', 'have', ['has', 'am', 'are'], 'It is always: I have.'],
        [
          'The children _ in the garden.',
          'are',
          ['is', 'am', 'has'],
          'Several children: they are.',
        ],
        ['The giant _ big feet.', 'has', ['have', 'are', 'is'], 'One giant: he has.'],
      ],
    },
    {
      tip: 'Who does something? I, he, she, we, they. Who is it done to? me, him, her, us, them. Whose is it? my, his, her, our, their.',
      list: [
        [
          'The fairy is sad. _ has lost her wand.',
          'She',
          ['Her', 'Him', 'Them'],
          'The fairy does something: she.',
        ],
        [
          'The king is hungry. Give _ an apple!',
          'him',
          ['he', 'his', 'they'],
          'The king gets something: him.',
        ],
        [
          'The dragons are tired. _ want to sleep.',
          'They',
          ['Them', 'Their', 'Him'],
          'The dragons do something: they.',
        ],
        [
          'The knights are lost. Please help _!',
          'them',
          ['they', 'their', 'she'],
          'The knights get help: them.',
        ],
        [
          'The wizard is looking for _ hat.',
          'his',
          ['him', 'he', 'them'],
          'The hat belongs to the wizard: his hat.',
        ],
        [
          'We are thirsty. Can you bring _ some water?',
          'us',
          ['we', 'our', 'they'],
          'We get something: us.',
        ],
        [
          'The queen is here. Can you see _?',
          'her',
          ['she', 'he', 'they'],
          'The queen is seen by you: her.',
        ],
        [
          'My brother and I are twins. _ look the same.',
          'We',
          ['Us', 'Our', 'Him'],
          'My brother and I: we.',
        ],
        [
          'The elves are singing. I like _ song.',
          'their',
          ['them', 'they', 'him'],
          'The song belongs to the elves: their song.',
        ],
        ['I am cold. Please give _ the blanket.', 'me', ['I', 'my', 'he'], 'I get something: me.'],
        [
          'Leo is fast. _ can win the race.',
          'He',
          ['Him', 'His', 'Them'],
          'Leo does something: he.',
        ],
        [
          'We love _ old treehouse.',
          'our',
          ['us', 'we', 'them'],
          'The treehouse belongs to us: our treehouse.',
        ],
      ],
    },
    {
      tip: 'They sound alike. Say the long form: they’re = they are, it’s = it is, you’re = you are. Does that fit?',
      list: [
        [
          'The elves lost _ shoes.',
          'their',
          ['there', 'they’re'],
          'The shoes belong to them: their.',
        ],
        ['Look over _!', 'there', ['their', 'they’re'], 'It is a place: there.'],
        ['I think _ hiding.', 'they’re', ['their', 'there'], 'They are hiding: they’re.'],
        [
          'The dragon hurt _ tail.',
          'its',
          ['it’s'],
          'The tail belongs to it: its, without an apostrophe.',
        ],
        ['Hurry up, _ late!', 'it’s', ['its'], 'It is late: it’s.'],
        ['Is this _ wand?', 'your', ['you’re'], 'The wand belongs to you: your.'],
        ['I hope _ not scared.', 'you’re', ['your'], 'You are not scared: you’re.'],
        ['We walked _ the castle.', 'to', ['too', 'two'], 'It is a direction: to.'],
        ['The soup is _ hot.', 'too', ['to', 'two'], 'More than is good: too.'],
        ['A bicycle has _ wheels.', 'two', ['to', 'too'], 'It is the number 2: two.'],
        ['Can I come _?', 'too', ['to', 'two'], 'It means “as well”: too.'],
        ['_ wand is this?', 'Whose', ['Who’s'], '“Who is wand” does not fit, so it is: whose.'],
        ['_ knocking at the door?', 'Who’s', ['Whose'], 'Who is knocking: who’s.'],
      ],
    },
  ];

  /* frame: the sentence that the changed word completes; w is the word as it was.
     list: [word, changed, wrong, wrong, ...] */
  const CHANGE = [
    {
      ask: 'What is it called when there are <b>two</b>?',
      frame: () => 'Two …',
      tip: 'Most words get an -s. After s, x, ch and sh it is -es, and y often becomes -ies. Some words change completely.',
      rule: 'More than one',
      list: [
        ['dragon', 'dragons', 'dragones', 'dragon'],
        ['star', 'stars', 'stares', 'starrs'],
        ['fox', 'foxes', 'foxs', 'foxies'],
        ['witch', 'witches', 'witchs', 'witchies'],
        ['fairy', 'fairies', 'fairys', 'fairyes'],
        ['baby', 'babies', 'babys', 'babyes'],
        ['mouse', 'mice', 'mouses', 'mices'],
        ['child', 'children', 'childs', 'childrens'],
        ['foot', 'feet', 'foots', 'feets'],
        ['tooth', 'teeth', 'tooths', 'teeths'],
        ['wolf', 'wolves', 'wolfs', 'wolfes'],
        ['leaf', 'leaves', 'leafs', 'leafes'],
        ['sheep', 'sheep', 'sheeps', 'sheepes'],
        ['monkey', 'monkeys', 'monkies', 'monkeyes'],
      ],
    },
    {
      ask: 'It happened <b>yesterday</b>. Which word fits?',
      frame: () => 'Yesterday I …',
      tip: 'Many verbs get -ed. Others change, and you have to know them by heart: sing, sang.',
      rule: 'In the past',
      list: [
        ['play', 'played', 'plaied', 'playd'],
        ['jump', 'jumped', 'jumpt', 'jamp'],
        ['hop', 'hopped', 'hoped', 'hopt'],
        ['cry', 'cried', 'cryed', 'crew'],
        ['go', 'went', 'goed', 'gone'],
        ['see', 'saw', 'seed', 'sawed'],
        ['eat', 'ate', 'eated', 'eaten'],
        ['run', 'ran', 'runned', 'runed'],
        ['sing', 'sang', 'singed', 'sung'],
        ['swim', 'swam', 'swimmed', 'swum'],
        ['find', 'found', 'finded', 'fand'],
        ['fly', 'flew', 'flied', 'flown'],
        ['write', 'wrote', 'writed', 'written'],
        ['bring', 'brought', 'bringed', 'brang'],
        ['think', 'thought', 'thinked', 'thank'],
      ],
    },
    {
      ask: 'Compare two dragons. Which word fits?',
      frame: () => 'This dragon is … than that one',
      tip: 'Short words get -er, long words get “more”. A few are special: good, better.',
      rule: 'Comparing',
      list: [
        ['small', 'smaller', 'more small', 'smallest'],
        ['tall', 'taller', 'more tall', 'tallest'],
        ['big', 'bigger', 'biger', 'more big'],
        ['hot', 'hotter', 'hoter', 'more hot'],
        ['happy', 'happier', 'happyer', 'more happier'],
        ['funny', 'funnier', 'funnyer', 'more funnier'],
        ['hungry', 'hungrier', 'hungryer', 'hungriest'],
        ['good', 'better', 'gooder', 'more good'],
        ['bad', 'worse', 'badder', 'worser'],
        ['dangerous', 'more dangerous', 'dangerouser', 'most dangerous'],
        ['beautiful', 'more beautiful', 'beautifuller', 'most beautiful'],
        ['careful', 'more careful', 'carefuller', 'most careful'],
        ['strong', 'stronger', 'more strong', 'strongest'],
        ['brave', 'braver', 'braveer', 'bravest'],
      ],
    },
    {
      ask: 'What is the <b>short form</b>?',
      frame: w => w + ' → …',
      tip: 'The apostrophe stands where letters are left out: is not, isn’t.',
      rule: 'Short form',
      list: [
        ['do not', 'don’t', 'do’nt', 'dont'],
        ['is not', 'isn’t', 'is’nt', 'isnt'],
        ['cannot', 'can’t', 'ca’nt', 'cann’t'],
        ['will not', 'won’t', 'willn’t', 'wo’nt'],
        ['I am', 'I’m', 'Im', 'I’am'],
        ['you are', 'you’re', 'your', 'your’e'],
        ['they are', 'they’re', 'their', 'there'],
        ['it is', 'it’s', 'its', 'its’'],
        ['we have', 'we’ve', 'weve', 'we’ave'],
        ['she will', 'she’ll', 'she’l', 'shell'],
        ['did not', 'didn’t', 'did’nt', 'didnt'],
        ['let us', 'let’s', 'lets', 'lets’'],
      ],
    },
  ];

  const WORD_LEVELS = [
    ['Nouns, verbs', 'dragon, run'],
    ['Adjectives', 'small, green'],
    ['Adverbs', 'quietly, soon'],
    ['Tricky', 'All four types'],
  ];
  const MODES = [
    {
      n: 'Questions',
      w: 'Which question do the words answer?',
      lv: [
        ['Who? What?', 'the pirate, a key'],
        ['Where?', 'in a cave'],
        ['When?', 'last night'],
        ['Tricky', 'All four questions'],
      ],
    },
    { n: 'Word types', w: 'Noun, verb, adjective or adverb?', lv: WORD_LEVELS },
    { n: 'Find', w: 'Find the right word in the sentence.', lv: WORD_LEVELS },
    {
      n: 'Fill in',
      w: 'Which word belongs in the gap?',
      lv: [
        ['a or an', 'an owl, a dragon'],
        ['am, is, are', 'and have, has'],
        ['he, him, his', 'and she, they, we'],
        ['Sound alikes', 'there, their'],
      ],
    },
    {
      n: 'Change',
      w: 'Change a word so that it fits.',
      lv: [
        ['One, two', 'mouse, mice'],
        ['Yesterday', 'go, went'],
        ['Comparing', 'big, bigger'],
        ['Short forms', 'do not, don’t'],
      ],
    },
    {
      n: 'Stories',
      w: 'Find the word types in a story.',
      lv: STORY.map((s, i) => [s[0], 'Story ' + (i + 1)]),
    },
  ];
  const [QUESTIONS, NAME, FIND, GAP, FORM, TALE] = [0, 1, 2, 3, 4, 5];

  const cap = s => s[0].toUpperCase() + s.slice(1);
  /* words as { x text, k type } */
  const parse = text =>
    text.split(' ').map(w => {
      const [, x, k] = w.match(/^(.*?)([1-4]?)$/);
      return { x, k: +k };
    });
  const parseParts = text => {
    const all = text.split('|').map(s => {
      const [x, base] = s.slice(1).split('/');
      return { x, base, k: s[0] === 'v' ? 'v' : +s[0] };
    });
    /* after a time or a place at the start there is a comma */
    if (all[0].k > 2) all[0].comma = ',';
    return all;
  };
  const sentenceOf = words => cap(words.map(w => w.x + (w.comma || '')).join(' ')) + '.';

  /* ---------- tasks: f is the type asked for, m the kind of task ---------- */
  const PLAN = {
    [QUESTIONS]: [
      [1, 2, 1, 2, 1, 2, 1, 2],
      [3, 1, 3, 2, 3, 1, 3, 2],
      [4, 1, 4, 2, 4, 3, 4, 3],
      [1, 2, 3, 4, 1, 2, 3, 4],
    ],
    words: [
      [1, 2, 1, 2, 1, 2, 1, 2],
      [3, 1, 3, 2, 3, 1, 3, 2],
      [4, 1, 4, 2, 4, 3, 4, 3],
      [1, 2, 3, 4, 1, 2, 3, 4],
    ],
  };

  /* every type of the plan gets a sentence that has it, the rare ones first */
  function dealSentences(list, pool, plan, read) {
    const bag = shuffledByAge(list, pool).map(s => ({ s, words: read(s) })),
      has = (p, k) => p.words.some(w => w.k === k),
      count = k => bag.filter(p => has(p, k)).length,
      order = [...plan].sort((a, b) => count(a) - count(b)),
      out = order.map(f => ({
        f,
        ...bag.splice(
          bag.findIndex(p => has(p, f)),
          1,
        )[0],
      }));
    remember(
      list,
      out.map(q => q.s),
      pool.length / 2,
    );
    return shuffled(out).map(({ f, words }) => ({
      f,
      words,
      at: randomItem([...words.keys()].filter(i => words[i].k === f)),
    }));
  }

  function tasks(m, l) {
    if (m === TALE) {
      const steps = STORY[l][1].map(parse);
      return steps.map((words, i) => {
        const at = words.findIndex(w => w.k);
        return { words, at, f: words[at].k, before: steps[i - 1], title: STORY[l][0] };
      });
    }
    if (m === GAP)
      return dealFresh('fill-en' + l, FILL[l].list, ROUND_LENGTH, x => x[0]).map(
        ([text, ans, wrong, because]) => ({
          gap: text,
          ans,
          because,
          tip: FILL[l].tip,
          opts: l ? shuffled([ans, ...wrong]) : ['a', 'an'],
        }),
      );
    if (m === FORM) {
      const { ask, frame, tip, rule, list } = CHANGE[l];
      return dealFresh('change-en' + l, list, ROUND_LENGTH, x => x[0]).map(
        ([start, ans, ...wrong]) => ({
          start,
          ans,
          ask,
          tip,
          rule,
          frame: frame(start),
          opts: shuffled([ans, ...wrong]),
        }),
      );
    }
    const hard = l === 3;
    return m === QUESTIONS
      ? dealSentences('parts-en' + +hard, PARTS[+hard], PLAN[QUESTIONS][l], parseParts)
      : dealSentences('types-en' + +hard, hard ? HARD : EASY, PLAN.words[l], parse);
  }

  const question = q =>
    ({
      [QUESTIONS]: 'Which question do the marked words answer?',
      [NAME]: 'What type is the marked word?',
      [TALE]: 'What type is the marked word?',
      [FIND]: `Tap <b>${TYPES[q.f]?.a}</b>.`,
      [GAP]: 'What belongs in the gap?',
      [FORM]: q.ask,
    })[q.m];

  /* no reading aloud where it would give the answer away */
  const loud = q =>
    q.words ? (q.before ? sentenceOf(q.before) + ' ' : '') + sentenceOf(q.words) : '';

  const EAR =
    '<button id="earB" aria-label="Read aloud"><svg width="24" height="22" viewBox="0 0 26 24"><path d="M3 9h5l6-5v16l-6-5H3z" fill="currentColor"/><path d="M18 8q3 4 0 8M21 5q5 7 0 14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg></button>';

  /* done: solved, so the answer shows */
  function text(q, done, talk) {
    if (q.m === GAP) {
      const gap = `<span class="gap ${done ? 'done f1' : ''}">${done ? q.ans : '&nbsp;'}</span>`;
      return q.gap.replace('_', gap);
    }
    if (q.m === FORM)
      return done
        ? q.frame.replace('…', `<mark class="done f1">${q.ans}</mark>`)
        : `<mark>${q.start}</mark>`;
    const ear = talk ? EAR : '';
    const shown = (w, i) => (i ? w.x : cap(w.x)) + (w.comma || '');
    if (q.m === FIND) {
      const buttons = q.words.map((w, i) => {
        const state = done ? `disabled ${w.k === q.f ? `class="ok f${q.f}"` : ''}` : '';
        return `<button data-i="${i}" ${state}>${shown(w, i)}</button>`;
      });
      return ear + `<div class="chips">${buttons.join('')}</div>`;
    }
    const words = q.words.map((w, i) =>
      i === q.at
        ? `<mark class="${done ? 'done f' + q.f : ''}">${i ? w.x : cap(w.x)}</mark>${w.comma || ''}`
        : shown(w, i),
    );
    return (
      ear +
      (q.title && !q.before ? `<h2>${q.title}</h2>` : '') +
      (q.before ? `<span class="alt">${sentenceOf(q.before)}</span>` : '') +
      words.join(' ') +
      '.'
    );
  }

  const options = q => {
    if (q.m === FIND) return '';
    if (q.opts) return q.opts.map(o => `<button data-o="${o}">${o}</button>`).join('');
    return [1, 2, 3, 4]
      .map(k => {
        const label = q.m === QUESTIONS ? ASK[k] : `${TYPES[k].n}<small>${TYPES[k].ex}</small>`;
        return `<button class="f${k}" data-o="${k}">${label}</button>`;
      })
      .join('');
  };

  const right = (q, d) =>
    q.m === FIND ? q.words[+d.i].k === q.f : q.opts ? d.o === q.ans : +d.o === q.f;

  /* for example: Where did the pirate hide the treasure last night? */
  function askFor(q) {
    const part = k => q.words.find(w => w.k === k),
      verb = part('v'),
      rest = [2, 3, 4].filter(k => k !== q.f && part(k)).map(k => part(k).x),
      start = ASK[q.f].slice(0, -1);
    return (
      (q.f === 1 ? [start, verb.x, ...rest] : [start, 'did', part(1).x, verb.base, ...rest]).join(
        ' ',
      ) + '?'
    );
  }

  /* what the right answer teaches */
  function why(q) {
    if (q.m === GAP) return `<p>${q.because}</p>`;
    if (q.m === FORM) return `<p>${q.rule}: ${q.start} → <b class="f f1">${q.ans}</b></p>`;
    if (q.m === QUESTIONS)
      return `<p>${askFor(q)} <b class="f f${q.f}">${cap(q.words[q.at].x)}.</b></p>`;
    const found = q.words.filter(w => (q.m === FIND ? w.k === q.f : w === q.words[q.at])),
      names = found.map(w => `<b class="f f${q.f}">${w.x}</b>`).join(' and ');
    return `<p>${names}: ${TYPES[q.f].n.toLowerCase()}${found.length > 1 ? 's' : ''}. ${TYPES[q.f].what}</p>`;
  }

  function hint(q, deep) {
    if (q.m === GAP) return `<p>${q.tip}</p>`;
    if (q.m === FORM)
      return (deep ? '' : `<p>Finish the sentence: <b>${q.frame}</b></p>`) + `<p>${q.tip}</p>`;
    if (q.m === QUESTIONS)
      return deep
        ? `<p>Ask like this: <b>${askFor(q)}</b></p>`
        : ASK_TIP.map(tip => `<p>${tip}</p>`).join('');
    if (q.m === FIND)
      return `<p>${TYPES[q.f].what}${deep ? ` For example: ${TYPES[q.f].ex}.` : ''}</p>`;
    return deep ? `<p>${TYPES[q.f].tip}</p>` : TYPES.map(type => `<p>${type.what}</p>`).join('');
  }

  return {
    voice: 'en-GB',
    MODES,
    levels: m => MODES[m].lv,
    tapsSentence: q => q.m === FIND,
    /* what the parents' page counts: the word type */
    counted: q => ([NAME, FIND, TALE].includes(q.m) ? q.f : 0),
    tasks: (m, l) => tasks(m, l).map(q => ({ ...q, m, typ: 'fall' })),
    question,
    text,
    options,
    right,
    why,
    hint,
    loud,
  };
})();
