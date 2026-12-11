import {motion} from 'framer-motion';
const GLASS='M170 335C168 285 85 258 85 165C85 94 141 40 210 40S335 94 335 165C335 258 252 285 250 335Z';
const level=[295,225,155,40];
const tags=[['Problem written','left-0 top-10'],['Customers asked','right-0 top-28'],['Plan made','left-0 bottom-36'],['Mentor found','right-0 bottom-20']];
export default function IdeaBulb({stage}){
  const full=stage===3;
  return <div className="relative w-full max-w-[480px] mx-auto">
    <svg viewBox="0 0 420 460" className="w-full overflow-visible" role="img" aria-label={`Light bulb filled to step ${stage+1} of 4`}>
      <defs><clipPath id="glass"><path d={GLASS}/></clipPath><linearGradient id="liquid" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#FFE27A"/><stop offset="1" stopColor="#FF9A1F"/></linearGradient>
        <radialGradient id="aura"><stop offset=".3" stopColor="#FFC93C" stopOpacity=".65"/><stop offset="1" stopColor="#FFC93C" stopOpacity="0"/></radialGradient></defs>
      <motion.circle cx="210" cy="180" r="220" fill="url(#aura)" initial={false} animate={{opacity:(stage+1)/4,scale:full?1.08:.9}} transition={{duration:1}}/>
      {Array.from({length:11},(_,i)=>{const a=(180+i*18)*Math.PI/180,p=r=>[210+Math.cos(a)*r,170+Math.sin(a)*r];const [x1,y1]=p(147),[x2,y2]=p(185);
        return <motion.line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#FFB81F" strokeWidth="7" strokeLinecap="round" initial={false} animate={{pathLength:full?1:0,opacity:full?1:0}} transition={{delay:full?.5+i*.05:0}}/>})}
      <path d={GLASS} fill="#fff"/>
      <g clipPath="url(#glass)">
        <motion.g initial={{y:340}} animate={{y:level[stage]}} transition={{type:'spring',stiffness:45,damping:13}}>
          <path className="animate-wave" fill="url(#liquid)" d={'M0 0'+' q30 -14 60 0 t60 0'.repeat(5)+' V400 H0Z'}/>
        </motion.g>
        {[150,185,215,245,270].map((x,i)=><circle key={x} className="animate-rise" style={{animationDelay:`${i*.6}s`}} cx={x} cy="320" r={3+i%3} fill="#fff"/>)}
      </g>
      <path d="M185 335L175 215l18-24 17 24 17-24 18 24-10 120" fill="none" stroke="#17163F" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round"/>
      <path d={GLASS} fill="none" stroke="#17163F" strokeWidth="6"/>
      <path d="M112 165c0-50 32-88 75-96" fill="none" stroke="#fff" strokeWidth="11" strokeLinecap="round"/>
      {[340,365,390].map(y=><rect key={y} x="165" y={y} width="90" height="20" rx="10" fill="#4936F5" stroke="#17163F" strokeWidth="4"/>)}
      <path d="M185 415h50q-5 22-25 22t-25-22z" fill="#17163F"/>
    </svg>
    {tags.map(([t,pos],i)=><div key={t} className={`absolute ${pos} animate-float`} style={{animationDelay:`${i*.7}s`}}>
      <motion.div initial={false} animate={{opacity:i<=stage?1:.45,scale:i<=stage?1:.92}} className="flex items-center gap-2 rounded-xl bg-card px-3 py-2 text-xs sm:text-sm font-bold shadow-lg">
        <span className={`w-5 h-5 grid place-items-center rounded-full ${i<=stage?'bg-brand text-card':'bg-ink/10'}`}>{i<=stage?'✓':''}</span>{t}</motion.div></div>)}
  </div>;
}
