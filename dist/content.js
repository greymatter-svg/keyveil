"use strict";(()=>{var w=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(o){throw n=[o],o}};var $=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}};function X(e,t){let n=4294967296-4294967296%e,o;do crypto.getRandomValues(t),o=t[0];while(o>=n);return o%e}function T(e){let t=[...e],n=new Uint32Array(1);for(let o=t.length-1;o>0;o--){let i=X(o+1,n),s=t[o];t[o]=t[i],t[i]=s}return t}function P(){let e=T(j),t={};for(let n=0;n<y.length;n++)t[y[n]]=e[n];return{visualOrder:e,codeToChar:t}}function D(e,t=!1){let n=t?W:e?z:U,o=T(q),i={},s={},l=0;for(let a of n)for(let p of a){let c=o[l++];i[p]=c,s[c]=p}return{rows:n.map(a=>[...a]),charToCode:i,codeToChar:s}}function m(e){for(let t of Object.keys(e))e[t]="",delete e[t]}var y,j,q,U,z,W,S=w(()=>{"use strict";y=["Digit1","Digit2","Digit3","Digit4","Digit5","Digit6","Digit7","Digit8","Digit9","Digit0"],j=["0","1","2","3","4","5","6","7","8","9"],q=[...y,...Array.from({length:26},(e,t)=>`Key${String.fromCharCode(65+t)}`)],U=[["1","2","3","4","5","6","7","8","9","0"],["q","w","e","r","t","y","u","i","o","p"],["a","s","d","f","g","h","j","k","l"],["z","x","c","v","b","n","m"]],z=[["!","@","#","$","%","^","&","*","(",")"],["Q","W","E","R","T","Y","U","I","O","P"],["A","S","D","F","G","H","J","K","L"],["Z","X","C","V","B","N","M"]],W=[["!","@","#","$","%","^","&","*","(",")"],["-","_","+","=",".","?","/",",",":",";"],["~","[","]","{","}","<",">","|","'",'"']]});function I(e){return e.replace(/^(Key|Digit)/,"")}function u(e,t,n,o){let i=document.createElement("button");if(i.type="button",i.className=e,i.textContent=t,i.dataset.action=n,o)for(let[s,l]of Object.entries(o))i.dataset[s]=l;return i}var F,G,V,g,O=w(()=>{"use strict";S();F=["Digit1","Digit2","Digit3","Digit4","Digit5","Digit6","Digit7","Digit8","Digit9","Digit0"],G=`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)' opacity='0.22'/%3E%3C/svg%3E")`,V=`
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
    background-image: ${G};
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
`;g=class{constructor(t){this.callbacks=t}callbacks;host=null;shadow=null;root=null;mode="pass";shifted=!1;symMode=!1;antiCorneal=!1;active=!1;pos=null;dragOffsetX=0;dragOffsetY=0;dragging=!1;pinMap=null;passwordMap=null;isActive(){return this.active}showIdle(){this.active=!1,this.clearMaps(),this.ensureMounted(),this.render()}open(t){t&&(this.mode=t),this.active=!0,this.ensureMounted(),this.generateMap(),this.render()}close(){this.active=!1,this.clearMaps(),this.root&&this.render()}hide(){this.stopDrag(),this.active=!1,this.clearMaps(),this.host?.remove(),this.host=null,this.shadow=null,this.root=null}destroy(){this.pos=null,this.hide()}reshuffle(){this.active&&(this.generateMap(),this.render())}lookupCode(t){if(this.active)return this.mode==="pin"?this.pinMap?.codeToChar[t]:this.passwordMap?.codeToChar[t]}clearMaps(){if(this.pinMap&&(m(this.pinMap.codeToChar),this.pinMap.visualOrder.fill(""),this.pinMap.visualOrder.length=0,this.pinMap=null),this.passwordMap){m(this.passwordMap.charToCode),m(this.passwordMap.codeToChar);for(let t of this.passwordMap.rows)t.fill(""),t.length=0;this.passwordMap=null}}generateMap(){this.clearMaps(),this.mode==="pin"?this.pinMap=P():this.passwordMap=D(this.shifted,this.symMode)}ensureMounted(){if(this.host&&this.host.isConnected)return;let t=document.createElement("div");t.dataset.keyveilHost="1";let n=t.attachShadow({mode:"closed"}),o=document.createElement("style");o.textContent=V;let i=document.createElement("div");n.addEventListener("mousedown",s=>{s.preventDefault()}),n.addEventListener("pointerdown",s=>{s instanceof PointerEvent&&this.handlePointerDown(s)}),n.addEventListener("click",s=>{this.handleClick(s)}),n.append(o,i),document.documentElement.appendChild(t),this.host=t,this.shadow=n,this.root=i}handleClick(t){let n=t.target?.closest("button");if(!n)return;let o=n.dataset.action;if(o==="open")this.callbacks.onRequestOpen();else if(o==="close")this.callbacks.onRequestClose();else if(o==="mode"){let i=n.dataset.mode;i&&i!==this.mode&&(this.mode=i,this.reshuffle())}else if(o==="corneal")this.antiCorneal=!this.antiCorneal,this.render();else if(o==="shift")this.symMode=!1,this.shifted=!this.shifted,this.reshuffle();else if(o==="sym")this.symMode=!this.symMode,this.reshuffle();else if(o==="backspace")this.callbacks.onBackspace();else if(o==="shuffle")this.reshuffle();else if(o==="char"){let i=n.dataset.char;i!==void 0&&(this.callbacks.onChar(i),this.reshuffle())}}handlePointerDown(t){if(t.button!==0||!this.active||!this.host)return;let n=t.target;if(!n?.closest(".bar")||n.closest("button"))return;t.preventDefault();let o=this.host.getBoundingClientRect();this.dragOffsetX=t.clientX-o.left,this.dragOffsetY=t.clientY-o.top,this.dragging=!0,this.root?.querySelector(".bar")?.classList.add("dragging"),window.addEventListener("pointermove",this.onPointerMove),window.addEventListener("pointerup",this.onPointerUp),window.addEventListener("pointercancel",this.onPointerUp)}onPointerMove=t=>{!this.dragging||!this.host||this.setPosition(t.clientX-this.dragOffsetX,t.clientY-this.dragOffsetY)};onPointerUp=()=>{this.stopDrag()};stopDrag(){this.dragging&&(this.dragging=!1,this.root?.querySelector(".bar")?.classList.remove("dragging"),window.removeEventListener("pointermove",this.onPointerMove),window.removeEventListener("pointerup",this.onPointerUp),window.removeEventListener("pointercancel",this.onPointerUp))}setPosition(t,n){if(!this.host)return;let o=Math.max(0,window.innerWidth-this.host.offsetWidth),i=Math.max(0,window.innerHeight-this.host.offsetHeight),s=Math.min(Math.max(0,t),o),l=Math.min(Math.max(0,n),i);this.pos={x:s,y:l},this.host.style.left=`${s}px`,this.host.style.top=`${l}px`,this.host.style.right="auto",this.host.style.bottom="auto"}applyPosition(){this.host&&(this.active&&this.pos?this.setPosition(this.pos.x,this.pos.y):(this.host.style.left="",this.host.style.top="",this.host.style.right="",this.host.style.bottom=""))}render(){if(!this.root)return;if(this.root.replaceChildren(),!this.active){this.applyPosition();let a=u(this.antiCorneal?"pill corneal":"pill","","open"),p=document.createElement("span");p.className="dot";let c=document.createElement("span");c.textContent="KEYVEIL \xB7 Alt+K",a.append(p,c),this.root.appendChild(a);return}let t=document.createElement("div");t.className=this.antiCorneal?"panel corneal":"panel";let n=document.createElement("div");n.className="bar";let o=document.createElement("div");o.className="group",o.append(u(`btn${this.mode==="pin"?" active":""}`,"PIN","mode",{mode:"pin"}),u(`btn${this.mode==="pass"?" active":""}`,"PASS","mode",{mode:"pass"}));let i=document.createElement("div");if(i.className="group",i.append(u(`btn${this.antiCorneal?" active":""}`,"Anti-Corneal","corneal"),u("btn","\xD7","close")),n.append(o,i),t.appendChild(n),this.mode==="pin"&&this.pinMap){let a=document.createElement("div");a.className="grid-pin";for(let p of F){let c=this.pinMap.codeToChar[p]??"";a.appendChild(this.makeKeyButton(c,I(p)))}t.appendChild(a)}else if(this.mode==="pass"&&this.passwordMap){let a=document.createElement("div");a.className="rows";for(let p of this.passwordMap.rows){let c=document.createElement("div");c.className="row";for(let L of p){let Y=this.passwordMap.charToCode[L]??"";c.appendChild(this.makeKeyButton(L,I(Y)))}a.appendChild(c)}t.appendChild(a)}let s=document.createElement("div");s.className="actions";let l=document.createElement("div");l.className="group",this.mode==="pass"&&l.append(u(`btn${!this.symMode&&this.shifted?" active":""}`,"Shift","shift"),u(`btn${this.symMode?" active":""}`,"SYM","sym")),l.appendChild(u("btn","Shuffle","shuffle")),s.append(l,u("btn","\u232B","backspace")),t.appendChild(s),this.root.appendChild(t),this.applyPosition()}makeKeyButton(t,n){let o=u("key","","char",{char:t}),i=document.createElement("span");i.className="badge",i.textContent=n;let s=document.createElement("span");return s.className="ch",s.textContent=t,o.append(i,s),o}}});function R(e,t,n,o,i,s){H?H.call(e,t):e.value=t,o&&e.setSelectionRange(n,n),e.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0,inputType:i,data:s})),e.dispatchEvent(new Event("change",{bubbles:!0}))}function E(e,t){let n=e.value,o=e.selectionStart!==null&&e.selectionEnd!==null,i=e.selectionStart??n.length,s=e.selectionEnd??n.length;R(e,n.slice(0,i)+t+n.slice(s),i+t.length,o,"insertText",t)}function x(e){let t=e.value;if(!t)return;let n=e.selectionStart!==null&&e.selectionEnd!==null,o=e.selectionStart??t.length,i=e.selectionEnd??t.length;if(o===i&&o===0)return;let s=o===i?o-1:o;R(e,t.slice(0,s)+t.slice(i),s,n,"deleteContentBackward",null)}function v(e){if(!(e instanceof HTMLInputElement))return!1;if(e.type==="password")return!0;let t=e.getAttribute("autocomplete");return t&&t.toLowerCase().split(/\s+/).some(n=>J.has(n))?!0:e.inputMode.toLowerCase()==="numeric"&&e.maxLength>0&&e.maxLength<=8}var J,H,A=w(()=>{"use strict";J=new Set(["one-time-code","current-password","new-password"]),H=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value")?.set});var te=$(()=>{O();A();var r=null,K=!1,f=null;function Q(e){let t=(e.getAttribute("autocomplete")??"").toLowerCase();return e.inputMode.toLowerCase()==="numeric"||t.split(/\s+/).includes("one-time-code")?"pin":"pass"}var d=new g({onChar:e=>{r&&E(r,e)},onBackspace:()=>{r&&x(r)},onRequestOpen:()=>N(),onRequestClose:()=>b()});function M(e){e!==K&&(K=e,e?(window.addEventListener("keydown",h,!0),window.addEventListener("keypress",h,!0),window.addEventListener("keyup",h,!0)):(window.removeEventListener("keydown",h,!0),window.removeEventListener("keypress",h,!0),window.removeEventListener("keyup",h,!0)))}function N(){r&&(d.open(Q(r)),M(!0))}function b(){M(!1),r?d.close():d.hide()}function C(){f!==null&&(window.clearTimeout(f),f=null)}function k(){C(),M(!1),r=null,d.hide()}function B(e){return e.altKey&&!e.ctrlKey&&!e.metaKey&&e.code==="KeyK"}function Z(e){!r||d.isActive()||!B(e)||(e.preventDefault(),e.stopImmediatePropagation(),N())}function h(e){if(!(!d.isActive()||!r)){if(e.type==="keydown"&&B(e)){e.preventDefault(),e.stopImmediatePropagation(),b();return}if(e.key==="Escape"){e.preventDefault(),e.stopImmediatePropagation(),e.type==="keydown"&&b();return}if(e.key==="Enter"||e.key==="Tab"){e.type==="keydown"&&b();return}if(e.key==="Backspace"){e.preventDefault(),e.stopImmediatePropagation(),e.type==="keydown"&&x(r);return}if(!e.ctrlKey&&!e.metaKey&&!e.altKey){let t=d.lookupCode(e.code);if(t!==void 0){e.preventDefault(),e.stopImmediatePropagation(),e.type==="keydown"&&!e.repeat&&(E(r,t),d.reshuffle());return}e.key.length===1&&(e.preventDefault(),e.stopImmediatePropagation())}}}function _(e){let t=e.composedPath?.();return(t&&t.length>0?t[0]:e.target)??null}function ee(){let e=document.activeElement;for(;e?.shadowRoot?.activeElement;)e=e.shadowRoot.activeElement;return e}document.addEventListener("focusin",e=>{let t=_(e);if(v(t)){C(),r!==t&&(r=t,d.isActive()||d.showIdle());return}r&&t!==r&&k()},!0);document.addEventListener("focusout",e=>{!r||_(e)!==r||(C(),f=window.setTimeout(()=>{f=null;let t=ee();if(v(t)){r=t,d.isActive()||d.showIdle();return}k()},30))},!0);document.addEventListener("visibilitychange",()=>{document.hidden&&r&&k()});window.addEventListener("keydown",Z,!0);v(document.activeElement)&&(r=document.activeElement,d.showIdle())});te();})();
