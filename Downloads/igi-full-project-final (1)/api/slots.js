import {db} from './_db.js';
import {HOLD_MIN} from './_lib.js';
export default async function handler(req,res){
  const date=req.query.date;
  if(!/^\d{4}-\d{2}-\d{2}$/.test(date||''))return res.status(400).json({error:'Bad date'});
  const r=await db(`bookings?date=eq.${date}&status=in.(pending,confirmed)&select=slot,status,created_at`);
  if(!r.ok)return res.status(502).json({error:'Could not load slots'});
  const live=Date.now()-HOLD_MIN*6e4;
  res.setHeader('Cache-Control','no-store');
  res.json({taken:(await r.json()).filter(x=>x.status==='confirmed'||new Date(x.created_at).getTime()>live).map(x=>x.slot)});
}
