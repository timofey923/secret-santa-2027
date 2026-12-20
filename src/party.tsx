"use client"
import {useEffect,useState} from 'react'
import {Gift,LockKeyhole,PartyPopper} from 'lucide-react'
import {names} from './art'
async function request(payload:object){
 const r=await fetch('https://santa-family-27-snow84.balmywand2048.chatgpt.site/api/draw',{signal:AbortSignal.timeout(15000),method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)})
 const data=await r.json()
 if(data.error)throw Error(data.error)
 return data
}
export function Host(){
 const [admin,save]=useState(''),[count,set]=useState(0),[busy,wait]=useState(false),[message,say]=useState('')
 async function submit(e:React.FormEvent<HTMLFormElement>){
 e.preventDefault()
 const form=e.currentTarget,value=String(new FormData(form).get('entry')).trim()
 wait(true);say('')
 try{
 const result=await request(admin?{admin,code:value}:{admin:value})
 if(typeof result.count!=='number')throw Error('Не удалось проверить номер')
 set(result.count);form.reset()
 if(admin)say('№ '+value+(result.already?' уже открывали.':' принят! Получатель теперь видит своего Санту.'))
 else save(value)
 }catch(e){say(e instanceof Error?e.message:'Попробуй снова')}finally{wait(false)}
 }
 return <form key={admin?'numbers':'password'} onSubmit={submit}><LockKeyhole/><h2>{admin?'Финал игры':'Вход для админа'}</h2>
 {admin?<><p>Открыто {count} из 10 подарков</p><p>Введи номер с записки. Только получатель увидит имя дарителя. Отменить открытие нельзя.</p><input required name="entry" inputMode="numeric" pattern="[1-9][0-9]{3}" maxLength={4} autoFocus placeholder="0000" aria-label="Номер подарка"/></>:<><p>Введи PIN ведущего</p><input required type="password" inputMode="numeric" maxLength={4} pattern="[0-9]{4}" autoComplete="current-password" name="entry" aria-label="Пароль ведущего" autoFocus style={{fontSize:18,letterSpacing:2}}/></>}
 <button className="cta" disabled={busy}>{busy?'Проверяю…':admin?'Открыть поздравителя':'Войти'}</button><p aria-live="polite">{message}</p></form>
}
export function Card({data,close}:{data:{target:number,ticket:number,sender:number|null,token:string},close:()=>void}){
 const [sender,set]=useState(data.sender),[error,fail]=useState('')
 useEffect(()=>{
 if(sender!=null)return
 let live=true
 async function sync(){
 if(document.hidden)return
 try{const state=await request({token:data.token});if(live){set(state.sender);fail('')}}catch{if(live)fail('Не удалось обновить. Проверь связь или войди снова.')}
 }
 sync();const timer=setInterval(sync,5000);document.addEventListener('visibilitychange',sync)
 return()=>{live=false;clearInterval(timer);document.removeEventListener('visibilitychange',sync)}
 },[data.token,sender])
 return <><Gift size={36}/><p>Твой подарок получит</p><h2>{names[data.target]}</h2>
 <div className="ticket">НОМЕР ПОДАРКА<strong>№ {data.ticket}</strong>Напиши номер на записке и положи её в подарок. На упаковке укажи имя получателя.</div>
 <div className="reveal" aria-live="polite">{sender!=null?<><PartyPopper/>Твой Тайный Санта<h2>{names[sender]}</h2></>:error||'Когда ведущий введёт номер из твоего подарка, здесь появится имя твоего Санты.'}</div>
 <button className="cta" onClick={close}>Скрыть и выйти</button></>
}
