(()=>{
"use strict";const app=document.getElementById("app");if(!app)return;
const visible=n=>!!(n&&n.isConnected&&!n.hidden&&n.getClientRects().length&&getComputedStyle(n).visibility!=="hidden");
let seq=0;
function bounds(){
 const vh=window.visualViewport?.height||innerHeight;
 let upper=8,lower=vh-8;
 const nodes=[...document.querySelectorAll(".k-site-header,#v47nav,#app .journey,#v47bottom,.v13-bottom")].filter(visible);
 for(const n of nodes){const pos=getComputedStyle(n).position;if(pos!=="fixed"&&pos!=="sticky")continue;const r=n.getBoundingClientRect();if(r.top<vh/2&&r.bottom>0)upper=Math.max(upper,r.bottom+8);else if(r.bottom>=vh-16&&r.top<vh)lower=Math.min(lower,r.top-8)}
 return {upper,lower:Math.max(upper+1,lower)}
}
function reveal(trigger,box,tail){
 const token=++seq;requestAnimationFrame(()=>requestAnimationFrame(()=>{
 if(token!==seq||!visible(trigger)||!visible(box))return;const {upper,lower}=bounds();
 const t=trigger.getBoundingClientRect(),b=box.getBoundingClientRect(),e=visible(tail)?tail.getBoundingClientRect():b;
 const first=Math.min(t.top,b.top),last=Math.max(t.bottom,b.bottom,e.bottom),space=lower-upper;
 // When the complete expanded area is taller than viewport, anchor on the
 // actual minus control, rather than the top of a large choice grid.
 const delta=last-first>space?t.top-upper:first<upper?first-upper:last>lower?last-lower:0;
 if(Math.abs(delta)>2)window.scrollTo({top:Math.max(0,scrollY+delta),behavior:"instant"});
 }))
}
window.kt14Reveal=reveal;
function markTree(fin){const graphic=fin.querySelector(".concept-tree-graphic"),tabs=fin.querySelector(".concept-tree-tabs"),ex=fin.querySelector(".concept-tree-explain");if(!graphic||!tabs||!ex)return;const part=graphic.dataset.spot||"";for(const btn of tabs.querySelectorAll("[data-tree-part]")){const k=btn.dataset.treePart,has=!!ex.querySelector('[data-tree-content="'+k+'"]');if(!has)continue;const active=part===k;let m=btn.querySelector(".k14-tree-mark");if(!m){m=document.createElement("span");m.className="k14-tree-mark";m.setAttribute("aria-hidden","true");btn.append(m)}const text=active?"−":"＋";if(m.textContent!==text)m.textContent=text;if(btn.getAttribute("aria-expanded")!==String(active))btn.setAttribute("aria-expanded",String(active))}}
function setup(){
 const fin=app.querySelector(".final-tree.v50-ready[data-k12='1']");if(!fin)return;
 if(fin.dataset.k14){markTree(fin);return}
 const tree=fin.querySelector(".concept-tree[data-tree-block]"),grid=tree?.querySelector(".v50-grid"),left=grid?.querySelector(".v50-image"),right=grid?.querySelector(".v50-method"),bottom=tree?.querySelector(".v50-bottom");
 const graphic=left?.querySelector(".concept-tree-graphic"),tabs=bottom?.querySelector(".concept-tree-tabs"),ex=bottom?.querySelector(".concept-tree-explain"),pdca=right?.querySelector(".v50-pdca");
 if(!tree||!grid||!left||!right||!bottom||!graphic||!tabs||!ex||!pdca)return;
 // Move the existing nodes, not a second copy. Keep handlers on original tree.
 fin.dataset.k14="1";tree.classList.add("k14-final");left.append(bottom);bottom.classList.remove("v50-bottom");bottom.classList.add("k14-under-tree");right.append(pdca);markTree(fin);
 if(new URLSearchParams(location.search).get("topic")==="travel"){const op=fin.closest(".final-section")?.querySelector(".final-opening");if(op)op.textContent="親族合同旅行で体験した、分担・決裁・立替と回収を一本の木に重ねてみましょう。"}
}
let pending=false;function schedule(){if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;setup()})}}new MutationObserver(schedule).observe(app,{childList:true,subtree:true,attributes:true,attributeFilter:["data-spot","aria-pressed"]});schedule();
// Existing v47 captures tree clicks at final-tree; listen higher in capture
// and inspect resulting state only after its established handler has run.
document.addEventListener("click",e=>{
 const fin=e.target.closest(".final-tree[data-k14='1']");if(!fin)return;
 const button=e.target.closest("[data-tree-part]"),summary=e.target.closest("details.v50-change > summary");
 if(button){
   // Own the final tree click before legacy handlers, including touch layouts.
   e.preventDefault();e.stopImmediatePropagation();const graphic=fin.querySelector(".concept-tree-graphic"),key=button.dataset.treePart;
   if(!graphic||!key)return;const next=graphic.dataset.spot===key?"":key;graphic.dataset.spot=next;
   fin.querySelectorAll("[data-tree-part]").forEach(btn=>{const active=btn.dataset.treePart===next;btn.setAttribute("aria-pressed",String(active));btn.classList.toggle("selected",active)});
   fin.querySelectorAll("[data-tree-content]").forEach(el=>el.hidden=el.dataset.treeContent!==(next||"overview"));markTree(fin);
   const tab=fin.querySelector('.concept-tree-tabs [data-tree-part="'+key+'"]');
   if(next){fin.querySelectorAll("details.v50-change[open]").forEach(d=>d.open=false);const content=fin.querySelector('.concept-tree-explain [data-tree-content="'+next+'"]');if(tab&&content)reveal(tab.querySelector(".k14-tree-mark")||tab,content,content)}
   else if(tab)reveal(tab,tab,tab);return
 }
 if(summary){const d=summary.parentElement;requestAnimationFrame(()=>{if(!d.open){reveal(summary,summary,summary);return}fin.querySelectorAll("details.v50-change[open]").forEach(x=>{if(x!==d)x.open=false});const graphic=fin.querySelector(".concept-tree-graphic");if(graphic?.dataset.spot){graphic.dataset.spot='';fin.querySelectorAll('[data-tree-part]').forEach(b=>{b.setAttribute('aria-pressed','false');b.classList.remove('selected')});fin.querySelectorAll('[data-tree-content]').forEach(b=>b.hidden=b.dataset.treeContent!=='overview');markTree(fin)}reveal(summary,d,d)})}
},true);
})();

(()=>{if(window.kt19PdcaInstalled)return;window.kt19PdcaInstalled=true;const svg='<svg class="k19-pdca" viewBox="0 0 340 200" role="img" aria-label="PDCAの循環">'+[[5,5,"P｜計画","予算・仮説","#a67c35","#faf2e1"],[215,5,"D｜実行","判断・行動","#357a54","#eaf4ec"],[215,140,"C｜検証","実績・差異","#82649e","#f1ebf7"],[5,140,"A｜改善","次の判断","#527e9b","#eaf2f8"]].map(([x,y,t,d,c,b])=>'<rect x="'+x+'" y="'+y+'" width="120" height="55" rx="6" fill="'+b+'" stroke="'+c+'"/><text x="'+(x+60)+'" y="'+(y+23)+'" text-anchor="middle" font-size="15" font-weight="bold" fill="'+c+'">'+t+'</text><text x="'+(x+60)+'" y="'+(y+42)+'" text-anchor="middle" font-size="11" fill="'+c+'">'+d+'</text>').join("")+'<g stroke="#769286" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M137 32H202M194 25L202 32L194 39M275 70V130M268 122L275 130L282 122M202 168H137M145 161L137 168L145 175M65 130V70M58 78L65 70L72 78"/></g><rect x="98" y="74" width="144" height="54" rx="6" fill="#edf0f3" stroke="#a8b4af"/><text x="170" y="94" text-anchor="middle" font-size="13" font-weight="bold" fill="#374650">共通の目的</text><text x="170" y="114" text-anchor="middle" font-size="12" fill="#52616e">数字・ルール</text></svg>';function patch(){const app=document.querySelector("#app");if(!app)return;const opening=app.querySelector(".final-opening");if(opening&&/親族合同旅行|親族旅行|家族旅行/.test(opening.textContent))opening.textContent="ボーナスの使い道で体験した、入金と支払いのタイミングを一本の木に重ねてみましょう。";for(const n of app.querySelectorAll(".k12-pdca-cycle")){if(!n.querySelector(".k19-pdca")){n.innerHTML=svg;n.dataset.k19Pdca="1";n.style.cssText+=";display:block!important;width:100%;height:auto!important;min-height:0!important;position:relative!important;grid-template:none!important;aspect-ratio:auto!important"}}}let q=false;function schedule(){if(q)return;q=true;requestAnimationFrame(()=>{q=false;patch()})}new MutationObserver(schedule).observe(document.documentElement,{childList:true,subtree:true});schedule()})();
