import {useEffect,useState} from 'react';
import {AnimatePresence,motion} from 'framer-motion';
import {allSlots,periods} from '../data';
export const dayStr=n=>{const d=new Date(Date.now()+n*864e5);return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)};
const nowMin=()=>{const n=new Date();return n.getHours()*60+n.getMinutes()};
export const firstDay=()=>nowMin()+120<=1350?dayStr(0):dayStr(1); // calls need 2 hours notice
export const nice=d=>new Date(d+'T00:00').toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long'});
// Date and time picker. Asks the server which times are already taken and hides them.
export default function SlotPicker({date,slot,onChange,error,nonce=0}){
  const [taken,setTaken]=useState([]),[per,setPer]=useState('Morning');
  useEffect(()=>{const c=new AbortController();fetch(`/api/slots?date=${date}`,{signal:c.signal}).then(r=>r.json()).then(d=>setTaken(d.taken||[])).catch(()=>setTaken([]));return()=>c.abort()},[date,nonce]);
  const avail=allSlots.filter(s=>!taken.includes(s.label)&&(date>dayStr(0)||s.m>=nowMin()+120));
  useEffect(()=>{if(slot&&!avail.some(s=>s.label===slot))onChange({date,slot:''})},[taken]);
  const groups=periods.map(p=>({...p,list:avail.filter(s=>s.p===p.name)})),cur=groups.find(g=>g.name===per&&g.list.length)||groups.find(g=>g.list.length);
  return <div className="space-y-5">
    <label className="block font-bold">Date<input type="date" min={dayStr(0)} value={date} onChange={e=>onChange({date:e.target.value,slot:''})} className="field mt-1 font-normal"/></label>
    <fieldset><legend className="font-bold">Available times (Indian time)</legend>
      {cur?<><div className="mt-2 grid grid-cols-2 sm:grid-cols-4 gap-2">{groups.map(g=><button type="button" key={g.name} disabled={!g.list.length} aria-pressed={cur.name===g.name} onClick={()=>setPer(g.name)} className={`rounded-xl px-3 py-2 text-left transition disabled:opacity-40 ${cur.name===g.name?'bg-ink text-paper':'bg-card border border-ink/15 hover:border-brand'}`}><span className="block font-bold">{g.name}</span><span className="text-xs">{g.list.length} open</span></button>)}</div>
        <AnimatePresence mode="wait"><motion.div key={cur.name+date} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:.2}} className="mt-3 grid grid-cols-3 sm:grid-cols-4 gap-2">{cur.list.map(s=><button type="button" key={s.label} aria-pressed={slot===s.label} onClick={()=>onChange({date,slot:s.label})} className={`rounded-xl border py-3 text-sm sm:text-base font-bold transition ${slot===s.label?'bg-brand text-card border-brand':'border-ink/15 bg-card hover:border-brand'}`}>{s.label}</button>)}</motion.div></AnimatePresence></>
      :<p className="mt-2 rounded-xl bg-card border border-ink/10 p-4">No slots are left on this day. Please pick another date.</p>}
      {error&&<span className="text-sm text-coral">{error}</span>}</fieldset></div>;
}
