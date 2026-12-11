import {useState} from 'react';
import {Link,NavLink} from 'react-router-dom';
import {motion} from 'framer-motion';
import {links} from '../data';
export default function Navbar(){
  const [open,setOpen]=useState(false);
  const items=links.map(([to,n])=><NavLink key={to} to={to} onClick={()=>setOpen(false)} className="relative py-2 text-sm font-medium hover:text-brand">
    {({isActive})=><>{n}{isActive&&<motion.span layoutId={open?undefined:'nav'} className="absolute left-0 right-0 bottom-0 h-0.5 bg-brand"/>}</>}</NavLink>);
  return <header className="fixed inset-x-0 top-0 z-50 bg-paper/85 backdrop-blur border-b border-ink/10">
    <div className="wrap h-16 flex items-center justify-between"><Link to="/" className="font-d font-bold">India’s Got Ideas</Link>
      <nav className="hidden md:flex gap-8">{items}</nav>
      <button className="md:hidden text-sm font-bold" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?'Close':'Menu'}</button></div>
    {open&&<nav className="md:hidden wrap flex flex-col items-start gap-2 pb-5">{items}</nav>}
  </header>;
}
