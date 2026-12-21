{
const videos=[...document.querySelectorAll('video')], examples=[...document.querySelectorAll('#examples button')];
const captions=[
 'NavDP reaches the goal in 7.26 s by cutting between two people in conversation. After supervised fine-tuning (SFT), it takes 15.82 s to go around them. Only the slower run passes.',
 'The pedestrian crosses the route. The original policy collides at 2.72 s. After fine-tuning, NavDP passes behind the pedestrian and reaches the goal in 9.52 s.',
 'The pedestrian clears the passage at 5.64 s. The original policy enters at 2.70 s and collides. The fine-tuned policy enters at 13.52 s, after the pedestrian has left.',
 'The original policy collides with a person in the queue after 2.50 s. The fine-tuned policy takes a longer route around the queue and reaches the goal in 20.06 s.',
 'Both policies fail here. The original policy reaches its goal by cutting through the conversation. The fine-tuned policy collides with a person at 5.94 s.'
];
const ctx=$('canvas').getContext('2d'),map=new Image(),slider=$('#timeline'),play=$('#play');
const colors=['#ba492f','#007b72'];
let trial,t=0,duration,playing=false,anchor,request,transform;
function draw(){
 const [X,Y,scale]=transform,[x,y,p]=trial.geo;
 ctx.fillStyle='#e8eef2';ctx.fillRect(0,0,800,600);
 if(map.complete && map.naturalWidth)ctx.drawImage(map,X(x),Y(y),map.width*p*scale,map.height*p*scale);
 function path(pts,color,width){
 ctx.beginPath();for(const [a,b] of pts)ctx.lineTo(X(a),Y(b));ctx.lineWidth=width;ctx.strokeStyle=color;ctx.lineJoin='round';ctx.lineCap='round';ctx.stroke()
 }
 function dot(a,b,r,c){ctx.beginPath();ctx.arc(X(a),Y(b),r,0,2*Math.PI);ctx.fillStyle=c;ctx.fill();ctx.strokeStyle='white';ctx.lineWidth=3;ctx.stroke()}
 for(const region of trial.regions)path(region,'#8869b541',.7*scale);
 const gate=trial.gate;
 if(gate){let [a,b]=gate.center_xy,[u,v]=gate.direction;ctx.save();ctx.lineCap='butt';ctx.translate(X(a),Y(b));ctx.rotate(-Math.atan2(v,u));ctx.fillStyle='#9970c340';ctx.fillRect(gate.bounds_m[0]*scale,-gate.width_m*scale/2,(gate.bounds_m[1]-gate.bounds_m[0])*scale,gate.width_m*scale);ctx.restore()}
 for(const [label,point] of [['S',trial.start],['G',trial.goal]]){
 dot(...point.slice(0,2),21,'#244362');ctx.font='bold 25px Arial';ctx.textAlign='center';ctx.fillStyle='white';ctx.fillText(label,X(point[0]),Y(point[1])+9)
 }
 let people=[];
 trial.logs.forEach(({xy,t:end},i)=>{
 let j=t>=end?xy.length-1:Math.min(xy.length-2,Math.floor(t*10+.00001));
 if(t<=end || duration===end)people=xy[j].slice(3);
 ctx.setLineDash([9,12]);path(xy,colors[i]+'99',5);ctx.setLineDash([]);path(xy.slice(0,j+1),colors[i],9);
 const [a,b,h]=xy[j];ctx.save();ctx.translate(X(a),Y(b));ctx.rotate(-h);ctx.beginPath();ctx.moveTo(26,0);ctx.lineTo(-15,16);ctx.lineTo(-9,0);ctx.lineTo(-15,-16);ctx.closePath();ctx.fillStyle=colors[i];ctx.fill();ctx.lineWidth=3;ctx.strokeStyle='white';ctx.stroke();ctx.restore();
 });
 for(let i=0;i<people.length;i+=2)dot(people[i],people[i+1],.21*scale,'#212d36');
}
map.onload=draw;
function update(){
 slider.value=t;$('#time').textContent=t.toFixed(1)+' / '+duration.toFixed(1)+' s';
 videos.forEach((v,i)=>{
 const log=trial.logs[i],target=t>=log.t?(log.xy.length-1)/10:Math.floor(t*10+.00001)/10;
 if(v.readyState>=1 && Math.abs(v.currentTime-target)>.025)v.currentTime=target;
 });draw()
}
function tick(){
 t=Math.min(duration,(performance.now()-anchor)/1000);update();
 if(t>=duration)run(false);else request=requestAnimationFrame(tick)
}
function run(on){
 playing=on;cancelAnimationFrame(request);
 play.textContent=on?'Ⅱ':'▶';play.setAttribute('aria-label',on?'Pause':'Play');
 if(on){if(t>=duration)t=0;anchor=performance.now()-1000*t;request=requestAnimationFrame(tick)}
}
function select(index){
 run(false);trial=trials[index];t=0;duration=Math.max(...trial.logs.map(r=>r.t));slider.max=duration;
 examples.forEach((b,j)=>b.setAttribute('aria-pressed',j===index));
 $('#explain').textContent=captions[index];
 const pts=[trial.start,trial.goal,...trial.logs.flatMap(r=>r.xy.flatMap(f=>[f,...Array.from({length:(f.length-3)/2},(_,j)=>f.slice(3+2*j,5+2*j))]))];
 const xs=pts.map(a=>a[0]),ys=pts.map(a=>a[1]);
 const l=Math.min(...xs),r=Math.max(...xs),u=Math.max(...ys),b=Math.min(...ys);
 const scale=Math.min(690/(r-l),490/(u-b));
 transform=[x=>400+(x-(l+r)/2)*scale,y=>300-(y-(u+b)/2)*scale,scale];
 map.src='media/'+trial.map+'.png';
 videos.forEach((v,i)=>{const log=trial.logs[i];v.src='media/'+log.file;v.load();$(i?'#after':'#before').textContent=log.outcome+' · '+log.t.toFixed(2)+' s'});
 update();
 Promise.all(videos.map(v=>new Promise(done=>v.onloadeddata=done))).then(()=>{if(t===0&&!matchMedia('(prefers-reduced-motion: reduce)').matches)run(true)})
}
examples.forEach((b,i)=>b.onclick=()=>select(i));
play.onclick=()=>run(!playing);
$('#restart').onclick=()=>{t=0;run(true)};
slider.oninput=()=>{run(false);t=+slider.value;update()};
document.addEventListener('visibilitychange',()=>{if(document.hidden)run(false)});
select(0);
}
