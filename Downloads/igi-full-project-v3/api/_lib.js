import {db} from './_db.js';
import {SERVICE} from '../src/services.js';
export const HOLD_MIN=10;      // a slot is held this long while the customer pays
export const CHANGE_HOURS=12;  // customers can change or cancel up to this many hours before the call
const lab=m=>`${(Math.floor(m/60)+11)%12+1}:${String(m%60).padStart(2,'0')} ${m<720?'AM':'PM'}`;
export const SLOTS=Array.from({length:32},(_,i)=>lab(420+i*30));
export const startsAt=(date,slot)=>{const [t,ap]=slot.split(' ');const [h,m]=t.split(':').map(Number);return new Date(`${date}T${String(h%12+(ap==='PM'?12:0)).padStart(2,'0')}:${String(m).padStart(2,'0')}:00+05:30`)};
export const validSlot=(date,slot)=>/^\d{4}-\d{2}-\d{2}$/.test(date||'')&&SLOTS.includes(slot)&&startsAt(date,slot).getTime()>Date.now()+2*36e5;
export const holdCutoff=()=>new Date(Date.now()-HOLD_MIN*6e4).toISOString();
// Remove unpaid holds that ran out, so the slot can be booked again
export const freeExpired=(date,slot)=>db(`bookings?date=eq.${date}&slot=eq.${encodeURIComponent(slot)}&status=eq.pending&created_at=lt.${holdCutoff()}`,{method:'DELETE'});
const razor=()=>'Basic '+Buffer.from(`${process.env.RAZORPAY_KEY_ID}:${process.env.RAZORPAY_KEY_SECRET}`).toString('base64');
export const createRazorOrder=(b,price)=>fetch('https://api.razorpay.com/v1/orders',{method:'POST',headers:{Authorization:razor(),'Content-Type':'application/json'},body:JSON.stringify({amount:price*100,currency:'INR',receipt:`idea-${Date.now()}`,notes:{name:b.name,phone:b.phone,date:b.date,slot:b.slot,service:b.service}})});
export async function refund(b){
  if(!b.payment_id||b.payment_id.startsWith('test_'))return 'none';
  try{const r=await fetch(`https://api.razorpay.com/v1/payments/${b.payment_id}/refund`,{method:'POST',headers:{Authorization:razor(),'Content-Type':'application/json'},body:JSON.stringify({amount:(SERVICE[b.service]||SERVICE.validate).price*100})});return r.ok?'done':'failed'}catch{return 'failed'}
}
export async function mail(b,text){
  if(!process.env.RESEND_API_KEY)return;
  try{await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${process.env.RESEND_API_KEY}`,'Content-Type':'application/json'},body:JSON.stringify({from:process.env.MAIL_FROM,to:b.email,subject:text.subject,text:text.body})})}catch{}
}
