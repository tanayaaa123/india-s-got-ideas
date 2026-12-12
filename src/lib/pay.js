// Real payments use Razorpay (UPI incl. Google Pay and PhonePe, cards). Set VITE_RAZORPAY_KEY_ID to switch it on.
const KEY=import.meta.env.VITE_RAZORPAY_KEY_ID;
export const demoMode=!KEY;
const load=()=>new Promise((ok,no)=>{if(window.Razorpay)return ok();const s=document.createElement('script');s.src='https://checkout.razorpay.com/v1/checkout.js';s.onload=ok;s.onerror=()=>no(new Error('The payment window did not load. Check your internet and try again.'));document.body.appendChild(s)});
const post=(u,b)=>fetch(u,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)});
export async function pay(b){
  await load();const r=await post('/api/create-order',b);if(!r.ok)throw new Error('We could not start the payment. Please try again.');const o=await r.json();
  return new Promise((ok,no)=>new window.Razorpay({key:KEY,order_id:o.id,amount:o.amount,currency:'INR',name:'India’s Got Ideas',description:'Validate your idea',prefill:{name:b.name,email:b.email,contact:b.phone},theme:{color:'#4936F5'},
    handler:async x=>{const v=await post('/api/verify',x);v.ok?ok(x.razorpay_payment_id):no(new Error('We could not confirm the payment. If money was taken, contact us with your payment ID.'))},
    modal:{ondismiss:()=>no(new Error('Payment was cancelled.'))}}).open());
}
