// Announcements: public GET latest; admin POST/DELETE with password.
const headers={'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'};
const reply=(b,s=200)=>new Response(JSON.stringify(b),{status:s,headers});
const clean=(v,max)=>typeof v==='string'?v.trim().slice(0,max):'';
async function table(db){await db.prepare("CREATE TABLE IF NOT EXISTS announcements(id INTEGER PRIMARY KEY AUTOINCREMENT,created_at TEXT NOT NULL,title TEXT NOT NULL,body TEXT NOT NULL,event_date TEXT)").run();}
export async function onRequest({request,env}){
 const url=new URL(request.url);
 if(url.hostname!=='gcc365.com')return reply({error:'Not found'},404);
 const db=env.GCC365_STATS;
 try{
  await table(db);
  if(request.method==='GET'){
   const {results}=await db.prepare("SELECT id,created_at,title,body,event_date FROM announcements ORDER BY id DESC LIMIT 5").all();
   return reply({announcements:results});
  }
  if(!env.SURVEY_ADMIN_KEY)return reply({error:'Not configured'},503);
  let data; try{data=await request.json();}catch{return reply({error:'Bad request'},400);}
  if(data.key!==env.SURVEY_ADMIN_KEY)return reply({error:'Forbidden'},403);
  if(request.method==='POST'){
   const title=clean(data.title,120),body=clean(data.body,2000),eventDate=clean(data.eventDate,40);
   if(!title||!body)return reply({error:'title/body required'},400);
   await db.prepare("INSERT INTO announcements(created_at,title,body,event_date) VALUES(?1,?2,?3,?4)")
    .bind(new Date().toISOString(),title,body,eventDate).run();
   return reply({ok:true});
  }
  if(request.method==='DELETE'){
   const id=Number(data.id);
   if(!Number.isInteger(id)||id<1)return reply({error:'id required'},400);
   await db.prepare("DELETE FROM announcements WHERE id=?1").bind(id).run();
   return reply({ok:true});
  }
  return reply({error:'Method not allowed'},405);
 }catch(e){return reply({error:'Unavailable'},503);}
}
