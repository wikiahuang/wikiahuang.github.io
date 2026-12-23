const $=q=>document.querySelector(q);
const tasks=[
 ['Encounter',300,'A pedestrian approaches head-on or crosses the robot’s path. The robot can slow down or steer around them. Here, it waits briefly and passes behind the person.'],
 ['Bottleneck',129,'An oncoming pedestrian has priority in a narrow passage. The robot must stay clear of the marked passage until the pedestrian has fully exited.'],
 ['Group Navigation',200,'The robot must avoid entering the shared space between people in conversation or cutting through a queue. A shortcut can fail even when nobody is touched.'],
 ['Crowd Navigation',400,'The robot navigates among several groups of pedestrians along a single route. In this supermarket, the robot navigates past a queue, a handshake and shoppers browsing the aisles. All applicable passage and group rules still apply.']
];
const dialog=$('dialog');
tasks.forEach(([name,count,desc],i)=>{
 const b=document.createElement('button');
 b.innerHTML='<i aria-hidden="true">↗</i><b>'+name+'</b><span>'+count+' episodes</span>';
 b.onclick=()=>{
 $('#info').innerHTML='<div class="label">'+count+' episodes</div><h3 id="scenario-title">'+name+'</h3><img src="media/task'+i+'.jpg" alt="Overhead illustration of '+name+'"><p>'+desc+'</p><p class="note">'+(i===3?'Blue shows one possible route through the store.':'Blue marks the intended route. Red shows a violation. Dotted green marks pedestrian motion.')+'</p>';
 dialog.showModal()};
 $('#cards').append(b);
});
$('#close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
const domains=[...document.querySelectorAll('#domain button')];
function chart(){
 const scan=domains[1].getAttribute("aria-pressed")==='true',t=$('#metric').selectedIndex;
 const data=Object.entries(scan?scores.scan:scores.simulation);
 const max=Math.max(...data.flatMap(([,r])=>r.map(x=>+x[t])));
 const limit=Math.max(10,Math.ceil(max/10)*10);
 $('#bars').replaceChildren();
 for(const [name,r] of data){
 const a=r[0][t],b=r[1][t],gap=Math.round((b-a)*100)/100;
 const bar=document.createElement('div');bar.className='bar';
 bar.innerHTML=name+'<div>'+[a,b].map((v,k)=>'<u><b style="width:'+100*v/limit+'%"></b></u><span aria-label="'+(k?'After':'Before')+' SFT '+v+' percent">'+v+'%</span>').join('')+'</div><small>'+(gap>0?'+':'')+gap.toFixed(scan?1:2)+' pp</small>';
 $('#bars').append(bar)}
 $('#sample').textContent=(scan?[62,12,7,13,30]:['1,029',300,129,200,400])[t]+' episodes × '+(scan?'1 seed':'3 seeds')+' · Scale 0–'+limit+'% · pp = percentage points';
}
domains.forEach(b=>b.onclick=()=>{domains.forEach(x=>x.setAttribute('aria-pressed',x===b));chart()});
$('#metric').onchange=chart;chart();
const menu=$('#menu'),nav=$('nav');
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open);menu.textContent=open?'×':'☰'}
menu.onclick=()=>toggle(!nav.classList.contains('open'));nav.onclick=()=>toggle(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
const links=[...nav.children];
function mark(){
 const atEnd=scrollY+innerHeight>=document.documentElement.scrollHeight-2;
 const current=atEnd?links[links.length-1]:links.filter(l=>$(l.hash).getBoundingClientRect().top<150).pop();
 links.forEach(l=>l.classList.toggle('on',l===current));
}
addEventListener('scroll',mark,{passive:true});mark();

const copyBib=$('#copyBib'), bibtex=$('#bibtex'), copyLabel=copyBib.querySelector('span');
let resetCopy;
copyBib.hidden=false;
copyBib.onclick=async()=>{
  clearTimeout(resetCopy);
  try{
    await navigator.clipboard.writeText(bibtex.textContent);
    copyLabel.textContent='Copied';
  }catch{
    const selection=window.getSelection();
    selection.selectAllChildren(bibtex);
    copyLabel.textContent='Selected';
  }
  resetCopy=setTimeout(()=>{copyLabel.textContent='Copy'},2200);
};
