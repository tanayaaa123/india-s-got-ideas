import {useState} from 'react';
import {Link} from 'react-router-dom';
import {AnimatePresence,motion} from 'framer-motion';
import {faqs} from '../data';
const LINK='Get in touch with us';
const answer=a=>a.includes(LINK)?<>{a.split(LINK)[0]}<Link to="/contact" className="font-bold text-brand underline">{LINK}</Link>{a.split(LINK)[1]}</>:a;
// Simple question-and-answer list. One answer is open at a time.
export default function FAQ(){
  const [open,setOpen]=useState(-1);
  return <section id="faq" className="wrap max-w-3xl pb-16" aria-labelledby="faq-title">
    <h2 id="faq-title" className="text-4xl font-semibold">Frequently asked questions</h2>
    <div className="mt-8 border-b border-ink/15">{faqs.map(([q,a],i)=><div key={q} className="border-t border-ink/15">
      <h3><button id={`q${i}`} aria-expanded={open===i} aria-controls={`a${i}`} onClick={()=>setOpen(open===i?-1:i)} className="w-full flex items-start justify-between gap-6 py-5 text-left text-lg sm:text-xl font-d font-semibold">
        {q}<motion.span aria-hidden="true" animate={{rotate:open===i?45:0}} className="shrink-0 text-2xl leading-none text-brand">+</motion.span></button></h3>
      <AnimatePresence initial={false}>{open===i&&<motion.div id={`a${i}`} role="region" aria-labelledby={`q${i}`} initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} transition={{duration:.25}} className="overflow-hidden"><p className="pb-5 pr-8 text-mist">{answer(a)}</p></motion.div>}</AnimatePresence></div>)}</div></section>;
}
