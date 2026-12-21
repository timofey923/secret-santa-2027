"use client"
import {useState,useEffect,useRef} from 'react'
import {Snow,Wheel,names} from './art'
import {Gift,CircleHelp,LockKeyhole,X,Snowflake,Volume2,VolumeX,UserRound,ChevronDown} from 'lucide-react'
import {Music,Flakes,Burst} from './holiday'
import {Host,Card,request,checkConnection} from './party'
export default function Page(){
 const [network,report]=useState('')
 useEffect(()=>{if(new URLSearchParams(location.search).has('check')){report('Проверяем связь…');checkConnection().then(report)}},[])
 const [card,store]=useState<any>(null),[person,who]=useState('')
 const [target,spin]=useState(-1),[mode,show]=useState(''),[error,fail]=useState(''),[busy,wait]=useState(false),[sound,toggle]=useState(true)
 const dialog=useRef<HTMLDialogElement>(null),audio=useRef<AudioContext|null>(null),epoch=useRef(0)
 function lock(){
 epoch.current++;store(null);spin(-1);show('');wait(false);who('');fail('')
 }
 function close(){if(mode==='result'||mode==='admin')lock();else{epoch.current++;show('');fail('');wait(false)}}
 useEffect(()=>{
 if(location.hash)history.replaceState(null,'',location.pathname)
 const hide=()=>{if(document.hidden)lock()}
 document.addEventListener('visibilitychange',hide);window.addEventListener('pagehide',lock)
 return()=>{document.removeEventListener('visibilitychange',hide);window.removeEventListener('pagehide',lock)}
 },[])
 useEffect(()=>{if(mode){dialog.current?.showModal();dialog.current?.scrollTo(0,0)}else dialog.current?.close()
 if(mode==='result'||mode==='admin'){const t=setTimeout(lock,mode==='result'?90000:600000);return()=>clearTimeout(t)}
 },[mode])
 function note(freq:number,delay:number){
 const a=audio.current;if(!a||!sound)return
 const o=a.createOscillator(),v=a.createGain(),t=a.currentTime+delay;o.frequency.value=freq;o.connect(v);v.connect(a.destination);v.gain.setValueAtTime(.055,t);v.gain.exponentialRampToValueAtTime(.0001,t+.55);o.start(t);o.stop(t+.6)
 }
 async function send(){
 const seq=++epoch.current
 let device:string
 try{
  const key='santa-device-v11'
  device=localStorage.getItem(key)||Array.from(crypto.getRandomValues(new Uint8Array(32)),n=>n.toString(16).padStart(2,'0')).join('')
  localStorage.setItem(key,device)
 }catch{fail('Открой сайт в обычном браузере и разреши хранение данных');return}
 try{if(sound){audio.current??=new AudioContext();audio.current.resume()}}catch{}
 wait(true);fail('')
 const data=await request({id:names.indexOf(person),device,action:'draw'})
 if(seq!==epoch.current)return
 if(data.error||!data.recipient){fail(data.error||'Открой ссылку заново');wait(false);return}
 show('')
 const fast=!data.fresh||window.matchMedia('(prefers-reduced-motion: reduce)').matches
 if(!fast){spin(names.indexOf(data.recipient));for(let i=0;i<32;i++)note(870+i*9,.045*i+.003*i*i)}
 setTimeout(()=>{if(seq!==epoch.current)return;[523,659,784,1047].forEach((f,i)=>note(f,i*.14));store(data);show('result');wait(false)},fast?0:5100)
 }
 return <><Snow/><Flakes/><header><div><Snowflake size={29}/> Семейный круг</div><nav><button disabled={busy||!!mode} onClick={()=>{lock();show('admin')}}><LockKeyhole size={16}/>Админ</button><button disabled={busy||!!mode} onClick={()=>show('help')}><CircleHelp size={20}/>Как играть</button><Music/><button title="Звуки колеса" aria-label="Звуки колеса" aria-pressed={sound} onClick={()=>toggle(!sound)}>{sound?<Volume2/>:<VolumeX/>}</button></nav></header>
 <main><section><small>✦　 НОВЫЙ ГОД 2027　 ✦</small><h1>Тайный<br/><i>Санта</i></h1>
 <p>Выбери своё имя, чтобы узнать, кому ты даришь подарок.</p>
 <div className="controls">
 <label><UserRound/><select aria-label="Твоё имя" value={person} disabled={busy} onChange={e=>{who(e.target.value);fail('')}}><option value="" disabled>Выбери своё имя</option>{names.map(n=><option key={n}>{n}</option>)}</select><ChevronDown/></label>
 <button className="cta" disabled={busy||!!mode} onClick={()=>{if(!person){fail('Сначала выбери своё имя');document.querySelector('select')?.focus();return}void send()}}><Gift/>{busy?target>=0?'Колесо крутится…':'Подождите…':'Крутить колесо'}</button>
 <aside style={{height:"auto",lineHeight:1.35}} aria-live="polite">{!mode&&error||network||<><LockKeyhole size={16}/>Повторный вход в этом браузере</>}</aside>
 </div></section>
 <div className="disc" key={person}><Wheel target={target}/></div></main>
 <footer>Создатель сайта — <strong>Тимофей</strong></footer><dialog ref={dialog} onCancel={e=>{e.preventDefault();close()}}><button className="close" disabled={busy} onClick={close} aria-label="Закрыть"><X/></button>
 {mode==='admin'?<Host close={lock}/>:mode==='help'?<><h2>Как играть</h2><p>Выбери своё имя и нажми «Крутить колесо». У каждого свой браузер. Перед прокруткой проверь имя.</p><p>Колесо покажет, кому ты даришь подарок, и номер от 1 до 11. На упаковке напиши только номер, без имён.</p><p>Незаметно положи подарок под ёлку. Ведущий введёт номер и увидит только имя получателя. Чтобы посмотреть задание снова, открой эту же ссылку в том же браузере и выбери своё имя. Результат не изменится.</p></>:mode==='result'?<><Burst/><Card data={card} close={lock}/></>:null}
 </dialog></>
}

