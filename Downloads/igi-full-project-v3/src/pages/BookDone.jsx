import {Link,Navigate,useLocation} from 'react-router-dom';
import {motion} from 'framer-motion';
export default function BookDone(){
  const {state:b}=useLocation();if(!b)return <Navigate to="/pricing" replace/>;
  const when=new Date(b.date+'T00:00').toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long'});
  return <section className="wrap max-w-xl py-14 text-center"><motion.svg initial={{scale:.6,opacity:0}} animate={{scale:1,opacity:1}} viewBox="0 0 64 64" className="w-20 mx-auto"><circle cx="32" cy="32" r="30" fill="#C9F4E1"/><motion.path d="M19 33l9 9 17-19" fill="none" stroke="#17163F" strokeWidth="4" strokeLinecap="round" initial={{pathLength:0}} animate={{pathLength:1}} transition={{delay:.3}}/></motion.svg>
    <h1 className="mt-6 text-4xl font-bold">You are booked, {b.name.split(' ')[0]}.</h1><p className="mt-3 text-lg text-mist">{when} at {b.slot}</p>{b.title&&<p className="mt-1 font-bold">{b.title}</p>}
    <p className="mt-6">We will email the video link to {b.email} before your call.</p><div className="mt-6 rounded-2xl bg-card border border-ink/10 p-5 text-left"><p className="font-bold">Need to change the time or cancel?</p><p className="mt-1 text-sm text-mist">Save this link. You can change or cancel up to 12 hours before the call.</p><Link to={`/manage/${b.token}`} className="mt-3 block break-all text-brand font-bold underline">{location.origin}/manage/{b.token}</Link></div><p className="mt-4 text-sm text-mist">Payment ID: {b.id}</p><Link to="/" className="btn mt-8">Back to home</Link></section>;
}
