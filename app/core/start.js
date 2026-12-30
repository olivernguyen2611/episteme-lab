const el=document.querySelector('.lab3')
let viewer,started=false
const io=new IntersectionObserver(async entries=>{
 const active=entries.at(-1).isIntersecting
 if(active&&!started){started=true;viewer=await window.LabEngine.mount(el,el.dataset.spec)}
 viewer?.pause(!active)
})
io.observe(el)
window.addEventListener('pagehide',e=>{if(!e.persisted){io.disconnect();viewer?.dispose()}})
if(location.hash==='#viewer')window.addEventListener('load',()=>el.scrollIntoView({block:'start'}),{once:true})
