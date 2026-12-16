import {useState,useEffect} from 'react';
import {Link} from 'react-router-dom';
import {motion} from 'framer-motion';
import IdeaBulb from '../components/IdeaBulb';
import IdeaCard from '../components/IdeaCard';
import Photo,{photoSrc} from '../components/Photo';
import FAQ from '../components/FAQ';
import {ideas,steps} from '../data';
const stages=['Just a thought','Taking shape','Tested','Ready to grow'];
const rise=i=>({initial:{opacity:0,y:40},whileInView:{opacity:1,y:0},viewport:{once:true},transition:{delay:i*.1,type:'spring',stiffness:80}});
const tones=['bg-card','bg-mint','bg-sun','bg-brand text-card'];
export default function Home(){
  const [stage,setStage]=useState(0),[auto,setAuto]=useState(true);
  useEffect(()=>{if(!auto||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const t=setTimeout(()=>setStage((stage+1)%4),3000);return()=>clearTimeout(t)},[stage,auto]);
  return <>
    <section className="relative overflow-hidden">
      <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-brand/20 blur-3xl animate-drift"/><div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-coral/20 blur-3xl animate-drift"/>
      <div className="wrap relative grid md:grid-cols-2 gap-8 items-center py-10">
        <motion.div {...rise(0)}><h1 className="text-5xl lg:text-6xl font-bold leading-[1.08]">Take your idea from “what if” to “what’s next”.</h1>
          <p className="mt-5 text-lg text-mist max-w-md">Test it, plan it and meet people who can help you build it.</p>
          <div className="mt-7 flex flex-wrap gap-3"><Link to="/contact" className="btn">Talk about my idea</Link><Link to="/ideas" className="btn !bg-card !text-ink border border-ink/15 hover:!border-brand">See open ideas</Link></div>
          <p className="mt-8 mb-3 font-bold">Tap your stage to fill the bulb</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">{stages.map((n,i)=><button key={n} aria-pressed={stage===i} onClick={()=>{setAuto(false);setStage(i)}} className="text-left text-sm font-bold">
            <span className="block h-1.5 rounded-full bg-ink/10 overflow-hidden"><motion.span className="block h-full bg-brand origin-left" initial={false} animate={{scaleX:i<=stage?1:0}}/></span>
            <span className={`block mt-2 ${stage===i?'text-brand':'text-mist'}`}>{n}</span></button>)}</div>
        </motion.div>
        <IdeaBulb stage={stage}/>
      </div>
    </section>
    <div className="bg-ink text-paper py-4 overflow-hidden" aria-hidden="true"><div className="flex w-max animate-slide font-d text-xl">
      {[0,1].map(k=><div key={k} className="flex">{['Health','Farming','Education','Clean energy','Finance','Social impact','Technology'].map(t=><span key={t} className="px-8 flex items-center gap-8">{t}<i className="w-2 h-2 rounded-full bg-sun"/></span>)}</div>)}</div></div>
    <section className="wrap py-16"><h2 className="text-4xl font-semibold">Four steps, no guesswork</h2>
      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{steps.map(([t,p],i)=><motion.div key={t} {...rise(i)} whileHover={{y:-8,rotate:-1}} className={`rounded-3xl p-6 shadow-sm ${tones[i]}`}><span className="font-d text-5xl font-bold opacity-30">{i+1}</span><h3 className="mt-8 text-xl font-semibold">{t}</h3><p className="mt-2">{p}</p></motion.div>)}</div></section>
    <section className="wrap pb-16"><div className="flex flex-wrap justify-between items-end gap-4"><h2 className="text-4xl font-semibold max-w-lg">Problems waiting for a solver</h2><Link to="/ideas" className="font-bold text-brand">View all ideas</Link></div>
      <div className="mt-8 grid md:grid-cols-3 gap-5">{ideas.slice(0,3).map((i,k)=><motion.div key={i.id} {...rise(k)}><IdeaCard idea={i}/></motion.div>)}</div></section>
    <FAQ/>
    <section className="wrap pb-16"><motion.div {...rise(0)} className={`rounded-3xl bg-brand text-card overflow-hidden ${photoSrc?'grid lg:grid-cols-[2fr_3fr]':''}`}><div className={`p-8 md:p-12 flex gap-6 ${photoSrc?'flex-col items-start justify-center':'flex-wrap items-center justify-between'}`}><div><h2 className="text-3xl font-semibold">Stuck on the next step?</h2><p className="mt-2">Talk it through with Mahadik & Company.</p></div><Link to="/consulting" className="btn !bg-sun !text-ink">See how consulting helps</Link></div><Photo className="w-full aspect-[4/3] sm:aspect-[16/9] lg:aspect-auto lg:h-full lg:min-h-[22rem] object-[50%_60%]"/></motion.div></section>
  </>;
}
