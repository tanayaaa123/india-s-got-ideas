import {useLocation} from 'react-router-dom';
const EMAIL='hello@example.com'; // replace with the client's address
export default function Contact(){
  const {state}=useLocation();
  const send=e=>{e.preventDefault();const f=new FormData(e.target);
    location.href=`mailto:${EMAIL}?subject=${encodeURIComponent('Idea from '+f.get('name'))}&body=${encodeURIComponent(f.get('message')+'\n\nReply to: '+f.get('email'))}`};
  const start=state?.about?`I can help with: ${state.about}\n`:state?.stage?`My idea stage: ${state.stage}\n`:'';
  return <section className="wrap max-w-xl py-10"><h1 className="text-5xl font-bold">Tell us about it</h1><p className="mt-4 text-mist">This opens your email app. Do not include secret details in a first message.</p>
    <form onSubmit={send} className="mt-8 space-y-4">
      <label className="block">Name<input name="name" required className="field mt-1"/></label>
      <label className="block">Email<input name="email" type="email" required className="field mt-1"/></label>
      <label className="block">Message<textarea name="message" required rows="5" defaultValue={start} className="field mt-1"/></label>
      <button className="btn">Write the email</button></form></section>;
}
