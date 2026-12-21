(()=>{const b=document.documentElement.dataset.edition==="sewing",x=1e4,z=document.currentScript?.dataset.config,q=null,v=q?.imageUrl||new URL("./loading/poster.webp",document.baseURI).href,U=new AbortController,E=matchMedia("(max-aspect-ratio:3/5)"),S=matchMedia("(min-aspect-ratio:13/10)"),A=()=>E.matches?"phone":S.matches?"landscape":"fold";let k=matchMedia("(prefers-reduced-motion: reduce)").matches;if(b)try{k||=JSON.parse(localStorage.getItem("hanbok.sewing.mosi.trial.v1")||"{}").motion===!1}catch{}const a=document.createElement("div");a.id="atelier-opening",a.innerHTML=`<style>
    #atelier-opening{position:fixed;inset:0;z-index:2147483646;overflow:hidden;
      background:#d5e5df;touch-action:manipulation;user-select:none}
    #atelier-opening .spring{position:relative;width:100%;height:100%;overflow:hidden;
      container-type:size;background:linear-gradient(#69ccf6,#e9f9fb 29%,#fff1ca 64%,#ebaf72)}
    #atelier-opening img{display:block;width:100%;height:100%;object-fit:cover;
      object-position:50% 37%;pointer-events:none}
    #atelier-opening[data-layout=landscape] img{object-position:50% 13%}
    #atelier-opening .spring img.fit{object-fit:contain;object-position:center}
    #atelier-opening [role=progressbar]{position:absolute;box-sizing:border-box;
      --center:clamp(82%,calc(65% + 44cqw),91.4%);--thick:clamp(14px,4.8cqw,26px);
      top:86%;top:min(var(--center),calc(100% - env(safe-area-inset-bottom,0px) - var(--thick)));
      left:50%;width:72%;height:var(--thick);
      transform:translate(-50%,-50%);border-radius:100px;padding:calc(var(--thick)*.16);
      background:linear-gradient(#fff6c2,#f7bf65 50%,#ffdb89 78%,#fff4b9);
      box-shadow:0 0 0 1.5px #85431f,0 3px 0 1px #963f1766,0 5px 7px #82360952}
    #atelier-opening[data-layout=fold] [role=progressbar]{
      width:min(66cqw,64cqh);--center:90.5%;--thick:clamp(15px,2.8cqh,27px)}
    #atelier-opening[data-layout=landscape] [role=progressbar]{
      width:min(48cqw,84cqh);--center:calc(88% + max(0px,(100cqw - 240cqh)*.2));
      --thick:clamp(13px,4.3cqh,25px)}
    #atelier-opening .track{height:100%;overflow:hidden;border-radius:inherit;
      background:linear-gradient(#6a2a19,#a8582b);box-shadow:inset 0 1px 3px #512416}
    #atelier-opening .thread{height:100%;width:0;border-radius:inherit;
      background:repeating-linear-gradient(115deg,#fdffe327 0 1px,transparent 1px 4px),
        linear-gradient(#caffdc,#57e2bf 26%,#02ac91 58%,#09816a 90%,#1e9d7d);
      box-shadow:inset 0 1px #ffffd5a6,1px 0 2px #4b250c77}
    </style>
    <div class="spring"><img alt="\uD55C\uBCF5 \uACF5\uBC29" draggable="false" referrerpolicy="no-referrer" style="visibility:hidden">
      <div role="progressbar" aria-label="\uD55C\uBCF5 \uACF5\uBC29 \uBD88\uB7EC\uC624\uB294 \uC911" aria-valuenow="0">
        <div class="track"><div class="thread"></div></div>
      </div>
    </div>`;let p=a.querySelector("img");const B=a.querySelector("[role=progressbar]"),P=a.querySelector(".thread"),T=new MutationObserver(O);let s,C,c=!1,W=!1,I=!b,u,h,y=!1,F=0,g=null,L,M;a.dataset.layout=A();function f(){c||(c=!0,T.disconnect(),clearTimeout(L),clearTimeout(M),U.abort(),h?.abort(),E.removeEventListener("change",w),S.removeEventListener("change",w),document.removeEventListener("visibilitychange",j),document.removeEventListener("error",H,!0),removeEventListener("pagehide",f),s&&(s.inert=C),a.remove())}function R(){if(c||g===null||M)return;clearTimeout(L);const e=F+performance.now()-g,t=I&&e>=x,n=t?100:Math.min(98,e/x*98);P.style.transition=k?"none":"width 250ms linear",P.style.width=n+"%",B.setAttribute("aria-valuenow",Math.floor(n)),t?b&&(M=setTimeout(f,k?110:330)):e<x&&(L=setTimeout(R,Math.max(1,Math.min(k?1e3:250,x-e))))}function j(){document.hidden?(g!==null&&(F+=performance.now()-g),g=null,clearTimeout(L)):y&&g===null&&(g=performance.now(),R())}function H(e){e.target?.matches?.('img.scene,img.player,script[src*="main-"]')&&f()}function O(){if(c||!document.body||(a.isConnected||document.body.append(a),!b||I))return;if(!s){if(s=document.getElementById("root"),!s)return;C=s.inert,s.inert=!0}if(s.querySelector("dialog[open],iframe,main[hidden],.journey"))return f();const e=s.querySelector("main.home");if(!e)return;const t=e.querySelector("img.player");W||e.dataset.ready!=="true"||!t||!e.querySelector(".dock .play")||(W=!0,t.decode().then(()=>{c||(I=!0,T.disconnect(),R())},f))}async function J(){if(q)return q;if(!z)return{};const e=setTimeout(()=>U.abort(),1800);try{const t=new URL(z,document.baseURI),n=await fetch(t,{cache:"no-cache",signal:U.signal});if(!n.ok)return{};const r=await n.json(),i={};for(const m of["imageUrl","foldImageUrl","landscapeImageUrl"]){const o=r?.[m];if(!(typeof o!="string"||!o.trim()))try{const l=new URL(o,t);!l.username&&!l.password&&(l.protocol==="https:"||l.protocol==="http:"&&l.origin===location.origin)&&(i[m]=l.href)}catch{}}return i}catch{return{}}finally{clearTimeout(e)}}async function N(e,t,n){const r=new Image;r.alt="\uD55C\uBCF5 \uACF5\uBC29",r.draggable=!1,r.referrerPolicy="no-referrer",r.fetchPriority="high";let i,m;try{const o=new Promise((l,d)=>{i=()=>{r.removeAttribute("src"),d(Error("Poster cancelled"))},m=setTimeout(i,n),t.addEventListener("abort",i,{once:!0})});return r.src=e,await Promise.race([r.decode(),o]),r}finally{clearTimeout(m),t.removeEventListener("abort",i)}}async function w(){const e=A();if(a.dataset.layout=e,c||!u)return;const t=e==="phone"?u.imageUrl:u[e+"ImageUrl"],n=t||u.imageUrl||v;if(h?.url===n&&h.size===e)return;h?.abort();const r=new AbortController;h={size:e,url:n,abort:()=>r.abort()};const{signal:i}=r;y&&p.src!==n&&p.classList.add("fit");const m=new Set([n,u.imageUrl||v]);u.imageUrl&&u.imageUrl.split(/[?#]/,1)[0]!==v&&m.add(v);for(const o of m){if(i.aborted||c)return;try{const l=o===v||o.startsWith(new URL("./loading/",document.baseURI).href),d=p.src===o?p:await N(o,i,l?12e3:2500);if(i.aborted||c)return;d.classList.toggle("fit",e!=="phone"&&o!==t&&d.naturalWidth<d.naturalHeight),d.style.visibility="visible",d!==p&&(p.replaceWith(d),p=d),y||(y=!0,requestAnimationFrame(j));break}catch{}}i.aborted||c||(h=null,y||f())}b&&(document.addEventListener("error",H,!0),addEventListener("pagehide",f,{once:!0}),T.observe(document.documentElement,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["data-ready"]})),O(),!c&&(document.addEventListener("visibilitychange",j),E.addEventListener("change",w),S.addEventListener("change",w),J().then(e=>(u=e,w())).catch(f))})();
