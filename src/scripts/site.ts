
const fig=document.querySelector<HTMLElement>('figure')!,menu=document.querySelector<HTMLElement>('#menu')!,nav=document.querySelector<HTMLElement>('nav')!
if(fig){
fig.onpointerenter=e=>{if(e.pointerType==='mouse')fig.classList.add('over')}
fig.onpointerleave=()=>fig.classList.remove('over')
fig.onclick=()=>{fig.classList.remove('over');fig.setAttribute('aria-pressed',String(fig.getAttribute('aria-pressed')!=='true'))}
fig.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();fig.click()}}
}
function showMenu(open:boolean){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open))}
menu.onclick=()=>showMenu(!nav.classList.contains('open'))
document.addEventListener('click',e=>{if(!menu.contains(e.target as Node))showMenu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(nav.classList.contains('open'))menu.focus();showMenu(false);fig?.setAttribute('aria-pressed','false')}})

const theme=document.querySelector<HTMLElement>('#theme')!
function mode(light:boolean){document.body.classList.toggle('day',light);theme.setAttribute('aria-checked',String(light));document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')!.content=light?'#f8fafc':'#05070b'}
try{mode(localStorage.getItem('ms-theme')==='light')}catch{}
theme.onclick=()=>{mode(!document.body.classList.contains('day'));try{localStorage.setItem('ms-theme',document.body.classList.contains('day')?'light':'dark')}catch{}}
const tabs=[...document.querySelectorAll<HTMLButtonElement>('[role=tab]')]
function select(i:number){tabs.forEach((t,j)=>{t.setAttribute('aria-selected',String(i===j));t.tabIndex=i===j?0:-1;const panel=document.getElementById('p'+j)!;panel.inert=i!==j;panel.setAttribute('aria-hidden',String(i!==j))})}
tabs.forEach((t,i)=>{t.onclick=()=>select(i);t.onkeydown=e=>{let k=({ArrowLeft:i-1,ArrowRight:i+1,ArrowDown:i+1,ArrowUp:i-1,Home:0,End:tabs.length-1} as Record<string,number>)[e.key];if(typeof k==='number'){e.preventDefault();k=(k+tabs.length)%tabs.length;select(k);tabs[k].focus()}}})
document.querySelector('#copy')?.addEventListener('click',async()=>{let note=document.querySelector<HTMLElement>('.actions span')!,addr='mahdyarshk@gmail.com';try{await navigator.clipboard.writeText(addr);note.textContent='Copied'}catch{let r=document.createRange();r.setStart(document.querySelector<HTMLElement>('.actions a')!.firstChild!,0);r.setEnd(r.startContainer,addr.length);getSelection()?.removeAllRanges();getSelection()?.addRange(r);note.textContent='Email selected'}setTimeout(()=>note.textContent='',2200)})

if(!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window){
const observer=new IntersectionObserver(entries=>{
 for(const entry of entries)if(entry.isIntersecting){
  entry.target.classList.add('arrived');observer.unobserve(entry.target)
 }
},{rootMargin:'0px 0px -24px 0px'})
document.querySelectorAll('#work h2,.explore,#experience h2,.job,.reach,.actions,.foot').forEach(el=>observer.observe(el))
document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach(link=>link.addEventListener('click',()=>{
 const target=document.querySelector(link.hash==='#top'?'.intro':link.hash+' h2')
 if(target)target.animate([{color:'var(--ink)'},{color:'var(--blue)',offset:.65},{color:'var(--ink)'}],{duration:920,easing:'ease-in-out'})
}))
}
const requested=new URLSearchParams(location.search).get('project')
if(requested) tabs.forEach((_,i)=>{
 if(document.querySelector<HTMLAnchorElement>('#p'+i+' a')?.pathname==='/projects/'+requested+'/')select(i)
})

