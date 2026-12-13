let context,output,lowPass,loop,loading,muted=false,mode=false,visible=false,opened=0
const soundButton=document.querySelector('#sound')
const modeSound=document.querySelector('#matchSound')
const track=new URL('matchday.mp3',document.baseURI)
let decoded=false, ambient=false
function labels(){
  const on=!!context&&!muted&&context.state==='running'&&decoded&&(mode||ambient)
  soundButton.textContent='ıılıı　Sound '+(on?'on':'off')
  modeSound.textContent=on?'Mute crowd':'Enable crowd'
  for(const button of [soundButton,modeSound])button.setAttribute('aria-pressed',String(on))
}
function mix(){
  if(!output)return
  const now=context.currentTime
  const gain=muted||document.hidden?0:mode?(visible ? .09+.55*opened : 0):(ambient ? .12 : 0)
  output.gain.setTargetAtTime(gain,now,.22)
  lowPass.frequency.setTargetAtTime(mode?460+9300*opened:3100,now,.24)
}
async function start(){
  try{
    if(!context){
      context=new AudioContext()
      output=context.createGain();output.gain.value=0
      lowPass=context.createBiquadFilter();lowPass.type='lowpass';lowPass.Q.value=.65
      lowPass.connect(output);output.connect(context.destination)
      context.onstatechange=labels
    }
    const resume=context.resume()
    if(!loading)loading=(async()=>{
      const response=await fetch(track)
      if(!response.ok)throw Error('Crowd audio unavailable')
      const buffer=await context.decodeAudioData(await response.arrayBuffer())
      // Blend the tail into the beginning to avoid a hard seam between chants.
      const overlap=Math.floor(buffer.sampleRate*.32)
      for(let c=0;c<buffer.numberOfChannels;c++){const samples=buffer.getChannelData(c);for(let i=0;i<overlap;i++){
        const weight=i/overlap,pos=samples.length-overlap+i;samples[pos]=samples[pos]*(1-weight)+samples[i]*weight
      }}
      loop=context.createBufferSource();loop.buffer=buffer;loop.loop=true;loop.loopStart=overlap/buffer.sampleRate
      loop.connect(lowPass);loop.start();decoded=true
    })().catch(error=>{loading=null;throw error})
    await Promise.all([resume,loading]);mix()
  }catch{modeSound.textContent='Retry crowd audio';return}
  labels()
}
function toggle(){
  if(context?.state==='running'&&decoded&&!muted&&(mode||ambient)){muted=true;ambient=false;mix();labels()}
  else{muted=false;if(!mode)ambient=true;start()}
}
soundButton.onclick=toggle;modeSound.onclick=toggle
export function matchAudio(enabled,fromGesture=false){
  mode=enabled
  if(enabled&&fromGesture&&!muted)start()
  mix();labels()
}
export function crowdPosition(z,inView){
  const openness=Math.max(0,Math.min(1,(55-z)/20))
  const next=openness*openness*(3-2*openness)
  if(opened===next&&visible===inView)return
  opened=next;visible=inView;mix()
}
document.addEventListener('visibilitychange',mix)
