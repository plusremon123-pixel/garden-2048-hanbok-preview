import {initial,advance,transition,valid,CAP,GOAL} from "./engine.mjs"
const params=new URLSearchParams(location.search), finish=params.has("final")
const en=(params.get("lang")||navigator.language).split("-")[0]!=="ko"
const t=(ko,enText)=>en?enText:ko
const $=s=>document.querySelector(s)
const interval=30000, key="hanbok.bundle.preview.1"
const grid=$("#grid"),supply=$("#supply"),dlg=$("dialog"),wear=$("#wear")
let s=initial(Date.now(),finish), selected=-1,drag=null,timeout
const art=n=>"../festival/s"+n+".png"
const levels=[1,2,3,4]
const dyed=$(".couple").cloneNode(true)
dyed.classList.add("dyed")
dyed.ariaHidden="true"
$(".couple").after(dyed)
const icon=n=>'<img draggable="false" alt="Lv. '+n+'" src="'+art(n)+'">'
const motion=()=>!matchMedia("(prefers-reduced-motion: reduce)").matches
const name=t("색동 보따리","Saekdong Bundle"),dress=t("여름 모시","Summer Ramie")
document.documentElement.lang=t("ko","en")
document.title=$("#name").textContent=name
$("#dress").textContent=dress
$("#info").ariaLabel=t("놀이 방법","How to play")
$("#close").ariaLabel=t("닫기","Close")
$("#back").ariaLabel=t("공방","Workshop")
$("#preview").textContent=t("체험 · 30초","Demo · 30s")
$("#skip").href="?lang="+t("ko","en")+(finish?"":"&final=1")
$("#skip").textContent=finish?t("체험으로","Resume"):t("마지막 한 땀 ›","Final stitch ›")
$("#language").textContent=t("English","한국어")
$("#language").href="?lang="+t("en","ko")+(finish?"&final=1":"")
$("#recipe").innerHTML=levels.map(icon).join("")
function message(txt){
  clearTimeout(timeout)
  $("#toast").textContent=txt
  timeout=setTimeout(()=>$("#toast").textContent="",1800)
}
function read(){
  const raw=localStorage.getItem(key)
  if(!raw)return initial(Date.now())
  const data=JSON.parse(raw)
  if(!valid(data))throw Error()
  return data
}
let writable=true
function load(){
  if(finish)return
  try{s=advance(read(),Date.now(),interval)}
  catch{writable=false;message(t("저장할 수 없는 체험","Session only"))}
}
function tick(){
 const now=Date.now()
 s=advance(s,now,interval)
 const wait=Math.ceil(Math.max(0,Math.min(interval,s.at+interval-now))/1000)
 $("#timer").innerHTML=s.stock===CAP?"MAX":"00:"+String(wait).padStart(2,"0")+"<small>+10</small>"
 $("#stock").textContent=s.stock
 supply.ariaLabel=name+" · "+s.stock
 supply.disabled=!s.stock
}
function render(){
 const complete=s.progress===GOAL
 grid.replaceChildren()
 s.slots.forEach((n,i)=>{
  const b=document.createElement("button")
  b.dataset.idx=i
  b.ariaLabel=n?"Lv. "+n:t("빈칸","Empty")
  if(n)b.innerHTML=icon(n)
  b.disabled=complete
  grid.append(b)
 })
 $("#progress").textContent=s.progress+" / "+GOAL
 $("#seam").innerHTML=Array.from({length:GOAL},(_,i)=>'<i class="'+(i<s.progress?"done":"")+'"></i>').join("")
 for(const el of [supply,$("#timer"),$("#recipe")])el.hidden=complete
 wear.hidden=!complete
 wear.textContent=s.wear?t("착용 중  ✓","Equipped  ✓"):t("입어 보기","Try on")
 dyed.style.clipPath="inset("+((1-s.progress/GOAL)*100)+"% 0 0)"
 dyed.style.filter=complete&&s.wear?"drop-shadow(0 0 8px #ffd432)":""
 if(complete){
   grid.replaceChildren()
   const prize=document.createElement("div")
   prize.className="finished"
   prize.innerHTML=s.wear?$(".couple").innerHTML:'<img src="saekdong.png" alt="">'
   grid.append(prize)
 }
 selected=-1;tick()
}
function pulse(el){
 if(motion())el.animate([{transform:"scale(.7)"},{transform:"scale(1.14)"},{transform:"scale(1)"}],{duration:310})
}
function fly(n,start,end,ms=260){
 if(!motion())return
 const el=new Image()
 el.src=art(n);el.className="fly"
 const w=Math.min(64,end.width)
 Object.assign(el.style,{top:start.y+start.height/2-w/2+"px",left:start.x+start.width/2-w/2+"px",width:w+"px",height:w+"px"})
 document.body.append(el)
 const x=end.x+end.width/2-start.x-start.width/2,y=end.y+end.height/2-start.y-start.height/2
 const anim=el.animate([{transform:"scale(.75)"},{transform:"translate("+x/2+"px,"+(y/2-20)+"px) scale(1.1)"},{transform:"translate("+x+"px,"+y+"px) scale(.8)",opacity:.6}],{duration:ms,easing:"ease-out"})
 anim.onfinish=()=>el.remove()
}
function reward(){
 $("#details").innerHTML='<h2>'+dress+'</h2><div class="reward">'+$(".couple").innerHTML+'</div><p>✓ 20 / 20</p><br><button class="primary">'+t("입어 보기","Try on")+'</button>'
 $(".primary").onclick=()=>{dlg.close();act({type:"wear"})}
 if(!dlg.open)dlg.showModal()
 if(motion()){
   for(let i=0;i<24;i++){
     const ribbon=document.createElement("i")
     ribbon.className="ribbon"
     ribbon.style.background=["#ed7169","#eeb83b","#6bb69d","#579ada","#ea90ba"][i%5]
     ribbon.style.left=(i%2?"93%":"6%")
     dlg.append(ribbon)
     const dx=(i%2?-1:1)*(18+i*8)
     const peak=105+(i*31)%127
     const anim=ribbon.animate([
       {transform:"translate(0,0)"},
       {transform:"translate("+dx/2+"px,-"+peak+"px) rotate(220deg)",offset:.42,opacity:1},
       {transform:"translate("+dx+"px,80px) rotate(540deg)",opacity:0}
     ],{duration:920+i*14,delay:i%4*40,easing:"ease-out",fill:"both"})
     anim.onfinish=()=>ribbon.remove()
   }
 }
}
function act(cmd){
 const now=Date.now()
 if(!finish&&writable){
  try{
   const latest=read()
   if(latest.rev!==s.rev){s=advance(latest,now,interval);render();return}
  }catch{writable=false}
 }
 const before=advance(s,now,interval)
 const after=transition(before,cmd,now)
 if(before===after){message(!before.slots.includes(0)?t("같은 그림을 합쳐요","Merge a pair"):t("같은 그림끼리 합쳐요","Match identical items"));return}
 if(!finish&&writable)try{localStorage.setItem(key,JSON.stringify(after))}catch{writable=false;message(t("저장 공간 부족","Session only"))}
 const pull=cmd.type==="pull", target=pull?before.slots.indexOf(0):cmd.to
 const src=pull?supply:grid.children[cmd.from],dest=grid.children[target]
 const origin=src?.getBoundingClientRect(),end=dest?.getBoundingClientRect()
 s=after;render()
 if(cmd.type==="wear"){pulse($(".finished"));return}
 if(s.progress>before.progress){
  fly(4,end,$("#progress").getBoundingClientRect(),410);pulse($(".design"))
  if(s.progress===GOAL)setTimeout(()=>{if(!s.wear)reward()},motion()?480:0)
  else message("+1   ·   "+s.progress+" / 20")
 }else{
  if(pull){fly(s.slots[target],origin,end);pulse(supply)}
  else if(!cmd.dragged)fly(before.slots[cmd.from],origin,end,150)
  pulse(grid.children[target])
 }
}
function pick(i){
 if(selected>=0&&selected!==i&&(!s.slots[i]||s.slots[selected]===s.slots[i])){act({type:"move",from:selected,to:i});return}
 selected=selected===i||!s.slots[i]?-1:i
 Array.from(grid.children).forEach((el,j)=>{el.className=j===selected?"picked":selected>=0&&s.slots[j]===s.slots[selected]?"pair":""})
}
function clearDrag(){drag?.ghost?.remove();drag=null}
grid.onpointerdown=e=>{
 const b=e.target.closest("[data-idx]")
 if(!b||!e.isPrimary||e.button!==0)return
 const i=Number(b.dataset.idx)
 if(!s.slots[i])return
 b.setPointerCapture(e.pointerId)
 drag={i,x:e.clientX,y:e.clientY,id:e.pointerId}
}
grid.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return
 if(!drag.ghost&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>7){
  const ghost=drag.ghost=new Image()
  ghost.src=art(s.slots[drag.i]);ghost.className="fly"
  ghost.width=ghost.height=67;document.body.append(ghost)
 }
 if(drag.ghost){drag.ghost.style.left=e.clientX-33+"px";drag.ghost.style.top=e.clientY-39+"px"}
}
grid.onpointercancel=clearDrag
grid.onpointerup=e=>{
 if(!e.isPrimary)return
 const dest=document.elementFromPoint(e.clientX,e.clientY)?.closest("[data-idx]"),d=drag
 clearDrag()
 if(!dest)return
 const i=Number(dest.dataset.idx)
 if(d?.ghost){if(i!==d.i)act({type:"move",from:d.i,to:i,dragged:true})}
 else pick(i)
}
grid.onclick=e=>{const b=e.target.closest("[data-idx]");if(b&&e.detail===0)pick(Number(b.dataset.idx))}
supply.onclick=()=>act({type:"pull"})
wear.onclick=()=>act({type:"wear"})
$("#close").onclick=()=>dlg.close()
$("#info").onclick=()=>{
 $("#details").innerHTML='<h2>'+name+'</h2><div class="sequence">'+levels.map(icon).join(' → ')+'</div><p>'+t("같은 그림 두 개를 합쳐요.","Merge two matching items.")+'</p><p>'+t("4단계마다 한 땀 · 20땀에 한복 완성","Level 4 adds a stitch. Finish at 20.")+'</p><p>'+t("체험은 30초마다 10개씩, 최대 20개","Demo refill · 10 every 30s, up to 20")+'</p><p>'+t("체험용 착장은 공방과 별개예요.","Preview outfits stay in this demo.")+'</p>'
 dlg.showModal()
}
addEventListener("storage",e=>{if(!finish&&e.key===key){clearDrag();load();render()}})
addEventListener("blur",clearDrag)
load();render();setInterval(tick,500)
