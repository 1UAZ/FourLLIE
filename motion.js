(()=>{
 const get=id=>document.getElementById(id),gain=get('gain'),study=get('study');
 let timer=null,tour=null,showMask=false,x=48,y=48,step=0;
 const stops=[[22,18],[74,22],[69,70],[33,77],[48,48]];
 function endGain(){clearInterval(timer);timer=null;get('playGain').textContent='Play sweep'}
 function endTour(){clearInterval(tour);tour=null;get('tour').textContent='Play probe tour'}
 function frame(){const n=Number(gain.value);get('gainFrame').src='motion/'+study.value+'-'+n+'.webp';get('percent').textContent=(5*n)+'%';for(const id of ['gainDot','phaseDot'])get(id).setAttribute('cx',98+10*n)}
 function probe(){const m=measurements[study.value],v=m.values[y*m.size+x];
 get('spatial').setAttribute('stroke-width',1+16*v);get('frequency').setAttribute('stroke-width',1+16*(1-v));
 get('weights').textContent='Spatial '+(100*v).toFixed(1)+'%   ·   Spatial–frequency '+(100*(1-v)).toFixed(1)+'%';
 get('location').textContent='Mask sample ('+x+', '+y+') · normalized weight '+v.toFixed(4);
 get('cross').style.left=(x+.5)/m.size*100+'%';get('cross').style.top=(y+.5)/m.size*100+'%';
 get('probeImage').src=showMask?'motion/'+study.value+'-mask.png':'assets/'+study.value+'_stage1.png';
 get('maskToggle').textContent=showMask?'Show photograph':'Show mask';get('maskToggle').setAttribute('aria-pressed',String(showMask))}
 get('playGain').onclick=()=>{if(timer){endGain();return}if(+gain.value===20)gain.value=0;frame();get('playGain').textContent='Pause sweep';timer=setInterval(()=>{gain.value=+gain.value+1;frame();if(+gain.value===20)endGain()},160)};
 gain.oninput=()=>{endGain();frame()};
 get('maskToggle').onclick=()=>{showMask=!showMask;probe()};
 const clamp=v=>Math.min(95,Math.max(0,v));
 get('probe').onclick=e=>{endTour();const r=e.currentTarget.getBoundingClientRect();x=clamp(Math.floor((e.clientX-r.left)*96/r.width));y=clamp(Math.floor((e.clientY-r.top)*96/r.height));probe()};
 get('probe').onkeydown=e=>{const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(d){e.preventDefault();endTour();x=clamp(x+d[0]);y=clamp(y+d[1]);probe()}};
 get('tour').onclick=()=>{if(tour){endTour();return}step=0;const next=()=>{[x,y]=stops[step++];probe();if(step===stops.length)endTour()};get('tour').textContent='Pause tour';tour=setInterval(next,1000);next()};
 study.onchange=()=>{endGain();endTour();frame();probe()};frame();probe()
})();
