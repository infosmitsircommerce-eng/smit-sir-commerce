// Companion cases for the English-medium GSEB Class 11 Business Administration chapters.
const cases = {
  'ba11-01': {
    title: 'Is one sale a business?',
    situation: 'Riya sells her used bicycle for ₹2,400. Next door, a dealer buys used cycles, repairs them and offers them for sale every week. Both receive money. Which activity has the characteristics of a business?',
    answer: 'Start with regularity and purpose. Riya disposed of a personal possession once. The dealer repeatedly buys goods to resell with the aim of earning profit. A particular cycle may sell at a loss, but that does not change the purpose of the activity.',
  },
  'ba11-02': {
    title: 'Why store a crop after harvest?',
    situation: 'A farmer has 100 bags of grain in October. A merchant will buy 30 now and the rest over the winter. Which business service makes the later sales possible?',
    answer: 'Warehousing keeps the remaining 70 bags available between harvest and sale. It creates time utility. When a truck delivers the stored grain to a buyer in another town, transport creates place utility. Identify the service by asking which gap it closes.',
  },
  'ba11-03': {
    title: 'Interest on an overdraft',
    situation: 'A shop has no money left in its current account. Its bank has approved an overdraft limit of ₹40,000. The shop draws ₹12,000 for one month. What amount has it borrowed?',
    answer: 'The limit is permission to draw up to ₹40,000. The actual borrowing is ₹12,000, leaving ₹28,000 of the limit unused. With simple interest at an assumed 12% per year and no other charges, one month costs ₹12,000 × 12% × 1/12 = ₹120.',
  },
  'ba11-04': {
    title: 'Find the break in communication',
    situation: 'A buyer emails an order for 12 cartons. A blurred scan looks like 72. Before packing anything, the seller replies with the quantity and asks the buyer to confirm. Which part of communication prevents an expensive mistake?',
    answer: 'The buyer is the sender, the order is the message and email is the channel. The unclear image interferes with decoding. The seller’s reply supplies feedback, allowing the buyer to correct the quantity before dispatch.',
  },
  'ba11-05': {
    title: 'Who bears the loss?',
    situation: 'One person owns a stationery shop, supplies its capital and takes every decision. The shop owes ₹50,000 to a supplier and has business assets of ₹35,000. What does unlimited liability mean here?',
    answer: 'The sole proprietor and the business are not separate for liability. Selling all ₹35,000 of business assets would still leave ₹15,000 unpaid. The proprietor may have to meet that balance out of personal assets. The example explains why full control comes with personal risk.',
  },
  'ba11-06': {
    title: 'Does a company end when an owner leaves?',
    situation: 'A shareholder transfers all her shares in a company to another investor. The company owns a delivery van. Does the van now belong personally to the new shareholder?',
    answer: 'The shares change hands. The company continues to own the van in its own name because it has a legal identity separate from its members. The company can continue operating after its membership changes. This illustrates perpetual succession.',
  },
  'ba11-07': {
    title: 'Classify the enterprise by ownership',
    situation: 'A government-owned enterprise and a privately owned firm both sell the same product at market prices. Can you identify the public-sector enterprise just by comparing their prices?',
    answer: 'Check ownership and control first. A government-owned enterprise can charge a market price and earn a surplus. A privately owned firm can offer a low price. Pricing alone does not establish which sector owns either business.',
  },
  'ba11-08': {
    title: 'Stock today, payment next month',
    situation: 'A wholesaler supplies ₹18,000 of exercise books to a retailer and allows payment after 30 days. No bank transfers money to the retailer. How has the purchase been financed?',
    answer: 'The wholesaler grants trade credit. The retailer receives stock immediately and owes ₹18,000 to the supplier. It can sell some books before payment falls due. The short payment period suits an inventory purchase. It would leave little time to recover the cost of a long-lived factory building.',
  },
  'ba11-09': {
    title: 'Follow a notebook through internal trade',
    situation: 'A distributor buys 600 notebooks from a manufacturer in Ahmedabad, divides the lot among six shops in Mehsana, and each shop sells single notebooks to students. Which transactions are wholesale and retail?',
    answer: 'The distributor buys in bulk and sells to retailers for resale. That is wholesale trade. The shops sell to final consumers, which is retail trade. The town boundary does not make the transaction international. Both ends of the trade are within India.',
  },
  'ba11-10': {
    title: 'One shipment, two descriptions',
    situation: 'A business in India sends embroidered bags to a buyer in Kenya. In a second transaction, it buys a sewing machine from Japan. How should its accounts team describe the direction of each trade?',
    answer: 'Use the Indian business as the reference point. Bags leave India for a foreign buyer, so the first transaction is an export from India. The machine enters India from a foreign seller, so the second is an import into India. From the Kenyan buyer’s viewpoint the bags are an import.',
  },
  'ba11-11': {
    title: 'Who bears the cost of production?',
    situation: 'A workshop can lower its private cleaning cost by discharging dirty water beside a village. Families downstream then pay to clean their water. Whose interests should the business consider?',
    answer: 'The families are affected by production even though they never bought the product. Social responsibility includes considering the community and the environment. Treating the wastewater addresses the harm at its source. A donation to a school would serve a different purpose and would leave the water problem unresolved.',
  },
};

export const earlierBusinessNotesPath = '/school-resource/gseb/class-11/business-administration/ch-1-nature-purpose-and-scope-of-business-gseb-class-11';
const earlierCase = {
  title: 'Which activity is industry, and which is trade?',
  situation: 'A Mehsana workshop turns wood into desks, a dealer buys ten desks for resale and a carrier delivers them to a school. Classify each activity using what the person actually does.',
  answer: 'The workshop changes raw material into a finished product, so its activity is manufacturing industry. The dealer buys and resells the desks, which is trade. The carrier moves goods to the buyer and provides transport, an auxiliary to trade. Trade and its auxiliaries together form commerce.',
};

export function gsebBusinessCase(path, notebookId) {
  return path === earlierBusinessNotesPath ? earlierCase : cases[notebookId];
}
