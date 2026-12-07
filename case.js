(function(){
  var mq=window.matchMedia('(max-width:1100px)'),lb=null;
  function close(){if(!lb)return;lb.remove();lb=null;document.body.style.overflow='';document.removeEventListener('keydown',esc)}
  function esc(e){if(e.key==='Escape')close()}
  function open(img){
    if(lb)return;
    lb=document.createElement('div');lb.className='lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.setAttribute('aria-label',img.alt||'Image');
    lb.innerHTML='<button class="lb__x" type="button" aria-label="Close">\u00d7</button><div class="lb__s"><img alt=""></div>';
    var big=lb.querySelector('img');big.src=img.currentSrc||img.src;big.alt=img.alt||'';
    lb.querySelector('.lb__x').addEventListener('click',close);
    document.body.appendChild(lb);document.body.style.overflow='hidden';
    document.addEventListener('keydown',esc);
  }
  document.addEventListener('click',function(e){
    var img=e.target.closest&&e.target.closest('.casepage>img,.xs>img');
    if(img&&mq.matches)open(img);
  });
})();
