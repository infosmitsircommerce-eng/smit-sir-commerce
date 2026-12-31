import { SUPABASE_URL, SUPABASE_ANON_KEY } from './_purchase-utils.js';

export async function ownsPremiumBook(authorization, item) {
  const response = await fetch(SUPABASE_URL + '/rest/v1/rpc/owns_premiumbook', {
    method: 'POST',
    headers: { apikey: SUPABASE_ANON_KEY, Authorization: authorization, 'Content-Type': 'application/json' },
    body: JSON.stringify({ p_item: item }),
    cache: 'no-store',
  });
  return response.ok && (await response.json()) === true;
}
