// December 2026 search experiment: shared by client and generated HTML.
export const prioritySearchSnippets = {
  "/tools/cost-curves-calculator": {
    "title": "TFC & TVC Formulas | Cost Calculator",
    "description": "Class 11 cost formulas: TFC = TC − TVC; TVC = TC − TFC. Calculate TC, AFC, AVC, AC and MC from TFC and TVC, with 5 explained practice checks."
  },
  "/tools/factor-cost-from-market-price-calculator": {
    "title": "Factor Cost Formula & Calculator",
    "description": "Convert market price to factor cost: FC = MP − NIT. Find NIT first if indirect taxes and subsidies are separate; practise five explained conversions."
  },
  "/tools/proprietary-ratio-calculator": {
    "title": "Proprietary Ratio Formula & Calculator",
    "description": "Proprietary ratio = shareholders’ funds ÷ total assets. Enter your figures for the ratio, percentage and step-by-step working; practise five questions."
  },
  "/tools/nfia-calculator": {
    "title": "NFIA Formula & Calculator | Class 12",
    "description": "NFIA = factor income received from abroad − factor income paid abroad. Enter both figures to see positive or negative NFIA and step-by-step working."
  },
  "/tools/net-indirect-tax-calculator": {
    "title": "Net Indirect Tax Formula & Calculator",
    "description": "NIT = indirect taxes − subsidies. Free calculator with five practice questions, including negative NIT and market price to factor cost."
  },
  "/accountancy-ratio-formulas-class-12": {
    "title": "Accounting Ratios Class 12: Formula Sheet",
    "description": "Revise 15 Class 12 accounting ratio formulas: liquidity, solvency, turnover and profitability. Includes operating ratio examples and free calculators."
  },
  "/tools/apc-aps-calculator": {
    "title": "APC & APS Formula Calculator | Class 12",
    "description": "APC = consumption ÷ income; APS = saving ÷ income. Free Class 12 calculator, five solved questions, negative saving and APC vs MPC."
  },
  "/cbse/class-11/microeconomics/concept-of-revenue-notes": {
    "title": "Concept of Revenue Class 11 Notes PDF",
    "description": "Free Class 11 revenue notes PDF: TR, AR and MR formulas, solved schedules, constant and changing prices, practice questions and MCQs."
  }
};

export function getPrioritySearchSnippet(path) {
  return prioritySearchSnippets[path.replace(/\.html$/, '').replace(/\/$/, '')] || null;
}
