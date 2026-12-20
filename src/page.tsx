"use client"
import {useState,useEffect,useRef} from 'react'
import {Snow,Wheel,names} from './art'
import {Gift,CircleHelp,Users,ChevronDown,UserRound,LockKeyhole,X,Snowflake,Volume2,VolumeX} from 'lucide-react'
import {Music,Flakes,Burst} from "./holiday"
import {Host,Card} from './party'
export default function Page(){
 const [card,store]=useState<any>(null)
 const [ids,set]=useState<number[]>([]),[id,choose]=useState(-1),[target,spin]=useState(-1),[mode,show]=useState(''),[error,fail]=useState(''),[busy,wait]=useState(false),[sound,toggle]=useState(true),[offline,down]=useState(false)
 const dialog=useRef<HTMLDialogElement>(null),audio=useRef<AudioContext|null>(null)
 async function refresh(){try{const data=await (await fetch('https://santa-family-27-snow84.balmywand2048.chatgpt.site/api/draw',{signal:AbortSignal.timeout(15000),cache:'no-store'})).json();if(!Array.isArray(data.ids))throw Error();set(data.ids);down(false);return data.ids as number[]}catch{down(true)}}
 useEffect(()=>{refresh();window.addEventListener('focus',refresh);return()=>window.removeEventListener('focus',refresh)},[])
 useEffect(()=>{if(mode)dialog.current?.showModal();else dialog.current?.close()},[mode])
 function note(freq:number,delay:number){
 const a=audio.current;if(!a||!sound)return
 const o=a.createOscillator(),v=a.createGain(),t=a.currentTime+delay;o.frequency.value=freq;o.connect(v);v.connect(a.destination);v.gain.setValueAtTime(.055,t);v.gain.exponentialRampToValueAtTime(.0001,t+.55);o.start(t);o.stop(t+.6)
 }
 async function start(){
 if(id<0){document.querySelector('select')?.focus();fail('Сначала выбери своё имя');return}
 wait(true);fail('');const list=await refresh();wait(false);if(list)show(list.includes(id)?'login':'join')
 }
 async function send(e:React.FormEvent<HTMLFormElement>){
 e.preventDefault();const pin=new FormData(e.currentTarget).get('pin')
 try{if(sound){audio.current??=new AudioContext();audio.current.resume()}}catch{}
 wait(true);fail('')
 try{
 const data=await (await fetch('https://santa-family-27-snow84.balmywand2048.chatgpt.site/api/draw',{signal:AbortSignal.timeout(15000),method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id,pin,join:mode==='join'})})).json()
 if(data.error||!names[data.target]){fail(data.error||'Повтори попытку');wait(false);return}
 store(data);show('');refresh()
 const fast=mode==='login'||window.matchMedia('(prefers-reduced-motion: reduce)').matches
 if(!fast){spin(data.target);for(let i=0;i<32;i++)note(870+i*9,.045*i+.003*i*i)}
 setTimeout(()=>{[523,659,784,1047].forEach((f,i)=>note(f,i*.14));spin(data.target);show('result');wait(false)},fast?0:5100)
 }catch{fail('Связь прервалась. Закрой окно и выбери своё имя снова. Если PIN уже сохранён, введи его для входа.');wait(false)}
 }
 function close(){if(busy)return;if(mode==='result'){store(null);spin(-1);choose(-1)}fail('');show('')}
 const login=ids.includes(id)
 return <><Snow/><Flakes/><header><div><Snowflake size={29}/> Семейный круг</div><nav><button disabled={busy} onClick={()=>{fail('');show('admin')}}><LockKeyhole size={17}/>Админ</button><button disabled={busy} onClick={()=>show('help')}><CircleHelp size={20}/>Как играть</button><Music/><button title="Звуки колеса" aria-label="Звуки колеса" aria-pressed={sound} onClick={()=>toggle(!sound)}>{sound?<Volume2/>:<VolumeX/>}</button></nav></header>
 <main><section><small>✦　 НОВЫЙ ГОД 2027　 ✦</small><h1>Тайный<br/><i>Санта</i></h1>
 <p>Крути колесо, чтобы узнать имя получателя и секретный номер подарка.</p>
 <div className="controls"><label><UserRound/><select aria-label="Твоё имя" value={id} disabled={busy} onChange={e=>{choose(+e.target.value);fail('')}}><option value="-1" disabled>Выбери своё имя</option>{names.map((n,i)=><option key={i} value={i}>{n}{ids.includes(i)?' · Войти':''}</option>)}</select><ChevronDown/></label>
 <button className="cta" disabled={busy} onClick={start}><Gift/>{busy?target>=0?'Колесо крутится…':'Подождите…':login?'Мой подарок':'Крутить колесо'}</button>
 {!mode&&<aside aria-live="polite">{offline?'Нет связи с сервером. Попробуй ещё раз.':error||<><Users size={18}/>{ids.length} из 10 уже крутили колесо</>}</aside>}</div></section>
 <div className="disc" key={id}><Wheel target={target}/></div></main>
 <footer>Создатель сайта — <strong>Тимофей</strong></footer><dialog ref={dialog} onCancel={e=>{e.preventDefault();close()}}><button className="close" disabled={busy} onClick={close} aria-label="Закрыть"><X/></button>
 {mode==='admin'?<Host/>:mode==='help'?<><h2>Как играть</h2><p>Выбери своё имя, придумай PIN из четырёх цифр и крути колесо. Запомни PIN для повторного входа.</p><p>Подпиши подарок именем получателя. Внутрь положи записку с номером подарка с сайта. PIN оставь в тайне.</p><p>В финале передай ведущему номер из полученного подарка. Открой «Мой подарок» со своим PIN, чтобы узнать, кто тебя поздравил.</p></>:mode==='result'?<><Burst/><Card data={card} close={close}/></>:mode&&<form key={mode} onSubmit={send}><LockKeyhole size={32}/><h2>{names[id]}</h2><p>{mode==='join'?'Придумай PIN из 4 цифр. Запомни его, чтобы снова увидеть результат.':'Введи свой PIN, чтобы увидеть результат.'}</p><input required autoFocus aria-label="PIN" type="password" autoComplete="off" name="pin" inputMode="numeric" pattern="[0-9]{4}" maxLength={4} placeholder="••••"/><p role="alert">{error}</p><button className="cta" disabled={busy}>{busy?'Подождите…':mode==='join'?'Начать вращение':'Показать результат'}</button></form>}
 </dialog></>
}
