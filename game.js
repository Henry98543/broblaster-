const c=document.getElementById("c"),ctx=c.getContext("2d"),scE=document.getElementById("sc"),hiE=document.getElementById("hi"),wpE=document.getElementById("wp"),shE=document.getElementById("sh");
let sc=0,hi=+localStorage.getItem("ch")||0,over=false,fr=0,spd=1,shk=0,obs=[],bul=[],pts=[],pwr=[];hiE.textContent=hi;
const stars=Array.from({length:90},()=>({x:Math.random()*650,y:Math.random()*500,s:Math.random()*2+0.5,v:Math.random()*3+1}));
const p={x:305,y:440,vx:0,dc:0,dt:0,sc:0,sh:false,wp:null,am:0},k={};
window.onblur=()=>{for(let x in k)k[x]=false};
window.onkeydown=e=>{k[e.code]=true;if((e.code=="ShiftLeft"||e.code=="ShiftRight")&&p.dc<=0&&!over){p.dt=12;p.dc=70;p.vx=(k.KeyA||k.ArrowLeft?-1:k.KeyD||k.ArrowRight?1:0)*22;shk=6;}if(e.code=="Space"&&over){sc=0;spd=1;obs=[];bul=[];pts=[];pwr=[];p.x=305;p.vx=0;p.sh=false;p.am=0;over=false;scE.textContent=0;wpE.textContent="WAFFE: LEER";shE.textContent="SCHILD: AUS";}};
window.onkeyup=e=>k[e.code]=false;
function boom(x,y,col,n){for(let i=0;i<n;i++)pts.push({x,y,dx:(Math.random()-.5)*9,dy:(Math.random()-.5)*9,r:Math.random()*3+1,a:1,col});}
function loop(){
  ctx.save();if(shk>0){ctx.translate((Math.random()-.5)*9,(Math.random()-.5)*9);shk--;}
  ctx.clearRect(0,0,650,500);
  let g=ctx.createRadialGradient(500,150,10,500,150,240);g.addColorStop(0,"rgba(110,20,200,0.22)");g.addColorStop(1,"transparent");ctx.fillStyle=g;ctx.fillRect(0,0,650,500);
  ctx.fillStyle="#ff3366";ctx.beginPath();ctx.arc(120,120,35,0,7);ctx.fill();
  ctx.fillStyle="#fff";stars.forEach(s=>{s.y+=s.v*spd;if(s.y>500){s.y=0;s.x=Math.random()*650;}ctx.globalAlpha=s.s/2.5;ctx.fillRect(s.x,s.y,s.s,s.s);});ctx.globalAlpha=1;
  for(let i=pts.length-1;i>=0;i--){let q=pts[i];q.x+=q.dx;q.y+=q.dy;q.a-=.03;if(q.a<=0){pts.splice(i,1);continue;}ctx.globalAlpha=q.a;ctx.fillStyle=q.col;ctx.beginPath();ctx.arc(q.x,q.y,q.r,0,7);ctx.fill();}ctx.globalAlpha=1;
  if(over){ctx.fillStyle="#fff";ctx.font="bold 40px sans-serif";ctx.textAlign="center";ctx.fillText("GAME OVER - LEERTASTE",325,250);ctx.restore();requestAnimationFrame(loop);return;}
  if(k.KeyA||k.ArrowLeft)p.vx-=.9;if(k.KeyD||k.ArrowRight)p.vx+=.9;p.vx*=.88;p.x=Math.max(0,Math.min(616,p.x+p.vx));
  if(p.sc>0)p.sc--;if((k.KeyW||k.ArrowUp)&&p.sc<=0&&p.am>0){bul.push({x:p.x+15,y:p.y-10});p.sc=8;p.am--;wpE.textContent=p.am>0?"PISTOLE: "+p.am:"WAFFE: LEER";}
  if(p.dc>0)p.dc--;if(p.dt>0)p.dt--;
  ctx.fillStyle=p.dt>0?"#fff":"#00f3ff";ctx.beginPath();ctx.moveTo(p.x+17,p.y);ctx.lineTo(p.x+34,p.y+24);ctx.lineTo(p.x,p.y+24);ctx.fill();
  if(p.sh){ctx.strokeStyle="#00ff88";ctx.lineWidth=2;ctx.beginPath();ctx.arc(p.x+17,p.y+14,24,0,7);ctx.stroke();}
  for(let i=bul.length-1;i>=0;i--){let b=bul[i];b.y-=15;ctx.fillStyle="#ff00ff";ctx.fillRect(b.x,b.y,4,14);if(b.y<-20)bul.splice(i,1);}
  if(++fr%Math.max(14,Math.floor(35/spd))==0){
    if(Math.random()<.16)pwr.push({x:Math.random()*600+25,y:-20,t:Math.random()<.35?"s":"w"});
    else{let sz=Math.random()*24+20;obs.push({x:Math.random()*(650-sz),y:-sz,sz,v:(3.5+Math.random()*2.5)*spd});}
  }
  for(let i=pwr.length-1;i>=0;i--){
    let w=pwr[i];w.y+=3;ctx.fillStyle=w.t=="s"?"#00ff88":"#ff00ff";ctx.beginPath();ctx.arc(w.x,w.y,13,0,7);ctx.fill();
    if(w.t=="w"){ctx.fillStyle="#fff";ctx.fillRect(w.x-6,w.y-4,12,4);ctx.fillRect(w.x-6,w.y,4,6);}
    if(Math.hypot(p.x+17-w.x,p.y+12-w.y)<30){if(w.t=="s"){p.sh=true;shE.textContent="SCHILD: AKTIV";}else{p.am=30;wpE.textContent="PISTOLE: 30";}boom(w.x,w.y,"#fff",15);pwr.splice(i,1);}
    else if(w.y>520)pwr.splice(i,1);
  }
  for(let i=obs.length-1;i>=0;i--){
    let o=obs[i],cx=o.x+o.sz/2,cy=o.y+o.sz/2;o.y+=o.v;
    let tg=ctx.createLinearGradient(cx,cy,cx,cy-o.sz*2.2);tg.addColorStop(0,"#ff3300");tg.addColorStop(1,"transparent");ctx.fillStyle=tg;
    ctx.beginPath();ctx.moveTo(cx-o.sz*.45,cy);ctx.lineTo(cx,cy-o.sz*2.2);ctx.lineTo(cx+o.sz*.45,cy);ctx.fill();
    ctx.fillStyle="#4a1c11";ctx.strokeStyle="#ff5500";ctx.lineWidth=2;ctx.beginPath();ctx.arc(cx,cy,o.sz/2,0,7);ctx.fill();ctx.stroke();
    let hit=false;for(let j=bul.length-1;j>=0;j--){let b=bul[j];if(Math.hypot(b.x-cx,b.y-cy)<o.sz/2+6){bul.splice(j,1);obs.splice(i,1);boom(cx,cy,"#ff5500",20);sc+=25;scE.textContent=sc;hit=true;break;}}
    if(hit)continue;
    if(p.dt<=0&&Math.hypot(p.x+17-cx,p.y+12-cy)<o.sz/2+12){
      if(p.sh){p.sh=false;shE.textContent="SCHILD: AUS";boom(cx,cy,"#00ff88",25);obs.splice(i,1);continue;}
      over=true;shk=20;boom(p.x+17,p.y+12,"#00f3ff",40);if(sc>hi){hi=sc;localStorage.setItem("ch",hi);hiE.textContent=hi;}break;
    }
    if(o.y>560){obs.splice(i,1);sc+=10;scE.textContent=sc;spd+=.01;}
  }
  ctx.restore();requestAnimationFrame(loop);
}loop();
