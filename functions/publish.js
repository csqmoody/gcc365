const HTML = `<!doctype html><html lang="zh-Hans"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow">
<title>发布活动通知 · GCC365</title><style>body{margin:0;font-family:Arial,"Noto Sans SC","PingFang SC","Microsoft YaHei",sans-serif;color:#17372e;background:#fbf8f1;line-height:1.7}
main{max-width:760px;margin:0 auto;padding:32px 20px 60px}h1{font-size:26px;margin:0 0 6px}.sub{color:#5a6f66;margin:0 0 22px}
.card{background:#fff;border:1px solid #e3ddd0;border-radius:14px;padding:20px;margin:0 0 16px}
input,textarea{width:100%;box-sizing:border-box;padding:12px;border:1px solid #cfc8b8;border-radius:10px;font:inherit;margin:6px 0 14px}
button{background:#14532d;color:#fff;border:0;border-radius:10px;padding:12px 22px;font:inherit;font-weight:700;cursor:pointer}
button.ghost{background:#fff;color:#14532d;border:1px solid #14532d}button.danger{background:#b3261e}
table{width:100%;border-collapse:collapse;font-size:15px}td,th{padding:8px 6px;border-bottom:1px solid #eee5d5;text-align:left;vertical-align:top}
.err{color:#b3261e}.ok{color:#14532d;font-weight:700}label{font-weight:700}</style></head><body><main>
<h1>发布活动通知</h1><p class="sub">发布后会立即显示在网站首页顶部。通知联系人时，到<a href="/contacts">联系人名单</a>复制邮箱/电话，用 info@gcc365.com 密送群发或短信发送。</p>
<div class="card"><label>管理密码</label><input type="password" id="key" autocomplete="current-password">
<label>通知标题</label><input type="text" id="title" maxlength="120" placeholder="例如：新移民生活资讯讲座">
<label>活动日期/时间（选填）</label><input type="text" id="eventDate" maxlength="40" placeholder="例如：2027年1月18日 周六上午10点">
<label>通知内容</label><textarea id="body" rows="6" maxlength="2000" placeholder="地点、内容、报名方式、联系电话…"></textarea>
<button id="pub">发布到网站</button><p id="msg"></p></div>
<div class="card"><h2 style="margin-top:0;font-size:19px">当前已发布</h2><div id="list">加载中…</div></div>
<p><a href="/contacts">联系人名单</a> · <a href="/stats">问卷统计</a> · <a href="/">返回首页</a></p>
<script>
const $=id=>document.getElementById(id);
$('key').value=sessionStorage.getItem('gcc365-stats-key')||'';
const esc=s=>String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
async function refresh(){
 try{
  const d=await (await fetch('/api/announce')).json();
  const a=d.announcements||[];
  $('list').innerHTML=a.length?a.map(x=>'<div style="border-bottom:1px solid #eee5d5;padding:10px 0"><b>'+esc(x.title)+'</b>'+
   (x.event_date?' <span style="color:#5a6f66">'+esc(x.event_date)+'</span>':'')+
   '<div>'+esc(x.body).replace(/\n/g,'<br>')+'</div>'+
   '<button class="danger" data-del="'+x.id+'" style="padding:6px 14px;margin-top:6px">删除这条</button></div>').join('')
   :'<p>暂无通知。</p>';
  document.querySelectorAll('[data-del]').forEach(b=>b.onclick=async()=>{
   const key=$('key').value.trim();if(!key){$('msg').textContent='请先输入管理密码再删除。';return;}
   const r=await fetch('/api/announce',{method:'DELETE',headers:{'Content-Type':'application/json'},body:JSON.stringify({key,id:Number(b.dataset.del)})});
   $('msg').innerHTML=r.ok?'<span class="ok">已删除。</span>':'<span class="err">删除失败，密码对吗？</span>';refresh();
  });
 }catch(e){$('list').textContent='加载失败。';}
}
$('pub').onclick=async()=>{
 const key=$('key').value.trim(),title=$('title').value.trim(),body=$('body').value.trim(),eventDate=$('eventDate').value.trim();
 if(!key){$('msg').textContent='请先输入管理密码。';return;}
 if(!title||!body){$('msg').textContent='标题和内容都要填。';return;}
 $('msg').textContent='发布中…';
 try{
  const r=await fetch('/api/announce',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({key,title,body,eventDate})});
  if(r.status===403){$('msg').innerHTML='<span class="err">密码不对，请重试。</span>';return;}
  if(!r.ok)throw 0;
  sessionStorage.setItem('gcc365-stats-key',key);
  $('msg').innerHTML='<span class="ok">已发布到网站首页。</span>下一步：到<a href="/contacts">联系人名单</a>复制邮箱/电话，群发通知。';
  $('title').value='';$('body').value='';$('eventDate').value='';refresh();
 }catch(e){$('msg').innerHTML='<span class="err">发布失败，请稍后再试。</span>';}
};
refresh();
</script></main></body></html>`;
export async function onRequest(){
 return new Response(HTML,{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','X-Robots-Tag':'noindex,nofollow'}});
}
