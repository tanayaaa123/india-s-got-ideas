import {db} from './_db.js';
import {SERVICE} from '../src/services.js';
import {validSlot,startsAt,freeExpired,refund,mail,CHANGE_HOURS} from './_lib.js';
const svc=b=>SERVICE[b.service]||SERVICE.validate;
const pub=b=>({service:svc(b).id,title:svc(b).title,price:svc(b).price,name:b.name,email:b.email,date:b.date,slot:b.slot,status:b.status,hours:CHANGE_HOURS,canChange:b.status==='confirmed'&&startsAt(b.date,b.slot).getTime()-Date.now()>CHANGE_HOURS*36e5});
// The secret link (token) is the customer's key. GET shows the booking, POST changes or cancels it.
export default async function handler(req,res){
  const token=(req.method==='GET'?req.query.token:req.body?.token)||'';
  if(!/^[0-9a-f-]{36}$/.test(token))return res.status(400).json({error:'This link is not valid.'});
  const r=await db(`bookings?token=eq.${token}&status=in.(confirmed,cancelled)&select=*`);
  const [b]=r.ok?await r.json():[];
  if(!b)return res.status(404).json({error:'We could not find this booking.'});
  if(req.method==='GET')return res.json(pub(b));
  if(req.method!=='POST')return res.status(405).end();
  if(!pub(b).canChange)return res.status(403).json({error:`You can change a booking up to ${CHANGE_HOURS} hours before the call. Please contact us.`});
  const {action,date,slot}=req.body;
  if(action==='cancel'){
    const rf=await refund(b);
    await db(`bookings?id=eq.${b.id}`,{method:'PATCH',body:JSON.stringify({status:'cancelled',refund:rf})});
    await mail(b,{subject:'Your booking is cancelled',body:`Hi ${b.name},\n\nYour call on ${b.date} at ${b.slot} is cancelled.${rf==='done'?` Your ₹${svc(b).price} refund has started and takes 5 to 7 working days.`:rf==='failed'?` We will refund your ₹${svc(b).price} by hand soon.`:''}\n`});
    return res.json({...pub({...b,status:'cancelled'}),refund:rf});
  }
  if(action==='reschedule'){
    if(!validSlot(date,slot))return res.status(400).json({error:'That time is not available.'});
    await freeExpired(date,slot);
    const u=await db(`bookings?id=eq.${b.id}&status=eq.confirmed`,{method:'PATCH',body:JSON.stringify({date,slot})});
    if(u.status===409)return res.status(409).json({error:'That time was just taken. Please choose another.'});
    if(!u.ok)return res.status(502).json({error:'We could not change the time. Please try again.'});
    await mail(b,{subject:'Your call has a new time',body:`Hi ${b.name},\n\nYour call is now on ${date} at ${slot} (Indian time).\n\nManage it here: ${process.env.SITE_URL}/manage/${b.token}\n`});
    return res.json(pub({...b,date,slot}));
  }
  res.status(400).json({error:'Unknown action'});
}
