const EXAM_BLUEPRINTS = [

  {
    type: "case application",
    matches: ["law", "contract", "corporate", "companies", "audit", "ethic", "governance", "compliance", "fema"],
    question: topic => `A company faces a practical issue involving ${topic}. Which approach should an examinee apply first?`,
    options: [
      "Identify the governing rule, test the essential conditions and apply it to the facts",
      "State a conclusion without identifying the rule",
      "Apply an unrelated accounting standard",
      "List every possible rule without reaching a conclusion"
    ]
  },

  {
    type: "calculation and interpretation",
    matches: ["cost", "eoq", "overhead", "inventory", "labour", "budget", "variance", "capital", "valuation", "finance", "interest", "ratio", "percentage", "probability", "regression", "correlation", "equation", "statistics", "analytics"],
    question: topic => `A business analyst is solving a numerical problem on ${topic}. Which sequence produces the most reliable exam answer?`,
    options: [
      "Define the data, write the relevant formula, show working and interpret the result",
      "Insert figures into a memorised formula without checking units",
      "Round every figure before completing the calculation",
      "Report only the final number without working or interpretation"
    ]
  },

  {
    type: "accounting treatment",
    matches: ["accounting", "journal", "ledger", "trial balance", "shares", "debentures", "consolidation", "cash flow", "financial reporting", "ind as", "final accounts"],
    question: topic => `While preparing an answer on ${topic}, which treatment is most appropriate when an adjustment affects the financial statements?`,
    options: [
      "Identify the principle, record the adjustment, show the working and explain its statement impact",
      "Ignore the adjustment if the trial balance initially agrees",
      "Record the item twice so that the answer appears complete",
      "Present the final total without explaining classification or disclosure"
    ]
  },

  {
    type: "tax computation",
    matches: ["tax", "gst", "income", "custom", "supply", "input tax", "assessment", "returns", "transfer pricing", "ga ar"],
    question: topic => `A taxpayer must determine the correct outcome under ${topic}. What should be checked before calculating the final amount?`,
    options: [
      "The charging provision, eligibility, valuation, applicable rate and relevant period",
      "Only the largest amount appearing in the question",
      "The tax rate from an unrelated period",
      "The final amount without checking exclusions or credits"
    ]
  },

  {
    type: "management decision",
    matches: ["management", "strategy", "operations", "planning", "entrepreneur", "startup", "quality", "supply chain", "marketing", "performance"],
    question: topic => `Management is evaluating an option connected with ${topic}. Which response demonstrates exam-quality analysis?`,
    options: [
      "Compare alternatives against objectives, resources, risks and measurable business impact",
      "Choose the option with the longest description",
      "Repeat the definition without applying it to the case",
      "Recommend an option without discussing implementation or control"
    ]
  },

  {
    type: "communication format",
    matches: ["communication", "letters", "reports", "notices"],
    question: topic => `A professional response is required on ${topic}. Which feature is essential for full exam credit?`,
    options: [
      "Correct format, clear purpose, suitable tone, logical structure and a definite conclusion or action",
      "Informal language with no identified audience",
      "Long paragraphs without headings or requested details",
      "A polished opening with no clear request or conclusion"
    ]
  },

  {
    type: "concept and distinction",
    matches: [],
    question: topic => `Which statement best demonstrates an exam-ready understanding of ${topic}?`,
    options: [
      "Define the concept, distinguish related ideas and apply the principle to a business situation",
      "Memorise the topic name without learning its conditions",
      "Learn only one example and ignore exceptions",
      "Write unrelated points until the answer appears complete"
    ]
  }
];


function getExamBlueprint(topic, index) {

  const lower = topic.toLowerCase();
  const matching = EXAM_BLUEPRINTS.filter(blueprint =>
    blueprint.matches.some(keyword => lower.includes(keyword))
  );

  return matching.length
    ? matching[index % matching.length]
    : EXAM_BLUEPRINTS[EXAM_BLUEPRINTS.length - 1];
}


function createQuestion(paper, topic, index = 0) {

  const template =
    getExamBlueprint(topic, index);

  const question = template.question(topic);

  const shuffled = template.options
    .map((text, i) => ({
      text,
      original: i
    }))
    .sort(() => Math.random() - .5);

  const correctIndex =
    shuffled.findIndex(
      option => option.original === template.answer
    );

  return {
    id:
      `${paper.id}_${topic}_${index}_${Date.now()}_${Math.random()}`,

    paperId: paper.id,

    paperName: paper.name,

    topic,

    difficulty:
      index % 3 === 0
        ? "Easy"
        : index % 3 === 1
          ? "Medium"
          : "Hard",

    question,

    questionType:
      template.type,

    marks: 1,

    examSkill:
      template.type === "calculation and interpretation"
        ? "Calculation + interpretation"
        : "Application + judgement",

    options: shuffled.map(x => x.text),

    answer: correctIndex
  };
}


/* ================= QUESTION BANK ================= */

function buildQuestionBank(level, paperId, count = 120) {

  const paper = getPaper(level, paperId);

  if (!paper) return [];

  const questions = [];

  for (let i = 0; i < count; i++) {

    const topic =
      paper.topics[i % paper.topics.length];

    questions.push(
      createQuestion(
        paper,
        topic,
        i
      )
    );
  }

  return questions;
}