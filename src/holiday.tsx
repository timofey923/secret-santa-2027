import {useState,useRef} from 'react'
import {Music2} from 'lucide-react'
const sequence=(n:number)=>Array.from({length:n},(_,i)=>i)
export function Music(){
 const player=useRef<HTMLAudioElement>(null)
 const [playing,set]=useState(false),[err,error]=useState(false)
 return <><audio ref={player} src="./winter.mp3" preload="none" loop onPlay={()=>set(true)} onPause={()=>set(false)} onError={()=>error(true)}/>
 <button className="music" type="button" aria-pressed={playing} aria-label={playing?'Выключить музыку':'Включить музыку'} title={playing?'Выключить музыку':'Включить музыку'} onClick={async()=>{
 const p=player.current!
 if(!p.paused){p.pause();return}
 try{p.volume=.36;error(false);await p.play()}catch{set(false);error(true)}
 }}><Music2 size={20}/><span>Музыка</span>{playing&&<em><b/><b/><b/></em>}</button>{err&&<div className="musicError" role="status">Музыка не загрузилась</div>}</>
}
export function Flakes(){
 return <div className="flakes" aria-hidden>{sequence(58).map(i=><b key={i} style={{left:((i*37.18)%100)+'%',width:2+i%4,opacity:.22+(i%6)/12,animationDuration:10+i%13+'s',animationDelay:-i*2.39+'s'}}/>)}</div>
}
export function Burst(){
 return <div className="burst" aria-hidden>{sequence(44).map(i=><span key={i} style={{transform:'rotate('+(i*137.5)+'deg)'}}><b style={{background:['#ffda79','#ff6063','#62efe1','#fff'][i%4],animationDelay:(i%6)*.06+'s',animationDuration:(1.1+i%9*.1)+'s'}}/></span>)}</div>
}
