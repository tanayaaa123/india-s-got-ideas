import {useEffect,useState} from 'react';
import {useParams,Link} from 'react-router-dom';
import {post,fail} from '../lib/pay';
import SlotPicker,{nice} from '../components/SlotPicker';
export default function Manage(){
  const {token}=useParams(),[b,setB]=useState(null),[err,setErr]=useState(''),[mode,setMode]=useState(''),[pick,setPick]=useState({date:'',slot:''}),[busy,setBusy]=useState(false),[note,setNote]=useState(''),[nonce,setNonce]=useState(0);
  useEffect(()=>{fetch(`/api/booking?token=${token}`).then(async r=>{if(!r.ok)throw await fail(r,'We could not find this booking.');return r.json()}).then(x=>{setB(x);setPick({date:x.date,slot:''})}).catch(e=>setErr(e.message))},[token]);
  const act=async body=>{setBusy(true);setErr('');try{const r=await post('/api/booking',{token,...body});if(!r.ok){const e=await fail(r,'Something went wrong. Please try again.');e.status=r.status;throw e}
      const x=await r.json();setB(x);setMode('');setNote(x.status==='cancelled'?(x.refund==='done'?`Your booking is cancelled. Your ₹${x.price} refund has started and takes 5 to 7 working days.`:x.refund==='failed'?`Your booking is cancelled. We will refund your ₹${x.price} by hand soon.`:'Your booking is cancelled.'):'Done. Your call has a new time.')}
    catch(e){setErr(e.message);if(e.status===409){setPick({...pick,slot:''});setNonce(n=>n+1)}}setBusy(false)};
  if(!b)return <section className="wrap max-w-xl py-14"><h1 className="text-4xl font-bold">{err?'Booking not found':'Loading…'}</h1>{err&&<><p className="mt-3 text-mist">{err}</p><Link to="/pricing" className="btn mt-6">See pricing</Link></>}</section>;
  const off=b.status==='cancelled';
  return <section className="wrap max-w-xl py-10"><h1 className="text-4xl font-bold">Your booking</h1>
    <div className="mt-6 rounded-3xl bg-card border border-ink/10 p-7"><p className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${off?'bg-coral/20':'bg-mint'}`}>{off?'Cancelled':'Confirmed'}</p>
      <p className="mt-4 text-sm text-mist">{b.title}, for {b.name}</p><p className={`mt-1 font-d text-2xl font-semibold ${off?'line-through opacity-60':''}`}>{nice(b.date)}, {b.slot}</p></div>
    {note&&<p role="status" className="mt-5 rounded-xl bg-mint p-4 font-bold">{note}</p>}
    {err&&<p role="alert" className="mt-5 text-coral font-bold">{err}</p>}
    {!off&&!b.canChange&&<p className="mt-5 text-mist">Changes are allowed up to {b.hours} hours before the call. Please contact us for help.</p>}
    {!off&&b.canChange&&!mode&&<div className="mt-6 flex flex-wrap gap-3"><button className="btn" onClick={()=>setMode('time')}>Change the time</button><button className="btn !bg-card !text-ink border border-ink/15" onClick={()=>setMode('cancel')}>Cancel booking</button></div>}
    {mode==='time'&&<div className="mt-6"><SlotPicker date={pick.date} slot={pick.slot} nonce={nonce} onChange={setPick}/><div className="mt-5 flex gap-3"><button disabled={!pick.slot||busy} className="btn disabled:opacity-50" onClick={()=>act({action:'reschedule',...pick})}>{busy?'Saving…':'Save new time'}</button><button className="text-mist font-bold" onClick={()=>setMode('')}>Back</button></div></div>}
    {mode==='cancel'&&<div className="mt-6 rounded-2xl bg-card border border-ink/10 p-6"><p className="font-bold">Cancel this booking and get your ₹{b.price} back?</p><div className="mt-4 flex gap-3"><button disabled={busy} className="btn !bg-coral" onClick={()=>act({action:'cancel'})}>{busy?'Cancelling…':'Yes, cancel'}</button><button className="text-mist font-bold" onClick={()=>setMode('')}>No, keep it</button></div></div>}
    {off&&<Link to={`/book?service=${b.service}`} className="btn mt-6">Book a new time</Link>}</section>;
}
