const openButton=document.getElementById('openButton');
const letterWrap=document.getElementById('letterWrap');
openButton.addEventListener('click',()=>{
  const opened=letterWrap.classList.toggle('open');
  letterWrap.setAttribute('aria-hidden',String(!opened));
  openButton.setAttribute('aria-expanded',String(opened));
  openButton.querySelector('.button-copy').textContent=opened?'Close your letter':'Open your letter';
  openButton.querySelector('.button-small').textContent=opened?'Every word is meant for you':'A message made just for you';
  if(opened){setTimeout(()=>letterWrap.scrollIntoView({behavior:'smooth',block:'start'}),120);burstHearts(18)}
});
function burstHearts(count=8){const layer=document.querySelector('.hearts');for(let i=0;i<count;i++){const h=document.createElement('span');h.className='floating-heart';h.textContent=['♥','♡','✧'][Math.floor(Math.random()*3)];h.style.left=Math.random()*100+'%';h.style.fontSize=(12+Math.random()*19)+'px';h.style.animationDuration=(5+Math.random()*5)+'s';layer.appendChild(h);setTimeout(()=>h.remove(),10500)}}
setInterval(()=>{if(Math.random()>.35)burstHearts(1)},1500);
