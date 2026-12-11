import {useEffect,useRef} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {Link} from 'react-router-dom';
import {steps} from '../data';
gsap.registerPlugin(ScrollTrigger);
export default function HowItWorks(){
  const ref=useRef();
  useEffect(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const c=gsap.context(()=>{gsap.fromTo('.line',{scaleY:0},{scaleY:1,ease:'none',scrollTrigger:{trigger:'.list',start:'top 60%',end:'bottom 60%',scrub:.5}});
      gsap.utils.toArray('.step').forEach(el=>gsap.from(el,{opacity:.2,x:24,scrollTrigger:{trigger:el,start:'top 80%',end:'top 55%',scrub:true}}))},ref);
    return()=>c.revert()},[]);
  return <section ref={ref} className="wrap max-w-3xl py-10"><h1 className="text-5xl font-bold">How it works</h1>
    <ol className="list relative mt-14 pl-10"><span className="line absolute left-1 top-0 bottom-0 w-0.5 bg-brand origin-top"/>
      {steps.map(([t,p],i)=><li key={t} className="step mb-5 rounded-2xl bg-card p-6 shadow-sm"><span className="text-brand font-bold">Step {i+1}</span><h2 className="mt-2 text-3xl font-semibold">{t}</h2><p className="mt-3 text-lg text-mist max-w-md">{p}</p></li>)}</ol>
    <Link to="/contact" className="btn">Start step one</Link></section>;
}
