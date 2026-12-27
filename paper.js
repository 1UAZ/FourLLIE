(()=>{
 const $=id=>document.getElementById(id);
 const texts=['FourLLIE adjusts the amplitude of each frequency while preserving the original phase.','A mask from the brightened image blends spatial and spatial–frequency features before the decoder restores detail.'];
 function stage(k){document.querySelectorAll('.archpath button').forEach((b,i)=>b.setAttribute('aria-pressed',String(k===i)));$('archText').textContent=texts[k];$('archPic').src='assets/coffee_'+(k?'result':'stage1')+'.png';$('archCap').textContent=k?'Stage two · enhanced output':'Stage one · inverse transform';$('archSide').src=k?'motion/coffee-mask.png':'assets/coffee_input.png';$('sideCap').textContent=k?'Measured fusion mask':'Dark input';$('archJump').href=k?'#fusion':'#amplitude';$('archJump').textContent=k?'Inspect fusion weights →':'Explore amplitude correction →'}
 document.querySelectorAll('.archpath button').forEach((b,i)=>b.onclick=()=>stage(i));stage(0);
 const panels=['localPanel','benchPanel'];function show(k){panels.forEach((id,i)=>{$(id).hidden=i!==k;$(id+'Button').setAttribute('aria-pressed',String(i===k))})}
 panels.forEach((id,i)=>$(id+'Button').onclick=()=>show(i));show(0);
 const data={
 'MIRNet':[[22.11,.7942,.1448],[22.52,.8997,.0568],[19.98,.6085,.2154],[17.10,.5022,.2170]],
 'SNR-Aware':[[21.48,.8478,.0740],[24.13,.9269,.0318],[20.67,.5910,.1923],[17.54,.4822,.0982]],
 'FourLLIE':[[22.34,.8468,.0511],[24.65,.9192,.0389],[21.30,.6220,.1719],[17.82,.5036,.2150]]};
 function table(){const k=Number($('metric').value);$('numbers').innerHTML=Object.entries(data).map(([name,cols])=>'<tr><th scope="row">'+name+'</th>'+cols.map(row=>'<td>'+row[k].toFixed(k?4:2)+'</td>').join('')+'</tr>').join('')}
 $('metric').onchange=table;table();
})();
