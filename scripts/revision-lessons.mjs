// HTML versions of the public three-page revision guides only.
export const lessons = {
  "11": [
    {
      "title": "Introduction to Statistics",
      "hook": "Are prices rising at every stall?",
      "definition": "Statistics in the plural means numerical facts collected for a purpose. In the singular it refers to methods for collecting, organising, presenting, analysing and interpreting data.",
      "rule": "Economic question: how has the cost of a school snack changed? Define the product, place, unit and dates before collecting prices.",
      "example": "Compare the same sandwich at three stalls. Each stall has equal weight. Prices in rupees are given for June and July.",
      "table": [
        [
          "Stall",
          "June",
          "July"
        ],
        [
          "A",
          "20",
          "25"
        ],
        [
          "B",
          "30",
          "30"
        ],
        [
          "C",
          "40",
          "35"
        ]
      ],
      "steps": [
        "Add comparable prices. June gives 20 + 30 + 40 = 90. July gives 25 + 30 + 35 = 90.",
        "Divide each total by three. Both simple means are ₹30, yet one price rose and another fell.",
        "There is no change in the simple mean for these stalls. This cannot tell us what each student spent without quantities bought."
      ],
      "trap": "If one pack shrinks from 100 g to 80 g at the same price, comparing only pack prices misses a change.",
      "practice": "A 100 g packet costs ₹20. A new 80 g packet costs ₹18. Which is cheaper per 100 g?",
      "answer": "Old cost = ₹20 per 100 g. New cost = 18 x 100 / 80 = ₹22.50 per 100 g. The old one is cheaper per unit."
    },
    {
      "title": "Collection of Data",
      "hook": "Whose bus fare did you record?",
      "definition": "Primary data are collected first-hand for this enquiry. Secondary data were already collected by someone else. The same table can be primary for its maker and secondary for its reader.",
      "rule": "A census covers every unit in the population. A sample covers a subset. A random draw from a complete list gives every member a chance of selection.",
      "example": "A school wants to know the usual one-way fare paid by its 120 bus users. It draws one student in four at random within each grade.",
      "table": [
        [
          "Grade",
          "Users",
          "Selected"
        ],
        [
          "11",
          "72",
          "18"
        ],
        [
          "12",
          "48",
          "12"
        ],
        [
          "Total",
          "120",
          "30"
        ]
      ],
      "steps": [
        "Write the population first. Only the 120 bus users belong to this enquiry. Prepare a separate complete list for each grade.",
        "Draw 72 / 4 = 18 names in Grade 11 and 48 / 4 = 12 in Grade 12. Ask each selected student the same question about one-way fare.",
        "30 / 120 = 25% sampled. Check for missing responses before using the figures. Equal fractions alone do not prevent biased selection."
      ],
      "trap": "Asking only your closest friends is convenient. Their bus route and fare may be very similar.",
      "practice": "A student copies the transport office records. Is this primary or secondary for the student? What if she interviews riders herself?",
      "answer": "The office already collected the records, so they are secondary here. Her own interviews produce primary data for her study."
    },
    {
      "title": "Organisation of Data",
      "hook": "Where exactly does 20 belong?",
      "definition": "A variable is a characteristic that changes across units. A discrete variable takes separate values, such as books sold. A continuous variable, such as waiting time, can take intermediate values.",
      "rule": "Frequency is the count in a class. In the exclusive method include the lower limit and leave out the upper limit. Class width is upper limit minus lower limit.",
      "example": "Waiting times in minutes are 4, 8, 10, 13, 19, 20, 20, 28. Construct an exclusive frequency table.",
      "table": [
        [
          "Minutes",
          "Frequency",
          "Running total"
        ],
        [
          "0 to below 10",
          "2",
          "2"
        ],
        [
          "10 to below 20",
          "3",
          "5"
        ],
        [
          "20 to below 30",
          "3",
          "8"
        ]
      ],
      "steps": [
        "Count 4 and 8 in the first class. Put 10, 13 and 19 in the second. Both 20s belong with 28 in the third.",
        "Add each frequency to the previous total. Below 20 minutes the count is 2 + 3 = 5. For the second class the midpoint is (10 + 20) / 2 = 15.",
        "The last cumulative frequency is 8, equal to the number of observations. The class marks are 5, 15 and 25 minutes."
      ],
      "trap": "The midpoint is representative. It need not be an observed waiting time or the actual mean in that group.",
      "practice": "Group 5, 10, 11, 15, 19, 20 into 5 to below 10, 10 to below 15, 15 to below 20 and 20 to below 25. Find frequencies.",
      "answer": "The four counts are 1, 2, 2 and 1. Their sum is 6. The value 20 starts the last interval."
    },
    {
      "title": "Presentation of Data",
      "hook": "One budget, three different pictures",
      "definition": "A table needs a title, row and column headings, units and a source. A bar diagram compares separate categories. A pie diagram shows parts of one whole.",
      "rule": "Use adjacent histogram rectangles for continuous classes. With unequal widths compare frequency per unit width. Join class-mark points for a frequency polygon with equal classes.",
      "example": "Split ₹600 of club funds into three uses. Turn each amount into a sector angle to draw a pie diagram.",
      "table": [
        [
          "Use",
          "Rupees",
          "Degrees"
        ],
        [
          "Printing",
          "300",
          "180"
        ],
        [
          "Prizes",
          "200",
          "120"
        ],
        [
          "Snacks",
          "100",
          "60"
        ]
      ],
      "steps": [
        "Total = 300 + 200 + 100 = 600. Sector angle = amount / total x 360 degrees.",
        "Printing takes 300 / 600 x 360 = 180 degrees. Prizes take 200 / 600 x 360 = 120. Snacks take 100 / 600 x 360 = 60.",
        "Use a protractor and label each sector. The three angles add to 360 degrees. Printing alone uses half the budget."
      ],
      "trap": "Ordinary bars have gaps. For a histogram the area of the rectangle represents frequency, so class width matters.",
      "practice": "An activity takes 25% of the day. How large is its sector? Which diagram compares attendance across unrelated clubs?",
      "answer": "25 / 100 x 360 = 90 degrees. Use a bar diagram for the separate clubs and label the count axis."
    },
    {
      "title": "Measures of Central Tendency",
      "hook": "What is a typical lunch bill?",
      "definition": "The arithmetic mean shares the total equally. The median is the middle of ordered data. The mode is the most frequent value. An extreme bill affects the mean more than the median.",
      "rule": "For a frequency table use sum of fx / sum of f. For continuous classes use class marks as x. Locate the median class with cumulative frequencies and half the total count.",
      "example": "Five lunch bills are ₹20, 30, 30, 40 and 80. Find all three averages using a frequency table.",
      "table": [
        [
          "Bill x",
          "Count f",
          "Product fx"
        ],
        [
          "20",
          "1",
          "20"
        ],
        [
          "30",
          "2",
          "60"
        ],
        [
          "40",
          "1",
          "40"
        ],
        [
          "80",
          "1",
          "80"
        ]
      ],
      "steps": [
        "Mean = (20 + 60 + 40 + 80) / (1 + 2 + 1 + 1) = 200 / 5 = ₹40.",
        "The ordered list has five entries. Position (5 + 1) / 2 is third, giving a median of ₹30. The most frequent bill is also ₹30.",
        "The ₹80 bill pulls the mean up. If this bill doubled, the middle value and most frequent value would stay the same."
      ],
      "trap": "For an even count, average the two middle observations after sorting. Never divide the total by the number of distinct bills.",
      "practice": "Find the mean and median of 12, 8, 18, 10. Is there a single mode?",
      "answer": "Sum = 48. Mean = 48 / 4 = 12. Ordered values are 8, 10, 12, 18. Median = 11. No value occurs more often than the others."
    },
    {
      "title": "Correlation",
      "hook": "Do two rankings move together?",
      "definition": "Correlation describes the direction and degree of association between variables. A scatter diagram plots one dot for each pair. An upward pattern suggests positive association.",
      "rule": "Pearson measures linear association. Using deviations x and y from the two means, r = sum(xy) / square root of [sum(x squared) x sum(y squared)]. Both series must vary.",
      "example": "Three teams enter two events. Their ranks are A (1,2), B (2,1) and C (3,3). Do the judges broadly agree?",
      "table": [
        [
          "Team",
          "Rank difference d",
          "d squared"
        ],
        [
          "A",
          "1 - 2 = -1",
          "1"
        ],
        [
          "B",
          "2 - 1 = 1",
          "1"
        ],
        [
          "C",
          "3 - 3 = 0",
          "0"
        ]
      ],
      "steps": [
        "We have ranks without ties, so take n = 3 and sum of d squared = 1 + 1 + 0 = 2.",
        "Compute 6 x 2 = 12 and 3 x (9 - 1) = 24. Rank correlation = 1 - 12 / 24 = 0.5.",
        "The rankings have a positive association. The first two teams swapped positions. Perfect agreement would give +1."
      ],
      "trap": "A coefficient is unit-free and lies between -1 and +1. Zero Pearson correlation can coexist with a curved pattern.",
      "practice": "Calculate Pearson correlation for pairs (1, 6), (2, 4), (3, 2).",
      "answer": "Means = 2 and 4. Deviations are (-1, 0, 1) and (2, 0, -2). Sum xy = -4. Denominator = square root of (2 x 8) = 4. So r = -1."
    },
    {
      "title": "Index Numbers",
      "hook": "How much has the basket changed?",
      "definition": "An index expresses a change relative to a base period, usually set to 100. A price index of 115 means prices on that measure stand 15% above the base.",
      "rule": "CPI tracks consumer prices for a specified basket. WPI covers prices of goods at the wholesale level. IIP tracks industrial production volume.",
      "example": "A stationery seller records one notebook, one pen and one folder. Find the simple aggregative price index with June as the base.",
      "table": [
        [
          "Item",
          "June (₹)",
          "July (₹)"
        ],
        [
          "Notebook",
          "40",
          "50"
        ],
        [
          "Pen",
          "10",
          "10"
        ],
        [
          "Folder",
          "30",
          "36"
        ]
      ],
      "steps": [
        "Add down each price column. Base sum = 40 + 10 + 30 = 80. Current sum = 50 + 10 + 36 = 96.",
        "July index = (96 / 80) x 100 = 120. Change over the base = 120 - 100 = 20%.",
        "This particular sum rose by 20%. It does not describe the entire economy or mean every price rose. The pen price was unchanged."
      ],
      "trap": "A rise in an index from 120 to 132 is 12 index points, but the percentage increase uses 120 as the starting value.",
      "practice": "The base price sum is 250 and the index is 108. Recover the current price sum.",
      "answer": "108 = current sum / 250 x 100. Current sum = 108 x 250 / 100 = 270 in the same price units."
    }
  ],
  "12": [
    {
      "title": "Partnership Accounting Fundamentals",
      "hook": "Who gets paid before profit is shared?",
      "definition": "The partnership deed records agreed rules. Interest on a partner's loan is a charge against profit. Interest on capital and partner salary normally divide profit through the Profit and Loss Appropriation Account.",
      "rule": "If the deed is silent, share profits and losses equally. No partner salary, interest on capital or interest on drawings is allowed. An advance beyond capital earns 6% per year in the absence of agreement.",
      "example": "A and B share 3 to 2. Profit after loan interest is ₹90,000. Allow 10% interest on opening capitals of ₹2,00,000 and ₹1,00,000. No other changes.",
      "table": [
        [
          "Appropriation",
          "A (₹)",
          "B (₹)"
        ],
        [
          "Interest",
          "20,000",
          "10,000"
        ],
        [
          "Residual share",
          "36,000",
          "24,000"
        ],
        [
          "Total credit",
          "56,000",
          "34,000"
        ]
      ],
      "steps": [
        "Interest uses capital and time. For a full year, interest totals 20,000 + 10,000 = ₹30,000.",
        "Residual profit = 90,000 - 30,000 = 60,000. A takes 60,000 x 3 / 5 = 36,000. B takes 60,000 x 2 / 5 = 24,000.",
        "Credits total 56,000 + 34,000 = ₹90,000. The ratio applies to the balance after the agreed allowances."
      ],
      "trap": "Do not charge interest on capital automatically. Look for the deed and check whether profit is sufficient.",
      "practice": "The deed is silent. A lent ₹50,000 beyond capital six months ago. Find interest.",
      "answer": "50,000 x 6 / 100 x 6 / 12 = ₹1,500. This reduces profit before appropriation."
    },
    {
      "title": "Goodwill and Its Valuation",
      "hook": "What are loyal customers worth?",
      "definition": "Goodwill measures the value of business advantages such as a trusted name or loyal customers. In partnership changes, valuation helps compensate partners who give up future profit.",
      "rule": "For average profit, adjust abnormal items first. Multiply maintainable average profit by the agreed years of purchase. Weight recent years more only when instructed.",
      "example": "A bakery has capital employed of ₹4,00,000. Normal return is 10%. Find goodwill at three years of super profit using these adjusted profits.",
      "table": [
        [
          "Year",
          "Profit (₹)",
          "Weight"
        ],
        [
          "1",
          "48,000",
          "1"
        ],
        [
          "2",
          "52,000",
          "1"
        ],
        [
          "3",
          "56,000",
          "1"
        ]
      ],
      "steps": [
        "Average profit = (48,000 + 52,000 + 56,000) / 3 = ₹52,000. Normal profit = 4,00,000 x 10% = ₹40,000.",
        "Super profit = 52,000 - 40,000 = ₹12,000. Three years of purchase gives 12,000 x 3 = ₹36,000.",
        "Only the excess was purchased. At three years of average profit the value would instead be 52,000 x 3 = ₹1,56,000."
      ],
      "trap": "Do not deduct an abnormal loss again if it already reduced recorded profit. Add it back to find normal earnings.",
      "practice": "Recorded profit of ₹72,000 includes a one-time gain of ₹12,000. Normal profit is ₹45,000. Find super profit.",
      "answer": "Adjusted profit = 72,000 - 12,000 = ₹60,000. Super profit = 60,000 - 45,000 = ₹15,000."
    },
    {
      "title": "Change in Profit-Sharing Ratio",
      "hook": "Who gives up future profit?",
      "definition": "When existing partners change shares, a sacrificing partner gives up a fraction of future profit. A gaining partner receives more. The firm continues under the revised agreement.",
      "rule": "Old share minus new share is sacrifice. A negative result indicates gain. Convert all shares to one denominator. Total gains must equal total sacrifices.",
      "example": "A and B change from 3 to 2 to equal shares. Goodwill is valued at ₹80,000. Pass the adjustment using fluctuating capitals without opening goodwill.",
      "table": [
        [
          "Partner",
          "Old less new",
          "Change"
        ],
        [
          "A",
          "6 out of 10 less 5",
          "Sacrifice 1 in 10"
        ],
        [
          "B",
          "4 out of 10 less 5",
          "Gain 1 in 10"
        ]
      ],
      "steps": [
        "Old shares are 3/5 and 2/5. New shares are 1/2 each. A gives up 3/5 - 1/2 = 1/10. B gains 1/2 - 2/5 = 1/10.",
        "Value transferred = 80,000 x 1/10 = ₹8,000. Debit B's Capital A/c ₹8,000. Credit A's Capital A/c ₹8,000.",
        "A is compensated for the future share surrendered. The adjustment is internal, so the combined capitals do not change."
      ],
      "trap": "Use the fraction actually transferred. Transferring the entire goodwill would overcompensate the sacrificing partner.",
      "practice": "P and Q change from equal shares to 3 to 2. Who gains and by how much? Goodwill is ₹50,000.",
      "answer": "P gains 3/5 - 1/2 = 1/10. Debit P's Capital and credit Q's Capital by 50,000 x 1/10 = ₹5,000."
    },
    {
      "title": "Admission of a Partner",
      "hook": "Where does the new share come from?",
      "definition": "Admission brings a new partner into the firm. The new ratio governs future profit. The sacrificing ratio tells us which old partners surrender profit to the entrant.",
      "rule": "Subtract the share given up from each old share. When the new partner receives a fraction from old partners in their old ratio, multiply each old share by the fraction left.",
      "example": "A and B share 3 to 2. C takes one fifth from them in their old ratio, bringing ₹50,000 capital and ₹15,000 premium. Calculate new shares and premium credits.",
      "table": [
        [
          "Partner",
          "New share",
          "Premium credit (₹)"
        ],
        [
          "A",
          "12 out of 25",
          "9,000"
        ],
        [
          "B",
          "8 out of 25",
          "6,000"
        ],
        [
          "C",
          "5 out of 25",
          "0"
        ]
      ],
      "steps": [
        "After giving C one fifth, four fifths remain. A keeps 3/5 x 4/5 = 12/25. B keeps 2/5 x 4/5 = 8/25. C has 5/25.",
        "A sacrifices 3/25 and B sacrifices 2/25. Split ₹15,000 in 3 to 2. A gets ₹9,000 and B gets ₹6,000.",
        "New ratio = 12 to 8 to 5. Bank rises by ₹65,000. Credits after premium adjustment are 50,000 + 9,000 + 6,000."
      ],
      "trap": "If one partner alone gives the whole share, that partner alone receives compensation for it.",
      "practice": "A and B share equally. A alone gives C one quarter of the entire firm's profit. Find the new ratio.",
      "answer": "A retains 1/2 - 1/4 = 1/4. B retains 1/2. C takes 1/4. The new ratio is 1 to 2 to 1."
    },
    {
      "title": "Retirement or Death of a Partner",
      "hook": "Which amount is still owed?",
      "definition": "When a partner leaves, settle the capital balance after adding or deducting the outgoing partner's share of reserves, revaluation, goodwill and other amounts due.",
      "rule": "Gaining share = new share minus old share. Continuing partners compensate the outgoing partner for goodwill in their gaining ratio. Use the old ratio for past gains or losses.",
      "example": "A, B and C share 3 to 2 to 1. C retires and A and B become equal. Goodwill is ₹60,000. C has capital ₹45,000. General reserve is ₹12,000.",
      "table": [
        [
          "C's settlement",
          "Basis",
          "Credit (₹)"
        ],
        [
          "Capital",
          "Balance",
          "45,000"
        ],
        [
          "Reserve",
          "One sixth",
          "2,000"
        ],
        [
          "Goodwill",
          "One sixth",
          "10,000"
        ]
      ],
      "steps": [
        "A keeps 3/6 and gains nothing. B moves from 2/6 to 3/6. B alone gains C's 1/6 and bears the entire ₹10,000 goodwill adjustment.",
        "C receives 45,000 + 12,000 / 6 + 60,000 / 6 = ₹57,000. Debit C's Capital and credit Bank if paid in full.",
        "Only the outgoing share of goodwill enters this adjustment. The ₹2,000 reserve share reflects C's past profit entitlement."
      ],
      "trap": "If the question supplies a sales basis for profit to date, use actual sales and the given profit rate. Do not also apply a time fraction.",
      "practice": "D dies after three months. Estimated annual profit is ₹1,20,000, accruing evenly. D's share is one fifth. Find profit due.",
      "answer": "Firm's profit to date = 1,20,000 x 3 / 12 = 30,000. D receives 30,000 / 5 = ₹6,000."
    },
    {
      "title": "Dissolution of a Partnership Firm",
      "hook": "What remains after settling debts?",
      "definition": "Dissolution of the firm closes its business. The Realisation Account collects gains and losses from disposing of assets and settling outside liabilities.",
      "rule": "Transfer assets other than cash, bank and fictitious balances to the debit of Realisation. Transfer outside liabilities to its credit. A partner's loan is settled separately.",
      "example": "Stock recorded at ₹40,000 sells for ₹35,000. Creditors of ₹16,000 accept ₹15,000. The firm pays ₹2,000 expenses. Find the result.",
      "table": [
        [
          "Realisation item",
          "Debit (₹)",
          "Credit (₹)"
        ],
        [
          "Stock and sale",
          "40,000",
          "35,000"
        ],
        [
          "Creditors and payment",
          "15,000",
          "16,000"
        ],
        [
          "Expenses",
          "2,000",
          "0"
        ]
      ],
      "steps": [
        "Debit total before balancing = 40,000 + 15,000 + 2,000 = ₹57,000. Credit total = 35,000 + 16,000 = ₹51,000.",
        "Loss = 57,000 - 51,000 = ₹6,000. For partners sharing 2 to 1, debit capitals ₹4,000 and ₹2,000. Credit Realisation ₹6,000.",
        "Cross-check the loss. Stock loses 5,000 and expenses cost 2,000. The creditor discount saves 1,000. Net loss is ₹6,000."
      ],
      "trap": "An asset taken over by a partner increases what that partner has received. Debit the partner's capital, even though cash never moved.",
      "practice": "A partner takes over stock worth ₹9,000 already transferred to Realisation. Give the takeover entry.",
      "answer": "Debit Partner's Capital ₹9,000 and credit Realisation ₹9,000. Bank is unaffected."
    },
    {
      "title": "Accounting for Share Capital",
      "hook": "Is all the money received share capital?",
      "definition": "A share represents a unit of ownership. Face value forms share capital. Any amount charged above face value is securities premium. An instalment becomes due when called.",
      "rule": "Separate the entry recording money due from the entry recording receipt. For excess applications follow the stated refund or pro-rata adjustment. Calls in arrears are amounts due but unpaid.",
      "example": "A company allots 1,000 shares of ₹10 at a premium of ₹2, all due and received on allotment. Record the amount due.",
      "table": [
        [
          "Journal entry",
          "Debit (₹)",
          "Credit (₹)"
        ],
        [
          "Share Allotment Account",
          "12,000",
          "-"
        ],
        [
          "To Share Capital Account",
          "-",
          "10,000"
        ],
        [
          "To Securities Premium Account",
          "-",
          "2,000"
        ]
      ],
      "steps": [
        "Allotment due = 1,000 x (10 + 2) = ₹12,000. Split the credit between 1,000 x 10 and 1,000 x 2.",
        "On receipt debit Bank ₹12,000 and credit Share Allotment ₹12,000. The receivable clears.",
        "Share capital rises by ₹10,000. Securities premium rises by ₹2,000. Crediting all ₹12,000 to share capital would overstate face value."
      ],
      "trap": "On reissue transfer only the surplus related to shares actually reissued from Share Forfeiture to Capital Reserve.",
      "practice": "100 fully called ₹10 shares are forfeited after ₹7 per share was received on capital. Find forfeiture credit and unpaid amount.",
      "answer": "Credit Share Forfeiture = 100 x 7 = ₹700. Unpaid amount = 100 x 3 = ₹300. Debit Share Capital ₹1,000."
    },
    {
      "title": "Issue of Debentures",
      "hook": "Why is interest based on face value?",
      "definition": "A debenture acknowledges debt. Debenture holders are creditors. Interest at the stated rate is a finance cost, even in a loss year. Shareholders are owners.",
      "rule": "Issue at a discount means proceeds below nominal value. Premium on redemption means an extra sum due at maturity. Both contribute to loss on issue in this case.",
      "example": "A company issues 100 debentures of ₹100 each carrying 10% interest. Issue price is ₹96 and redemption price is ₹105. Calculate the loss.",
      "table": [
        [
          "Component",
          "Per debenture",
          "Total (₹)"
        ],
        [
          "Cash received",
          "96",
          "9,600"
        ],
        [
          "Issue discount",
          "4",
          "400"
        ],
        [
          "Redemption premium",
          "5",
          "500"
        ]
      ],
      "steps": [
        "Nominal debt = 100 x 100 = ₹10,000. Loss = (100 - 96 + 105 - 100) x 100 = ₹900.",
        "Debit Bank 9,600 and Loss on Issue 900. Credit Debentures 10,000 and Premium on Redemption of Debentures 500. Both sides equal 10,500.",
        "A full year's interest is 10% of ₹10,000 = ₹1,000. The cash received at issue does not change this rate base."
      ],
      "trap": "A discount at issue and a premium at redemption both add to the loss. They do not cancel each other.",
      "practice": "200 debentures of ₹100 carry 9% interest and are outstanding for six months. Find interest.",
      "answer": "Face value = 200 x 100 = 20,000. Interest = 20,000 x 9 / 100 x 6 / 12 = ₹900."
    },
    {
      "title": "Financial Statements of a Company",
      "hook": "Which figures belong together?",
      "definition": "The balance sheet reports assets, equity and liabilities on a date. The statement of profit and loss reports income and expenses for a period. Analysis relates the figures to judge performance and position.",
      "rule": "Classify using the operating cycle and other current criteria. Inventory held for normal operations and trade receivables expected within the cycle are normally current assets.",
      "example": "A retailer owns equipment ₹90,000, inventory ₹25,000 and bank balance ₹15,000. It owes suppliers ₹30,000 due next month. Find shareholders' funds.",
      "table": [
        [
          "Balance sheet head",
          "Detail",
          "Amount (₹)"
        ],
        [
          "Non-current assets",
          "Equipment",
          "90,000"
        ],
        [
          "Current assets",
          "Stock and bank",
          "40,000"
        ],
        [
          "Current liabilities",
          "Trade payables",
          "30,000"
        ]
      ],
      "steps": [
        "Total assets = 90,000 + 25,000 + 15,000 = ₹1,30,000. The only outside liability is ₹30,000.",
        "Shareholders' funds = assets - liabilities = 1,30,000 - 30,000 = ₹1,00,000.",
        "Check the equation. ₹1,00,000 plus ₹30,000 equals ₹1,30,000. This figure alone does not reveal the year's profit."
      ],
      "trap": "Buying equipment creates an asset. Depreciation for the year is an expense. Keep the date and period separate.",
      "practice": "Revenue from operations is ₹2,40,000. Other income is ₹6,000 and total expenses before tax are ₹1,90,000. Calculate profit before tax.",
      "answer": "Total income = 2,40,000 + 6,000 = 2,46,000. Deduct 1,90,000 to get ₹56,000 profit before tax."
    },
    {
      "title": "Comparative and Common-Size Statements",
      "hook": "Can profit grow while its share falls?",
      "definition": "A comparative statement shows changes across periods. A common-size statement expresses each item as a percentage of a common base in that period. The two methods answer different questions.",
      "rule": "Absolute change = current amount minus previous amount. Percentage change = change divided by previous amount x 100. Keep the sign for a decrease.",
      "example": "A business raises sales from ₹2,00,000 to ₹3,00,000. Profit after tax rises from ₹30,000 to ₹36,000. Compare growth and profit share.",
      "table": [
        [
          "Item",
          "Prior year",
          "Current year"
        ],
        [
          "Sales (₹)",
          "2,00,000",
          "3,00,000"
        ],
        [
          "Profit (₹)",
          "30,000",
          "36,000"
        ],
        [
          "Profit as % of sales",
          "15%",
          "12%"
        ]
      ],
      "steps": [
        "Sales growth = 1,00,000 / 2,00,000 x 100 = 50%. Profit growth = 6,000 / 30,000 x 100 = 20%.",
        "Profit shares = 30,000 / 2,00,000 x 100 = 15% and 36,000 / 3,00,000 x 100 = 12%.",
        "Profit grew in rupees but fell by 3 percentage points of sales. Sales grew faster than profit. Investigate expenses before explaining why."
      ],
      "trap": "If the previous amount is zero, percentage growth has no defined base. Report the rupee change and mark the percentage as not applicable.",
      "practice": "An expense falls from ₹80,000 to ₹60,000. Calculate both comparative changes.",
      "answer": "Absolute change = 60,000 - 80,000 = minus ₹20,000. Relative change = -20,000 / 80,000 x 100 = -25%."
    },
    {
      "title": "Accounting Ratios",
      "hook": "Can a firm pay its short-term bills?",
      "definition": "A ratio compares related amounts. Liquidity measures short-term capacity to pay. Solvency looks at long-term obligations. Turnover measures efficiency and profitability relates profit to a base.",
      "rule": "Current ratio = current assets / current liabilities. Quick ratio removes inventory and prepaid expenses from current assets. Debt to equity compares long-term debt with shareholders' funds.",
      "example": "Current assets are ₹2,40,000 including inventory ₹70,000 and prepaid rent ₹10,000. Current liabilities are ₹80,000. Assess liquidity.",
      "table": [
        [
          "Measure",
          "Numerator (₹)",
          "Ratio"
        ],
        [
          "Current",
          "2,40,000",
          "3 to 1"
        ],
        [
          "Quick",
          "1,60,000",
          "2 to 1"
        ]
      ],
      "steps": [
        "Current ratio = 2,40,000 / 80,000 = 3 to 1. For every rupee due in the short term the firm has three rupees of current assets.",
        "Quick assets = 2,40,000 - 70,000 - 10,000 = 1,60,000. Quick ratio = 1,60,000 / 80,000 = 2 to 1.",
        "The difference reflects inventory and prepaid rent. Delayed collection from debtors could still create a cash shortage."
      ],
      "trap": "Use average inventory when opening and closing figures are supplied. Turnover is stated in times, gross profit margin as a percentage.",
      "practice": "Opening stock is 30,000 and closing stock 50,000. Cost of sales is ₹2,40,000. Find turnover.",
      "answer": "Average = (30,000 + 50,000) / 2 = ₹40,000. Turnover = 2,40,000 / 40,000 = 6 times."
    },
    {
      "title": "Cash Flow Statement",
      "hook": "Why can a profitable shop run short of cash?",
      "definition": "A cash flow statement explains changes in cash and cash equivalents. Operating flows arise from normal business, investing flows from long-term assets and investments, and financing flows from capital and borrowings.",
      "rule": "Under the indirect method start with profit before tax. Reverse non-cash items and remove items belonging to investing or financing. Then adjust operating working capital and deduct operating tax paid.",
      "example": "Profit before tax is ₹80,000 after depreciation of ₹10,000. Receivables rise by ₹12,000 and trade payables rise by ₹5,000. Tax paid is ₹8,000. No other adjustments.",
      "table": [
        [
          "Operating bridge",
          "Adjustment",
          "Balance (₹)"
        ],
        [
          "Profit before tax",
          "Start",
          "80,000"
        ],
        [
          "Depreciation",
          "Add 10,000",
          "90,000"
        ],
        [
          "Receivables",
          "Less 12,000",
          "78,000"
        ],
        [
          "Payables",
          "Add 5,000",
          "83,000"
        ]
      ],
      "steps": [
        "Add back depreciation because it reduced profit without cash leaving. A rise in receivables ties up cash. A rise in payables delays payment.",
        "Cash generated = 80,000 + 10,000 - 12,000 + 5,000 = 83,000. Deduct tax paid of 8,000.",
        "Net cash from operations = ₹75,000. Add investing and financing flows separately to reconcile opening and closing cash."
      ],
      "trap": "On selling equipment, deduct the gain from operating profit and show full cash proceeds under investing. Avoid counting the gain twice.",
      "practice": "Use the example with investing outflow ₹40,000, financing inflow ₹10,000 and opening cash ₹20,000. Find closing cash.",
      "answer": "Net change = 75,000 - 40,000 + 10,000 = ₹45,000. Closing cash = 20,000 + 45,000 = ₹65,000."
    }
  ]
};
