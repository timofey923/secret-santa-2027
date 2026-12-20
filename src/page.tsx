"use client"
import {useState,useEffect,useRef} from 'react'
import {Snow,Wheel,names} from './art'
import {Gift,CircleHelp,LockKeyhole,X,Snowflake,Volume2,VolumeX,UserRound,ChevronDown} from 'lucide-react'
import {Music,Flakes,Burst} from './holiday'
import {Host,Card,request} from './party'
export default function Page(){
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
 async function send(e:React.FormEvent<HTMLFormElement>){
 e.preventDefault();const pin=new FormData(e.currentTarget).get('pin'),seq=++epoch.current
 try{if(sound){audio.current??=new AudioContext();audio.current.resume()}}catch{}
 wait(true);fail('')
 const data=await request({id:names.indexOf(person),pin,action:'draw'})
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
 <button className="cta" disabled={busy||!!mode} onClick={()=>{if(!person){fail('Сначала выбери своё имя');document.querySelector('select')?.focus();return}fail('');show('pin')}}><Gift/>{busy?target>=0?'Колесо крутится…':'Подождите…':'Крутить колесо'}</button>
 <aside aria-live="polite">{!mode&&error||<><LockKeyhole size={16}/>Повторный вход по тому же PIN</>}</aside>
 </div></section>
 <div className="disc" key={person}><Wheel target={target}/></div></main>
 <footer>Создатель сайта — <strong>Тимофей</strong></footer><dialog ref={dialog} onCancel={e=>{e.preventDefault();close()}}><button className="close" disabled={busy} onClick={close} aria-label="Закрыть"><X/></button>
 {mode==='admin'?<Host close={lock}/>:mode==='help'?<><h2>Как играть</h2><p>Выбери своё имя и нажми «Крутить колесо». Придумай личный PIN из четырёх цифр и запомни его.</p><p>Колесо покажет, кому ты даришь подарок, и номер от 1 до 10. На упаковке напиши только номер, без имён и личного PIN.</p><p>Незаметно положи подарок под ёлку. Ведущий введёт номер и увидит только имя получателя. Чтобы посмотреть задание снова, выбери своё имя и введи прежний PIN. Результат не изменится.</p></>:mode==='result'?<><Burst/><Card data={card} close={lock}/></>:mode&&<form key={mode} onSubmit={send}><LockKeyhole size={32}/><h2>{person}</h2><p>Придумай личный PIN из 4 цифр. Уже играл? Введи прежний PIN.</p><input required aria-label="Личный PIN" type="password" autoComplete="off" name="pin" inputMode="numeric" pattern="[0-9]{4}" maxLength={4} placeholder="••••"/><p role="alert">{error}</p><button className="cta" disabled={busy}>{busy?'Подождите…':'Продолжить'}</button></form>}
 </dialog></>
}
