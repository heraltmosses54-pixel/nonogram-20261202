import {existsSync,mkdirSync,readdirSync,readFileSync,writeFileSync} from 'node:fs';import {join} from 'node:path';function mkLine(clue,n,start,stride){
const k=clue.length,gap=[],blk=[];let S=0;for(let b=0;b<k;b++){gap.push(S++);blk.push([]);for(let t=0;t<clue[b];t++)blk[b].push(S++);}
gap.push(S++);const t0=new Int16Array(S).fill(-1),t1=new Int16Array(S).fill(-1);for(let b=0;b<=k;b++){t0[gap[b]]=gap[b];if(b<k)t1[gap[b]]=blk[b][0];}
for(let b=0;b<k;b++)for(let t=0;t<clue[b];t++){const s=blk[b][t];if(t<clue[b]-1)t1[s]=blk[b][t+1];else t0[s]=gap[b+1];}
const accept=new Uint8Array(S);accept[gap[k]]=1;if(k>0)accept[blk[k-1][clue[k-1]-1]]=1;const minPos=new Int16Array(S).fill(999);minPos[0]=0;for(let s=0;s<S;s++){for(const ns of[t0[s],t1[s]])if(ns>=0&&ns!==s)minPos[ns]=Math.min(minPos[ns],minPos[s]+1);}
const remMin=new Int16Array(S).fill(999);for(let s=S-1;s>=0;s--){if(accept[s])remMin[s]=0;for(const ns of[t0[s],t1[s]])if(ns>=0&&ns!==s)remMin[s]=Math.min(remMin[s],remMin[ns]+1);}
const lo=new Int16Array(n+1),hi=new Int16Array(n+1);for(let i=0;i<=n;i++){let a=S,b=-1;for(let s=0;s<S;s++)if(minPos[s]<=i&&i<=n-remMin[s]){if(s<a)a=s;if(s>b)b=s;}
lo[i]=a;hi[i]=b;}
return {clue,n,start,stride,S,t0,t1,accept,lo,hi};}
const F=new Float64Array(80*96),B=new Float64Array(80*96);const W0=new Float64Array(80),W1=new Float64Array(80);let calls=0;function lineDP(line,grid,h,msg,forced){
calls++;const {n,start,stride,S,t0,t1,accept,lo,hi}=line;for(let i=0;i<n;i++){
const v=grid[start+i*stride];if(v===0){W0[i]=1;W1[i]=0;}
else if(v===1){W0[i]=0;W1[i]=1;}
else if(!h){W0[i]=0.5;W1[i]=0.5;}
else{const x=h[i],e=Math.exp(-Math.abs(x));if(x>=0){W1[i]=1/(1+e);W0[i]=e/(1+e);}else{W0[i]=1/(1+e);W1[i]=e/(1+e);}}
}
F.fill(0,0,(n+1)*S);B.fill(0,0,(n+1)*S);F[0]=1;for(let i=0;i<n;i++){
const w0=W0[i],w1=W1[i],base=i*S,nb=(i+1)*S;for(let s=lo[i];s<=hi[i];s++){const f=F[base+s];if(!f)continue;if(w0){const ns=t0[s];if(ns>=0)F[nb+ns]+=f*w0;}
if(w1){const ns=t1[s];if(ns>=0)F[nb+ns]+=f*w1;}
}
let mx=0;for(let s=lo[i+1];s<=hi[i+1];s++)if(F[nb+s]>mx)mx=F[nb+s];if(mx===0)return false;const inv=1/mx;for(let s=lo[i+1];s<=hi[i+1];s++)F[nb+s]*=inv;}
const lb=n*S;let tot=0;for(let s=lo[n];s<=hi[n];s++)if(accept[s]){B[lb+s]=1;tot+=F[lb+s];}
if(tot===0)return false;for(let i=n-1;i>=0;i--){
const w0=W0[i],w1=W1[i],base=i*S,nb=(i+1)*S;let mx=0,c0=0,c1=0;for(let s=lo[i];s<=hi[i];s++){let sum=0;const n0=t0[s],n1=t1[s];if(w0&&n0>=0)sum+=w0*B[nb+n0];if(w1&&n1>=0)sum+=w1*B[nb+n1];B[base+s]=sum;if(sum>mx)mx=sum;if(msg||forced){const f=F[base+s];if(f){if(n0>=0)c0+=f*B[nb+n0];if(n1>=0)c1+=f*B[nb+n1];}}
}
if(mx===0)return false;const inv=1/mx;for(let s=lo[i];s<=hi[i];s++)B[base+s]*=inv;if(msg||forced){
if(c0===0&&c1===0)return false;if(forced)forced[i]=c0===0?1:c1===0?0:-1;if(msg){let L=c0===0?30:c1===0?-30:Math.log(c1/c0);msg[i]=L>30?30:L<-30?-30:L;}
}
}
return true;}
function parseP(text){
const lines=text.trim().split('\n');const [W,H]=lines[0].split(' ').map(Number);const clue=l=>l.trim()==='0'?[]:l.trim().split(' ').map(Number);return {W,H,rows:lines.slice(1,1+H).map(clue),cols:lines.slice(1+H,1+H+W).map(clue)};}
function mkLines(p){
const lines=[];for(let y=0;y<p.H;y++)lines.push(mkLine(p.rows[y],p.W,y*p.W,1));for(let x=0;x<p.W;x++)lines.push(mkLine(p.cols[x],p.H,x,p.W));return lines;}
function clueOf(cells){const o=[];let r=0;for(const c of cells){if(c)r++;else if(r){o.push(r);r=0;}}if(r)o.push(r);return o;}
const sameC=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]);function badN(p,grid01){
let bad=0;const {W,H}=p;for(let y=0;y<H;y++){const c=[];for(let x=0;x<W;x++)c.push(grid01[y*W+x]);if(!sameC(clueOf(c),p.rows[y]))bad++;}
for(let x=0;x<W;x++){const c=[];for(let y=0;y<H;y++)c.push(grid01[y*W+x]);if(!sameC(clueOf(c),p.cols[x]))bad++;}
return bad;}
function badLS(p,grid01){
const badR=new Uint8Array(p.H),badC=new Uint8Array(p.W);const {W,H}=p;for(let y=0;y<H;y++){const c=[];for(let x=0;x<W;x++)c.push(grid01[y*W+x]);if(!sameC(clueOf(c),p.rows[y]))badR[y]=1;}
for(let x=0;x<W;x++){const c=[];for(let y=0;y<H;y++)c.push(grid01[y*W+x]);if(!sameC(clueOf(c),p.cols[x]))badC[x]=1;}
return {badR,badC};}
const fScr=new Int8Array(80);function prop(p,lines,grid,initial){
const {W,H}=p;const inq=new Uint8Array(lines.length),q=[];const src=initial??lines.map((_,i)=>i);for(const li of src)if(!inq[li]){inq[li]=1;q.push(li);}
let head=0;while(head<q.length){
const li=q[head++];inq[li]=0;const line=lines[li];if(!lineDP(line,grid,null,null,fScr))return false;for(let i=0;i<line.n;i++){
const idx=line.start+i*line.stride;if(grid[idx]<0&&fScr[i]>=0){
grid[idx]=fScr[i];const perp=li<H?H+(idx%W):Math.floor(idx/W);if(!inq[perp]){inq[perp]=1;q.push(perp);}
}
}
}
return true;}
function runBP(p,lines,grid,opts={}){
const {W,H}=p,N=W*H;const totFill=p.rows.flat().reduce((a,b)=>a+b,0);const prior=Math.log(totFill/(N-totFill));const rMsg=opts.rMsg??new Float64Array(N);const cMsg=opts.cMsg??new Float64Array(N);const h=new Float64Array(80),msg=new Float64Array(80);const damp=opts.damp??0.5,maxSweeps=opts.sweeps??60,eps=opts.eps??1e-4;let maxCh=Infinity,swUsed=0;const reinf=opts.reinf??null;let gamma=0;const belPrev=new Float64Array(N);for(let sw=0;sw<maxSweeps;sw++){
swUsed++;maxCh=0;for(let y=0;y<H;y++){
for(let x=0;x<W;x++){const i=y*W+x;h[x]=prior+cMsg[i]+(reinf?gamma*Math.max(-12,Math.min(12,belPrev[i])):0);}
if(!lineDP(lines[y],grid,h,msg,null))return {ok:false,bel:null,rMsg,cMsg,swUsed};for(let x=0;x<W;x++){const i=y*W+x;let nv=(1-damp)*msg[x]+damp*rMsg[i];const d=Math.abs(nv-rMsg[i]);if(d>maxCh)maxCh=d;rMsg[i]=nv;}
}
for(let x=0;x<W;x++){
for(let y=0;y<H;y++){const i=y*W+x;h[y]=prior+rMsg[i]+(reinf?gamma*Math.max(-12,Math.min(12,belPrev[i])):0);}
if(!lineDP(lines[H+x],grid,h,msg,null))return {ok:false,bel:null,rMsg,cMsg,swUsed};for(let y=0;y<H;y++){const i=y*W+x;let nv=(1-damp)*msg[y]+damp*cMsg[i];const d=Math.abs(nv-cMsg[i]);if(d>maxCh)maxCh=d;cMsg[i]=nv;}
}
if(reinf){for(let i=0;i<N;i++)belPrev[i]=prior+rMsg[i]+cMsg[i]+gamma*Math.max(-12,Math.min(12,belPrev[i]));gamma=Math.min(reinf.gmax,gamma+reinf.dg);}
if(maxCh<eps&&(!reinf||gamma>=reinf.gmax))break;}
const bel=new Float64Array(N);for(let i=0;i<N;i++)bel[i]=grid[i]>=0?(grid[i]?99:-99):(reinf?belPrev[i]:prior+rMsg[i]+cMsg[i]);return {ok:true,bel,rMsg,cMsg,swUsed,maxCh,prior};}
function dfs(p,lines,grid,bel,budget){
const {W,H}=p;if(budget.nodes--<=0)return null;if(budget.callCap&&calls>budget.callCap)return null;const rowUnk=new Int16Array(H),colUnk=new Int16Array(W);let unk=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(grid[y*W+x]<0){rowUnk[y]++;colUnk[x]++;unk++;}
if(unk===0)return grid;let bestLine=-1,bestUnk=1e9;for(let y=0;y<H;y++)if(rowUnk[y]>0&&rowUnk[y]<bestUnk){bestUnk=rowUnk[y];bestLine=y;}
for(let x=0;x<W;x++)if(colUnk[x]>0&&colUnk[x]<bestUnk){bestUnk=colUnk[x];bestLine=H+x;}
const line=lines[bestLine];let cell=-1,bScore=-Infinity;for(let i=0;i<line.n;i++){
const idx=line.start+i*line.stride;if(grid[idx]>=0)continue;const x=idx%W,y=(idx/W)|0;let score=-Math.max(rowUnk[y],colUnk[x])*1000-(bel?Math.abs(bel[idx]):0);if(score>bScore){bScore=score;cell=idx;}
}
const x=cell%W,y=(cell/W)|0;const first=bel&&bel[cell]<0?0:1;for(const v of[first,1-first]){
const g=grid.slice();g[cell]=v;if(prop(p,lines,g,[y,H+x])){
const r=dfs(p,lines,g,bel,budget);if(r)return r;}
if(budget.nodes<=0||(budget.callCap&&calls>budget.callCap))return null;}
return null;}
function rng(seed){let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296;};}
function pSeed(p){let h=2166136261;const mix=v=>{h^=v;h=Math.imul(h,16777619);};mix(p.W);mix(p.H);for(const c of[...p.rows,...p.cols]){mix(c.length+7);for(const v of c)mix(v+13);}return h>>>0;}
function ladder(p,lines,grid0,bel,ladder,callCap){
const N=p.W*p.H;const rounded=new Int8Array(N);for(let i=0;i<N;i++)rounded[i]=bel[i]>0?1:0;if(badN(p,rounded)===0)return rounded;const {badR,badC}=badLS(p,rounded);for(const [T,nodes] of ladder){
const g=grid0.slice();for(let y=0;y<p.H;y++)for(let x=0;x<p.W;x++){const i=y*p.W+x;if(g[i]<0&&Math.abs(bel[i])>T&&!badR[y]&&!badC[x])g[i]=rounded[i];}
if(!prop(p,lines,g,null))continue;let u=0;for(const v of g)if(v<0)u++;if(u===0){if(badN(p,g)===0)return g;continue;}
const budget={nodes,callCap};const r=dfs(p,lines,g,bel,budget);if(r&&badN(p,r)===0)return r;}
return null;}
function decim(p,lines,grid0,opts={}){
const N=p.W*p.H,frac=opts.frac??0.08,dfsAt=opts.dfsAt??260,dfsNodes=opts.dfsNodes??2500;const g=grid0.slice();let bp=opts.initBp;if(!bp){
let rMsg,cMsg;if(opts.pert){const rand=rng(pSeed(p)^Math.imul(opts.salt??1,2654435761));rMsg=new Float64Array(N);cMsg=new Float64Array(N);for(let i=0;i<N;i++){rMsg[i]=(rand()*2-1)*opts.pert;cMsg[i]=(rand()*2-1)*opts.pert;}}
bp=runBP(p,lines,g,{damp:opts.damp??0.2,sweeps:opts.initSweeps??50,eps:2e-3,rMsg,cMsg});if(!bp.ok)return null;}
let bel=bp.bel,rMsg=bp.rMsg.slice(),cMsg=bp.cMsg.slice();for(let round=0;round<250;round++){
const rounded=new Int8Array(N);for(let i=0;i<N;i++)rounded[i]=g[i]>=0?g[i]:(bel[i]>0?1:0);if(badN(p,rounded)===0)return rounded;let unk=0;for(const v of g)if(v<0)unk++;if(unk===0)return null;if(unk<=dfsAt){
const budget={nodes:dfsNodes,callCap:opts.callCap};const r=dfs(p,lines,g,bel,budget);return (r&&badN(p,r)===0)?r:null;}
const {badR,badC}=badLS(p,rounded);const cand=[];for(let y=0;y<p.H;y++)for(let x=0;x<p.W;x++){const i=y*p.W+x;if(g[i]<0&&!badR[y]&&!badC[x])cand.push(i);}
if(!cand.length)return null;if(opts.noise){const rand=rng((pSeed(p)^Math.imul(opts.salt??1,40503))>>>0);const sc=new Map(cand.map(i=>[i,Math.abs(bel[i])+rand()*opts.noise]));cand.sort((a,b)=>sc.get(b)-sc.get(a));}
else cand.sort((a,b)=>Math.abs(bel[b])-Math.abs(bel[a]));const batch=Math.min(cand.length,Math.max(1,Math.floor(unk*frac)));for(let j=0;j<batch;j++)g[cand[j]]=bel[cand[j]]>0?1:0;if(!prop(p,lines,g,null))return null;bp=runBP(p,lines,g,{damp:opts.damp??0.2,sweeps:opts.roundSweeps??8,eps:2e-3,rMsg,cMsg});if(!bp.ok)return null;bel=bp.bel;rMsg=bp.rMsg;cMsg=bp.cMsg;if(opts.callCap&&calls>opts.callCap)return null;}
return null;}
function solve(p,effort=0,workCap=Infinity){
const lines=mkLines(p),N=p.W*p.H;const cap=calls+workCap;const over=()=>calls>cap;const grid0=new Int8Array(N).fill(-1);if(!prop(p,lines,grid0,null))return {grid:null,best:null,bel:null};let unk=0;for(const v of grid0)if(v<0)unk++;if(unk===0)return {grid:grid0,best:grid0,bel:null};let best=null,bestBad=Infinity;const consider=g=>{
if(!g)return;const gg=new Int8Array(N);for(let i=0;i<N;i++)gg[i]=g[i]>0?1:0;const b=badN(p,gg);if(b<bestBad){bestBad=b;best=gg;}
};if(unk<=90){
const budget={nodes:effort?300000:60000,callCap:cap};const r=dfs(p,lines,grid0,null,budget);if(r)return {grid:r,best:r,bel:null};consider(grid0);if(effort===0)return {grid:null,best,bel:null};}
const bp=runBP(p,lines,grid0,{damp:0.2,sweeps:55,eps:2e-3});if(!bp.ok){consider(grid0);return {grid:null,best,bel:null};}
const rounded=new Int8Array(N);for(let i=0;i<N;i++)rounded[i]=grid0[i]>=0?grid0[i]:(bp.bel[i]>0?1:0);consider(rounded);const bad=badN(p,rounded);if(bad===0)return {grid:rounded,best:rounded,bel:bp.bel};let r=null;if(!effort){
if(bad<=34){
r=ladder(p,lines,grid0,bp.bel,[[4,150],[9,500],[14,1400]],cap);if(r)return {grid:r,best:r,bel:bp.bel};}
if(!over()){
r=decim(p,lines,grid0,{frac:0.08,initBp:bp,dfsNodes:2500,callCap:cap});if(r)return {grid:r,best:r,bel:bp.bel};}
if(!over()){
r=decim(p,lines,grid0,{frac:0.03,initSweeps:60,roundSweeps:8,dfsNodes:2500,callCap:cap});if(r)return {grid:r,best:r,bel:bp.bel};}
if(!over()){
const ls=ls2(p,lines,rounded,bp.bel,{steps:3500,temp:0.6,soft:0.02,salt:3});consider(ls.grid);if(ls.solved)return {grid:ls.grid,best:ls.grid,bel:bp.bel};}
}
if(effort===0||over())return {grid:null,best,bel:bp.bel};if(!over()){
const rbp=runBP(p,lines,grid0,{damp:0.2,sweeps:250,eps:1e-4,reinf:{dg:0.005,gmax:0.5}});if(rbp.ok){
const rr=new Int8Array(N);for(let i=0;i<N;i++)rr[i]=grid0[i]>=0?grid0[i]:(rbp.bel[i]>0?1:0);consider(rr);if(badN(p,rr)===0)return {grid:rr,best:rr,bel:rbp.bel};r=ladder(p,lines,grid0,rbp.bel,[[8,600],[16,2500],[24,5000]],cap);if(r)return {grid:r,best:r,bel:rbp.bel};if(!over()){
const ls=ls2(p,lines,rr,rbp.bel,{steps:9000,temp:0.4,soft:0.03,salt:5});consider(ls.grid);if(ls.solved)return {grid:ls.grid,best:ls.grid,bel:rbp.bel};}
}
}
const variants=[
{frac:0.05,initSweeps:55,roundSweeps:8,dfsNodes:4000,noise:6,salt:11},
{frac:0.05,initSweeps:55,roundSweeps:8,dfsNodes:4000,noise:6,salt:12},
{frac:0.08,initSweeps:55,roundSweeps:8,dfsNodes:4000,noise:10,salt:13},
{frac:0.03,initSweeps:60,roundSweeps:8,dfsNodes:5000,noise:4,salt:14},
{frac:0.05,initSweeps:70,roundSweeps:10,dfsNodes:6000,pert:1.5,salt:3},
{frac:0.15,initSweeps:50,roundSweeps:6,dfsNodes:6000},
{frac:0.02,initSweeps:70,roundSweeps:8,dfsNodes:8000,damp:0.35},
{frac:0.08,initSweeps:70,roundSweeps:8,dfsNodes:8000,pert:3,salt:7},
{frac:0.05,initSweeps:55,roundSweeps:8,dfsNodes:4000,noise:8,salt:15},
{frac:0.01,initSweeps:80,roundSweeps:6,dfsNodes:8000},
];for(const v of variants){
if(over())break;r=decim(p,lines,grid0,{...v,callCap:cap});if(r)return {grid:r,best:r,bel:bp.bel};}
for(let salt=16;salt<30&&!over();salt++){
r=decim(p,lines,grid0,{frac:salt%2?0.05:0.035,initSweeps:55,roundSweeps:8,
dfsNodes:4000,noise:5+(salt%4)*2,salt,callCap:cap});if(r)return {grid:r,best:r,bel:bp.bel};}
if(!over()){
const ls=ls2(p,lines,rounded,bp.bel,{steps:12000,temp:0.9,soft:0.01,salt:9});consider(ls.grid);if(ls.solved)return {grid:ls.grid,best:ls.grid,bel:bp.bel};}
if(!over()&&bad<=40){
r=ladder(p,lines,grid0,bp.bel,[[14,5000],[20,9000]],cap);if(r)return {grid:r,best:r,bel:bp.bel};}
if(!over()){
const bp2=runBP(p,lines,grid0,{damp:0.35,sweeps:140,eps:5e-4});if(bp2.ok){
const rr=new Int8Array(N);for(let i=0;i<N;i++)rr[i]=grid0[i]>=0?grid0[i]:(bp2.bel[i]>0?1:0);consider(rr);r=ladder(p,lines,grid0,bp2.bel,[[6,1000],[12,4000],[18,9000],[26,14000]],cap);if(r)return {grid:r,best:r,bel:bp2.bel};}
}
return {grid:null,best,bel:bp.bel};}
const DF=new Int16Array(80*96),DB=new Int16Array(80*96);function distFlip(line,grid01,outDelta){
calls++;const {n,start,stride,S,t0,t1,accept,lo,hi}=line;const INF=1000;DF.fill(INF,0,(n+1)*S);DB.fill(INF,0,(n+1)*S);DF[0]=0;for(let i=0;i<n;i++){
const cur=grid01[start+i*stride],base=i*S,nb=(i+1)*S;for(let s=lo[i];s<=hi[i];s++){const f=DF[base+s];if(f>=INF)continue;const n0=t0[s];if(n0>=0){const c=f+(cur!==0);if(c<DF[nb+n0])DF[nb+n0]=c;}
const n1=t1[s];if(n1>=0){const c=f+(cur!==1);if(c<DF[nb+n1])DF[nb+n1]=c;}
}
}
let dist=INF;const lb=n*S;for(let s=lo[n];s<=hi[n];s++)if(accept[s]){DB[lb+s]=0;if(DF[lb+s]<dist)dist=DF[lb+s];}
for(let i=n-1;i>=0;i--){
const cur=grid01[start+i*stride],base=i*S,nb=(i+1)*S;let flipBest=INF;for(let s=lo[i];s<=hi[i];s++){
let best=INF;const n0=t0[s],n1=t1[s];if(n0>=0){const c=(cur!==0)+DB[nb+n0];if(c<best)best=c;}
if(n1>=0){const c=(cur!==1)+DB[nb+n1];if(c<best)best=c;}
DB[base+s]=best;const f=DF[base+s];if(f<INF){
const ns=cur===0?n1:n0;if(ns>=0){const c=f+1+DB[nb+ns];if(c<flipBest)flipBest=c;}
}
}
if(outDelta)outDelta[i]=flipBest-dist;}
return dist;}
const BC=new Float64Array(80*96),BPprev=new Int16Array(80*96);function bestComp(line,grid01,fCost,outCells){
calls++;const {n,start,stride,S,t0,t1,accept,lo,hi}=line;BC.fill(Infinity,0,(n+1)*S);BC[0]=0;for(let i=0;i<n;i++){
const cur=grid01[start+i*stride],base=i*S,nb=(i+1)*S,fc=fCost[i];for(let s=lo[i];s<=hi[i];s++){const f=BC[base+s];if(f===Infinity)continue;const n0=t0[s];if(n0>=0){const c=f+(cur!==0?fc:0);if(c<BC[nb+n0]){BC[nb+n0]=c;BPprev[nb+n0]=s;}}
const n1=t1[s];if(n1>=0){const c=f+(cur!==1?fc:0);if(c<BC[nb+n1]){BC[nb+n1]=c;BPprev[nb+n1]=s;}}
}
}
let best=Infinity,bs=-1;const lb=n*S;for(let s=lo[n];s<=hi[n];s++)if(accept[s]&&BC[lb+s]<best){best=BC[lb+s];bs=s;}
let s=bs;for(let i=n-1;i>=0;i--){
const ps=BPprev[i*S+S+s]; // BPprev[(i+1)*S+s]
outCells[i]=t1[ps]===s&&t0[ps]!==s?1:0;if(t0[ps]===s&&t1[ps]!==s)outCells[i]=0;s=ps;}
return best;}
function ls2(p,lines,init,bel,opts={}){
const {W,H}=p,N=W*H;const rand=rng((pSeed(p)^Math.imul(opts.salt??1,3266489917))>>>0);const maxSteps=opts.steps??4000,softW=opts.soft??0.02;const grid=init.slice();const rDel=new Float64Array(N),cDel=new Float64Array(N);const rDist=new Int16Array(H),cDist=new Int16Array(W);const tmp=new Float64Array(80),fCost=new Float64Array(80),cells=new Int8Array(80);let E=0;const recomputeRow=y=>{const d=distFlip(lines[y],grid,tmp);E+=d-rDist[y];rDist[y]=d;for(let x=0;x<W;x++)rDel[y*W+x]=tmp[x];};const recomputeCol=x=>{const d=distFlip(lines[H+x],grid,tmp);E+=d-cDist[x];cDist[x]=d;for(let y=0;y<H;y++)cDel[y*W+x]=tmp[y];};for(let y=0;y<H;y++)recomputeRow(y);for(let x=0;x<W;x++)recomputeCol(x);let bestE=E,best=grid.slice(),sinceBest=0;const softFlip=i=>{
if(!bel||softW===0)return 0;const b=Math.max(-8,Math.min(8,bel[i]));const curPen=grid[i]===1?Math.max(0,-b):Math.max(0,b);const newPen=grid[i]===1?Math.max(0,b):Math.max(0,-b);return softW*(newPen-curPen);};for(let step=0;step<maxSteps;step++){
if(E===0)return {solved:true,grid,E:0};const T=opts.temp??0.7;const bad=[];for(let y=0;y<H;y++)if(rDist[y]>0)bad.push(y);for(let x=0;x<W;x++)if(cDist[x]>0)bad.push(H+x);if(!bad.length)break;const li=bad[(rand()*bad.length)|0],line=lines[li],isRow=li<H;for(let i=0;i<line.n;i++){
const idx=line.start+i*line.stride;fCost[i]=(isRow?cDel[idx]:rDel[idx])+softFlip(idx);}
const cost=bestComp(line,grid,fCost,cells);const lineDist=isRow?rDist[li]:cDist[li-H];const delta=cost-lineDist; // approx incl soft
if(delta<=0||rand()<Math.exp(-delta/T)){
const flipped=[];for(let i=0;i<line.n;i++){
const idx=line.start+i*line.stride;if(grid[idx]!==cells[i]){grid[idx]=cells[i];flipped.push(idx);}
}
if(isRow){recomputeRow(li);for(const idx of flipped)recomputeCol(idx%W);}
else{recomputeCol(li-H);for(const idx of flipped)recomputeRow((idx/W)|0);}
}
if(E<bestE){bestE=E;best=grid.slice();sinceBest=0;if(E===0)return {solved:true,grid,E:0};}
else sinceBest++;if(sinceBest>(opts.stall??1200)){
grid.set(best);const flips=opts.perturb??30;for(let j=0;j<flips;j++)grid[(rand()*N)|0]^=1;E=0;rDist.fill(0);cDist.fill(0);for(let y=0;y<H;y++)recomputeRow(y);for(let x=0;x<W;x++)recomputeCol(x);sinceBest=0;}
}
return {solved:E===0,grid:best,E:bestE};}
const IN=process.env.MAKEFUN_INPUT_DIR??'/input';const OUT=process.env.MAKEFUN_OUTPUT_DIR??'/output';const ids=readdirSync(IN).sort().filter(id=>existsSync(join(IN,id,'puzzle.txt')));const puzzles=ids.map(id=>({id,p:parseP(readFileSync(join(IN,id,'puzzle.txt'),'utf8'))}));function writeGrid(id,p,grid){
const rows=[];for(let y=0;y<p.H;y++){
let row='';for(let x=0;x<p.W;x++)row+=grid&&grid[y*p.W+x]>0?'#':'.';rows.push(row);}
mkdirSync(join(OUT,id),{recursive:true});writeFileSync(join(OUT,id,'solution.txt'),rows.join('\n')+'\n');}
for(const {id,p} of puzzles)writeGrid(id,p,null);const GLOBAL_CAP=460000;const results=new Map();for(let i=0;i<puzzles.length;i++){
const {id,p}=puzzles[i];const reserve=12000*(puzzles.length-i-1);const cap=Math.max(20000,Math.min(85000,GLOBAL_CAP-calls-reserve));const r=solve(p,0,cap);results.set(id,r);writeGrid(id,p,r.grid??r.best);}
const unsolved=puzzles.filter(({id})=>!results.get(id).grid);for(let i=0;i<unsolved.length;i++){
const {id,p}=unsolved[i];const remaining=GLOBAL_CAP-calls;if(remaining<15000)break;const cap=Math.floor(remaining/(unsolved.length-i));const r=solve(p,1,cap);if(r.grid)writeGrid(id,p,r.grid);else if(r.best)writeGrid(id,p,r.best);}
