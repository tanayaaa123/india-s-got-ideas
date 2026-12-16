import {Link} from 'react-router-dom';
import {links} from '../data';
export default function Footer(){return <footer className="border-t border-ink/10"><div className="wrap pt-10 pb-32 lg:pb-10 flex flex-wrap justify-between gap-5 text-sm text-mist"><span>© 2026 India’s Got Ideas</span><nav className="flex flex-wrap gap-6">{links.map(([to,n])=><Link key={to} to={to}>{n}</Link>)}</nav></div></footer>}
