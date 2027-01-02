/* Reading and grammar differ by language, so each has its own exercises and its own progress:
   'r' and 'c0' to 'c5' in German, 'e' and 'g0' to 'g5' in English. */
const READING_OF = { de: 'r', en: 'e' };
const GRAMMAR_OF = { de: 'c', en: 'g' };
const languageOf = exercise => ('eg'.includes(exercise[0]) ? 'en' : 'de');
const isReadingKey = exercise => exercise === 'r' || exercise === 'e';
const isGrammarKey = exercise => exercise[0] === 'c' || exercise[0] === 'g';
const grammarOf = exercise => (languageOf(exercise) === 'en' ? GRAM_EN : GRAM_DE);

/* Which topics and levels fit the age of a kid, and which of them are open. */

/* the numbers are stored in the save of a kid */
const MATH = 0,
  READING = 1,
  FIRST_GAMES = 2,
  PRESCHOOL = 3,
  GRAMMAR = 4;

/*
 * The topics of every age group, the newest first, and the kinds of sums: 0 plus, 1 minus,
 * 2 times, 3 divide, 4 mix, 5 missing number, 6 stories, 7 compare.
 * goals: [exercise, levels] that have to be solved before the next age opens.
 */
const AGES = [
  { topics: [FIRST_GAMES], goals: [['a', 6]] },
  { topics: [PRESCHOOL, FIRST_GAMES], goals: [['b', 6]] },
  {
    topics: [MATH, READING],
    ops: [0, 1, 5, 6, 7],
    goals: [
      [0, 5],
      [1, 5],
    ],
  },
  {
    topics: [MATH, READING],
    ops: [0, 1, 2, 3, 4, 5, 6, 7],
    goals: [
      [2, 6],
      [3, 6],
    ],
  },
  { topics: [GRAMMAR, MATH, READING], ops: [0, 1, 2, 3, 4, 5, 6, 7], goals: [] },
];
const COMPARE = 7;
const FIRST_SUMS = 2,
  ALL_SUMS = 3;

const upTo = n => [...Array(n).keys()];

/* saves from before the age groups have no age and keep everything */
const ageGroup = () => AGES[save.age] || AGES[ALL_SUMS];

/* the topic and the kind of sums on show, always ones that fit the age */
const currentTopic = () =>
  ageGroup().topics.includes(save.topic) ? save.topic : ageGroup().topics[0];
const currentSumKind = () => (ageGroup().ops.includes(save.op) ? save.op : 0);

/*
 * An exercise is a set of levels: the number of the kind for sums, 'a' and 'b' for the picture
 * games, and the keys above for reading and the ways to practise grammar.
 */
function exercisesOf(topic) {
  switch (topic) {
    case MATH:
      return ageGroup().ops;
    case READING:
      return [READING_OF[save.lang]];
    case FIRST_GAMES:
      return ['a'];
    case PRESCHOOL:
      return ['b'];
    case GRAMMAR:
      return GRAM_DE.MODES.map((_, i) => GRAMMAR_OF[save.lang] + i);
  }
}

/* how much of these exercises is solved, from 0 to 1 */
function solvedShare(exercises) {
  const levels = exercises.flatMap(ex => upTo(levelCount(ex)).map(level => ex + '-' + level));
  return levels.filter(key => save.done[key]).length / levels.length;
}

function currentExercise() {
  const topic = currentTopic();
  if (topic === MATH) return currentSumKind();
  return exercisesOf(topic)[topic === GRAMMAR ? save.mode : 0];
}

function levelCount(exercise) {
  if (isGrammarKey(String(exercise))) return 4;
  /* sums for age 6 and 7 stop before times */
  if (save.age === FIRST_SUMS && (exercise === 5 || exercise === COMPARE)) return 5;
  if (save.age === FIRST_SUMS && exercise === 6) return 4;
  return typeof exercise === 'string' ? 9 : 6;
}

function levelName(exercise, level) {
  const texts = t();
  if (isGrammarKey(exercise)) {
    const mode = +exercise[1],
      grammar = grammarOf(exercise);
    return grammar.MODES[mode].n + ' · ' + grammar.levels(mode)[level][0];
  }
  if (isReadingKey(exercise)) return TEXTS[languageOf(exercise)].rlv[level][0];
  return (texts.plv[exercise] || texts.lv[exercise])[level];
}

/* the keys of all levels of the age, as in save.done */
const levelsOfAge = () =>
  ageGroup()
    .topics.flatMap(exercisesOf)
    .flatMap(exercise => upTo(levelCount(exercise)).map(level => exercise + '-' + level));

const isAgeSolved = () => {
  const { goals } = ageGroup();
  return (
    goals.length > 0 &&
    goals.every(([exercise, levels]) => upTo(levels).every(l => save.done[exercise + '-' + l]))
  );
};

/* Kids who had solved all sums before there was grammar move on once; grown remembers it,
   so that an age set by a parent stays. */
function offerGrammar() {
  if (save.age !== ALL_SUMS || save.grown || !isAgeSolved()) return;
  save.age++;
  save.grown = true;
}

/* places and levels open up one by one; the parents' page can open them all */
const PLACE_COUNT = DINO_PLACES.length; /* every theme has as many */
const openPlaces = () => (save.open ? PLACE_COUNT : save.worlds);
const isLevelOpen = (exercise, level) =>
  save.open ||
  !level ||
  save.done[exercise + '-' + level] ||
  save.done[exercise + '-' + (level - 1)];
