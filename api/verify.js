import crypto from 'crypto';
export default function handler(req,res){
  const {razorpay_order_id:o,razorpay_payment_id:p,razorpay_signature:s}=req.body||{};
  const h=crypto.createHmac('sha256',process.env.RAZORPAY_KEY_SECRET||'').update(`${o}|${p}`).digest('hex');
  return h===s?res.json({ok:true}):res.status(400).json({ok:false});
}
