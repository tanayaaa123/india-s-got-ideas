import {useState} from 'react';
import {Link} from 'react-router-dom';
import {AnimatePresence,motion} from 'framer-motion';
const list=[['Idea validation','Is the problem real, and will anyone pay to fix it?'],['Business strategy','Who do you sell to first, at what price, and why you?'],['Growth consulting','What breaks when you get ten times more customers?']];
export default function Consulting(){
  const [open,setOpen]=useState(0);
  return <section className="wrap max-w-3xl py-10"><h1 className="text-5xl font-bold">Consulting with Mahadik & Company</h1><p className="mt-5 text-lg text-mist">Hard questions early are cheaper than mistakes later.</p>
    <div className="mt-12">{list.map(([t,p],i)=><div key={t} className="border-t border-ink/15"><button aria-expanded={open===i} onClick={()=>setOpen(open===i?-1:i)} className="w-full flex justify-between py-6 text-left text-2xl font-d">{t}<span className="text-brand">{open===i?'−':'+'}</span></button>
      <AnimatePresence initial={false}>{open===i&&<motion.div initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} className="overflow-hidden"><p className="pb-6 text-mist">{p}</p></motion.div>}</AnimatePresence></div>)}</div>
    <Link to="/contact" className="btn mt-8">Book an appointment</Link></section>;
}
