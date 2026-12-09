// One-off: shrinks assets/sheltie-N.gif. Nearest-neighbour downscale (keeps pixel edges hard),
// then one shared palette for all frames (median cut). Run: node tools/shrink-gif.js [scale=2] [colors=48]
const fs=require('fs'),path=require('path'),{decode,encode}=require('./gif.js');
const K=+process.argv[2]||2,NC=+process.argv[3]||48;
function medianCut(px,n){ // px: array of [r,g,b,count]
 let boxes=[px];
 while(boxes.length<n){
  let bi=-1,bs=0,ch=0;
  boxes.forEach((b,i)=>{if(b.length<2)return;for(let c=0;c<3;c++){let lo=255,hi=0,w=0;for(const p of b){lo=Math.min(lo,p[c]);hi=Math.max(hi,p[c]);w+=p[3]}const sc=(hi-lo)*Math.sqrt(w);if(sc>bs){bs=sc;bi=i;ch=c}}});
  if(bi<0)break;
  const b=boxes[bi].sort((a,b)=>a[ch]-b[ch]),tot=b.reduce((s,p)=>s+p[3],0);let acc=0,cut=1;
  for(let i=0;i<b.length-1;i++){acc+=b[i][3];if(acc>=tot/2){cut=i+1;break}}
  boxes.splice(bi,1,b.slice(0,cut),b.slice(cut));
 }
 return boxes.map(b=>{let r=0,g=0,bl=0,w=0;for(const p of b){r+=p[0]*p[3];g+=p[1]*p[3];bl+=p[2]*p[3];w+=p[3]}return[Math.round(r/w),Math.round(g/w),Math.round(bl/w)]});
}
for(const n of [1,2,3]){
 const f=path.join(__dirname,'..','assets','sheltie-'+n+'.gif'),g=decode(fs.readFileSync(f)),w=g.w/K|0,h=g.h/K|0;
 const hist=new Map(),small=g.frames.map(fr=>{const o=new Uint8Array(w*h*4);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const s=(((y*K+(K>>1))*g.w)+x*K+(K>>1))*4,d=(y*w+x)*4;
   if(fr.rgba[s+3]<128)continue;o.set(fr.rgba.subarray(s,s+3),d);o[d+3]=255;
   const key=o[d]<<16|o[d+1]<<8|o[d+2];hist.set(key,(hist.get(key)||0)+1)}return o});
 const pal=medianCut([...hist].map(([k,c])=>[k>>16,k>>8&255,k&255,c]),NC-1);pal.push([0,0,0]); // last index = transparent
 const T=pal.length-1,cache=new Map();
 const near=(r,g,b)=>{const k=r<<16|g<<8|b;let v=cache.get(k);if(v===undefined){let bd=1e9;for(let i=0;i<T;i++){const d=(pal[i][0]-r)**2+(pal[i][1]-g)**2+(pal[i][2]-b)**2;if(d<bd){bd=d;v=i}}cache.set(k,v)}return v};
 const frames=small.map((o,i)=>{const idx=new Uint8Array(w*h);for(let j=0;j<w*h;j++)idx[j]=o[j*4+3]?near(o[j*4],o[j*4+1],o[j*4+2]):T;return{idx,delay:g.frames[i].delay}});
 const out=encode({w,h,frames,palette:pal,transparent:T});
 fs.writeFileSync(f,out);console.log('sheltie-'+n,w+'x'+h,out.length+' bytes');
}
