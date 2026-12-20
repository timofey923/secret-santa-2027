const seq=(n:number)=>Array.from({length:n},(_,i)=>i)
const r=(i:number)=>Math.abs(Math.sin(i*133.45+5)*9283)%1
export function Snow(){
return <><svg className="sky" width="100%" height="100%" aria-hidden>
<defs><path id="spark" d="M0 -12Q1 -1 8 0Q1 1 0 12Q-1 1 -8 0Q-1 -1 0 -12" fill="#ffe2a2"/></defs>
{seq(240).map(i=><svg key={i} x={r(i)*100+'%'} y={r(i+255)*100+'%'} overflow="visible" width="1" height="1" opacity={0.28+r(i+55)*.7}>{i%15?<circle r={.5+r(i+6)*1.6} fill="white"/>:<use href="#spark" transform={'scale('+(0.4+r(i)) +')'}/>}</svg>)}</svg>
<svg className="woods" viewBox="0 0 1500 390" preserveAspectRatio="none" aria-hidden>
<defs>
<g id="fir">{seq(7).map(i=>{
 const x=9+i*4,y=16+i*13
 return <g key={i}><path fill="currentColor" d={`M0 ${y-16-i*2}Q ${x*.6} ${y-4} ${x} ${y+4}l-9 -2 2 4 -${x-7} -3 -${x-7} 3 2 -4 -9 2 Q -${x*.4} ${y-7} 0 ${y-16-i*2}`}/><path fill="#d0eeff" opacity=".75" d={`M0 ${y-17-i*2} Q ${x*.5} ${y-8} ${x} ${y}l-${x*.65} -4 1 3 -${x*.35+1} -3 -${x*.48} 5 1 -4 -${x*.52+1} 3Z`}/></g>
})}</g>
<radialGradient id="glow"><stop stopColor="#ffcd69" stopOpacity=".8"/><stop offset="1" stopColor="#ffb546" stopOpacity="0"/></radialGradient>
<g id="house"><path fill="#493349" d="M-45 0V-49L-12-81 19-48H60V0Z"/><path fill="#865054" d="M-45 0V-49L-12-81 19-48V0Z"/><path fill="#345073" d="M-12-81H33L67-46H19Z"/><path stroke="#e4f6ff" strokeWidth="9" strokeLinejoin="round" strokeLinecap="round" fill="none" d="M-51-45L-12-84H33L67-47H21L-12-84"/>
{[-30,1,39].map(x=><g key={x} transform={'translate('+x+' -26)'}><circle r="30" fill="url(#glow)"/><rect x="-7" y="-10" width="14" height="20" fill="#ffe789"/><path d="M0-10V10M-7 0H7" stroke="#844735" strokeWidth="2"/></g>)}</g>
</defs>
{['#376798','#214974','#102f57'].map((c,k)=><g key={k} color={c}>{seq(94).map(i=>{
 const x=i*17-30,y=300+k*38-110*Math.pow(Math.abs(x-750)/750,4)+25*Math.sin(i/9+k*2),h=(38+r(i+k*35)*89+k*17)
 return <use key={i} href="#fir" transform={`translate(${x} ${y-h}) scale(${h/95})`}/>
})}<path d={`M0 ${165+k*40}Q750 ${383+k*43} 1500 ${168+k*38}V400H0Z`} fill={['#7fa6ce','#9abde0','#c6def6'][k]}/></g>)}
<use href="#house" transform="translate(270 323) scale(.8)"/><use href="#house" transform="translate(173 333) scale(1.3)"/><use href="#house" transform="translate(1295 324)"/>
<path fill="#e1f1ff" d="M0 316Q145 292 405 352T965 355Q1300 281 1500 335V400H0Z"/>
<path fill="#a5c8ec" d="M0 345Q320 310 699 390H0M850 390Q1300 310 1500 350V390"/>
{[30,91,345,1160,1380,1450,1510].map((x,i)=><use key={x} href="#fir" color="#0b2949" transform={`translate(${x} ${360-[345,210,120,100,170,295,390][i]}) scale(${[345,210,120,100,170,295,390][i]/95})`}/>)}
</svg></>}
export const names=['Тимофей','Елена','Анастасия','Александр','Ангелина','Наташа (бабуля)','Юля','Марат','Дима','Андрей','Эльвина']
export function Wheel({target}:{target:number}){
const step=360/names.length
const dx=226*Math.sin(Math.PI/names.length),dy=-226*Math.cos(Math.PI/names.length)
return <svg className="wheel" viewBox="-270 -283 540 553" aria-label="Колесо сюрпризов">
<defs>
<linearGradient id="gold" x2="0" y2="1">{['#fff2a1','#c58332','#ffda7e','#a3531a','#ffdf89'].map((c,i)=><stop key={i} offset={i/4} stopColor={c}/>)}</linearGradient>
<radialGradient id="shade"><stop stopColor="#000" stopOpacity=".4"/><stop offset=".55" stopColor="#fff" stopOpacity=".04"/><stop offset="1" stopColor="#310a12" stopOpacity=".26"/></radialGradient>
<radialGradient id="lamp"><stop stopColor="#fff"/><stop offset=".31" stopColor="#fff8b6"/><stop offset=".36" stopColor="#ffbf42" stopOpacity=".8"/><stop offset="1" stopColor="#ffad28" stopOpacity="0"/></radialGradient></defs>
<circle r="259" fill="url(#gold)"/><circle r="251" fill="#6a2520" stroke="#ffdfa1" strokeWidth="2"/>
<g style={{transform:'rotate('+(target<0?0:2160-step*target)+'deg)',transition:'transform 5s cubic-bezier(.12,.62,.11,1)'}}>
{names.map((n,i)=><g key={n} transform={'rotate('+i*step+')'}><path d={`M0 0L-${dx} ${dy}A226 226 0 0 1 ${dx} ${dy}Z`} fill={i===names.length-1?"#334f91":i%2?'#007363':'#cf283a'} stroke="#ffcf82" strokeWidth="2"/>
<text transform="rotate(-90)" x="136" y="6" textAnchor="middle" fill="#fff9dc" fontSize={i===5?14:19} fontWeight="bold">{n}</text><text y="-202" textAnchor="middle" fill="#ffdb8d" fontSize="18">✦</text></g>)}
<circle r="225" fill="url(#shade)" stroke="url(#gold)" strokeWidth="7"/>
</g>
{seq(40).map(i=><circle key={i} transform={'rotate('+i*9+')'} style={{animationDelay:(-i*.115)+"s"}} className="twinkle" cy="-239" r="16" fill="url(#lamp)"/>)}
<circle r="59" fill="url(#gold)"/><circle r="52" fill="#941f2f" stroke="#ffebae" strokeWidth="2"/>
<g stroke="#ffdb82" strokeWidth="6" strokeLinejoin="round" fill="#e63c39"><path d="M-25 0V28H25V0M0-10C-36-46-36-8 0-10C36-46 36-8 0-10Z"/><path d="M-30-10H30V2H-30ZM0-10V28"/></g>
<path d="M-22-251A23 23 0 1 1 22-251L0-206Z" fill="#ee4135" stroke="url(#gold)" strokeWidth="6"/><circle cy="-258" r="8" fill="#ffe29a"/>
</svg>}
