// Original learning practice; never represented as past-paper or official board questions.
const item = (topic, question, options, answer, explanation) => ({ topic, question, options, answer, explanation });
export const searchPractice = {
  '/cbse/class-12/business-studies-case-study-questions': {
    title: '12 chapter challenges: identify the concept, then explain the clue',
    intro: 'One original application MCQ for each Class 12 Business Studies chapter. Choose your answer on paper, then reveal the explanation. Use the chapter links below for deeper practice.',
    questions: [
      item('1. Nature and Significance of Management', 'A bakery delivers all 400 orders on time but wastes twice its usual ingredients. Which assessment is best?', ['Efficient and effective', 'Effective, but not efficient', 'Efficient, but not effective', 'Neither effective nor efficient'], 1, 'Effectiveness means achieving the target: all orders were delivered. Efficiency concerns economical use of resources, which the excess waste undermines.'),
      item('2. Principles of Management', 'A supervisor times repeated packaging tasks to establish a standard time under defined conditions. Which Taylor technique is used?', ['Motion study', 'Fatigue study', 'Time study', 'Differential piece wage system'], 2, 'Time study establishes the standard time for a well-defined task. Motion study examines movements; fatigue study studies rest intervals.'),
      item('3. Business Environment', 'Customers increasingly choose reusable containers because attitudes toward waste have changed. Which dimension is most directly involved?', ['Legal', 'Political', 'Social', 'Technological'], 2, 'Changing values, preferences and lifestyles belong to the social environment. A new packaging law would instead be a legal influence.'),
      item('4. Planning', 'A shop compares home delivery, a collection counter and an online marketplace against cost and reach before selecting a plan. Which planning step is shown?', ['Setting objectives', 'Evaluating alternative courses', 'Implementing the plan', 'Follow-up action'], 1, 'The options have already been identified. Comparing their merits against criteria is evaluation, before selecting an alternative.'),
      item('5. Organising', 'A manager gives a team leader authority to assign shifts but remains answerable to the director for the result. Which statement is correct?', ['The manager has transferred all accountability', 'Delegation removes supervision', 'Authority can be delegated; ultimate accountability remains', 'Only responsibility, never authority, can be assigned'], 2, 'Delegation grants authority and assigns responsibility. The manager remains ultimately accountable to the superior for the delegated work.'),
      item('6. Staffing', 'A business first invites applications, then tests and interviews applicants to choose one person. The second stage is:', ['Recruitment', 'Selection', 'Induction', 'Training'], 1, 'Recruitment attracts a pool of candidates. Selection evaluates that pool and chooses suitable candidates; induction introduces a new employee.'),
      item('7. Directing', 'A firm recognises an employee publicly and gives her a more challenging role without increasing pay. These are mainly:', ['Financial incentives', 'Non-financial incentives', 'External recruitment', 'Financial controls'], 1, 'Recognition and job enrichment meet psychological and growth needs without a direct monetary reward.'),
      item('8. Controlling', 'A manager notices output is below the standard, investigates machine downtime and arranges repairs. Why is this more than measurement?', ['It also includes analysing deviations and corrective action', 'Standards are unnecessary', 'Planning has ended permanently', 'Any deviation should be ignored'], 0, 'Control includes comparing performance with standards, analysing significant deviations and taking corrective action. Repair addresses the identified cause.'),
      item('9. Financial Management', 'A company assesses whether to buy an automated machine that will be used for several years. This is primarily:', ['Dividend decision', 'Working-capital collection', 'Long-term investment decision', 'Advertising decision'], 2, 'A long-lived machine is a fixed-capital investment. Financing concerns the source of funds; dividend decisions concern distribution of profits.'),
      item('10. Financial Markets', 'An investor buys already-issued shares from another investor through an exchange. The transaction takes place in the:', ['Primary market', 'Secondary market', 'New issue market', 'Money market only'], 1, 'Trading existing securities takes place in the secondary market. The company does not receive new issue proceeds from this resale.'),
      item('11. Marketing Management', 'A snacks producer changes pack size and its label to make the product easier to use. Which marketing-mix element is most directly affected?', ['Price', 'Place', 'Product', 'Promotion only'], 2, 'Packaging and labelling form part of product decisions. A discount is a price-related change; distribution channels concern place.'),
      item('12. Consumer Protection', 'Before buying a food pack, a customer checks ingredients, quantity and expiry details. Which consumer right is most directly supported by accurate disclosure?', ['Right to be informed', 'Right to be heard only', 'Right to redressal only', 'Right to a guaranteed discount'], 0, 'The right to be informed supports access to accurate product information. Reading this information also reflects responsible consumer behaviour.'),
    ],
    next: ['/cbse/class-12/business-studies-mcq', 'Continue with Business Studies MCQs'],
  },
  '/tools/nfia-calculator': {
    title: 'NFIA sign practice: five questions with explained answers',
    intro: 'Use the same units and accounting period throughout. NFIA uses resident status, not citizenship, and compares factor income received from abroad with factor income paid abroad.',
    questions: [
      item('Positive NFIA', 'Residents receive factor income of Rs 90 crore from abroad; non-residents earn Rs 55 crore domestically. NFIA equals:', ['Rs 145 crore', 'Rs 35 crore', 'Minus Rs 35 crore', 'Rs 55 crore'], 1, 'NFIA = 90 - 55 = Rs 35 crore. Factor income received exceeds factor income paid.'),
      item('Negative NFIA', 'Factor income received from abroad is Rs 25 crore and paid abroad is Rs 70 crore. NFIA is:', ['Rs 45 crore', 'Rs 95 crore', 'Minus Rs 45 crore', 'Zero'], 2, '25 - 70 = -45 crore. A negative NFIA is valid: corresponding national income is lower than domestic income.'),
      item('Comparable aggregates', 'GDP at market price is Rs 800 crore and GNP at market price is Rs 770 crore. NFIA is:', ['Rs 30 crore', 'Minus Rs 30 crore', 'Rs 1,570 crore', 'Cannot be negative'], 1, 'GNPmp = GDPmp + NFIA, so NFIA = 770 - 800 = -30 crore. Both aggregates are gross and at market price.'),
      item('Factor income or transfer?', 'A resident receives a gift from a relative abroad, with no current productive service supplied in return. Is this gift part of NFIA?', ['Yes, all foreign receipts are factor income', 'Yes, because it is cash', 'No, it is a transfer receipt', 'Only if it is received through a bank'], 2, 'A gift without a productive service in return is a transfer, not factor income. Do not classify receipts solely by the payment channel.'),
      item('Reverse conversion', 'GNPmp is Rs 920 crore and NFIA is minus Rs 20 crore. GDPmp equals:', ['Rs 900 crore', 'Rs 920 crore', 'Rs 940 crore', 'Minus Rs 940 crore'], 2, 'GDPmp = GNPmp - NFIA = 920 - (-20) = Rs 940 crore. Subtracting a negative adds its magnitude.'),
    ],
    next: ['/tools/topics/national-income-gdp', 'Practise the national-income conversion ladder'],
  },
  '/tools/proprietary-ratio-calculator': {
    title: 'Proprietary ratio: formula, interpretation and five practice checks',
    intro: 'Proprietary ratio = Shareholders\u2019 funds / Total assets. Express 0.60 as 0.60:1 or 60%, making the format clear. It describes the owners\u2019 financing share; it does not measure profit or guarantee safety.',
    questions: [
      item('Calculate', 'Shareholders\u2019 funds are Rs 6 lakh and total assets are Rs 10 lakh. The proprietary ratio is:', ['1.67:1', '0.60:1', '0.40:1', '6:1'], 1, '6 / 10 = 0.60:1, equivalent to 60%. Use the same unit for both amounts.'),
      item('Interpret', 'A proprietary ratio of 0.40:1 means:', ['40% of sales is profit', '40% of total assets is financed by shareholders\u2019 funds', '40% of assets is cash', 'Debt is always zero'], 1, 'This is a capital-structure relationship, not a profit margin or a measure of how much cash is available.'),
      item('Find owners\u2019 funds', 'Total assets are Rs 15 lakh and the ratio is 0.60:1. Shareholders\u2019 funds equal:', ['Rs 25 lakh', 'Rs 6 lakh', 'Rs 9 lakh', 'Rs 15.60 lakh'], 2, 'Shareholders\u2019 funds = ratio x total assets = 0.60 x 15 = Rs 9 lakh.'),
      item('Transaction effect', 'Equity is Rs 6 lakh and assets are Rs 10 lakh. A new Rs 2 lakh long-term loan is received in cash. The ratio becomes:', ['0.60:1', '0.80:1', '0.50:1', '1.20:1'], 2, 'Equity stays at Rs 6 lakh, while cash increases total assets to Rs 12 lakh. The new ratio is 6 / 12 = 0.50:1.'),
      item('Interpret responsibly', 'Which conclusion about a higher proprietary ratio is most defensible?', ['It guarantees high profit', 'It always proves perfect liquidity', 'It indicates a larger owners\u2019 financing share, subject to context', 'It means the firm has no liabilities'], 2, 'A higher ratio indicates greater equity financing, but profitability, liquidity, industry context and asset quality require separate analysis.'),
    ],
    next: ['/tools/debt-equity-ratio-calculator', 'Compare with the debt-equity ratio'],
  },
  "/tools/apc-aps-calculator": {
    "title": "APC and APS formula: five solved practice checks",
    "intro": "Average propensity to consume (APC) = C/Y. Average propensity to save (APS) = S/Y, where S = Y − C. Since income is split into consumption and saving in this simple model, APC + APS = 1 for non-zero income. The ratios have no units. APC can exceed 1 if consumption exceeds positive income; then APS is negative. At Y = 0 both average ratios are undefined. MPC and MPS use changes, not totals.",
    "updated": "28 December 2026",
    "source": "https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart2/Economics_SecP2_2026-27.pdf#page=7",
    "questions": [
      {
        "topic": "Compute the averages",
        "question": "Income is ₹2,000 and consumption is ₹1,500. What are APC and APS?",
        "options": [
          "0.25 and 0.75",
          "0.75 and 0.25",
          "1.50 and 0.50",
          "0.50 and 0.50"
        ],
        "answer": 1,
        "explanation": "S = 2,000 − 1,500 = ₹500. APC = 1,500/2,000 = 0.75; APS = 500/2,000 = 0.25. Their sum is 1."
      },
      {
        "topic": "Dissaving",
        "question": "Income is ₹500 and consumption is ₹600. Which pair is correct?",
        "options": [
          "APC 0.8, APS 0.2",
          "APC 1.2, APS 0.2",
          "APC 1.2, APS −0.2",
          "APC 0, APS 1"
        ],
        "answer": 2,
        "explanation": "Saving = 500 − 600 = −₹100. APC = 600/500 = 1.2 and APS = −100/500 = −0.2. Negative saving is dissaving; it does not invalidate the formula."
      },
      {
        "topic": "Identify undefined ratios",
        "question": "At Y = 0 and C = ₹100, what are APC and APS?",
        "options": [
          "Both undefined",
          "APC 0 and APS 1",
          "APC 100 and APS −99",
          "Both zero"
        ],
        "answer": 0,
        "explanation": "Both ratios divide by income, which is zero. Saving is −₹100 but the average propensities are undefined."
      },
      {
        "topic": "APC versus MPC",
        "question": "Income rises from ₹1,000 to ₹1,500; consumption rises from ₹750 to ₹1,050. Find final APC and MPC.",
        "options": [
          "0.60, 0.70",
          "0.70, 0.70",
          "0.75, 0.60",
          "0.70, 0.60"
        ],
        "answer": 3,
        "explanation": "Final APC = 1,050/1,500 = 0.70; MPC = (1,050 − 750)/(1,500 − 1,000) = 300/500 = 0.60."
      },
      {
        "topic": "Work backward",
        "question": "At income ₹4,000, APS is 0.15. Consumption equals:",
        "options": [
          "₹600",
          "₹3,400",
          "₹4,600",
          "₹4,000"
        ],
        "answer": 1,
        "explanation": "S = APS × Y = 0.15 × 4,000 = ₹600. C = Y − S = ₹3,400; equivalently APC = 0.85."
      }
    ],
    "next": [
      "/tools/mpc-mps-calculator",
      "Compare average and marginal propensities"
    ]
  },
  "/tools/net-indirect-tax-calculator": {
    "title": "Net indirect tax: five sign and conversion checks",
    "intro": "Net indirect tax (NIT) = indirect taxes − subsidies. In the school-level national-income conversion, market price = factor cost + NIT, so factor cost = market price − NIT. Keep the same gross/net and domestic/national basis during this adjustment. NIT may be positive, zero or negative. Direct taxes are not part of this adjustment.",
    "updated": "28 December 2026",
    "source": "https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart2/Economics_SecP2_2026-27.pdf#page=6",
    "questions": [
      {
        "topic": "Positive NIT",
        "question": "Indirect taxes are ₹75 crore and subsidies ₹25 crore. NIT equals:",
        "options": [
          "₹100 crore",
          "₹50 crore",
          "−₹50 crore",
          "₹75 crore"
        ],
        "answer": 1,
        "explanation": "NIT = 75 − 25 = ₹50 crore."
      },
      {
        "topic": "Negative NIT",
        "question": "Indirect taxes are ₹30 crore; subsidies are ₹60 crore. NIT equals:",
        "options": [
          "₹90 crore",
          "₹30 crore",
          "−₹30 crore",
          "−₹90 crore"
        ],
        "answer": 2,
        "explanation": "NIT = 30 − 60 = −₹30 crore. Subsidies can exceed indirect taxes."
      },
      {
        "topic": "Market price to factor cost",
        "question": "GDP at market price is ₹1,000 crore and NIT is ₹80 crore. GDP at factor cost equals:",
        "options": [
          "₹920 crore",
          "₹1,080 crore",
          "₹80 crore",
          "₹1,000 crore"
        ],
        "answer": 0,
        "explanation": "GDPfc = GDPmp − NIT = 1,000 − 80 = ₹920 crore. Stay on the gross domestic basis."
      },
      {
        "topic": "Subtract a negative",
        "question": "An aggregate at market price is ₹700 and NIT = −₹40. Its corresponding factor-cost value is:",
        "options": [
          "₹660",
          "₹700",
          "₹−740",
          "₹740"
        ],
        "answer": 3,
        "explanation": "FC = MP − NIT = 700 − (−40) = ₹740."
      },
      {
        "topic": "Find NIT from aggregates",
        "question": "NNP at market price is ₹950 crore and NNP at factor cost is ₹890 crore. NIT equals:",
        "options": [
          "−₹60 crore",
          "₹60 crore",
          "₹1,840 crore",
          "₹890 crore"
        ],
        "answer": 1,
        "explanation": "NIT = NNPmp − NNPfc = 950 − 890 = ₹60 crore. Both measures refer to the same net national base."
      }
    ],
    "next": [
      "/tools/topics/national-income-gdp",
      "Practise the national-income conversion ladder"
    ]
  },
  "/tools/cost-curves-calculator": {
    "title": "TFC, TVC and cost formulas: five practice checks",
    "intro": "In the short run, TC = TFC + TVC, TFC = TC − TVC and TVC = TC − TFC. For positive output Q, AFC = TFC/Q, AVC = TVC/Q and AC = TC/Q = AFC + AVC. MC is the change in TC divided by the change in output. Enter TFC and TVC in this calculator to calculate the remaining costs; if either is missing, find it from the first identity.",
    "updated": "29 December 2026",
    "source": "https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart2/Economics_SecP2_2026-27.pdf",
    "questions": [
      {
        "topic": "Find total fixed cost",
        "question": "Total cost is ₹950 and total variable cost is ₹650. What is TFC?",
        "options": [
          "₹1,600",
          "₹300",
          "₹650",
          "₹950"
        ],
        "answer": 1,
        "explanation": "TFC = TC − TVC = 950 − 650 = ₹300."
      },
      {
        "topic": "Find total variable cost",
        "question": "Total cost is ₹720 and fixed cost is ₹240. What is TVC?",
        "options": [
          "₹240",
          "₹960",
          "₹720",
          "₹480"
        ],
        "answer": 3,
        "explanation": "TVC = TC − TFC = 720 − 240 = ₹480."
      },
      {
        "topic": "Average cost per unit",
        "question": "A firm produces 6 units with TFC ₹180 and TVC ₹480. Find AC.",
        "options": [
          "₹110",
          "₹80",
          "₹30",
          "₹660"
        ],
        "answer": 0,
        "explanation": "TC = 180 + 480 = ₹660. AC = TC/Q = 660/6 = ₹110 per unit. AFC = 30 and AVC = 80, so AC = 30 + 80."
      },
      {
        "topic": "Marginal cost across two units",
        "question": "Total cost rises from ₹360 at 4 units to ₹500 at 6 units. Find the additional cost per additional unit over this interval.",
        "options": [
          "₹140",
          "₹35",
          "₹70",
          "₹250"
        ],
        "answer": 2,
        "explanation": "Change in total cost is ₹140; change in output is 2 units. MC over this interval = 140/2 = ₹70 per unit. Do not use ΔTC alone when output changes by more than one unit."
      },
      {
        "topic": "Zero output",
        "question": "In the short run, TFC is ₹120 at zero output and TVC is zero. Which statement is correct?",
        "options": [
          "TC is zero and AFC is zero",
          "TC is ₹120 and AFC is undefined at Q = 0",
          "TC is ₹120 and AFC is ₹120 per unit",
          "TC and TFC are both undefined"
        ],
        "answer": 1,
        "explanation": "TC = 120 + 0 = ₹120. AFC = TFC/Q is undefined at zero output because division by zero is not possible."
      }
    ],
    "next": [
      "/cbse/class-11/microeconomics/concepts-of-cost-notes",
      "Read the Class 11 concepts of cost notes"
    ]
  },
  "/tools/factor-cost-from-market-price-calculator": {
    "title": "Market price to factor cost: five conversion checks",
    "intro": "Factor cost = market price − net indirect taxes (NIT). NIT = indirect taxes − subsidies, so FC = MP − indirect taxes + subsidies. If taxes and subsidies are given separately, work out NIT first and enter it with market price. Use the reverse FC-to-MP calculator if factor cost is given, and do not change the gross/net or domestic/national basis unless the question asks for that separately.",
    "updated": "29 December 2026",
    "source": "https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart2/Economics_SecP2_2026-27.pdf",
    "questions": [
      {
        "topic": "Separate taxes and subsidies",
        "question": "Market price is ₹1,550 crore, indirect taxes are ₹140 crore and subsidies ₹35 crore. Find factor cost.",
        "options": [
          "₹1,655 crore",
          "₹1,515 crore",
          "₹1,445 crore",
          "₹1,375 crore"
        ],
        "answer": 2,
        "explanation": "NIT = 140 − 35 = ₹105 crore. FC = 1,550 − 105 = ₹1,445 crore."
      },
      {
        "topic": "Negative net indirect taxes",
        "question": "Market price is ₹800 crore and NIT is −₹25 crore. Factor cost is:",
        "options": [
          "₹775 crore",
          "₹825 crore",
          "₹800 crore",
          "−₹825 crore"
        ],
        "answer": 1,
        "explanation": "FC = MP − NIT = 800 − (−25) = ₹825 crore. A negative NIT is subtracted as a negative number."
      },
      {
        "topic": "Zero adjustment",
        "question": "Market price is ₹680 crore. Indirect taxes and subsidies are each ₹40 crore. Factor cost is:",
        "options": [
          "₹600 crore",
          "₹720 crore",
          "₹640 crore",
          "₹680 crore"
        ],
        "answer": 3,
        "explanation": "NIT = 40 − 40 = 0. FC = 680 − 0 = ₹680 crore."
      },
      {
        "topic": "Choose the relevant tax",
        "question": "Market price is ₹900 crore, indirect taxes ₹75 crore, subsidies ₹15 crore and direct taxes ₹40 crore. Factor cost equals:",
        "options": [
          "₹840 crore",
          "₹800 crore",
          "₹960 crore",
          "₹825 crore"
        ],
        "answer": 0,
        "explanation": "Only indirect taxes and subsidies enter NIT here: 75 − 15 = ₹60 crore. FC = 900 − 60 = ₹840 crore. Do not subtract direct taxes in this conversion."
      },
      {
        "topic": "Preserve the aggregate",
        "question": "NNP at market price is ₹1,200 crore and NIT is ₹90 crore. What is obtained by adjusting only for NIT?",
        "options": [
          "GDP at factor cost: ₹1,110 crore",
          "NNP at factor cost: ₹1,110 crore",
          "NNP at factor cost: ₹1,290 crore",
          "NDP at market price: ₹1,110 crore"
        ],
        "answer": 1,
        "explanation": "NNPfc = NNPmp − NIT = 1,200 − 90 = ₹1,110 crore. This does not change net to gross or national to domestic."
      }
    ],
    "next": [
      "/tools/market-price-from-factor-cost-calculator",
      "Try the reverse factor-cost to market-price calculator"
    ]
  },
  "/tools/mpc-mps-calculator": {
    "title": "MPC and MPS formulas: five marginal propensity checks",
    "intro": "MPC = change in consumption ÷ change in income (ΔC/ΔY), while MPS = change in saving ÷ change in income (ΔS/ΔY). Since ΔY = ΔC + ΔS in the simple model, MPC + MPS = 1 if ΔY is not zero. Enter changes, not total income and total consumption, in the calculator.",
    "updated": "29 December 2026",
    "source": "https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart2/Economics_SecP2_2026-27.pdf",
    "questions": [
      {
        "topic": "Find both marginal propensities",
        "question": "Income rises by ₹400 and consumption rises by ₹280. Find MPC and MPS, respectively.",
        "options": [
          "0.30 and 0.70",
          "0.70 and 0.30",
          "0.28 and 0.12",
          "0.40 and 0.28"
        ],
        "answer": 1,
        "explanation": "MPC = 280/400 = 0.70. Change in saving is 400 − 280 = ₹120; MPS = 120/400 = 0.30."
      },
      {
        "topic": "MPS from saving",
        "question": "Income increases by ₹150 and saving increases by ₹45. Find MPS.",
        "options": [
          "0.45",
          "0.70",
          "3.33",
          "0.30"
        ],
        "answer": 3,
        "explanation": "MPS = ΔS/ΔY = 45/150 = 0.30. In the simple model, MPC = 1 − 0.30 = 0.70."
      },
      {
        "topic": "Use the complement",
        "question": "If MPC is 0.65, what is MPS in the simple consumption-saving model?",
        "options": [
          "0.35",
          "0.65",
          "1.65",
          "0.55"
        ],
        "answer": 0,
        "explanation": "MPC + MPS = 1, so MPS = 1 − 0.65 = 0.35."
      },
      {
        "topic": "Both income and consumption fall",
        "question": "Income falls by ₹200 and consumption falls by ₹120. What is MPC?",
        "options": [
          "−0.60",
          "0.40",
          "0.60",
          "1.67"
        ],
        "answer": 2,
        "explanation": "Use signed changes: ΔY = −200, ΔC = −120. MPC = (−120)/(−200) = 0.60; MPS = 0.40."
      },
      {
        "topic": "Zero change in income",
        "question": "If ΔY = 0 and consumption changes by ₹50, what is the value of MPC by ΔC/ΔY?",
        "options": [
          "0",
          "Undefined",
          "1",
          "50"
        ],
        "answer": 1,
        "explanation": "MPC divides the consumption change by the income change. Division by zero is undefined. A ratio cannot be calculated from those values."
      }
    ],
    "next": [
      "/tools/topics/income-determination",
      "Continue with income determination and multiplier practice"
    ]
  },
};
