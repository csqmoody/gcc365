// Admin: list survey contacts who consented to event notifications. Password required.
const headers={'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'};
const reply=(b,s=200)=>new Response(JSON.stringify(b),{status:s,headers});
export async function onRequest({request,env}){
 const url=new URL(request.url);
 if(url.hostname!=='gcc365.com')return reply({error:'Not found'},404);
 if(request.method!=='GET')return reply({error:'Method not allowed'},405);
 if(!env.SURVEY_ADMIN_KEY)return reply({error:'Not configured'},503);
 if(url.searchParams.get('key')!==env.SURVEY_ADMIN_KEY)return reply({error:'Forbidden'},403);
 try{
  const db=env.GCC365_STATS;
  await db.prepare("CREATE TABLE IF NOT EXISTS survey_responses(id INTEGER PRIMARY KEY AUTOINCREMENT,created_at TEXT NOT NULL,name TEXT,zip TEXT,services TEXT,top3 TEXT,other TEXT,languages TEXT,barriers TEXT,times TEXT,contact TEXT,notify INTEGER,volunteer TEXT,volunteer_note TEXT,note TEXT,lang TEXT)").run();
  const {results}=await db.prepare("SELECT created_at,name,zip,contact,languages,times,volunteer FROM survey_responses WHERE notify=1 AND contact IS NOT NULL AND contact<>'' ORDER BY id DESC LIMIT 2000").all();
  return reply({total:results.length,contacts:results});
 }catch(e){return reply({error:'Unavailable'},503);}
}
