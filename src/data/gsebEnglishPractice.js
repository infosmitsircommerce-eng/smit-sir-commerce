// The public notebook ID includes the textbook part, preventing collisions.
const checks = {
  "acc11p1-01": [
    "A shop buys a display counter for ₹8,000 to use for three years. Is it stock?",
    "The counter is a fixed asset because the shop uses it in operations. An identical counter held by a furniture dealer for resale would be inventory."
  ],
  "acc11p1-02": [
    "A shop pays ₹2,000 owed to a supplier. Which two balances fall?",
    "Cash and the amount payable both fall by ₹2,000. Paying an existing liability does not create another purchase expense."
  ],
  "acc11p1-03": [
    "A taxable sale is ₹5,000 before an assumed GST rate of 12%. Find the invoice total.",
    "Tax = ₹5,000 × 12% = ₹600. Add this to the taxable value for an invoice total of ₹5,600."
  ],
  "acc11p1-04": [
    "Record ₹900 of shop rent paid in cash.",
    "Debit Rent ₹900 and credit Cash ₹900. Rent is an expense and the cash asset decreases."
  ],
  "acc11p1-05": [
    "Assets are ₹90,000 and liabilities ₹32,000. Find owner’s equity.",
    "Capital = assets − liabilities = ₹58,000. Check that ₹32,000 + ₹58,000 equals ₹90,000."
  ],
  "acc11p1-06": [
    "Where does a credit purchase of goods for resale go?",
    "Use the purchases book for credit purchases of merchandise. A cash purchase belongs in the cash book."
  ],
  "acc11p1-07": [
    "A trader deposits ₹1,500 of shop cash into the bank. How is it recorded in a two-column cash book?",
    "Debit the bank column and credit the cash column by ₹1,500. Mark the contra entry on both sides."
  ],
  "acc11p1-08": [
    "A computer is bought on credit for office use. Which book is appropriate?",
    "Record it in the journal proper. Debit Computer and credit the supplier. It is an asset for use rather than goods for resale."
  ],
  "acc11p1-09": [
    "Where does a credit sale to Pooja appear in her ledger account?",
    "Debit Pooja’s account for the amount due. The corresponding credit goes to Sales."
  ],
  "acc11p1-10": [
    "A sale is omitted completely. Will the trial balance necessarily disagree?",
    "No. Both the debit and credit are missing by equal amounts. Agreement of the trial balance cannot prove completeness."
  ],
  "acc11p1-11": [
    "The cash book shows a favourable bank balance of ₹8,000. A cheque for ₹900 issued to a supplier has yet to be presented. Find the bank statement balance.",
    "The shop has deducted ₹900 but the bank has yet to do so. Add ₹900 to get a favourable balance of ₹8,900, assuming no other differences."
  ],
  "acc11p2-01": [
    "₹600 spent on ordinary repairs was debited to Machinery. How do you correct this?",
    "Debit Repairs ₹600 and credit Machinery ₹600. The original cash payment is already correct."
  ],
  "acc11p2-02": [
    "A machine costs ₹60,000, has a residual value of ₹6,000 and lasts six years. Find annual straight-line depreciation.",
    "Allocate the depreciable amount equally. (₹60,000 − ₹6,000) ÷ 6 = ₹9,000 per year."
  ],
  "acc11p2-03": [
    "Why is an estimate of doubtful debts different from a general reserve?",
    "A provision recognises an expected loss when measuring profit. A general reserve sets aside part of profit after it has been determined."
  ],
  "acc11p2-04": [
    "A seller draws a bill on a buyer who accepts it. Who holds a bill receivable initially?",
    "The seller has the right to receive payment and records a bill receivable. The buyer records a bill payable."
  ],
  "acc11p2-05": [
    "Net sales are ₹75,000 and cost of goods sold is ₹48,000. Find gross profit.",
    "Deduct cost of goods sold from net sales. Gross profit is ₹27,000 before indirect expenses."
  ],
  "acc11p2-06": [
    "An owner takes cash from the business for a personal trip. Why is it drawings?",
    "Under the business entity assumption the owner and firm are accounted for separately. Personal spending reduces capital through drawings."
  ],
  "acc11p2-07": [
    "Why use common accounting standards across firms?",
    "Consistent recognition, measurement and disclosure help users compare reports. Check the stated policies before comparing individual figures."
  ],
  "acc11p2-08": [
    "What are the roles of Rojmel and Khatavahi in Deshi Nama?",
    "Rojmel records transactions in date order. Khatavahi groups posted entries by account so the balance for a person can be traced."
  ],
  "acc11p2-09": [
    "A club received ₹14,000 in subscriptions, including ₹2,000 for next year. How much belongs to this year if there are no other adjustments?",
    "Exclude the advance of ₹2,000. Current subscription income is ₹12,000 and the advance remains a liability."
  ],
  "acc11p2-10": [
    "Opening capital ₹50,000, closing capital ₹67,000, drawings ₹4,000 and fresh capital ₹6,000. Find profit.",
    "Profit = closing capital + drawings − additional capital − opening capital = ₹15,000."
  ],
  "acc11p2-11": [
    "Why should a shop back up its accounting database separately?",
    "A device failure can destroy the working copy. A separate, tested backup lets the shop restore its records and reconcile recent entries."
  ],
  "acc12p1-01": [
    "A and B share profits in the ratio 3 to 2. Divide distributable profit of ₹45,000.",
    "One part is ₹9,000. A receives ₹27,000 and B receives ₹18,000. Their shares add to ₹45,000."
  ],
  "acc12p1-02": [
    "The deed allows a partner a salary of ₹3,000 per month. Where is the annual allowance recorded?",
    "For a complete year, debit Profit and Loss Appropriation ₹36,000 and credit the partner’s current account under fixed capitals."
  ],
  "acc12p1-03": [
    "Average maintainable profit is ₹40,000. Calculate goodwill at three years’ purchase.",
    "Goodwill under the average profit method is ₹40,000 × 3 = ₹1,20,000."
  ],
  "acc12p1-04": [
    "A and B change from equal shares to 3 to 2. Who gains?",
    "A’s share rises from 1/2 to 3/5, a gain of 1/10. B sacrifices 1/10."
  ],
  "acc12p1-05": [
    "C takes 1/5 equally from two partners who previously shared equally. Find the new ratio.",
    "Each old partner gives up 1/10 and retains 4/10. C gets 2/10. The new ratio is 2 to 2 to 1."
  ],
  "acc12p1-06": [
    "Partners share 5 to 3 to 2. C retires and A and B now share equally. Find the gains.",
    "A stays at 5/10. B rises from 3/10 to 5/10. B alone gains C’s 2/10 share."
  ],
  "acc12p1-07": [
    "A machine with book value ₹18,000 is sold for ₹15,000 during dissolution. How is the receipt recorded?",
    "Debit Bank ₹15,000 and credit Realisation ₹15,000. Against the book value transferred, this machine contributes a loss of ₹3,000."
  ],
  "acc12p2-01": [
    "A company issues 1,000 shares of ₹10 each at ₹12, fully paid. Split the proceeds.",
    "₹10,000 is share capital and the ₹2,000 excess is securities premium. Total receipts are ₹12,000."
  ],
  "acc12p2-02": [
    "Find annual interest on ₹80,000 of 9% debentures outstanding all year.",
    "Interest = ₹80,000 × 9 ÷ 100 = ₹7,200. Debenture interest is a finance cost."
  ],
  "acc12p2-03": [
    "Where is closing stock of finished goods presented in a company balance sheet?",
    "It normally appears under current assets as inventories because it is intended for sale in the operating cycle."
  ],
  "acc12p2-04": [
    "Sales rose from ₹2 lakh to ₹2.5 lakh. What is the percentage increase in a comparative statement?",
    "The change is ₹0.5 lakh. Divide by the base of ₹2 lakh and multiply by 100 to get 25%."
  ],
  "acc12p2-05": [
    "Current assets are ₹1,20,000 including inventory of ₹30,000. Current liabilities are ₹60,000. Find the quick ratio if there are no other exclusions.",
    "Quick assets = ₹90,000. Divide by ₹60,000 to obtain 1.5 to 1."
  ],
  "acc12p2-06": [
    "How does a cash purchase of machinery appear for a manufacturing firm?",
    "Show the payment as an investing cash outflow. Depreciation on the machine does not itself require a cash payment."
  ],
  "ba11-01": [
    "Does selling your old bicycle once make you a bicycle dealer?",
    "A single personal sale lacks regular commercial dealing. Buying bicycles repeatedly for resale with a profit motive is business."
  ],
  "ba11-02": [
    "Why insure the stock of a shop against fire?",
    "Insurance can cover specified financial loss under the policy. It transfers the covered financial risk but cannot prevent a fire."
  ],
  "ba11-03": [
    "A trader needs to withdraw more than the balance in a current account for a few days. Which facility could help?",
    "An approved overdraft allows drawings up to an agreed limit beyond the available balance. Interest is generally charged on the amount used."
  ],
  "ba11-04": [
    "A retailer hires an outside firm to handle customer calls. Which business arrangement is this?",
    "Outsourcing. A specialist provider handles an activity under contract while the retailer concentrates on its main business."
  ],
  "ba11-05": [
    "Why can a sole proprietor decide quickly but face greater personal risk?",
    "One owner need not wait for partner approval. Unlimited liability can put personal assets at risk if business assets cannot cover debts."
  ],
  "ba11-06": [
    "How does a consumer cooperative help its members?",
    "Members pool demand and buy in bulk. Fewer intermediaries can reduce costs and the society operates primarily for member service."
  ],
  "ba11-07": [
    "A factory makes a profit and is owned and controlled by government. Does profit make it private?",
    "No. Ownership and control determine its sector. A public enterprise can earn a profit."
  ],
  "ba11-08": [
    "Which internal source of finance can fund an expansion without issuing shares?",
    "Retained earnings are profits kept in the business. Using them avoids new borrowing but leaves less for current distribution."
  ],
  "ba11-09": [
    "Why can a neighbourhood shop stock several brands without buying truckloads?",
    "A wholesaler buys in bulk, breaks large lots into smaller quantities and supplies retailers according to their needs."
  ],
  "ba11-10": [
    "A Gujarat manufacturer sells cloth to a buyer in Kenya. How is the transaction classified for India?",
    "It is a merchandise export because goods are sold to a buyer abroad. For the Kenyan buyer it is an import."
  ],
  "ba11-11": [
    "Why treat wastewater before releasing it near a village?",
    "The factory’s discharge affects residents and the environment. Treatment reduces harm to people who may never buy its products."
  ],
  "ba12-01": [
    "A team reaches its output target but wastes materials. Which management objective needs attention?",
    "The team is effective in reaching the target. Efficiency needs attention because the same output could use fewer resources."
  ],
  "ba12-02": [
    "Two supervisors give one worker opposite orders. Which principle is affected?",
    "Unity of command. A clear reporting relationship avoids conflicting instructions and makes responsibility easier to identify."
  ],
  "ba12-03": [
    "Why compare alternatives before selecting a plan?",
    "Different routes to the same goal involve different cost, time and risk. Comparison helps a manager choose a feasible course of action."
  ],
  "ba12-04": [
    "A store manager assigns stock checking but gives no access to inventory records. What is missing?",
    "Authority to perform the task. Assigning responsibility without the necessary permissions makes effective delegation difficult."
  ],
  "ba12-05": [
    "How does recruitment differ from selection?",
    "Recruitment attracts a pool of applicants. Selection assesses candidates and chooses those best suited to the job."
  ],
  "ba12-06": [
    "A supervisor asks employees to repeat a safety instruction in their own words. Why?",
    "Feedback reveals whether the receiver understood the message and allows the supervisor to correct a misunderstanding."
  ],
  "ba12-07": [
    "A bakery planned 600 loaves but produced 558. Find the shortfall as a percentage of plan.",
    "The shortfall is 42 loaves. Divide 42 by 600 and multiply by 100 to obtain 7%. Investigate causes before acting."
  ],
  "ba12-08": [
    "Why can longer credit to customers increase working capital needs?",
    "Cash is tied up in receivables for more days while the firm still pays wages and suppliers. The operating cycle takes longer to convert sales into cash."
  ],
  "ba12-09": [
    "An investor buys existing shares from another investor. Which market is involved?",
    "The secondary market. The selling investor receives the proceeds. The company receives funds when it issues new shares in the primary market."
  ],
  "ba12-10": [
    "A snack maker offers small packs near schools. Which two marketing choices are visible?",
    "Pack size is a product decision. Choosing outlets near the intended buyers is a distribution or place decision."
  ],
  "ba12-11": [
    "Why keep a purchase invoice after buying a mixer?",
    "It can support the date, amount, seller and identity of the item if a defect needs to be reported."
  ],
  "ba12-12": [
    "A change in social attitudes raises demand for reusable bottles. Which dimension is most directly involved?",
    "The social environment. Changing preferences and values alter the market even without any new regulation."
  ],
  "eco11-01": [
    "One hour can be used for cricket or revision. If you revise, what is the opportunity cost?",
    "The value of the cricket session you would otherwise have chosen. Only the next best alternative is counted."
  ],
  "eco11-02": [
    "Total utility rises from 18 to 23 after one extra unit. What is marginal utility?",
    "The change in total utility is 23 − 18 = 5 units of satisfaction."
  ],
  "eco11-03": [
    "The price of juice falls and quantity demanded rises, other things unchanged. Does the curve shift?",
    "This is an extension of demand along the same curve. A change in a factor such as income can shift the curve."
  ],
  "eco11-04": [
    "A better machine cuts production costs. What happens to supply at the same selling price?",
    "If producers offer more at each price, the supply curve shifts right. The cause is improved technology."
  ],
  "eco11-05": [
    "A café has ₹300 fixed cost and ₹450 variable cost for 50 meals. Find average cost.",
    "Total cost is ₹750. Dividing by 50 gives ₹15 per meal."
  ],
  "eco11-06": [
    "Why can buyers in different cities form one market?",
    "Buyers and sellers can communicate, compare prices and trade the same product without meeting at one physical site."
  ],
  "eco11-07": [
    "A farmer grows cotton, a mill spins yarn and a truck carries it. Identify the sectors.",
    "Growing cotton is primary production. Spinning yarn is secondary production. Transport is a tertiary service."
  ],
  "eco11-08": [
    "A licensing restriction is removed while ownership stays with the state. Which reform fits?",
    "Liberalisation reduces restrictions. Privatisation concerns a shift towards private ownership or control."
  ],
  "eco11-09": [
    "Why avoid adding both the value of wheat and the full retail value of bread?",
    "The bread price already includes the wheat input. Count final output or sum value added at each stage to prevent double counting."
  ],
  "eco11-10": [
    "Revenue receipts are ₹80 crore and revenue expenditure ₹95 crore. Find the revenue deficit.",
    "Revenue expenditure exceeds revenue receipts by ₹15 crore. Capital items do not enter this calculation."
  ],
  "eco11-11": [
    "Why does a treasury matter in Kautilya’s account of the state?",
    "A treasury provides resources for administration, defence and public work. Revenue collection and careful management of spending support these functions."
  ],
  "eco11-12": [
    "Why might a natural farmer keep soil covered with crop residue?",
    "Mulch can reduce evaporation and shield soil from direct sunlight. Its effect depends on local conditions and how it is applied."
  ],
  "eco12-01": [
    "A graph uses one vertical square for 20 units. What value is shown by a point 3.5 squares above zero?",
    "Multiply the distance by the scale. 3.5 × 20 = 70 units. Label the axis before interpreting the point."
  ],
  "eco12-02": [
    "Real income grows by 10% and population also grows by 10%. What happens to real income per person?",
    "Both numerator and denominator rise in the same proportion. Their ratio, real income per person, remains unchanged."
  ],
  "eco12-03": [
    "A basket cost ₹500 and now costs ₹540. Find its percentage price increase.",
    "The increase is ₹40. Divide by ₹500 and multiply by 100 to get 8%. This measures the given basket only."
  ],
  "eco12-04": [
    "How can a higher policy lending rate influence demand?",
    "If banks pass the increase on, loans become more expensive. Some borrowers postpone spending, which can reduce demand."
  ],
  "eco12-05": [
    "Two families have the same monthly income but different numbers of members. Why compare per person figures?",
    "The same money must meet more needs in a larger household. Per person measures account for size, although actual needs may differ."
  ],
  "eco12-06": [
    "Six workers produce the same crop as four would under identical conditions. Which problem might this indicate?",
    "Disguised unemployment. If two workers can leave without reducing output, their marginal contribution in this activity is zero."
  ],
  "eco12-07": [
    "A town has 24,000 people in 12 square kilometres. Find population density.",
    "Divide population by area. Population density is 2,000 persons per square kilometre."
  ],
  "eco12-08": [
    "How can irrigation reduce uncertainty for farmers?",
    "A reliable water supply can reduce dependence on the timing of rainfall and support more than one crop where conditions allow."
  ],
  "eco12-09": [
    "Merchandise exports are ₹80 crore and imports ₹95 crore. Find the balance of trade.",
    "Subtract imports from exports. The balance is −₹15 crore, a trade deficit of ₹15 crore."
  ],
  "eco12-10": [
    "How does a food processing plant create demand outside the factory?",
    "Purchasing farm produce supports suppliers. Packaging, transport and storage create further links with other businesses."
  ],
  "eco12-11": [
    "A worker moves to a city for better employment. Is this a push factor or a pull factor?",
    "The attraction of a job at the destination is a pull factor. Lack of work at the place of origin would be a push factor."
  ],
  "eco12-12": [
    "Why combine trees and seasonal crops on one farm?",
    "Different harvest times can spread income risk. Choose compatible plants because excessive shade or competition for water may lower yields."
  ],
  "stat11-01": [
    "You ask 40 students how they travel to school. Are the responses primary data for your study?",
    "Yes. You collected them directly for this purpose. A published transport table compiled by another researcher would be secondary data for you."
  ],
  "stat11-02": [
    "A group of 15 students out of 60 cycles to class. Find its pie-chart angle.",
    "The group is one quarter of the total. Multiply 15 ÷ 60 by 360° to obtain 90°."
  ],
  "stat11-03": [
    "Find the median of 2, 4, 7, 9 and 50.",
    "The sorted list has five values. The third observation is 7. The extreme value 50 does not move the middle position."
  ],
  "stat11-04": [
    "Two classes have the same mean. Does their range have to be equal?",
    "No. The sets 4, 5, 6 and 1, 5, 9 both have mean 5. Their ranges are 2 and 8 respectively."
  ],
  "stat11-05": [
    "A frequency distribution has a long tail towards higher values. What is the direction of skewness?",
    "Positive or right skewness. The direction is named after the longer tail."
  ],
  "stat11-06": [
    "How many pairs can be selected from five students when order does not matter?",
    "There are 5 × 4 ordered choices. Divide by 2 because each pair is counted twice. The answer is 10."
  ],
  "stat11-07": [
    "How can a school make sure every class is represented in its sample?",
    "Treat each class as a stratum and draw a random sample within each one. This is stratified random sampling."
  ],
  "stat11-08": [
    "If f(x) = 3x − 2, find f(4).",
    "Replace x by 4. The value is 3 × 4 − 2 = 10."
  ],
  "stat11-09": [
    "Find the fifth term of 3, 6, 12, …",
    "The common ratio is 2. Starting from 3, multiply four times by 2. The fifth term is 48."
  ],
  "stat12p1-01": [
    "An item cost ₹80 in the base year and ₹100 now. Find the simple price relative.",
    "Current price ÷ base price × 100 = 125. The price is 25% above its base-year level."
  ],
  "stat12p1-02": [
    "If r = −0.9, how do you interpret the sign and magnitude?",
    "The negative sign gives the inverse direction. The magnitude 0.9 indicates a strong linear relationship. It does not establish a cause."
  ],
  "stat12p1-03": [
    "The regression equation of Y on X is Y = 8 + 2X. Estimate Y at X = 6.",
    "Substitute 6 in the fitted equation. Estimated Y = 8 + 12 = 20. This is a prediction rather than a guaranteed result."
  ],
  "stat12p1-04": [
    "Ice cream sales rise every summer. Which component of a time series is visible?",
    "A regularly repeating within-year pattern is seasonal variation. A persistent increase over many years would indicate a trend."
  ],
  "stat12p2-01": [
    "A fair die is rolled once. Find the probability of a number greater than 4.",
    "The favourable outcomes are 5 and 6 among six equally likely outcomes. Probability = 2/6 = 1/3."
  ],
  "stat12p2-02": [
    "A variable takes values 0, 1 and 2 with probabilities 0.2, 0.5 and 0.3. Find its expectation.",
    "Multiply each value by its probability and add. The result is 0 + 0.5 + 0.6 = 1.1."
  ],
  "stat12p2-03": [
    "In a normal distribution, what proportion lies above the mean?",
    "The normal curve is symmetric around its mean. Half the area, or 0.5, lies above it."
  ],
  "stat12p2-04": [
    "Find the limit of (x² − 9)/(x − 3) as x approaches 3.",
    "For x different from 3, cancel the common factor x − 3. The remaining expression x + 3 approaches 6."
  ],
  "stat12p2-05": [
    "If y = 2x² + 3x, find the derivative at x = 2.",
    "Differentiate term by term to get 4x + 3. Substituting 2 gives 11."
  ]
};
export function englishLesson(m) {
  if (!m?.is_free || m.available === false || m.medium !== 'english' || !m.file_url) return null;
  const row = checks[m.notebookId];
  if(!row) return null;
  const [question,answer] = row;
  const part = m.part ? ' Part '+m.part : '';
  const label = 'GSEB Class '+m.class_level+' '+m.subject+part+' · Chapter '+m.chapterNumber;
  const title = m.chapter+' | GSEB '+m.class_level+part+' Ch '+m.chapterNumber+' PDF';
  const description = label+' in English. '+m.pages+'-page PDF and worked example. '+question;
  return {question, answer, title, description, label};
}
