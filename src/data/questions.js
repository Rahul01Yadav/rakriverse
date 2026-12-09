
import { categories } from "./categories";

import {
  starterQuestions,
  teluguQuestions,
  bollywoodQuestions,
  tamilQuestions,
  malayalamQuestions,
  kannadaQuestions,
  hollywoodQuestions,
  worldQuestions,
  marvelMCUQuestions,
  dcQuestions,
} from "./questions/movies";

import {
  internationalCricketQuestions,
  iplQuestions,
  worldCupQuestions,
  testCricketQuestions,
  odiQuestions,
  t20Questions,
  cricketRecordsQuestions,
  cricketLegendsQuestions,
} from "./questions/cricket";

import {
  footballQuestions,
  basketballQuestions,
  tennisQuestions,
  badmintonQuestions,
  olympicsQuestions,
  formula1Questions,
} from "./questions/sports";

import {
  scienceQuestions,
  historyQuestions,
  geographyQuestions,
  technologyQuestions,
  spaceQuestions,
  inventionsQuestions,
} from "./questions/generalKnowledge";

import {
  actorsQuestions,
  directorsQuestions,
  musicQuestions,
  animeQuestions,
  charactersQuestions,
} from "./questions/entertainment";

import {
  indianWebSeriesQuestions,
  hollywoodWebSeriesQuestions,
  gotUniverseQuestions,
  breakingBadUniverseQuestions,
  walkingDeadUniverseQuestions,
  darkQuestions,
  strangerThingsQuestions,
  moneyHeistUniverseQuestions,
  koreanWebSeriesQuestions,
  otherInternationalSeriesQuestions,
} from "./questions/webSeries";



import {
  ramayanamQuestions,
  ramayanamQuestions2,
  mahabharatamQuestions,
  mahabharatamQuestions2,
  mahabharatamQuestions3,
  mahabharatamQuestions4,
  bhagavadGitaQuestions,
  bhagavadGitaQuestions2,
  bhagavadGitaQuestions3,
  puranasQuestions,
  puranasQuestions2,
  otherEpicsQuestions,
  otherEpicsQuestions2,
  ancientKingdomsQuestions,
  ancientKingdomsQuestions2,
  historicalPlacesQuestions,
  historicalPlacesQuestions2,
  greatPersonalitiesQuestions,
  greatPersonalitiesQuestions2,
} from "./questions/mythologyHistory";


export { categories };

const rawQuestionBank = [
  // Movies & Cinema
  ...starterQuestions.filter((question) => question.category !== "telugu"),
  ...teluguQuestions,
  ...bollywoodQuestions,
  ...tamilQuestions,
  ...malayalamQuestions,
  ...kannadaQuestions,
  ...hollywoodQuestions,
  ...worldQuestions,
  ...marvelMCUQuestions,
  ...dcQuestions,

  // Cricket
  ...internationalCricketQuestions,
  ...iplQuestions,
  ...worldCupQuestions,
  ...testCricketQuestions,
  ...odiQuestions,
  ...t20Questions,
  ...cricketRecordsQuestions,
  ...cricketLegendsQuestions,

  // Other Sports
  ...footballQuestions,
  ...basketballQuestions,
  ...tennisQuestions,
  ...badmintonQuestions,
  ...olympicsQuestions,
  ...formula1Questions,

  // General Knowledge
  ...scienceQuestions,
  ...historyQuestions,
  ...geographyQuestions,
  ...technologyQuestions,
  ...spaceQuestions,
  ...inventionsQuestions,

  // Entertainment & Pop Culture
  ...actorsQuestions,
  ...directorsQuestions,
  ...musicQuestions,
  ...animeQuestions,
  ...charactersQuestions,

  // Web Series
  ...indianWebSeriesQuestions,
  ...hollywoodWebSeriesQuestions,
  ...gotUniverseQuestions,
  ...breakingBadUniverseQuestions,
  ...walkingDeadUniverseQuestions,
  ...darkQuestions,
  ...strangerThingsQuestions,
  ...moneyHeistUniverseQuestions,
  ...koreanWebSeriesQuestions,
  ...otherInternationalSeriesQuestions,


  

  // Mythology & History
  ...ramayanamQuestions,
  ...ramayanamQuestions2,

  ...mahabharatamQuestions,
  ...mahabharatamQuestions2,
  ...mahabharatamQuestions3,
  ...mahabharatamQuestions4,

  ...bhagavadGitaQuestions,
  ...bhagavadGitaQuestions2,
  ...bhagavadGitaQuestions3,

  ...puranasQuestions,
  ...puranasQuestions2,

  ...otherEpicsQuestions,
  ...otherEpicsQuestions2,

  ...ancientKingdomsQuestions,
  ...ancientKingdomsQuestions2,

  ...historicalPlacesQuestions,
  ...historicalPlacesQuestions2,

  ...greatPersonalitiesQuestions,
  ...greatPersonalitiesQuestions2,

];

// Add default question type wherever type is missing
export const questionBank = rawQuestionBank.map((question) => ({
  ...question,
  type: question.type || "mcq",
}));

// Mythology & History category totals
const mythologyCategoryIds = [
  "ramayanam",
  "mahabharatam",
  "bhagavad-gita",
  "puranas",
  "other-epics-sacred-stories",
  "ancient-indian-kingdoms-empires",
  "historical-places-monuments",
  "great-kings-historical-personalities",
];

console.log("=== MYTHOLOGY & HISTORY TOTALS ===");

mythologyCategoryIds.forEach((categoryId) => {
  console.log(
    categoryId,
    questionBank.filter((q) => q.category === categoryId).length
  );
});

// Validation

// Validation
const questionIds = questionBank.map((question) => question.id);

const duplicateIds = questionIds.filter(
  (id, index) => questionIds.indexOf(id) !== index
);

// Validate common fields for every question
const missingFields = questionBank.filter(
  (question) =>
    question.id === undefined ||
    question.id === null ||
    !question.category ||
    !question.question ||
    !question.answer
);

// Validate MCQ-specific fields
const invalidMCQs = questionBank.filter(
  (question) =>
    (!question.type || question.type === "mcq") &&
    (
      !Array.isArray(question.options) ||
      question.options.length < 2 ||
      !question.options.includes(question.answer)
    )
);

console.log("Total questions:", questionBank.length);
console.log("Duplicate IDs:", [...new Set(duplicateIds)]);
console.log("Questions with missing common fields:", missingFields);
console.log("Invalid MCQ questions:", invalidMCQs);
const missingTypes = questionBank.filter(
  (question) => !question.type
);
console.log(
  "Questions with missing type:",
  questionBank.filter((q) => !q.type).length
);
