import {Link,useParams} from 'react-router-dom';
import {ideas} from '../data';
import NotFound from './NotFound';
export default function IdeaDetail(){
  const idea=ideas.find(i=>i.id===useParams().id);
  if(!idea)return <NotFound/>;
  return <article className="wrap max-w-3xl py-10"><Link to="/ideas" className="text-brand">Back to ideas</Link><h1 className="mt-6 text-4xl md:text-5xl font-bold">{idea.title}</h1>
    <dl className="mt-10 divide-y divide-ink/10">{[['Problem',idea.problem],['Plan',idea.plan],['Stage',idea.stage],['Looking for',idea.need],['City',idea.city]].map(([k,v])=><div key={k} className="grid sm:grid-cols-[10rem_1fr] gap-2 py-5"><dt className="text-mist">{k}</dt><dd className="text-lg">{v}</dd></div>)}</dl>
    <Link to="/contact" state={{about:idea.title}} className="btn mt-8">I can help with this</Link></article>;
}
