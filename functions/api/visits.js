// Aggregate page views only. No IP addresses, cookies or personal details stored.
const headers={'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'};
const reply=(body,status=200)=>new Response(JSON.stringify(body),{status,headers});
function todayKey(){const p=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).map(({type,value})=>[type,value]));return p.year+'-'+p.month+'-'+p.day;}
export async function onRequest({request,env}){
 const url=new URL(request.url);
 if(url.hostname!=='gcc365.com')return reply({error:'Not found'},404);
 if(request.method!=='POST'&&request.method!=='GET')return reply({error:'Method not allowed'},405);
 if(request.method==='POST'&&(request.headers.get('Origin')!==url.origin||request.headers.get('Sec-Fetch-Site')==='cross-site'))return reply({error:'Forbidden'},403);
 try{
  const day=todayKey(),db=env.GCC365_STATS;
  const query=request.method==='POST'
   ?db.prepare("INSERT INTO pageviews(day,views) VALUES ('_total',1),(?1,1) ON CONFLICT(day) DO UPDATE SET views=pageviews.views+1 RETURNING day,views")
   :db.prepare("SELECT day,views FROM pageviews WHERE day IN ('_total',?1)");
  const {results}=await query.bind(day).all();
  const rows=Object.fromEntries(results.map(r=>[r.day,r.views]));
  return reply({total:rows._total??0,today:rows[day]??0});
 }catch(error){console.error('GCC365 pageview counter unavailable');return reply({error:'Counter unavailable'},503);}
}
