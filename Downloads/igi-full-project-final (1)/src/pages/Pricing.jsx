import {Link} from 'react-router-dom';
import {motion} from 'framer-motion';
import {SERVICES,rupees} from '../data';
const Tick=({children,hero})=><li className="flex gap-3 py-2"><span className={`font-bold ${hero?'text-sun':'text-brand'}`}>✓</span>{children}</li>;
// One card design for every offering. Edit titles, prices and points in src/services.js.
export default function Pricing(){return <section className="wrap py-10">
  <h1 className="text-5xl font-bold">Simple pricing</h1><p className="mt-3 text-mist">Pay once. No hidden costs.</p>
  <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
    {SERVICES.map((s,i)=>{const hero=s.id==='validate';
      return <motion.div key={s.id} initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{delay:.08*(i%3)}} className={`relative rounded-3xl p-8 flex flex-col ${hero?'bg-brand text-card':'bg-card border border-ink/10'}`}>
        {hero&&<span className="absolute -top-3 left-8 rounded-full bg-sun text-ink text-xs font-bold px-3 py-1">Start here</span>}
        <h2 className="text-3xl font-semibold md:min-h-[4.5rem]">{s.title}</h2>
        <p className="mt-5 font-d text-5xl font-bold">₹{rupees(s.price)}</p>
        <ul className="mt-6 mb-8 flex-1">{s.points.map(t=><Tick key={t} hero={hero}>{t}</Tick>)}</ul>
        <Link to={`/book?service=${s.id}`} className={`btn ${hero?'!bg-sun !text-ink':'!bg-ink'}`}>Book a slot</Link></motion.div>})}
    <p className="lg:col-span-2 self-center text-lg text-mist md:px-6">Not sure where to start? Pick <Link to="/book?service=validate" className="font-bold text-brand underline">Validate your idea</Link>.</p></div></section>}
