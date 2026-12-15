export const CAP=20, REFILL=10, GOAL=20
export function initial(now,finish=false){
  const slots=Array(16).fill(0)
  if(finish){slots[5]=3;slots[6]=3}
  return {slots,progress:finish?19:0,stock:10,at:now,wear:false,rev:0}
}
export function advance(s,now,interval){
  if(s.stock>=CAP||s.progress===GOAL)return s
  const ticks=Math.floor((now-s.at)/interval)
  if(ticks<=0)return s
  return {...s,at:s.at+ticks*interval,stock:Math.min(CAP,s.stock+REFILL*ticks)}
}
export function valid(s){
  return !!s&&Array.isArray(s.slots)&&s.slots.length===16&&s.slots.every(n=>Number.isInteger(n)&&n>=0&&n<=3)&&
    [s.stock,s.progress,s.at,s.rev].every(n=>Number.isSafeInteger(n)&&n>=0)&&s.stock<=CAP&&s.progress<=GOAL&&
    typeof s.wear==='boolean'&&(!s.wear||s.progress===GOAL)
}
export function transition(s,cmd,now,rng=Math.random){
 const t={...s,slots:s.slots.slice(),rev:s.rev+1}
 if(s.progress===GOAL)return cmd.type==='wear'?{...t,wear:!s.wear}:s
 if(cmd.type==='pull'){
   const to=s.slots.indexOf(0)
   if(to<0||s.stock<1)return s
   const r=rng()
   t.slots[to]=r<.8?1:r<.95?2:3
   t.stock--
   if(s.stock===CAP)t.at=now
 }else if(cmd.type==='move'){
   const {from,to}=cmd
   const x=s.slots[from],y=s.slots[to]
   if(!Number.isInteger(from)||!Number.isInteger(to)||from===to||!x||y===undefined||y&&x!==y)return s
   t.slots[from]=0
   t.slots[to]=y ? x+1 : x
   if(t.slots[to]===4){t.slots[to]=0;t.progress++}
 }else return s
 return t
}
