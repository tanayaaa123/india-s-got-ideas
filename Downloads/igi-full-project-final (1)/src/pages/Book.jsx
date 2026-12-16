import {useState} from 'react';
import {useNavigate,useSearchParams,Navigate,Link} from 'react-router-dom';
import {SERVICE,rupees} from '../data';
import {hold,pay,confirm,demoMode} from '../lib/pay';
import DemoPay from '../components/DemoPay';
import SlotPicker,{firstDay,nice} from '../components/SlotPicker';
export default function Book(){
  const [q]=useSearchParams(),sv=SERVICE[q.get('service')||'validate'],nav=useNavigate(),[f,setF]=useState({name:'',email:'',phone:'',idea:'',date:firstDay(),slot:''}),[err,setErr]=useState({}),[msg,setMsg]=useState(''),[order,setOrder]=useState(null),[busy,setBusy]=useState(false),[nonce,setNonce]=useState(0);
  const set=k=>e=>setF({...f,[k]:e.target.value});
  const finish=x=>nav('/book/done',{state:{...f,title:sv.title,id:x.id,token:x.token}});
  const submit=async e=>{e.preventDefault();setMsg('');
    const x={};if(f.name.trim().length<2)x.name='Please enter your name.';if(!/.+@.+\..+/.test(f.email))x.email='Please enter a valid email.';if(!/^\d{10}$/.test(f.phone))x.phone='Enter a 10-digit phone number.';if(!f.slot)x.slot='Please choose a time.';
    setErr(x);if(Object.keys(x).length)return;
    setBusy(true);
    try{const o=await hold({...f,service:sv.id});if(demoMode)setOrder(o);else finish(await pay(f,o,sv.title))}
    catch(er){setMsg(er.message);if(er.status===409){setF({...f,slot:''});setNonce(n=>n+1)}}
    setBusy(false)};
  const testPaid=id=>confirm({razorpay_order_id:order.id,razorpay_payment_id:id}).then(finish,er=>{setOrder(null);setMsg(er.message)});
  if(!sv)return <Navigate to="/pricing" replace/>;
  return <section className="wrap py-10"><h1 className="text-5xl font-bold">Book your slot</h1><p className="mt-3 text-mist">{sv.intro||'A 30-minute video call.'}</p>
    <form onSubmit={submit} noValidate className="mt-10 grid lg:grid-cols-[1.4fr_1fr] gap-8 items-start">
      <div className="space-y-5">
        {[['name','Your name','text'],['email','Email','email'],['phone','Phone number','tel']].map(([k,l,t])=><label key={k} className="block font-bold">{l}<input type={t} required value={f[k]} onChange={set(k)} className="field mt-1 font-normal" aria-invalid={!!err[k]}/>{err[k]&&<span className="text-sm text-coral">{err[k]}</span>}</label>)}
        <label className="block font-bold">Your idea in one line (optional)<input value={f.idea} onChange={set('idea')} className="field mt-1 font-normal"/></label>
        <SlotPicker date={f.date} slot={f.slot} nonce={nonce} error={err.slot} onChange={v=>setF({...f,...v})}/></div>
      <aside className="rounded-3xl bg-card border border-ink/10 p-7 lg:sticky lg:top-24"><h2 className="text-2xl font-semibold">Your booking</h2>
        <dl className="mt-5 space-y-3"><div><dt className="text-sm text-mist">What</dt><dd className="font-bold">{sv.title}</dd></div><div><dt className="text-sm text-mist">When</dt><dd className="font-bold">{f.slot?`${nice(f.date)}, ${f.slot}`:'Choose a time'}</dd></div><div><dt className="text-sm text-mist">Total</dt><dd className="font-d text-4xl font-bold">₹{rupees(sv.price)}</dd></div></dl>
        <button disabled={busy} className="btn mt-6 w-full disabled:opacity-60">{busy?'Please wait…':`Pay ₹${rupees(sv.price)}`}</button>
        <p className="mt-3 text-sm text-mist">Your time is held for 10 minutes while you pay. Pay with Google Pay, PhonePe, any UPI app, or a card.</p>
        {msg&&<p role="alert" className="mt-3 text-sm text-coral font-bold">{msg}</p>}<Link to="/pricing" className="mt-4 block text-sm text-brand font-bold">Back to pricing</Link></aside></form>
    {order&&<DemoPay amount={rupees(sv.price)} onDone={testPaid} onClose={()=>setOrder(null)}/>}</section>;
}
