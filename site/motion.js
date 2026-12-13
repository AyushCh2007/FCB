if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.animate([{opacity:0,transform:'translateY(35px)',clipPath:'inset(0 0 100% 0)'},{opacity:1,transform:'none',clipPath:'inset(0)'}],{duration:750,easing:'cubic-bezier(.2,.8,.2,1)'});reveal.unobserve(e.target)}}))
document.querySelectorAll('h2,#stories button,#matches strong').forEach(el=>reveal.observe(el))
const stagger=()=>[...players.children].forEach((b,i)=>b.style.setProperty('--index',i%4))
new MutationObserver(stagger).observe(players,{childList:true});stagger()
}
