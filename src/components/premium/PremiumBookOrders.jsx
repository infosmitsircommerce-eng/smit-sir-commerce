import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { shelf } from '../../data/premiumShelf';

export default function PremiumBookOrders({ userId, open, revision, library = false }) {
  const [orders, setOrders] = useState([]);
  const [failed, setFailed] = useState(false);
  const [loading, setLoading] = useState(true);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    setOrders([]);
    setFailed(false);
    setLoading(true);
    if (!userId) return;
    let current = true;
    supabase.from('premiumbook_orders').select('id,item,status,amount_inr').eq('student_id',userId)
      .in('status',['pending','approved','rejected']).order('created_at',{ascending:false}).then(({data,error}) => {
        if (!current) return;
        setLoading(false);
        if (error) setFailed(true);
        else setOrders(data || []);
      }).catch(() => { if (current) { setFailed(true); setLoading(false); } });
    return () => { current = false; };
  }, [userId, revision, attempt]);
  if (!userId) return null;
  if (loading) return library ? <p role="status" className="mt-6">Checking PremiumBooks orders…</p> : null;
  if (library) return <section className="card-paper mt-7 p-5 sm:p-7" aria-label="PremiumBooks orders">
    <h2 className="text-2xl font-black">PremiumBooks · PhonePe</h2>
    {failed ? <p role="alert" className="mt-3">We couldn’t check your orders. Use Refresh before making another payment.</p>
    : !orders.length ? <p className="mt-3">No submitted orders found for this account. If you paid, reopen the same chapter or collection to submit your reference. Don’t pay twice.</p>
    : orders.map(order => <article key={order.id} className="border-b py-4 flex flex-wrap justify-between items-center gap-3">
      <div className="min-w-0"><strong>{order.item === 'collection' ? 'Complete PremiumBooks collection' : shelf.find(b=>b.id===order.item)?.title || 'Chapter order'}</strong>
        <p>₹{order.amount_inr} · {{pending:'Waiting for payment verification. Please don’t pay again.',approved:'Verified and ready to download.',rejected:'Reference rejected. Contact Smit Sir if you paid.'}[order.status]}</p></div>
      {order.status !== 'rejected' && <button className="btn-primary" onClick={()=>open(order.item)}>{order.status==='approved'?'Open downloads':'Check payment status'}</button>}
    </article>)}
    <div className="flex flex-wrap gap-4 mt-4 font-semibold"><a className="underline" href="/premium#chapters">Find my chapter</a>
      <a href="https://wa.me/916353709585?text=Hello%20Smit%20Sir%2C%20please%20help%20me%20check%20a%20PremiumBooks%20order." target="_blank" rel="noopener noreferrer" className="underline">Get order help</a></div>
  </section>;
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
