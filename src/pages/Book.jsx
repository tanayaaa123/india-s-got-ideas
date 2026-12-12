import {useState} from 'react';
import {useNavigate,Link} from 'react-router-dom';
import {AnimatePresence,motion} from 'framer-motion';
import {allSlots,periods,booked,PRICE} from '../data';
import {pay,demoMode} from '../lib/pay';
import DemoPay from '../components/DemoPay';
const dayStr=n=>{const d=new Date(Date.now()+n*864e5);return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)};
const nowMin=()=>{const n=new Date();return n.getHours()*60+n.getMinutes()};
const NOTICE=120; // calls can be booked at least 2 hours ahead
const open=date=>allSlots.filter(s=>!(booked[date]||[]).includes(s.label)&&(date>dayStr(0)||s.m>=nowMin()+NOTICE));
const nice=d=>new Date(d+'T00:00').toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long'});
export default function Book(){
  const nav=useNavigate(),[f,setF]=useState({name:'',email:'',phone:'',idea:'',date:open(dayStr(0)).length?dayStr(0):dayStr(1),slot:''}),[per,setPer]=useState('Morning'),[err,setErr]=useState({}),[msg,setMsg]=useState(''),[demo,setDemo]=useState(false),[busy,setBusy]=useState(false);
  const set=k=>e=>setF({...f,[k]:e.target.value});
  const avail=open(f.date),groups=periods.map(p=>({...p,list:avail.filter(s=>s.p===p.name)}));
  const cur=groups.find(g=>g.name===per&&g.list.length)||groups.find(g=>g.list.length);
  const finish=id=>nav('/book/done',{state:{...f,id}});
  const submit=async e=>{e.preventDefault();setMsg('');
    const x={};if(f.name.trim().length<2)x.name='Please enter your name.';if(!/^\d{10}$/.test(f.phone))x.phone='Enter a 10-digit phone number.';if(!f.slot)x.slot='Please choose a time.';if(f.date<dayStr(0))x.date='Please choose today or a later date.';
    setErr(x);if(Object.keys(x).length)return;
    if(demoMode)return setDemo(true);
    setBusy(true);try{finish(await pay(f))}catch(er){setMsg(er.message)}setBusy(false)};
  return <section className="wrap py-10"><h1 className="text-5xl font-bold">Book your slot</h1><p className="mt-3 text-mist">A 30-minute video call to test your idea.</p>
    <form onSubmit={submit} noValidate className="mt-10 grid lg:grid-cols-[1.4fr_1fr] gap-8 items-start">
      <div className="space-y-5">
        {[['name','Your name','text'],['email','Email','email'],['phone','Phone number','tel']].map(([k,l,t])=><label key={k} className="block font-bold">{l}<input type={t} required value={f[k]} onChange={set(k)} className="field mt-1 font-normal" aria-invalid={!!err[k]}/>{err[k]&&<span className="text-sm text-coral">{err[k]}</span>}</label>)}
        <label className="block font-bold">Your idea in one line (optional)<input value={f.idea} onChange={set('idea')} className="field mt-1 font-normal"/></label>
        <label className="block font-bold">Date<input type="date" min={dayStr(0)} value={f.date} onChange={e=>setF({...f,date:e.target.value,slot:''})} className="field mt-1 font-normal"/>{err.date&&<span className="text-sm text-coral">{err.date}</span>}</label>
        <fieldset><legend className="font-bold">Available times (Indian time)</legend>
          {cur?<><div className="mt-2 grid grid-cols-2 sm:grid-cols-4 gap-2">{groups.map(g=><button type="button" key={g.name} disabled={!g.list.length} aria-pressed={cur.name===g.name} onClick={()=>setPer(g.name)} className={`rounded-xl px-3 py-2 text-left transition disabled:opacity-40 ${cur.name===g.name?'bg-ink text-paper':'bg-card border border-ink/15 hover:border-brand'}`}><span className="block font-bold">{g.name}</span><span className="text-xs">{g.list.length} open</span></button>)}</div>
            <AnimatePresence mode="wait"><motion.div key={cur.name+f.date} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:.2}} className="mt-3 grid grid-cols-3 sm:grid-cols-4 gap-2">{cur.list.map(s=><button type="button" key={s.label} aria-pressed={f.slot===s.label} onClick={()=>setF({...f,slot:s.label})} className={`rounded-xl border py-3 text-sm sm:text-base font-bold transition ${f.slot===s.label?'bg-brand text-card border-brand':'border-ink/15 bg-card hover:border-brand'}`}>{s.label}</button>)}</motion.div></AnimatePresence></>
          :<p className="mt-2 rounded-xl bg-card border border-ink/10 p-4">No slots are left on this day. Please pick another date.</p>}
          {err.slot&&<span className="text-sm text-coral">{err.slot}</span>}</fieldset></div>
      <aside className="rounded-3xl bg-card border border-ink/10 p-7 lg:sticky lg:top-24"><h2 className="text-2xl font-semibold">Your booking</h2>
        <dl className="mt-5 space-y-3"><div><dt className="text-sm text-mist">What</dt><dd className="font-bold">Validate your idea</dd></div><div><dt className="text-sm text-mist">When</dt><dd className="font-bold">{f.slot?`${nice(f.date)}, ${f.slot}`:'Choose a time'}</dd></div><div><dt className="text-sm text-mist">Total</dt><dd className="font-d text-4xl font-bold">₹{PRICE}</dd></div></dl>
        <button disabled={busy} className="btn mt-6 w-full disabled:opacity-60">{busy?'Please wait…':`Pay ₹${PRICE}`}</button>
        <p className="mt-3 text-sm text-mist">Pay with Google Pay, PhonePe, any UPI app, or a credit or debit card.</p>
        {msg&&<p role="alert" className="mt-3 text-sm text-coral font-bold">{msg}</p>}<Link to="/pricing" className="mt-4 block text-sm text-brand font-bold">Back to pricing</Link></aside></form>
    {demo&&<DemoPay amount={PRICE} onDone={finish} onClose={()=>setDemo(false)}/>}</section>;
}
