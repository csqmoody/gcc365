// Password-protected survey statistics page. Data comes from /api/survey?key=...
const HTML = `<!doctype html>
<html lang="zh-Hans"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>问卷统计 · 365恩典社区关怀中心</title>
<style>
body{margin:0;font-family:-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;background:#f4f7f5;color:#17352c}
.wrap{max-width:760px;margin:0 auto;padding:24px 18px 48px}
h1{font-size:24px;margin:8px 0 4px}.sub{color:#5a6f66;margin:0 0 20px}
.card{background:#fff;border:1px solid #dce6df;border-radius:14px;padding:18px;margin:14px 0}
.card h2{font-size:17px;margin:0 0 14px}
.row{display:grid;grid-template-columns:150px 1fr 44px;gap:10px;align-items:center;margin:8px 0;font-size:14px}
.bar{background:#e7efe9;border-radius:6px;height:16px;overflow:hidden}
.bar i{display:block;height:100%;background:#1d7a5f;border-radius:6px}
.num{text-align:right;font-weight:700}
input{font:inherit;padding:11px 12px;border:1px solid #c9d6cd;border-radius:9px;width:100%;box-sizing:border-box}
button{font:inherit;background:#1d7a5f;color:#fff;border:0;border-radius:9px;padding:11px 22px;margin-top:12px;cursor:pointer}
.err{color:#b3261e;font-weight:600}.big{font-size:34px;font-weight:800}
@media(max-width:560px){.row{grid-template-columns:110px 1fr 36px}}
</style></head><body><div class="wrap">
<h1>社区需求调查 · 统计</h1><p class="sub">365恩典社区关怀中心（内部查看）</p>
<div class="card" id="login"><h2>输入查看密码</h2>
<input type="password" id="key" placeholder="密码" autocomplete="current-password">
<p class="err" id="err"></p><button id="go">查看统计</button></div>
<div id="out"></div></div>
<script>
const NAMES={language:'语言与翻译',dmv:'DMV 与车辆',health:'保险资讯',tax:'税务',documents:'移民与证件',benefits:'加州福利',retirement:'退休与长者',tutoring:'儿童学习支持',college:'升学与奖学金',newcomer:'新移民安家',mental:'心理健康与家庭',community:'社区活动与互助'};
const LANGS={'zh-Hans':'简体中文','zh-Hant':'繁體中文',en:'English',other:'其他'};
function bars(title,obj,names){
 const entries=Object.entries(obj||{}).sort((a,b)=>b[1]-a[1]);
 if(!entries.length)return '<div class="card"><h2>'+title+'</h2><p>暂无数据</p></div>';
 const max=entries[0][1];
 return '<div class="card"><h2>'+title+'</h2>'+entries.map(([k,v])=>
  '<div class="row"><span>'+(names[k]||k)+'</span><span class="bar"><i style="width:'+Math.round(v/max*100)+'%"></i></span><span class="num">'+v+'</span></div>').join('')+'</div>';
}
async function load(){
 const key=document.getElementById('key').value.trim();
 const err=document.getElementById('err');err.textContent='';
 if(!key){err.textContent='请输入密码。';return;}
 try{
  const r=await fetch('/api/survey?key='+encodeURIComponent(key));
  if(r.status===403){err.textContent='密码不正确，请重试。';return;}
  if(!r.ok)throw new Error(r.status);
  const d=await r.json();
  sessionStorage.setItem('gcc365-stats-key',key);
  document.getElementById('login').style.display='none';
  document.getElementById('out').innerHTML=
   '<div class="card"><h2>总份数</h2><div class="big">'+d.total+'</div><p class="sub">最新一份：'+(d.latest?new Date(d.latest).toLocaleString('zh-CN',{timeZone:'America/Los_Angeles'}):'—')+'</p></div>'
   +bars('最紧迫程度（加权分：第1名3分 / 第2名2分 / 第3名1分）',d.topScores,NAMES)
   +bars('各服务被选次数（多选）',d.serviceCounts,NAMES)
   +bars('ZIP Code 分布',d.zipCounts,{})
   +bars('首选语言',d.langCounts,LANGS);
 }catch(e){err.textContent='读取失败，请稍后再试。';}
}
document.getElementById('go').onclick=load;
document.getElementById('key').addEventListener('keydown',e=>{if(e.key==='Enter')load();});
const saved=sessionStorage.getItem('gcc365-stats-key');
if(saved){document.getElementById('key').value=saved;load();}
</script></body></html>`;

export async function onRequest({request}) {
  const url = new URL(request.url);
  if (url.hostname !== 'gcc365.com') return new Response('Not found', {status: 404});
  return new Response(HTML, {headers: {
    'Content-Type': 'text/html; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    'X-Robots-Tag': 'noindex, nofollow'
  }});
}
