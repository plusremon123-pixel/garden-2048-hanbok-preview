(()=>{const s=document.documentElement.dataset.edition==="sewing",T=!s||new URLSearchParams(location.search).get("opening")==="play",k=document.currentScript?.dataset.config,d="./loading/poster.webp",h=new AbortController;let u=matchMedia("(prefers-reduced-motion: reduce)").matches;if(s)try{u||=JSON.parse(localStorage.getItem("hanbok.sewing.mosi.trial.v1")||"{}").motion===!1}catch{}const o=document.createElement("div");o.id="atelier-opening",o.innerHTML=`<style>
    #atelier-opening{position:fixed;inset:0;z-index:2147483646;display:grid;place-items:center;
      overflow:hidden;background:#d5e5df;touch-action:manipulation;user-select:none}
    #atelier-opening .spring{position:relative;overflow:hidden;container-type:inline-size;
      width:min(100vw,58vh,540px);height:min(100vh,238vw);
      width:min(100vw,58dvh,540px);height:min(100dvh,238vw);
      background:linear-gradient(#8ddcff,#fff1ca 55%,#f3c28e)}
    #atelier-opening img{display:block;width:100%;height:100%;object-fit:cover;
      object-position:50% 43%;pointer-events:none}
    #atelier-opening [role=progressbar]{position:absolute;box-sizing:border-box;
      top:86%;top:calc(72% + 27cqw);left:14%;width:72%;height:18px;height:4.8cqw;
      transform:translateY(-50%);border-radius:100px;padding:3px;padding:.78cqw;
      background:linear-gradient(#fff6c2,#f7bf65 50%,#ffdb89 78%,#fff4b9);
      box-shadow:0 0 0 1.5px #85431f,0 3px 0 1px #963f1766,0 5px 7px #82360952}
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
    </div>`;const a=o.querySelector("img"),P=o.querySelector("[role=progressbar]"),b=o.querySelector(".thread"),w=new MutationObserver(I);let r,L,i=!1,v=!1,f=!1,y=!s,q,x,S,p,U=0;const M=u?0:T?1850:620;function g(e,t){i||e<=U||(U=e,b.style.transition=u?"none":"width "+t+"ms cubic-bezier(.32,.41,.51,1)",b.style.width=e+"%",P.setAttribute("aria-valuenow",e))}function n(){i||(i=!0,w.disconnect(),clearTimeout(q),clearTimeout(x),clearTimeout(S),clearTimeout(p),h.abort(),a.removeAttribute("src"),document.removeEventListener("error",R,!0),removeEventListener("pagehide",n),r&&(r.inert=L),o.remove())}function E(){if(!y||i)return;if(!f){x=setTimeout(n,T?4800:650);return}clearTimeout(x);const e=Math.max(0,M-(performance.now()-f)),t=u?0:Math.max(210,e);g(100,t),s&&(S=setTimeout(n,t+(u?0:110)))}function R(e){e.target?.matches?.('img.scene,img.player,script[src*="main-"]')&&n()}function I(){if(i||!document.body||(o.isConnected||document.body.append(o),!s||y))return;if(!r){if(r=document.getElementById("root"),!r)return;L=r.inert,r.inert=!0}if(r.querySelector("dialog[open],iframe,main[hidden],.journey"))return n();const e=r.querySelector("main.home");if(!e)return;f&&g(73,1900);const t=e.querySelector("img.player");v||e.dataset.ready!=="true"||!t||!e.querySelector(".dock .play")||(v=!0,f&&g(90,900),t.decode().then(()=>{i||(y=!0,w.disconnect(),E())},n))}if(s&&(document.addEventListener("error",R,!0),addEventListener("pagehide",n,{once:!0}),w.observe(document.documentElement,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["data-ready"]}),q=setTimeout(n,12e3)),I(),i)return;async function j(){if(!s||!k)return d;const e=setTimeout(()=>h.abort(),1200);try{const t=new URL(k,document.baseURI),m=await fetch(t,{cache:"no-cache",signal:h.signal});if(!m.ok)return d;const{imageUrl:l}=await m.json();if(typeof l!="string"||!l.trim())return d;const c=new URL(l,t);return c.username||c.password||!(c.protocol==="https:"||c.protocol==="http:"&&c.origin===location.origin)?d:c.href}catch{return d}finally{clearTimeout(e)}}async function z(){a.fetchPriority="high";const e=await j();if(i)return;const t=new URL(d,document.baseURI),m=new URL(e,document.baseURI),l=m.origin!==t.origin||m.pathname!==t.pathname;try{if(a.src=e,l){const c=new Promise((O,A)=>{p=setTimeout(()=>A(Error("Poster timed out")),1800)});await Promise.race([a.decode(),c])}else await a.decode()}catch{if(i||!l)return n();clearTimeout(p),a.src=d,await a.decode()}finally{clearTimeout(p)}i||(a.style.visibility="visible",b.offsetWidth,f=performance.now(),g(v?90:r?.querySelector("main.home")?73:45,1800),E())}z().catch(n)})();
