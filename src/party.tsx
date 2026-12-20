import {useState} from 'react'
import {Copy,LockKeyhole,RefreshCw,Gift} from 'lucide-react'
export async function request(data:object){
 try{
 const r=await fetch('https://santa-family-27-snow84.balmywand2048.chatgpt.site/api/draw',{signal:AbortSignal.timeout(15000),method:'POST',headers:{'Content-Type':'application/json'},cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',body:JSON.stringify(data)})
 const payload=await r.json()
 if(!r.ok||!payload||typeof payload!=='object')throw Error()
 return payload
 }catch{return {error:'Нет связи. Проверь интернет и снова открой личную ссылку.'}}
}
export function Host({invite,close}:{invite:string,close:()=>void}){
 const [pin,save]=useState(''),[people,set]=useState<any[]>([]),[busy,wait]=useState(false),[message,say]=useState(''),[result,display]=useState(''),[copy,mark]=useState(''),[manual,manualCopy]=useState('')
 async function load(secret:string,code?:string){
 wait(true);say('');display('')
 if(code){
 const r=await request({invite,pin:secret,code,action:'open'})
 if(r.error){say(r.error);wait(false);return}
 display((r.already?'Уже принят. ':'')+r.from+' → '+r.to)
 }
 const r=await request({invite,pin:secret,action:'panel'})
 if(!r.people)say(r.error||'Обнови страницу')
 else{set(r.people);save(secret)}
 wait(false)
 }
 async function share(p:any){
 const url='https://timofey923.github.io/secret-santa-2027/#invite='+p.invite
 manualCopy('');mark('')
 try{await navigator.clipboard.writeText(url);mark(p.name)}catch{manualCopy(url)}
 }
 return <div className="panel"><LockKeyhole/><h2>Панель ведущего</h2>
 {!pin?<form onSubmit={e=>{e.preventDefault();load(String(new FormData(e.currentTarget).get('pin')))}}><p>Введи PIN ведущего</p><input type="password" aria-label="PIN ведущего" autoComplete="off" name="pin" inputMode="numeric" pattern="[0-9]{4}" required maxLength={4}/><button className="cta" disabled={busy}>Войти</button></form>:<>
 <p>В игре {people.filter(x=>x.status!=='Ожидание').length} из {people.length} · Принято {people.filter(x=>x.status==='Принят').length}</p>
 <form onSubmit={e=>{e.preventDefault();const f=e.currentTarget;load(pin,String(new FormData(f).get('code')));f.reset()}}>
 <input name="code" inputMode="numeric" pattern="[1-9][0-9]{3}" required maxLength={4} placeholder="№" aria-label="Номер с записки"/>
 <button className="cta" disabled={busy}>Проверить и отметить подарок</button></form>
 {result&&<button className="pair" onClick={()=>display('')}>{result} · Скрыть</button>}
 <p>Пару видишь только ты. Отправь каждому его ссылку в личном сообщении.</p>
 {manual&&<input className="manual" value={manual} readOnly onFocus={e=>e.target.select()} aria-label="Личная ссылка"/>}
 {people.map(p=><button className="person" key={p.name} onClick={()=>share(p)}><strong>{p.name}</strong><span>{copy===p.name?'Скопировано':p.status}</span><Copy size={17}/></button>)}
 <button className="update" disabled={busy} onClick={()=>load(pin)}><RefreshCw size={17}/> Обновить статусы</button>
 <button className="cta" onClick={close}>Выйти</button></>}
 <p role="alert">{message}</p></div>
}
export function Card({data,close}:{data:{recipient:string,ticket:number},close:()=>void}){
 return <><Gift size={36}/><p>Твой подарок получит</p><h2>{data.recipient}</h2>
 <div className="ticket">НОМЕР ПОДАРКА<strong>№ {data.ticket}</strong>Положи записку с номером внутрь. На упаковке напиши только имя получателя.</div>
 <div className="reveal">Не показывай этот экран другим. Когда получишь свой подарок, передай номер из него ведущему лично.</div>
 <button className="cta" onClick={close}>Скрыть и выйти</button></>
}
