// Original quick checks for chapters that previously offered only a PDF or a summary.
export const checks = {
  'class-11-business-studies': [
    ['A student sells her old cycle once at a profit. Is this a business?', 'No. A business involves regular dealings. A single personal sale lacks continuity.'],
    ['Why might two friends choose a partnership over a sole proprietorship?', 'They can pool savings and divide work by skill. They also share the risks and need a clear agreement about decisions and profit.'],
    ['A company has 60% of paid-up share capital held by the State Government. How is it classified?', 'It is a government company. Government ownership reaches the threshold of at least 51% of paid-up share capital.'],
    ['An insured shop loses stock worth ₹12,000. Can its owner claim the entire ₹50,000 fire cover?', 'The principle of indemnity limits recovery to the actual covered loss, subject to policy conditions. The cover is a ceiling.'],
    ['A bakery orders flour through a supplier portal. Which online relationship is this?', 'Business to business. The bakery and supplier both act as businesses in this transaction.'],
    ['Why should a dyeing unit treat its wastewater?', 'Untreated water shifts costs onto neighbours. Treatment protects the community and is part of the firm’s environmental responsibility.'],
    ['Who investigates a business idea before a company is registered?', 'The promoters identify the opportunity, check feasibility and organise the steps needed for incorporation.'],
    ['A growing firm keeps ₹2 lakh of its earnings to expand. What source does it use?', 'Retained earnings. It reinvests profits already generated, without a new loan or issue of shares.'],
    ['How can a small food-processing unit help a village economy?', 'It can buy local crops, add value through processing and employ workers close to home.'],
    ['A trader buys 400 boxes from a manufacturer and sells 10 at a time to shops. Identify the service.', 'The wholesaler breaks bulk. Retailers can buy smaller quantities and hold less inventory.'],
    ['A Surat firm sends fabric directly to Kenya for sale. What kind of trade is this?', 'Export trade from India. Goods move from the domestic market to a buyer abroad.']
  ],
  11: [
    ['Is the claim “my class is large” a statistic?', 'It gives no numerical measure. Comparing student counts across sections gives a set of numerical observations.'],
    ['One student interviews shopkeepers. Another uses a published survey. Which data are primary?', 'The interview responses are primary for the first student. The published survey is secondary for the second student.'],
    ['Where does 20 belong in exclusive classes 10–20 and 20–30?', 'In 20–30. Each class includes its lower limit and excludes its upper limit.'],
    ['Why do the rectangles in a histogram usually touch?', 'They represent adjacent intervals of a continuous distribution. The boundaries meet.'],
    ['Find the median of 11, 2, 6, 9 and 4.', 'Order the values as 2, 4, 6, 9, 11. The middle observation is 6.'],
    ['Ice-cream sales and temperature rise together. What does the direction show?', 'Positive association. The direction alone does not establish causation.'],
    ['A fixed basket costs ₹800 in the base year and ₹920 now. Find its simple cost index.', '920 ÷ 800 × 100 = 115. The basket costs 15% more than in the base year.']
  ],
  12: [
    ['The partnership deed is silent on profit sharing. Capital differs. How is profit divided?', 'Partners share profit equally in the absence of an agreement on the ratio.'],
    ['Average annual profit is ₹42,000. Find goodwill at three years’ purchase of average profit.', '₹42,000 × 3 = ₹1,26,000. Use the adjusted average profit if adjustments are specified.'],
    ['A partner’s share changes from 3/5 to 1/2. Find the sacrifice.', 'Old share minus new share = 6/10 − 5/10 = 1/10.'],
    ['An incoming partner takes 1/4. The old partners retain the rest equally. Find their new shares.', 'The remainder is 3/4. Each old partner gets 3/8, so the ratio is 3 : 3 : 2.'],
    ['A continuing partner had 1/4 and now receives 2/5. Find the gain.', 'New share minus old share = 8/20 − 5/20 = 3/20.'],
    ['A machine carried at ₹52,000 is sold for ₹45,000 on dissolution. What is its effect on realisation?', 'The account is debited with ₹52,000 on transfer and credited with proceeds of ₹45,000. This asset contributes a loss of ₹7,000.'],
    ['How much premium arises on 500 shares of ₹10 issued at ₹13 each?', '500 × (₹13 − ₹10) = ₹1,500 goes to Securities Premium. The nominal capital is ₹5,000.'],
    ['₹50,000 of 8% debentures are outstanding for a full year. Find interest.', '₹50,000 × 8/100 = ₹4,000. Debenture interest is a charge against profit.'],
    ['Goods held for resale appear under which broad heading?', 'Inventories under current assets, assuming sale in the normal operating cycle.'],
    ['Sales rise from ₹80,000 to ₹1,00,000. Find the percentage change.', 'Increase = ₹20,000. Divide by the earlier ₹80,000 and multiply by 100 to get 25%.'],
    ['Current assets are ₹72,000 and current liabilities ₹36,000. Find the current ratio.', '₹72,000 ÷ ₹36,000 = 2. Current assets are twice current liabilities.'],
    ['A manufacturer pays cash to buy machinery for use. Classify the flow.', 'Investing outflow. It acquires a long-term operating asset.']
  ]
};
// Each row gives the question, correct option, two distractors and a worked reason.
// Correct positions are mixed when rendering. Gujarati and English versions cover the same skills.
export const tests = {
 c11:[
 ['Income stays fixed. A pen’s price falls and quantity demanded rises. What happened?','Extension of demand','Rightward shift','Contraction of demand','A change in own price alone causes movement along the same demand curve.'],
 ['A café pays ₹180 rent and ₹12 per sandwich. What is average cost at 30 sandwiches?','₹18','₹12','₹540','Total cost = 180 + 30 × 12 = ₹540. Divide by 30 to get ₹18 per sandwich.'],
 ['Sales figures are 4, 15, 7, 10. Find the median.','8.5','9','7','Arrange 4, 7, 10, 15. Average the middle two values.'],
 ['Cash of ₹3,000 buys office furniture. What happens to total assets?','No change','Rise by ₹3,000','Fall by ₹3,000','Furniture rises by ₹3,000 and cash falls by the same amount.'],
 ['A retailer orders stock on a wholesaler’s website. Classify the transaction.','B2B','B2C','C2C','Both buyer and seller are acting as businesses.'],
 ['Total output rises from 56 to 65 with one extra worker. Find marginal product.','9 units','65 units','121 units','Change in output divided by change in labour = (65 − 56) ÷ 1.']
 ],
 c12:[
 ['MPC is 0.75. Find the simple investment multiplier.','4','0.25','3','MPS = 1 − 0.75 = 0.25. Multiplier = 1 ÷ 0.25.'],
 ['A bakery sells ₹18,000 of bread using ₹7,500 of purchased inputs. Stocks are unchanged. Find gross value added.','₹10,500','₹25,500','₹18,000','Output less intermediate consumption = ₹18,000 − ₹7,500.'],
 ['Five workers can do the work of seven on a farm without reducing output. What does this illustrate?','Disguised unemployment','Seasonal unemployment','Full employment','Two workers can leave without reducing output. They appear employed but add no output here.'],
 ['Two partners share profits 3 to 2. A new partner takes 1/5 proportionately. Find the first partner’s new share.','12/25','3/5','8/25','Old partners retain 4/5. The first gets 3/5 × 4/5.'],
 ['A worker gets conflicting orders from two supervisors. Which principle is violated?','Unity of command','Unity of direction','Equity','Unity of command means each employee should receive orders from one superior.'],
 ['A factory compares actual defects with its target and investigates the difference. Identify the function.','Controlling','Staffing','Organising','Controlling compares actual performance with standards and acts on deviations.']
 ],
 g11:[
 ['Rent of ₹900 is paid in cash. Which account is debited?','Rent','Cash','Capital','Rent is an expense, so debit Rent and credit Cash.'],
 ['Goods cost ₹2,000 before an assumed 12% GST. Find the invoice total.','₹2,240','₹240','₹1,760','Tax = ₹240. Add it to the taxable value of ₹2,000.'],
 ['When the price of a good rises, the quantity demanded falls, other things constant. Which law applies?','Law of demand','Law of supply','Law of variable proportions','The good’s own price and quantity demanded move in opposite directions.'],
 ['Find the arithmetic mean of 6, 8 and 16.','10','8','30','The sum is 30. Divide by three observations.'],
 ['A company contracts another firm to run its help desk. Identify the practice.','Outsourcing','Retailing','Warehousing','An outside provider performs the support service.'],
 ['Find the range of 8, 21, 5 and 14.','16','13','21','Subtract the smallest value from the largest. 21 − 5 = 16.']
 ],
 u11:[
 ['₹900 ભાડું રોકડેથી ચૂકવ્યું. કયું ખાતું ઉધાર થશે?','ભાડા ખાતું','રોકડ ખાતું','મૂડી ખાતું','ભાડું ખર્ચ છે. ભાડા ખાતું ઉધાર અને રોકડ ખાતું જમા થશે.'],
 ['કરપાત્ર કિંમત ₹2,000 છે. દાખલામાં GST 12% ગણતાં બિલની કુલ રકમ કેટલી થશે?','₹2,240','₹240','₹1,760','કર ₹240 થાય. ₹2,000માં ₹240 ઉમેરતાં કુલ બિલ ₹2,240 થાય.'],
 ['અન્ય પરિબળો સ્થિર હોય ત્યારે વસ્તુનો ભાવ વધતાં તેની માંગનું પ્રમાણ ઘટે છે. કયો નિયમ લાગુ પડે?','માંગનો નિયમ','પુરવઠાનો નિયમ','પરિવર્તનશીલ પ્રમાણનો નિયમ','વસ્તુનો પોતાનો ભાવ અને તેની માંગનું પ્રમાણ વિરુદ્ધ દિશામાં બદલાય છે.'],
 ['6, 8 અને 16નો સમાંતર મધ્યક કેટલો?','10','8','30','કુલ સરવાળો 30 છે. તેને અવલોકનોની સંખ્યા 3 વડે ભાગો.'],
 ['કંપની ગ્રાહક સેવા માટે બહારની કંપનીને કામ સોંપે છે. આ શું કહેવાય?','આઉટસોર્સિંગ','છૂટક વેપાર','સંગ્રહ','સેવાનું કામ બહારની સંસ્થાને સોંપવામાં આવ્યું છે.'],
 ['8, 21, 5 અને 14નો વિસ્તાર કેટલો?','16','13','21','મોટામાં મોટી કિંમતમાંથી નાનામાં નાની કિંમત બાદ કરો. 21 − 5 = 16.']
 ],
 g12:[
 ['Current assets are ₹90,000 including ₹30,000 stock. Current liabilities are ₹40,000. No other exclusions. Find the quick ratio.','1.5 to 1','2.25 to 1','0.75 to 1','Quick assets = ₹60,000. Divide by ₹40,000.'],
 ['Average profit is ₹35,000. Find goodwill at two years’ purchase of average profit.','₹70,000','₹17,500','₹35,000','Multiply the average profit by two.'],
 ['The price index rises from 120 to 132. Find the percentage rise.','10%','12%','32%','Use the earlier index as the base. 12 ÷ 120 × 100 = 10%.'],
 ['A fair die is rolled once. Find the probability of getting a number above four.','1/3','1/2','2/3','Two outcomes, 5 and 6, qualify out of six equally likely outcomes.'],
 ['Which function compares results with standards and initiates corrective action?','Controlling','Staffing','Directing','Finding deviations and correcting them are steps in controlling.'],
 ['Export receipts for goods are ₹95 crore and goods imports cost ₹110 crore. What is the trade balance?','₹15 crore deficit','₹15 crore surplus','₹205 crore deficit','Goods exports minus imports = −₹15 crore.']
 ],
 u12:[
 ['ચાલુ મિલકતો ₹90,000 છે જેમાં સ્ટૉક ₹30,000 છે. ચાલુ દેવાં ₹40,000 છે. બીજી કોઈ બાદબાકી નથી. ત્વરિત ગુણોત્તર કેટલો?','1.5 : 1','2.25 : 1','0.75 : 1','ત્વરિત મિલકતો ₹60,000 થાય. તેને ₹40,000 વડે ભાગો.'],
 ['સરેરાશ નફો ₹35,000 છે. બે વર્ષના સરેરાશ નફા જેટલી પાઘડી કેટલી?','₹70,000','₹17,500','₹35,000','સરેરાશ નફાને 2 વડે ગુણતાં ₹70,000 મળે.'],
 ['ભાવસૂચકાંક 120થી વધીને 132 થયો. ટકાવારીમાં કેટલો વધારો થયો?','10%','12%','32%','અગાઉના સૂચકાંકને આધાર ગણો. 12 ÷ 120 × 100 = 10%.'],
 ['એક સમતોલ પાસો એક વાર ફેંકતાં ચારથી મોટી સંખ્યા મળવાની સંભાવના કેટલી?','1/3','1/2','2/3','છ સરખી શક્યતાવાળાં પરિણામોમાંથી 5 અને 6 અનુકૂળ છે. તેથી 2/6 = 1/3.'],
 ['પ્રમાણો સાથે વાસ્તવિક પરિણામોની સરખામણી કરીને સુધારાનાં પગલાં કયા કાર્યમાં લેવાય છે?','અંકુશ','કર્મચારી વ્યવસ્થા','દોરવણી','વિચલન શોધીને સુધારાનાં પગલાં લેવાં એ અંકુશનું કાર્ય છે.'],
 ['માલની નિકાસ ₹95 કરોડ અને આયાત ₹110 કરોડ છે. વેપારતુલા કેવી છે?','₹15 કરોડની ખાધ','₹15 કરોડની પુરાંત','₹205 કરોડની ખાધ','નિકાસમાંથી આયાત બાદ કરતાં −₹15 કરોડ મળે.']
 ]
};

