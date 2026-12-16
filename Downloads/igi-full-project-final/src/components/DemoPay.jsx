import {useState} from 'react';
import {motion} from 'framer-motion';
// Preview only. Shown when no Razorpay key is set. No money moves.
export default function DemoPay({amount,onDone,onClose}){
  const [m,setM]=useState('upi'),[busy,setBusy]=useState(false);
  const go=()=>{setBusy(true);setTimeout(()=>onDone('test_'+Date.now().toString(36)),1200)};
  return <div className="fixed inset-0 z-[60] grid place-items-center bg-ink/60 p-4" role="dialog" aria-modal="true" aria-label="Test payment">
    <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} className="w-full max-w-sm rounded-3xl bg-card p-6">
      <p className="rounded-lg bg-sun/50 px-3 py-2 text-sm font-bold">Test mode. No money is taken.</p>
      <h2 className="mt-4 text-2xl font-semibold">Pay ₹{amount}</h2>
      <div className="mt-4 grid grid-cols-3 gap-2">{[['upi','UPI'],['card','Card'],['wallet','Apps']].map(([k,n])=><button key={k} aria-pressed={m===k} onClick={()=>setM(k)} className={`rounded-xl border py-2 text-sm font-bold ${m===k?'bg-brand text-card border-brand':'border-ink/15'}`}>{n}</button>)}</div>
      <div className="mt-4 space-y-3">{m==='upi'&&<input aria-label="UPI ID" placeholder="yourname@upi" className="field"/>}
        {m==='card'&&<><input aria-label="Card number" placeholder="Card number" className="field"/><div className="grid grid-cols-2 gap-3"><input aria-label="Expiry" placeholder="MM / YY" className="field"/><input aria-label="CVV" placeholder="CVV" className="field"/></div></>}
        {m==='wallet'&&['Google Pay','PhonePe'].map(a=><div key={a} className="rounded-xl border border-ink/15 px-4 py-3 font-bold">{a}</div>)}</div>
      <button onClick={go} disabled={busy} className="btn mt-5 w-full disabled:opacity-60">{busy?'Please wait…':`Pay ₹${amount}`}</button>
      <button onClick={onClose} className="mt-3 w-full text-sm text-mist">Cancel</button></motion.div></div>;
}
