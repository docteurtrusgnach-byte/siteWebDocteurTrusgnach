{
  const d=document.getElementById('lb'),fig=document.getElementById('lbfig'),cap=document.getElementById('lbcap');
  const im=document.createElement('img'); im.decoding='async'; if(fig) fig.insertBefore(im,cap);
  if(d&&typeof d.showModal==='function'){
    document.querySelectorAll('a.zoom').forEach(a=>a.addEventListener('click',e=>{
      e.preventDefault();
      const src=a.querySelector('img');
      im.src=a.getAttribute('href'); im.alt=src?src.alt:'';
      const fc=a.parentElement.querySelector('figcaption'); cap.textContent=fc?fc.textContent:'';
      d.showModal();
    }));
    d.addEventListener('click',e=>{ if(e.target!==im) d.close(); });
  }
}
