(()=>{
const app=document.getElementById("app");if(!app)return;
const E=(tag,cls,t)=>{const n=document.createElement(tag);n.className=cls||"";if(t!==undefined)n.textContent=t;return n};
const steps=[
 {label:"役割分担",entry:"家族3人・旅行予算10万円",question:"誰が何を準備する？",out:"担当と残る準備を共有",next:"担当ごとに予約条件を確認",company:"業務分担",metric:"担当・作業量・引継ぎ",work:"作業と担当を決める"},
 {label:"予約・購入",entry:"担当・残る準備を共有済み",question:"何を、いくらで購入する？",out:"条件を確認、交通費25,000円をカード決済",next:"費用と支払予定を整理",company:"購買申請・決裁",metric:"目的・条件・金額・検収",work:"申請 → 確認 → 決裁 → 発注"},
 {label:"予算・支払管理",entry:"予約条件・交通費の決済を確認",question:"いくら必要で、いつ支払う？",out:"105,000円見込み／5,000円超過",next:"旅行内容・予算・資金予定を見直す",company:"資金繰り",metric:"支払日・回収日・運転資金",work:"購入額と現金の動く日を分ける"}
];
const art=[
 '<circle cx="24" cy="24" r="11" fill="#e8cbb5"/><circle cx="50" cy="18" r="11" fill="#e8cbb5"/><circle cx="76" cy="24" r="11" fill="#e8cbb5"/><path d="M9 61V46Q24 31 39 46V61Z" fill="#7092a4"/><path d="M35 61V40Q50 25 65 40V61Z" fill="#77a588"/><path d="M61 61V46Q76 31 91 46V61Z" fill="#d5b56c"/>',
 '<rect x="26" y="13" width="48" height="58" rx="6" fill="#fff" stroke="#648677" stroke-width="2"/><rect x="38" y="7" width="24" height="12" rx="3" fill="#dceadf" stroke="#648677"/><path d="M34 32l6 6 10-13M55 33H66M34 52l6 6 10-13M55 53H66" stroke="#287b50" fill="none" stroke-width="3"/>',
 '<rect x="12" y="24" width="73" height="44" rx="7" fill="#dceadf" stroke="#648677" stroke-width="2"/><path d="M12 35H85" stroke="#648677" stroke-width="2"/><circle cx="38" cy="19" r="12" fill="#d5b56c"/><text x="38" y="24" text-anchor="middle" font-size="14" fill="#655c51">¥</text><rect x="65" y="43" width="23" height="14" rx="4" fill="white" stroke="#648677"/>'
];
function picture(i){let x=E("div","kt10-picture");x.innerHTML='<svg viewBox="0 0 100 80" aria-hidden="true">'+art[i]+'</svg>';return x}
function travel02(){
 const root=app.querySelector("#v60-household"),panel=root?.querySelector(".v60-result"),nav=root?.querySelector(".v60-step-nav");if(!panel||!nav||panel.dataset.kt10)return;
 const buttons=[...nav.querySelectorAll("button")],idx=buttons.findIndex(b=>b.getAttribute("aria-current")==="step");if(idx<0)return;
 panel.dataset.kt10="1";const s=steps[idx];const head=panel.querySelector(".v60-result-head");
 if(head){const b=E("section","kt10-stage");const entry=E("div","kt10-entry");entry.append(E("small","","今回の出発点"),E("strong","",s.entry));const q=E("div","kt10-question");q.append(picture(idx),E("strong","",s.question));b.append(entry,q);head.after(b)}
 const four=panel.querySelector(".kt5-fourq");if(four)four.remove();
 const next=E("div","kt10-exit");next.append(E("small","","この工程で確認したこと"),E("strong","",s.out));const line=E("div","kt10-forward");line.append(E("span","","↓"),E("strong","",s.next));next.append(line);const actions=panel.querySelector(".v60-result-actions");if(actions)actions.before(next);
}
function explain03(){
 const co=app.querySelector(".company-explanation[data-ke9='1']"),de=app.querySelector(".compact-debrief[data-ke9='1']");if(!co||!de||co.dataset.kt10)return;
 co.dataset.kt10="1";
 const supp=co.querySelector(".ke9-supplement");
 if(supp){ // No prose-only disclosure. Retain the existing takeaway and visual metrics.
  supp.remove();
 }
 const p=new URLSearchParams(location.search);if(p.get("topic")!=="travel")return;
 const selected=["a","b","hold"].indexOf(p.get("decision"));const key=selected<0?2:selected;
 const flow=E("section","kt10-company-flow");flow.append(E("h2","","家族旅行の3工程 → 会社の購買業務"));
 const grid=E("div","kt10-company-grid");steps.forEach((s,i)=>{
 const n=E("article","kt10-company-tile");n.append(picture(i),E("small","","STEP "+(i+1)+"｜"+s.label),E("strong","",s.company),E("span","",s.work),E("span","kt10-metric",s.metric));
 const a=E("a","kt10-link",i===key?"表示中":"この工程の会社例を見る →");if(i!==key)a.href="/method/experience/?section=3&topic=travel&decision="+["a","b","hold"][i];else{a.removeAttribute("href");a.setAttribute("aria-current","page");n.classList.add("selected")};n.append(a);grid.append(n)
 });flow.append(grid);const facts=de.querySelector(".ke9-section");if(facts)facts.before(flow);else de.append(flow);
 // Last step is a cumulative process, not a third alternative. The detailed original
 // cash-versus-credit table stays in its existing company example.
 const transfer=co.querySelector(".ke9-transfer");if(transfer&&key===2)transfer.remove();
}
let pending=false;function run(){pending=false;travel02();explain03()}function queue(){if(!pending){pending=true;requestAnimationFrame(run)}}new MutationObserver(queue).observe(app,{childList:true,subtree:true});queue();
})();