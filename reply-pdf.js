/* 把問卷回覆排成 A4 PDF（沿用問卷視覺），在瀏覽器內完成，不經過其他伺服器。 */
(() => {
const W=794,H=1123,PADX=56,BODY_TOP=74,BODY_BOTTOM=1123-48;
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const empty=v=>v==null||v==='';
const CSS=`
.rp{position:absolute;left:0;top:0;width:${W}px;color:#262626;font:14px/1.7 "Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif;text-align:left}
.rp *{box-sizing:border-box;animation:none!important;transition:none!important;text-wrap:wrap}
.rp-page{position:relative;width:${W}px;height:${H}px;background:#fff;overflow:hidden}
.rp-top{position:absolute;left:${PADX}px;right:${PADX}px;top:26px;height:30px;border-bottom:1px solid #e1e3e6;font-size:11px;color:#6b6b6b;display:flex;justify-content:space-between}
.rp-foot{position:absolute;left:${PADX}px;right:${PADX}px;bottom:22px;font-size:11px;color:#6b6b6b;display:flex;justify-content:space-between}
.rp-body{position:absolute;left:${PADX}px;right:${PADX}px;top:${BODY_TOP}px}
.rp-body::after,.rp-b::after{content:"";display:table;clear:both}
.rp-cover{display:flex;justify-content:space-between;align-items:flex-start;padding:6px 0 20px}
.rp-cover .is{height:26px;width:auto;display:block;margin-bottom:26px}
.rp-cover .mm{width:112px;height:112px;border-radius:4px;display:block}
.rp-cover h1{font-size:28px;line-height:1.4;margin:0;font-weight:700}
.rp-meta{display:flex;background:#f2f3f5;border-left:4px solid #c1ff8c;border-radius:4px;padding:14px 18px;margin-bottom:8px}
.rp-meta div{flex:1}.rp-meta small{display:block;font-size:11px;color:#6b6b6b}.rp-meta b{font-size:14px;font-weight:700}
.rp-sec{padding:20px 0 8px}
.rp-sec i{display:block;width:28px;height:4px;border-radius:2px;background:#c1ff8c;margin-bottom:8px}
.rp-sec h2{font-size:21px;line-height:1.4;margin:0;font-weight:700}
.rp-sec h2 small{font-size:12px;font-weight:400;color:#6b6b6b;margin-left:10px}
.rp-grp{font-size:12px;font-weight:700;color:#5f7f4f;padding:12px 0 4px;border-bottom:2px solid #c1ff8c;margin-bottom:2px}
.rp-q{padding:11px 0 11px;border-top:1px solid #e1e3e6}
.rp-q.first,.rp-b:first-child>.rp-q:first-child{border-top:0}
.rp-h{display:flex;align-items:flex-start;margin-bottom:8px}
.rp-n{flex:none;width:44px;height:21px;border-radius:11px;border:1px solid #d3d6da;font-size:12px;line-height:17px;font-weight:700;text-align:center;color:#6b6b6b;margin:2px 10px 0 0}
.rp-n.ok{background:#c1ff8c;border-color:#262626;color:#262626}
.rp-t{font-size:14.5px;font-weight:700;line-height:1.7}
.rp-a{margin-left:54px}
.rp-o{display:flex;align-items:flex-start;padding:2px 0;color:#9a9da1;font-size:13px}
.rp-o .m{flex:none;position:relative;width:14px;height:14px;border:1px solid #c4c7cb;border-radius:3px;margin:4px 9px 0 0;background:#fff}
.rp-o.r .m{border-radius:50%}
.rp-o.on{color:#262626;font-weight:700;background:#effde2;border-radius:4px;margin:1px 0 1px -8px;padding:3px 8px}
.rp-o.on .m{background:#262626;border-color:#262626}
.rp-o.on .m::after{content:"";position:absolute;left:3px;top:3px;width:6px;height:6px;border-radius:3px;background:#c1ff8c}
.rp-cols{display:flex;flex-wrap:wrap}.rp-cols .rp-o{width:50%;padding-right:10px}.rp-cols .rp-o.on{width:calc(50% - 6px);margin:1px 14px 1px -8px}
.rp-x{background:#f2f3f5;border-radius:4px;padding:9px 13px;white-space:pre-wrap;overflow-wrap:anywhere;font-size:14px}
.rp-x.o{margin-top:6px}.rp-x small{display:block;font-size:11px;color:#5f7f4f;font-weight:700}
.rp-none{color:#9a9da1;font-size:13px}
.rp-r{display:flex;border-top:1px solid #eceef0;padding:6px 0}.rp-r:first-child{border-top:0}
.rp-r span{flex:0 0 42%;padding-right:14px;color:#6b6b6b;font-size:13px}.rp-r b{flex:1;font-weight:700;white-space:pre-wrap;overflow-wrap:anywhere}
.rp-fh{display:flex;align-items:center;font-size:16px;font-weight:700;padding:14px 0 8px;border-top:1px solid #e1e3e6}
.rp-fh.first{border-top:0;padding-top:4px}
.rp-lb{font-size:11.5px;font-weight:700;color:#6b6b6b;padding-bottom:4px}.rp-lb.me{color:#5f7f4f;padding-top:10px}
.rp-og{display:flex;font-size:12.5px;line-height:1.65;padding:5px 0;border-top:1px solid #eceef0;color:#6b6b6b}
.rp-og b{flex:0 0 32%;padding-right:16px;color:#262626;font-weight:700}.rp-og b small{display:block;font-size:11px;color:#5f7f4f}
.rp-og span{flex:1}
.rp-oh{font-size:12px;font-weight:700;color:#5f7f4f;padding:8px 0 4px}
.rp-fx{background:#effde2;border-left:4px solid #c1ff8c;border-radius:4px;padding:10px 14px;white-space:pre-wrap;overflow-wrap:anywhere;font-size:14px}
.rp-tb{width:100%;border-collapse:collapse;font-size:13.5px}
.rp-tb th{font-size:11.5px;color:#6b6b6b;text-align:left;font-weight:700;background:#f2f3f5;padding:5px 10px}
.rp-tb td{border-bottom:1px solid #e1e3e6;padding:6px 10px;overflow-wrap:anywhere}
`;
/* 很長的文字切成幾塊，才能跨頁而不被截斷 */
function chunks(t,max=420){
 const out=[];let cur='';
 for(let p of String(t).split('\n')){
  while(p.length>max){if(cur){out.push(cur);cur=''}out.push(p.slice(0,max));p=p.slice(max)}
  if(cur&&(cur.length+p.length>max||cur.split('\n').length>=14)){out.push(cur);cur=p}else cur=cur?cur+'\n'+p:p;
 }
 if(cur||!out.length)out.push(cur);
 return out;
}
/* 回傳一題的內容，陣列的每一項是一個不可再切的區塊 */
function answer(q,a){
 const none='<div class="rp-none">未填</div>',box=(t,l)=>`<div class="rp-x${l?' o':''}">${l?`<small>${l}</small>`:''}${esc(t)}</div>`;
 const row=(l,v)=>`<div class="rp-r"><span>${esc(l)}</span>${empty(v)?'<span class="rp-none">未填</span>':`<b>${esc(v)}</b>`}</div>`;
 if(q.k==='single'||q.k==='multi'||q.k==='select'){
  const sel=q.k==='multi'?(a[q.id]||[]):empty(a[q.id])?[]:[Number(a[q.id])];
  const opts=q.opts.map(o=>typeof o==='string'?{t:o}:o),cols=opts.length>3&&opts.every(o=>o.t.length<=17);
  let h=`<div class="${cols?'rp-cols':''}">`+opts.map((o,j)=>`<div class="rp-o${q.k==='multi'?'':' r'}${sel.includes(j)?' on':''}"><span class="m"></span><span>${esc(o.t)}</span></div>`).join('')+'</div>';
  if(!sel.length)h+=none;
  if(a[q.id+'_o'])h+=box(a[q.id+'_o'],'其他說明');
  return[h];
 }
 if(q.k==='text')return empty(a[q.id])?[none]:chunks(a[q.id]).map(t=>box(t));
 if(q.k==='fields')return[q.f.map((f,j)=>row(f,a[q.id+'_'+j])).join('')];
 const pick=j=>{const v=a[q.id+'_'+j];return empty(v)?'':q.opts[v]};
 if(q.k==='rank')return[[0,1,2].map(r=>row(`第 ${r+1} 名`,pick(r))).join('')];
 if(q.k==='matrix')return[q.rows.map((r,j)=>row(r,pick(j))).join('')];
 if(q.k==='table'){
  const rows=[];for(let r=0;r<q.rows;r++){const c=q.cols.map((_,ci)=>a[`${q.id}_r${r}c${ci}`]||'');if(c.some(Boolean))rows.push(c)}
  return[rows.length?`<table class="rp-tb"><tr>${q.cols.map(c=>`<th>${esc(c.t||c)}</th>`).join('')}</tr>${rows.map(c=>`<tr>${c.map(v=>`<td>${v===''?'－':esc(v)}</td>`).join('')}</tr>`).join('')}</table>`:none];
 }
 return[none];
}
function blocks({title,client,sections,feedback,a,isDone,stamp}){
 const all=sections.flatMap(s=>s.qs).filter(q=>q.n),out=[];
 out.push(`<div class="rp-cover"><div><img class="is" src="is-logo.png" alt=""><h1>${esc(client)}<br>${esc(title)}</h1></div><img class="mm" src="logo.jpg" alt=""></div>
 <div class="rp-meta"><div><small>填寫單位</small><b>${esc(client)}</b></div><div><small>送出時間</small><b>${esc(stamp)}</b></div><div><small>完成度</small><b>已回答 ${all.filter(isDone).length}／${all.length} 題</b></div></div>`);
 const sec=(n,s)=>`<div class="rp-sec"><i></i><h2>${esc(n)}${s?`<small>${s}</small>`:''}</h2></div>`;
 const push=(lead,head,parts,first)=>parts.forEach((p,i)=>out.push(i?`<div class="rp-a" style="padding-bottom:8px">${p}</div>`:`${lead}<div class="rp-q${first?' first':''}">${head}<div class="rp-a">${p}</div></div>`));
 let lead=sec('需求理解的勘誤與補充');
 if(!feedback.length)out.push(lead+'<div class="rp-none">未填</div>');
 feedback.forEach(([l,v,orig=[]],i)=>{
  const at=out.length;
  lead+=`<div class="rp-fh${i?'':' first'}">${esc(l)}</div>`;
  if(orig.length)lead+='<div class="rp-lb">文件原文</div>';
  orig.forEach(o=>{
   if(o.head){lead+=`<div class="rp-oh">${esc(o.head)}</div>`;return}
   out.push(`${lead}<div class="rp-og"><b>${o.tag?`<small>${esc(o.tag)}</small>`:''}${esc(o.title)}</b><span>${o.text.map(esc).join('<br>')}</span></div>`);lead='';
  });
  chunks(v).forEach((t,k)=>{out.push(`${lead}${k?'<div style="height:6px"></div>':'<div class="rp-lb me">客戶的勘誤與補充</div>'}<div class="rp-fx">${esc(t)}</div>`);lead=''});
  /* 原文與回覆盡量排在同一頁：標記這一組有幾個區塊 */
  out[at]=`<!--keep:${out.length-at}-->`+out[at];
  out.push('<div style="height:10px"></div>');
 });
 sections.forEach(s=>{
  const qs=s.qs.filter(q=>q.n);lead=sec(s.name,`已回答 ${qs.filter(isDone).length}／${qs.length} 題`);let first=true;
  s.qs.forEach(q=>{
   if(q.k==='group'){lead+=`<div class="rp-grp">${esc(q.t)}</div>`;first=true;return}
   if(q.t==='其他說明'&&!isDone(q))return;
   const parts=answer(q,a);
   push(lead,`<div class="rp-h">${q.n?`<span class="rp-n${isDone(q)?' ok':''}">${esc(q.n)}</span>`:'<span style="flex:none;width:54px"></span>'}<span class="rp-t">${esc(q.t)}</span></div>`,parts,first);
   lead='';first=false;
  });
 });
 return out;
}
const script=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>{s.remove();no(new Error('load '+src))};document.head.append(s)});
let libs;
const load=()=>libs||(libs=Promise.all([window.html2canvas||script('vendor/html2canvas.min.js'),window.jspdf||script('vendor/jspdf.umd.min.js')]).catch(e=>{libs=null;throw e}));
const limit=(p,ms)=>Promise.race([p,new Promise(r=>setTimeout(r,ms))]);
async function build(d){
 await load();
 const clip=document.createElement('div');clip.setAttribute('aria-hidden','true');
 clip.style.cssText='position:absolute;left:0;top:0;width:0;height:0;overflow:hidden;pointer-events:none';
 const host=document.createElement('div');host.className='rp';
 const st=document.createElement('style');st.textContent=CSS;clip.append(st,host);document.body.append(clip);
 try{
  const list=blocks(d),max=BODY_BOTTOM-BODY_TOP,pages=[];let body;
  const page=()=>{const p=document.createElement('div');p.className='rp-page';p.innerHTML='<div class="rp-top"></div><div class="rp-body"></div><div class="rp-foot"></div>';host.append(p);pages.push(p);body=p.querySelector('.rp-body')};
  /* 先把全部內容放進去，等字型與圖片載入後再量高度 */
  const probe=document.createElement('div');probe.style.width=(W-PADX*2)+'px';
  const els=list.map(h=>{const e=document.createElement('div');e.className='rp-b';e.innerHTML=h;return e});
  probe.append(...els);host.append(probe);
  const f='"Noto Sans TC"',txt=probe.textContent+'0123456789／｜頁共第需求確認回覆';
  await limit(Promise.all([document.fonts?.load?.(`400 14px ${f}`,txt),document.fonts?.load?.(`700 14px ${f}`,txt),...[...probe.querySelectorAll('img')].map(i=>i.decode().catch(()=>{}))]).catch(()=>{}),8000);
  page();
  for(let i=0;i<els.length;i++){
   const e=els[i],keep=+(list[i].match(/^<!--keep:(\d+)-->/)||[])[1]||0;
   if(keep&&body.children.length){const need=els.slice(i,i+keep).reduce((n,x)=>n+x.offsetHeight,0);if(need<=max&&body.offsetHeight+need>max)page()}
   body.append(e);
   if(body.offsetHeight>max&&body.children.length>1){page();body.append(e)}
   if(body.offsetHeight>max)pages.at(-1).style.height=(body.offsetHeight+BODY_TOP+48)+'px';
  }
  probe.remove();
  const pdf=new window.jspdf.jsPDF({unit:'px',format:[W,H],hotfixes:['px_scaling'],compress:true});
  pdf.setProperties({title:`${d.client} ${d.title}`,author:'Inner Seed'});
  for(let i=0;i<pages.length;i++){
   const p=pages[i],h=p.offsetHeight;
   p.querySelector('.rp-top').innerHTML=i?`<span>${esc(d.client)}｜${esc(d.title)}</span><span>${esc(d.stamp)}</span>`:'';
   if(!i)p.querySelector('.rp-top').style.border=0;
   p.querySelector('.rp-foot').innerHTML=`<span>Inner Seed</span><span>第 ${i+1} 頁／共 ${pages.length} 頁</span>`;
   const c=await window.html2canvas(p,{scale:2,backgroundColor:'#ffffff',logging:false,windowWidth:1000,scrollX:0,scrollY:0});
   if(i)pdf.addPage([W,h],'portrait');
   pdf.addImage(c.toDataURL('image/jpeg',.88),'JPEG',0,0,W,h);
   c.width=c.height=0;
  }
  return pdf.output('blob');
 }finally{clip.remove()}
}
window.ReplyPDF={build,load};
})();
