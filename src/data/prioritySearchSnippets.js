// December 2026 search experiment: shared by client and generated HTML.
export const prioritySearchSnippets = {
  "/tools/proprietary-ratio-calculator": {
    "title": "Proprietary Ratio Formula & Calculator",
    "description": "Proprietary ratio = shareholders’ funds ÷ total assets. ₹6 lakh ÷ ₹10 lakh = 0.6:1 (60%). Free Class 12 calculator with five practice MCQs."
  },
  "/tools/nfia-calculator": {
    "title": "NFIA Formula & Calculator | Class 12",
    "description": "NFIA = factor income received from abroad − factor income paid abroad. See positive and negative examples and use the free Class 12 Economics calculator."
  },
  "/tools/net-indirect-tax-calculator": {
    "title": "Net Indirect Tax Formula & Calculator",
    "description": "NIT = indirect taxes − subsidies. Calculate Net Indirect Tax for Class 12 with positive and negative examples and market price to factor cost conversions."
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
