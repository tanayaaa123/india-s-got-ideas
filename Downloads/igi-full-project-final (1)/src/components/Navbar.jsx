import {useEffect,useState} from 'react';
import {Link,NavLink,useLocation} from 'react-router-dom';
import {AnimatePresence,motion} from 'framer-motion';
import {House,Lightbulb,MessagesSquare,BadgeIndianRupee,LayoutGrid} from 'lucide-react';
import {links} from '../data';
const tabs=[['/','Home',House],['/ideas','Ideas',Lightbulb],['/consulting','Consulting',MessagesSquare],['/pricing','Pricing',BadgeIndianRupee]];
const Icon=({as:C,active})=><C size={23} strokeWidth={active?2.3:1.8} fill={active?'currentColor':'none'} fillOpacity={.14} aria-hidden="true"/>;
const main=tabs.map(t=>t[0]);
const more=links.filter(([to])=>!main.includes(to));
export default function Navbar(){
  const [open,setOpen]=useState(false),{pathname}=useLocation();
  useEffect(()=>setOpen(false),[pathname]);
  useEffect(()=>{if(!open)return;const k=e=>e.key==='Escape'&&setOpen(false);addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[open]);
  const on=to=>to==='/'?pathname==='/':pathname.startsWith(to)||(to==='/pricing'&&pathname.startsWith('/book'));
  const inMore=more.some(([to])=>on(to));
  const cell="relative flex-1 flex flex-col items-center gap-0.5 py-2 text-[11px] font-bold";
  const pill=<motion.span layoutId="tab" transition={{type:'spring',stiffness:420,damping:34}} className="absolute inset-0 rounded-2xl bg-brand/10"/>;
  return <>
    <header className="fixed inset-x-0 top-0 z-50 bg-paper/85 backdrop-blur border-b border-ink/10 pt-[env(safe-area-inset-top)]">
      <div className="wrap h-16 flex items-center justify-between"><Link to="/" className="font-d font-bold">India’s Got Ideas</Link>
        <nav className="hidden lg:flex gap-6">{links.map(([to,n])=><NavLink key={to} to={to} className="relative py-2 text-sm font-medium hover:text-brand">
          {({isActive})=><>{n}{isActive&&<motion.span layoutId="nav" className="absolute left-0 right-0 bottom-0 h-0.5 bg-brand"/>}</>}</NavLink>)}</nav></div>
    </header>
    <AnimatePresence>{open&&<>
      <motion.button aria-label="Close menu" onClick={()=>setOpen(false)} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="lg:hidden fixed inset-0 z-40 bg-ink/40 backdrop-blur-[2px]"/>
      <motion.div role="dialog" aria-label="More pages" initial={{y:'100%'}} animate={{y:0}} exit={{y:'100%'}} transition={{type:'spring',stiffness:320,damping:34}}
        className="lg:hidden fixed inset-x-0 bottom-0 z-40 mx-auto max-w-lg rounded-t-3xl bg-card px-5 pt-3 pb-32 shadow-2xl">
        <span className="block mx-auto h-1.5 w-10 rounded-full bg-ink/15"/>
        <ul className="mt-3 divide-y divide-ink/10">{more.map(([to,n])=><li key={to}><Link to={to} className={`flex items-center justify-between py-4 font-d text-lg ${on(to)?'text-brand':''}`}>{n}<span aria-hidden="true" className="text-mist">›</span></Link></li>)}</ul>
        <Link to="/book?service=validate" className="btn w-full mt-3">Book a slot</Link>
      </motion.div></>}</AnimatePresence>
    <nav aria-label="Main" className="lg:hidden fixed inset-x-0 bottom-0 z-50 px-3 pb-[max(.75rem,env(safe-area-inset-bottom))]">
      <div className="mx-auto max-w-md flex items-center rounded-3xl bg-card/95 backdrop-blur-xl border border-ink/10 p-1.5 shadow-[0_12px_40px_-12px_rgba(23,22,63,.45)]">
        {tabs.map(([to,n,C])=><Link key={to} to={to} aria-current={on(to)?'page':undefined} className={`${cell} ${on(to)?'text-brand':'text-mist'}`}>{on(to)&&!open&&pill}<span className="relative"><Icon as={C} active={on(to)}/></span><span className="relative">{n}</span></Link>)}
        <button onClick={()=>setOpen(!open)} aria-expanded={open} className={`${cell} ${open||inMore?'text-brand':'text-mist'}`}>{(open||inMore)&&pill}
          <span className="relative"><Icon as={LayoutGrid} active={open||inMore}/></span><span className="relative">{open?'Close':'Menu'}</span></button>
      </div></nav>
  </>;
}
