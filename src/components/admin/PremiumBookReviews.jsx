import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { shelf } from '../../data/premiumShelf';

export default function PremiumBookReviews({ studentName }) {
  const [orders, setOrders] = useState([]);
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  async function refresh() {
    const { data, error } = await supabase.from('premiumbook_orders').select('id,student_id,item,reference,amount_inr').eq('status','pending').order('submitted_at').limit(100);
    if (error) setMessage('PremiumBooks orders could not load.');
    else setOrders(data);
  }
  useEffect(() => { void refresh(); }, []);
  async function review(order, approve) {
    if (busy || !window.confirm(approve ? 'Verify that ₹' + order.amount_inr + ' was credited to PhonePe with reference ' + order.reference + ' and has not been used for another purchase. Approve this book order?' : 'Reject this payment reference?')) return;
    setBusy(true);
    try {
      const { error } = await supabase.rpc('review_premiumbook_order', { p_id: order.id, p_approve: approve });
      setMessage(error?.message || (approve ? 'Approved. The student can download the purchased books.' : 'Reference rejected.'));
      await refresh();
    } finally { setBusy(false); }
  }
  return <section className="card-paper p-6 mt-6"><h2>PremiumBooks · PhonePe orders</h2>
    <p>Match the amount and UPI reference with your received payments before approving.</p>
    <button className="btn-secondary my-3" onClick={refresh}>Refresh pending orders</button>
    <p role="status">{message}</p>
    {orders.length === 0 ? <p>No references awaiting verification.</p> : orders.map(order => <article key={order.id} className="border-t py-4">
      <strong>{order.item === 'collection' ? 'Full collection' : shelf.find(b => b.id === order.item)?.title} · ₹{order.amount_inr}</strong>
      <p>{studentName(order.student_id)} · UPI reference {order.reference}</p>
      <button className="btn-primary mr-2" disabled={busy} onClick={() => review(order,true)}>Verify and unlock</button>
      <button className="btn-secondary" disabled={busy} onClick={() => review(order,false)}>Reject reference</button>
    </article>)}</section>;
}
