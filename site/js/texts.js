/* Everything the game says, in English and German, and what the unicorn theme says differently. */

const TEXTS = {
  en: {
    title: 'Hatch the dino eggs',
    ops: ['Plus', 'Minus', 'Times', 'Divide', 'Mix', 'Missing number', 'Stories'],
    lv: [
      ['Up to 10', 'Up to 20', 'Plus ones', 'No carrying', 'Carrying', 'Past 100'],
      ['Up to 10', 'Up to 20', 'Minus ones', 'No borrowing', 'Borrowing', 'Past 100'],
      ['2s', '5s and 10s', '3s and 4s', '6s and 7s', '8s and 9s', 'Big numbers'],
      ['2s', '5s and 10s', '3s and 4s', '6s and 7s', '8s and 9s', 'Big numbers'],
      ['Up to 10', 'Up to 20', 'With 2s', 'With 5s, 10s', 'With 3s, 4s', 'Expert'],
      ['Up to 10', 'Up to 20', 'Minus', 'First number', 'Up to 100', 'Times'],
      ['Up to 10', 'Up to 20', 'No carrying', 'Carrying', '2s, 5s, 10s', '3s and 4s'],
    ],
    worlds: ['Jungle', 'Beach', 'Snow land', 'Canyon', 'Moon forest'],
    prev: 'Previous place',
    nxt: 'Next place',
    full: 'Full screen',
    noFull: 'Full screen is not possible here.',
    nextL: 'Next level',
    op: ['+', '−', '×', '÷'],
    hint: 'Hint',
    go: 'Solve it to hatch the egg!',
    no: ['Almost! Have another look.', 'Not yet. The hint can help.'],
    yes: ['Hello, little one!', 'Hooray!', 'Super!', 'Roaaar!', 'You did it!'],
    name: [
      'T. rex',
      'Triceratops',
      'Stegosaurus',
      'Long-neck',
      'Ankylosaurus',
      'Parasaurolophus',
      'Spinosaurus',
      'Rainbow rex',
    ],
    mine: 'My dino',
    hat: 'It brought you a hat!',
    gold: 'The golden egg! Who is inside?',
    endT: 'All 8 eggs hatched!',
    newDino: n => `New dinosaur for you: ${n}!`,
    noHat: n => `You have hatched ${n} babies so far.`,
    again: 'Play again',
    other: 'Menu',
  },
  de: {
    title: 'Dino-Eier knacken',
    ops: ['Plus', 'Minus', 'Mal', 'Geteilt', 'Mix', 'Fehlende Zahl', 'Geschichten'],
    lv: [
      ['Bis 10', 'Bis 20', 'Plus Einer', 'Ohne Übertrag', 'Mit Übertrag', 'Über 100'],
      ['Bis 10', 'Bis 20', 'Minus Einer', 'Ohne Übertrag', 'Mit Übertrag', 'Über 100'],
      ['2er', '5er und 10er', '3er und 4er', '6er und 7er', '8er und 9er', 'Große Zahlen'],
      ['2er', '5er und 10er', '3er und 4er', '6er und 7er', '8er und 9er', 'Große Zahlen'],
      ['Bis 10', 'Bis 20', 'Mit 2er', 'Mit 5er, 10er', 'Mit 3er, 4er', 'Experte'],
      ['Bis 10', 'Bis 20', 'Minus', 'Erste Zahl', 'Bis 100', 'Mal'],
      ['Bis 10', 'Bis 20', 'Ohne Übertrag', 'Mit Übertrag', '2er, 5er, 10er', '3er und 4er'],
    ],
    worlds: ['Dschungel', 'Strand', 'Schneeland', 'Schlucht', 'Mondwald'],
    prev: 'Voriger Ort',
    nxt: 'Nächster Ort',
    full: 'Vollbild',
    noFull: 'Vollbild geht hier leider nicht.',
    nextL: 'Nächstes Level',
    op: ['+', '−', '·', ':'],
    hint: 'Tipp',
    go: 'Rechne, dann schlüpft das Ei!',
    no: ['Fast! Schau noch einmal.', 'Noch nicht. Der Tipp hilft dir.'],
    yes: ['Hallo, kleiner Dino!', 'Hurra!', 'Super!', 'Roaaar!', 'Geschafft!'],
    name: [
      'T-Rex',
      'Triceratops',
      'Stegosaurus',
      'Langhals',
      'Ankylosaurus',
      'Parasaurolophus',
      'Spinosaurus',
      'Regenbogen-Rex',
    ],
    mine: 'Mein Dino',
    hat: 'Es hat dir einen Hut mitgebracht!',
    gold: 'Das goldene Ei! Wer ist da drin?',
    endT: 'Alle 8 Eier sind geschlüpft!',
    newDino: n => `Neuer Dino für dich: ${n}!`,
    noHat: n => `Du hast schon ${n} Babys schlüpfen lassen.`,
    again: 'Nochmal',
    other: 'Menü',
  },
};

Object.assign(TEXTS.en, {
  first: 'Solve the one before it first!',
  voxL: 'Read questions aloud',
  stars: n => `${n} of 3 stars`,
  ageQ: 'How old is the player?',
  ageT: 'Age',
  ages: ['3–4', '5', '6–7', '8+'],
  ageN: ['First games', 'Preschool', 'First sums', 'All sums'],
  ageP: 'Sets which games appear. Once the main games of an age are solved, the next age opens by itself. You can change it back at any time.',
  up: n => `You are ready for something new: ${n}!`,
  pic: 'Picture',
  pgo: 'Tap the right picture to hatch the egg!',
  pno: ['Almost! Try another one.', 'Look closely. You can do it!'],
  plv: {
    a: ['Colours', 'Shapes', 'Big and small', 'Shadows', 'Just as many', 'Count to 5'],
    b: [
      'Count to 10',
      'Most and fewest',
      'Patterns',
      'Missing number',
      'Odd one out',
      'First plus',
    ],
  },
  who: 'Who is playing?',
  swap: 'Change player',
  tryD: n => `Play as ${n}`,
  placeN: (i, n, o) => `Place ${i} of ${n}, ${o} open`,
  cols: ['Orange', 'Green', 'Blue', 'Teal', 'Purple', 'Brown', 'Pink', 'Yellow', 'Grey', 'Rainbow'],
  worldNew: n => `New place: ${n}!`,
  openB: 'Open all levels and places',
  dressAll: 'Unlock all dinos and hats',
  reset: 'Reset the game',
  instT: 'Install as an app',
  inst: 'Install',
  instIos: 'In Safari, tap the Share button, then “Add to Home Screen”.',
  instHow: 'Open the browser menu and choose “Install app” or “Add to Home screen”.',
  kid: n => `Kid ${n}`,
  kidsT: 'Kids',
  addKid: 'Add a kid',
  kidName: 'Name',
  dropKid: 'Remove this profile',
  progT: n => `Progress: ${n}`,
  prog: ['Levels', 'Dinos', 'Hats', 'Places', 'Eggs hatched'],
  week: 'Tasks solved in the last 7 days',
  closeB: 'Lock levels again',
  locked: 'locked',
  music: 'Music',
  topics: ['Math', 'German reading', 'First games', 'Preschool'],
  rlv: [
    ['Words', 'Find the picture'],
    ['Syllables', 'Build the word'],
    ['Pictures', 'Which one fits?'],
    ['Is it true?', 'Yes or no'],
    ['Sentences', 'Order the words'],
    ['Stories', 'Read and answer'],
  ],
  rgo: 'Read closely to hatch the egg!',
  rno: ['Almost! Read it once more.', 'Read slowly, one syllable at a time.'],
  pdf: 'Worksheets (PDF)',
  silb: 'Colour the syllables',
  two: '2 players',
  player: i => `Player ${i + 1}`,
  turn: n => `${n}, your turn!`,
  steal: n => `Not quite. ${n}, can you do it?`,
  score: (p, a, q, b) => `${p} hatched ${a}, ${q} hatched ${b}.`,
  read: 'Read aloud',
  par: 'For parents',
  parSum: (n, p) => `${n} tasks solved, ${p}% of them without help.`,
  none: 'Nothing to show yet. Come back after a round.',
  hard: 'Hard sums',
  hardP:
    'Needed a hint or a second try. A sum leaves this list after three right answers in a row.',
  noHard: 'No hard sums right now.',
  helped: (k, n) => `help ${k} of ${n} times`,
  skill: 'Solved without help',
  note: 'These numbers stay on this device. Two-player rounds are not counted.',
  wipe: 'Clear only the numbers',
  sure: 'Tap again to delete',
  settings: n => `Settings for ${n}`,
  back: 'Back',
  tale: [
    [
      (a, b) =>
        `${a} dinos are drinking at the river. ${b} more come along. How many dinos are there now?`,
      (a, b) =>
        `A T. rex finds ${a} bones in the morning and ${b} bones in the evening. How many bones does it find?`,
      (a, b) =>
        `There are ${a} eggs in one nest and ${b} eggs in another nest. How many eggs are there in all?`,
      (a, b) =>
        `A long-neck eats ${a} leaves. Then it eats ${b} more. How many leaves does it eat?`,
    ],
    [
      (a, b) => `There are ${a} eggs in the nest. ${b} of them hatch. How many eggs are left?`,
      (a, b) =>
        `${a} dinos are playing. ${b} of them go to sleep. How many dinos are still playing?`,
      (a, b) => `A triceratops has ${a} berries. It eats ${b} of them. How many berries are left?`,
      (a, b) =>
        `It is ${a} steps to the volcano. You have already walked ${b} steps. How many steps are left?`,
    ],
    [
      (a, b) => `There are ${a} nests. In each nest there are ${b} eggs. How many eggs are there?`,
      (a, b) => `${a} dinos each carry ${b} stones. How many stones do they carry?`,
      (a, b) =>
        `A long-neck eats ${b} branches every day. How many branches does it eat in ${a} days?`,
    ],
    [
      (a, b) => `You have ${a} eggs. You put ${b} eggs in each nest. How many nests do you need?`,
      (a, b) =>
        `${a} dinos want to cross the river. ${b} dinos fit on each raft. How many rafts do they need?`,
      (a, b) => `There are ${a} berries. Each dino gets ${b} berries. How many dinos get some?`,
    ],
  ],
});

Object.assign(TEXTS.de, {
  first: 'Löse zuerst das Spiel davor!',
  voxL: 'Fragen vorlesen',
  stars: n => `${n} von 3 Sternen`,
  ageQ: 'Wie alt ist das Kind?',
  ageT: 'Alter',
  ages: ['3–4', '5', '6–7', '8+'],
  ageN: ['Erste Spiele', 'Vorschule', 'Erstes Rechnen', 'Alle Rechenarten'],
  ageP: 'Bestimmt, welche Spiele erscheinen. Sind die wichtigsten Spiele eines Alters gelöst, öffnet sich das nächste von selbst. Du kannst es jederzeit zurückstellen.',
  up: n => `Du bist bereit für etwas Neues: ${n}!`,
  pic: 'Bild',
  pgo: 'Tippe das richtige Bild an, dann schlüpft das Ei!',
  pno: ['Fast! Probier ein anderes.', 'Schau genau. Du schaffst das!'],
  plv: {
    a: ['Farben', 'Formen', 'Groß und klein', 'Schatten', 'Gleich viele', 'Zählen bis 5'],
    b: ['Zählen bis 10', 'Am meisten', 'Muster', 'Zahl gesucht', 'Was passt nicht?', 'Erstes Plus'],
  },
  who: 'Wer spielt?',
  swap: 'Spieler wechseln',
  tryD: n => `Als ${n} spielen`,
  placeN: (i, n, o) => `Ort ${i} von ${n}, ${o} offen`,
  cols: ['Orange', 'Grün', 'Blau', 'Türkis', 'Lila', 'Braun', 'Rosa', 'Gelb', 'Grau', 'Regenbogen'],
  worldNew: n => `Neuer Ort: ${n}!`,
  openB: 'Alle Levels und Orte öffnen',
  dressAll: 'Alle Dinos und Hüte freischalten',
  reset: 'Spiel zurücksetzen',
  instT: 'Als App installieren',
  inst: 'Installieren',
  instIos: 'In Safari auf „Teilen“ tippen, dann auf „Zum Home-Bildschirm“.',
  instHow: 'Im Browser-Menü „App installieren“ oder „Zum Startbildschirm hinzufügen“ wählen.',
  kid: n => `Kind ${n}`,
  kidsT: 'Kinder',
  addKid: 'Kind hinzufügen',
  kidName: 'Name',
  dropKid: 'Dieses Profil entfernen',
  progT: n => `Fortschritt: ${n}`,
  prog: ['Levels', 'Dinos', 'Hüte', 'Orte', 'Eier geknackt'],
  week: 'Gelöste Aufgaben in den letzten 7 Tagen',
  closeB: 'Levels wieder sperren',
  locked: 'gesperrt',
  music: 'Musik',
  topics: ['Rechnen', 'Lesen', 'Erste Spiele', 'Vorschule'],
  rlv: [
    ['Wörter', 'Finde das Bild'],
    ['Silben', 'Baue das Wort'],
    ['Bilder', 'Welches Bild passt?'],
    ['Stimmt das?', 'Ja oder nein'],
    ['Sätze', 'Ordne die Wörter'],
    ['Geschichten', 'Lies und antworte'],
  ],
  rgo: 'Lies genau, dann schlüpft das Ei!',
  rno: ['Fast! Lies noch einmal genau.', 'Lies ganz langsam, Silbe für Silbe.'],
  pdf: 'Arbeitsblätter (PDF)',
  silb: 'Silben farbig anzeigen',
  two: '2 Spieler',
  player: i => `Spieler ${i + 1}`,
  turn: n => `${n}, du bist dran!`,
  steal: n => `Noch nicht. ${n}, schaffst du es?`,
  score: (p, a, q, b) => `Eier von ${p}: ${a}, Eier von ${q}: ${b}.`,
  read: 'Vorlesen',
  par: 'Für Eltern',
  parSum: (n, p) => `Gelöste Aufgaben: ${n}, davon ${p} % ohne Hilfe.`,
  none: 'Noch nichts zu sehen. Schau nach einer Runde wieder vorbei.',
  hard: 'Schwierige Aufgaben',
  hardP:
    'Hier war ein Tipp oder ein zweiter Versuch nötig. Nach drei richtigen Antworten in Folge verschwindet eine Aufgabe von der Liste.',
  noHard: 'Gerade keine schwierigen Aufgaben.',
  helped: (k, n) => `Hilfe bei ${k} von ${n}`,
  skill: 'Ohne Hilfe gelöst',
  note: 'Diese Zahlen bleiben auf diesem Gerät. Runden zu zweit zählen nicht mit.',
  wipe: 'Nur die Zahlen löschen',
  sure: 'Zum Löschen nochmal tippen',
  settings: n => `Einstellungen für ${n}`,
  back: 'Zurück',
  tale: [
    [
      (a, b) =>
        `${a} Dinos trinken am Fluss. ${b} weitere kommen dazu. Wie viele Dinos sind es jetzt?`,
      (a, b) =>
        `Ein T-Rex findet am Morgen ${a} Knochen und am Abend ${b} Knochen. Wie viele Knochen findet er?`,
      (a, b) =>
        `In einem Nest liegen ${a} Eier, in einem anderen Nest ${b} Eier. Wie viele Eier sind es zusammen?`,
      (a, b) =>
        `Ein Langhals frisst ${a} Blätter. Dann frisst er noch ${b} Blätter. Wie viele Blätter frisst er?`,
    ],
    [
      (a, b) =>
        `Im Nest liegen ${a} Eier. Aus ${b} Eiern schlüpfen Babys. Wie viele Eier bleiben übrig?`,
      (a, b) => `${a} Dinos spielen. ${b} davon gehen schlafen. Wie viele Dinos spielen noch?`,
      (a, b) =>
        `Ein Triceratops hat ${a} Beeren. Er frisst ${b} davon. Wie viele Beeren bleiben übrig?`,
      (a, b) =>
        `Bis zum Vulkan sind es ${a} Schritte. Du bist schon ${b} Schritte gegangen. Wie viele Schritte fehlen noch?`,
    ],
    [
      (a, b) => `Es gibt ${a} Nester. In jedem Nest liegen ${b} Eier. Wie viele Eier sind es?`,
      (a, b) => `${a} Dinos tragen je ${b} Steine. Wie viele Steine tragen sie zusammen?`,
      (a, b) =>
        `Ein Langhals frisst jeden Tag ${b} Zweige. Wie viele Zweige frisst er in ${a} Tagen?`,
    ],
    [
      (a, b) =>
        `Du hast ${a} Eier. In jedes Nest legst du ${b} Eier. Wie viele Nester brauchst du?`,
      (a, b) =>
        `${a} Dinos wollen über den Fluss. Auf jedes Floß passen ${b} Dinos. Wie viele Flöße brauchen sie?`,
      (a, b) =>
        `Es gibt ${a} Beeren. Jeder Dino bekommt ${b} Beeren. Wie viele Dinos bekommen welche?`,
    ],
  ],
});

/* the topic of the four cases, the themes and the backup */
Object.assign(TEXTS.en, {
  ages: ['3–4', '5', '6–7', '8–9', '10+'],
  ageN: ['First games', 'Preschool', 'First sums', 'All sums', 'Sums and grammar'],
  topics: ['Math', 'German reading', 'First games', 'Preschool', 'German grammar'],
  modes: [
    ['Questions', 'Which question fits the words?'],
    ['Cases', 'Which case are the words in?'],
    ['Find', 'Find the right part of the sentence.'],
    ['Fill in', 'Which article belongs in the gap?'],
    ['Change', 'Put a word into another case.'],
    ['Read', 'Find the cases in a story.'],
  ],
  cgo: 'Solve it to hatch the egg!',
  cno: ['Almost! Look at the tip.', 'Read the tip closely.'],
  mateQ: 'Who is player 2?',
  guest: 'Guest',
  twoWith: n => `2 players: with ${n}`,
  caseT: 'The four German cases, solved without help',
  caseN: n => `Case ${n}`,
  themeT: 'Theme',
  themeQ: 'Who comes along?',
  themes: { dino: 'Dinosaurs', uni: 'Unicorns' },
  mane: i => `Mane ${i}`,
  hatN: i => `Hat ${i}`,
  bakT: 'Backup',
  bakP: 'Saves progress, names and numbers to a file, for a new device or just to be safe. The file stays with you.',
  expOne: n => `Save ${n}`,
  expAll: 'Save all kids',
  impB: 'Load a file',
  badFile: 'This file is not a backup of this game.',
  impP: 'What should happen with each kid in the file? Merging keeps the best of both.',
  impNew: 'Add as a new kid',
  impMerge: n => `Merge with ${n}`,
  impSwap: n => `Replace ${n}`,
  impSkip: 'Leave out',
  impOk: 'Load',
  impNo: 'Cancel',
  impTwice:
    'Two kids from the file would go into the same one, and one of them would be lost. Please choose again.',
  sound: 'Sound',
  del: 'Delete',
  impSure: 'Tap again to replace',
  impDone: n => (n === 1 ? '1 kid loaded.' : `${n} kids loaded.`),
  impSum: (l, n) => `${l} levels, ${n} tasks solved`,
  noSave: 'Saving is not possible here.',
});

Object.assign(TEXTS.de, {
  ages: TEXTS.en.ages,
  ageN: [
    'Erste Spiele',
    'Vorschule',
    'Erstes Rechnen',
    'Alle Rechenarten',
    'Rechnen und Grammatik',
  ],
  topics: ['Rechnen', 'Lesen', 'Erste Spiele', 'Vorschule', 'Grammatik'],
  modes: GRAM.MODES.map(m => [m.n, m.w]),
  cgo: 'Löse die Aufgabe, dann schlüpft das Ei!',
  cno: ['Fast! Schau dir den Tipp an.', 'Lies den Tipp ganz genau.'],
  mateQ: 'Wer spielt mit?',
  guest: 'Gast',
  twoWith: n => `2 Spieler: mit ${n}`,
  caseT: 'Die vier Fälle, ohne Hilfe gelöst',
  caseN: n => `${n}. Fall`,
  themeT: 'Thema',
  themeQ: 'Wer kommt mit?',
  themes: { dino: 'Dinos', uni: 'Einhörner' },
  mane: i => `Mähne ${i}`,
  hatN: i => `Hut ${i}`,
  bakT: 'Sicherung',
  bakP: 'Speichert Fortschritt, Namen und Zahlen in eine Datei, für ein neues Gerät oder einfach zur Sicherheit. Die Datei bleibt bei dir.',
  expOne: n => `${n} sichern`,
  expAll: 'Alle Kinder sichern',
  impB: 'Datei laden',
  badFile: 'Diese Datei ist keine Sicherung dieses Spiels.',
  impP: 'Was soll mit jedem Kind aus der Datei passieren? Beim Zusammenführen bleibt von beiden das Beste.',
  impNew: 'Als neues Kind hinzufügen',
  impMerge: n => `Mit ${n} zusammenführen`,
  impSwap: n => `${n} ersetzen`,
  impSkip: 'Weglassen',
  impOk: 'Laden',
  impNo: 'Abbrechen',
  impTwice:
    'Zwei Kinder aus der Datei würden im selben landen, und eines ginge verloren. Bitte wähle noch einmal.',
  sound: 'Ton',
  del: 'Löschen',
  impSure: 'Zum Ersetzen nochmal tippen',
  impDone: n => (n === 1 ? '1 Kind geladen.' : `${n} Kinder geladen.`),
  impSum: (l, n) => `${l} Levels, ${n} gelöste Aufgaben`,
  noSave: 'Speichern geht hier leider nicht.',
});

/* what the unicorn theme says differently */
const UNICORN_TEXTS = {
  en: {
    title: 'The unicorn wonder',
    mine: 'My unicorn',
    yes: ['Hello, little one!', 'Hooray!', 'Super!', 'Magical!', 'You did it!'],
    name: ['Snowy', 'Rosy', 'Caramel', 'Sky', 'Mint', 'Lilac', 'Midnight', 'Gold star'],
    worlds: ['Flower meadow', 'Rainbow beach', 'Glitter snow', 'Mushroom forest', 'Star land'],
    go: 'Solve it to open the bud!',
    cgo: 'Solve it to open the bud!',
    pgo: 'Tap the right picture to open the bud!',
    rgo: 'Read closely to open the bud!',
    hat: 'It brought you a present!',
    gold: 'The golden bud! Who is inside?',
    endT: 'All 8 buds are open!',
    newDino: n => `New unicorn for you: ${n}!`,
    noHat: n => `You have opened ${n} buds so far.`,
    score: (p, a, q, b) => `${p} opened ${a}, ${q} opened ${b}.`,
    dressAll: 'Unlock all unicorns and presents',
    prog: ['Levels', 'Unicorns', 'Presents', 'Places', 'Buds opened'],
    hatN: i => `Present ${i}`,
    tale: [
      [
        (a, b) =>
          `${a} unicorns are drinking at the lake. ${b} more come along. How many unicorns are there now?`,
        (a, b) =>
          `A unicorn finds ${a} stars in the morning and ${b} stars in the evening. How many stars does it find?`,
        (a, b) =>
          `There are ${a} buds in one meadow and ${b} buds in another meadow. How many buds are there in all?`,
        (a, b) =>
          `A fairy picks ${a} flowers. Then she picks ${b} more. How many flowers does she pick?`,
      ],
      [
        (a, b) =>
          `There are ${a} buds in the meadow. ${b} of them open. How many buds are still closed?`,
        (a, b) =>
          `${a} unicorns are playing. ${b} of them go to sleep. How many unicorns are still playing?`,
        (a, b) => `A unicorn has ${a} berries. It eats ${b} of them. How many berries are left?`,
        (a, b) =>
          `It is ${a} steps to the castle. You have already walked ${b} steps. How many steps are left?`,
      ],
      [
        (a, b) =>
          `There are ${a} meadows. In each meadow there are ${b} buds. How many buds are there?`,
        (a, b) => `${a} unicorns each carry ${b} stars. How many stars do they carry?`,
        (a, b) => `A unicorn eats ${b} apples every day. How many apples does it eat in ${a} days?`,
      ],
      [
        (a, b) =>
          `You have ${a} flowers. You put ${b} flowers in each vase. How many vases do you need?`,
        (a, b) =>
          `${a} unicorns want to cross the lake. ${b} unicorns fit on each raft. How many rafts do they need?`,
        (a, b) =>
          `There are ${a} berries. Each unicorn gets ${b} berries. How many unicorns get some?`,
      ],
    ],
  },
  de: {
    title: 'Das Einhorn Wunder',
    mine: 'Mein Einhorn',
    yes: ['Hallo, kleines Einhorn!', 'Hurra!', 'Super!', 'Zauberhaft!', 'Geschafft!'],
    name: UNI.HERO.map(h => h[0]),
    worlds: UNI.WORLDS.map(w => w.n),
    go: 'Rechne, dann öffnet sich die Knospe!',
    cgo: 'Löse die Aufgabe, dann öffnet sich die Knospe!',
    pgo: 'Tippe das richtige Bild an, dann öffnet sich die Knospe!',
    rgo: 'Lies genau, dann öffnet sich die Knospe!',
    hat: 'Es hat dir ein Geschenk mitgebracht!',
    gold: 'Die goldene Knospe! Wer ist da drin?',
    endT: 'Alle 8 Knospen sind offen!',
    newDino: n => `Neues Einhorn für dich: ${n}!`,
    noHat: n => `Du hast schon ${n} Knospen geöffnet.`,
    score: (p, a, q, b) => `Knospen von ${p}: ${a}, Knospen von ${q}: ${b}.`,
    dressAll: 'Alle Einhörner und Geschenke freischalten',
    prog: ['Levels', 'Einhörner', 'Geschenke', 'Orte', 'Knospen geöffnet'],
    hatN: i => UNI.ACC[i - 1].n,
    tale: [
      [
        (a, b) =>
          `${a} Einhörner trinken am See. ${b} weitere kommen dazu. Wie viele Einhörner sind es jetzt?`,
        (a, b) =>
          `Ein Einhorn findet am Morgen ${a} Sterne und am Abend ${b} Sterne. Wie viele Sterne findet es?`,
        (a, b) =>
          `Auf einer Wiese stehen ${a} Knospen, auf einer anderen Wiese ${b} Knospen. Wie viele Knospen sind es zusammen?`,
        (a, b) =>
          `Eine Fee pflückt ${a} Blumen. Dann pflückt sie noch ${b} Blumen. Wie viele Blumen pflückt sie?`,
      ],
      [
        (a, b) =>
          `Auf der Wiese stehen ${a} Knospen. ${b} davon öffnen sich. Wie viele Knospen sind noch zu?`,
        (a, b) =>
          `${a} Einhörner spielen. ${b} davon gehen schlafen. Wie viele Einhörner spielen noch?`,
        (a, b) =>
          `Ein Einhorn hat ${a} Beeren. Es frisst ${b} davon. Wie viele Beeren bleiben übrig?`,
        (a, b) =>
          `Bis zum Schloss sind es ${a} Schritte. Du bist schon ${b} Schritte gegangen. Wie viele Schritte fehlen noch?`,
      ],
      [
        (a, b) =>
          `Es gibt ${a} Wiesen. Auf jeder Wiese stehen ${b} Knospen. Wie viele Knospen sind es?`,
        (a, b) => `${a} Einhörner tragen je ${b} Sterne. Wie viele Sterne tragen sie zusammen?`,
        (a, b) =>
          `Ein Einhorn frisst jeden Tag ${b} Äpfel. Wie viele Äpfel frisst es in ${a} Tagen?`,
      ],
      [
        (a, b) =>
          `Du hast ${a} Blumen. In jede Vase stellst du ${b} Blumen. Wie viele Vasen brauchst du?`,
        (a, b) =>
          `${a} Einhörner wollen über den See. Auf jedes Floß passen ${b} Einhörner. Wie viele Flöße brauchen sie?`,
        (a, b) =>
          `Es gibt ${a} Beeren. Jedes Einhorn bekommt ${b} Beeren. Wie viele Einhörner bekommen welche?`,
      ],
    ],
  },
};

for (const l in UNICORN_TEXTS) UNICORN_TEXTS[l] = { ...TEXTS[l], ...UNICORN_TEXTS[l] };

const t = () => (save.theme === 'uni' ? UNICORN_TEXTS : TEXTS)[save.lang];
