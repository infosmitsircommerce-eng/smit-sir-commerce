// December 2026 search experiment: shared by client and generated HTML.
export const prioritySearchSnippets = {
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
    "description": "NIT = indirect taxes − subsidies. Enter your own values to calculate signed NIT; see the working and how to convert market price to factor cost."
  },
  "/accountancy-ratio-formulas-class-12": {
    "title": "Accounting Ratios Class 12: Formula Sheet",
    "description": "Revise 15 Class 12 accounting ratio formulas: liquidity, solvency, turnover and profitability. Includes operating ratio examples and free calculators."
  },
  "/tools/apc-aps-calculator": {
    "title": "APC & APS Formula Calculator | Class 12",
    "description": "APC = consumption ÷ income; APS = saving ÷ income. Use the free Class 12 calculator, see worked examples and learn how APC differs from MPC."
  },
  "/cbse/class-11/microeconomics/concept-of-revenue-notes": {
    "title": "Concept of Revenue Class 11 Notes PDF",
    "description": "Free CBSE Class 11 Economics Chapter 9 notes PDF: TR, AR and MR formulas, solved revenue schedule example, curves, MCQs and revision."
  }
};

export function getPrioritySearchSnippet(path) {
  return prioritySearchSnippets[path.replace(/\.html$/, '').replace(/\/$/, '')] || null;
}
