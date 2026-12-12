import {Link} from 'react-router-dom';
import {motion} from 'framer-motion';
import {cases} from '../data';
export default function CaseStudies(){return <section className="wrap py-10">
  <h1 className="text-5xl font-bold">Case studies</h1><p className="mt-3 text-mist max-w-lg">See how we help founders. These are sample stories for demonstration.</p>
  <div className="mt-10 grid md:grid-cols-3 gap-5">{cases.map((c,i)=><motion.article key={c.id} initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.1}} whileHover={{y:-6}} className={`rounded-3xl p-7 shadow-sm ${c.tone}`}>
    <span className="text-sm font-bold">{c.tag}</span><h2 className="mt-6 text-2xl font-semibold">{c.title}</h2>
    {[['The problem',c.problem],['What we did',c.did],['The result',c.result]].map(([k,v])=><div key={k} className="mt-5"><h3 className="text-sm font-bold text-brand">{k}</h3><p className="mt-1">{v}</p></div>)}</motion.article>)}</div>
  <div className="mt-12 text-center"><p className="text-2xl font-d font-semibold">Want a story like this?</p><Link to="/pricing" className="btn mt-5">See pricing</Link></div></section>}
