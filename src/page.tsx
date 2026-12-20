"use client"
import {useState,useEffect,useRef} from 'react'
import {Snow,Wheel} from './art'
import {Gift,CircleHelp,LockKeyhole,X,Snowflake,Volume2,VolumeX,Mail} from 'lucide-react'
import {Music,Flakes,Burst} from './holiday'
import {Host,Card,request} from './party'
export default function Page(){
 const [card,store]=useState<any>(null),[person,who]=useState(''),[invite,key]=useState(''),[login,known]=useState(false)
 const [target,spin]=useState(-1),[mode,show]=useState(''),[error,fail]=useState(''),[busy,wait]=useState(false),[sound,toggle]=useState(true)
 const dialog=useRef<HTMLDialogElement>(null),audio=useRef<AudioContext|null>(null),epoch=useRef(0)
 function lock(){
 epoch.current++;store(null);spin(-1);show('');wait(false);who('');key('');known(false);fail('')
 }
 function close(){if(mode==='result'||mode==='admin')lock();else{epoch.current++;show('');fail('');wait(false)}}
 async function enter(value:string){
 const raw=value.trim().split('#').pop()||''
 const host=raw.startsWith('host=')
 const token=raw.replace(/^(invite|host)=/,'')
 if(!/^[A-Za-z0-9_-]{24}$/.test(token)){fail('Вставь личную ссылку целиком.');return}
 if(host){key(token);show('admin');return}
 const seq=++epoch.current
 wait(true);fail('')
 const r=await request({invite:token,action:'check'})
 if(seq!==epoch.current)return
 wait(false)
 if(!r.name){fail(r.error||'Ссылка не действует');return}
 key(token);who(r.name);known(r.registered);show('')
 }
 useEffect(()=>{
 const open=()=>{if(location.hash){const value=location.hash;history.replaceState(null,'',location.pathname);lock();enter(value)}}
 const hide=()=>{if(document.hidden)lock()}
 open();window.addEventListener('hashchange',open);document.addEventListener('visibilitychange',hide);window.addEventListener('pagehide',lock)
 return()=>{window.removeEventListener('hashchange',open);document.removeEventListener('visibilitychange',hide);window.removeEventListener('pagehide',lock)}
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
 const data=await request({invite,pin,action:login?'login':'join'})
 if(seq!==epoch.current)return
 if(data.error||!data.recipient){fail(data.error||'Открой ссылку заново');wait(false);return}
 show('')
 const fast=login||window.matchMedia('(prefers-reduced-motion: reduce)').matches
 if(!fast){spin(crypto.getRandomValues(new Uint8Array(1))[0]%10);for(let i=0;i<32;i++)note(870+i*9,.045*i+.003*i*i)}
 setTimeout(()=>{if(seq!==epoch.current)return;[523,659,784,1047].forEach((f,i)=>note(f,i*.14));store(data);show('result');wait(false)},fast?0:5100)
 }
 return <><Snow/><Flakes/><header><div><Snowflake size={29}/> Семейный круг</div><nav><button disabled={busy||!!mode} onClick={()=>show('help')}><CircleHelp size={20}/>Как играть</button><Music/><button title="Звуки колеса" aria-label="Звуки колеса" aria-pressed={sound} onClick={()=>toggle(!sound)}>{sound?<Volume2/>:<VolumeX/>}</button></nav></header>
 <main><section><small>✦　 НОВЫЙ ГОД 2027　 ✦</small><h1>Тайный<br/><i>Санта</i></h1>
 <p>{person?'Приглашение для тебя, '+person+'. Убедись, что никто не смотрит на экран.':'Открой личную ссылку от ведущего. Она нужна и для первого входа, и для повторного.'}</p>
 <div className="controls">
 <button className="cta" disabled={busy||!!mode} onClick={()=>{fail('');show(person?login?'login':'join':'link')}}>{person?<Gift/>:<Mail/>}{busy?target>=0?'Колесо крутится…':'Подождите…':person?login?'Мой подарок':'Крутить колесо':'Ввести приглашение'}</button>
 <aside aria-live="polite">{!mode&&error||<><LockKeyhole size={16}/>Личная жеребьёвка</>}</aside>
 {person&&<button className="leave" disabled={busy} onClick={lock}>Выйти</button>}</div></section>
 <div className="disc" key={person}><Wheel target={target}/></div></main>
 <footer>Создатель сайта — <strong>Тимофей</strong></footer><dialog ref={dialog} onCancel={e=>{e.preventDefault();close()}}><button className="close" disabled={busy} onClick={close} aria-label="Закрыть"><X/></button>
 {mode==='admin'?<Host invite={invite} close={lock}/>:mode==='help'?<><h2>Как играть</h2><p>Открой личную ссылку от ведущего. Не пересылай её. Проверь своё имя и задай игровой PIN.</p><p>Запомни получателя и положи номер с сайта внутрь подарка. Не подписывайся.</p><p>Чтобы вернуться, открой то же приглашение и введи PIN. Номер из полученного подарка сообщи ведущему лично.</p></>:mode==='link'?<form onSubmit={e=>{e.preventDefault();enter(String(new FormData(e.currentTarget).get('url')))}}><h2>Приглашение</h2><p>Вставь ссылку от ведущего</p><input name="url" aria-label="Личная ссылка" type="password" className="manual" autoComplete="off" required/><p role="alert">{error}</p><button className="cta" disabled={busy}>Продолжить</button></form>:mode==='result'?<><Burst/><Card data={card} close={lock}/></>:mode&&<form key={mode} onSubmit={send}><LockKeyhole size={32}/><h2>{person}</h2><p>{mode==='join'?'Придумай PIN из 4 цифр. Запомни его и сохрани ссылку от ведущего.':'Введи свой PIN, чтобы увидеть результат.'}</p><input required aria-label="PIN" type="password" autoComplete="off" name="pin" inputMode="numeric" pattern="[0-9]{4}" maxLength={4} placeholder="••••"/><p role="alert">{error}</p><button className="cta" disabled={busy}>{busy?'Подождите…':mode==='join'?'Начать вращение':'Показать результат'}</button></form>}
 </dialog></>
}
