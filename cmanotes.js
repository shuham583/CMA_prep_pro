const CMA_NOTES = {};


function getChapterProfile(topic, paper) {

  const lower = topic.toLowerCase();
  const paperName = paper.name.toLowerCase();

  if (
    lower.includes("tax") ||
    lower.includes("gst") ||
    lower.includes("income") ||
    lower.includes("custom") ||
    paperName.includes("tax")
  ) {

    return {
      type: "Taxation and compliance",
      definition: `${topic} covers the rules, conditions and computation sequence used to determine a tax or compliance outcome under the relevant law.`,
      concepts: [
        "Identify the charging provision and the person, transaction or supply covered.",
        "Separate taxable amounts from exemptions, deductions, exclusions or adjustments.",
        "Apply the correct valuation, rate, time and place rules.",
        "Follow the computation and documentation sequence.",
        "Check filing, payment, assessment and compliance consequences."
      ],
      examPoints: [
        "State the relevant section, rule or assumption before computation.",
        "Show the working in the order prescribed by the law.",
        "Use the correct tax terminology and period.",
        "Distinguish between eligibility, calculation and compliance questions.",
        "Conclude with the final liability, credit or procedural result."
      ],
      formulae: [
        "Taxable amount = Gross amount - permitted exclusions and deductions",
        "Net tax payable = Output tax - eligible input tax credit"
      ]
    };
  }

  if (
    lower.includes("law") ||
    lower.includes("contract") ||
    lower.includes("corporate") ||
    lower.includes("companies") ||
    lower.includes("insolvency") ||
    lower.includes("fema") ||
    lower.includes("competition") ||
    lower.includes("legal") ||
    lower.includes("negotiable") ||
    lower.includes("bailment") ||
    lower.includes("pledge") ||
    lower.includes("agency")
  ) {

    return {
      type: "Corporate law and legal application",
      definition: `${topic} should be prepared by understanding the governing legal rule, its conditions, the rights and duties created, and how it applies to business facts.`,
      concepts: [
        "Identify the statute, legal principle or source of authority.",
        "List the essential conditions, parties, rights and obligations.",
        "Distinguish the rule from exceptions, limitations and consequences.",
        "Apply the provision to the facts in a logical sequence.",
        "Conclude with the legal result and available remedy or compliance action."
      ],
      examPoints: [
        "State the applicable legal provision or principle first.",
        "Explain the essential elements in separate points.",
        "Apply each element to the facts given.",
        "Mention exceptions, penalties, remedies or authority where relevant.",
        "End with a direct and unambiguous conclusion."
      ],
      formulae: [
        "Legal answer = Rule + Essential elements + Application + Conclusion"
      ]
    };
  }

  if (
    lower.includes("audit") ||
    lower.includes("governance") ||
    lower.includes("compliance") ||
    lower.includes("ethic")
  ) {

    return {
      type: "Audit, governance and ethics",
      definition: `${topic} focuses on assurance, accountability and the professional responsibilities used to evaluate whether business activity is properly controlled and reported.`,
      concepts: [
        "Understand the objective, scope and authority of the function.",
        "Identify risks, controls, evidence and responsibilities.",
        "Distinguish preventive, detective and corrective controls.",
        "Apply professional judgement and independence requirements.",
        "Connect findings to reporting, recommendations and follow-up."
      ],
      examPoints: [
        "Begin with the applicable principle or objective.",
        "Link each procedure to the risk or assertion being tested.",
        "Use clear headings for evidence, findings and conclusion.",
        "Mention independence, documentation and materiality where relevant.",
        "Do not confuse management responsibility with auditor responsibility."
      ],
      formulae: [
        "Audit conclusion = Evidence obtained compared with criteria applied"
      ]
    };
  }

  if (
    lower.includes("cost") ||
    lower.includes("overhead") ||
    lower.includes("inventory") ||
    lower.includes("eoq") ||
    lower.includes("labour") ||
    lower.includes("target costing") ||
    lower.includes("kaizen") ||
    lower.includes("value chain")
  ) {

    if (lower.includes("eoq")) {

      return {
        type: "Cost and management accounting",
        definition: "Economic Order Quantity (EOQ) is the inventory level that minimises the combined ordering and carrying costs for a planned period of demand.",
        concepts: [
          "Identify annual demand, ordering cost per order and carrying cost per unit per year.",
          "Understand the assumptions of steady demand, stable lead time and no stock-outs.",
          "Distinguish ordering cost from carrying or holding cost.",
          "Calculate the number of orders and time between orders after finding EOQ.",
          "Interpret how changes in demand or costs affect the optimal order size."
        ],
        examPoints: [
          "Write the EOQ formula before substituting values.",
          "Keep annual demand, per-order cost and per-unit carrying cost in compatible units.",
          "Show the number of orders and total relevant inventory cost where asked.",
          "State assumptions and round the final order quantity sensibly.",
          "Check that the result balances ordering and carrying cost logic."
        ],
        formulae: [
          "EOQ = Square root of (2 x Annual demand x Ordering cost per order / Carrying cost per unit)",
          "Number of orders = Annual demand / EOQ",
          "Relevant inventory cost = Ordering cost + Carrying cost"
        ]
      };
    }

    return {
      type: "Cost and management accounting",
      definition: `${topic} supports the measurement, classification, allocation and control of cost so that management can plan, price, evaluate performance and make decisions.`,
      concepts: [
        "Identify the cost object, cost driver and relevant cost behaviour.",
        "Classify costs as direct or indirect and fixed or variable where applicable.",
        "Select the correct costing method and allocation basis.",
        "Separate relevant, avoidable, sunk and opportunity costs.",
        "Interpret the result for planning, control or strategy."
      ],
      examPoints: [
        "Write the formula or costing method before substitution.",
        "Show units, working notes and allocation bases clearly.",
        "State assumptions when the question leaves a choice open.",
        "Reconcile totals and check the reasonableness of the answer.",
        "Explain the management implication after the calculation."
      ],
      formulae: [
        "Cost of production = Direct material + Direct labour + Production overhead",
        "Contribution = Sales - Variable cost",
        "Target cost = Target selling price - Target profit"
      ]
    };
  }

  if (
    lower.includes("accounting") ||
    lower.includes("journal") ||
    lower.includes("ledger") ||
    lower.includes("financial reporting") ||
    lower.includes("financial statements") ||
    lower.includes("shares") ||
    lower.includes("debentures") ||
    lower.includes("consolidation") ||
    lower.includes("cash flow") ||
    lower.includes("ind as")
  ) {

    return {
      type: "Financial accounting and reporting",
      definition: `${topic} explains how financial transactions and events are recognised, measured, recorded, presented and disclosed in financial information.`,
      concepts: [
        "Identify the transaction, accounting element and reporting period involved.",
        "Apply recognition, measurement, classification and presentation principles.",
        "Prepare the relevant journal, ledger, schedule or statement.",
        "Understand adjustments, disclosures and the effect on profit and net assets.",
        "Check the treatment against the applicable accounting standard or rule."
      ],
      examPoints: [
        "Start with the accounting principle or standard involved.",
        "Show every adjustment and working note before the final statement.",
        "Label calculations and distinguish carrying amount from fair value where relevant.",
        "Check debit-credit equality and the effect on the statements.",
        "Mention disclosure requirements when the question is theory-based."
      ],
      formulae: [
        "Assets = Liabilities + Equity",
        "Closing balance = Opening balance + Additions - Disposals - Depreciation or adjustments"
      ]
    };
  }

  if (
    lower.includes("finance") ||
    lower.includes("capital") ||
    lower.includes("valuation") ||
    lower.includes("portfolio") ||
    lower.includes("derivative") ||
    lower.includes("foreign exchange") ||
    lower.includes("working capital") ||
    lower.includes("financial risk")
  ) {

    return {
      type: "Financial management and valuation",
      definition: `${topic} applies financial principles to investment, financing, risk, valuation and liquidity decisions that create or protect enterprise value.`,
      concepts: [
        "Identify the decision objective, cash flows, risk and time horizon.",
        "Separate operating, investing and financing effects.",
        "Select the appropriate valuation, return, risk or financing model.",
        "Understand assumptions, sensitivity and the effect of changing variables.",
        "Interpret the result in terms of value, liquidity or risk."
      ],
      examPoints: [
        "Write the relevant formula before inserting figures.",
        "Use consistent rates, periods, signs and units.",
        "Show intermediate cash flows and discounting clearly.",
        "State assumptions about growth, risk and timing.",
        "Finish with a decision and a short interpretation."
      ],
      formulae: [
        "Present value = Future value / (1 + rate)^number of periods",
        "NPV = Present value of cash inflows - Initial investment",
        "WACC = (Equity / Total capital x Cost of equity) + (Debt / Total capital x After-tax cost of debt)"
      ]
    };
  }

  if (
    lower.includes("ratio") ||
    lower.includes("percentage") ||
    lower.includes("interest") ||
    lower.includes("probability") ||
    lower.includes("regression") ||
    lower.includes("correlation") ||
    lower.includes("equation") ||
    lower.includes("statistics") ||
    lower.includes("analytics")
  ) {

    return {
      type: "Quantitative methods and analytics",
      definition: `${topic} provides a quantitative method for measuring relationships, uncertainty, performance or business outcomes and supporting evidence-based decisions.`,
      concepts: [
        "Define the variables, data set and decision question.",
        "Select the correct formula, model or statistical measure.",
        "Substitute values with consistent units and signs.",
        "Interpret the result rather than reporting a number alone.",
        "Check limitations, assumptions and rounding."
      ],
      examPoints: [
        "Write the formula and identify every symbol used.",
        "Show substitutions and intermediate calculations.",
        "Keep units and decimal places consistent.",
        "Interpret direction, magnitude and business meaning.",
        "State the conclusion and any limitation of the method."
      ],
      formulae: [
        "Percentage change = (New value - Old value) / Old value x 100",
        "Mean = Sum of observations / Number of observations"
      ]
    };
  }

  if (
    lower.includes("management") ||
    lower.includes("strategy") ||
    lower.includes("operations") ||
    lower.includes("planning") ||
    lower.includes("marketing") ||
    lower.includes("entrepreneur") ||
    lower.includes("startup") ||
    lower.includes("supply chain") ||
    lower.includes("quality")
  ) {

    return {
      type: "Management, operations and strategy",
      definition: `${topic} examines how an organisation plans, organises and improves resources, processes and decisions to achieve sustainable business objectives.`,
      concepts: [
        "Define the management or operational problem and objective.",
        "Identify internal resources, external forces, stakeholders and constraints.",
        "Apply the relevant framework, process or decision model.",
        "Compare alternatives using cost, quality, time, risk and strategic fit.",
        "Connect implementation with measurement and corrective action."
      ],
      examPoints: [
        "Use the framework headings exactly and explain each one.",
        "Apply theory to the facts instead of listing definitions only.",
        "Use a short example, diagram or comparison where it adds clarity.",
        "Separate analysis, recommendation and implementation.",
        "Conclude with the likely business impact."
      ],
      formulae: [
        "Strategic fit = Internal capability matched with external opportunity"
      ]
    };
  }

  if (
    lower.includes("communication") ||
    lower.includes("letters") ||
    lower.includes("reports") ||
    lower.includes("notices")
  ) {

    return {
      type: "Business communication",
      definition: `${topic} develops the structure, channel, language and professional tone required to communicate business information clearly to its intended audience.`,
      concepts: [
        "Identify the purpose, audience, message and communication channel.",
        "Use a logical structure with a clear opening, body and conclusion.",
        "Choose precise, concise and professional language.",
        "Remove barriers caused by ambiguity, noise, assumptions or poor feedback.",
        "Match format, tone and level of detail to the business situation."
      ],
      examPoints: [
        "Follow the prescribed format and include all required parts.",
        "Use headings, paragraphs and lists for readability.",
        "Keep tone professional and avoid unnecessary words.",
        "Check grammar, facts, dates, names and attachments.",
        "End with a clear action, request or conclusion."
      ],
      formulae: [
        "Effective message = Clear purpose + Suitable audience + Appropriate channel + Feedback"
      ]
    };
  }

  return {
    type: "Core CMA chapter",
    definition: `${topic} is a syllabus chapter that should be prepared through its meaning, core principles, practical application and examination requirements.`,
    concepts: [
      `Define ${topic} and explain its purpose in the paper.`,
      "Identify the main elements, stages, rules or classifications.",
      "Distinguish related concepts and common exceptions.",
      "Apply the chapter to a practical business situation.",
      "Review the chapter after solving questions."
    ],
    examPoints: [
      "Begin with a direct definition or governing principle.",
      "Organise the answer with clear headings.",
      "Use a relevant example or working where appropriate.",
      "State assumptions, exceptions and limitations.",
      "Conclude with the answer or business implication."
    ],
    formulae: [
      `Chapter focus = Meaning + Principles + Application + Revision`
    ]
  };
}


function getNoteDetails(topic, profile) {

  const details = {
    examples: [
      `Define ${topic} in one precise sentence.`,
      `Take a simple business situation and identify how ${topic} applies.`,
      `Compare the correct treatment with one common alternative.`
    ],
    mistakes: [
      "Writing a memorised definition without applying it to the facts.",
      "Leaving out assumptions, exceptions or the final conclusion.",
      "Skipping a review of mistakes after practice questions."
    ],
    checklist: [
      `I can define ${topic}.`,
      `I can list the main rules, stages or classifications.`,
      `I can solve or explain one application-based question.`,
      "I can identify the most likely exam trap."
    ]
  };

  if (profile.type.includes("accounting")) {
    details.examples = [
      `Record a transaction connected with ${topic} and identify the accounts affected.`,
      "Prepare the relevant working note or statement after the adjustment.",
      "Explain the effect on profit, assets, liabilities and equity."
    ];
    details.mistakes = [
      "Using the right formula with the wrong accounting treatment.",
      "Ignoring adjustments, dates, classification or disclosure requirements.",
      "Failing to check the final statement and debit-credit equality."
    ];
  }

  if (profile.type.includes("law")) {
    details.examples = [
      `Identify the governing rule for a short ${topic} case study.`,
      "List the essential elements and match each element to the facts.",
      "Write the remedy, penalty, compliance action or legal conclusion."
    ];
    details.mistakes = [
      "Quoting a legal rule without applying it to the facts.",
      "Confusing an essential condition with an exception or remedy.",
      "Ending without a clear legal conclusion."
    ];
  }

  if (profile.type.includes("Taxation")) {
    details.examples = [
      `Classify a transaction under the relevant ${topic} rule.`,
      "Prepare the computation from gross amount to final liability or credit.",
      "Identify the filing, payment, assessment or documentation consequence."
    ];
    details.mistakes = [
      "Applying a rate before checking the charging provision and eligibility.",
      "Mixing taxable value, tax amount, credit and net liability.",
      "Using an unstated period, assumption or outdated terminology."
    ];
  }

  if (profile.type.includes("Cost")) {
    details.examples = [
      `Classify the costs involved in an ${topic} business case.`,
      "Calculate the result with a clearly labelled working note.",
      "Explain the decision or control implication of the result."
    ];
    details.mistakes = [
      "Confusing fixed, variable, sunk, relevant and opportunity costs.",
      "Using an incorrect allocation base or inconsistent units.",
      "Reporting a number without explaining its management meaning."
    ];
  }

  if (profile.type.includes("Financial management")) {
    details.examples = [
      `Identify the cash flows, risk and time horizon in a ${topic} decision.`,
      "Apply the formula with consistent periods, rates and signs.",
      "Recommend an option and explain its effect on value or risk."
    ];
    details.mistakes = [
      "Discounting or compounding with mismatched periods.",
      "Ignoring terminal value, tax, working capital or timing assumptions.",
      "Giving a calculation without a decision or interpretation."
    ];
  }

  return details;
}


/* ================= NOTE BUILDER ================= */

function buildNote(topic, paper) {

  const lower = topic.toLowerCase();
  const profile = getChapterProfile(topic, paper);
  const details = getNoteDetails(topic, profile);

  let definition =
    `${topic} is an important area of ${paper.name}. ` +
    `Study this topic together with its definitions, principles, applications and examination-oriented examples.`;

  let concepts = [
    `Understand the meaning and purpose of ${topic}.`,
    `Identify the important terminology used in ${topic}.`,
    `Understand how the concept is applied in practical business situations.`,
    `Learn the differences between closely related concepts.`,
    `Revise important conditions, rules and exceptions.`
  ];

  let examPoints = [
    `Start answers with a clear definition.`,
    `Use appropriate headings and working notes where required.`,
    `Mention important assumptions or conditions.`,
    `For numerical problems, show the working clearly.`,
    `Review the topic again after solving practice questions.`
  ];

  let quickRevision = [
    `Meaning → ${topic}`,
    `Purpose → Understand application`,
    `Focus → Definitions + concepts + application`,
    `Practice → Topic-wise questions`
  ];


  /* ACCOUNTING */

  if (
    lower.includes("accounting") ||
    lower.includes("journal") ||
    lower.includes("ledger") ||
    lower.includes("trial balance")
  ) {

    definition =
      `${topic} is a fundamental accounting area concerned with systematic recording, classification, summarisation or interpretation of financial information.`;

    concepts = [
      "Understand the accounting treatment involved.",
      "Identify the accounts affected by each transaction.",
      "Apply the appropriate debit and credit treatment.",
      "Understand the effect on financial statements.",
      "Practise both conceptual and numerical questions."
    ];

    examPoints = [
      "Write the accounting treatment clearly.",
      "Show calculations step-by-step.",
      "Use correct accounting terminology.",
      "Check whether the transaction affects profit, assets, liabilities or capital.",
      "Verify the final answer before submission."
    ];
  }


  /* LAW */

  if (
    lower.includes("law") ||
    lower.includes("contract") ||
    lower.includes("agency") ||
    lower.includes("bailment") ||
    lower.includes("pledge")
  ) {

    definition =
      `${topic} should be studied as a legal concept by understanding its meaning, essential requirements, legal consequences and practical application.`;

    concepts = [
      "Meaning and legal nature of the concept.",
      "Essential elements or conditions.",
      "Rights and obligations of the parties.",
      "Exceptions and special situations.",
      "Legal consequences of non-compliance."
    ];

    examPoints = [
      "State the relevant legal principle first.",
      "Explain the essential conditions.",
      "Apply the rule to the facts given.",
      "Conclude clearly.",
      "Use legal terminology accurately."
    ];
  }


  /* COST */

  if (
    lower.includes("cost") ||
    lower.includes("overhead") ||
    lower.includes("inventory") ||
    lower.includes("labour")
  ) {

    definition =
      `${topic} is studied within cost and management accounting to understand the measurement, classification, allocation or control of business costs.`;

    concepts = [
      "Understand the classification of costs.",
      "Identify the cost objects involved.",
      "Learn the relevant formulae and methods.",
      "Understand allocation, apportionment and absorption where applicable.",
      "Practise numerical applications."
    ];

    examPoints = [
      "Write the formula before substitution.",
      "Keep units consistent.",
      "Show intermediate calculations.",
      "Check the reasonableness of the result.",
      "Learn the distinction between similar costing methods."
    ];
  }


  /* TAX */

  if (
    lower.includes("tax") ||
    lower.includes("gst") ||
    lower.includes("income")
  ) {

    definition =
      `${topic} is a taxation topic that should be studied through its applicable concepts, conditions, computation mechanism and compliance requirements.`;

    concepts = [
      "Understand the basic tax terminology.",
      "Identify the applicable charging or computation provisions.",
      "Understand exemptions, deductions or adjustments where applicable.",
      "Learn the computation sequence.",
      "Practise application-based problems."
    ];

    examPoints = [
      "Identify the relevant provision before calculating.",
      "Write assumptions where required.",
      "Show computation in a logical order.",
      "Keep statutory terminology accurate.",
      "Check the final computation."
    ];
  }


  /* MATHEMATICS */

  if (
    lower.includes("ratio") ||
    lower.includes("percentage") ||
    lower.includes("interest") ||
    lower.includes("probability") ||
    lower.includes("regression") ||
    lower.includes("correlation")
  ) {

    definition =
      `${topic} is a quantitative technique used to analyse business and economic information and support decision-making.`;

    concepts = [
      "Understand the basic mathematical/statistical definition.",
      "Memorise the relevant formula.",
      "Understand each variable used in the formula.",
      "Practise direct and application-based problems.",
      "Check units and rounding."
    ];

    examPoints = [
      "Write the formula first.",
      "Substitute values carefully.",
      "Show all important working.",
      "Avoid premature rounding.",
      "Check whether the answer is logically possible."
    ];
  }


  definition = profile.definition;
  concepts = profile.concepts;
  examPoints = profile.examPoints;
  quickRevision = [
    `Chapter ${paper.topics.indexOf(topic) + 1}: ${topic}`,
    `Subject lens: ${profile.type}`,
    "Revise the definition and key principles",
    "Practise one application or numerical problem",
    "Review mistakes before moving to the next chapter"
  ];

  return {
    topic,
    paper: paper.name,
    chapter: paper.topics.indexOf(topic) + 1,
    type: profile.type,
    definition,
    concepts,
    examPoints,
    quickRevision,
    formulae: profile.formulae,
    examples: details.examples,
    mistakes: details.mistakes,
    checklist: details.checklist
  };
}


/* ================= NOTE ACCESS ================= */

function getNote(level, paperId, topic) {

  const paper = getPaper(level, paperId);

  if (!paper) return null;

  const key = `${level}_${paperId}_${topic}`;

  if (!CMA_NOTES[key]) {
    CMA_NOTES[key] = buildNote(topic, paper);
  }

  return CMA_NOTES[key];
}