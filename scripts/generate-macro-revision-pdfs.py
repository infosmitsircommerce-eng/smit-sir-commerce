from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.utils import simpleSplit
from pathlib import Path
import json
OUT=Path(__file__).resolve().parents[1]/'public/materials/class-12/economics'
OUT.mkdir(parents=True,exist_ok=True)
# Each chapter contains four self-contained learning pages; examples are invented for teaching.
chapters=[
("national-income-and-related-aggregates","National Income and Related Aggregates",[
("What are we measuring?",[
("The big picture","Macroeconomics studies the whole economy. National income measures the income earned by normal residents from production during an accounting year. A stock is measured at a point in time (bank balance); a flow is measured over time (monthly salary)."),
("Goods and investment","A final good is bought for final use or investment. An intermediate good is used up in further production. A machine used repeatedly is a capital good; food bought by a household is a consumption good. The same good can be final or intermediate depending on its use."),
("Think like a bakery","Flour bought by a bakery is intermediate; bread bought by a household is final. A new oven is a final capital good. Gross investment includes replacement of worn-out capital; net investment = gross investment - depreciation."),
("Exam check","A household buys flour to cook dinner. Is it intermediate? No: it is a final consumption good.")]),
("Three ways to measure output",[
("Circular flow","In a two-sector economy, households provide labour, land, capital and enterprise to firms. Firms pay factor incomes. Households spend on goods and services produced by firms. Real flows and money flows move in opposite directions."),
("Value added method","Gross value added at market price = value of output - intermediate consumption. Add GVA across producers to obtain GDP at market price. Value of output includes sales and change in stocks."),
("Income and expenditure methods","Domestic income (NDP at factor cost) = compensation of employees + operating surplus + mixed income. GDP at market price = household consumption + investment + government final consumption + net exports (X - M)."),
("Worked example","A farmer sells wheat for Rs 100; a mill sells flour for Rs 180; a bakery sells bread for Rs 250. If these are the only inputs and outputs, value added = 100 + 80 + 70 = Rs 250. Do not add all sales.")]),
("The aggregate conversion map",[
("Gross to net","Subtract depreciation from gross to get net. Add depreciation to net to get gross."),
("Domestic to national","National = domestic + net factor income from abroad (NFIA). NFIA = factor income received from abroad - factor income paid abroad."),
("Market price to factor cost","Factor cost = market price - net indirect taxes (NIT). NIT = indirect taxes - subsidies. National income = NNP at factor cost."),
("Worked example","GDP at market price = Rs 1,000 crore; depreciation = 80; NFIA = -20; NIT = 100. NNP at factor cost = 1,000 - 80 - 20 - 100 = Rs 800 crore."),
("Common trap","A negative NFIA is added as a negative number. Transfers, second-hand resale value and purchases of financial assets are not new production; brokerage for current services is included.")]),
("GDP, prices and quick practice",[
("Nominal and real GDP","Nominal GDP values current output at current prices. Real GDP values current output at base-year prices. GDP deflator = (nominal GDP / real GDP) x 100. Real GDP helps compare output across years."),
("Solved numerical","Nominal GDP = Rs 600 crore, real GDP = Rs 500 crore. Deflator = (600 / 500) x 100 = 120. The implicit price level is 20% above the base year."),
("GDP and welfare","GDP alone does not show income distribution, unpaid household work, environmental costs or all aspects of quality of life. Higher GDP need not mean everyone is better off."),
("Try it","GDP at market price = 900; depreciation = 50; NIT = 70; NFIA = 10. Find national income. Answer: 900 - 50 - 70 + 10 = 790. If nominal GDP is 840 and real GDP 700, deflator = 120.")])]),
("money-and-banking","Money and Banking",[
("Why do we need money?",[
("Barter problem","Barter means exchanging goods directly. It needs a double coincidence of wants: both people must want what the other offers. Money removes this problem."),
("Four functions","Medium of exchange: pay for goods. Unit of account: compare prices. Store of value: hold purchasing power for later (inflation can reduce it). Standard of deferred payment: express future payments in money."),
("Money supply","In the simple syllabus measure, money supply = currency held by the public + net demand deposits with commercial banks. It is a stock measured at a point in time. Cash in banks is not currency held by the public."),
("Worked example","Public currency Rs 500 crore and net demand deposits Rs 900 crore give money supply Rs 1,400 crore. Do not add bank vault cash to this measure.")]),
("How banks create deposits",[
("The simple model","Banks keep a required fraction of deposits as reserves and lend the rest. The loan is spent and redeposited. Repeated lending and redepositing create deposits in the banking system."),
("Formula","Deposit multiplier = 1 / reserve ratio (as a decimal). Maximum total deposits from a new initial deposit = initial deposit x multiplier. This assumes full redepositing, no cash leakage and no excess reserves."),
("Worked example","Initial deposit Rs 1,000; reserve ratio 20% = 0.20. First bank keeps Rs 200 and lends Rs 800; next keeps Rs 160 and lends Rs 640. Maximum total deposits = 1,000 / 0.20 = Rs 5,000. Additional deposits = Rs 4,000."),
("Exam check","If reserve ratio rises from 10% to 20%, the simple multiplier falls from 10 to 5. Actual bank lending is not governed by this formula alone.")]),
("Central bank and credit control",[
("Central bank roles","RBI issues banknotes (except the one-rupee note issued by the Government of India), acts as banker to government, and serves as bankers' bank. It supervises and influences credit conditions."),
("Rates","Bank rate: rate at which the central bank is prepared to rediscount eligible bills or lend under the textbook definition. Repo: banks borrow short-term funds against eligible securities under a repurchase agreement. Reverse repo: central bank absorbs liquidity through the reverse transaction."),
("Reserve requirements","CRR is the share of specified liabilities kept as cash balances with RBI. SLR is the required share held in prescribed liquid assets. Raising these requirements generally restrains bank credit."),
("Other tools","Open market operations: RBI buys securities to inject liquidity, sells to absorb it. Higher margin requirement means borrowers can borrow a smaller fraction of collateral value.")]),
("Apply the policy logic",[
("When demand is too high","In the textbook model, a tighter credit policy may use higher repo or bank rates, higher reserve ratios, sale of government securities, or a higher margin requirement. Costlier or less available credit tends to restrain spending."),
("When demand is weak","An easier credit policy may lower rates or reserve requirements, buy securities, or reduce margins. Credit conditions may ease. These are simplified directional effects, not guaranteed outcomes."),
("Quick numerical","Initial deposit Rs 2,000; reserve ratio 25%. Multiplier = 1 / 0.25 = 4. Total deposits = Rs 8,000; additional deposits = Rs 6,000."),
("Self-test","Which function compares the prices of two books? Unit of account. Does buying securities inject or absorb liquidity? Inject. Is money supply stock or flow? Stock.")])]),
("determination-of-income-and-employment","Determination of Income and Employment",[
("Aggregate demand and saving",[
("Simple two-sector model","Aggregate demand (AD) means planned spending. In the two-sector model AD = C + I, where C is consumption and I is planned investment. Income Y is split into consumption and saving: Y = C + S."),
("Consumption function","C = a + bY. Here a is autonomous consumption and b is marginal propensity to consume (MPC). S = -a + (1-b)Y. MPC = change in C / change in Y; MPS = change in S / change in Y."),
("Average propensities","APC = C/Y and APS = S/Y, for nonzero income. APC + APS = 1 and MPC + MPS = 1. Average measures use totals; marginal measures use changes."),
("Worked example","Y = 500, C = 400. S = 100; APC = 0.8; APS = 0.2. If Y later increases by 100 and C by 75, MPC = 0.75 and MPS = 0.25.")]),
("Equilibrium output",[
("When is output in balance?","Equilibrium occurs when planned AD equals output Y. Equivalently, planned saving equals planned investment in this simple two-sector model. If AD is above output, stocks fall unexpectedly and firms tend to raise output."),
("If spending is too low","If AD is below output, inventories rise unexpectedly and firms tend to cut output. Planned equality is distinct from the accounting identity between actual saving and actual investment."),
("Solved equation","C = 100 + 0.8Y; I = 60. Y = C + I, so Y = 160 + 0.8Y. Then 0.2Y = 160 and equilibrium income = 800. Check: C = 740, S = 60 = I."),
("Diagram guide","On a graph place income/output on the horizontal axis and planned expenditure on the vertical axis. Draw a 45-degree line (Y = AD) and an upward-sloping AD line with slope MPC below 1. Their intersection is equilibrium.")]),
("The investment multiplier",[
("What does it mean?","New investment creates income for someone. They spend a part of this income, creating more income for someone else. The process repeats, with spending becoming smaller in each round."),
("Formula","Multiplier k = 1 / (1 - MPC) = 1 / MPS, in the simple fixed-price model. Change in equilibrium income = k x change in autonomous investment."),
("Worked example","MPC = 0.75. MPS = 0.25; k = 4. If investment rises by Rs 50 crore, income rises by Rs 200 crore. First rounds: 50, 37.5, 28.125 ..."),
("Common trap","A high MPC means a larger multiplier, not a smaller one. Do not use APC in the multiplier formula. The model assumes constant prices and unused capacity.")]),
("Employment and demand gaps",[
("Full employment","At full employment all people willing and able to work at prevailing wages can find work; frictional unemployment may remain. Involuntary unemployment means people willing to work at prevailing wages cannot find work."),
("Excess demand","Planned demand at full-employment output exceeds the amount needed to buy that output. This creates inflationary pressure. Corrective measures: reduce government spending, raise taxes, or tighten credit."),
("Deficient demand","Planned demand at full-employment output falls short. Firms may produce below capacity, creating involuntary unemployment. Measures: raise government spending, reduce taxes, or ease credit."),
("Try it","C = 40 + 0.6Y; I = 80. Equilibrium: 0.4Y = 120, so Y = 300. Multiplier = 2.5. A rise in investment of 20 raises equilibrium income by 50.")])]),
("government-budget-and-the-economy","Government Budget and the Economy",[
("What a budget tells us",[
("Meaning","A government budget is an annual statement of estimated receipts and estimated expenditure for a financial year."),
("Objectives","Allocation: provide public services and correct market failures. Redistribution: reduce inequality through taxes and transfers. Stabilisation: respond to unemployment or inflation. A budget also supports development and public enterprise management."),
("Types of budget","Balanced: estimated receipts equal expenditure. Surplus: receipts exceed expenditure. Deficit: expenditure exceeds receipts. For fiscal deficit, receipts are specifically measured excluding borrowings."),
("Think like a government","Building a public school can improve allocation; progressive taxation and scholarships can support redistribution; raising spending during a downturn can support stabilisation.")]),
("Classify receipts",[
("Revenue receipts","Receipts that neither create liabilities nor reduce assets. Examples: taxes, fees, fines, interest received and dividends received."),
("Capital receipts","Receipts that create liabilities or reduce assets. Borrowing creates a liability. Recovery of loans and disinvestment reduce financial assets. These are capital receipts."),
("Tax and non-tax revenue","Income tax and GST are tax receipts. Fees and dividends are non-tax receipts. Borrowing is not revenue."),
("Quick test","Government receives Rs 40 from tax, Rs 5 in fees and Rs 10 from loan recovery. Revenue receipts = 45; non-debt capital receipts = 10.")]),
("Classify expenditure",[
("Revenue expenditure","Expenditure that neither creates assets nor reduces liabilities for the government. Examples: salaries, interest payments, pensions and routine maintenance."),
("Capital expenditure","Spending that creates assets or reduces liabilities. Examples: constructing a road, buying equipment, lending to another government and repayment of loan principal."),
("Interest vs principal","Interest is revenue expenditure. Repaying principal is capital expenditure because it reduces a liability. Grants for asset creation by another body can be classified as revenue expenditure for the grant-giving government."),
("Exam tip","Do not classify an item simply because it is expensive or useful for years. Ask whether it creates an asset or reduces a liability for the government.")]),
("Three important deficits",[
("Revenue deficit","Revenue deficit = revenue expenditure - revenue receipts. It shows the shortfall in revenue receipts relative to revenue spending."),
("Fiscal and primary deficit","Fiscal deficit = total expenditure - (revenue receipts + non-debt capital receipts). It measures borrowing and other financing needs. Primary deficit = fiscal deficit - interest payments."),
("Worked example","Revenue expenditure 500, capital expenditure 150, revenue receipts 420, loan recovery 30, interest 60 (all Rs crore). Revenue deficit = 80; fiscal deficit = 650 - 450 = 200; primary deficit = 140."),
("Self-test","If fiscal deficit is 120 and interest payments are 50, primary deficit is 70. Is loan recovery a revenue receipt? No. Is road construction capital expenditure? Yes.")])]),
("balance-of-payments","Balance of Payments and Foreign Exchange",[
("Transactions with the world",[
("Meaning","Balance of payments (BoP) is a systematic record of economic transactions between residents of a country and the rest of the world during a period. Residents are defined by economic interest, not merely citizenship."),
("Current account","Records trade in goods and services, income flows and current transfers. An export is a credit; an import is a debit. Remittances from abroad received by residents are current transfers."),
("Capital account (school convention)","Records financial flows such as foreign investment, borrowing and transactions in reserve assets, as grouped in the school-level framework. An inflow of foreign borrowing is generally a credit. International statistical manuals separate capital and financial accounts."),
("Balance of trade","Balance of trade = exports of goods - imports of goods. It is narrower than the current account because services, income and transfers are excluded.")]),
("Surplus, deficit and financing",[
("Autonomous transactions","Transactions undertaken for economic motives other than balancing the BoP are autonomous. Accommodating transactions finance an imbalance, for example using official reserves."),
("Accounting vs economic imbalance","The complete BoP balances in accounting terms when financing and statistical discrepancies are included. A deficit or surplus can refer to autonomous transactions before accommodating financing."),
("Worked example","Goods exports = 100, goods imports = 130, net services = 20, net income = -5, net transfers = 10. Current account balance = 100 - 130 + 20 - 5 + 10 = -5."),
("Exam trap","A trade deficit need not mean a current account deficit. Positive net service receipts or transfers may offset a goods trade deficit.")]),
("Foreign exchange: price of a currency",[
("Exchange rate","An exchange rate is the price of one currency expressed in another. If US$1 = Rs 80, one dollar costs 80 rupees. If it becomes Rs 84, the rupee has depreciated against the dollar in a flexible system."),
("Demand and supply","Demand for dollars arises from imports, foreign trips and outward investments. Supply arises from exports, foreign tourist spending and foreign investment inflows. In a flexible market, the exchange rate is set where demand equals supply."),
("Diagram guide","Put rupees per dollar on the vertical axis and dollars on the horizontal axis. Demand slopes down and supply generally slopes up in the simple model. Their intersection gives equilibrium."),
("Example","A rise in demand for dollars, with supply unchanged, tends to raise Rs per dollar; the rupee depreciates. A rise in dollar supply tends to lower Rs per dollar; the rupee appreciates.")]),
("Exchange-rate systems",[
("Fixed exchange rate","Authorities maintain a chosen parity or narrow band, generally using intervention and policy. Advantage: exchange certainty. Disadvantage: reserve requirements and less monetary flexibility. Official downward adjustment is devaluation; upward is revaluation."),
("Flexible exchange rate","Market forces largely determine the rate. Advantages: adjustment to changing demand and supply, more monetary flexibility. Disadvantages: volatility and uncertainty."),
("Managed floating","The rate is largely market-determined but the central bank may intervene to limit disorderly movements. This is between a pure float and a strictly fixed rate."),
("Self-test","At Rs 80 per dollar, US$50 costs Rs 4,000. At Rs 84 it costs Rs 4,200. Has the rupee appreciated? No, it has depreciated. A foreign tourist spending in India increases dollar supply in the simple model.")])])
]
W,H=A4
navy=HexColor('#18332F'); teal=HexColor('#087C70'); ink=HexColor('#20302D'); muted=HexColor('#596B65'); paper=HexColor('#F7FAF7'); border=HexColor('#D8E6DD'); gold=HexColor('#C18932')
for i,(slug,title,pages) in enumerate(chapters,1):
    f=OUT/f'unit-{i:02d}-{slug}.pdf'
    c=canvas.Canvas(str(f),pagesize=A4,pageCompression=1)
    c.setTitle(f'{title} | CBSE Class 12 Macroeconomics')
    c.setAuthor('Smit Sir Commerce')
    for n,(heading,blocks) in enumerate(pages,1):
        c.setFillColor(paper);c.rect(0,0,W,H,fill=1,stroke=0)
        c.setFillColor(navy);c.rect(0,H-126,W,126,fill=1,stroke=0)
        c.setFillColor(HexColor('#C8E4DA'));c.setFont('Helvetica-Bold',10);c.drawString(42,H-32,'SMIT SIR COMMERCE  /  CLASS 12 ECONOMICS')
        c.setFillColor(HexColor('#FFFFFF'));c.setFont('Helvetica-Bold',19)
        for j,line in enumerate(simpleSplit(title,'Helvetica-Bold',19,W-84)):c.drawString(42,H-62-j*23,line)
        c.setFillColor(HexColor('#C8E4DA'));c.setFont('Helvetica',10);c.drawString(42,H-109,f'CBSE 2026-27  |  MACROECONOMICS UNIT {i}  |  FREE REVISION NOTES')
        y=H-157
        c.setFillColor(teal);c.setFont('Helvetica-Bold',20);c.drawString(42,y,heading);y-=25
        for label,body in blocks:
            lines=simpleSplit(body,'Helvetica',14,W-110)
            hh=40+len(lines)*19
            assert y-hh>58,(slug,n,label,y,hh)
            c.setFillColor(HexColor('#FFFFFF'));c.setStrokeColor(border);c.roundRect(42,y-hh,W-84,hh,8,fill=1,stroke=1)
            c.setFillColor(gold if any(k in label.lower() for k in ['example','test','trap','try','check','numerical']) else teal)
            c.rect(42,y-hh+8,4,hh-16,fill=1,stroke=0)
            c.setFont('Helvetica-Bold',13);c.drawString(56,y-20,label)
            c.setFont('Helvetica',14);c.setFillColor(ink)
            for j,line in enumerate(lines):c.drawString(56,y-39-j*19,line)
            y-=hh+10
        # Two diagrams drawn to match the concepts, with labeled axes and intersections.
        if (i,n) in [(3,2),(5,3)] and y > 208:
            x0=108; y0=83; w=320; h=min(100,y-115)
            c.setStrokeColor(navy);c.setLineWidth(1.2);c.line(x0,y0,x0+w,y0);c.line(x0,y0,x0,y0+h)
            c.setFont('Helvetica',10);c.setFillColor(ink)
            if i==3:
                c.drawString(x0+5,y0+h+4,'Planned spending')
                c.drawRightString(x0+w,y0-15,'Income / output')
                c.setStrokeColor(muted);c.line(x0,y0,x0+205,y0+h)
                c.setStrokeColor(teal);c.setLineWidth(2);c.line(x0,y0+h*.35,x0+275,y0+h*.76)
                xx=x0+205*h*.35/(h-205*h*.41/275); yy=y0+(xx-x0)*h/205
                c.setFillColor(teal);c.circle(xx,yy,3,fill=1,stroke=0);c.drawString(xx+7,yy+4,'E')
                c.setFillColor(ink);c.drawString(x0+207,y0+h-3,'Y = AD');c.drawString(x0+276,y0+h*.76,'AD')
            else:
                c.drawString(x0+5,y0+h+4,'Rs per US dollar')
                c.drawRightString(x0+w,y0-15,'Quantity of dollars')
                c.setLineWidth(2);c.setStrokeColor(teal);c.line(x0+40,y0+h*.9,x0+270,y0+h*.1)
                c.setStrokeColor(gold);c.line(x0+40,y0+h*.1,x0+270,y0+h*.9)
                c.setFillColor(navy);c.circle(x0+155,y0+h*.5,3,stroke=0,fill=1);c.drawString(x0+162,y0+h*.5+5,'E')
                c.setFillColor(teal);c.drawString(x0+275,y0+h*.1,'D');c.setFillColor(gold);c.drawString(x0+275,y0+h*.9,'S')
        c.setStrokeColor(border);c.line(42,48,W-42,48)
        c.setFont('Helvetica',9);c.setFillColor(muted);c.drawString(42,32,'smitsircommerce.in  |  Original notes; use with the official syllabus and textbook.')
        c.drawRightString(W-42,32,f'{n} / {len(pages)}');c.setFont('Helvetica',8);c.drawString(42,20,'Syllabus: CBSE Economics (030), 2026-27, pp. 6-7');c.linkURL('https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart2/Economics_SecP2_2026-27.pdf',(42,17,290,29))
        c.linkURL('https://www.smitsircommerce.in/cbse/class-12/macroeconomics-notes',(42,25,144,43))
        c.showPage()
    c.save()
    print(f.name,len(pages),f.stat().st_size)
