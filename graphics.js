const cards=document.querySelectorAll("article canvas"),tau=2*Math.PI,C=Math.cos,S=Math.sin;
cards.forEach((el,i)=>{let p=el.getContext('2d');function rect(x,y,w,h,r,color){p.fillStyle=color;p.beginPath();p.roundRect(x,y,w,h,r);p.fill()}function disc(x,y,r,col){rect(x-r,y-r,2*r,2*r,r,col)}
rect(0,0,720,418,0,['#1b343a','#282344','#423127'][i]);p.translate(360,209);
if(!i){p.rotate(-.24);rect(-480,-177,960,354,2,'#162127');for(let y of [-165,-55,55,165])for(let x=-510;x<500;x+=100)rect(x,y,Math.abs(y)>100?100:52,3,1,'#67787b');
for(let [x,y,col] of [[-193,-110,'#839ba3'],[116,-110,'#c5d9dc'],[-32,0,'#5fa59e'],[242,110,'#bcbcb6'],[-220,110,'#538386']]){rect(x-57,y-26,114,52,14,col);rect(x-36,y-22,69,44,9,'#13212a');rect(x-24,y-20,40,40,5,col);rect(x+48,y-20,6,11,2,'#fff');rect(x+48,y+9,6,11,2,'#fff');p.strokeStyle='#6cfdc5';p.lineWidth=2;p.strokeRect(x-68,y-36,136,72);rect(x-68,y-54,44,18,1,'#6cfdc5');p.fillStyle='#15382c';p.font='bold 15px monospace';p.fillText('car',x-61,y-40)}}
if(i===1){for(let j of [-1,1,0]){p.save();p.translate(135*j,Math.abs(j)*32);p.rotate(j*.25);rect(-110,-149,220,300,14,j?'#8176ac':'#e9e6ff');disc(-57,-94,26,'#9685e4');for(let y=0;y<7;y++)rect(y<2?-16:-81,-107+y*35,y<2?96:y%2?122:161,10,5,'#56488b');p.restore()}disc(99,86,58,'#8662ef');p.strokeStyle='white';p.lineWidth=10;p.beginPath();p.moveTo(70,85);p.lineTo(91,106);p.lineTo(128,66);p.stroke()}
if(i===2){disc(0,0,187,'#c38556');disc(0,0,178,'#efc594');disc(0,0,151,'#733b22');for(let j=0;j<90;j++){let t=j*2.4,r=13*Math.sqrt(j);p.save();p.translate(r*C(t),r*S(t));p.rotate(t);rect(-25,-12,50,24,9,['#ffa347','#db5629','#eeb951','#bd4228'][j%4]);rect(-19,-8,36,5,2,'#ffca7066');p.restore()}for(let j=0;j<18;j++){let t=j*2.4,r=27*Math.sqrt(j);p.save();p.translate(r*C(t),r*S(t));p.rotate(t);p.fillStyle=j%2?'#7eb34c':'#3b772d';p.beginPath();p.ellipse(0,0,24,10,0,0,tau);p.fill();p.restore()}}})
;(()=>{
const canvas=document.querySelector('#street'),ctx=canvas.getContext('2d'),toggle=document.querySelector('#toggle'),counter=document.querySelector('#count');
let active=!matchMedia('(prefers-reduced-motion: reduce)').matches,clock=0,previous=0,visible=true;
const box=(x,y,w,h,r,color)=>{ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill()};
function draw(){
ctx.save();ctx.translate(450,370);ctx.rotate(-.49);
box(-700,-600,1400,1200,0,'#9dada3');box(-700,-356,1400,712,0,'#d4ceba');box(-700,-303,1400,606,0,'#454a4c');
for(let side of [-1,1]){
box(-700,side*287,1400,5,0,'#fff6de');for(let x=-720;x<720;x+=122)box(x,side*145,67,5,1,'#c7c8bf');
for(let x=-780;x<800;x+=155){let y=side*400;box(x-49,y-38,135,135,70,'#17252355');box(x-64,y-65,130,130,70,'#35594b');box(x-55,y-65,106,110,52,'#578264');box(x-46,y-65,80,75,40,'#769968');box(x+46,y+34,44,44,23,'#44694e')}
}
box(-700,-9,1400,4,0,'#e5af59');box(-700,5,1400,4,0,'#e5af59');
for(let y=-271;y<280;y+=42)box(-356,y,78,19,1,'#edebdb99');
for(let j=0;j<4;j++){
let dir=j<2?1:-1;
for(let n=0;n<2;n++){
let d=clock*[.106,.074,.094,.126][j]+[330,630,465,720][j]+n*795,x=dir*(d%1590-795),y=-217+j*145;
ctx.save();ctx.translate(x,y);if(dir<0)ctx.rotate(Math.PI);
let color=['#f8f5e9','#6fb1cb','#ff7339','#eed052','#c5c6c9','#ff9069','#649ab7','#f0eddf'][j*2+n];
box(-72,-31,168,84,21,'#10192377');box(-80,-40,160,80,19,color);box(-54,-35,104,70,12,'#172c38');box(-35,-32,60,64,7,color);box(34,-25,6,48,2,'#4f6974');box(-77,-31,6,17,3,'#b63321');box(-77,14,6,17,3,'#b63321');box(70,-30,6,15,3,'#fff9d4');box(70,15,6,15,3,'#fff9d4');
if(dir<0)ctx.rotate(Math.PI);ctx.strokeStyle='#91ffbe';ctx.lineWidth=3;ctx.strokeRect(-89,-48,178,96);box(-90,-73,104,26,2,'#91ffbe');ctx.fillStyle='#112e28';ctx.font='bold 18px monospace';ctx.fillText('CAR '+(11+j*2+n+8*Math.floor(d/1590)),-81,-53);ctx.restore()
}}
ctx.restore();counter.textContent=(clock/1000).toFixed(1)+' s  /  4 lanes'
}
function tick(t){if(active&&visible&&t-previous>=32){clock+=Math.min(60,t-previous);previous=t;draw()}requestAnimationFrame(tick)}
function label(){toggle.textContent=active?'Ⅱ Pause':'▶ Play'}
toggle.onclick=()=>{active=!active;label()};label();draw();new IntersectionObserver(e=>visible=e[0].isIntersecting).observe(canvas);requestAnimationFrame(tick)
})()
