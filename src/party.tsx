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
 const [pin,save]=useState(''),[people,set]=useState<any[]>([]),[busy,wait]=useState(false),[message,say]=useState(''),[result,display]=useState('')
 async function load(secret:string,code?:string){
 wait(true);say('');display('')
 if(code){
 const r=await request({pin:secret,code,action:'open'})
 if(r.error){say(r.error);wait(false);return}
 display((r.already?'Уже проверен. ':'')+'№ '+code+' · Кому — '+r.to+' · От кого — '+r.from)
 }
 const r=await request({pin:secret,action:'panel'})
 if(!r.people)say(r.error||'Обнови страницу')
 else{set(r.people);save(secret)}
 wait(false)
 }
 return <div className="panel"><LockKeyhole/><h2>Панель ведущего</h2>
 {!pin?<form onSubmit={e=>{e.preventDefault();load(String(new FormData(e.currentTarget).get('pin')))}}><p>Введи PIN ведущего</p><input type="password" aria-label="PIN ведущего" autoComplete="off" name="pin" inputMode="numeric" pattern="[0-9]{4}" required maxLength={4}/><button className="cta" disabled={busy}>Войти</button></form>:<>
 <p>В игре {people.filter(x=>x.status!=='Ожидание').length} из {people.length} · Принято {people.filter(x=>x.status==='Принят').length}</p>
 <form onSubmit={e=>{e.preventDefault();const f=e.currentTarget;load(pin,String(new FormData(f).get('code')));f.reset()}}>
 <input name="code" inputMode="numeric" pattern="[1-9][0-9]{3}" required maxLength={4} placeholder="0000" aria-label="Код подарка"/>
 <button className="cta" disabled={busy}>Проверить код</button></form>
 <p role="alert">{message}</p>
 {result&&<button className="pair" onClick={()=>display('')}>{result} · Скрыть</button>}
 <p>Вручай по имени на упаковке. Если нужна проверка, введи код с записки внутри. Не показывай экран другим.</p>
 {people.map(p=><div className="person" key={p.name}><strong>{p.name}</strong><span>{p.status}</span></div>)}
 <button className="update" disabled={busy} onClick={()=>load(pin)}><RefreshCw size={17}/> Обновить статусы</button>
 <button className="cta" onClick={close}>Выйти</button></>}
 {!pin&&<p role="alert">{message}</p>}</div>
}
export function Card({data,close}:{data:{recipient:string,ticket:number},close:()=>void}){
 return <><Gift size={36}/><p>Твой подарок получит</p><h2>{data.recipient}</h2>
 <div className="ticket">КОД ПОДАРКА<strong>{data.ticket}</strong>Напиши код на записке и положи её внутрь подарка.</div>
 <div className="reveal">На упаковке напиши имя получателя. Своё имя и личный PIN не указывай.</div>
 <button className="cta" onClick={close}>Скрыть и выйти</button></>
}
