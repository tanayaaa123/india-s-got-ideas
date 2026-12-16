// Talks to Supabase from the server only. The service key must never be sent to the browser.
const U=process.env.SUPABASE_URL,K=process.env.SUPABASE_SERVICE_KEY;
export const db=(path,opt={})=>fetch(`${U}/rest/v1/${path}`,{...opt,headers:{apikey:K,Authorization:`Bearer ${K}`,'Content-Type':'application/json',Prefer:'return=representation',...opt.headers}});
