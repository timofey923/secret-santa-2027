import {useState} from 'react'
import {LockKeyhole,RefreshCw,Gift} from 'lucide-react'
export async function request(data:object){
 try{
 const r=await fetch('https://santa-family-27-snow84.balmywand2048.chatgpt.site/api/draw',{signal:AbortSignal.timeout(15000),method:'POST',headers:{'Content-Type':'application/json'},cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',body:JSON.stringify(data)})
 const payload=await r.json()
 if(!r.ok||!payload||typeof payload!=='object')throw Error()
 return payload
 }catch{return {error:'Нет связи. Проверь интернет и повтори попытку.'}}
}
export function Host({close}:{close:()=>void}){
 const [pin,save]=useState(''),[counts,set]=useState({drawn:0,checked:0,total:10}),[busy,wait]=useState(false),[message,say]=useState(''),[result,display]=useState('')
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
 <input name="code" inputMode="numeric" pattern="([1-9]|10|[1-9][0-9]{3})" required maxLength={4} placeholder="№ 1–10" aria-label="Номер подарка" autoComplete="off"/>
 <button className="cta" disabled={busy}>Кому вручить?</button></form>
 <p role="alert">{message}</p>
 {result&&<button className="pair" onClick={()=>display('')}>{result} · Скрыть</button>}
 <p>Введи номер с упаковки. Появится только имя получателя. Старые четырёхзначные номера тоже работают.</p>
 <button className="update" disabled={busy} onClick={()=>load(pin)}><RefreshCw size={17}/> Обновить счётчик</button>
 <button className="cta" onClick={close}>Выйти</button></>}
 {!pin&&<p role="alert">{message}</p>}</div>
}
export function Card({data,close}:{data:{recipient:string,ticket:number},close:()=>void}){
 return <><Gift size={36}/><p>Твой подарок получит</p><h2>{data.recipient}</h2>
 <div className="ticket">НОМЕР ПОДАРКА<strong>{data.ticket}</strong>Напиши на упаковке только этот номер.</div>
 <div className="reveal">Оба имени и личный PIN оставь в секрете. Незаметно положи подарок под ёлку.</div>
 <button className="cta" onClick={close}>Скрыть и выйти</button></>
}
