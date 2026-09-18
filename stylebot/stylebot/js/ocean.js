function runBubbleIntro(onDone) {
  const intro = document.getElementById('intro');
  const bc    = document.getElementById('bubble-canvas');
  const bctx  = bc.getContext('2d');
  bc.width = window.innerWidth; bc.height = window.innerHeight;

  // Make sure intro is visible and on top
  intro.style.opacity = '1';
  intro.style.display = 'flex';
  intro.style.transition = 'opacity 0.8s ease';

  const bubbles = Array.from({length: 55}, () => ({
    x: Math.random() * bc.width, y: bc.height + Math.random() * 200,
    r: Math.random() * 16 + 4, speed: Math.random() * 3 + 1.5,
    drift: (Math.random() - 0.5) * 1.1, opacity: Math.random() * 0.65 + 0.2
  }));
  let frame = 0;

  function tick() {
    bctx.clearRect(0, 0, bc.width, bc.height);
    for (const b of bubbles) {
      b.y -= b.speed; b.x += b.drift;
      bctx.beginPath(); bctx.arc(b.x, b.y, b.r, 0, Math.PI*2);
      bctx.strokeStyle = `rgba(140,220,255,${b.opacity})`; bctx.lineWidth = 1.5; bctx.stroke();
      bctx.beginPath(); bctx.arc(b.x - b.r*0.3, b.y - b.r*0.35, b.r*0.2, 0, Math.PI*2);
      bctx.fillStyle = `rgba(220,245,255,${b.opacity*0.85})`; bctx.fill();
    }
    frame++;
    if (frame < 130) {
      requestAnimationFrame(tick);
    } else {
      // Fade out intro overlay
      intro.style.opacity = '0';
      setTimeout(() => {
        intro.style.display = 'none';
        onDone();
      }, 820);
    }
  }
  tick();
}

// ════════════════════════════════════════════
// AUTH OCEAN BACKGROUND
// ════════════════════════════════════════════
const aoc = document.getElementById('auth-ocean-canvas');
const aoctx = aoc.getContext('2d');
let at = 0;
const authBubbles = Array.from({length:10}, () => ({
  x: Math.random()*1200, y: Math.random()*600,
  r: Math.random()*4+1.5, speed: Math.random()*0.3+0.1,
  drift: (Math.random()-0.5)*0.2, opacity: Math.random()*0.3+0.08
}));
function resizeAuthOcean() { aoc.width = window.innerWidth; aoc.height = window.innerHeight; }
resizeAuthOcean();
window.addEventListener('resize', resizeAuthOcean);
function drawAuthOcean() {
  const aw=aoc.width, ah=aoc.height;
  aoctx.clearRect(0,0,aw,ah);
  const grad=aoctx.createLinearGradient(0,0,0,ah);
  grad.addColorStop(0,'#04152a'); grad.addColorStop(0.4,'#061e3e'); grad.addColorStop(1,'#020d1c');
  aoctx.fillStyle=grad; aoctx.fillRect(0,0,aw,ah);
  for (let r=0;r<3;r++) {
    const rx=aw*(0.25+r*0.25), rw=22+r*12;
    const rg=aoctx.createLinearGradient(0,0,0,ah*0.7);
    rg.addColorStop(0,`rgba(80,180,255,${0.03+Math.sin(at*0.5+r)*0.007})`); rg.addColorStop(1,'rgba(0,0,0,0)');
    aoctx.beginPath(); aoctx.moveTo(rx-rw/2,0); aoctx.lineTo(rx+rw/2,0);
    aoctx.lineTo(rx+rw*2.5,ah*0.7); aoctx.lineTo(rx-rw*2.5,ah*0.7);
    aoctx.closePath(); aoctx.fillStyle=rg; aoctx.fill();
  }
  for (let i=0;i<3;i++) {
    aoctx.beginPath();
    for (let x=0;x<aw;x+=2) { const y=i*10+4+Math.sin(x*0.018+at*1.3+i)*2; i===0&&x===0?aoctx.moveTo(x,y):aoctx.lineTo(x,y); }
    aoctx.strokeStyle=`rgba(100,200,255,${0.04-i*0.008})`; aoctx.lineWidth=1; aoctx.stroke();
  }
  authBubbles.forEach(b => {
    b.y -= b.speed; b.x += b.drift;
    if (b.y < -10) { b.y = ah+10; b.x = Math.random()*aw; }
    if (b.x<0||b.x>aw) b.drift *= -1;
    aoctx.beginPath(); aoctx.arc(b.x,b.y,b.r,0,Math.PI*2);
    aoctx.strokeStyle=`rgba(140,210,255,${b.opacity})`; aoctx.lineWidth=1; aoctx.stroke();
  });
  at += 0.016;
  requestAnimationFrame(drawAuthOcean);
}
drawAuthOcean();

// ════════════════════════════════════════════
// MAIN OCEAN (kelp, chest, crab, fish)
// ════════════════════════════════════════════
const oc = document.getElementById('ocean-canvas');
const octx = oc.getContext('2d');
let W, H, t = 0;
function resizeOcean() { W = oc.width = window.innerWidth; H = oc.height = Math.max(document.body.scrollHeight, window.innerHeight); }
resizeOcean();
window.addEventListener('resize', resizeOcean);

const ambBubbles = Array.from({length:14}, () => ({x:Math.random()*1200,y:Math.random()*600+200,r:Math.random()*4+2,speed:Math.random()*0.35+0.12,drift:(Math.random()-0.5)*0.25,opacity:Math.random()*0.4+0.1}));
const bgFish = Array.from({length:6}, () => ({x:Math.random()*1200,y:Math.random()*350+80,size:Math.random()*9+5,speed:(Math.random()*0.45+0.25)*(Math.random()<0.5?1:-1),wobble:Math.random()*100}));
const weeds = [
  {x:0.07,blades:3,height:95,phase:0.3,hue:'#2a7a18'},{x:0.18,blades:2,height:70,phase:2.2,hue:'#1e6030'},
  {x:0.32,blades:2,height:60,phase:0.8,hue:'#2a7a18'},{x:0.50,blades:2,height:65,phase:3.0,hue:'#2a7a18'},
  {x:0.68,blades:3,height:80,phase:1.5,hue:'#1e6030'},{x:0.93,blades:2,height:75,phase:1.9,hue:'#1e6030'},
];

function drawKelpBlade(ctx,bx,baseY,height,phase,time,hue,width){
  const s1=Math.sin(time*0.7+phase)*14,s2=Math.sin(time*0.7+phase+0.5)*9,s3=Math.sin(time*0.7+phase+1.0)*6;
  const x0=bx,y0=baseY,cx1=bx+s1,cy1=baseY-height*0.35,cx2=bx+s2,cy2=baseY-height*0.7,x1=bx+s3,y1=baseY-height;
  const hw=width*0.5;
  ctx.beginPath();ctx.moveTo(x0-hw,y0);ctx.bezierCurveTo(cx1-hw,cy1,cx2-hw*0.6,cy2,x1-hw*0.15,y1);
  ctx.lineTo(x1,y1-6);ctx.lineTo(x1+hw*0.15,y1);ctx.bezierCurveTo(cx2+hw*0.6,cy2,cx1+hw,cy1,x0+hw,y0);ctx.closePath();
  const g=ctx.createLinearGradient(bx,baseY,x1,y1);
  g.addColorStop(0,hue==='#2a7a18'?'#0d3a0d':'#072a1a');g.addColorStop(0.45,hue);g.addColorStop(1,hue==='#2a7a18'?'#66cc22':'#22aa55');
  ctx.fillStyle=g;ctx.fill();
  ctx.beginPath();ctx.moveTo(x0,y0);ctx.bezierCurveTo(cx1,cy1,cx2,cy2,x1,y1);ctx.strokeStyle='rgba(20,60,10,0.45)';ctx.lineWidth=1;ctx.stroke();
}

function drawChest(ctx,cx,cy,sc){
  ctx.save();ctx.translate(cx,cy);ctx.scale(sc,sc);
  const W2=38,H2=26,corner=5;
  ctx.beginPath();ctx.ellipse(0,H2+4,W2*0.85,5,0,0,Math.PI*2);ctx.fillStyle='rgba(0,0,0,0.3)';ctx.fill();
  ctx.beginPath();ctx.roundRect(-W2,0,W2*2,H2,[0,0,corner,corner]);ctx.fillStyle='#7a4010';ctx.fill();ctx.strokeStyle='#4a2008';ctx.lineWidth=2.2;ctx.stroke();
  for(let i=1;i<3;i++){ctx.beginPath();ctx.moveTo(-W2+4,i*8);ctx.lineTo(W2-4,i*8);ctx.strokeStyle='rgba(50,20,5,0.3)';ctx.lineWidth=1;ctx.stroke();}
  ctx.beginPath();ctx.roundRect(-W2,H2*0.38,W2*2,7,1);ctx.fillStyle='#c8860a';ctx.fill();ctx.strokeStyle='#8a5a05';ctx.lineWidth=1;ctx.stroke();
  [[-W2+3,3],[W2-3,3],[-W2+3,H2-3],[W2-3,H2-3]].forEach(([dx,dy])=>{ctx.beginPath();ctx.arc(dx,dy,3,0,Math.PI*2);ctx.fillStyle='#e8a810';ctx.fill();ctx.strokeStyle='#8a5a05';ctx.lineWidth=0.8;ctx.stroke();});
  ctx.beginPath();ctx.arc(0,H2*0.5,6,0,Math.PI*2);ctx.fillStyle='#c8860a';ctx.fill();ctx.strokeStyle='#8a5a05';ctx.lineWidth=1;ctx.stroke();
  ctx.beginPath();ctx.arc(0,H2*0.45,2.5,0,Math.PI*2);ctx.fillStyle='#3a1e08';ctx.fill();
  ctx.beginPath();ctx.moveTo(-1.5,H2*0.45+1.5);ctx.lineTo(1.5,H2*0.45+1.5);ctx.lineTo(1.2,H2*0.45+5);ctx.lineTo(-1.2,H2*0.45+5);ctx.closePath();ctx.fillStyle='#3a1e08';ctx.fill();
  ctx.beginPath();ctx.moveTo(-W2,0);ctx.lineTo(W2,0);ctx.lineTo(W2,-8);ctx.quadraticCurveTo(W2,-24,0,-26);ctx.quadraticCurveTo(-W2,-24,-W2,-8);ctx.closePath();ctx.fillStyle='#8c4c18';ctx.fill();ctx.strokeStyle='#4a2008';ctx.lineWidth=2.2;ctx.stroke();
  for(let i=1;i<3;i++){ctx.beginPath();ctx.moveTo(-W2+5+i*2,-i*7);ctx.lineTo(W2-5-i*2,-i*7);ctx.strokeStyle='rgba(50,20,5,0.25)';ctx.lineWidth=1;ctx.stroke();}
  ctx.beginPath();ctx.roundRect(-W2,-5,W2*2,7,1);ctx.fillStyle='#c8860a';ctx.fill();ctx.strokeStyle='#8a5a05';ctx.lineWidth=1;ctx.stroke();
  [[-W2+4,-2],[W2-4,-2]].forEach(([dx,dy])=>{ctx.beginPath();ctx.arc(dx,dy,3,0,Math.PI*2);ctx.fillStyle='#e8a810';ctx.fill();ctx.strokeStyle='#8a5a05';ctx.lineWidth=0.8;ctx.stroke();});
  ctx.restore();
}

const crab={x:0,y:0,state:'entering',sitTimer:0,sitDuration:260,enterDelay:80,delayTimer:0,speed:1.0,legPhase:0,blinkTimer:0,blink:false,clawSnap:0};
function drawCartoonCrab(ctx,x,y,legPhase,blink,clawSnap,flipped){
  ctx.save();ctx.translate(x,y);if(flipped)ctx.scale(-1,1);
  const lp=legPhase,cs=Math.sin(clawSnap)*6;
  [{ox:14,angle:0.55},{ox:10,angle:0.75},{ox:6,angle:1.0}].forEach((leg,i)=>{
    const bob=Math.sin(lp+i*1.1)*4;
    ctx.beginPath();ctx.moveTo(leg.ox,4);ctx.quadraticCurveTo(leg.ox+12,8+bob,leg.ox+16,16+bob);ctx.strokeStyle='#c03818';ctx.lineWidth=2.5;ctx.lineCap='round';ctx.stroke();
    ctx.beginPath();ctx.moveTo(-leg.ox,4);ctx.quadraticCurveTo(-leg.ox-12,8+bob,-leg.ox-16,16+bob);ctx.strokeStyle='#c03818';ctx.lineWidth=2.5;ctx.stroke();
  });
  ctx.beginPath();ctx.moveTo(16,-2);ctx.quadraticCurveTo(28,-10,32,-6);ctx.strokeStyle='#c03818';ctx.lineWidth=3;ctx.stroke();
  ctx.beginPath();ctx.moveTo(32,-6);ctx.lineTo(38,-10-cs*0.4);ctx.moveTo(32,-6);ctx.lineTo(38,-2+cs*0.4);ctx.strokeStyle='#c03818';ctx.lineWidth=2.5;ctx.lineCap='round';ctx.stroke();
  ctx.beginPath();ctx.arc(32,-6,7,0,Math.PI*2);ctx.fillStyle='#e04820';ctx.fill();ctx.strokeStyle='#4a1808';ctx.lineWidth=1.8;ctx.stroke();
  ctx.beginPath();ctx.moveTo(-16,-2);ctx.quadraticCurveTo(-28,-10,-32,-6);ctx.strokeStyle='#c03818';ctx.lineWidth=3;ctx.stroke();
  ctx.beginPath();ctx.moveTo(-32,-6);ctx.lineTo(-38,-10-cs*0.4);ctx.moveTo(-32,-6);ctx.lineTo(-38,-2+cs*0.4);ctx.strokeStyle='#c03818';ctx.lineWidth=2.5;ctx.lineCap='round';ctx.stroke();
  ctx.beginPath();ctx.arc(-32,-6,7,0,Math.PI*2);ctx.fillStyle='#e04820';ctx.fill();ctx.strokeStyle='#4a1808';ctx.lineWidth=1.8;ctx.stroke();
  ctx.beginPath();ctx.ellipse(0,0,20,15,0,0,Math.PI*2);ctx.fillStyle='#e04820';ctx.fill();ctx.strokeStyle='#4a1808';ctx.lineWidth=2.2;ctx.stroke();
  ctx.beginPath();ctx.ellipse(-4,-5,10,6,-0.3,0,Math.PI*2);ctx.fillStyle='rgba(255,150,100,0.22)';ctx.fill();
  [-7,7].forEach(ex=>{
    ctx.beginPath();ctx.moveTo(ex,-14);ctx.lineTo(ex,-21);ctx.strokeStyle='#c03818';ctx.lineWidth=2;ctx.stroke();
    ctx.beginPath();ctx.arc(ex,-22,5,0,Math.PI*2);ctx.fillStyle='#fff';ctx.fill();ctx.strokeStyle='#4a1808';ctx.lineWidth=1.5;ctx.stroke();
    if(!blink){ctx.beginPath();ctx.arc(ex+0.5,-22,3,0,Math.PI*2);ctx.fillStyle='#1a0808';ctx.fill();ctx.beginPath();ctx.arc(ex+1.5,-23.5,1,0,Math.PI*2);ctx.fillStyle='rgba(255,255,255,0.8)';ctx.fill();}
    else{ctx.beginPath();ctx.moveTo(ex-3.5,-22);ctx.lineTo(ex+3.5,-22);ctx.strokeStyle='#1a0808';ctx.lineWidth=2;ctx.stroke();}
  });
  ctx.beginPath();ctx.arc(0,-2,7,0.2,Math.PI-0.2);ctx.strokeStyle='#fff';ctx.lineWidth=1.8;ctx.lineCap='round';ctx.stroke();
  [-11,11].forEach(bx=>{ctx.beginPath();ctx.ellipse(bx,2,4,2.5,0,0,Math.PI*2);ctx.fillStyle='rgba(255,120,80,0.35)';ctx.fill();});
  ctx.restore();
}

function drawOcean(){
  octx.clearRect(0,0,W,H);
  const grad=octx.createLinearGradient(0,0,0,H);
  grad.addColorStop(0,'#04152a');grad.addColorStop(0.3,'#061e3e');grad.addColorStop(0.7,'#082848');grad.addColorStop(1,'#020d1c');
  octx.fillStyle=grad;octx.fillRect(0,0,W,H);
  for(let r=0;r<4;r++){
    const rx=W*(0.22+r*0.19),rw=28+r*15;
    const rg=octx.createLinearGradient(0,0,0,H*0.65);
    rg.addColorStop(0,`rgba(80,180,255,${0.038+Math.sin(t*0.6+r)*0.008})`);rg.addColorStop(1,'rgba(0,0,0,0)');
    octx.beginPath();octx.moveTo(rx-rw/2,0);octx.lineTo(rx+rw/2,0);octx.lineTo(rx+rw*2.5,H*0.65);octx.lineTo(rx-rw*2.5,H*0.65);octx.closePath();octx.fillStyle=rg;octx.fill();
  }
  for(let i=0;i<4;i++){
    octx.beginPath();
    for(let x=0;x<W;x+=2){const y=i*10+5+Math.sin(x*0.018+t*1.4+i)*2.5;i===0&&x===0?octx.moveTo(x,y):octx.lineTo(x,y);}
    octx.strokeStyle=`rgba(100,200,255,${0.05-i*0.008})`;octx.lineWidth=1;octx.stroke();
  }
  for(const w of weeds){const wx=w.x*W;for(let b=0;b<w.blades;b++){drawKelpBlade(octx,wx+(b-(w.blades-1)/2)*18,H,w.height*(0.6+b*0.2),w.phase+b*1.1,t,w.hue,12+b*3);}}
  drawChest(octx,W*0.10,H-28,1.15);
  for(const b of ambBubbles){
    b.y-=b.speed;b.x+=b.drift;
    if(b.y<-10){b.y=H+10;b.x=Math.random()*W;}if(b.x<0||b.x>W)b.drift*=-1;
    octx.beginPath();octx.arc(b.x,b.y,b.r,0,Math.PI*2);octx.strokeStyle=`rgba(140,210,255,${b.opacity})`;octx.lineWidth=1;octx.stroke();
    octx.beginPath();octx.arc(b.x-b.r*0.3,b.y-b.r*0.3,b.r*0.22,0,Math.PI*2);octx.fillStyle=`rgba(220,240,255,${b.opacity*0.7})`;octx.fill();
  }
  for(const f of bgFish){
    f.x+=f.speed;f.wobble+=0.04;const fy=f.y+Math.sin(f.wobble)*3;
    if(f.x>W+60)f.x=-60;if(f.x<-60)f.x=W+60;
    const dir=f.speed>0?1:-1;
    octx.save();octx.translate(f.x,fy);octx.scale(dir,1);octx.fillStyle='rgba(60,130,180,0.18)';
    octx.beginPath();octx.ellipse(0,0,f.size,f.size*0.42,0,0,Math.PI*2);octx.fill();
    octx.beginPath();octx.moveTo(-f.size*0.85,0);octx.lineTo(-f.size*1.4,-f.size*0.36);octx.lineTo(-f.size*1.4,f.size*0.36);octx.closePath();octx.fill();
    octx.restore();
  }
  crab.legPhase+=0.15;crab.clawSnap+=0.06;crab.blinkTimer++;crab.blink=crab.blinkTimer%180<6;
  const crabY=H-26;
  if(crab.state==='waiting'){crab.delayTimer++;if(crab.delayTimer>crab.enterDelay){crab.state='entering';crab.x=W+60;}}
  else if(crab.state==='entering'){crab.x-=crab.speed;if(crab.x<=W*0.70){crab.x=W*0.70;crab.state='sitting';crab.sitTimer=0;}drawCartoonCrab(octx,crab.x,crabY,crab.legPhase,crab.blink,crab.clawSnap,false);}
  else if(crab.state==='sitting'){crab.sitTimer++;drawCartoonCrab(octx,crab.x,crabY,0,crab.blink,crab.clawSnap,false);if(crab.sitTimer>crab.sitDuration)crab.state='leaving';}
  else if(crab.state==='leaving'){crab.x+=crab.speed*1.4;if(crab.x>W+70){crab.state='waiting';crab.delayTimer=0;crab.enterDelay=280+Math.random()*180;}drawCartoonCrab(octx,crab.x,crabY,crab.legPhase,crab.blink,crab.clawSnap,true);}
  t+=0.016;requestAnimationFrame(drawOcean);
}
crab.x=W+60;crab.state='entering';
drawOcean();

// ── FISH ARROWS ──
const arrowCanvases={'ac-tops-l':{dir:-1},'ac-tops-r':{dir:1},'ac-bottoms-l':{dir:-1},'ac-bottoms-r':{dir:1},'ac-shoes-l':{dir:-1},'ac-shoes-r':{dir:1}};
let fishFrame=0,lastFishToggle=0;
function drawFishArrow(id,dir,frame){
  const cnv=document.getElementById(id);if(!cnv)return;
  const ctx=cnv.getContext('2d');ctx.clearRect(0,0,52,52);
  const bodyY=frame===0?27:24,tailFlap=frame===0?7:5;
  ctx.save();if(dir===-1){ctx.translate(52,0);ctx.scale(-1,1);}
  ctx.beginPath();ctx.moveTo(6,bodyY);ctx.lineTo(30,bodyY);ctx.strokeStyle='rgba(160,220,255,0.5)';ctx.lineWidth=1.5;ctx.setLineDash([4,3]);ctx.stroke();ctx.setLineDash([]);
  ctx.beginPath();ctx.moveTo(44,bodyY);ctx.lineTo(32,bodyY-7);ctx.lineTo(32,bodyY+7);ctx.closePath();ctx.fillStyle='rgba(180,235,255,0.85)';ctx.fill();ctx.strokeStyle='rgba(100,200,255,0.6)';ctx.lineWidth=1;ctx.stroke();
  ctx.beginPath();ctx.ellipse(19,bodyY,11,6,0,0,Math.PI*2);ctx.fillStyle='rgba(80,180,230,0.75)';ctx.fill();ctx.strokeStyle='rgba(150,220,255,0.7)';ctx.lineWidth=1;ctx.stroke();
  ctx.beginPath();ctx.moveTo(8,bodyY);ctx.lineTo(2,bodyY-tailFlap);ctx.lineTo(5,bodyY);ctx.lineTo(2,bodyY+tailFlap);ctx.closePath();ctx.fillStyle='rgba(80,180,230,0.65)';ctx.fill();ctx.strokeStyle='rgba(150,220,255,0.6)';ctx.lineWidth=1;ctx.stroke();
  ctx.beginPath();ctx.arc(25,bodyY-1.5,1.8,0,Math.PI*2);ctx.fillStyle='rgba(220,245,255,0.95)';ctx.fill();
  ctx.beginPath();ctx.arc(25.5,bodyY-1.5,0.8,0,Math.PI*2);ctx.fillStyle='#0a1628';ctx.fill();
  ctx.beginPath();ctx.moveTo(16,bodyY-6);ctx.quadraticCurveTo(20,bodyY-12,24,bodyY-6);ctx.strokeStyle='rgba(130,210,255,0.5)';ctx.lineWidth=1;ctx.stroke();
  ctx.restore();
}
function tickFishArrows(ts){
  if(ts-lastFishToggle>320){fishFrame=fishFrame===0?1:0;lastFishToggle=ts;for(const[id,cfg]of Object.entries(arrowCanvases))drawFishArrow(id,cfg.dir,fishFrame);}
  requestAnimationFrame(tickFishArrows);
}
requestAnimationFrame(tickFishArrows);
