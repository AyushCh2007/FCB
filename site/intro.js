(() => {
  const reload = performance.getEntriesByType('navigation')[0]?.type === 'reload'
  const storageKey = 'barca:reload-position:v1'
  let previous
  try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey))
    if (reload && saved?.url === location.href) previous = saved
  } catch {}

  const sections = [...document.querySelectorAll('main > section, footer')]
  function remember() {
    const section = sections.filter(node => node.getBoundingClientRect().top <= 1).at(-1)
    const state = {
      url: location.href,
      section: section?.id || (section?.matches('footer') ? 'footer' : 'hero'),
      offset: section ? -section.getBoundingClientRect().top : scrollY,
      y: scrollY
    }
    document.dispatchEvent(new CustomEvent('barca:save-view', {detail: state}))
    try { sessionStorage.setItem(storageKey, JSON.stringify(state)) } catch {}
  }
  window.addEventListener('pagehide', remember)
  document.addEventListener('visibilitychange', () => { if(document.hidden) remember() })
  window.barcaReload = previous
  const home = previous ? previous.section === 'hero' : ['', '#hero', '#home'].includes(location.hash)
  if (previous) {
    const target = previous.section === 'footer' ? document.querySelector('footer') : document.getElementById(previous.section)
    let interrupted = false
    const stop = () => { interrupted = true }
    const events = ['wheel','touchstart','pointerdown','keydown']
    events.forEach(event => window.addEventListener(event,stop,{passive:true}))
    function restore() {
      if(interrupted)return
      const top = home ? previous.y : target ? scrollY + target.getBoundingClientRect().top + previous.offset : previous.y
      window.scrollTo({top,behavior:'instant'})
    }
    window.addEventListener('pageshow', async event => {
      if(event.persisted)return
      restore()
      await document.fonts.ready
      requestAnimationFrame(() => requestAnimationFrame(() => {
        restore()
        events.forEach(type=>window.removeEventListener(type,stop))
      }))
    },{once:true})
  }

  const overlay = document.getElementById('welcome')
  const reduce = matchMedia('(prefers-reduced-motion: reduce)')
  let timer
  function finish(){
    clearTimeout(timer)
    if(overlay.open)overlay.close()
    document.documentElement.classList.remove('intro-open')
  }
  function play(){
    if(overlay.open)return
    overlay.showModal()
    document.documentElement.classList.add('intro-open')
    timer=setTimeout(finish,reduce.matches?900:2350)
  }
  overlay.addEventListener('cancel',finish)
  document.getElementById('skipIntro').onclick=finish
  document.getElementById('replayIntro').onclick=play
  window.addEventListener('pagehide',finish)
  function loadCrest(){
    const script=document.createElement('script')
    script.src='emblem.js'
    script.onerror=()=>{document.querySelector('#hero .controls').hidden=true}
    script.onload=()=>{
      for(const button of document.querySelectorAll('#hero .controls button'))button.disabled=false
    }
    document.body.append(script)
  }
  if(home && !reduce.matches && performance.getEntriesByType('navigation')[0]?.type !== 'back_forward'){
    overlay.addEventListener('close',loadCrest,{once:true})
    play()
  }else if(home)loadCrest()
  else window.addEventListener('pageshow',()=>{
    // Deep links and restored tours don't need a second WebGL context yet.
    const observer=new IntersectionObserver(([entry])=>{
      if(!entry.isIntersecting)return
      observer.disconnect()
      loadCrest()
    },{rootMargin:'160px'})
    observer.observe(document.querySelector('#hero'))
  },{once:true})
})()
