const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const shapes=[points,[],[]];
for(let i=0;i<points.length;i++){
 let t=i*2.39996,y=1-2*i/points.length,r=Math.sqrt(1-y*y);
 shapes[1].push([3*r*C(t),3*y,3*r*S(t)]);
 let x=(i%192)/191*6-3,z=(Math.floor(i/192)/144-.5)*4;
 shapes[2].push([x,.7*S(x*1.5+z)+.4*C(z*2),z])
}
let morph;
document.querySelectorAll('.switch button').forEach((b,i)=>b.onclick=()=>{
 document.querySelectorAll('.switch button').forEach(el=>el.setAttribute('aria-pressed',el===b));
 cancelAnimationFrame(morph);let start=performance.now(),from=points,to=shapes[i];a=[.38,.1,.65][i];
 function blend(t){let u=reduced?1:Math.min(1,(t-start)/620),f=u*u*(3-2*u);points=u===1?to:from.map((v,j)=>v.map((n,h)=>n+(to[j][h]-n)*f));draw();if(u<1)morph=requestAnimationFrame(blend)}
 morph=requestAnimationFrame(blend)
});
addEventListener('scroll',()=>document.body.style.setProperty('--progress',scrollY/(document.documentElement.scrollHeight-innerHeight)),{passive:true});
const modal=document.querySelector('dialog'),demo=document.querySelector('#demo');
let frame;modal.onclose=()=>cancelAnimationFrame(frame);
document.querySelectorAll('.try').forEach((b,i)=>b.onclick=()=>{
 demo.innerHTML='<div class="meta">Interactive example</div><h3>'+b.parentNode.querySelector('h3').textContent+'</h3>';
 if(!i){
 demo.innerHTML+='<p>Follow the vehicle IDs. The counter advances each time a simulated car crosses the green line.</p><canvas width="620" height="260"></canvas><output></output><button class="run">Start simulation</button> <button class="reset">Reset</button>';
 const c=demo.querySelector('canvas').getContext('2d'),out=demo.querySelector('output'),run=demo.querySelector('.run');let elapsed=0,active=false,prev=0;
 function paint(t){if(active){elapsed+=Math.min(60,t-prev);prev=t;frame=requestAnimationFrame(paint)}
 c.fillStyle='#202e38';c.fillRect(0,0,620,260);c.fillStyle='#72808a';for(let x=0;x<620;x+=52)for(let y of [87,174])c.fillRect(x,y,28,2);c.fillStyle='#66f6cc';c.fillRect(310,0,3,260);
 let count=0;for(let j=0;j<3;j++){let d=elapsed*(.11+j*.035)+j*86;count+=Math.floor((d+360)/720);let x=d%720-50,y=44+j*87;c.fillStyle=['#79b5ff','#f5c078','#b99aff'][j];c.fillRect(x-34,y-13,68,26);c.fillStyle='#172733';c.fillRect(x-17,y-10,32,20);c.strokeStyle='#72faca';c.strokeRect(x-40,y-18,80,36);c.fillStyle='#72faca';c.font='16px monospace';c.fillText('ID '+(j+1+3*Math.floor(d/720)),x-39,y-22)}out.textContent='Vehicles counted: '+count}
 run.onclick=()=>{active=!active;cancelAnimationFrame(frame);run.textContent=active?'Pause':'Resume';prev=performance.now();paint(prev)};
 demo.querySelector('.reset').onclick=()=>{active=false;elapsed=0;cancelAnimationFrame(frame);run.textContent='Start simulation';paint(0)};paint(0)
 }else if(i===1){
 demo.innerHTML+='<p>Compare skills with a sample role using exact keyword matches. This example runs locally in your browser.</p><label>Sample role<select><option>Computer vision engineer</option><option>Python developer</option><option>Frontend developer</option></select></label><label>Skills separated by commas<input value="Python, SQL, OpenCV, PyTorch"></label><output></output>';
 demo.oninput=()=>{let needs=[['Python','OpenCV','PyTorch','NumPy'],['Python','SQL','FastAPI','Git'],['React','TypeScript','CSS','Git']][demo.querySelector('select').selectedIndex],have=demo.querySelector('input').value.toLowerCase().split(',').map(t=>t.trim()),miss=needs.filter(t=>!have.includes(t.toLowerCase()));demo.querySelector('output').textContent=(4-miss.length)+' of 4 matched. '+(miss.length?'Missing: '+miss.join(', '):'All sample skills matched.')};demo.oninput()
 }else{
 demo.innerHTML+='<p>Pick a main ingredient to explore a sample recipe from a small offline collection.</p><label>Ingredient<select><option>Paneer</option><option>Chickpeas</option><option>Rice</option></select></label><output></output>';
 demo.oninput=()=>{let [name,method]=[['Paneer bhurji','Sauté chopped onion with cumin. Add tomato, turmeric and chilli. Stir in crumbled paneer, cook for two minutes and finish with coriander.'],['Chana chaat','Toss cooked chickpeas with cucumber, chopped onion and tomato. Add lime juice, chaat masala and fresh coriander.'],['Lemon rice','Toast mustard seeds, curry leaves and peanuts in oil. Add turmeric and freshly cooked rice. Mix well and finish with lemon juice.']][demo.querySelector('select').selectedIndex];demo.querySelector('output').innerHTML=name+'<p>'+method+'</p>'};demo.oninput()
 }modal.showModal()
})
