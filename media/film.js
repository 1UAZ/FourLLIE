(()=>{
  const video=document.querySelector('#film video');
  let manualPause=false;
  let scrollPause=false;
  let inView=false;
  video.addEventListener('pause',()=>{
    if(!scrollPause) manualPause=true;
    scrollPause=false;
  });
  video.addEventListener('play',()=>{manualPause=false});
  function syncPlayback(){
    if(document.fullscreenElement) return;
    const rect=video.getBoundingClientRect();
    const visible=Math.min(innerHeight,rect.bottom)-Math.max(0,rect.top);
    const fraction=visible/Math.min(innerHeight,rect.height);
    // Separate thresholds avoid toggling while scrolling near the boundary.
    if(fraction<=0.1){
      inView=false;
      if(!video.paused){
        scrollPause=true;
        video.pause();
      }
    }else if(fraction>=0.5 && !inView && scrollY>0){
      inView=true;
      if(!manualPause && video.paused && !video.ended){
        video.play().catch(()=>{ /* Native controls remain available. */ });
      }
    }
  }
  window.addEventListener('scroll',syncPlayback,{passive:true});
  window.addEventListener('resize',syncPlayback);
  document.addEventListener('fullscreenchange',syncPlayback);
  const caption=document.createElement('p');
  caption.className='mobile-caption';
  video.after(caption);
  function updateCaption(){
    const current=narrationCues.find(([start,end])=>start<=video.currentTime&&video.currentTime<end);
    caption.textContent=current ? current[2] : '';
  }
  video.addEventListener('timeupdate',updateCaption);
  video.addEventListener('seeked',updateCaption);
  updateCaption();
  const button=document.getElementById('showChange');
  const panel=document.getElementById('changePanel');
  const sample=document.getElementById('changeStudy');
  const lab=document.getElementById('study');
  document.getElementById('ceiling').textContent=refinementCeiling+'+';
  function refresh(){
    const id=sample.value;
    const label=sample.selectedOptions[0].text;
    const sources=['assets/'+id+'_stage1.png','assets/'+id+'_result.png','media/'+id+'-difference.png'];
    panel.querySelectorAll('figure').forEach((figure,i)=>{
      const img=figure.querySelector('img');
      img.src=sources[i];
      img.alt=label+' — '+figure.querySelector('figcaption').textContent;
    });
  }
  button.addEventListener('click',()=>{
    panel.hidden=!panel.hidden;
    button.setAttribute('aria-expanded',String(!panel.hidden));
    button.textContent=panel.hidden?'Show heatmap':'Hide heatmap';
  });
  sample.addEventListener('change',()=>{
    lab.value=sample.value;
    lab.dispatchEvent(new Event('change'));
  });
  lab.addEventListener('change',()=>{sample.value=lab.value;refresh()});
  refresh();
})();
