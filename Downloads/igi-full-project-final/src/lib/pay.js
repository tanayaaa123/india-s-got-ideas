// Real payments use Razorpay (UPI incl. Google Pay and PhonePe, cards). Set VITE_RAZORPAY_KEY_ID to switch it on.
const KEY=import.meta.env.VITE_RAZORPAY_KEY_ID;
export const demoMode=!KEY;
const load=()=>new Promise((ok,no)=>{if(window.Razorpay)return ok();const s=document.createElement('script');s.src='https://checkout.razorpay.com/v1/checkout.js';s.onload=ok;s.onerror=()=>no(new Error('The payment window did not load. Check your internet and try again.'));document.body.appendChild(s)});
export const post=(u,b)=>fetch(u,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)});
export const fail=async(r,m)=>{let e;try{e=(await r.json()).error}catch{}return new Error(e||m)};
// Step 1: hold the slot and start the order. Throws if the time was just taken.
export async function hold(b){const r=await post('/api/create-order',b);if(!r.ok){const e=await fail(r,'We could not start the payment. Please try again.');e.status=r.status;throw e}return r.json()}
// Step 2: confirm the payment. Returns the booking link token.
export async function confirm(x){const r=await post('/api/verify',x);if(!r.ok)throw await fail(r,'We could not confirm the payment. If money was taken, contact us with your payment ID.');return r.json()}
export async function pay(b,o,title='Validate your idea'){await load();
  return new Promise((ok,no)=>new window.Razorpay({key:KEY,order_id:o.id,amount:o.amount,currency:'INR',name:'India’s Got Ideas',description:title,prefill:{name:b.name,email:b.email,contact:b.phone},theme:{color:'#4936F5'},
    handler:async x=>{try{ok(await confirm(x))}catch(e){no(e)}},modal:{ondismiss:()=>no(new Error('Payment was cancelled.'))}}).open());
}
