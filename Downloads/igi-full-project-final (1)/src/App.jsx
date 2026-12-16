import {useEffect} from 'react';
import {Routes,Route,useLocation} from 'react-router-dom';
import {AnimatePresence,motion,MotionConfig} from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Ideas from './pages/Ideas';
import IdeaDetail from './pages/IdeaDetail';
import HowItWorks from './pages/HowItWorks';
import Consulting from './pages/Consulting';
import Contact from './pages/Contact';
import CaseStudies from './pages/CaseStudies';
import Pricing from './pages/Pricing';
import Book from './pages/Book';
import BookDone from './pages/BookDone';
import Manage from './pages/Manage';
import NotFound from './pages/NotFound';

export default function App(){
  const location=useLocation(),{pathname}=location;
  useEffect(()=>{window.scrollTo(0,0)},[pathname]);
  return <MotionConfig reducedMotion="user"><Navbar/>
    <AnimatePresence mode="wait"><motion.main key={pathname} className="min-h-[70vh] pt-[calc(4rem+env(safe-area-inset-top))]" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:.3}}>
      <Routes location={location}>
        <Route path="/" element={<Home/>}/><Route path="/ideas" element={<Ideas/>}/><Route path="/ideas/:id" element={<IdeaDetail/>}/>
        <Route path="/how-it-works" element={<HowItWorks/>}/><Route path="/consulting" element={<Consulting/>}/>
        <Route path="/contact" element={<Contact/>}/><Route path="/case-studies" element={<CaseStudies/>}/><Route path="/pricing" element={<Pricing/>}/><Route path="/book" element={<Book/>}/><Route path="/book/done" element={<BookDone/>}/><Route path="/manage/:token" element={<Manage/>}/><Route path="*" element={<NotFound/>}/>
      </Routes>
    </motion.main></AnimatePresence><Footer/></MotionConfig>;
}
