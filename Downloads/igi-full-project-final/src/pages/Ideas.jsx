import {useState} from 'react';
import IdeaCard from '../components/IdeaCard';
import {ideas} from '../data';
export default function Ideas(){
  const [tag,setTag]=useState('All'),[q,setQ]=useState('');
  const list=ideas.filter(i=>(tag==='All'||i.tag===tag)&&`${i.title} ${i.problem} ${i.city}`.toLowerCase().includes(q.toLowerCase()));
  return <section className="wrap py-10"><h1 className="text-5xl font-bold">Explore ideas</h1><p className="mt-3 text-mist">Sample listings for demonstration.</p>
    <input aria-label="Search ideas" value={q} onChange={e=>setQ(e.target.value)} placeholder="Search by problem or city" className="field mt-8 max-w-md"/>
    <div className="mt-4 flex flex-wrap gap-2">{['All',...ideas.map(i=>i.tag)].map(t=><button key={t} aria-pressed={tag===t} onClick={()=>setTag(t)} className={`px-4 py-2 rounded-full text-sm border ${tag===t?'bg-brand border-brand text-paper font-bold':'border-ink/25'}`}>{t}</button>)}</div>
    <div className="mt-8 grid md:grid-cols-2 gap-5">{list.map(i=><IdeaCard key={i.id} idea={i}/>)}</div>
    {!list.length&&<p className="mt-8">No ideas match. Clear the search or choose All.</p>}</section>;
}
