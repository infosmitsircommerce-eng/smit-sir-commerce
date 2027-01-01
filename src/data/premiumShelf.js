import { bst11Books, bst11WarmUps } from './bst11PremiumBooks.js';
import { microBooks, MICRO_DEMO } from './microPremiumBooks.js';
import { cbse12BusinessStudiesPremiumMaterials } from './cbse12BusinessStudiesPremium.js';
import { PREMIUM_MEGA_PACK } from './premiumMegaPack.js';

export const chapterPrice = 299;
export const collectionPrice = PREMIUM_MEGA_PACK.price;
export const subjects = { micro: 'Class 11 · Microeconomics', bst: 'Class 12 · Business Studies', bst11: 'Class 11 · Business Studies' };

// Original warm-ups for the catalogue. These do not embed private PDF pages.
const warmUps = {
  bst11: bst11WarmUps,
  micro: [
    ['A free lunch takes your whole break. What did it cost?', 'If playing cricket was your next best use of that break, the missed game is your opportunity cost.'],
    ['A bakery can bake bread or cakes in its one oven. Which problem comes first?', 'What to produce, and how much of each. The oven time is scarce, so every batch uses time another batch could have used.'],
    ['One more samosa gives you 12 units of satisfaction for ₹20. Tea gives 9 for ₹10. Which gives more per rupee?', 'Tea gives 0.9 units per rupee. The samosa gives 0.6. Compare the extra satisfaction per rupee, assuming you can buy either.'],
    ['Can two different snack combinations leave you equally happy?', 'Yes. Each point on the same indifference curve represents a different bundle with the same level of satisfaction.'],
    ['If a sandwich gets cheaper, does the demand curve shift?', 'Keep everything else fixed. A lower price moves you down the same curve. The quantity demanded rises. A change in income could shift the whole curve.'],
    ['A café cuts prices by 10%. Orders rise by 20%. Is demand elastic?', 'Yes. Divide 20% by 10%. The elasticity magnitude is 2, so quantity responds more than proportionately to price.'],
    ['A third helper raises output from 48 to 60 sandwiches. What is the marginal product?', '12 sandwiches. Subtract the old total from the new total, with the kitchen and other inputs unchanged.'],
    ['A stall pays ₹600 rent even on a day it sells nothing. What kind of cost is this?', 'A fixed cost in the short run. The rent stays the same even at zero output.'],
    ['You sell 12 notebooks at ₹40 each. What is total revenue?', '12 × ₹40 = ₹480. This measures sales receipts. You still need to deduct costs to calculate profit.'],
    ['The next unit earns ₹50 and costs ₹38 extra. Would it add to profit?', 'Yes, by ₹12. At an interior equilibrium, marginal revenue equals marginal cost and marginal cost crosses marginal revenue from below.'],
    ['The price of flour rises. What happens to the supply of bread?', 'Higher production cost reduces supply at a given price. The bread supply curve shifts left, other things equal.'],
    ['Why can one small farmer rarely set the market price in perfect competition?', 'Many sellers offer identical goods. A buyer can easily switch if one farmer charges more than the market price.'],
    ['At ₹30, students want 80 sandwiches but the canteen offers 50. What happens?', 'Excess demand is 30 sandwiches. This puts upward pressure on price until quantity demanded equals quantity supplied.'],
  ],
  bst: [
    ['The canteen delivers all 400 idlis on time but wastes half the batter. Was it effective?', 'Yes, it met the target. It was inefficient because it used more resources than necessary.'],
    ['Two bosses give one worker conflicting orders. Which principle is at risk?', 'Unity of command. An employee should receive orders from one superior to avoid confusion and divided responsibility.'],
    ['A new municipal rule changes how a shop can operate. Which dimension is this?', 'The legal environment. A binding rule changes what the business is allowed or required to do.'],
    ['The stall wants to sell 200 drinks at the school fair. What planning step is this?', 'Setting an objective. A measurable target helps the team plan stock, staffing and prices.'],
    ['You are responsible for buying supplies but cannot approve spending. What is missing?', 'Authority. Responsibility for a task needs enough decision-making power to carry it out.'],
    ['An experienced employee must learn to use a new machine. Which staffing activity helps?', 'Training. It builds the specific skills needed to do the current job.'],
    ['A team earns a cash bonus for meeting its target. Which part of directing is at work?', 'Motivation. The bonus is a financial incentive that encourages employees to work towards the target.'],
    ['The target is 500 packs and the team makes 460. What is the deviation?', 'Output is 40 packs below standard. The manager should investigate significant gaps and take corrective action.'],
    ['A company needs ₹8 lakh. Should it borrow or issue shares? What decision is this?', 'A financing decision. The business must weigh the cost and risk of debt against the effect of issuing equity on ownership.'],
    ['Ira sells shares she already owns to another investor. Which market is this?', 'The secondary market. Existing securities change hands, so the sale proceeds go to the seller.'],
    ['A mango drink is sold in the school canteen and at local shops. Which part of the marketing mix is this?', 'Place. These distribution choices decide where and how the product reaches customers.'],
    ['A new kettle has exposed wiring. Which consumer right matters first?', 'The right to safety. A consumer should be protected against goods that endanger life or property.'],
  ],
};
function build(subject, source) {
  return source.map(c => {
    const n = c.chapter ?? c.chapterNumber;
    const id = subject + '-' + n;
    const [question, answer] = warmUps[subject][n-1];
    return { id, subject, n, title: c.title, pages: c.pages, question, answer,
      cover: '/bookshelf/' + id + '.webp', demo: id === 'micro-1' ? MICRO_DEMO : c.demoPdf };
  });
}
export const shelf = [...build('micro', microBooks), ...build('bst', cbse12BusinessStudiesPremiumMaterials), ...build('bst11', bst11Books)];
export const demos = shelf.filter(b => b.demo);
export const totalPages = shelf.reduce((n,b) => n + b.pages, 0);
