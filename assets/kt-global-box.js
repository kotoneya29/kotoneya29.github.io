(()=>{"use strict";
const A=["case-a-detail","case-b-detail"];let serial=0;
const shown=n=>!!(n&&n.getClientRects().length&&getComputedStyle(n).visibility!=="hidden"&&!n.hidden);
const fixed=n=>shown(n)&&["sticky","fixed"].includes(getComputedStyle(n).position);
function move(box,trigger,tail){
 if(!box||!trigger)return;const seq=++serial;
 requestAnimationFrame(()=>requestAnimationFrame(()=>{
  if(seq!==serial||!box.isConnected||!shown(trigger))return;
  const topNodes=[...document.querySelectorAll(".k-site-header,#v47nav,#app .journey")].filter(fixed);
  const head=topNodes.reduce((sum,n)=>sum+n.getBoundingClientRect().height,8);
  const foot=[...document.querySelectorAll("#v47bottom,.v13-bottom")].filter(fixed).reduce((v,n)=>Math.max(v,n.getBoundingClientRect().height),0);
  const low=Math.max(head+1,(window.visualViewport?.height||innerHeight)-foot-8);
  const b=box.getBoundingClientRect(),t=trigger.getBoundingClientRect(),e=tail&&shown(tail)?tail.getBoundingClientRect():b;
  const first=Math.min(b.top,t.top),last=Math.max(b.bottom,t.bottom,e.bottom),space=low-head;
  let delta=last-first>space?first-head:first<head?first-head:last>low?last-low:0;
  if(Math.abs(delta)>2)window.scrollTo({top:Math.max(0,window.scrollY+delta),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
 }));
}
window.ktGlobalBoxScroll=move;
function mark(control,on){
 if(!control)return;
 if(!control.classList.contains("kt-global-toggle"))control.classList.add("kt-global-toggle");
 if(control.getAttribute("aria-expanded")!==String(on))control.setAttribute("aria-expanded",String(on));
 let span=control.querySelector(":scope > .kt-global-mark");
 if(!span){span=document.createElement("span");span.className="kt-global-mark";span.setAttribute("aria-hidden","true");control.append(span)}
 const value=on?"−":"＋";if(span.textContent!==value)span.textContent=value;
 // The final three disclosures retain the one common mark, not legacy marks.
 if(control.matches("#app .final-tree details.v50-change > summary")){
   for(const n of [...control.children]){if(n===span||n.matches(".v50-number,.v50-summary-text"))continue;if(n.matches(".kt-global-mark,.v50-chevron")||/^[＋+−－\-⌄▾▸]$/.test(n.textContent.trim()))n.remove()}
   for(const n of [...control.querySelectorAll(".v50-summary-text span")])if(/^[＋+−－\-⌄▾▸]$/.test(n.textContent.trim()))n.remove();
 }
}
function caseTarget(control){
 if(!control)return null;let id=control.getAttribute("aria-controls");
 if(!A.includes(id)){const parent=control.closest(".cases-overview article");if(parent){const list=[...parent.parentElement.querySelectorAll(":scope > article")];id=A[list.indexOf(parent)]}}
 return A.includes(id)?document.getElementById(id):null;
}
function sync(){
 document.querySelectorAll("details").forEach(d=>{
  const s=d.querySelector(":scope > summary");if(!s)return;
  if(!s.dataset.ktGlobalLabel){s.dataset.ktGlobalLabel="1";const f=s.firstChild;if(f?.nodeType===3)f.textContent=f.textContent.replace(/^\s*[＋+−－-]\s*/,"")}
  mark(s,d.open&&!d.hidden);
 });
 document.querySelectorAll("#sales-cases .rc15-choicebar button,#sales-cases .cases-overview .cases-jump,#v30case-host .cases-overview .cases-jump").forEach(b=>{
  const d=caseTarget(b);if(d)mark(b,d.open&&!d.hidden);
 });
 // For the household result cards and four-question disclosures, use their existing explicit marks.
 document.querySelectorAll("#v60-household .kt3-tile[aria-expanded],#v60-household .kt5-four-button[aria-expanded]").forEach(b=>{
  const m=b.querySelector(".kt3-arrow,.kt5-plus");if(!m)return;const v=b.getAttribute("aria-expanded")==="true"?"−":"＋";if(m.textContent!==v)m.textContent=v;if(!m.classList.contains("kt-global-existing"))m.classList.add("kt-global-existing");
 });
}
let queued=false;function schedule(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;sync()})}
document.addEventListener("click",e=>{
 const control=e.target.closest("#sales-cases .rc15-choicebar button,#sales-cases .cases-overview article,#v30case-host .cases-overview article");
 if(control){const trigger=control.matches("article")?control.querySelector(".cases-jump"):control;const d=caseTarget(trigger);if(!d)return;
  const was=d.open&&!d.hidden;requestAnimationFrame(()=>{sync();if(!was&&d.open&&!d.hidden){const summary=d.querySelector(":scope > summary");const top=shown(summary)?summary:trigger;move(shown(summary)?d:trigger,top,d)}});return;
 }
 const s=e.target.closest("details > summary");if(s){const d=s.parentElement,was=d.open&&!d.hidden;requestAnimationFrame(()=>{sync();if(!was&&d.open&&!d.hidden)move(d,s,null)})}
},true);
document.addEventListener("toggle",schedule,true);new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["open","hidden","aria-expanded","aria-pressed","aria-current"]});window.addEventListener("resize",schedule,{passive:true});sync();
})();