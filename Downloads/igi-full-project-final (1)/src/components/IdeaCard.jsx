import {Link} from 'react-router-dom';
import {motion} from 'framer-motion';
export default function IdeaCard({idea}){return <motion.div layout whileHover={{y:-5}}>
  <Link to={`/ideas/${idea.id}`} className="group flex flex-col h-full rounded-2xl bg-card border border-ink/10 shadow-sm hover:shadow-xl p-7 hover:border-brand">
    <span className="text-sm text-mist">{idea.tag} in {idea.city}</span>
    <h3 className="mt-10 text-2xl font-semibold">{idea.problem}</h3>
    <span className="mt-6 text-brand font-bold group-hover:underline">See how they plan to solve it</span>
  </Link></motion.div>}
