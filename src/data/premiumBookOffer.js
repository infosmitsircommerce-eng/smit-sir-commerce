export const offerEnds = Date.parse('2027-01-11T00:00:00+05:30');
export function bookPrices(now = Date.now()) {
  const onOffer = now < offerEnds;
  return { onOffer, chapter: onOffer ? 299 : 854, collection: onOffer ? 999 : 3223 };
}
