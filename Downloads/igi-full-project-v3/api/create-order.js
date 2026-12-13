import crypto from 'crypto';
import {db} from './_db.js';
import {validSlot,freeExpired,createRazorOrder} from './_lib.js';
import {SERVICE} from '../src/services.js';
// Step 1 of booking: hold the slot, then start the payment.
export default async function handler(req,res){
  if(req.method!=='POST')return res.status(405).end();
  const {name,email,phone,idea,date,slot,service}=req.body||{};
  const sv=SERVICE[service||'validate']; // the price always comes from our own list, never from the browser
  if(!name||!/.+@.+/.test(email||'')||!/^\d{10}$/.test(phone||''))return res.status(400).json({error:'Please check your details.'});
  if(!sv)return res.status(400).json({error:'Please choose a valid service.'});
  if(!validSlot(date,slot))return res.status(400).json({error:'That time is not available. Please choose another.'});
  await freeExpired(date,slot);
  const ins=await db('bookings',{method:'POST',body:JSON.stringify({token:crypto.randomUUID(),name,email,phone,idea:String(idea||'').slice(0,200),date,slot,service:sv.id,status:'pending'})});
  if(ins.status===409)return res.status(409).json({error:'That time was just taken. Please choose another.'});
  if(!ins.ok)return res.status(502).json({error:'We could not hold your slot. Please try again.'});
  const [row]=await ins.json();let id;
  if(!process.env.RAZORPAY_KEY_ID&&process.env.ALLOW_TEST_PAYMENTS==='true')id='order_test_'+row.id; // preview mode, no money
  else{const r=await createRazorOrder({name,phone,date,slot,service:sv.id},sv.price);const o=await r.json();
    if(!r.ok){await db(`bookings?id=eq.${row.id}`,{method:'DELETE'});return res.status(502).json({error:'We could not start the payment.'})}id=o.id}
  await db(`bookings?id=eq.${row.id}`,{method:'PATCH',body:JSON.stringify({order_id:id})});
  res.json({id,amount:sv.price*100});
}
