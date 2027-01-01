import{j as z,w as de,n as pe}from"./index-WS4K2yI9.js";import{o as ue,f as fe,d as te,s as ie}from"./archive-data-BNQmuFx6.js";import{l as me,m as he,T as ge,S as ve,V as ye,g as be,n as xe,o as re,p as we,N as ke,P as Se,b as Le,W as Ee}from"./collection-C3O7QKpp.js";const Pe={"french-exit":{title:"Her and Her Friend",id:"4YhMaKfdp5MgcECm2YC7ve",share:"2a9006ec8cad4fc2"},revolver:{title:"Eleanor Rigby",id:"5GjPQ0eI7AgmOnADn1EO6Q",share:"259b8d84ca2a4ba5"},graduation:{title:"I Wonder",id:"7rbECVPkY5UODxoOUVKZnA",share:"aa2ca133879c4f36"},"diamond-eyes":{title:"Diamond Eyes",id:"6nmDEbjMZru5j55HIkX2yZ",share:"15e907d07d2547f8"}},Ae={},oe=Ae?.VITE_SPOTIFY_WIDGET,se=oe==="personal"||!oe&&["localhost","127.0.0.1","[::1]"].includes(location.hostname);let ee;function Ce(){return ee||(ee=new Promise((n,P)=>{const d=document.createElement("script"),p=window.setTimeout(A,1e4);function E(){window.clearTimeout(p),d.onerror=null,delete window.onSpotifyIframeApiReady}function A(){E(),d.remove(),ee=void 0,P(new Error("Spotify Embed unavailable"))}window.onSpotifyIframeApiReady=j=>{E(),n(j)},d.src="https://open.spotify.com/embed/iframe-api/v1",d.async=!0,d.onerror=A,document.head.append(d)}),ee)}function ce(n){try{n.pause()}catch{}try{n.destroy()}catch{}}function Me(n,P){let d,p,E=0,A=0;function j(h=!1){const w=h?n.offsetHeight:0;E++,P(!1),window.clearTimeout(A),p&&ce(p),p=void 0,n.replaceChildren(),n.style.height=w?w+"px":"",n.hidden=!w,delete n.dataset.mode}function N(h=!1){d=void 0,j(h)}function O(h){N(),h&&(d=Pe[h.key],B())}function B(){if(!se)return;const h=document.createElement("a");h.href="/private-collection/listening.html",h.textContent="Cookies & terms",n.append("Flip to play on Spotify. ",h),n.dataset.mode="notice",n.hidden=!1}function s(h){j();const w=document.createElement("a");w.href=h,w.textContent="Listen on Spotify",n.append(w),n.dataset.mode="link",n.hidden=!1}async function g(h,w){if(!d)return;if(j(),!h){B();return}const{id:R,share:D,title:a}=d,r="https://open.spotify.com/track/"+R;if(!se){s(r);return}const W=E,f=()=>W===E&&n.isConnected;function C(){f()&&s(r)}n.dataset.mode="loading",n.hidden=!1;const v=document.createElement("span");v.setAttribute("role","status"),v.textContent="Loading Spotify…",n.append(v);const M=performance.now();try{const H=await Ce();if(!f())return;const S=document.createElement("div");n.replaceChildren(S),A=window.setTimeout(C,12e3),H.createController(S,{url:r+"?utm_source=generator&theme=0&si="+D,width:"100%",height:152},y=>{if(!f()){ce(y);return}p=y;const b=n.querySelector("iframe");b&&(b.title=a+" on Spotify",b.addEventListener("error",C,{once:!0})),y.addListener("playback_started",()=>{f()&&P(!0)}),y.addListener("playback_update",({data:F})=>{!f()||!F||(F.isPaused||F.duration>0&&F.position>=F.duration?P(!1):F.isPaused===!1&&!F.isBuffering&&P(!0))}),y.addListener("ready",()=>{if(!(!f()||n.dataset.mode!=="loading")&&(clearTimeout(A),n.dataset.mode="ready",!(!w||document.hidden||performance.now()-M>4500||navigator.userActivation?.isActive===!1)))try{Promise.resolve(y.play()).catch(()=>{})}catch{}})})}catch{C()}}const G=()=>{d&&s("https://open.spotify.com/track/"+d.id)};return window.addEventListener("pagehide",G),{select:O,setSide:g,stop:N,dispose(){window.removeEventListener("pagehide",G),N()}}}class le{phase=0;last=0;speed=0;brake=320;advance(P,d){const p=this.spinning?Math.max(0,P-this.last):0;this.last=P;const E=d?p:Math.min(p,this.speed*this.brake),A=d?1:Math.max(0,this.speed-E/this.brake);return this.phase=(this.phase+E*(this.speed+A)/3600)%1,this.speed=A,this.phase}get spinning(){return this.speed>0}}const Fe=`
  uniform float discAngle;
  // A circular groove reflects most strongly along the radius facing
  // the source. Its tangent rejects light outside that narrow fan.
  float fan(vec3 halfRay,vec2 tangent){
    vec2 h=normalize(halfRay.xy+vec2(.0001));
    float t=dot(h,tangent);
    float weight=smoothstep(.01,.14,length(halfRay.xy));
    return weight*(.46*exp(-13.*t*t)+.54*exp(-114.*t*t));
  }
  vec4 vinyl(vec2 uv,vec3 key,vec3 eye){
    float c=cos(discAngle),s=sin(discAngle);
    // Back of the card is mirrored. The small eccentricity rotates with the spindle.
    vec2 axis=vec2(-c,-s);
    vec2 point=uv-.0019*axis;
    float radius=length(point);
    float px=max(fwidth(radius),.0001);
    vec2 radial=point/max(radius,.00001);
    vec2 tangent=vec2(-radial.y,radial.x);
    float az=dot(axis,radial);
    float skew=dot(axis,tangent);
    float warp=.029*skew+.013*az*skew;
    vec2 rake=normalize(tangent+radial*warp);
    float a=fan(normalize(key+eye),rake);
    // Filter the fine spiral before it falls below a screen pixel.
    float spacing=76.;
    float groove=cos(6.283185*spacing*radius+atan(skew,az));
    groove*=1.-smoothstep(.29,.64,spacing*px);
    float cut=.5+.5*cos(radius*174.+.55*sin(radius*53.));
    float bands=min(abs(radius-.58),min(abs(radius-.748),abs(radius-.893)));
    float land=1.-smoothstep(.003,.004+px,bands);
    float audio=smoothstep(.425,.434,radius)*(1.-smoothstep(.968,.979,radius));
    float textureGain=.91+.09*cut+.18*groove;
    vec3 shine=(vec3(.39,.36,.33)*a)*(.88+.12*az);
    vec3 pvc=vec3(.052,.049,.054)+shine*(.68+.32*audio);
    pvc*=mix(.78,textureGain,audio)*(1.-.4*land);
    pvc+=.025*audio*(.5+.5*groove)+.055*land*a;
    float lip=1.-smoothstep(.001,.002+px,abs(radius-.988));
    pvc+=lip*(.06+.29*a);
    float mask=smoothstep(.34,.34+px,radius)*(1.-smoothstep(.994,1.,length(uv)));
    return vec4(pvc*mask,mask);
  }
`;function Te(n,P){const d=n.querySelector("canvas"),p=n.querySelector("img"),E=matchMedia("(prefers-reduced-motion: reduce)"),A=new me,j=new he,N=P.fibre.clone(),O=new ge;O.colorSpace=ve;let B=new le,s=null;const g={discAngle:{value:-1},pcFinish:{value:new re},pcFibre:{value:N},pcWindow:{value:new re},artwork:{value:O},orientation:{value:new xe},pcLamp:{value:new be},dimensions:{value:new ye},reverseSide:{value:!1}},G=new we({uniforms:g,depthTest:!1,depthWrite:!1,blending:ke,vertexShader:`
      varying vec2 coord;
      void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}
    `,fragmentShader:`#define PC_INSPECT
`+ue+`
      varying vec2 coord;
      uniform sampler2D artwork;
      uniform mat3 orientation;
      uniform vec3 pcLamp;
      uniform vec2 dimensions;
      uniform bool reverseSide;
      ${Fe}
      void main(){
        pcTilt=length(orientation[2].xy);
        pcFootprint=length(fwidth(coord));
        vec3 n=texture2D(pcFibre,coord).rgb;
        vec3 p=orientation*vec3((coord-.5)*vec2(1.,dimensions.x),0.);
        vec3 v=normalize(vec3(0.,0.,dimensions.y)-p)*orientation;
        vec3 l=normalize(pcLamp*1.72-p)*orientation;
        if(reverseSide){
          // Diffuse paper on the reverse, with no spectral or specular layer.
          float diffuse=max(0.,-l.z);
          float shade=.019+.098*(1.-diffuse)+.033*(n.r-.5);
          gl_FragColor=vec4(vec3(.32,.23,.11)*shade,shade);
          if(discAngle>=0.){
            vec4 record=vinyl((coord-.5)*vec2(1.,dimensions.x)/.48,l,v);
            gl_FragColor=record+gl_FragColor*(1.-record.a);
          }

          return;
        }
        vec2 st=(coord-pcWindow.xy)/(pcWindow.zw-pcWindow.xy);
        vec3 base=texture2D(artwork,st).rgb;
        float area=pcMask(base,coord);
        vec2 slope=vec2(dFdx(n.r),dFdy(n.r))*.046;
        // A pressed bevel catches grazing light on the cut perimeter.
        vec2 rim=coord-.5;
        slope+=sign(rim)*smoothstep(vec2(.5-1.6*pcFootprint),vec2(.5),abs(rim))*.13;
        if(pcFinish.x==3. || pcFinish.x==7.)slope+=vec2(dFdx(area),dFdy(area))*.074;
        vec3 refl=pcReflection(normalize(l+vec3(slope,0.)),v,coord,base,area,n);
        // Premultiplied reflection and absorption in the paper base.
        float peak=max(refl.r,max(refl.g,refl.b));
        vec3 coat=2.38*refl/(1.+4.8*peak);
        float sheen=max(coat.r,max(coat.g,coat.b));
        float textureAmount=pcFinish.x==6.?.105:.043;
        float shade=.031+textureAmount*(n.r-.5)+.06*(1.-smoothstep(-.55,.55,l.z));
        gl_FragColor=vec4(coat+shade*vec3(.17,.117,.068),min(.57,shade+sheen));
      }
    `}),h=new Se(2,2),w=new Le(h,G);w.frustumCulled=!1,A.add(w);let R,D=0,a="",r=!1,W=0;const f={angle:0,velocity:0,target:0},C={...f},v={...f};function M(o,T,L){const $=o.angle-o.target,I=o.velocity+L*$,K=Math.exp(-L*T);return o.angle=o.target+($+I*T)*K,o.velocity=(o.velocity-L*I*T)*K,(E.matches||Math.abs(o.angle-o.target)<.014&&Math.abs(o.velocity)<.65)&&(o.angle=o.target,o.velocity=0),o.angle!==o.target||o.velocity!==0}function H(o){D=0;const T=W?Math.min(.12,(o-W)/1e3):1/60;W=o;const L=n.closest(".returning")!==null;L&&(f.target=C.target=0);const $=n.classList.contains("flipped");if(s){const J=B.advance(o,$&&!L&&!E.matches);s.style.transform="rotate("+J+"turn)",g.discAngle.value=J*2*Math.PI}const I=s&&!$&&B.spinning&&!L&&!E.matches;v.target=$||I?180:0;const K=M(f,T,L?38:19),X=M(C,T,L?38:19),V=M(v,T,L?33:19),Y=f.angle,e=C.angle,t=n.style;t.setProperty("--tilt-x",Y+"deg"),t.setProperty("--tilt-y",e+v.angle+"deg"),t.setProperty("--roll",-1.3+1.95*v.angle/180+"deg"),t.setProperty("--dx",e*.36+"px"),t.setProperty("--dy",-Y*.33+"px");const i=s&&V?n.offsetWidth*.53*Math.sin(v.angle*Math.PI/180):0;t.setProperty("--dz",Math.hypot(Y,e)*.42-i+"px"),t.setProperty("--shadow-x",5-e*.68+"px"),t.setProperty("--shadow-y",19+Y*.61+"px"),K||X||V||B.spinning?D=requestAnimationFrame(H):W=0;const c=n.offsetWidth,k=n.offsetHeight+46;if(!c||!p.complete||!p.naturalWidth||r)return;if(!R){const J=d.getContext("webgl2",{alpha:!0,antialias:!1,depth:!1,premultipliedAlpha:!0});if(!J){r=!0;return}R=new Ee({canvas:d,context:J,alpha:!0}),R.setClearColor(0,0)}const x=Math.min(1.5,devicePixelRatio,880/Math.max(c,k)),l=Math.round(c*x),m=Math.round(k*x);(d.width!==l||d.height!==m)&&R.setSize(l,m,!1),a!==p.currentSrc&&(O.dispose(),O.image=p,O.needsUpdate=!0,a=p.currentSrc);const u=new DOMMatrix(getComputedStyle(n).transform);g.orientation.value.set(u.m11,-u.m21,u.m31,-u.m12,u.m22,-u.m32,u.m13,-u.m23,u.m33);const{lamp:ne}=P.directions();g.pcLamp.value.copy(ne),g.dimensions.value.set(k/c,1500/c),g.reverseSide.value=u.m33<0;const Z=Math.min(p.clientWidth/p.naturalWidth,p.clientHeight/p.naturalHeight),Q=(c-p.naturalWidth*Z)/2,ae=(p.clientHeight-p.naturalHeight*Z)/2;g.pcWindow.value.set(Q/c,(36+ae)/k,1-Q/c,1-(10+ae)/k),d.style.transform="translateZ("+(u.m33<0?"-1.72":"1.72")+"px)",R.render(A,j)}function S(){D||(D=requestAnimationFrame(H))}function y(o,T,L=!1){f.target=o,C.target=T,L&&(f.angle=o,C.angle=T,f.velocity=C.velocity=0),S()}const b=n.closest("dialog");function F(o){if(E.matches||o.pointerType!=="mouse"||!b.open||b.classList.contains("returning"))return;const T=o.clientX-n.offsetLeft-n.offsetWidth/2,L=o.clientY-n.offsetTop-(n.offsetHeight+46)/2;y(-15*Math.tanh(L/(innerHeight*.28)),19*Math.tanh(T/(innerWidth*.24)))}const _=()=>{b.open&&y(0,0)};window.addEventListener("pointermove",F,{passive:!0}),window.addEventListener("blur",_),document.documentElement.addEventListener("pointerleave",_);const q=new ResizeObserver(()=>{n.offsetWidth&&S()});q.observe(n);function U(){cancelAnimationFrame(D),D=W=0;for(const o of[f,C,v])o.angle=o.target=o.velocity=0}return{select(o){s=n.querySelector(".vinyl"),B=new le,g.discAngle.value=s?0:-1,v.angle=v.target=v.velocity=0,g.pcFinish.value.fromArray(fe(o).optics),y(0,0)},refresh:S,stop:U,tilt:y,dispose(){U(),window.removeEventListener("pointermove",F),window.removeEventListener("blur",_),document.documentElement.removeEventListener("pointerleave",_),q.disconnect(),h.dispose(),G.dispose(),N.dispose(),O.dispose(),R?.dispose()}}}function ze(n,P,d,p,E,A,j,N,O,B){const s=document.createElement("section");s.className="archive-controls",s.id="archive",s.hidden=!0,s.setAttribute("role","dialog"),s.setAttribute("aria-label","About"),s.innerHTML=`
    <article class="archive-transcript" id="archive-transcript" tabindex="-1"></article>
    <nav class="archive-navigation" aria-label="Dossier navigation">
      <div class="archive-folio">
        <button type="button" class="archive-prev" aria-label="Previous document">${z("left")}</button>
        <output class="archive-page" aria-live="polite"></output>
        <button type="button" class="archive-next" aria-label="Next document">${z("right")}</button>
      </div>
      <button type="button" class="archive-reset" aria-label="Reset print layout" title="Reset print layout">${z("reset")}</button>
      <button type="button" class="archive-read" aria-controls="archive-transcript" aria-expanded="false">${z("read")}<span>Reading view</span></button>
      <button type="button" class="archive-close">${z("close")}<span>Close file</span></button>
    </nav>
    <dialog class="print-view" aria-labelledby="print-name">
      <button class="print-object" aria-label="Flip print">
        <span class="print-face"><img alt=""><span id="print-name"></span><span class="print-artist"></span></span>
        <span class="print-back"></span>
        <span class="print-edge" aria-hidden="true"></span>
        <canvas aria-hidden="true"></canvas>
      </button>
      <div class="record-player" hidden></div>
      <nav aria-label="Print controls">
        <button class="print-prev" aria-label="Previous print">${z("left")}</button>
        <button class="print-flip">Flip</button>
        <span class="print-actions"></span>
        <button class="print-return">${z("return")}<span>Put back</span></button>
        <button class="print-next" aria-label="Next print">${z("right")}</button>
      </nav>
    </dialog>`,n.append(s);const g=s.querySelector("article"),G=s.querySelector(".archive-prev"),h=s.querySelector(".archive-next"),w=s.querySelector(".archive-read"),R=s.querySelector(".archive-close"),D=s.querySelector("output"),a=s.querySelector("dialog"),r=a.querySelector(".print-object"),W=r.querySelector(".print-back"),f=r.querySelector("img"),C=a.querySelector(".print-actions"),v=a.querySelector(".print-flip"),M=Te(r,A),H=Me(a.querySelector(".record-player"),B);s.querySelector(".archive-reset").onclick=E;let S=0,y=0,b,F=!1;function _(){if(!b)return;const{pointer:e,dragged:t}=b;b=void 0,r.hasPointerCapture(e)&&r.releasePointerCapture(e),t&&M.tilt(0,0)}const q=(e,t)=>{const i=document.createElement(e);return i.textContent=t,i};function U(e){g.tabIndex=e?0:-1;for(const t of g.querySelectorAll("button,a"))t.tabIndex=e?0:-1}function o(e){s.classList.toggle("is-reading",e),w.setAttribute("aria-expanded",String(e)),w.innerHTML=e?z("folder")+"<span>Back to dossier</span>":z("read")+"<span>Reading view</span>",U(e),e?g.focus({preventScroll:!0}):g.contains(document.activeElement)&&w.focus({preventScroll:!0})}function T(e){r.classList.toggle("flipped",e),M.refresh(),v.innerHTML=z("flip")+(e?"Front":"Flip"),v.setAttribute("aria-pressed",String(e))}function L(e){if(a.classList.contains("returning"))return;const t=!r.classList.contains("flipped");T(t),H.setSide(t,e.isTrusted),p()}const $=matchMedia("(prefers-reduced-motion: reduce)");let I;function K(e){const t=I?.playState==="running"?getComputedStyle(r):null,i=t?{translate:t.translate,scale:t.scale,rotate:t.rotate}:null;if(I?.cancel(),I=void 0,$.matches||s.classList.contains("is-reading"))return;const c=j(y);if(!c||c.x<0||c.x>innerWidth)return;const k=c.x-(r.offsetLeft+r.offsetWidth/2),x=c.y-(r.offsetTop+r.offsetHeight/2+23),l=c.width/r.offsetWidth,m={translate:k+"px "+x+"px",scale:l+" "+c.height/(r.offsetHeight+46),rotate:c.angle+1.3*Math.PI/180+"rad"},u={translate:"0px 0px",scale:"1",rotate:"0rad"};return I=r.animate(e?[i??u,m]:[m,u],{fill:e?"forwards":"none",duration:e?315:340,easing:e?"cubic-bezier(.45,0,.3,1)":"cubic-bezier(.2,.72,.24,1)"}),I}function X(){if(!a.open||a.classList.contains("returning"))return;_(),a.classList.add("returning"),r.classList.remove("flipped"),M.refresh(),H.stop(!0);const e=K(!0);e?e.onfinish=()=>a.close():a.close()}function V(e){if(a.open&&a.classList.contains("returning"))return;const t=ie[S];y=(e+t.length)%t.length;const{print:i,width:c,height:k}=t[y];if(i.link==="/#contact"){O();return}const x=!a.open;if(_(),a.classList.remove("returning"),r.classList.remove("flipped"),v.setAttribute("aria-pressed","false"),r.style.setProperty("--ratio",String((c-18)/(k-57))),f.onload=()=>{const l=f.naturalWidth/f.naturalHeight;r.style.setProperty("--ratio",String(Math.max(.61,Math.min(1.6,l)))),M.refresh()},v.innerHTML=z("flip")+"Flip",f.src=i.src,f.alt=i.artist?i.title+" by "+i.artist:[i.title,i.credit].filter(Boolean).join(". "),r.querySelector(".print-artist").textContent=i.artist??"",r.querySelector("#print-name").textContent=i.title,a.classList.toggle("record-open",!!i.record),W.replaceChildren(),i.record){const l=document.createElement("span");l.className="vinyl",l.setAttribute("aria-hidden","true"),l.style.setProperty("--label-ink",i.record.ink),l.style.setProperty("--label-art",'url("'+i.src+'")'),l.dataset.album=i.record.key,W.append(l)}else{const m=[["category",["","MUSIC","CINEMA","GAMES","STUDIO NOTES","SELECTED WORKS"][S]||(i.src.endsWith("/drive.jpg")?"CINEMA":"GAMES")],["heading",i.work??i.title],["reference",[i.maker,i.date].filter(Boolean).join(" — ")],["note",i.note]];for(const[ne,Z]of m){if(!Z)continue;const Q=q("span",Z);Q.className="print-"+ne,W.append(Q)}const u=document.createElement("span");u.className="print-footer",u.append(q("span","PRIVATE COLLECTION"),q("span","LOBZIK")),W.append(u)}if(a.classList.toggle("single",t.length===1),C.replaceChildren(),i.link?.startsWith("/")){const l=i.link.replace("/#","/"),m=document.createElement("a");m.href="/private-collection/"+i.link.slice(1),m.textContent=l==="/"?"Back to desk":"Open project",l!=="/"&&de(l),m.onclick=u=>{u.preventDefault(),l==="/"?P():pe(l)},C.append(m)}i.note?a.setAttribute("aria-description",i.note):a.removeAttribute("aria-description"),H.select(i.record),a.open||a.showModal(),s.classList.contains("is-reading")||N(y),M.select(i),x&&K(!1),p()}G.onclick=()=>d(-1),h.onclick=()=>d(1),R.onclick=P,w.onclick=()=>o(!s.classList.contains("is-reading")),v.onclick=L,r.onclick=e=>{F&&e.detail!==0||L(e)},r.onpointerdown=e=>{b||a.classList.contains("returning")||(F=!1,!(e.pointerType!=="touch"||!e.isPrimary)&&(b={pointer:e.pointerId,x:e.clientX,y:e.clientY,dragged:!1},r.setPointerCapture(e.pointerId)))},r.onpointermove=e=>{if(b?.pointer!==e.pointerId)return;const t=e.clientX-b.x,i=e.clientY-b.y;if(!b.dragged&&Math.hypot(t,i)<7)return;b.dragged=!0,F=!0;const c=-65*Math.tanh(i/(r.offsetHeight*.5)),k=78*Math.tanh(t/(r.offsetWidth*.5));M.tilt(c,k,!0)};function Y(e){b?.pointer===e.pointerId&&_()}return r.onpointerup=Y,r.onpointercancel=Y,r.onlostpointercapture=Y,a.querySelector(".print-prev").onclick=()=>V(y-1),a.querySelector(".print-next").onclick=()=>V(y+1),a.querySelector(".print-return").onclick=X,a.oncancel=e=>{e.preventDefault(),X()},a.onclick=e=>{e.target===a&&X()},a.onclose=()=>{a.open||(_(),N(-1),I?.cancel(),a.classList.remove("returning"),H.stop(),M.stop(),p("drop"))},a.onkeydown=e=>{if(e.stopPropagation(),e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();const t=e.key==="ArrowRight"?1:-1;a.classList.contains("returning")?(I?.cancel(),a.close(),d(t)):V(y+t)}},s.addEventListener("keydown",e=>{if(e.key!=="Tab"||a.open)return;const t=[...s.querySelectorAll("article,article a,article button,.archive-navigation button:enabled")].filter(k=>k.tabIndex>=0),i=t[0],c=t.at(-1);e.shiftKey&&document.activeElement===i?(e.preventDefault(),c?.focus()):!e.shiftKey&&document.activeElement===c&&(e.preventDefault(),i?.focus())}),{inspect:V,snapshot(){if(!a.open||r.classList.contains("flipped")||$.matches)return;const e=f.getBoundingClientRect(),t=f.cloneNode();return t.className="project-print",t.alt="",n.append(t),{photo:t,bounds:e}},dispose(){_(),H.dispose(),M.dispose()},get busy(){return a.open||s.classList.contains("is-reading")},show(){o(!1),s.hidden=!1,R.focus({preventScroll:!0})},hide(){_(),H.stop(),I?.cancel(),N(-1),a.close(),s.hidden=!0,o(!1)},document(e){S=e;const t=te[S],i=q("h1",t.headline),c=q("p","PC–001 / "+t.code+"  ·  "+t.title);c.className="archive-transcript-code",g.replaceChildren(c,i,...t.paragraphs.map(x=>q("p",x)));const k=document.createElement("div");k.className="archive-gallery",ie[S].forEach(({print:x},l)=>{const m=document.createElement("button"),u=document.createElement("img");u.src=x.src,u.alt="",m.append(u,x.title),x.artist&&m.append(q("small",x.artist+" · "+x.year)),m.onclick=()=>V(l),k.append(m)}),g.append(k),k.classList.toggle("contact-print",S===6);for(const x of t.groups){const l=document.createElement("section");if(l.append(q("h2",x.heading)),x.items.length){const m=document.createElement("ul");m.append(...x.items.map(u=>q("li",u))),l.append(m)}l.append(...x.paragraphs.map(m=>q("p",m))),g.append(l)}U(s.classList.contains("is-reading")),g.scrollTop=0,D.value=t.code+" / "+String(te.length).padStart(2,"0"),D.setAttribute("aria-label",t.title),(S===0&&document.activeElement===G||S===te.length-1&&document.activeElement===h)&&w.focus({preventScroll:!0}),G.disabled=S===0,h.disabled=S===te.length-1}}}export{ze as createOverlay};
