import {useState} from 'react'
import {LockKeyhole,RefreshCw,Gift} from 'lucide-react'
const direct='https://santa-family-27-snow84.balmywand2048.chatgpt.site/api/draw'
const reserve='https://ihioktjirdgmqmifjsbj.supabase.co/functions/v1/family-draw'
const publicKey='sb_publishable_6QGEBAXIj6u-4WnlERR0mw_Z8E8QeTi'
let preferBackup=false
async function post(url:string,body:string,ms:number,simple=false){
 const controller=new AbortController()
 const timer=setTimeout(()=>controller.abort(),ms)
 try{
  const r=await fetch(url,{signal:controller.signal,method:'POST',headers:url===reserve?{'Content-Type':'application/json',apikey:publicKey}:{'Content-Type':simple?'text/plain':'application/json'},cache:'no-store',credentials:'omit',referrerPolicy:'origin',body})
  if(!r.ok)throw Error('HTTP '+r.status)
  const payload=await r.json()
  if(!payload||typeof payload!=='object'||!('ready' in payload||'error' in payload||'recipient' in payload||'total' in payload||'to' in payload))throw Error('invalid')
  return payload
 }finally{clearTimeout(timer)}
}
export async function request(data:{action:string,[key:string]:unknown}){
 const body=JSON.stringify(data)
 const endpoints=data.action==='draw'?(preferBackup?[reserve,direct]:[direct,reserve]):[direct]
 for(const url of endpoints){
  try{
   const result=await post(url,body,url===reserve?14500:endpoints.length===1?15000:5000,url===direct)
   if(data.action==='draw')preferBackup=url===reserve
   return result
  }catch{}
 }
 return {error:'Не удалось связаться с игрой. Оставь этот браузер открытым, смени Wi-Fi на мобильную сеть или наоборот и повтори.'}
}
export async function checkConnection(){
 const probe=JSON.stringify({action:'check'})
 const test=async(url:string)=>{try{return (await post(url,probe,url===direct?5000:14000,url===direct)).ready===true}catch{return false}}
 const [main,backup]=await Promise.all([test(direct),test(reserve)])
 preferBackup=!main&&backup
 if(main&&backup)return 'Игра на связи · Оба подключения работают'
 if(backup)return 'Игра на связи через запасной сервер'
 if(main)return 'Основной сервер доступен'
 return 'Нет связи с игрой. Попробуй другую сеть.'
}
export function Host({close}:{close:()=>void}){
 const [pin,save]=useState(''),[counts,set]=useState({drawn:0,checked:0,total:11}),[busy,wait]=useState(false),[message,say]=useState(''),[result,display]=useState('')
 async function load(secret:string,code?:string){
 wait(true);say('');display('')
 if(code){
 const r=await request({pin:secret,code,action:'open'})
 if(r.error){say(r.error);wait(false);return}
 display((r.already?'Уже проверен. ':'')+'№ '+code+' · Кому — '+r.to)
 }
 const r=await request({pin:secret,action:'panel'})
 if(!r.total)say(r.error||'Обнови страницу')
 else{set(r);save(secret)}
 wait(false)
 }
 return <div className="panel"><LockKeyhole/><h2>Панель ведущего</h2>
 {!pin?<form onSubmit={e=>{e.preventDefault();load(String(new FormData(e.currentTarget).get('pin')))}}><p>Введи PIN ведущего</p><input type="password" aria-label="PIN ведущего" autoComplete="off" name="pin" inputMode="numeric" pattern="[0-9]{4}" required maxLength={4}/><button className="cta" disabled={busy}>Войти</button></form>:<>
 <p>В игре {counts.drawn} из {counts.total} · Проверено {counts.checked}</p>
 <form onSubmit={e=>{e.preventDefault();const f=e.currentTarget;load(pin,String(new FormData(f).get('code')));f.reset()}}>
 <input name="code" inputMode="numeric" pattern="([1-9]|1[01])" required maxLength={2} placeholder="№ 1–11" aria-label="Номер подарка" autoComplete="off"/>
 <button className="cta" disabled={busy}>Кому вручить?</button></form>
 <p role="alert">{message}</p>
 {result&&<button className="pair" onClick={()=>display('')}>{result} · Скрыть</button>}
 <p>Введи номер с упаковки. Появится только имя получателя.</p>
 <button className="update" disabled={busy} onClick={()=>load(pin)}><RefreshCw size={17}/> Обновить счётчик</button>
 <button className="cta" onClick={close}>Выйти</button></>}
 {!pin&&<p role="alert">{message}</p>}</div>
}
export function Card({data,close}:{data:{recipient:string,ticket:number},close:()=>void}){
 return <><Gift size={36}/><p>Твой подарок получит</p><h2>{data.recipient}</h2>
 <div className="ticket">НОМЕР ПОДАРКА<strong>{data.ticket}</strong>Напиши на упаковке только этот номер.</div>
 <div className="reveal">Не указывай имена. Незаметно положи подарок под ёлку.</div>
 <button className="cta" onClick={close}>Скрыть и выйти</button></>
}


