const el=id=>document.getElementById(id);
const names={coffee:'Coffee',astronaut:'Astronaut',chelsea:'Chelsea'};
const path=(n,t)=>'assets/'+n+'_'+t+'.png';
function buttons(id,items,action){
 const box=el(id);
 items.forEach(([key,label],i)=>{const b=document.createElement('button');b.textContent=label;box.append(b);
 b.onclick=()=>{for(const x of box.children)x.setAttribute('aria-pressed',String(x===b));action(key)};
 if(!i)b.click();});
}
const findings={coffee:'8.42 → 21.21 dB. The rim and spoon emerge from the shadows.',astronaut:'7.12 → 19.18 dB. The face and folds of the suit become visible.',chelsea:'8.46 → 23.98 dB. Fine strands of fur stand out around the eyes.'};
buttons('samples',Object.entries(names),name=>{el('plates').replaceChildren();for(const [tag,label] of [['input','Dark input'],['result','FourLLIE'],['ref','Reference']]){
 const f=document.createElement('figure'),box=document.createElement('div'),img=new Image(),c=document.createElement('figcaption');
 img.src=path(name,tag);img.alt=names[name]+' — '+label;c.textContent=label;box.append(img);f.append(box,c);el('plates').append(f);}
 el('finding').textContent='RGB PSNR · '+findings[name];});
el('zoom').onchange=e=>el('plates').classList.toggle('inspect',e.target.checked);
el('wipe').oninput=e=>{el('dark').style.clipPath='inset(0 '+(100-e.target.value)+'% 0 0)';el('seam').style.left=e.target.value+'%';};
function mix(){const a=el('amp').value,b=el('phase').value;el('ampimg').src=path(a,'amp');el('phaseimg').src=path(b,'phase');el('mix').src='assets/mix_'+a+'_'+b+'.png';el('mixcaption').textContent=a===b?'Matching components recover the grayscale original.':'The contours follow the phase of '+names[b]+'.';}
for(const id of ['amp','phase']){for(const [k,v] of Object.entries(names))el(id).add(new Option(v,k));el(id).onchange=mix;}
el('phase').value='chelsea';mix();
