"use strict";(()=>{var x=(e,t,o)=>()=>{if(o)throw o[0];try{return e&&(t=e(e=0)),t}catch(n){throw o=[n],n}};var z=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(o){throw t=0,o}};function P(e,t){let o=4294967296-4294967296%e,n;do crypto.getRandomValues(t),n=t[0];while(n>=o);return n%e}function S(e){let t=[...e],o=new Uint32Array(1);for(let n=t.length-1;n>0;n--){let i=P(n+1,o),s=t[n];t[n]=t[i],t[i]=s}return t}function I(){let e=S(U),t={};for(let o=0;o<M.length;o++)t[M[o]]=e[o];return{visualOrder:e,codeToChar:t}}function H(e,t=!1){let o=t?X:e?W:F,n=S(q),i={},s={},p=0;for(let r of o)for(let c of r){let a=n[p++];i[c]=a,s[a]=c}return{rows:o.map(r=>[...r]),charToCode:i,codeToChar:s}}function O(e,t,o=3){if(o<2||!(t in e.codeToChar))return;let n=Object.keys(e.codeToChar).filter(a=>a!==t);if(n.length===0)return;let i=new Uint32Array(1),s=[t],p=Math.min(o-1,n.length);for(let a=0;a<p;a++){let h=a+P(n.length-a,i),u=n[a];n[a]=n[h],n[h]=u,s.push(n[a])}let r=e.codeToChar[s[0]];for(let a=0;a<s.length-1;a++){let h=s[a],u=e.codeToChar[s[a+1]];e.codeToChar[h]=u,e.charToCode[u]=h}let c=s[s.length-1];e.codeToChar[c]=r,e.charToCode[r]=c}function b(e){for(let t of Object.keys(e))e[t]="",delete e[t]}var M,U,q,F,W,X,A=x(()=>{"use strict";M=["Digit1","Digit2","Digit3","Digit4","Digit5","Digit6","Digit7","Digit8","Digit9","Digit0"],U=["0","1","2","3","4","5","6","7","8","9"],q=[...M,...Array.from({length:26},(e,t)=>`Key${String.fromCharCode(65+t)}`)],F=[["1","2","3","4","5","6","7","8","9","0"],["q","w","e","r","t","y","u","i","o","p"],["a","s","d","f","g","h","j","k","l"],["z","x","c","v","b","n","m"]],W=[["!","@","#","$","%","^","&","*","(",")"],["Q","W","E","R","T","Y","U","I","O","P"],["A","S","D","F","G","H","J","K","L"],["Z","X","C","V","B","N","M"]],X=[["!","@","#","$","%","^","&","*","(",")"],["-","_","+","=",".","?","/",",",":",";"],["~","[","]","{","}","<",">","|","'",'"']]});function R(e){return e.replace(/^(Key|Digit)/,"")}function f(e,t,o,n){let i=document.createElement("button");if(i.type="button",i.className=e,i.textContent=t,i.dataset.action=o,n)for(let[s,p]of Object.entries(n))i.dataset[s]=p;return i}var V,J,Q,w,N=x(()=>{"use strict";A();V=["Digit1","Digit2","Digit3","Digit4","Digit5","Digit6","Digit7","Digit8","Digit9","Digit0"],J=`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)' opacity='0.22'/%3E%3C/svg%3E")`,Q=`
  :host {
    all: initial;
    position: fixed;
    right: 16px;
    bottom: 16px;
    z-index: 2147483647;
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-size: 12px;
    line-height: 1;
    user-select: none;
  }
  *, *::before, *::after { box-sizing: border-box; }
  button {
    font: inherit;
    color: inherit;
    background: transparent;
    border: 1px solid #334155;
    border-radius: 5px;
    cursor: pointer;
    padding: 0;
    margin: 0;
  }
  .pill {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 7px 11px;
    background: #0f172a;
    color: #e2e8f0;
    border: 1px solid #334155;
    border-radius: 999px;
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.45);
    font-size: 11px;
    letter-spacing: 0.04em;
  }
  .pill:hover { border-color: #38bdf8; }
  .dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #38bdf8;
  }
  .panel {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 10px;
    background: #0f172a;
    color: #e2e8f0;
    border: 1px solid #334155;
    border-radius: 10px;
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.6);
    min-width: 240px;
  }
  .bar, .actions {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
  }
  .bar {
    cursor: grab;
    touch-action: none;
  }
  .bar.dragging { cursor: grabbing; }
  .subbar {
    display: flex;
    align-items: center;
    gap: 4px;
  }
  .subbar .btn {
    flex: 1;
    text-align: center;
    font-size: 10px;
    padding: 3px 6px;
  }
  .chaff {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 8px;
    background: #1e293b;
    border: 1px solid #334155;
    border-radius: 6px;
  }
  .chaff-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }
  .chaff-pill {
    padding: 2px 7px;
    border-radius: 999px;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.05em;
    border: 1px solid #475569;
    color: #94a3b8;
    background: #0f172a;
  }
  .chaff-pill.real {
    border-color: #38bdf8;
    color: #e0f2fe;
    background: #0c4a6e;
  }
  .chaff-count {
    font-size: 10px;
    color: #94a3b8;
  }
  .chaff-hint {
    font-size: 10px;
    color: #cbd5e1;
    letter-spacing: 0.02em;
  }
  .group { display: flex; align-items: center; gap: 4px; }
  .btn {
    padding: 4px 8px;
    font-size: 11px;
    background: #1e293b;
  }
  .btn:hover { border-color: #64748b; }
  .btn.active {
    background: #0c4a6e;
    border-color: #38bdf8;
    color: #e0f2fe;
  }
  .grid-pin {
    display: grid;
    grid-template-columns: repeat(5, 42px);
    gap: 5px;
  }
  .rows {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
  }
  .row {
    display: flex;
    justify-content: center;
    gap: 4px;
  }
  .key {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: 30px;
    height: 34px;
    padding: 6px 4px 2px;
    background: #1e293b;
    border-color: #334155;
  }
  .grid-pin .key {
    min-width: 42px;
    height: 40px;
  }
  .key:hover { border-color: #38bdf8; }
  .ch { font-size: 13px; font-weight: 600; }
  .badge {
    position: absolute;
    top: 2px;
    right: 3px;
    font-size: 9px;
    color: #38bdf8;
    opacity: 0.9;
  }
  .panel.corneal, .pill.corneal {
    background-color: #000000;
    background-image: ${J};
    color: #7f1d1d;
    border-color: #220808;
    box-shadow: none;
  }
  .panel.corneal .dot { background: #7f1d1d; }
  .panel.corneal button {
    background: #000000;
    color: #7f1d1d;
    border-color: #220808;
  }
  .panel.corneal button:hover {
    background: #090202;
    border-color: #450a0a;
  }
  .panel.corneal .btn.active {
    background: #140303;
    border-color: #7f1d1d;
    color: #991b1b;
  }
  .panel.corneal .badge { color: #7f1d1d; }
  .panel.corneal .chaff, .panel.corneal .chaff-pill {
    background: #000000;
    border-color: #220808;
    color: #7f1d1d;
  }
  .panel.corneal .chaff-pill.real {
    background: #140303;
    border-color: #7f1d1d;
    color: #991b1b;
  }
  .panel.corneal .chaff-count, .panel.corneal .chaff-hint { color: #7f1d1d; }
`;w=class{constructor(t){this.callbacks=t}callbacks;host=null;shadow=null;root=null;mode="pass";passMode="chaff";shifted=!1;symMode=!1;antiCorneal=!1;active=!1;spaceHeld=!1;realCount=0;decoyCount=0;chaffGateEl=null;chaffCountEl=null;pos=null;dragOffsetX=0;dragOffsetY=0;dragging=!1;pinMap=null;passwordMap=null;isActive(){return this.active}isChaffActive(){return this.active&&this.mode==="pass"&&this.passMode==="chaff"}setChaffGate(t){this.spaceHeld=t,this.chaffGateEl&&(this.chaffGateEl.textContent=t?"REAL":"DECOY",this.chaffGateEl.className=t?"chaff-pill real":"chaff-pill")}recordChaff(t){t?this.realCount++:this.decoyCount++,this.chaffCountEl&&(this.chaffCountEl.textContent=`R:${this.realCount} \xB7 D:${this.decoyCount}`)}resetChaff(){this.spaceHeld=!1,this.realCount=0,this.decoyCount=0,this.setChaffGate(!1),this.chaffCountEl&&(this.chaffCountEl.textContent="R:0 \xB7 D:0")}showIdle(){this.active=!1,this.resetChaff(),this.clearMaps(),this.ensureMounted(),this.render()}open(t){t&&(this.mode=t),this.active=!0,this.resetChaff(),this.ensureMounted(),this.generateMap(),this.render()}close(){this.active=!1,this.resetChaff(),this.clearMaps(),this.root&&this.render()}hide(){this.stopDrag(),this.active=!1,this.resetChaff(),this.clearMaps(),this.chaffGateEl=null,this.chaffCountEl=null,this.host?.remove(),this.host=null,this.shadow=null,this.root=null}destroy(){this.pos=null,this.hide()}reshuffle(){this.active&&(this.generateMap(),this.render())}onInputCode(t){if(this.active){if(this.mode==="pass"&&this.passMode==="swap"&&this.passwordMap&&t){O(this.passwordMap,t),this.render();return}this.reshuffle()}}lookupCode(t){if(this.active)return this.mode==="pin"?this.pinMap?.codeToChar[t]:this.passwordMap?.codeToChar[t]}clearMaps(){if(this.pinMap&&(b(this.pinMap.codeToChar),this.pinMap.visualOrder.fill(""),this.pinMap.visualOrder.length=0,this.pinMap=null),this.passwordMap){b(this.passwordMap.charToCode),b(this.passwordMap.codeToChar);for(let t of this.passwordMap.rows)t.fill(""),t.length=0;this.passwordMap=null}}generateMap(){this.clearMaps(),this.mode==="pin"?this.pinMap=I():this.passMode!=="chaff"&&(this.passwordMap=H(this.shifted,this.symMode))}ensureMounted(){if(this.host&&this.host.isConnected)return;let t=document.createElement("div");t.dataset.keyveilHost="1";let o=t.attachShadow({mode:"closed"}),n=document.createElement("style");n.textContent=Q;let i=document.createElement("div");o.addEventListener("mousedown",s=>{s.preventDefault()}),o.addEventListener("pointerdown",s=>{s instanceof PointerEvent&&this.handlePointerDown(s)}),o.addEventListener("click",s=>{this.handleClick(s)}),o.append(n,i),document.documentElement.appendChild(t),this.host=t,this.shadow=o,this.root=i}handleClick(t){let o=t.target?.closest("button");if(!o)return;let n=o.dataset.action;if(n==="open")this.callbacks.onRequestOpen();else if(n==="close")this.callbacks.onRequestClose();else if(n==="mode"){let i=o.dataset.mode;i&&i!==this.mode&&(this.mode=i,this.resetChaff(),this.reshuffle())}else if(n==="passmode"){let i=o.dataset.passmode;i&&i!==this.passMode&&(this.passMode=i,this.resetChaff(),this.reshuffle())}else if(n==="corneal")this.antiCorneal=!this.antiCorneal,this.render();else if(n==="shift")this.symMode=!1,this.shifted=!this.shifted,this.reshuffle();else if(n==="sym")this.symMode=!this.symMode,this.reshuffle();else if(n==="backspace")this.callbacks.onBackspace();else if(n==="shuffle")this.reshuffle();else if(n==="char"){let i=o.dataset.char;i!==void 0&&(this.callbacks.onChar(i),this.onInputCode(this.mode==="pass"?this.passwordMap?.charToCode[i]:void 0))}}handlePointerDown(t){if(t.button!==0||!this.active||!this.host)return;let o=t.target;if(!o?.closest(".bar")||o.closest("button"))return;t.preventDefault();let n=this.host.getBoundingClientRect();this.dragOffsetX=t.clientX-n.left,this.dragOffsetY=t.clientY-n.top,this.dragging=!0,this.root?.querySelector(".bar")?.classList.add("dragging"),window.addEventListener("pointermove",this.onPointerMove),window.addEventListener("pointerup",this.onPointerUp),window.addEventListener("pointercancel",this.onPointerUp)}onPointerMove=t=>{!this.dragging||!this.host||this.setPosition(t.clientX-this.dragOffsetX,t.clientY-this.dragOffsetY)};onPointerUp=()=>{this.stopDrag()};stopDrag(){this.dragging&&(this.dragging=!1,this.root?.querySelector(".bar")?.classList.remove("dragging"),window.removeEventListener("pointermove",this.onPointerMove),window.removeEventListener("pointerup",this.onPointerUp),window.removeEventListener("pointercancel",this.onPointerUp))}setPosition(t,o){if(!this.host)return;let n=Math.max(0,window.innerWidth-this.host.offsetWidth),i=Math.max(0,window.innerHeight-this.host.offsetHeight),s=Math.min(Math.max(0,t),n),p=Math.min(Math.max(0,o),i);this.pos={x:s,y:p},this.host.style.left=`${s}px`,this.host.style.top=`${p}px`,this.host.style.right="auto",this.host.style.bottom="auto"}applyPosition(){this.host&&(this.active&&this.pos?this.setPosition(this.pos.x,this.pos.y):(this.host.style.left="",this.host.style.top="",this.host.style.right="",this.host.style.bottom=""))}render(){if(!this.root)return;if(this.chaffGateEl=null,this.chaffCountEl=null,this.root.replaceChildren(),!this.active){this.applyPosition();let r=f(this.antiCorneal?"pill corneal":"pill","","open"),c=document.createElement("span");c.className="dot";let a=document.createElement("span");a.textContent="KEYVEIL \xB7 Alt+K",r.append(c,a),this.root.appendChild(r);return}let t=document.createElement("div");t.className=this.antiCorneal?"panel corneal":"panel";let o=document.createElement("div");o.className="bar";let n=document.createElement("div");n.className="group",n.append(f(`btn${this.mode==="pin"?" active":""}`,"PIN","mode",{mode:"pin"}),f(`btn${this.mode==="pass"?" active":""}`,"PASS","mode",{mode:"pass"}));let i=document.createElement("div");if(i.className="group",i.append(f(`btn${this.antiCorneal?" active":""}`,"Anti-Corneal","corneal"),f("btn","\xD7","close")),o.append(n,i),t.appendChild(o),this.mode==="pass"){let r=document.createElement("div");r.className="subbar",r.append(f(`btn${this.passMode==="chaff"?" active":""}`,"CHAFF","passmode",{passmode:"chaff"}),f(`btn${this.passMode==="swap"?" active":""}`,"SWAP","passmode",{passmode:"swap"}),f(`btn${this.passMode==="full"?" active":""}`,"FULL","passmode",{passmode:"full"})),t.appendChild(r)}if(this.mode==="pin"&&this.pinMap){let r=document.createElement("div");r.className="grid-pin";for(let c of V){let a=this.pinMap.codeToChar[c]??"";r.appendChild(this.makeKeyButton(a,R(c)))}t.appendChild(r)}else if(this.mode==="pass"&&this.passMode==="chaff"){let r=document.createElement("div");r.className="chaff";let c=document.createElement("div");c.className="chaff-top";let a=document.createElement("span");a.className=this.spaceHeld?"chaff-pill real":"chaff-pill",a.textContent=this.spaceHeld?"REAL":"DECOY";let h=document.createElement("span");h.className="chaff-count",h.textContent=`R:${this.realCount} \xB7 D:${this.decoyCount}`,c.append(a,h);let u=document.createElement("div");u.className="chaff-hint",u.textContent="HOLD SPACE = REAL \xB7 RELEASE = DECOY",r.append(c,u),t.appendChild(r),this.chaffGateEl=a,this.chaffCountEl=h}else if(this.mode==="pass"&&this.passwordMap){let r=document.createElement("div");r.className="rows";for(let c of this.passwordMap.rows){let a=document.createElement("div");a.className="row";for(let h of c){let u=this.passwordMap.charToCode[h]??"";a.appendChild(this.makeKeyButton(h,R(u)))}r.appendChild(a)}t.appendChild(r)}let s=document.createElement("div");s.className="actions";let p=document.createElement("div");p.className="group",this.mode==="pass"&&this.passMode!=="chaff"&&p.append(f(`btn${!this.symMode&&this.shifted?" active":""}`,"Shift","shift"),f(`btn${this.symMode?" active":""}`,"SYM","sym")),this.isChaffActive()||p.appendChild(f("btn","Shuffle","shuffle")),s.append(p,f("btn","\u232B","backspace")),t.appendChild(s),this.root.appendChild(t),this.applyPosition()}makeKeyButton(t,o){let n=f("key","","char",{char:t}),i=document.createElement("span");i.className="badge",i.textContent=o;let s=document.createElement("span");return s.className="ch",s.textContent=t,n.append(i,s),n}}});function $(e,t,o,n,i,s){K?K.call(e,t):e.value=t,n&&e.setSelectionRange(o,o),e.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0,inputType:i,data:s})),e.dispatchEvent(new Event("change",{bubbles:!0}))}function C(e,t){let o=e.value,n=e.selectionStart!==null&&e.selectionEnd!==null,i=e.selectionStart??o.length,s=e.selectionEnd??o.length;$(e,o.slice(0,i)+t+o.slice(s),i+t.length,n,"insertText",t)}function k(e){let t=e.value;if(!t)return;let o=e.selectionStart!==null&&e.selectionEnd!==null,n=e.selectionStart??t.length,i=e.selectionEnd??t.length;if(n===i&&n===0)return;let s=n===i?n-1:n;$(e,t.slice(0,s)+t.slice(i),s,o,"deleteContentBackward",null)}function y(e){if(!(e instanceof HTMLInputElement))return!1;if(e.type==="password")return!0;let t=e.getAttribute("autocomplete");return t&&t.toLowerCase().split(/\s+/).some(o=>Z.has(o))?!0:e.inputMode.toLowerCase()==="numeric"&&e.maxLength>0&&e.maxLength<=8}var Z,K,B=x(()=>{"use strict";Z=new Set(["one-time-code","current-password","new-password"]),K=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value")?.set});var oe=z(()=>{N();B();var l=null,G=!1,m=!1,v=null;function ee(e){let t=(e.getAttribute("autocomplete")??"").toLowerCase();return e.inputMode.toLowerCase()==="numeric"||t.split(/\s+/).includes("one-time-code")?"pin":"pass"}var d=new w({onChar:e=>{l&&C(l,e)},onBackspace:()=>{l&&k(l)},onRequestOpen:()=>Y(),onRequestClose:()=>E()});function L(e){e!==G&&(G=e,e?(window.addEventListener("keydown",g,!0),window.addEventListener("keypress",g,!0),window.addEventListener("keyup",g,!0)):(window.removeEventListener("keydown",g,!0),window.removeEventListener("keypress",g,!0),window.removeEventListener("keyup",g,!0)))}function Y(){l&&(d.open(ee(l)),L(!0))}function E(){m=!1,L(!1),l?d.close():d.hide()}function T(){v!==null&&(window.clearTimeout(v),v=null)}function D(){T(),m=!1,L(!1),l=null,d.hide()}function _(e){return e.altKey&&!e.ctrlKey&&!e.metaKey&&e.code==="KeyK"}function te(e){!l||d.isActive()||!_(e)||(e.preventDefault(),e.stopImmediatePropagation(),Y())}function g(e){if(!(!d.isActive()||!l)){if(e.type==="keydown"&&_(e)){e.preventDefault(),e.stopImmediatePropagation(),E();return}if(e.key==="Escape"){e.preventDefault(),e.stopImmediatePropagation(),e.type==="keydown"&&E();return}if(e.key==="Enter"||e.key==="Tab"){e.type==="keydown"&&E();return}if(e.key==="Backspace"){e.preventDefault(),e.stopImmediatePropagation(),e.type==="keydown"&&k(l);return}if(d.isChaffActive()||(m=!1),d.isChaffActive()){if(e.code==="Space"){e.preventDefault(),e.stopImmediatePropagation(),e.type==="keydown"&&!m?(m=!0,d.setChaffGate(!0)):e.type==="keyup"&&(m=!1,d.setChaffGate(!1));return}if(!e.ctrlKey&&!e.metaKey&&!e.altKey&&e.key.length===1){e.preventDefault(),e.stopImmediatePropagation(),e.type==="keydown"&&!e.repeat&&(m?(C(l,e.key),d.recordChaff(!0)):d.recordChaff(!1));return}return}if(!e.ctrlKey&&!e.metaKey&&!e.altKey){let t=d.lookupCode(e.code);if(t!==void 0){e.preventDefault(),e.stopImmediatePropagation(),e.type==="keydown"&&!e.repeat&&(C(l,t),d.onInputCode(e.code));return}e.key.length===1&&(e.preventDefault(),e.stopImmediatePropagation())}}}function j(e){let t=e.composedPath?.();return(t&&t.length>0?t[0]:e.target)??null}function ne(){let e=document.activeElement;for(;e?.shadowRoot?.activeElement;)e=e.shadowRoot.activeElement;return e}document.addEventListener("focusin",e=>{let t=j(e);if(y(t)){T(),l!==t&&(l=t,d.isActive()||d.showIdle());return}l&&t!==l&&D()},!0);document.addEventListener("focusout",e=>{!l||j(e)!==l||(T(),v=window.setTimeout(()=>{v=null;let t=ne();if(y(t)){l=t,d.isActive()||d.showIdle();return}D()},30))},!0);document.addEventListener("visibilitychange",()=>{document.hidden&&l&&D()});window.addEventListener("blur",()=>{m&&(m=!1,d.setChaffGate(!1))});window.addEventListener("keydown",te,!0);y(document.activeElement)&&(l=document.activeElement,d.showIdle())});oe();})();
