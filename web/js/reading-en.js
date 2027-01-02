/* The English reading material, in the shape that reading.js describes. "|" separates syllables. */
READ.en = (() => {
  const words = Object.fromEntries(
    [
      'sun',
      'moon',
      'star',
      'cloud',
      'tree',
      'flow|er',
      'mush|room',
      'leaf',
      'house',
      'hat',
      'ball',
      'boat',
      'book',
      'vol|ca|no',
      'ap|ple',
      'car',
      'ba|na|na',
      'pear',
      'to|ma|to',
      'car|rot',
      'rock|et',
      'snail',
      'snake',
      'um|brel|la',
      'fish',
      'lad|der',
      'can|dle',
      'key',
      'bone',
      'drum',
      'cup',
      'glass|es',
      'crown',
      'di|no',
    ].map(word => [plain(word), ['', word, plain(word)]]),
  );

  /* a word with its picture; the number is the place of the missing vowel */
  const GAPS = [
    ['sun', 1],
    ['hat', 1],
    ['fish', 1],
    ['drum', 2],
    ['star', 2],
    ['ball', 1],
    ['cup', 1],
    ['crown', 2],
    ['bone', 1],
    ['snake', 2],
    ['rocket', 1],
    ['candle', 1],
    ['ladder', 1],
    ['apple', 0],
    ['umbrella', 0],
    ['dino', 1],
    ['leaf', 1],
    ['key', 1],
  ];

  const facts = [
    ['A fish lives in wa|ter.', 1],
    ['The sun shines at night.', 0],
    ['A snail is fast|er than a car.', 0],
    ['Cake tastes sweet.', 1],
    ['It can snow in win|ter.', 1],
    ['A tree wears shoes.', 0],
    ['The T-rex had big teeth.', 1],
    ['A week has sev|en days.', 1],
    ['Ba|na|nas grow un|der the bed.', 0],
    ['A dog can bark.', 1],
    ['You hear with your ears.', 1],
    ['A ship sails on the grass.', 0],
    ['Di|no|saurs laid eggs.', 1],
    ['A cat has six legs.', 0],
    ['Ice is hot.', 0],
    ['La|va can come out of a vol|ca|no.', 1],
    ['An el|e|phant fits in|to a pock|et.', 0],
    ['A bi|cy|cle has two wheels.', 1],
    ['The moon is made of cheese.', 0],
    ['Birds can build nests.', 1],
    ['You brush your teeth with a broom.', 0],
    ['Tues|day comes af|ter Mon|day.', 1],
    ['You can climb up a lad|der.', 1],
    ['We wear thick gloves in sum|mer.', 0],
  ];

  /* only one order makes sense; the capital letter and the full stop help */
  const sentences = [
    'The di|no eats a leaf.',
    'The egg is in the nest.',
    'The sun is shin|ing to|day.',
    'The T-rex roars ver|y loud|ly.',
    'Man|y mush|rooms grow in the for|est.',
    'The lit|tle di|no looks for his mum.',
    'It gets dark in the eve|ning.',
    'My grand|ma is bak|ing a cake.',
    'The vol|ca|no spits hot la|va.',
    'We are build|ing a tall cas|tle.',
    'A bird sits in the tree.',
    'The ba|by sleeps in the cave.',
    'My dog has soft fur.',
    'A big fish swims in the riv|er.',
  ];

  const rhymes = [
    ['house', 'mouse'],
    ['cat', 'hat'],
    ['dog', 'frog'],
    ['tree', 'bee'],
    ['star', 'car'],
    ['cake', 'snake'],
    ['boat', 'goat'],
    ['moon', 'spoon'],
    ['king', 'ring'],
    ['bed', 'red'],
    ['sun', 'run'],
    ['fish', 'dish'],
    ['ball', 'wall'],
    ['night', 'light'],
    ['rain', 'train'],
    ['book', 'cook'],
  ];

  const opposites = [
    ['big', 'small'],
    ['hot', 'cold'],
    ['loud', 'qui|et'],
    ['fast', 'slow'],
    ['old', 'young'],
    ['long', 'short'],
    ['heav|y', 'light'],
    ['wet', 'dry'],
    ['full', 'emp|ty'],
    ['thick', 'thin'],
    ['up', 'down'],
    ['o|pen', 'closed'],
    ['hap|py', 'sad'],
    ['day', 'night'],
    ['clean', 'dirt|y'],
    ['ear|ly', 'late'],
  ];

  const stories = [
    {
      t: 'The Egg in the Sand',
      x: 'Tim is play|ing at the lake. He digs a deep hole. Then he finds a big green egg. Tim puts his jack|et a|round the egg. It must stay warm. In the eve|ning it goes crack! A lit|tle di|no looks out and sneez|es.',
      q: [
        ['Where is Tim play|ing?', ['at the lake', 'in the for|est', 'at school']],
        ['What col|our is the egg?', ['green', 'blue', 'yel|low']],
        ['How does Tim keep the egg warm?', ['with his jack|et', 'with a fire', 'with hot wa|ter']],
        ['What does the lit|tle di|no do?', ['It sneez|es.', 'It cries.', 'It sleeps.']],
      ],
    },
    {
      t: 'Rudi and the Volcano',
      x: 'Ru|di is a T-rex. He lives next to a vol|ca|no. Ev|ery morn|ing he puts an egg on a hot stone. Af|ter three min|utes his break|fast is read|y. To|day the stone is cold. The vol|ca|no is still a|sleep. So Ru|di eats an ap|ple.',
      q: [
        ['Where does Ru|di live?', ['next to a vol|ca|no', 'next to a lake', 'in a tree']],
        ['Where does Ru|di put the egg?', ['on a stone', 'on a leaf', 'on a plate']],
        [
          'Why is the stone cold?',
          ['The vol|ca|no is a|sleep.', 'It has snowed.', 'Ru|di has washed it.'],
        ],
        ['What does Ru|di eat to|day?', ['an ap|ple', 'an egg', 'a fish']],
      ],
    },
    {
      t: 'The Long Neck',
      x: 'Lo|la is a long-neck. She is sad. When they play hide and seek, she is al|ways found first. Her neck sticks out a|bove ev|ery bush! Then the ball lands in a tall tree. No|bod|y can reach it. On|ly Lo|la gets it down with ease. Ev|ery|bod|y cheers!',
      q: [
        ['How does Lo|la feel at first?', ['sad', 'tired', 'an|gry']],
        ['What do the di|nos play first?', ['hide and seek', 'tag', 'cards']],
        ['Where is the ball then?', ['in a tree', 'in the riv|er', 'be|hind a bush']],
        ['Why can Lo|la help?', ['Her neck is long.', 'She can fly.', 'She has a lad|der.']],
      ],
    },
    {
      t: 'A Noise in the Night',
      x: 'It is night. Ben is ly|ing in his tent. Out|side it goes: munch, munch! Is that a di|no? Ben takes his torch and looks out. There sits a hedge|hog. It is eat|ing Ben’s bis|cuit. Ben laughs and gives it a piece of pear.',
      q: [
        ['Where is Ben ly|ing?', ['in his tent', 'in his bed', 'in the car']],
        ['What does Ben take?', ['a torch', 'a stick', 'a book']],
        ['Who is out|side?', ['a hedge|hog', 'a di|no', 'a cat']],
        [
          'What does Ben give the an|i|mal?',
          ['a piece of pear', 'a lol|li|pop', 'a glass of milk'],
        ],
      ],
    },
    {
      t: 'The Wobbly Tooth',
      x: 'Max the T-rex has a wob|bly tooth. He pulls at the tooth. Noth|ing hap|pens. His friend Stef|fi tick|les his tum|my. Max has to laugh out loud. Plop! The tooth flies in|to the riv|er. A fish brings it back. Now Max has a gap in his teeth.',
      q: [
        ['What does Max have?', ['a wob|bly tooth', 'a tum|my ache', 'a ball']],
        ['Where does Stef|fi tick|le Max?', ['on his tum|my', 'on his foot', 'on his neck']],
        ['Where does the tooth fly?', ['in|to the riv|er', 'in|to the sand', 'in|to a nest']],
        ['Who brings the tooth back?', ['a fish', 'a bird', 'his mum']],
      ],
    },
    {
      t: 'At the Museum',
      x: 'On Sat|ur|day E|mil goes to the mu|se|um with Grand|pa. There is a gi|ant di|no made of bones. E|mil counts its toes. There are six. Grand|pa sits down on a bench and falls a|sleep. He snores loud|ly. “Lis|ten,” says a girl, “the di|no is snor|ing!”',
      q: [
        ['On which day do they go?', ['on Sat|ur|day', 'on Mon|day', 'on Sun|day']],
        ['What does E|mil count?', ['the toes', 'the teeth', 'the bench|es']],
        ['What does Grand|pa do on the bench?', ['He sleeps.', 'He reads.', 'He eats.']],
        ['Who is real|ly snor|ing?', ['Grand|pa', 'the di|no', 'the girl']],
      ],
    },
  ];

  const VOWELS = ['a', 'e', 'i', 'o', 'u'];

  return {
    voice: 'en-GB',
    words,
    spare: ['mo', 'lu', 'fi', 'ket', 'sa', 'be'],
    ask: {
      word: 'Which picture fits the word?',
      build: 'Tap the syllables in order. One is left over.',
      scene: 'Which picture fits the sentence?',
      fact: 'Is that true?',
      order: 'Tap the words in the right order.',
      rhyme: 'Which word rhymes?',
      opposite: 'What is the opposite?',
    },
    yesNo: ['Yes', 'No'],
    facts,
    sentences,
    rhymes,
    opposites,
    stories,
    scenes: {
      colours: [
        ['blue', 1],
        ['red', 6],
        ['green', 4],
        ['yel|low', 7],
      ],
      beside: [
        ['the tree', 'tree'],
        ['the house', 'house'],
        ['the flow|er', 'flower'],
        ['the car', 'car'],
        ['the mush|room', 'mushroom'],
      ],
      hats: [
        ['a crown', 3],
        ['a red cap', 1],
        ['a brown hat', 2],
        ['a blue par|ty hat', 0],
      ],
      things: [
        ['a ball', 'ball'],
        ['a book', 'book'],
        ['an ap|ple', 'apple'],
        ['a can|dle', 'candle'],
        ['a car|rot', 'carrot'],
        ['a key', 'key'],
      ],
      numbers: [
        ['Two', 2],
        ['Three', 3],
        ['Four', 4],
      ],
      weather: [
        ['in the sun', 'sun'],
        ['in the rain', 'rain'],
        ['at night', 'night'],
      ],
      stands: (colour, thing) => `The ${colour} di|no is next to ${thing}.`,
      wears: hat => `The di|no is wear|ing ${hat}.`,
      play: (number, weather) => `${number} di|nos are play|ing ${weather}.`,
      has: (one, other) => `The di|no has ${one} and ${other}.`,
    },
    /* the missing letter */
    last: () =>
      dealFresh('vowels', GAPS, ROUND_LENGTH, g => g[0]).map(([word, i]) => {
        const picture = icon(words[word]),
          letters = gap =>
            `<span class="w">${word.slice(0, i)}<span class="gap letter">${gap}</span>${word.slice(i + 1)}</span>`,
          opts = [word[i], ...shuffled(VOWELS.filter(v => v !== word[i])).slice(0, 2)].sort();
        return {
          frage: 'Which letter is missing?',
          pic: picture + letters('&nbsp;'),
          solution: picture + letters(word[i]),
          opts,
          right: opts.indexOf(word[i]),
        };
      }),
  };
})();
