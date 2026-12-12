// Runs on Vercel. Needs RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in the project settings.
export default async function handler(req,res){
  if(req.method!=='POST')return res.status(405).end();
  const {name,email,phone,idea,date,slot}=req.body||{};
  if(!name||!email||!/^\d{10}$/.test(phone||'')||!date||!slot)return res.status(400).json({error:'Missing details'});
  const auth=Buffer.from(`${process.env.RAZORPAY_KEY_ID}:${process.env.RAZORPAY_KEY_SECRET}`).toString('base64');
  const r=await fetch('https://api.razorpay.com/v1/orders',{method:'POST',headers:{Authorization:`Basic ${auth}`,'Content-Type':'application/json'},
    body:JSON.stringify({amount:49900,currency:'INR',receipt:`idea-${Date.now()}`,notes:{name,email,phone,date,slot,idea:String(idea||'').slice(0,200)}})});
  const o=await r.json();return r.ok?res.json({id:o.id,amount:o.amount}):res.status(502).json({error:'Order failed'});
}
