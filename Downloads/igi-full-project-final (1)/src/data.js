export const links=[['/ideas','Ideas'],['/how-it-works','How it works'],['/consulting','Consulting'],['/case-studies','Case studies'],['/pricing','Pricing'],['/contact','Contact']];
export const ideas=[
 {id:'dairy-cold-chain',tag:'Social impact',title:'Cold chains for village dairies',city:'Satara',stage:'Prototype',need:'Mentor and funding',problem:'Milk spoils before it reaches the collection centre.',plan:'Shared solar chillers that run without diesel.'},
 {id:'clinic-queue',tag:'Health',title:'Clinic queue companion',city:'Lucknow',stage:'Early idea',need:'Technical partner',problem:'Patients wait for hours in crowded small clinics.',plan:'Turn alerts on the phone so people can wait elsewhere.'},
 {id:'water-ledger',tag:'Sustainability',title:'Rooftop water ledger',city:'Pune',stage:'Pilot',need:'Business support',problem:'Housing societies cannot tell how much rain they save.',plan:'A shared, simple record of harvested water.'},
 {id:'voice-learning',tag:'Technology',title:'Voice-first learning',city:'Madurai',stage:'Concept',need:'Mentor',problem:'Many learners share one basic phone and read little English.',plan:'Short voice lessons in regional languages.'}];
export const steps=[['Share your idea','Tell us the problem, who has it and what you want to build.'],['Get it questioned','Mahadik & Company tests your assumptions before you spend money.'],['Make a plan','Leave with clear next steps, costs and risks.'],['Find your people','Meet mentors, partners or backers who fit your stage.']];

export const cases=[
 {id:'milk',tag:'Social impact',title:'A dairy group saved a week of work',problem:'A village dairy group lost milk every summer because it could not keep it cold.',did:'We tested the idea with 12 farmers and cut the plan down to one small pilot.',result:'They ran a low-cost pilot in one village before spending on a full launch.',tone:'bg-mint'},
 {id:'clinic',tag:'Health',title:'A clinic app found its first user',problem:'A founder wanted to build a big hospital app, but did not know who would use it first.',did:'We found that small clinics had the biggest waiting problem and started there.',result:'The founder dropped three features and got the first clinic to sign up.',tone:'bg-sun/60'},
 {id:'learn',tag:'Education',title:'A learning idea became a clear pitch',problem:'A team had a good idea for voice lessons but a pitch that investors could not follow.',did:'We rebuilt the story into 10 simple slides with real numbers.',result:'The team now has a pitch deck they can use in every meeting.',tone:'bg-card'}];
// Half-hour call slots from 7:00 AM to 11:00 PM. The last call starts at 10:30 PM.
const label=m=>`${(Math.floor(m/60)+11)%12+1}:${String(m%60).padStart(2,'0')} ${m<720?'AM':'PM'}`;
export const periods=[['Morning',420],['Afternoon',720],['Evening',1020],['Night',1260]].map(([name,from])=>({name,from}));
export const allSlots=Array.from({length:32},(_,i)=>{const m=420+i*30;return {m,label:label(m),p:[...periods].reverse().find(x=>m>=x.from).name}});
// Slots that are already taken, by date. Example: {'2026-12-20':['10:00 AM','3:30 PM']}
// Fill this from your calendar or database later. Taken slots are hidden from visitors.
export const booked={};
import {SERVICE} from './services.js';
export {SERVICES,SERVICE,rupees} from './services.js';
export const PRICE=SERVICE.validate.price;

// Questions shown in the FAQ section on the home page. Edit the wording here.
export const faqs=[
 ['Who can book a consultation?','Anyone with a business idea, an existing business or a question about starting, running or growing a business.'],
 ['Do I need to have a business already?','Not at all. You can come to us with just an idea. You don’t need to have everything figured out.'],
 ['How does a consultation work?','Choose the service you need, select an available slot, make the payment and join us for your scheduled video call.'],
 ['What should I prepare before the call?','Bring your questions and any relevant information about your idea or business. If you’ve booked a pitch deck review, share your deck beforehand.'],
 ['Will I get a solution during the session?','We’ll help you understand your problem, question your assumptions and identify practical next steps.'],
 ['Can you guarantee funding or business success?','No. We provide honest feedback, guidance and practical recommendations. Business outcomes depend on several factors.'],
 ['Are there any hidden charges?','No. You pay the price displayed for the service you choose.'],
 ['What if I don’t know which consultation to book?','That’s completely fine. Get in touch with us and tell us what you’re working on. We’ll help you find the right starting point.']];
