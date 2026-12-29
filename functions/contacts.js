const HTML = `<!doctype html><html lang="zh-Hans"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow">
<title>联系人名单 · GCC365</title><style>body{margin:0;font-family:Arial,"Noto Sans SC","PingFang SC","Microsoft YaHei",sans-serif;color:#17372e;background:#fbf8f1;line-height:1.7}
main{max-width:760px;margin:0 auto;padding:32px 20px 60px}h1{font-size:26px;margin:0 0 6px}.sub{color:#5a6f66;margin:0 0 22px}
.card{background:#fff;border:1px solid #e3ddd0;border-radius:14px;padding:20px;margin:0 0 16px}
input,textarea{width:100%;box-sizing:border-box;padding:12px;border:1px solid #cfc8b8;border-radius:10px;font:inherit;margin:6px 0 14px}
button{background:#14532d;color:#fff;border:0;border-radius:10px;padding:12px 22px;font:inherit;font-weight:700;cursor:pointer}
button.ghost{background:#fff;color:#14532d;border:1px solid #14532d}button.danger{background:#b3261e}
table{width:100%;border-collapse:collapse;font-size:15px}td,th{padding:8px 6px;border-bottom:1px solid #eee5d5;text-align:left;vertical-align:top}
.err{color:#b3261e}.ok{color:#14532d;font-weight:700}label{font-weight:700}</style></head><body><main>
<h1>同意接收通知的联系人</h1><p class="sub">只有勾选了“我同意接收活动通知”并留下电话/邮箱的人会出现在这里。名单只供 GCC365 活动通知使用，不要外传。</p>
<div class="card"><label>查看密码</label><input type="password" id="key" autocomplete="current-password">
<button id="load">查看名单</button> <button class="ghost" id="copyEmails">复制全部邮箱</button> <button class="ghost" id="copyPhones">复制全部电话</button>
<p id="msg"></p></div><div class="card" id="box" hidden></div>
<p><a href="/publish">发布活动通知</a> · <a href="/stats">问卷统计</a> · <a href="/">返回首页</a></p>
<script>
const $=id=>document.getElementById(id);let rows=[];
$('key').value=sessionStorage.getItem('gcc365-stats-key')||'';
async function load(){
 const key=$('key').value.trim();if(!key){$('msg').textContent='请先输入密码。';return;}
 $('msg').textContent='加载中…';
 try{
  const r=await fetch('/api/contacts?key='+encodeURIComponent(key));
  if(r.status===403){$('msg').innerHTML='<span class="err">密码不对，请重试。</span>';return;}
  if(!r.ok)throw 0;
  const d=await r.json();rows=d.contacts||[];
  sessionStorage.setItem('gcc365-stats-key',key);
  $('msg').innerHTML='<span class="ok">共 '+rows.length+' 位联系人。</span>';
  const esc=s=>String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  $('box').hidden=false;
  $('box').innerHTML=rows.length?'<table><tr><th>姓名</th><th>电话/邮箱</th><th>ZIP</th><th>语言</th><th>方便时间</th></tr>'+
   rows.map(c=>'<tr><td>'+esc(c.name)+'</td><td>'+esc(c.contact)+'</td><td>'+esc(c.zip)+'</td><td>'+esc(JSON.parse(c.languages||'[]').join(', '))+'</td><td>'+esc(JSON.parse(c.times||'[]').join(', '))+'</td></tr>').join('')+'</table>'
   :'<p>目前还没有人留下联系方式并同意通知。</p>';
 }catch(e){$('msg').innerHTML='<span class="err">加载失败，请稍后再试。</span>';}
}
$('load').onclick=load;
function copy(kind){
 const vals=rows.map(c=>c.contact).filter(v=>kind==='email'?v.includes('@'):!v.includes('@'));
 if(!vals.length){$('msg').textContent='名单里没有'+(kind==='email'?'邮箱':'电话')+'。';return;}
 navigator.clipboard.writeText(vals.join(', ')).then(()=>{$('msg').innerHTML='<span class="ok">已复制 '+vals.length+' 个'+(kind==='email'?'邮箱':'电话')+'，可粘贴到邮件密送（BCC）或短信群发。</span>';});
}
$('copyEmails').onclick=()=>copy('email');$('copyPhones').onclick=()=>copy('phone');
if($('key').value)load();
</script></main></body></html>`;
export async function onRequest(){
 return new Response(HTML,{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','X-Robots-Tag':'noindex,nofollow'}});
}
