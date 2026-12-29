// Community needs survey. Stores only what the respondent submits; no IP or cookies.
const headers={'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'};
const reply=(body,status=200)=>new Response(JSON.stringify(body),{status,headers});
const SERVICE_IDS=['language','dmv','health','tax','documents','benefits','retirement','tutoring','college','newcomer','mental','community'];
const clean=(v,max)=>typeof v==='string'?v.trim().slice(0,max):'';
const cleanList=(v,allowed,max)=>Array.isArray(v)?[...new Set(v.filter(x=>allowed.includes(x)))].slice(0,max):[];

export async function onRequest({request,env}){
 const url=new URL(request.url);
 if(url.hostname!=='gcc365.com')return reply({error:'Not found'},404);
 const db=env.GCC365_STATS;
 if(request.method==='GET'){
  if(!env.SURVEY_ADMIN_KEY)return reply({error:'Stats not configured'},503);
  if(url.searchParams.get('key')!==env.SURVEY_ADMIN_KEY)return reply({error:'Forbidden'},403);
  try{
   await db.prepare("CREATE TABLE IF NOT EXISTS survey_responses(id INTEGER PRIMARY KEY AUTOINCREMENT,created_at TEXT NOT NULL,name TEXT,zip TEXT,services TEXT,top3 TEXT,other TEXT,languages TEXT,barriers TEXT,times TEXT,contact TEXT,notify INTEGER,volunteer TEXT,volunteer_note TEXT,note TEXT,lang TEXT)").run();
   const {results}=await db.prepare("SELECT zip,services,top3,languages,created_at FROM survey_responses ORDER BY id DESC LIMIT 5000").all();
   const serviceCounts={},topScores={},zipCounts={},langCounts={};
   for(const r of results){
    for(const s of JSON.parse(r.services||'[]'))serviceCounts[s]=(serviceCounts[s]||0)+1;
    JSON.parse(r.top3||'[]').forEach((s,i)=>{topScores[s]=(topScores[s]||0)+(3-i);});
    if(r.zip)zipCounts[r.zip]=(zipCounts[r.zip]||0)+1;
    for(const l of JSON.parse(r.languages||'[]'))langCounts[l]=(langCounts[l]||0)+1;
   }
   return reply({total:results.length,serviceCounts,topScores,zipCounts,langCounts,latest:results[0]?.created_at||null});
  }catch(e){console.error('survey stats unavailable');return reply({error:'Unavailable'},503);}
 }
 if(request.method!=='POST')return reply({error:'Method not allowed'},405);
 if(request.headers.get('Origin')!==url.origin||request.headers.get('Sec-Fetch-Site')==='cross-site')return reply({error:'Forbidden'},403);
 let data;
 try{data=await request.json();}catch{return reply({error:'Bad request'},400);}
 if(data.website)return reply({ok:true}); // honeypot: silently accept bots
 const zip=clean(data.zip,10);
 const services=cleanList(data.services,SERVICE_IDS,12);
 const top3=cleanList(data.top3,SERVICE_IDS,3).filter(s=>services.includes(s));
 if(!/^\d{5}$/.test(zip))return reply({error:'zip'},400);
 if(!services.length)return reply({error:'services'},400);
 if(data.consent!==true)return reply({error:'consent'},400);
 try{
  await db.prepare("CREATE TABLE IF NOT EXISTS survey_responses(id INTEGER PRIMARY KEY AUTOINCREMENT,created_at TEXT NOT NULL,name TEXT,zip TEXT,services TEXT,top3 TEXT,other TEXT,languages TEXT,barriers TEXT,times TEXT,contact TEXT,notify INTEGER,volunteer TEXT,volunteer_note TEXT,note TEXT,lang TEXT)").run();
  await db.prepare("INSERT INTO survey_responses(created_at,name,zip,services,top3,other,languages,barriers,times,contact,notify,volunteer,volunteer_note,note,lang) VALUES(?1,?2,?3,?4,?5,?6,?7,?8,?9,?10,?11,?12,?13,?14,?15)")
   .bind(new Date().toISOString(),clean(data.name,80),zip,JSON.stringify(services),JSON.stringify(top3),clean(data.other,200),
    JSON.stringify(cleanList(data.languages,['zh-Hans','zh-Hant','en','other'],4)),
    JSON.stringify(cleanList(data.barriers,['transport','time','english','unknown','other','none'],6)),
    JSON.stringify(cleanList(data.times,['weekday-day','weekday-evening','saturday','sunday','online'],5)),
    clean(data.contact,120),data.notify===true?1:0,
    ['yes','maybe','no'].includes(data.volunteer)?data.volunteer:'',
    clean(data.volunteerNote,200),clean(data.note,1000),clean(data.lang,10)).run();
  return reply({ok:true});
 }catch(e){console.error('survey store unavailable');return reply({error:'Unavailable'},503);}
}
