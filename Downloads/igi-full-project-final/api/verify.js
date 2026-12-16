import crypto from 'crypto';
import {db} from './_db.js';
import {mail} from './_lib.js';
import {SERVICE} from '../src/services.js';
// Step 2: check the payment is real, then confirm the booking.
export default async function handler(req,res){
  if(req.method!=='POST')return res.status(405).end();
  const {razorpay_order_id:o,razorpay_payment_id:p,razorpay_signature:s}=req.body||{};
  const test=process.env.ALLOW_TEST_PAYMENTS==='true'&&!process.env.RAZORPAY_KEY_ID&&String(o).startsWith('order_test_');
  if(!test&&crypto.createHmac('sha256',process.env.RAZORPAY_KEY_SECRET||'').update(`${o}|${p}`).digest('hex')!==s)return res.status(400).json({error:'We could not confirm the payment.'});
  const r=await db(`bookings?order_id=eq.${encodeURIComponent(o)}&status=eq.pending`,{method:'PATCH',body:JSON.stringify({status:'confirmed',payment_id:p})});
  const [b]=r.ok?await r.json():[];
  if(!b)return res.status(410).json({error:`Your payment went through, but the slot was given to someone else. Please contact us with payment ID ${p}.`});
  const sv=SERVICE[b.service]||SERVICE.validate;
  await mail(b,{subject:'Your call is booked',body:`Hi ${b.name},\n\nYour ${sv.title} call is booked for ${b.date} at ${b.slot} (Indian time).\n\nChange or cancel it here: ${process.env.SITE_URL}/manage/${b.token}\n`});
  res.json({token:b.token,id:p});
}
