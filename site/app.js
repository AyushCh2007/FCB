const header=document.querySelector('header');const $=s=>document.querySelector(s),nav=$('nav'),dlg=$('dialog'),btn=(t,f)=>'<button onclick="'+f+'">'+t+'</button>'
function toggleMenu(open){
  nav.classList.toggle('open',open)
  menu.setAttribute('aria-expanded',String(open))
}
menu.onclick=()=>toggleMenu(!nav.classList.contains('open'))
nav.onclick=()=>toggleMenu(false)
document.addEventListener('pointerdown',event=>{if(!nav.contains(event.target)&&!menu.contains(event.target))toggleMenu(false)})
document.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&nav.classList.contains('open')){toggleMenu(false);menu.focus()}
})
onhashchange=()=>[...nav.children].forEach(a=>a.classList.toggle('on',a.hash===location.hash))
onhashchange()
function pop(t,s){$('article').innerHTML='<h3>'+t+'</h3>'+s;if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
let feed=snapshot,online=false,activeFilter=0
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const source='https://www.fcbarcelona.com/en/football/first-team/'
const stamp=()=> (online?'Club feed':'Saved schedule')+' · '+new Date(feed.updated).toLocaleString()
const upcoming=()=>feed.games.filter(g=>(g.time||g.date+86400000)>Date.now())
const when=g=>g.time?new Date(g.time).toLocaleString(undefined,{dateStyle:'medium',timeStyle:'short'}):new Date(g.date).toLocaleDateString(undefined,{timeZone:'Europe/Madrid'})+' · TBC'
function tick(){let g=upcoming()[0],box=$('#matches');if(box.dataset.game!==String(g?.url)+stamp()){box.dataset.game=String(g?.url)+stamp();box.innerHTML='<div><small>NEXT MATCH</small><h3>'+esc(g?.league||'Awaiting schedule')+'</h3>'+esc(g?.venue||'')+'</div>'+(g?'<strong>'+esc(g.home)+'　vs　'+esc(g.away)+'</strong><div>'+when(g)+'<h3 id=timer></h3></div>':'')+btn('All matches ↗','fixtures()')+'<sub>'+stamp()+'</sub>'}if(g){let n=(g.time-Date.now())/1000;$('#timer').textContent=g.time?[n/86400,n/3600%24,n/60%60,n%60].map(v=>String(Math.floor(v)).padStart(2,'0')).join(' : '):'Time pending'}}
function fixtures(){pop('MATCH CENTER','<small>'+stamp()+'</small><p>Confirmed kickoffs in your local time. Provisional dates may change.</p>'+upcoming().map(g=>'<a class="game" href="'+esc(g.url)+'">'+esc(g.league)+' · '+when(g)+'<h3>'+esc(g.home)+' vs '+esc(g.away)+' ↗</h3>'+esc(g.venue)+'</a>').join('')+'<a href="'+source+'schedule">Official schedule ↗</a>　<a href="'+source+'results">Results ↗</a>')}
function portrait(p){let local=snapshot.squad.some(q=>q.photo===p.photo&&q.url===p.url);return '<img loading="lazy" alt="" src="'+esc(local?'photos/'+p.url.split('/').at(-2)+'.jpg':p.photo+'?width=470&height=470')+'" onerror="this.onerror=null;this.src=\'crest.svg\'">'}
function profile(i){let p=feed.squad[i];pop(esc(p.name),portrait(p)+'<h3>'+esc(p.num+' · '+p.role)+'</h3><a href="'+esc(p.url)+'">Official stats ↗</a>　'+btn('Next player →','profile('+(i+1)%feed.squad.length+')'))}
function filter(k=0){activeFilter=k;let list=['All','Forward','Midfielder','Defender','Goalkeeper'];filters.innerHTML=list.map((t,i)=>btn(t,'filter('+i+')')).join(' ')+' <a href="'+source+'players">Official squad ↗</a>';filters.children[k].className='active';window.renderPlayerDeck(feed.squad.flatMap((p,i)=>!k||p.role===list[k]?[{id:p.url,title:p.name,description:p.role,number:p.num,photo:snapshot.squad.some(q=>q.url===p.url&&q.photo===p.photo)?'photos/'+p.url.split('/').at(-2)+'.jpg':p.photo+'?width=470&height=470',index:i}]:[]),k)}
async function refresh(){try{let d=await (await fetch('./api/feed')).json();if(!d.games?.length||!d.squad?.length)throw Error();feed=d;online=true;filter(activeFilter);updateRoster()}catch{online=false}tick()}
tick();setInterval(tick,1000);if(location.protocol.startsWith('http')){refresh();setInterval(refresh,900000)}
const names=[],nums=[]
function updateRoster(){
  const starters=['Forward','Midfielder','Defender','Goalkeeper'].flatMap((role,i)=>feed.squad.filter(p=>p.role===role).slice(0,[3,3,4,1][i]))
  const pool=[...new Set([...starters,...feed.squad])]
  if(pool.length===names.length && pool.every((p,i)=>p.name===names[i] && (p.num||'–')===nums[i]))return
  names.splice(0,names.length,...pool.map(p=>p.name))
  nums.splice(0,nums.length,...pool.map(p=>p.num||'–'))
  document.dispatchEvent(new Event('barca:roster'))
}
updateRoster()

document.addEventListener('barca:save-view',({detail})=>{
  detail.filter=activeFilter
  detail.layout=document.querySelector('#players button[aria-pressed=true]')?.textContent.trim()
  detail.card=document.querySelector('.deck-stack .player-tile[tabindex="0"]:not([inert])')?.getAttribute('aria-label')?.replace('Open profile for ','')
})
filter([0,1,2,3,4].includes(window.barcaReload?.filter)?window.barcaReload.filter:0)
const titles=['History','Trophy room','Camp Nou','Legends'],data=[['1899|Joan Gamper and fellow football enthusiasts found the club in Barcelona.','1957|Camp Nou opens its doors.','1992|Koeman scores at Wembley to win Barça’s first European Cup.','2009|Guardiola’s team wins six trophies in a calendar year.','2015|Barça completes its second continental treble in Berlin.'],['European Cup|Five winning finals through 2015: 1992, 2006, 2009, 2011 and 2015.','La Liga|Barça won the inaugural Spanish league in 1929.','Copa del Rey|The first cup triumph came in 1910 against Español de Madrid.'],['The stands|Opened on 24 September 1957 in Les Corts, the ground replaced Les Corts stadium.','The pitch|A 105 × 68 metre playing surface sits at the heart of the stadium.','The museum|Opened in 1984, the museum traces the club through shirts, photographs and silverware.'],['Messi|672 competitive goals for Barça.','Xavi|The midfield conductor of Guardiola’s side.','Iniesta|His late strike at Stamford Bridge sent Barça to the 2009 final.','Ronaldinho|The Brazilian playmaker won the 2005 Ballon d’Or.']]
stories.innerHTML=titles.map((t,i)=>btn('<b>'+['1899','★','1957','10'][i]+'</b>'+t+'　↗','tourStory('+i+')')).join('')
function story(i,j=0){
  const entries=data[i].map(item=>item.split('|'))
  const tabs=document.createElement('div')
  tabs.className='story-tabs'
  tabs.setAttribute('role','tablist')
  tabs.setAttribute('aria-label',titles[i])
  const panel=document.createElement('div')
  panel.id='story-panel'
  panel.setAttribute('role','tabpanel')
  panel.tabIndex=0
  function select(index){
    const [label,description]=entries[index]
    buttons.forEach((button,k)=>{
      button.setAttribute('aria-selected',String(k===index))
      button.tabIndex=k===index?0:-1
    })
    panel.setAttribute('aria-labelledby',buttons[index].id)
    const heading=document.createElement('h4')
    const detail=document.createElement('p')
    heading.textContent=label
    detail.textContent=description
    panel.replaceChildren(heading,detail)
  }
  const buttons=entries.map(([label],index)=>{
    const button=document.createElement('button')
    button.textContent=label
    button.id='story-tab-'+index
    button.setAttribute('role','tab')
    button.setAttribute('aria-controls',panel.id)
    button.onclick=()=>select(index)
    button.onkeydown=event=>{
      const count=entries.length
      const next={ArrowLeft:(index+count-1)%count,ArrowRight:(index+1)%count,Home:0,End:count-1}[event.key]
      if(next===undefined)return
      event.preventDefault()
      select(next)
      buttons[next].focus()
    }
    return button
  })
  tabs.append(...buttons)
  select(j)
  pop(titles[i],'')
  dlg.querySelector('article').append(tabs,panel)
}
const badge=$('.brand img')
header.addEventListener('pointermove',e=>{if(!matchMedia('(prefers-reduced-motion: reduce)').matches)badge.style.transform='perspective(160px) rotateY('+(e.clientX/innerWidth-.5)*80+'deg) rotateX('+(38-e.clientY)/2+'deg)'})
header.onpointerleave=()=>badge.style.transform=''


