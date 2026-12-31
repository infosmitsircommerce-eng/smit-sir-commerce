import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { shelf } from '../../data/premiumShelf';

export default function PremiumBookOrders({ userId, open, revision }) {
  const [orders, setOrders] = useState([]);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    setOrders([]);
    setFailed(false);
    if (!userId) return;
    let current = true;
    supabase.from('premiumbook_orders').select('id,item,status,amount_inr').eq('student_id',userId)
      .in('status',['pending','approved','rejected']).order('created_at',{ascending:false}).then(({data,error}) => {
        if (!current) return;
        if (error) setFailed(true);
        else setOrders(data || []);
      }).catch(() => { if (current) setFailed(true); });
    return () => { current = false; };
  }, [userId, revision, attempt]);
  if (!userId) return null;
  if (failed) return <section className="pb-shell pb-orders" role="status">
    Your orders didn’t load. If you paid, check your order before paying again.{' '}
    <button className="pb-link" onClick={() => setAttempt(v => v+1)}>Reload orders</button>
  </section>;
  if (!orders.length) return null;
  return <section className="pb-shell pb-orders" aria-label="My PremiumBooks orders"><h2>Your PremiumBooks</h2>
    {orders.map(order => <article key={order.id}>
      <div><strong>{order.item === 'collection' ? 'The complete collection' : shelf.find(book=>book.id===order.item)?.title}</strong>
      <p>₹{order.amount_inr} · {{approved:'Ready to download',pending:'Awaiting payment verification',rejected:'Reference rejected. Contact Smit Sir if you paid.'}[order.status]}</p></div>
      {order.status !== 'rejected' && <button className="pb-link" onClick={()=>open(order.item)}>{order.status === 'approved' ? 'Open downloads' : 'View order'}</button>}
    </article>)}</section>;
}
