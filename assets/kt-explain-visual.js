(()=>{
"use strict";
const app=document.getElementById("app");if(!app)return;
const E=(tag,cls,t)=>{let e=document.createElement(tag);e.className=cls||"";if(t!==undefined)e.textContent=t;return e};
const art={
 wallet:'<rect x="12" y="25" width="72" height="45" rx="7" fill="#dceadf" stroke="#648677" stroke-width="2"/><path d="M12 36H84" stroke="#648677" stroke-width="2"/><circle cx="38" cy="20" r="12" fill="#d5b56c"/><text x="38" y="25" text-anchor="middle" font-size="14" fill="#655c51">¥</text><rect x="65" y="44" width="23" height="14" rx="4" fill="white" stroke="#648677"/>',
 clock:'<circle cx="50" cy="45" r="31" fill="#e5eef2" stroke="#7092a4" stroke-width="3"/><path d="M50 24V45L66 54" stroke="#476c80" stroke-width="4" fill="none" stroke-linecap="round"/>',
 book:'<path d="M13 22Q33 15 50 28Q67 15 87 22V69Q66 63 50 75Q32 63 13 69Z" fill="#e5f0e7" stroke="#648677" stroke-width="2"/><path d="M50 28V75M21 35L40 38M21 45L40 48M60 38L79 35M60 48L79 45" stroke="#648677" fill="none" stroke-width="2"/>',
 car:'<path d="M13 48L24 29H73L87 48V69H13Z" fill="#dceaf0" stroke="#648677" stroke-width="2"/><path d="M29 33H69L78 47H21Z" fill="#fff" stroke="#7092a4"/><circle cx="29" cy="69" r="9" fill="#536d60"/><circle cx="72" cy="69" r="9" fill="#536d60"/>',
 trip:'<rect x="26" y="25" width="48" height="53" rx="7" fill="#d5b56c" stroke="#a8894e" stroke-width="2"/><path d="M40 25V16H60V25M39 36V65M61 36V65" fill="none" stroke="#8c794d" stroke-width="3"/><circle cx="37" cy="80" r="4" fill="#536d60"/><circle cx="63" cy="80" r="4" fill="#536d60"/>',
 factory:'<path d="M10 78V41L34 28V43L58 28V44H73V15H86V78Z" fill="#dceadf" stroke="#648677" stroke-width="2"/><path d="M20 56H30V66H20ZM42 56H52V66H42ZM64 56H74V66H64Z" fill="#fff" stroke="#648677"/>',
 target:'<circle cx="50" cy="45" r="31" fill="#e7efe8" stroke="#648677" stroke-width="2"/><circle cx="50" cy="45" r="20" fill="#fff" stroke="#77b58a" stroke-width="2"/><circle cx="50" cy="45" r="8" fill="#77b58a"/><path d="M50 45L82 13M71 13H82V24" stroke="#287b50" fill="none" stroke-width="4" stroke-linecap="round"/>',
 check:'<rect x="25" y="18" width="50" height="63" rx="6" fill="#fff" stroke="#648677" stroke-width="2"/><rect x="38" y="12" width="24" height="12" rx="3" fill="#dceadf" stroke="#648677"/><path d="M34 38l6 6 10-13M55 39H66M34 59l6 6 10-13M55 60H66" stroke="#287b50" fill="none" stroke-width="3"/>',
 people:'<circle cx="23" cy="25" r="12" fill="#e8cbb5"/><circle cx="50" cy="20" r="12" fill="#e8cbb5"/><circle cx="77" cy="25" r="12" fill="#e8cbb5"/><path d="M8 64V48Q23 32 38 48V64Z" fill="#7092a4"/><path d="M35 64V43Q50 27 65 43V64Z" fill="#77a588"/><path d="M62 64V48Q77 32 92 48V64Z" fill="#d5b56c"/>',
 person:'<circle cx="50" cy="24" r="17" fill="#e8cbb5" stroke="#648677"/><path d="M24 80V57Q50 32 76 57V80Z" fill="#7092a4" stroke="#648677"/><path d="M42 49L50 61L58 49" stroke="white" fill="none" stroke-width="3"/>',
 wrench:'<path d="M67 13Q45 6 37 26Q33 37 41 45L15 71Q10 78 18 84Q24 88 30 81L56 55Q76 63 86 42L72 45L60 34Z" fill="#a8bdc4" stroke="#648677" stroke-width="2"/>',
 box:'<path d="M12 28L50 13L88 28V69L50 84L12 69Z" fill="#dfcfaa" stroke="#a8894e" stroke-width="2"/><path d="M12 28L50 44L88 28M50 44V84M31 20L69 36" stroke="#a8894e" fill="none" stroke-width="2"/>'
};
function picture(k){const n=E("div","ke9-picture");n.innerHTML='<svg viewBox="0 0 100 94" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">'+art[k]+'</svg>';return n}
function tile(k,label,value){const n=E("article","ke9-tile");n.append(picture(k),E("strong","",label),E("span","ke9-value",value));return n}
const specs={
 "education-a":{home:"自宅学習",work:"内製",facts:[["wallet","初回教材費","4,500円"],["book","学習回数","週2／目標3回"],["clock","見守り","月5時間"]],axes:["学習の成果","家計の余裕","家族の時間"],questions:["無理なく続けられる？","費用を負担できる？","見守り時間は？"],roles:["内製の必要性","費用・時間","実際の仕事量"],metrics:["作業時間","発生費用","業務の達成状況"],hook:"支出が少ないことと、全体の負担が小さいことは同じ？"},
 "education-b":{home:"学習教室",work:"外部委託",facts:[["wallet","月謝（教材費込）","12,000円"],["book","学習回数","週3／目標3回"],["clock","送迎","月4時間"]],axes:["学習の成果","家計の余裕","家族の時間"],questions:["目標は達成した？","毎月続けられる？","送迎の負担は？"],roles:["委託目的","費用・管理負担","仕事への影響"],metrics:["委託費","社内対応時間","期待した成果"],hook:"外部に任せれば、全体の負担も減る？"},
 "education-hold":{home:"無料体験",work:"試験的な外部委託",facts:[["wallet","交通費等","1,000円"],["book","体験","2回"],["check","学習の継続","未判定"]],axes:["学習の成果","家計の余裕","家族の時間"],questions:["続けられる？","本格費用はいくら？","通う負担は？"],roles:["試行目的","費用・継続条件","業務の変化"],metrics:["試行費用","対応品質","本格運用での予想負担"],hook:"試せたことと、続けられることは同じ？"},
 "car-a":{home:"今の車を整備",work:"設備保全",facts:[["wallet","整備費","12万 → 14万円"],["wallet","支出後の貯蓄","186万円"],["check","将来の安全性","未確認"]],axes:["安全・使いやすさ","費用","資金の余裕"],questions:["安心して使える？","維持費は？","必要な貯蓄は残る？"],roles:["事業継続","保全費用","設備の状態"],metrics:["点検記録","故障履歴","保全費用","停止による影響"],hook:"修理できたら、安心して使い続けられる？"},
 "car-b":{home:"中古車に買い替え",work:"設備更新",facts:[["wallet","購入費","98万円"],["car","燃料費の試算差","月4,080円減"],["wallet","支出後の貯蓄","102万円"]],axes:["安全・使いやすさ","費用","資金の余裕"],questions:["安心して使える？","長期の負担は？","手元資金は足りる？"],roles:["投資目的","資金・総費用","利用上の効果"],metrics:["初期投資","維持費","資金余力","更新後の効果"],hook:"燃料費が減れば、買い替えが合理的？"},
 "car-hold":{home:"車の点検",work:"予備部品の管理",facts:[["wallet","点検費","6,000円"],["wrench","要修理部品","1件"],["wallet","修理見積","3万円"]],axes:["安全・使いやすさ","費用","資金の余裕"],questions:["修理は急ぐ？","必要な費用は？","今後の負担は？"],roles:["停止リスク","在庫・保有費用","部品の必要性"],metrics:["故障頻度","調達期間","停止影響","保有費用","予備品在庫"],hook:"情報が増えたら、次は何を準備する？"},
 "travel-a":{home:"準備の分担",work:"購買業務の分担",facts:[["people","準備の担当","役割分担"],["check","残る作業","確認・共有"],["clock","負担の偏り","未確認"]],axes:["家族の役割","旅行の目的","家計の余裕"],questions:["負担は分散した？","準備は足りる？","支払いは確認済み？"],roles:["用途・必要量（使用部門）","記録・支払情報（経理）","候補調査・発注（購買）"],metrics:["作業内容・担当","件数・時間","未完了・引継ぎ"],hook:"担当を決めれば、負担の偏りもなくなる？"},
 "travel-b":{home:"予約・購入確認",work:"購買申請・決裁",facts:[["check","移動手段","未予約と判明"],["check","購入条件","確認・合意"],["wallet","交通費","25,000円決済"]],axes:["家族の役割","旅行の目的","家計の余裕"],questions:["誰が判断する？","条件は合っている？","予算内か？"],roles:["権限者の決裁","予算・請求・支払い","申請・発注・受領"],metrics:["目的・数量・金額","仕入先・支払条件","決裁履歴・検収"],hook:"必要と思えば、誰でも購入してよい？"},
 "travel-hold":{home:"支払管理",work:"購買・資金繰り",facts:[["wallet","旅行費見込み","105,000円"],["target","予算超過","5,000円"],["clock","カード引落","1月27日"]],axes:["家族の役割","旅行の目的","家計の余裕"],questions:["誰が管理する？","内容を見直す？","いつ支払う？"],roles:["価格・資金負担（決裁者）","買掛・売掛の照合","購入目的・条件比較"],metrics:["購入目的・仕入価格","支払条件・回収予定","必要運転資金"],hook:"価格が安くても、先に現金が出るなら？"}
};
function selected(){try{return {topic:S.topic,decision:S.decision}}catch{const p=new URLSearchParams(location.search);return {topic:p.get("topic"),decision:p.get("decision")}}}
function refine02(){
 const root=app.querySelector("#v60-household"),panel=root?.querySelector(".v60-result");if(!panel||panel.dataset.ke9)return;
 const params=selected();const key=params.topic+"-"+params.decision;
 const travel=params.topic==="travel",s=specs[key]||specs[params.topic+"-a"];if(!s)return;
 panel.dataset.ke9="1";
 // A generic text-heavy disclosure is redundant with the 03 recap. Keep unique
 // travel steps 1/2 data, as the default travel recap in 03 is the final payment stage.
 const redundant=[...panel.querySelectorAll("details")].filter(d=>d.querySelector(":scope>summary")?.textContent.includes("結果の詳細・判断材料"));
 redundant.forEach(d=>{
  if(travel&&params.decision!=="hold"){
   const summary=d.querySelector(":scope>summary");summary.textContent=params.decision==="b"?"予約・購入の確認記録":"準備・分担の確認記録";
   const grid=d.querySelector(".v60-result-grid");grid?.querySelector(".v60-insight")?.remove();
   return;
  }
  d.remove();
 });
 // If the original numeric table is separately rendered, remove only the duplicated prose.
 panel.querySelectorAll(".v60-insight").forEach(n=>n.remove());
 const act=panel.querySelector(".v60-result-actions");if(!act)return;
 const bridge=E("div","ke9-next");bridge.append(E("strong","",s.hook));
 if(travel){bridge.remove();}
 if(!travel)act.before(bridge);
 const next=act.querySelector(".v60-btn-primary");if(next&&!travel)next.textContent="03 判断の違いを考える →";
}
function refine03(){
 const debrief=app.querySelector(".compact-debrief"),company=app.querySelector(".company-explanation.company-lean");if(!debrief||!company||!debrief.dataset.v60||debrief.dataset.ke9)return;
 const {topic,decision}=selected(),s=specs[topic+"-"+decision];if(!s)return;
 const original=company.querySelector(".company-mainpoint"),purpose=company.querySelector(".goalbox"),oldRoles=[...company.querySelectorAll(".company-point")].find(x=>x.querySelector("small")?.textContent.includes("立場")),oldMetrics=[...company.querySelectorAll(".company-point")].find(x=>x.querySelector("small")?.textContent.includes("確かめる")),takeaway=company.querySelector(".method-takeaway");
 if(!original||!purpose||!oldRoles||!oldMetrics)return;
 debrief.dataset.ke9="1";company.dataset.ke9="1";
 const recap=debrief.querySelector(".kt-03-selected-numbers"),bridge=debrief.querySelector(".v60-bridge");if(!recap||!bridge)return;
 const sum=recap.querySelector(":scope>summary");if(sum){sum.textContent="選んだ数値・予定と結果を確認";sum.removeAttribute("data-kt-global-label")}
 const facts=E("section","ke9-section"),factsGrid=E("div","ke9-grid three");facts.append(E("h2","","あなたが選んだ結果｜"+s.home));for(const f of s.facts)factsGrid.append(tile(...f));facts.append(factsGrid);recap.before(facts);
 const perspectives=E("section","ke9-section ke9-perspectives");perspectives.append(E("h2","","同じ結果でも、見るところは違う"));const pg=E("div","ke9-grid three");
 s.axes.forEach((v,i)=>pg.append(tile((topic==="education"?["book","wallet","clock"]:topic==="car"?["car","wallet","wallet"]:["people","target","wallet"])[i],v,s.questions[i])));perspectives.append(pg);perspectives.append(E("p","ke9-question",s.hook));bridge.replaceWith(perspectives);
 const link=E("div","ke9-transfer");const home=tile(topic==="education"?"book":topic==="car"?"car":"trip","家計",s.home),work=tile("factory","会社",s.work);const arrow=E("span","ke9-arrow","→");link.append(home,arrow,work);
 const ribbon=company.querySelector(".selection-ribbon");if(ribbon)ribbon.replaceWith(link);else purpose.before(link);
 const lead=company.querySelector(".story-lead");if(lead)lead.remove();
 // The original purpose stays visible. Original explanatory context remains in one
 // named supplemental disclosure; the central judgment is always visible.
 const visual=E("section","ke9-section");visual.append(E("h2","","立場が違えば、確かめる情報も違う"));const rg=E("div","ke9-grid three");
 ["経営者","総務経理","社員・実務担当"].forEach((v,i)=>rg.append(tile(["target","wallet","person"][i],v,s.roles[i])));visual.append(rg);oldRoles.replaceWith(visual);
 const mg=E("section","ke9-section");mg.append(E("h2","","判断に使う数字・情報"));const chips=E("div","ke9-chips");s.metrics.forEach(x=>chips.append(E("span","",x)));mg.append(chips);oldMetrics.replaceWith(mg);
 const supplement=E("details","ke9-supplement");supplement.append(E("summary","","会社の具体例・判断条件"));const origP=original.querySelector("p");if(origP)supplement.append(origP);else supplement.append(E("p","",original.textContent));
 original.replaceWith(supplement);
 // Keep the original explanatory content, including detailed qualifications
 // from the accounting scenario, rather than inventing company outcomes.
 const notes=E("div","ke9-notes");const roleP=oldRoles.querySelector("p"),metricP=oldMetrics.querySelector("p");if(roleP)notes.append(roleP);if(metricP)notes.append(metricP);supplement.append(notes);
 if(takeaway)takeaway.classList.add("ke9-takeaway");
 const common=company.querySelector(".story-company-bridge");if(common){
  const roles=common.querySelector(".story-roles");if(roles)roles.remove();
  const join=common.querySelector(".story-join");if(join)join.remove();
  common.classList.add("ke9-common");const artNode=picture("people");common.prepend(artNode);
 }
 const comparison=company.querySelector(".method-business-compare");
 if(comparison&&decision==="hold"&&topic==="travel"){
  const timeline=E("div","ke9-cash-timeline");timeline.append(E("h3","","仕入価格と現金が動く日を分けて見る"));
  const axis=E("div","ke9-time-row ke9-time-head");["方法","12月10日","2月28日"].forEach(x=>axis.append(E("span","",x)));timeline.append(axis);
  for(const row of [["現金仕入れ","−70,000円","+100,000円"],["掛仕入れ","支払いなし","−72,000円／+100,000円"]]){const line=E("div","ke9-time-row");row.forEach((x,i)=>line.append(E("span",i===0?"ke9-time-label":i===1?"ke9-time-early":"ke9-time-later",x)));timeline.append(line)}
  timeline.append(E("p","ke9-note","架空例：12月に10万円で販売、翌々月末回収。掛仕入れは2,000円高いが、先払いの資金負担を軽減。"));
  comparison.prepend(timeline);
 }
 const steps=company.querySelector(".method-business-flow");if(steps)steps.classList.add("ke9-process");
}
let pending=false;function run(){pending=false;refine02();refine03()}function schedule(){if(!pending){pending=true;requestAnimationFrame(run)}}new MutationObserver(schedule).observe(app,{childList:true,subtree:true});schedule();
})();