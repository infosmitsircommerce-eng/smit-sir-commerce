// Supplemental web questions. Preserve the original chapter data and all PDF routes.
const lessons = {
  "macro": [
    {
      "title": "Introduction to Macroeconomics Class 12",
      "description": "Classify stocks and flows, follow a salary through the circular flow of income and compare real and nominal output.",
      "questions": [
        {
          "question": "What makes a question macroeconomic?",
          "answer": "A family choosing between two phone plans is a microeconomic decision. Asking how spending by all households affects national output is macroeconomics. The difference is the level of aggregation."
        },
        {
          "question": "How can the same bank statement show a stock and a flow?",
          "answer": "A balance of ₹8,000 on 31 March is a stock measured at a point in time. Deposits of ₹3,000 during March are a flow measured over a period. State the date or period with each figure."
        },
        {
          "question": "How does a salary fit into the circular flow of income?",
          "answer": "In a two-sector model, households supply labour to firms. Wages move in the opposite direction. When households use their income to buy final goods, money returns to firms as sales receipts."
        },
        {
          "question": "Which four sectors are present in an open economy with government?",
          "answer": "Households supply labour, firms produce goods, government provides public services and the external sector connects domestic residents to the rest of the world through transactions such as exports."
        },
        {
          "question": "Can the money value of output rise without any increase in quantity?",
          "answer": "Yes. If output stays at 100 units but price rises from ₹20 to ₹22, current-price output rises from ₹2,000 to ₹2,200. At the original price, real output remains ₹2,000."
        }
      ],
      "mcqs": [
        {
          "question": "Which is a flow?",
          "options": [
            "Wealth on 1 April",
            "Income earned in April",
            "Machines at noon",
            "Debt on 31 March"
          ],
          "answer": 1,
          "explanation": "Income is earned over a period."
        },
        {
          "question": "A household supplies labour. What flows back to it for that service?",
          "options": [
            "Wages",
            "Exports",
            "Unsold goods",
            "Depreciation"
          ],
          "answer": 0,
          "explanation": "Wages are a payment for labour services."
        },
        {
          "question": "Which question is macroeconomic?",
          "options": [
            "How does a firm set price?",
            "What does a family buy?",
            "Why did national employment rise?",
            "How many units should a shop order?"
          ],
          "answer": 2,
          "explanation": "National employment aggregates workers across the economy."
        },
        {
          "question": "Which example connects a domestic firm to the external sector?",
          "options": [
            "Local rent",
            "A domestic wage",
            "Purchase of local supplies",
            "Export of cloth"
          ],
          "answer": 3,
          "explanation": "An export is a sale to a non-resident."
        },
        {
          "question": "Prices double and quantities stay fixed. What happens to output at unchanged base prices?",
          "options": [
            "It doubles",
            "It stays the same",
            "It halves",
            "It falls to zero"
          ],
          "answer": 1,
          "explanation": "Base prices and quantities are both unchanged."
        }
      ]
    },
    {
      "title": "National Income and Aggregates Class 12",
      "description": "Practise GDP conversions, stock changes, final and intermediate goods and the value-added method with rupee examples.",
      "questions": [
        {
          "question": "How do you avoid counting the same flour twice?",
          "answer": "A mill sells flour worth ₹300 to a bakery. The bakery sells bread to households for ₹500. In this chain, assuming no other inputs, value added is ₹300 + (₹500 − ₹300) = ₹500. Adding both sales would count the flour twice."
        },
        {
          "question": "Can a good be final in one purchase and intermediate in another?",
          "answer": "Yes. Milk bought by a family to drink is a final good. Milk bought by a café to prepare tea for sale is an intermediate input. The intended use determines the classification."
        },
        {
          "question": "What is output if sales are ₹900, opening stock ₹120 and closing stock ₹170?",
          "answer": "Change in inventories = ₹170 − ₹120 = ₹50. Output = sales + change in inventories = ₹950. Units produced but left unsold still count in current output."
        }
      ],
      "mcqs": [
        {
          "question": "GDP at market prices is 800. Depreciation is 40, net indirect taxes 50 and NFIA −10. Find national income.",
          "options": [
            "720",
            "760",
            "700",
            "800"
          ],
          "answer": 2,
          "explanation": "In the same units, 800 − 40 − 50 + (−10) = 700."
        },
        {
          "question": "Which purchase is an intermediate input?",
          "options": [
            "Flour for a commercial bakery",
            "Bread for a family",
            "A new oven for long-term use",
            "A notebook for personal use"
          ],
          "answer": 0,
          "explanation": "The bakery uses the flour up to produce bread for sale."
        },
        {
          "question": "Closing inventories exceed opening inventories by ₹30. Sales are ₹400. Find output.",
          "options": [
            "₹370",
            "₹400",
            "₹30",
            "₹430"
          ],
          "answer": 3,
          "explanation": "Add the positive change in inventories to sales."
        }
      ]
    },
    {
      "title": "Money and Banking Class 12 Notes",
      "description": "Calculate reserve requirements and deposit expansion, and distinguish central bank operations from ordinary commercial banking.",
      "questions": [
        {
          "question": "How does money provide a common measure of value?",
          "answer": "A notebook costs ₹60 and a pen costs ₹15. Prices in rupees tell us that one notebook costs as much as four pens. The comparison does not require a notebook-for-pen barter rate."
        },
        {
          "question": "A bank receives ₹5,000 and must hold 20% in reserves. How much can it lend in the first round?",
          "answer": "Required reserves = 0.20 × ₹5,000 = ₹1,000. With no additional reserves held, the first loan can be ₹4,000. This first loan differs from total lending across the banking system."
        },
        {
          "question": "What happens when the required reserve ratio rises?",
          "answer": "Under the simple model with full redeposit and no excess reserves, raising the ratio from 10% to 20% reduces the deposit multiplier from 10 to 5. Each bank can lend a smaller share of a new deposit."
        }
      ],
      "mcqs": [
        {
          "question": "Which function lets a seller receive payment today and spend it later?",
          "options": [
            "Barter",
            "Unit of weight",
            "Credit creation",
            "Store of value"
          ],
          "answer": 3,
          "explanation": "Money carries purchasing power from receipt to later use."
        },
        {
          "question": "Initial deposits are ₹2,000 and the reserve ratio is 20%. Find maximum additional loans with full redeposit.",
          "options": [
            "₹8,000",
            "₹10,000",
            "₹400",
            "₹1,600"
          ],
          "answer": 0,
          "explanation": "Total deposits can reach ₹10,000. Deduct the initial ₹2,000 to find additional lending."
        },
        {
          "question": "Who acts as banker to commercial banks in India?",
          "options": [
            "A private retailer",
            "A stock exchange",
            "The RBI",
            "A mutual fund"
          ],
          "answer": 2,
          "explanation": "The central bank keeps bank reserves and provides liquidity."
        }
      ]
    },
    {
      "title": "Income and Employment Class 12 Notes",
      "description": "Solve equilibrium output, MPC, MPS and multiplier questions. See how unintended stock changes affect production decisions.",
      "questions": [
        {
          "question": "What if households spend ₹600 of an extra ₹800?",
          "answer": "MPC = change in consumption ÷ change in income = 600 ÷ 800 = 0.75. Saving rises by ₹200, so MPS = 0.25. The two propensities add to 1."
        },
        {
          "question": "An economy produces ₹500 crore but planned spending is ₹460 crore. What happens next?",
          "answer": "The unsold ₹40 crore adds to inventories unintentionally. Firms have a reason to cut future production. At equilibrium planned expenditure equals output."
        },
        {
          "question": "How much extra investment closes an output gap of ₹100 crore at MPC 0.8?",
          "answer": "In the simple two-sector model the multiplier is 1 ÷ (1 − 0.8) = 5. With spare capacity, a ₹20 crore investment increase can raise equilibrium income by 5 × ₹20 crore = ₹100 crore."
        }
      ],
      "mcqs": [
        {
          "question": "MPS is 0.4. What is MPC?",
          "options": [
            "0.6",
            "0.4",
            "1.4",
            "2.5"
          ],
          "answer": 0,
          "explanation": "Of each extra rupee, the part left after saving is consumed."
        },
        {
          "question": "When planned spending exceeds current output, inventories initially…",
          "options": [
            "Stay fixed",
            "Rise unexpectedly",
            "Fall unexpectedly",
            "Become investment goods"
          ],
          "answer": 2,
          "explanation": "Sellers draw on stocks to meet extra planned purchases."
        },
        {
          "question": "MPS is 0.25. Extra investment is ₹15 crore. Find the change in equilibrium income.",
          "options": [
            "₹15 crore",
            "₹60 crore",
            "₹45 crore",
            "₹3.75 crore"
          ],
          "answer": 1,
          "explanation": "The multiplier equals 1 ÷ 0.25 = 4. Multiply ₹15 crore by 4."
        }
      ]
    },
    {
      "title": "Government Budget and Deficits Class 12",
      "description": "Distinguish revenue and capital items, calculate three budget deficits and explain why borrowing is treated separately.",
      "questions": [
        {
          "question": "How do you find revenue deficit from budget figures?",
          "answer": "Revenue expenditure of ₹720 crore exceeds revenue receipts of ₹650 crore by ₹70 crore. Revenue deficit = ₹720 crore − ₹650 crore. Capital receipts do not enter this calculation."
        },
        {
          "question": "How do you calculate fiscal deficit without double counting borrowing?",
          "answer": "Total expenditure is ₹1,000 crore. Revenue receipts are ₹650 crore and non-debt capital receipts ₹100 crore. Fiscal deficit = 1,000 − (650 + 100) = ₹250 crore. Borrowing finances the gap."
        },
        {
          "question": "Why are the salary of a nurse and construction of a public hospital classified differently?",
          "answer": "Salary pays for current services and is revenue expenditure. Constructing a hospital creates a durable government asset and is capital expenditure. Both can support the same health objective."
        }
      ],
      "mcqs": [
        {
          "question": "Which is a revenue receipt?",
          "options": [
            "Loan recovery",
            "Income tax",
            "Borrowing",
            "Sale of government shares"
          ],
          "answer": 1,
          "explanation": "A tax receipt neither creates a liability nor reduces a government asset."
        },
        {
          "question": "Fiscal deficit is 60 and interest payments are 60. Primary deficit equals…",
          "options": [
            "0",
            "60",
            "120",
            "−60"
          ],
          "answer": 0,
          "explanation": "Primary deficit is fiscal deficit less interest payments."
        },
        {
          "question": "Which spending item reduces a government liability?",
          "options": [
            "Office rent",
            "Salary",
            "Electricity",
            "Repayment of loan principal"
          ],
          "answer": 3,
          "explanation": "Repayment of principal reduces outstanding debt."
        }
      ]
    },
    {
      "title": "Balance of Payments Class 12 Notes",
      "description": "Classify current and capital transactions, calculate the trade balance and explain how exchange rates affect import costs.",
      "questions": [
        {
          "question": "A firm imports a $100 component. What changes if a dollar rises from ₹80 to ₹83?",
          "answer": "At ₹80 per dollar the component costs ₹8,000. At ₹83 it costs ₹8,300. The rupee depreciates and the unchanged dollar invoice costs ₹300 more, ignoring fees."
        },
        {
          "question": "Goods exports are ₹450 crore and goods imports ₹520 crore. Find the balance of trade.",
          "answer": "Exports minus imports = 450 − 520 = −₹70 crore. This is a merchandise trade deficit. Services, income and transfers are needed to calculate the full current account balance."
        },
        {
          "question": "How do tourism receipts and a foreign loan differ?",
          "answer": "Money paid by an overseas tourist for an Indian hotel stay is a service export in the current account. A loan from abroad creates a liability and is recorded in the capital account under the school classification."
        }
      ],
      "mcqs": [
        {
          "question": "Which creates demand for foreign currency in India?",
          "options": [
            "A foreign visitor pays an Indian hotel",
            "An exporter receives dollars",
            "A resident receives a remittance",
            "An Indian importer pays a US supplier"
          ],
          "answer": 3,
          "explanation": "The importer needs foreign currency to settle the invoice."
        },
        {
          "question": "The rupee price of a dollar falls from ₹84 to ₹81 under a floating rate. The rupee has…",
          "options": [
            "Appreciated",
            "Depreciated",
            "Been devalued by law",
            "Stayed unchanged"
          ],
          "answer": 0,
          "explanation": "Fewer rupees buy one dollar."
        },
        {
          "question": "Which item is outside the merchandise trade balance?",
          "options": [
            "Cotton exports",
            "Crude oil imports",
            "Software service exports",
            "Machinery imports"
          ],
          "answer": 2,
          "explanation": "Merchandise covers goods. Software services enter the services balance."
        }
      ]
    }
  ],
  "ied": [
    {
      "title": "Indian Economy Before Independence Class 12",
      "description": "Explain low productivity and the structure of trade under colonial rule with examples from farms, factories and transport.",
      "questions": [
        {
          "question": "Why could farmers grow commercial crops while local food needs went unmet?",
          "answer": "Export demand could make cash crops attractive to buyers and landlords. If scarce land shifted away from food crops, greater export earnings did not automatically improve local food availability or purchasing power."
        },
        {
          "question": "How could a railway help trade yet serve colonial interests?",
          "answer": "It reduced travel time for people and goods. Routes linking producing areas to ports also made extraction of raw materials and distribution of imported manufactures easier. Explain both effects when evaluating infrastructure."
        }
      ],
      "mcqs": [
        {
          "question": "Which observation most directly signals weak human development at independence?",
          "options": [
            "More ports",
            "Growth in exports",
            "Low literacy and limited healthcare",
            "Longer rail routes"
          ],
          "answer": 2,
          "explanation": "Literacy and access to healthcare directly concern people’s capabilities."
        }
      ]
    },
    {
      "title": "Indian Economy 1950–1990 Class 12 Notes",
      "description": "Compare equity and growth, trace the effects of land reform and examine the role of public investment and import substitution.",
      "questions": [
        {
          "question": "Why could land reform improve both equity and production?",
          "answer": "Greater security for actual cultivators could reduce exploitation and encourage investment in wells and soil improvement. The first effect supports equity and the second can raise output. Results depend on implementation."
        },
        {
          "question": "Why did the public sector take on large basic industries?",
          "answer": "A steel plant requires large initial investment and takes time to generate returns. Public investment could provide essential inputs to many industries where private investment was limited."
        }
      ],
      "mcqs": [
        {
          "question": "A factory adopts better technology and workers learn new skills. Which planning goal is illustrated most directly?",
          "options": [
            "Modernisation",
            "Equity",
            "Self-reliance alone",
            "Price stability"
          ],
          "answer": 0,
          "explanation": "Modernisation includes changes in technology and outlook."
        }
      ]
    },
    {
      "title": "India’s Economic Reforms Since 1991 Class 12",
      "description": "Use a factory case to distinguish liberalisation, privatisation and globalisation. Explain outsourcing, competition and the balance of payments crisis.",
      "questions": [
        {
          "question": "Why can the same reform benefit buyers but challenge a small manufacturer?",
          "answer": "Lower import barriers can widen choice and put downward pressure on prices. A local firm with outdated machines may lose customers before it can upgrade. Identify the affected group before evaluating the reform."
        },
        {
          "question": "Why did a shortage of foreign exchange make reform urgent in 1991?",
          "answer": "Imports and foreign debt payments require foreign currency. Low reserves made meeting external commitments difficult. Stabilisation addressed the immediate problem while structural reforms aimed to improve longer-term performance."
        }
      ],
      "mcqs": [
        {
          "question": "Removing a licensing requirement without transferring ownership illustrates…",
          "options": [
            "Nationalisation",
            "Fiscal deficit",
            "Privatisation",
            "Liberalisation"
          ],
          "answer": 3,
          "explanation": "Reducing administrative restrictions is liberalisation. Ownership need not change."
        }
      ]
    },
    {
      "title": "Human Capital Formation in India Class 12",
      "description": "Identify investment in education, health, job training and migration. Explain how skills affect productivity and why public provision matters.",
      "questions": [
        {
          "question": "Why might a firm pay for training while output falls during the training week?",
          "answer": "Workers temporarily spend less time producing. If training reduces mistakes and raises output per hour over many months, the later productivity gain can exceed this initial cost."
        },
        {
          "question": "When is migration expenditure an investment in human capital?",
          "answer": "A trained worker may pay to relocate for a job that uses existing skills more productively. Compare expected additional earnings with travel, higher living costs and the personal cost of moving."
        }
      ],
      "mcqs": [
        {
          "question": "Which action most directly builds human capital?",
          "options": [
            "Buying land",
            "Training a technician",
            "Stocking raw materials",
            "Buying an additional machine"
          ],
          "answer": 1,
          "explanation": "Training develops skills embodied in a person."
        }
      ]
    },
    {
      "title": "Rural Development Class 12 Notes",
      "description": "Explore credit, marketing, diversification, self-help groups and organic farming through practical farm and village examples.",
      "questions": [
        {
          "question": "How can a self-help group help someone who lacks conventional collateral?",
          "answer": "Members pool small regular savings and make loans under agreed rules. Peer knowledge and repayment records can help members establish links with formal lenders."
        },
        {
          "question": "Why can better storage improve a farmer’s bargaining power?",
          "answer": "A farmer with safe storage can wait beyond the harvest rush instead of accepting the first low bid. The gain only pays if the later price covers storage, interest and spoilage."
        }
      ],
      "mcqs": [
        {
          "question": "Which service makes crop quality easier to compare before sale?",
          "options": [
            "Grading",
            "Seasonal borrowing",
            "Land division",
            "Crop rotation"
          ],
          "answer": 0,
          "explanation": "Grading groups output according to recognised quality characteristics."
        }
      ]
    },
    {
      "title": "Employment and Informalisation Class 12",
      "description": "Calculate worker participation, identify self-employment and compare casual work, regular wages and informal employment.",
      "questions": [
        {
          "question": "Who is counted as working in a family shop if no separate wage is paid?",
          "answer": "A daughter regularly helping to run the family enterprise for its income is a contributing family worker. The lack of a separate wage does not make her unemployed."
        },
        {
          "question": "Why can employment grow while job security falls?",
          "answer": "A factory may employ more people through short contracts without paid leave or social protection. Employment rises in headcount while the share of insecure work may increase."
        }
      ],
      "mcqs": [
        {
          "question": "A carpenter owns the tools, quotes prices and bears business risk. How is this worker classified?",
          "options": [
            "Regular salaried employee",
            "Unemployed person",
            "Casual wage labourer",
            "Self-employed worker"
          ],
          "answer": 3,
          "explanation": "The carpenter runs an independent enterprise."
        }
      ]
    },
    {
      "title": "Environment and Sustainability Class 12",
      "description": "Connect resource use to regeneration, pollution to waste absorption and present consumption to future generations.",
      "questions": [
        {
          "question": "A forest grows 800 tonnes of timber a year and extraction is 1,000 tonnes. What happens?",
          "answer": "Ignoring other changes, the standing stock falls by 200 tonnes in one year. A renewable resource can still be depleted when use repeatedly exceeds regeneration."
        },
        {
          "question": "How can household biogas connect energy and waste management?",
          "answer": "Organic waste feeds a digester that produces cooking fuel. It can reduce demand for fuelwood and the remaining slurry can be used as manure. Collection and maintenance determine whether the system works."
        }
      ],
      "mcqs": [
        {
          "question": "Which example shows a failure of the environment’s waste absorption function?",
          "options": [
            "Sunlight producing electricity",
            "Untreated waste accumulating faster than a river can break it down",
            "Trees bearing fruit",
            "A scenic view"
          ],
          "answer": 1,
          "explanation": "Waste inflow exceeds the ecosystem’s capacity to assimilate it."
        }
      ]
    },
    {
      "title": "India, China and Pakistan Class 12 Notes",
      "description": "Compare development indicators, reform timing and sector shares using consistent years, units and population measures.",
      "questions": [
        {
          "question": "Why should a researcher compare income per person as well as total income?",
          "answer": "In a hypothetical example, country A has income of 600 million units for 3 million people. Country B has 500 million for 2 million. A has higher total income, but B has 250 per person against A’s 200."
        },
        {
          "question": "What can a large agricultural employment share alongside a smaller output share suggest?",
          "answer": "If agriculture employs 40% of workers but produces 20% of output, its output per worker is half the economy-wide average. Use comparable years and avoid concluding that every farm has identical productivity."
        }
      ],
      "mcqs": [
        {
          "question": "What comparison best controls for different population sizes?",
          "options": [
            "Total exports",
            "Size of territory",
            "Income per person in comparable purchasing-power units",
            "Number of factories alone"
          ],
          "answer": 2,
          "explanation": "Income per person adjusts for population and comparable units improve cross-country interpretation."
        }
      ]
    }
  ],
  "bst": [
    {
      "title": "Nature of Management Class 12 BST Notes",
      "description": "Revise effectiveness, efficiency and coordination using a dispatch problem. Identify the level and function of management in each case.",
      "questions": [],
      "mcqs": [
        {
          "question": "A shop meets its delivery target using twice the planned fuel. Which judgement fits?",
          "options": [
            "Effective but inefficient",
            "Efficient but ineffective",
            "Neither effective nor efficient",
            "No objective was met"
          ],
          "answer": 0,
          "explanation": "It achieved the output target but used more resources than planned."
        }
      ]
    },
    {
      "title": "Principles of Management Class 12 BST Notes",
      "description": "Spot Fayol’s principles and Taylor’s techniques in workplace cases. Learn to justify the principle using evidence from the question.",
      "questions": [],
      "mcqs": [
        {
          "question": "Two supervisors give a cashier conflicting instructions for the same shift. Which principle is breached?",
          "options": [
            "Equity",
            "Order",
            "Unity of command",
            "Stability of personnel"
          ],
          "answer": 2,
          "explanation": "The employee receives orders from two superiors. Unity of direction concerns one plan for activities with one objective."
        }
      ]
    },
    {
      "title": "Business Environment Class 12 BST Notes",
      "description": "Identify economic, technological, social, political and legal changes. Use business examples to explain their combined effects.",
      "questions": [],
      "mcqs": [
        {
          "question": "Customers increasingly prefer reusable packaging because attitudes towards waste change. Which dimension is most direct?",
          "options": [
            "Legal",
            "Social",
            "Technological",
            "Political"
          ],
          "answer": 1,
          "explanation": "The change begins with values and consumer attitudes."
        }
      ]
    },
    {
      "title": "Planning Class 12 BST Notes",
      "description": "Compare objectives, policies, methods and budgets. Work through choices, assumptions and follow-up in the planning process.",
      "questions": [],
      "mcqs": [
        {
          "question": "A manager allocates ₹40,000 to promotion for April. Which plan expresses this numerical allocation?",
          "options": [
            "Rule",
            "Strategy",
            "Procedure",
            "Budget"
          ],
          "answer": 3,
          "explanation": "A budget states expected results or allocations in quantitative terms."
        }
      ]
    },
    {
      "title": "Organising Class 12 BST Notes",
      "description": "Distinguish delegation from decentralisation. Identify functional and divisional structures through realistic business cases.",
      "questions": [],
      "mcqs": [
        {
          "question": "A firm groups teams by footwear, bags and clothing. Each group has its own finance and sales staff. Which structure fits?",
          "options": [
            "Functional",
            "Divisional",
            "Informal network",
            "Single department"
          ],
          "answer": 1,
          "explanation": "The primary grouping is by product, with functions repeated within each division."
        }
      ]
    },
    {
      "title": "Staffing Class 12 BST Notes",
      "description": "Practise workforce estimates, recruitment, selection and employee development. Distinguish training methods by the situation.",
      "questions": [],
      "mcqs": [
        {
          "question": "New operators practise on machines in a separate replica of the factory floor. Which method is used?",
          "options": [
            "Internship",
            "Job rotation",
            "Vestibule training",
            "Induction tour"
          ],
          "answer": 2,
          "explanation": "A simulated workplace away from the live production line identifies vestibule training."
        }
      ]
    },
    {
      "title": "Directing Class 12 BST Notes",
      "description": "Use workplace situations to identify supervision, motivation, leadership and communication barriers.",
      "questions": [],
      "mcqs": [
        {
          "question": "A supervisor uses unfamiliar technical words with new workers. What is the immediate communication barrier?",
          "options": [
            "Semantic",
            "Financial",
            "Geographical",
            "Physical noise"
          ],
          "answer": 0,
          "explanation": "The words are heard but their meaning is unclear."
        }
      ]
    },
    {
      "title": "Controlling Class 12 BST Notes",
      "description": "Apply the steps of control, calculate deviations and decide when a manager should investigate before taking corrective action.",
      "questions": [],
      "mcqs": [
        {
          "question": "The rejection standard is 2% of 500 units. There are 16 rejects. What is the excess over the standard in units?",
          "options": [
            "2",
            "10",
            "16",
            "6"
          ],
          "answer": 3,
          "explanation": "The standard permits 10 rejects. Actual rejects exceed this by 16 − 10 = 6."
        }
      ]
    },
    {
      "title": "Financial Management Class 12 BST Notes",
      "description": "Distinguish investment, financing and dividend decisions. Apply fixed and working capital concepts to short business cases.",
      "questions": [],
      "mcqs": [
        {
          "question": "A profitable company decides how much profit to retain and how much to distribute. Which decision is this?",
          "options": [
            "Investment",
            "Dividend",
            "Inventory",
            "Recruitment"
          ],
          "answer": 1,
          "explanation": "Distribution to shareholders versus retention of profits is a dividend decision."
        }
      ]
    },
    {
      "title": "Financial Markets Class 12 BST Notes",
      "description": "Compare primary and secondary markets and distinguish money market instruments from long-term capital market securities.",
      "questions": [],
      "mcqs": [
        {
          "question": "Which instrument is used for short-term government borrowing in the money market?",
          "options": [
            "Equity share",
            "Preference share",
            "Treasury bill",
            "Long-term bond"
          ],
          "answer": 2,
          "explanation": "Treasury bills are short-term instruments issued by the government."
        }
      ]
    },
    {
      "title": "Marketing Management Class 12 BST Notes",
      "description": "Work through branding, packaging, pricing, promotion and distribution decisions in everyday Indian businesses.",
      "questions": [],
      "mcqs": [
        {
          "question": "A dairy opens refrigerated collection points near customers. Which element of the marketing mix is central?",
          "options": [
            "Place",
            "Price",
            "Promotion",
            "Brand name"
          ],
          "answer": 0,
          "explanation": "Distribution and physical availability are part of place."
        }
      ]
    },
    {
      "title": "Consumer Protection Class 12 BST Notes",
      "description": "Identify consumer rights and responsibilities in common purchase situations. Practise giving the evidence that supports each answer.",
      "questions": [],
      "mcqs": [
        {
          "question": "A buyer wants ingredients, quantity and directions for safe use before buying. Which consumer right is central?",
          "options": [
            "Right to be heard",
            "Right to seek redressal",
            "Right to choose",
            "Right to be informed"
          ],
          "answer": 3,
          "explanation": "The buyer needs accurate product information to make an informed decision."
        }
      ]
    }
  ]
};

const groups = {
  'class-12-business-studies': lessons.bst,
  'class-12-indian-economic-development': lessons.ied,
  'class-12-macroeconomics': lessons.macro,
};

export function includeClass12Practice(item) {
  const group = groups[item.hubId];
  const extra = group?.[item.chapterNumber - 1];
  if (!extra) return item;
  return {
    ...item,
    updated: '2027-01-01',
    gscTitle: item.gscTitle || extra.title,
    gscDescription: item.gscDescription || extra.description,
    questions: [...(item.questions || []), ...extra.questions],
    mcqs: [...(item.mcqs || []), ...extra.mcqs],
    practiceNote: item.practiceNote || 'Original revision exercises with worked answers for Class 12 Economics. Use the syllabus to check the scope of this topic.',
    sources: item.sources?.length ? item.sources : [{label: 'CBSE Economics syllabus 2026–27', url:'https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart2/Economics_SecP2_2026-27.pdf#page=6'}],
  };
}
