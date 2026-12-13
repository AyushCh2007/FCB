(() => {
  const studio=document.querySelector('#studio')
  const choices=document.querySelectorAll('[data-activity]')
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  const memoryKey='barca-fan-zone-v1'
  let stored={}
  try{stored=JSON.parse(localStorage.getItem(memoryKey))||{}}catch{}
  function persist(){try{localStorage.setItem(memoryKey,JSON.stringify(stored))}catch{}}
  const players=names
  const formationList=['4-3-3','4-4-2','3-5-2']
  let lineup=Array.isArray(stored.lineup)&&stored.lineup.length===11&&new Set(stored.lineup).size===11&&stored.lineup.every(n=>players.includes(n))?stored.lineup:[...players.slice(0,11)]
  let formation=formationList.includes(stored.formation)?stored.formation:'4-3-3'
  function positions(shape){
    return [...shape.split('-').reverse(),1].flatMap((count,row)=>Array.from({length:+count},(_,i)=>[(i+.5)*560/count+20,100+row*166]))
  }
  let spots=Array.isArray(stored.spots)&&stored.spots.length===11&&stored.spots.every(p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite))?stored.spots:positions(formation)
  let selected=0,activity='',frame=0,ctx
  const kits={Home:['#173d93','#a21b43','#ffda60'],Gold:['#bc873e','#dba956','#15203c'],Night:['#10172c','#252f47','#dce4ef']}
  let colour=Object.hasOwn(kits,stored.colour)?stored.colour:'Home'
  let printName=String(stored.printName??'BARÇA').slice(0,14),number=String(stored.number??'10').slice(0,2)
  const questions=[
    ['In which year was FC Barcelona founded?',['1899','1902','1910'],0,'Joan Gamper and fellow football enthusiasts founded the club in 1899.'],
    ['Which stadium hosted Barça’s first European Cup win?',['Camp Nou','Wembley','San Siro'],1,'The 1992 final against Sampdoria was played at Wembley.'],
    ['Who scored the winner in that 1992 final?',['Stoichkov','Guardiola','Koeman'],2,'Ronald Koeman scored with a free kick in extra time.'],
    ['Which district is home to Camp Nou?',['Eixample','Les Corts','Gràcia'],1,'Camp Nou opened in Les Corts in 1957.'],
    ['Which number did Messi wear in the 2011 Champions League final?',['10','19','30'],0,'Messi wore number 10 and scored against Manchester United.'],
    ['What does “Més que un club” mean?',['Always together','More than a club','Our home'],1,'The club motto is Catalan for “More than a club”.']
  ]
  let round=null
  function startRound(){
    const shuffled=[...questions]
    for(let i=shuffled.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[shuffled[i],shuffled[j]]=[shuffled[j],shuffled[i]]}
    round={questions:shuffled.slice(0,5),index:0,score:0,answer:null}
  }
  const el=id=>studio.querySelector('#'+id)
  function optionList(select,items){select.replaceChildren(...items.map((value,i)=>new Option(value,String(i))))}
  function saveBoard(){Object.assign(stored,{lineup,formation,spots});persist()}
  function saveKit(){Object.assign(stored,{colour,printName,number});persist()}
  function layout(title,body){
    studio.innerHTML='<div class="fan-work"><div class="fan-art"><canvas width="600" height="720" aria-label="'+title+' preview"></canvas></div><div class="fan-tools"><h3>'+title+'</h3>'+body+'<button class="fan-primary" id="download">Download PNG　↓</button></div></div>'
    ctx=studio.querySelector('canvas').getContext('2d')
    el('download').onclick=()=>{const a=document.createElement('a');a.download='barca-'+activity+'.png';a.href=ctx.canvas.toDataURL();a.click()}
  }
  function lettering(t,x,y,size,color='#fff',font='A,Arial',max=520){
    ctx.textAlign='center';ctx.fillStyle=color;ctx.font=size+'px '+font;ctx.fillText(t,x,y,max)
  }
  function shirtPath(x,y,scale){
    const path=new Path2D('M-44 -105 L-93 -84 -125 -25 -81 -3 -66 -30 -66 111 66 111 66 -30 81 -3 125 -25 93 -84 44 -105 Q0 -74 -44 -105Z')
    const out=new Path2D();out.addPath(path,new DOMMatrix().translate(x,y).scale(scale));return out
  }
  function drawBoard(){
    const gradient=ctx.createLinearGradient(0,0,600,720);gradient.addColorStop(0,'#124d46');gradient.addColorStop(1,'#092b31');ctx.fillStyle=gradient;ctx.fillRect(0,0,600,720)
    for(let i=0;i<8;i+=2){ctx.fillStyle='#ffffff05';ctx.fillRect(0,i*90,600,90)}
    ctx.strokeStyle='#a9f1cf65';ctx.lineWidth=2
    ctx.strokeRect(22,22,556,676);ctx.strokeRect(22,360,556,338)
    for(const y of [22,598])ctx.strokeRect(167,y,266,100)
    ctx.beginPath();ctx.arc(300,360,69,0,Math.PI*2);ctx.stroke()
    spots.forEach(([x,y],i)=>{
      if(i===selected){ctx.beginPath();ctx.arc(x,y,36,0,Math.PI*2);ctx.fillStyle='#ffdd5524';ctx.fill();ctx.strokeStyle='#ffdb59';ctx.stroke()}
      const path=shirtPath(x,y,.23);ctx.fillStyle='#264caa';ctx.fill(path);ctx.save();ctx.clip(path);ctx.fillStyle='#b91f49';ctx.fillRect(x-6,y-28,12,56);ctx.restore()
      lettering(nums[players.indexOf(lineup[i])]||'–',x,y+10,24,'#ffda62')
      lettering(lineup[i],x,y+47,17,'white','Arial',115)
    })
  }
  function syncSelection(){
    optionList(el('slot'),lineup.map((p,i)=>(i+1)+' · '+p))
    el('slot').selectedIndex=selected;el('pick').selectedIndex=players.indexOf(lineup[selected]);drawBoard()
  }
  function board(){
    layout('Dream XI','<p>Drag a shirt into position or choose a player to swap.</p><label>Formation<select id="form"></select></label><label>Lineup slot<select id="slot"></select></label><label>Player<select id="pick"></select></label>')
    optionList(el('form'),formationList);el('form').selectedIndex=formationList.indexOf(formation)
    optionList(el('pick'),players);syncSelection()
    document.fonts.ready.then(()=>{if(activity==='xi')drawBoard()})
    el('form').onchange=()=>{
      cancelAnimationFrame(frame);formation=formationList[el('form').selectedIndex]
      const from=spots.map(p=>[...p]),to=positions(formation),start=performance.now()
      function shift(time){const t=reduced.matches?1:Math.min(1,(time-start)/400),v=1-(1-t)**3;spots=from.map(([x,y],i)=>[x+(to[i][0]-x)*v,y+(to[i][1]-y)*v]);drawBoard();if(t<1)frame=requestAnimationFrame(shift);else saveBoard()}
      shift(start)
    }
    el('slot').onchange=()=>{selected=el('slot').selectedIndex;syncSelection()}
    el('pick').onchange=()=>{const next=players[el('pick').selectedIndex],old=lineup.indexOf(next);if(old>=0)lineup[old]=lineup[selected];lineup[selected]=next;syncSelection();saveBoard()}
    const c=ctx.canvas;let drag=null
    const point=e=>{const r=c.getBoundingClientRect();return [(e.clientX-r.left)*600/r.width,(e.clientY-r.top)*720/r.height]}
    c.onpointerdown=e=>{const [x,y]=point(e);const index=spots.findIndex(([a,b])=>Math.hypot(x-a,y-b)<39);if(index<0)return;cancelAnimationFrame(frame);selected=index;drag=e.pointerId;c.setPointerCapture(drag);syncSelection()}
    c.onpointermove=e=>{if(e.pointerId!==drag)return;const [x,y]=point(e);spots[selected]=[Math.min(548,Math.max(52,x)),Math.min(652,Math.max(49,y))];drawBoard()}
    c.onlostpointercapture=()=>{drag=null;saveBoard()}
  }
  function drawKit(){
    const [base,stripe,ink]=kits[colour]
    const bg=ctx.createRadialGradient(300,230,10,300,360,490);bg.addColorStop(0,'#344461');bg.addColorStop(1,'#0a1120');ctx.fillStyle=bg;ctx.fillRect(0,0,600,720)
    const shirt=shirtPath(300,346,2.12)
    ctx.save();ctx.shadowColor='#030611';ctx.shadowBlur=27;ctx.shadowOffsetY=15;ctx.fillStyle=base;ctx.fill(shirt);ctx.restore()
    ctx.save();ctx.clip(shirt);ctx.fillStyle=stripe;for(let x=0;x<600;x+=76)ctx.fillRect(x,0,38,720)
    const sheen=ctx.createLinearGradient(90,0,510,130);sheen.addColorStop(0,'#ffffff2c');sheen.addColorStop(.46,'#ffffff00');sheen.addColorStop(.81,'#040b292e');sheen.addColorStop(1,'#ffffff24');ctx.fillStyle=sheen;ctx.fillRect(0,0,600,720)
    ctx.strokeStyle=ink;ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(205,123);ctx.quadraticCurveTo(300,198,395,123);ctx.stroke();ctx.restore()
    lettering(printName.toUpperCase(),300,276,40,ink,'A,Arial',250);lettering(number,300,452,169,ink)
    lettering('FC BARCELONA',300,660,20,'#eed6a5')
  }
  document.addEventListener('barca:roster',()=>{
    // Keep the visitor's XI and replace only players who left the squad.
    const available=players.filter(name=>!lineup.includes(name))
    lineup=lineup.map(name=>players.includes(name)?name:available.shift())
    if(activity==='xi'){
      optionList(el('pick'),players)
      syncSelection()
    }
    saveBoard()
  })
  function kit(){
    layout('Kit studio','<p>Choose the colours and personalise the back of your shirt.</p><fieldset><legend>Colourway</legend><div id="swatches"></div></fieldset><label>Shirt name<input id="nick" maxlength="14"></label><label>Number<input id="num" inputmode="numeric" maxlength="2"></label>')
    ctx.canvas.style.touchAction='pan-y'
    el('nick').value=printName;el('num').value=number
    for(const [key,palette] of Object.entries(kits)){
      const button=document.createElement('button');button.textContent=key;button.style.setProperty('--swatch',palette[1]);button.setAttribute('aria-pressed',String(colour===key))
      button.onclick=()=>{colour=key;for(const b of el('swatches').children)b.setAttribute('aria-pressed',String(b===button));drawKit();saveKit()};el('swatches').append(button)
    }
    el('nick').oninput=e=>{printName=e.target.value;drawKit();saveKit()};el('num').oninput=e=>{number=e.target.value.replace(/\D/g,'').slice(0,2);e.target.value=number;drawKit();saveKit()};drawKit()
    document.fonts.ready.then(()=>{if(activity==='kit')drawKit()})
  }
  function quiz(){
    if(!round)startRound()
    const done=round.index===5
    studio.innerHTML='<div class="fan-trivia"><div class="quiz-score"><small>'+ (done?'FINAL SCORE':'SCORE')+'</small><strong>'+round.score+'<em>/5</em></strong><span>Personal best　'+(stored.best||0)+'/5</span></div><div class="quiz-play"></div></div>'
    const play=studio.querySelector('.quiz-play')
    if(done){play.innerHTML='<h3>'+ (round.score===5?'Perfect round.':'Full time.')+'</h3><p>You answered '+round.score+' of 5 correctly.</p><button class="fan-primary">Play again　↻</button>';play.querySelector('button').onclick=()=>{startRound();quiz()};return}
    const [prompt,answers,correct,fact]=round.questions[round.index]
    play.innerHTML='<small>QUESTION '+(round.index+1)+' OF 5</small><progress max="5" value="'+(round.index+1)+'"></progress><h3>'+prompt+'</h3><div class="answers"></div><div class="quiz-feedback" aria-live="polite"></div>'
    answers.forEach((answer,i)=>{
      const b=document.createElement('button');b.textContent=answer
      b.disabled=round.answer!==null
      if(b.disabled&&i===correct)b.className='right'
      if(b.disabled&&i===round.answer&&i!==correct)b.className='wrong'
      b.onclick=()=>{round.answer=i;if(i===correct)round.score++;quiz()}
      play.querySelector('.answers').append(b)
    })
    if(round.answer!==null){const result=play.querySelector('.quiz-feedback');result.innerHTML='<p><b>'+(round.answer===correct?'Correct.':'The answer is '+answers[correct]+'.')+'</b> '+fact+'</p><button class="fan-primary">'+(round.index===4?'See result':'Next question')+'　→</button>';result.querySelector('button').onclick=()=>{round.index++;round.answer=null;if(round.index===5){stored.best=Math.max(stored.best||0,round.score);persist()}quiz()};result.querySelector('button').focus({preventScroll:true})}
  }
  function switchTo(key){
    if(activity===key)return
    cancelAnimationFrame(frame);if(activity==='xi')saveBoard()
    activity=key
    choices.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.activity===key)))
    ;({xi:board,kit,quiz})[key]()
    if(!reduced.matches)studio.firstElementChild.animate([{opacity:.45,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:310,easing:'ease-out'})
  }
  choices.forEach(button=>button.onclick=()=>switchTo(button.dataset.activity))
  const resume=window.barcaReload?.fan
  if(resume?.order?.length===5 && resume.order.every(i=>Number.isInteger(i)&&questions[i]) && Number.isInteger(resume.index) && resume.index>=0 && resume.index<=5){
    round={questions:resume.order.map(i=>questions[i]),index:resume.index,score:Number(resume.score)||0,answer:resume.answer}
  }
  if(Number.isInteger(resume?.selected)&&resume.selected>=0&&resume.selected<11)selected=resume.selected
  document.addEventListener('barca:save-view',({detail})=>{
    detail.fan={activity,selected,order:round?.questions.map(q=>questions.indexOf(q)),index:round?.index,score:round?.score,answer:round?.answer}
  })
  switchTo(['xi','kit','quiz'].includes(resume?.activity)?resume.activity:'xi')
})()
