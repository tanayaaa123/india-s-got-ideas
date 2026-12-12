import {Link} from 'react-router-dom';
import {motion} from 'framer-motion';
import {PRICE} from '../data';
const Tick=({children})=><li className="flex gap-3 py-2"><span className="text-brand font-bold">✓</span>{children}</li>;
export default function Pricing(){return <section className="wrap py-10">
  <h1 className="text-5xl font-bold">Simple pricing</h1><p className="mt-3 text-mist">Pay once. No hidden costs.</p>
  <div className="mt-10 grid md:grid-cols-2 gap-5 max-w-4xl">
    <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} className="rounded-3xl bg-brand text-card p-8 flex flex-col">
      <span className="self-start rounded-full bg-sun text-ink text-xs font-bold px-3 py-1">Start here</span>
      <h2 className="mt-6 text-3xl font-semibold">Validate your idea</h2><p className="mt-5 font-d text-5xl font-bold">₹{PRICE}</p>
      <ul className="mt-6 mb-8 flex-1"><Tick>One 30-minute video call</Tick><Tick>Honest feedback on your idea</Tick><Tick>A clear next step</Tick></ul>
      <Link to="/book" className="btn !bg-sun !text-ink">Book a slot</Link></motion.div>
    <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{delay:.1}} className="rounded-3xl bg-card border border-ink/10 p-8 flex flex-col">
      <h2 className="mt-12 text-3xl font-semibold">Pitch deck</h2><p className="mt-5 font-d text-5xl font-bold">₹4,999<span className="text-base font-b font-medium text-mist"> sample price</span></p>
      <ul className="mt-6 mb-8 flex-1"><Tick>A 10-slide deck for investors</Tick><Tick>Simple story and clear numbers</Tick><Tick>One round of changes</Tick></ul>
      <Link to="/contact" state={{about:'a pitch deck'}} className="btn !bg-ink">Ask about this</Link></motion.div></div></section>}
