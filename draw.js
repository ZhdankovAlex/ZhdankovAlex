// Draws the profile README blocks as SVG files into img/. Run: node draw.js
// Data: assets/activity.json ({"YYYY-MM-DD": contributions}), assets/face.png, assets/sheltie-run.gif, fonts/*.woff2, assets/projects.json
const fs=require('fs'),path=require('path');
const file=p=>path.join(__dirname,p);
const uri=(p,mime)=>'data:'+mime+';base64,'+fs.readFileSync(file(p)).toString('base64');
const FACE=uri('assets/face.png','image/png');

// heatmap: whole weeks (Monday first) ending on the last day present in the data
const DATA=JSON.parse(fs.readFileSync(file('assets/activity.json'),'utf8'));
const iso=d=>d.toISOString().slice(0,10);
const last=new Date(Object.keys(DATA).sort().pop()+'T00:00:00Z'),dow=(last.getUTCDay()+6)%7;
// the window starts at the first active day, is at least 12 and at most 52 weeks wide
const firstActive=new Date(Object.keys(DATA).sort().find(d=>DATA[d]>0)+'T00:00:00Z');
const WK=Math.min(52,Math.max(12,Math.floor((last-firstActive)/(7*864e5))+1));
// stars and last push of the project cards (written by fetch.js); cards work without it
let REPOS={};try{REPOS=JSON.parse(fs.readFileSync(file('assets/projects.json'),'utf8'))}catch{}
const ago=iso=>{const d=Math.max(0,Math.floor((last-Date.parse(iso))/864e5));return d===0?'today':d===1?'yesterday':d+' days ago'};
const meta=n=>{const r=REPOS[n];return r?(r.stars?r.stars+(r.stars===1?' star · ':' stars · '):'')+'updated '+ago(r.pushed):''};
// the pet: pixel-art run cycle with a transparent background, 224x210
const GIF=uri('assets/sheltie-run.gif','image/gif');
const dayAt=i=>new Date(last.getTime()+(i-dow-(WK-1)*7)*864e5);
const start=dayAt(0);
const HEAT=Array.from({length:WK},(_,w)=>Array.from({length:7},(_,d)=>{const day=dayAt(w*7+d);return day>last?null:DATA[iso(day)]||0}));

const PAL={
 dark:{bg:'#15171B',edge:'#2B3038',ink:'#F1F2F4',dim:'#A3AAB6',mute:'#6E7480',acc:'#8b7cf6',green:'#34d399',track:'#20242B',was:'#4b4666',on:'#0f0d1f',dot:'#3a4452',bad:'#f87171',shades:['#20242B','#352f5e','#5a4fb0','#8b7cf6','#34d399']},
 light:{bg:'#ffffff',edge:'#e3e7ed',ink:'#18202b',dim:'#5d6878',mute:'#8a93a2',acc:'#6d5ae6',green:'#059669',track:'#eef1f5',was:'#d9d4f7',on:'#ffffff',dot:'#d5dae2',bad:'#dc2626',shades:['#eef1f5','#dcd6fb','#b3a8f3','#6d5ae6','#059669']}
};
const M='JetBrains Mono, ui-monospace, Consolas, monospace',S='Inter, system-ui, sans-serif',T='Inter Tight, Inter, sans-serif';
const esc=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const tx=(x,y,t,o)=>`<text x="${x}" y="${y}" font-family="${o.f||S}" font-size="${o.s||14}" fill="${o.c}"${o.w?` font-weight="${o.w}"`:''}${o.a?` text-anchor="${o.a}"`:''}>${esc(t)}</text>`;
const wrap=(t,n)=>{const out=[];let l='';for(const x of String(t).split(' ')){if(l&&(l+' '+x).length>n){out.push(l);l=x}else l=l?l+' '+x:x}out.push(l);return out};
const box=(W,H,label,body,C)=>`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(label)}"><rect width="${W}" height="${H}" rx="14" fill="${C.bg}"/><rect x=".5" y=".5" width="${W-1}" height="${H-1}" rx="14" fill="none" stroke="${C.edge}"/>${body}</svg>`;
const prompt=(x,y,q,C,s)=>`<text x="${x}" y="${y}" font-family="${M}" font-size="${s}" fill="${C.acc}">alex=#<tspan fill="${C.ink}"> ${esc(q)}</tspan></text>`;

// content
const ME={name:'Alex Zhdankov',tag:'I build systems that survive restarts, outages and bad networks. My sheltie makes sure I survive them too.',
 rec:[['role','Senior Backend Engineer, 6 years'],['stack','Python · PostgreSQL · distributed systems · LLM/RAG'],['domain','banking, enterprise software'],['location','Novi Sad, Serbia (CET)']]};
const RES=[
 ['Deploy of the PostgreSQL agent platform','2 h','10 min','×12',1,10/120],
 ['RAG retrieval quality, hit@1','46%','79%','+33 pp',.46,.79],
 ['Dashboard load, N+1 removed','2 s','300 ms','×6.7',1,.15],
 ['Incident investigation via web psql','~1 h','15 min','×4',1,.25],
 ['Metrics buffer survives outage','','33 days','at-least-once',0,1],
 ['INT32 → INT64 PK, multi-TB database','','zero downtime','online',0,1]];
const PRJ=[
 ['job_hunter','Job search assistant: collects vacancies, ranks them against your CV, tracks replies from Gmail.',['FastAPI','SQLite','LLM']],
 ['rag-from-scratch','RAG over technical docs without frameworks. Retrieval eval: hit@3 100%, MRR 0.89.',['e5','ChromaDB','Ollama']],
 ['web-psql','Real psql in the browser over WebSocket and Redis Streams. Own database copy per tab in ~50 ms.',['WebSocket','Redis','pty']]];
const NOW=[['open to','senior software engineer positions'],['writing','PostgreSQL and backend deep-dives on dev.to'],['building','job_hunter and rag-from-scratch']];
const BTN=[['LinkedIn','in'],['dev.to','dev'],['Telegram','tg']];
const mon=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
function hero(C,W){
 const ph=W<500,p=ph?20:32,fs=ph?12:14,ch=fs*.6,ns=ph?34:46;
 let b=`<circle cx="${p-6}" cy="24" r="5" fill="${C.green}"/><circle cx="${p+12}" cy="24" r="5" fill="${C.dot}"/><circle cx="${p+30}" cy="24" r="5" fill="${C.dot}"/>`;
 let y=ph?78:92;
 b+=tx(p,y,ME.name,{f:T,w:700,s:ns,c:C.ink});y+=ph?28:30;
 for(const l of wrap(ME.tag,ph?36:64)){b+=tx(p+2,y,l,{s:ph?14:17,c:C.dim});y+=ph?20:22}
 y+=ph?18:22;
 b+=prompt(p,y,ph?'SELECT * FROM engineers;':"SELECT * FROM engineers WHERE name = 'Alex';",C,fs);y+=24;
 b+=`<line x1="${p}" x2="${W-p}" y1="${y-4}" y2="${y-4}" stroke="${C.edge}"/><text x="${p}" y="${y}" font-family="${M}" font-size="${fs-2}" fill="${C.mute}" stroke="${C.bg}" stroke-width="8" style="paint-order:stroke">RECORD 1</text>`;
 y+=22;
 const bx=p+ch*9,vx=p+ch*11,n=Math.floor((W-vx-p)/ch);let last=0,lastY=y;
 for(const [k,v] of ME.rec){
  b+=tx(p,y,k,{f:M,s:fs,c:C.dim})+tx(bx,y,'|',{f:M,s:fs,c:C.mute});
  for(const l of wrap(v,n)){b+=tx(vx,y,l,{f:M,s:fs,c:C.ink});last=l.length;lastY=y;y+=fs+6}
 }
 b+=`<rect class="cur" x="${vx+last*ch+6}" y="${lastY-fs+2}" width="${ch+1}" height="${fs+1}" fill="${C.green}"/>`;
 const H=y+(ph?10:14);
 if(FACE){const fz=ph?100:176,fx=W-p-fz+(ph?14:10),fy=ph?2:(H-fz)/2-8;b+=`<image href="${FACE}" x="${fx}" y="${fy}" width="${fz}" height="${fz}"/>`+tx(fx+fz/2,fy+fz+(ph?4:8),'-- co-maintainer',{f:M,s:ph?10:12,c:C.mute,a:'middle'})}
 return box(W,H,ME.name+', Senior Backend Engineer',b,C);
}

function buttons(C){
 return BTN.map(([t,k])=>{const w=34+t.length*9+40;return `<svg viewBox="0 0 ${w} 40" width="${w}" height="40" role="img" aria-label="${t}"><rect x=".5" y=".5" width="${w-1}" height="39" rx="19.5" fill="${C.bg}" stroke="${C.edge}"/><circle cx="20" cy="20" r="11" fill="${C.acc}"/>${tx(20,24,k,{f:M,w:600,s:k.length>2?8:10,c:C.on,a:'middle'})}${tx(40,25,t+' →',{w:500,c:C.ink})}</svg>`}).join('');
}

function results(C,W){
 const ph=W<500,p=ph?20:32;
 let b=prompt(p,40,'EXPLAIN ANALYZE my_work;',C,ph?12:14);
 const bar=(x,y,w,f,c)=>`<rect x="${x}" y="${y}" width="${w}" height="8" rx="4" fill="${C.track}"/>`+(f?`<rect x="${x}" y="${y}" width="${Math.max(8,w*f)}" height="8" rx="4" fill="${c}"/>`:'');
 const ba=(x,y,b0,a0,s)=>`<text x="${x}" y="${y}" font-family="${M}" font-size="${s}" fill="${C.dim}">${b0?esc(b0)+' → ':''}<tspan fill="${C.ink}" font-weight="600">${esc(a0)}</tspan></text>`;
 if(!ph){
  const rh=58,top=76,bx=400,bw=280;
  b+=tx(bx,top-14,'before',{s:12,c:C.dim})+tx(bx+56,top-14,'after',{s:12,c:C.green});
  RES.forEach(([lab,b0,a0,x,fb,fa],i)=>{const y=top+i*rh;
   b+=`<line x1="${p}" x2="${W-p}" y1="${y-10}" y2="${y-10}" stroke="${C.track}"/>`+tx(p,y+16,lab,{w:500,s:15,c:C.ink})+ba(p,y+36,b0,a0,13)
    +bar(bx,y+6,bw,fb,C.was)+bar(bx,y+22,bw,fa,C.green)
    +tx(W-p,y+24,x,{f:T,w:700,s:x.length>7?15:20,c:C.green,a:'end'})});
  return box(W,top+RES.length*rh+8,'Results: before and after',b,C);
 }
 let y=66;
 b+=tx(p,y,'before',{s:12,c:C.dim})+tx(p+50,y,'after',{s:12,c:C.green});y+=20;
 for(const [lab,b0,a0,x,fb,fa] of RES){
  b+=`<line x1="${p}" x2="${W-p}" y1="${y-6}" y2="${y-6}" stroke="${C.track}"/>`;y+=16;
  for(const l of wrap(lab,40)){b+=tx(p,y,l,{w:500,s:14,c:C.ink});y+=19}
  b+=ba(p,y+2,b0,a0,12)+tx(W-p,y+2,x,{f:T,w:700,s:x.length>7?13:17,c:C.green,a:'end'});
  y+=12;b+=bar(p,y,W-2*p,fb,C.was)+bar(p,y+13,W-2*p,fa,C.green);y+=38;
 }
 return box(W,y-4,'Results: before and after',b,C);
}

function projects(C){
 return PRJ.map(([n,d,t])=>{let x0=20;
  const tags=t.map(g=>{const w=g.length*7+16,r=`<rect x="${x0}" y="168" width="${w}" height="22" rx="11" fill="${C.track}"/>`+tx(x0+w/2,183,g,{f:M,s:11,c:C.dim,a:'middle'});x0+=w+6;return r}).join('');
  return box(272,210,n,`<rect x="20" y="22" width="26" height="26" rx="7" fill="${C.acc}"/>`+tx(33,40,n[0],{f:M,w:600,s:13,c:C.on,a:'middle'})+tx(56,41,n,{f:M,w:600,s:15,c:C.ink})
   +wrap(d,34).map((l,i)=>tx(20,78+i*19,l,{s:13,c:C.dim})).join('')+tx(20,156,meta(n),{f:M,s:11,c:C.mute})+tags,C)}).join('');
}

function activity(C,W){
 const ph=W<500,p=ph?20:32,x0=ph?54:84,y0=92;
 // a long window no longer fits beside the numbers: the grid takes the full width and they move below
 const wide=!ph&&WK>13,below=ph||wide,full=ph?22+4:26+5;
 const step=Math.min(full,(ph?W-p-x0:wide?W-p-x0:412)/WK),gp=Math.min(ph?4:5,step*.16),cs=step-gp;
 let b=prompt(p,40,ph?'SELECT * FROM activity;':'SELECT day, contributions FROM activity;',C,ph?12:14);
 let total=0,days=0,best=0,lastM=-1,lastX=-99;
 HEAT.forEach((wk,w)=>{const d0=dayAt(w*7);
  if(d0.getUTCMonth()!==lastM){lastM=d0.getUTCMonth();const mx=x0+w*step;if(mx-lastX>=28){lastX=mx;b+=tx(mx,y0-12,mon[lastM],{s:12,c:C.dim})}}
  let ws=0;wk.forEach((v,d)=>{if(v===null)return;total+=v;ws+=v;if(v)days++;const lv=v===0?0:v<2?1:v<4?2:v<7?3:4;
   b+=`<rect x="${x0+w*(cs+gp)}" y="${y0+d*(cs+gp)}" width="${cs}" height="${cs}" rx="${Math.min(ph?5:6,cs*.25)}" fill="${C.shades[lv]}"/>`});
  best=Math.max(best,ws)});
 ['Mon','Wed','Fri'].forEach((t,i)=>b+=tx(p,y0+i*2*(cs+gp)+cs/2+4,t,{s:12,c:C.mute}));
 const st=[[String(total),'contributions'],[String(days),'active days'],[String(best),'in the busiest week'],[WK+' weeks','window, grows to a year']];
 const gridB=y0+7*(cs+gp),sx=below?p:520,sy=below?gridB+40:110,cw=ph?(W-2*p)/2:wide?(W-2*p)/4:150,rh=ph?66:84,cols=wide?4:2;
 st.forEach(([v,l],i)=>{const x=sx+(i%cols)*cw,y=sy+Math.floor(i/cols)*rh;b+=tx(x,y,v,{f:T,w:700,s:v.length>4?(ph?22:24):(ph?28:32),c:i<2?C.green:C.ink})+tx(x,y+21,l,{s:ph?12:13,c:C.dim})});
 const ly=ph?sy+2*rh-6:wide?sy+60:292;
 b+=tx(sx,ly,'less',{s:12,c:C.mute})+C.shades.map((c,i)=>`<rect x="${sx+32+i*20}" y="${ly-12}" width="15" height="15" rx="4" fill="${c}"/>`).join('')+tx(sx+36+5*20,ly,'more',{s:12,c:C.mute});
 return box(W,below?ly+20:320,'Contributions, last '+WK+' weeks',b,C);
}

function now(C,W){
 const ph=W<500,p=ph?20:32,fs=ph?12:14;
 let b=prompt(p,40,'SELECT what, details FROM now;',C,fs),y;
 if(!ph){
  b+=tx(40,70,'what',{f:M,s:13,c:C.mute})+tx(130,70,'|',{f:M,s:13,c:C.mute})+tx(144,70,'details',{f:M,s:13,c:C.mute})+`<line x1="${p}" x2="${W-p}" y1="80" y2="80" stroke="${C.edge}"/>`;
  y=104;for(const [k,v] of NOW){b+=tx(40,y,k,{f:M,s:fs,c:C.ink})+tx(130,y,'|',{f:M,s:fs,c:C.mute})+tx(144,y,v,{f:M,s:fs,c:C.ink});y+=22}
 }else{
  y=72;for(const [k,v] of NOW){b+=tx(p,y,k,{f:M,s:12,w:600,c:C.acc});y+=18;for(const l of wrap(v,44)){b+=tx(p,y,l,{f:M,s:12,c:C.ink});y+=17}y+=10}
 }
 b+=tx(W-p,y+(ph?0:4),'(3 rows)',{f:M,s:12,c:C.mute,a:'end'});
 return box(W,y+(ph?16:22),'What I am doing now',b,C);
}
function pets(C,W){
 const ph=W<500,p=ph?20:32,fs=ph?12:14,ch=fs*.6,iw=ph?170:190,ih=iw*210/224;
 const img=x=>`<image href="${GIF}" x="${x}" y="14" width="${iw}" height="${ih}" preserveAspectRatio="xMidYMid meet" style="image-rendering:pixelated"/>`;
 let b=img(ph?(W-iw)/2:W-p-iw),y=ph?14+ih+26:42;
 b+=prompt(p,y,'SELECT name FROM pets;',C,fs);y+=22;
 b+=tx(p,y,'ERROR:  permission denied for column "name"',{f:M,s:fs,c:C.bad});y+=34;
 b+=prompt(p,y,'SELECT breed, role, status FROM pets;',C,fs);y+=24;
 b+=`<line x1="${p}" x2="${ph?W-p:W-p-iw-16}" y1="${y-4}" y2="${y-4}" stroke="${C.edge}"/><text x="${p}" y="${y}" font-family="${M}" font-size="${fs-2}" fill="${C.mute}" stroke="${C.bg}" stroke-width="8" style="paint-order:stroke">RECORD 1</text>`;y+=22;
 const bx=p+ch*7,vx=p+ch*9,n=Math.floor(((ph?W-p:W-p-iw-16)-vx)/ch);
 for(const [k,v] of [['breed','Shetland sheepdog, blue merle'],['role','chief morale officer'],['status','just shredded a plastic bag, regrets nothing']]){
  b+=tx(p,y,k,{f:M,s:fs,c:C.dim})+tx(bx,y,'|',{f:M,s:fs,c:C.mute});
  for(const l of wrap(v,n)){b+=tx(vx,y,l,{f:M,s:fs,c:C.ink});y+=fs+6}
 }
 return box(W,Math.max(y+8,ih+28),'My sheltie: breed, role and status',b,C);
}

const CSS='@media(prefers-reduced-motion:no-preference){.cur{animation:b 1.1s steps(1) infinite}@keyframes b{50%{opacity:0}}}';
// standalone SVG needs a namespace and an intrinsic size
const fix=s=>s.replace(/^<svg viewBox="0 0 ([\d.]+) ([\d.]+)"( width="\d+" height="\d+")?/,(m,w,h,size)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${size||` width="${w}" height="${h}"`}`);
// An SVG shown as <img> cannot load web fonts, so each file carries the fonts it uses, cut down to
// the characters of that file. The cutting needs the npm package subset-font (the nightly Action installs it);
// without it the whole font files from fonts/ are embedded, which works but is bigger.
let subsetFont=null;
const FONTS=[['JetBrains Mono',400,'jetbrains-mono-400'],['JetBrains Mono',600,'jetbrains-mono-600'],['Inter',400,'inter-400'],['Inter',500,'inter-500'],['Inter Tight',700,'inter-tight-700']];
const cut=new Map();
async function face(family,weight,name,chars){
 const src=fs.readFileSync(file('fonts/'+name+'.woff2'));let buf=src;
 if(subsetFont){const key=name+chars;if(!cut.has(key))cut.set(key,subsetFont(src,chars,{targetFormat:'woff2'}).catch(e=>{console.warn('subset failed for',name,e.message);return src}));buf=await cut.get(key)}
 return "@font-face{font-family:'"+family+"';font-weight:"+weight+';src:url(data:font/woff2;base64,'+Buffer.from(buf).toString('base64')+") format('woff2')}";
}
const textOf=svg=>[...new Set([...svg.matchAll(/>([^<>]+)</g)].map(m=>m[1]).join('').replace(/&lt;/g,'<').replace(/&amp;/g,'&').replace(/&quot;/g,'"'))].sort().join('');
const save=async(name,svg)=>{
 const chars=textOf(svg),css=(await Promise.all(FONTS.filter(f=>svg.includes('font-family="'+f[0]+',')).map(f=>face(...f,chars)))).join('')+(svg.includes('class="cur"')?CSS:'');
 fs.writeFileSync(file('img/'+name+'.svg'),fix(svg).replace('>',()=>'><style>'+css+'</style>'));
};
const split=s=>s.split(/(?=<svg )/);
const slug=['linkedin','devto','telegram'];
(async()=>{
fs.mkdirSync(file('img'),{recursive:true});
try{const m=await import('subset-font');subsetFont=m.default||m}catch{console.warn('subset-font not installed: embedding whole font files')}
for(const [theme,C] of Object.entries(PAL)){
 for(const [suffix,W] of [['',840],['-phone',400]])
  for(const [name,draw] of Object.entries({hero,results,activity,now,pets}))await save(name+suffix+'-'+theme,draw(C,W));
 for(const [i,s] of split(buttons(C)).entries())await save('button-'+slug[i]+'-'+theme,s);
 for(const [i,s] of split(projects(C)).entries()){await save('project-'+PRJ[i][0]+'-'+theme,s);
  await save('project-'+PRJ[i][0]+'-phone-'+theme,s.replace('viewBox="0 0 272 210"','viewBox="0 0 272 210" width="400" height="309"'))}
}
})();
