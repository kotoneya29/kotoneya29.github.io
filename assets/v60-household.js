
(function(){
"use strict";
if(typeof DATA==="undefined"||typeof S==="undefined"||typeof app==="undefined")return;
const topicNames={education:"教育費",car:"車",travel:"ボーナスの使い道"};
const scenario={
education:{
purpose:"子どもが無理なく学習を続けられるようにする。",
conditions:[["月の自由枠","10,000円"],["予定貯蓄","25,000円／月"],["学習の目標","週3回"],["家族の条件","子ども1人"]],
plans:[["初月の追加支出（予定）","初回教材4,000円","教材費込み月謝12,000円"],["初月の自由枠との差（予定）","6,000円残る","2,000円不足"],["家族の関与（予定）","見守り4時間／月","送迎2時間／月"],["学習回数の目標","週3回","週3回"]],
assessTitle:"C｜継続方法を決める前に試す",assessText:"体験2回、交通費等1,000円。A・Bの継続方法とは条件が違うため、同じ費用の表には入れません。",
meaning:{
a:["教材費を抑える一方、家族の見守りが必要。仮想結果では週3回の目標に届いていません。","子どもが自分で続けられる仕組みと、家族の支え方を見直す。"],
b:["学習回数は目標どおり。ただし月謝は自由枠を2,000円超え、送迎時間も予定より増えます。","不足する2,000円と送迎負担をどう調整するか。調整できなければ方法を考え直す。"],
hold:["体験2回はできましたが、継続して週3回学べるかは未判定です。","本人の反応・通いやすさ・継続費用を確かめてからA・Bの判断に戻る。"]
},
diff:{a:["＋500円（初回）","＋1時間／月","−1回／週","−500円","0円"],b:["0円","＋2時間／月","0回／週","0円"],hold:["0円","0回","未判定","0円"]},
foot:{a:"購入月の自由枠10,000円から初回教材実績4,500円を引くと5,500円。予定貯蓄25,000円は維持する想定です。",b:"「予定との差0円」と「予算に収まる」は別です。自由枠10,000円に対して月謝12,000円で2,000円不足します。",hold:"体験費1,000円は2回分の一時支出です。継続費と直接比較できません。"}
},
car:{
purpose:"家族が安心して移動できる状態を、無理のない費用で保つ。",
conditions:[["現在の貯蓄","200万円"],["守る防衛資金","100万円"],["走行距離","720km／月"],["燃料単価","170円／L"]],
plans:[["初期支出の見積","12万円","95万円"],["支払後の貯蓄（見込み）","188万円","105万円"],["防衛資金との差（見込み）","88万円余裕","5万円余裕"],["燃料費／月（同条件の試算）","12,240円","8,160円"]],
assessTitle:"C｜整備か買い替えを決める前に点検",assessText:"点検費6,000円。修理が必要か、緊急性や対象範囲は何かを確認する段階。整備・購入した結果とは分けます。",
meaning:{
a:["整備費は12万円の見積から14万円へ増加。資金は防衛資金を上回りますが、整備しただけで将来の安全性は確認できません。","整備箇所の状態、保証、今後の点検や追加費用を確かめる。"],
b:["購入額は見積95万円から98万円へ増加。貯蓄は102万円で防衛資金との差は2万円です。","安全性・保険や税金・今後の整備費も含めて資金余力と比較する。"],
hold:["点検費6,000円で、部品1件・修理見積3万円という新しい情報を得た段階です。","修理の必要性と緊急度を確かめる。Aの整備見積12万円と同じ範囲とは限りません。"]
},
diff:{a:["＋2万円","−2万円","−2万円"],b:["＋3万円","−3万円","−3万円"],hold:["0円","0円","点検で判明"]},
foot:{a:"燃料費は旧車で12,240円／月のまま。安全性は実際の点検結果で確認する必要があります。",b:"燃料費12,240円→8,160円は旧車・候補車の試算比較（4,080円／月減）。購入後の実測値ではありません。",hold:"点検で判明した3万円の修理見積は、Aの整備見積12万円と同一範囲と確認されていません。"}
}
};
const tripTitles=["準備と役割を決める","予約・購入を確認する","予算と支払予定を管理する"];
const tripKeys=["a","b","hold"];
const tripPrompts=[
["役割と残作業を見える化","誰が何を担当し、未完了の準備をどこで引き継ぐかを確かめる。","担当は明確になった一方、負担の偏りが解消したかはまだ確認できません。"],
["必要性と確認・決裁","宿泊条件と予約番号、交通費の購入判断と決済を分けて確認する。","予約済みと思い込んでいた移動手段が未予約と判明。決済済みと予約完了は同じではありません。"],
["費用総額と資金の動き","旅行費10万円の予算と、宿泊・交通・現地費の合計、引落予定を区別する。","合計105,000円の見込みで5,000円超過。交通費のカード利用と後日の口座引落は二重計上しません。"]
];
const params=new URLSearchParams(location.search);const savedTopic=(typeof S.topic==="string"&&topicNames[S.topic]?S.topic:null)||(topicNames[params.get("topic")]?params.get("topic"):null);const savedChoice=(["a","b","hold"].includes(S.decision)?S.decision:null)||(["a","b","hold"].includes(params.get("decision"))?params.get("decision"):null);const state={topic:savedTopic||"education",choice:savedChoice,step:savedTopic==="travel"&&["0","1","2"].includes(sessionStorage.getItem("kotoneya-v61-last-step"))?Number(sessionStorage.getItem("kotoneya-v61-last-step")):savedTopic==="travel"?Math.max(0,tripKeys.indexOf(savedChoice)):0};
let attached=false;
function element(tag,cls,txt){
 const x=document.createElement(tag);
 if(cls)x.className=cls;
 if(txt!==undefined&&txt!==null)x.textContent=String(txt);
 return x;
}
function add(parent,...children){children.forEach(x=>{if(x)parent.append(x)});return parent;}
function heading(tag,txt,cls){return element(tag,cls||"",txt)}
function button(txt,cls,fn){const x=element("button",cls||"v60-btn",txt);x.type="button";x.addEventListener("click",fn);return x}
function rowData(head,rows){
 const shell=element("div","v60-scroll");
 const table=element("table");
 const thead=element("thead"),hr=element("tr");
 head.forEach(c=>add(hr,element("th","",c)));
 add(thead,hr);add(table,thead);
 const tbody=element("tbody");
 rows.forEach(arr=>{
  const tr=element("tr");
  arr.forEach((cell,i)=>{const td=element(i===0?"th":"td","",cell);if(i===0)td.scope="row";if(i>0&&/(不足|超過|−[0-9]|＋[1-9]|未判定)/.test(String(cell)))td.classList.add("v60-critical");add(tr,td)});
  add(tbody,tr);
 });
 add(table,tbody);add(shell,table);return shell;
}
function conditionCard(k,v){const x=element("div");add(x,element("small","",k),element("b","",v));return x}
function helpText(txt,cls){return element("p",cls||"v60-muted",txt)}
function sectionLabel(txt){return heading("h2",txt,"v60-label")}
function go03(topic,decision){
 if(!topic||!decision)return;
 location.href="/method/experience/?section=3&topic="+encodeURIComponent(topic)+"&decision="+encodeURIComponent(decision);
}
function sync(){
 S.stage="experience";S.phase="home";S.step=2;S.topic=state.topic;S.decision=state.choice;
 if(app.querySelector("#v60-household")){const url=new URL(location.href);url.searchParams.set("section","2");url.searchParams.set("topic",state.topic);if(state.choice)url.searchParams.set("decision",state.choice);else url.searchParams.delete("decision");if(url.href!==location.href)history.replaceState(history.state,"",url.pathname+url.search+url.hash)}
 const bar=app.querySelector(".journey");
 if(bar&&typeof journey==="function"){const tmp=document.createElement("div");tmp.innerHTML=journey();const replacement=tmp.firstElementChild;if(replacement)bar.replaceWith(replacement)}
}
function setTopic(topic){
 if(!topicNames[topic])return;
 state.topic=topic;state.choice=null;state.step=0;sync();draw();
}
function setChoice(key){
 if(!["a","b","hold"].includes(key))return;
 state.choice=state.choice===key?null:key;sync();draw();
}
function setTravelStep(i){
 state.step=i;state.choice=tripKeys[i];sync();draw();
}
function build(){
 const root=element("section","one-household v60-app");
 root.id="v60-household";
 add(root,element("div","v60-eyebrow","02 家計簿｜目的・比較・仮想結果"),
 heading("h1","家計なら、どう判断する？"),helpText("同じ条件で比べる → 方法を選ぶ → 仮想結果を確かめる → 03で判断を振り返る。","v60-lead"));
 const tabs=element("nav","v60-topics");tabs.setAttribute("aria-label","家計のテーマ");
 for(const id of ["education","car","travel"]){const b=button((DATA[id]?.icon||"")+" "+topicNames[id],"",()=>setTopic(id));b.dataset.v60Topic=id;b.setAttribute("aria-pressed",String(state.topic===id));add(tabs,b)}
 root.append(tabs);
 const content=element("div");content.id="v60-topic-body";root.append(content);
 return root;
}

function visualHousehold(root,body){
 const E=(tag,cls,html)=>{const n=document.createElement(tag);n.className=cls||"";if(html!==undefined)n.innerHTML=html;return n};
 const G="#287b50",B="#83aeca",A="#9ba5ac",R="#b96c56",L="#77b58a",Y="#d5b56c";
 const money=n=>n.toLocaleString("ja-JP")+"円";
 const svg=(v,body,label="")=>'<svg viewBox="'+v+'" role="img" aria-label="'+label+'" xmlns="http://www.w3.org/2000/svg">'+body+'</svg>';
 const text=(x,y,t,c="#40564a",size=10,anchor="middle")=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+size+'" text-anchor="'+anchor+'">'+t+'</text>';
 const icon=(name)=>{const p={home:'<path d="M3 19 L20 4 L37 19 V36 H3Z"/><path d="M15 36 V24 H25 V36"/>',school:'<path d="M3 16 L20 5 L37 16 V36 H3Z"/><path d="M9 21 H14 V26 H9Z M26 21 H31 V26 H26Z M16 36 V28 H24 V36"/>',book:'<path d="M3 7 Q12 4 20 10 Q28 4 37 7 V33 Q28 30 20 36 Q12 30 3 33Z M20 10 V36"/>',check:'<rect x="8" y="5" width="24" height="31" rx="3"/><path d="M13 21 L18 26 L27 15"/>',wallet:'<rect x="3" y="9" width="34" height="25" rx="4"/><path d="M3 16 H37 M28 20 H37 V28 H28 Q23 24 28 20"/>',shield:'<path d="M20 3 L35 8 V20 Q35 31 20 38 Q5 31 5 20 V8Z M12 20 L18 26 L28 14"/>',car:'<path d="M3 24 L8 13 H29 L37 24 V32 H3Z M8 24 H32"/><circle cx="10" cy="32" r="4"/><circle cx="30" cy="32" r="4"/>',wrench:'<path d="M25 5 Q35 4 35 14 L28 19 L21 17 L8 34 Q4 38 2 33 L15 16 L14 10 L19 4 L22 11 L27 12Z"/>',search:'<circle cx="16" cy="16" r="11"/><path d="M24 24 L37 37"/>',bed:'<path d="M4 34 V10 M4 27 H36 V34 M4 18 H14 V27 M14 15 H32 Q36 15 36 19 V27"/>',train:'<rect x="9" y="4" width="22" height="28" rx="5"/><path d="M9 16 H31 M13 23 H16 M24 23 H27 M14 32 L9 38 M26 32 L31 38"/>',bag:'<rect x="6" y="11" width="28" height="25" rx="4"/><path d="M14 11 V4 H26 V11 M14 16 V32 M26 16 V32"/>',calendar:'<rect x="4" y="8" width="32" height="28" rx="3"/><path d="M4 17 H36 M12 4 V12 M28 4 V12 M12 25 L17 30 L28 20"/>',card:'<rect x="3" y="8" width="34" height="24" rx="3"/><path d="M3 16 H37 M8 25 H18"/>',clock:'<circle cx="20" cy="20" r="16"/><path d="M20 10 V20 L28 24"/>',fuel:'<path d="M5 36 V5 H24 V36 M8 8 H21 V19 H8Z M24 23 H30 V31 Q36 33 36 27 V15 L31 9 M2 36 H27"/>',route:'<circle cx="8" cy="8" r="4"/><circle cx="32" cy="32" r="4"/><path d="M8 12 V23 Q8 27 13 27 H27 Q32 27 32 28"/>'};return svg("0 0 40 40",'<g fill="none" stroke="#648677" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">'+(p[name]||p.check)+'</g>',name)};
 const person=(x,y,s,c,hair="#655c51")=>'<g transform="translate('+x+' '+y+') scale('+s+')" stroke="#59635c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"><circle cy="10" r="14" fill="#f0d5bd"/><path d="M-14 7 Q-15 -11 0 -5 Q16 -8 14 7 L0 0Z" fill="'+hair+'"/><path d="M-14 32 Q0 24 14 32 L20 67 H10 V82 H-10 V67 H-20Z" fill="'+c+'"/><path d="M-6 82 V96 M6 82 V96" stroke-width="7"/><circle cx="-5" cy="11" r=".8" fill="#333"/><circle cx="5" cy="11" r=".8" fill="#333"/><path d="M-4 17 Q0 21 4 17" fill="none"/></g>';
 const family=svg("0 0 210 125",person(38,11,1,"#7092a4")+person(105,11,1,"#b78d91","#786052")+person(172,43,.68,Y)+text(38,123,"夫")+text(105,123,"妻")+text(172,123,"小学生"),"夫婦と小学生1人");
 const study=svg("0 0 200 92",'<g stroke="#5e7467" stroke-width="2" stroke-linejoin="round"><circle cx="100" cy="19" r="16" fill="#f0d5bd"/><path d="M84 17 Q82 0 100 3 Q117 2 116 17 L100 10Z" fill="#655c51"/><path d="M80 44 Q100 33 120 44 L132 74 H68Z" fill="'+Y+'"/><rect x="44" y="65" width="112" height="12" rx="3" fill="#bba28b"/><path d="M55 77 V90 M145 77 V90" stroke-width="5"/><path d="M74 49 L100 56 L126 49 V66 L100 73 L74 66Z" fill="#f5f2e5"/><path d="M100 56 V73" fill="none"/></g>',"学習する子ども");
 const car=svg("0 0 240 108",'<path d="M20 63 L33 42 L68 38 L88 17 Q92 12 105 12 H151 Q163 12 171 22 L190 43 L211 49 Q224 53 224 70 V84 H16 V70Z" fill="#a3b6ad" stroke="#52685c" stroke-width="2.5"/><path d="M82 38 L98 20 H126 V38Z M133 20 H151 Q158 20 164 29 L171 38 H133Z" fill="#e8f0f2" stroke="#52685c"/><circle cx="58" cy="84" r="16" fill="#626b68"/><circle cx="58" cy="84" r="7" fill="#d9deda"/><circle cx="184" cy="84" r="16" fill="#626b68"/><circle cx="184" cy="84" r="7" fill="#d9deda"/><path d="M31 8 L26 17 M43 9 L45 19 M18 17 L24 25" stroke="#b58a50" stroke-width="2.5"/>',"古くなった車");
 const travel=svg("0 0 240 115",'<path d="M8 86 L65 15 L102 67 L141 28 L211 86Z" fill="#e1ece2"/><circle cx="198" cy="20" r="13" fill="#e5c477"/>'+person(55,24,.74,"#7092a4")+person(105,24,.74,"#b78d91")+person(149,48,.5,Y)+'<rect x="178" y="67" width="30" height="36" rx="5" fill="#c1a78a"/><path d="M188 67 V58 H199 V67 M186 74 V94 M200 74 V94" stroke="#648677" fill="none"/>',"家族3人の旅行");
 const card=(label,value,extra="")=>'<div class="hv-card"><small>'+label+'</small><strong>'+value+'</strong>'+extra+'</div>';
 const bar=(parts)=>'<div class="hv-bar">'+parts.map(([n,c])=>'<i style="width:'+n+'%;background:'+c+'"></i>').join("")+'</div>';
 const legends=items=>'<div class="hv-legend">'+items.map(([c,t])=>'<span><i style="background:'+c+'"></i>'+t+'</span>').join("")+'</div>';
 const detail=(label,node)=>{if(!node)return;const d=E("details","hv-details");d.append(E("summary","",label));node.before(d);d.append(node);return d};
 if(!root.querySelector(".hv-family")){const f=E("section","hv-family",'<div class="hv-grid">'+card("地方都市の3人家族","",family+'<small>片働き世帯</small>')+card("毎月の手取り収入","32万円",bar([[89.0625,A],[7.8125,B],[3.125,G]])+legends([[A,"生活支出28.5万円"],[B,"予定貯蓄2.5万円"],[G,"自由残額1万円"]])+'<strong class="hv-green">自由残額 10,000円</strong>')+'</div><div class="hv-title">現在の貯蓄 <b>200万円</b></div><div class="hv-grid">'+card("守るお金","100万円",icon("shield"))+card("使える余力","100万円",icon("wallet"))+'</div><small>各テーマは独立した架空の事例です。</small>');root.querySelector(".v60-topics").before(f)}
 const typ=state.topic,key=state.choice,idx=state.step,focus=body.querySelector(".v60-focus");if(!focus)return;
 const lead=E("div","hv-topic-intro");const pic=typ==="education"?study:typ==="car"?car:travel;
 const info=typ==="education"?card("月の自由枠","1万円")+card("学習目標","週3回") : typ==="car"?card("使える資金余力","100万円")+card("走行距離／月","720km"):card("旅行予算","10万円")+card("旅行人数","家族3人");
 lead.innerHTML='<div class="hv-art">'+pic+'</div><div class="hv-grid">'+info+'</div>';focus.querySelector(".v60-conditions").before(lead);detail("＋ 共通条件の詳細",focus.querySelector(".v60-conditions"));
 if(typ!=="travel"){
 const choices=[...body.querySelectorAll(".v60-choice")];
 const names=typ==="education"?["自宅学習","学習教室","無料体験"]:["整備して使う","中古車へ買い替え","まず点検する"];
 const prices=typ==="education"?["4,000円","12,000円／月","1,000円"]:["12万円","95万円","6,000円"];
 const subs=typ==="education"?["参考書・問題集代｜初回一時支出","教材費込みの月謝｜継続支出","2回分の交通費等｜一時支出"]:["整備費の見積｜一時支出","中古車購入費の見積｜一時支出","点検費｜判断前の一時支出"];
 const times=typ==="education"?["見守り：月4時間","送迎：月2時間","継続費用は未確定"]:["燃費10km/L","燃費15km/L（候補車）","状態を確認してから判断"];
 const icons=typ==="education"?["book","school","check"]:["wrench","car","search"];
 choices.forEach((b,i)=>{b.innerHTML=icon(icons[i])+'<small>'+["A｜継続方法","B｜継続方法","C｜判断前の確認"][i].replace("継続方法",typ==="car"?"実行方法":"継続方法")+'</small><strong>'+names[i]+'</strong><b class="hv-green">'+prices[i]+'</b><span>'+subs[i]+'</span><small>'+times[i]+'</small><em>'+(b.getAttribute("aria-expanded")==="true"?"− 結果を閉じる":"＋ 結果を見る")+'</em>'});
 const compare=body.querySelector(".v60-compare-details");
 if(compare){compare.open=false;const plan=E("div","hv-plan");
 if(typ==="education"){
 const monthly=(n)=>bar([[n<=10000?n/120:83.3333,B],[n<10000?(10000-n)/120:0,"#dceadf"],[n>10000?(n-10000)/120:0,R]]);
 const timeline=svg("0 0 330 133", [1,2,3].map((n,i)=>text(100+i*100,12,n+"月目")).join("")+ '<path d="M100 30 H300 M100 70 H300 M100 110 H300" stroke="#d1d5db"/>'+text(5,34,"A 自宅",G,10,"start")+text(5,74,"B 教室",G,10,"start")+text(5,114,"C 体験",G,10,"start")+'<circle cx="100" cy="30" r="6" fill="'+G+'"/>'+text(100,47,"4,000円",G)+text(244,47,"追加教材は別途")+[0,1,2].map(i=>'<circle cx="'+(100+i*100)+'" cy="70" r="6" fill="#518ca7"/>'+text(100+i*100,87,"12,000円","#518ca7")).join("")+'<circle cx="100" cy="110" r="6" fill="#b58a50"/>'+text(100,127,"1,000円","#b58a50")+text(240,127,"体験後に判断"),"支払い時期");
 plan.innerHTML='<h3>初月の自由枠1万円に対する支出予定</h3><small>A 初回教材4,000円｜6,000円残る</small>'+monthly(4000)+'<small>B 教材費込み月謝12,000円｜2,000円不足</small>'+monthly(12000)+legends([[B,"支出"],["#dceadf","残額"],[R,"不足"]])+'<h3>家族が関わる時間（毎月）</h3><div class="hv-clock">A 見守り '+icon("clock").repeat(4)+' 4時間</div><div class="hv-clock">B 送迎 '+icon("clock").repeat(2)+' 2時間</div><small>学習目標はどちらも週3回。見守りと送迎は負担の性質が異なります。</small><h3>支払時期の違い</h3>'+timeline+'<small>Bは継続利用を仮定。Aの追加教材購入は未設定。</small>';
 }else{
 const reserve=(n)=>bar([[50,B],[(100-n)/2,L],[n/2,"#ba9278"]]);plan.innerHTML='<h3>支払後の資金余力（貯蓄200万円）</h3><small>A 整備12万円｜余力88万円</small>'+reserve(12)+'<small>B 買い替え95万円｜余力5万円</small>'+reserve(95)+legends([[B,"防衛資金100万円"],[L,"残る余力"],["#ba9278","支出"]])+'<h3>毎月の燃料費（同条件の試算）</h3><small>今の車 12,240円</small>'+bar([[100,A]])+'<small>候補車 8,160円</small>'+bar([[66.6667,G]])+'<strong class="hv-green">月4,080円減</strong><small>購入後の実測値ではなく試算</small>';
 }compare.before(plan)}
 const result=body.querySelector(".v60-result");
 if(result&&key){const panel=E("div","hv-result");
 if(typ==="education"){
 if(key==="hold")panel.innerHTML='<div class="hv-grid">'+card("体験費用","1,000円","<small>自由残額9,000円</small>")+card("参加回数","2 / 2回",'<div class="hv-clock">'+icon("check").repeat(2)+'</div>')+'</div><small>継続費用・学習習慣は未判定。</small>';
 else{const a=key==="a";panel.innerHTML='<div class="hv-grid">'+card(a?"初回教材購入費":"教材費込み月謝",a?"4,000 → 4,500円":"12,000円",'<small>'+(a?"購入月に5,500円残る":"毎月2,000円不足")+'</small>'+bar(a?[[45,B],[55,L]]:[[83.3333,B],[16.6667,R]]))+card("学習回数",a?"週2 / 3回":"週3 / 3回",'<div class="hv-clock">'+icon("book").repeat(a?2:3)+(a?'<span class="hv-muted-icon">'+icon("book")+'</span>':'')+'</div><small>'+(a?"見守り4 → 5時間／月":"送迎2 → 4時間／月")+'</small>')+'</div>'}
 }else{if(key==="hold")panel.innerHTML='<div class="hv-grid">'+card("点検費","6,000円")+card("点検で判明","部品1件",'<small>修理見積3万円</small>')+'</div><small>整備・買い替えは未実施。</small>';else{const a=key==="a",n=a?14:98;panel.innerHTML='<div class="hv-grid">'+card(a?"整備費":"購入費",a?"12 → 14万円":"95 → 98万円")+card("資金余力",a?"88 → 86万円":"5 → 2万円")+'</div>'+bar([[50,B],[(100-n)/2,L],[n/2,"#ba9278"]])+legends([[B,"防衛資金100万円"],[L,"余力"+(100-n)+"万円"],["#ba9278","支出"+n+"万円"]])+'<small>安全性の評価は未完了。</small>'}}
 result.querySelector(".v60-result-grid").before(panel);detail("＋ 予定・仮想結果の詳細表",result.querySelector(".v60-result-grid .v60-scroll"));
 }
 }else{
 const steps=[...body.querySelectorAll(".v60-step-nav button")];steps.forEach((b,i)=>{b.prepend(E("span","hv-step-icon",icon(["check","calendar","wallet"][i])));});
 const result=body.querySelector(".v60-result");if(result){const panel=E("div","hv-result");if(idx===0){panel.innerHTML='<h3>変更前：一人に集中</h3><div class="hv-role"><span>'+personIcon()+'</span><b>→</b><div>宿泊先・移動方法・現地準備</div></div><div class="hv-down">↓</div><h3>変更後：家族で役割を分ける</h3><div class="hv-three">'+[["bed","宿泊先"],["train","移動方法"],["bag","現地準備"]].map(([k,t])=>card(t,"",icon(k))).join("")+'</div><small>担当は明確化。負担の偏りは未確認。</small>'}else if(idx===1){panel.innerHTML='<div class="hv-grid">'+card("宿泊条件","確認済み",'<div class="hv-clock">'+icon("check")+'金額・日付・取消条件</div>')+card("移動手段","未予約と判明",'<small>予約番号なし</small>')+'</div><div class="hv-down">↓</div>'+card("条件と予算を確認・合意","25,000円をカード決済",'<div class="hv-clock">'+icon("card")+'予約確定と決済は別に照合</div>')}else{
 const C=["#7092a4",L,Y],v=[60000,25000,20000],circ=2*Math.PI*43;
 const ring=svg("0 0 200 124",v.map((n,i)=>'<circle cx="100" cy="59" r="43" fill="none" stroke="'+C[i]+'" stroke-width="22" stroke-dasharray="'+(n/105000*circ)+' '+circ+'" stroke-dashoffset="'+(-v.slice(0,i).reduce((x,y)=>x+y,0)/105000*circ)+'" transform="rotate(-90 100 59)"/>').join("")+text(100,55,"費用合計見込み")+text(100,72,"10.5万円",G,16),"旅行費の内訳");
 const timeline=svg("0 0 300 225",text(70,14,"旅行費",G,12)+text(230,14,"預貯金","#518ca7",12)+'<path d="M70 26 V198 M230 26 V198" stroke="#a1a1aa"/>'+[[41,"12/10","6万円"],[83,"12/12","2.5万円"],[132,"1/15","2万円"]].map(([y,d,n])=>'<circle cx="70" cy="'+y+'" r="5" fill="'+G+'"/>'+text(60,y-8,d,"#40564a",10,"end")+text(80,y+4,n,G,11,"start")).join("")+[[41,"12/10","−6万円"],[132,"1/15","−2万円"],[177,"1/27","−2.5万円"]].map(([y,d,n])=>'<circle cx="230" cy="'+y+'" r="5" fill="#518ca7"/>'+text(230,y-9,d)+text(230,y+16,n,"#518ca7",11)).join("")+'<path d="M76 41 H224 M76 132 H224" stroke="#9ab5a1" stroke-dasharray="3 3"/><path d="M76 83 H150 V177 H224" fill="none" stroke="#b58a50" stroke-width="2" stroke-dasharray="4 3"/>'+text(157,106,"カード","#b58a50",10,"start")+text(157,119,"後日引落","#b58a50",10,"start")+text(70,218,"計10.5万円",G,12)+text(230,218,"計−10.5万円","#518ca7",12),"費用発生と預金支出");
 panel.innerHTML='<div class="hv-grid">'+card("費用内訳","",ring+legends([[C[0],"宿泊6万円"],[C[1],"交通2.5万円"],[C[2],"現地2万円"]]))+card("予算10万円","5,000円超過",bar([[100000/105000*100,A],[5000/105000*100,R]])+'<small>支払後の貯蓄見込み189.5万円</small>')+'</div><h3>費用発生と資金支出の違い</h3><div class="hv-timeline">'+timeline+'</div><small>12/12のカード利用と1/27の口座引落は同じ25,000円。二重計上しません。</small>';
 }result.querySelector(".v60-result-grid").before(panel);detail("＋ 工程・数値の詳細表",result.querySelector(".v60-result-grid .v60-scroll"))}
 }
 function personIcon(){return svg("0 0 45 65",person(22,8,.5,"#7092a4"),"担当者")}
}


function compactHousehold(root,body){
 const E=(tag,cls,html)=>{const n=document.createElement(tag);n.className=cls||"";if(html!==undefined)n.innerHTML=html;return n};
 const G="#287b50",B="#83aeca",R="#b96c56",Y="#d5b56c";
 const svg=(v,html,label)=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+v+'" role="img" aria-label="'+label+'">'+html+'</svg>';
 const txt=(x,y,t,c="#40564a",size=11)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'" fill="'+c+'">'+t+'</text>';
 const person=(x,y,s,c)=>'<g transform="translate('+x+' '+y+') scale('+s+')" stroke="#59635c" stroke-width="1.5" stroke-linecap="round"><circle cy="9" r="12" fill="#f0d5bd"/><path d="M-12 7 Q-14 -9 0 -4 Q14 -9 12 7 L0 0Z" fill="#655c51"/><path d="M-11 29 Q0 21 11 29 L18 58 H9 V73 H-9 V58 H-18Z" fill="'+c+'"/><path d="M-5 73 V85 M5 73 V85" stroke-width="5"/><circle cx="-4" cy="9" r="1" fill="#59635c"/><circle cx="4" cy="9" r="1" fill="#59635c"/></g>';
 const book=(x,y)=>'<g transform="translate('+x+' '+y+')" stroke="#647e6c" stroke-width="1.5" stroke-linejoin="round"><path d="M-19 -9 Q-8 -13 0 -5 Q8 -13 19 -9 V9 Q8 5 0 13 Q-8 5 -19 9Z" fill="#f6f0df"/><path d="M0 -5 V13" fill="none"/></g>';
 const auto=(x,y,c)=>'<g transform="translate('+x+' '+y+')" stroke="#52685c" stroke-width="1.8" stroke-linejoin="round"><path d="M-45 0 L-33 -18 L-15 -19 L-3 -34 H20 L34 -18 L48 -11 V9 H-48Z" fill="'+c+'"/><path d="M-13 -18 L1 -29 H18 L28 -18Z" fill="#e8f0f2"/><circle cx="-27" cy="9" r="9" fill="#59635c"/><circle cx="28" cy="9" r="9" fill="#59635c"/><circle cx="-27" cy="9" r="3" fill="#e3e5e1"/><circle cx="28" cy="9" r="3" fill="#e3e5e1"/></g>';
 const check=(x,y,c=G)=>'<circle cx="'+x+'" cy="'+y+'" r="11" fill="'+c+'"/><path d="M'+(x-5)+' '+y+' l4 4 l7 -9" stroke="white" stroke-width="2" stroke-linecap="round" fill="none"/>';
 const desk=(x,y)=>'<rect x="'+x+'" y="'+y+'" width="60" height="7" rx="2" fill="#bba28b"/><path d="M'+(x+5)+' '+(y+7)+' V'+(y+23)+' M'+(x+55)+' '+(y+7)+' V'+(y+23)+'" stroke="#8e7761" stroke-width="3"/>';
 const scenes={
 education:[
 svg("0 0 150 100",person(42,13,.85,"#7092a4")+person(100,33,.60,Y)+desk(75,67)+book(105,62),"親が自宅で子どもの学習を見守る"),
 svg("0 0 150 100",'<rect x="20" y="7" width="84" height="31" rx="3" fill="#dbeadf" stroke="#648677"/><path d="M33 22 H58 M33 29 H84" stroke="#648677" stroke-width="2"/>'+person(116,10,.75,"#7092a4")+person(40,47,.49,Y)+person(75,47,.49,"#b78d91")+desk(24,73)+book(53,69),"教室で先生と学ぶ"),
 svg("0 0 150 100",person(35,25,.65,Y)+person(79,15,.78,"#7092a4")+'<rect x="100" y="12" width="40" height="47" rx="4" fill="#eef5ef" stroke="#648677"/>'+check(120,26)+check(120,46)+txt(120,75,"2回",G,14),"教室を2回体験して判断する")],
 car:[
 svg("0 0 150 100",auto(74,65,"#a3b6ad")+'<path d="M28 10 Q13 7 15 21 L24 29 L47 52 L55 45 L32 22 L37 12 L27 18Z" stroke="#52685c" stroke-width="2" fill="#c1c9c5"/>',"今の車を整備する"),
 svg("0 0 150 100",'<g opacity=".48">'+auto(49,43,"#a3b6ad")+'</g><path d="M86 18 H119 L113 12 M119 18 L113 24" stroke="'+G+'" stroke-width="2" fill="none"/>'+auto(91,79,"#77b58a"),"中古車に買い替える"),
 svg("0 0 150 100",auto(68,66,"#a3b6ad")+'<circle cx="98" cy="26" r="18" stroke="#648677" stroke-width="4" fill="#f6f9f6" fill-opacity=".8"/><path d="M111 39 L133 60" stroke="#648677" stroke-width="6" stroke-linecap="round"/>'+txt(98,30,"？",G,16),"車の状態を点検する")]
 };
 const mini=(label,value)=>'<div class="hc-mini"><small>'+label+'</small><b>'+value+'</b></div>';
 function disclosure(label,nodes){const xs=nodes.filter(n=>n&&n.parentNode);if(!xs.length)return null;const d=E("details","hc-detail");d.append(E("summary","",label));xs[0].before(d);xs.forEach(x=>d.append(x));return d}
 const family=root.querySelector(".hv-family");
 if(family&&!family.dataset.compact){family.dataset.compact="1";const title=family.querySelector(".hv-title"),grid=title?.nextElementSibling;const rest=[title,grid].filter(Boolean);if(rest.length){const d=disclosure("＋ 貯蓄200万円｜防衛資金100万円・余力100万円",rest);if(d)d.classList.add("hc-reserve")}}
 const lead=root.querySelector(".v60-lead");if(lead)lead.textContent="テーマを選んで、結果を確かめる。";
 const typ=state.topic,key=state.choice,idx=state.step,focus=body.querySelector(".v60-focus");if(!focus)return;
 const heading=focus.querySelector("h2");
 if(heading)heading.textContent={education:"学習を無理なく続けたい",car:"安心して車を使いたい",travel:"家族3人で旅行に行こう"}[typ];
 const kicker=focus.querySelector(".v60-kicker");if(kicker)kicker.textContent="① 目的";
 const focusDetails=focus.querySelector(".hv-details");if(focusDetails){const summary=focusDetails.querySelector("summary");if(summary)summary.textContent="＋ 判断条件・前提";for(const p of [...focus.children].filter(n=>n.tagName==="P"))focusDetails.append(p)}
 const sceneList=scenes[typ];
 if(sceneList){
  const choose=body.querySelector(".v60-choice-grid")?.parentElement;
  if(choose){
   const title=choose.querySelector("h2");if(title)title.textContent=typ==="education"?"どう学ぶ？":"どう対応する？";
   const k=choose.querySelector(".v60-kicker");if(k)k.textContent="② 選ぶ";
   const labels=typ==="education"?["自宅学習","学習教室","無料体験"]:["整備","買い替え","点検"];
   const costs=typ==="education"?["4,000円","12,000円／月","1,000円"]:["12万円","95万円","6,000円"];
   const detail=typ==="education"?["参考書・問題集代／初回","教材費込み月謝","2回分の交通費等"]:["整備見積","中古車購入見積","点検費"];
   const conditions=typ==="education"?["見守り 月4時間","送迎 月2時間","継続方法は未定"]:["燃費10km/L","燃費15km/L","修理・購入は未定"];
   [...choose.querySelectorAll(".v60-choice")].forEach((b,i)=>{
    const opened=b.getAttribute("aria-expanded")==="true";b.innerHTML='<span class="hc-label">'+["A","B","C"][i]+'｜'+(i===2?"まず確かめる":labels[i])+'</span><div class="hc-scene">'+sceneList[i]+'</div><div class="hc-choice-data"><strong>'+labels[i]+'</strong><b>'+costs[i]+'</b><small>'+detail[i]+'</small><small>'+conditions[i]+'</small></div><span class="hc-open">'+(opened?"− 閉じる":"＋ 結果")+'</span>';
   });
   const grid=choose.querySelector(".v60-choice-grid");grid.classList.add("hc-choices");const plan=choose.querySelector(".hv-plan"),table=choose.querySelector(".v60-compare-details"),note=choose.querySelector(".v60-choice-note");
   const disclosureNodes=[plan,table,note].filter(Boolean);
   const d=disclosure(typ==="education"?"＋ A・Bの予算・時間・支払時期を比較":"＋ A・Bの資金余力・燃料費を比較",disclosureNodes);
   if(d&&table){table.open=false;const sum=table.querySelector("summary");if(sum)sum.textContent="＋ 数値の詳細表";}
  }
  const empty=body.querySelector(".v60-empty");if(empty)empty.remove();
 }else{
  const nav=body.querySelector(".v60-step-nav");if(nav){const title=nav.parentElement.querySelector("h2");if(title)title.textContent="準備 → 予約 → 支払い";const kicker=nav.parentElement.querySelector(".v60-kicker");if(kicker)kicker.textContent="② 進める";[...nav.querySelectorAll("button")].forEach((b,i)=>{const strong=b.querySelector("strong");if(strong)strong.textContent=["役割分担","予約確認","支払管理"][i]})}
 }
 const result=body.querySelector(".v60-result");
 if(!result)return;
 const oldHead=result.querySelector(".v60-result-head");if(oldHead){const k=oldHead.querySelector(".v60-kicker");if(k)k.textContent="③ 結果";}
 const visual=result.querySelector(".hv-result"),oldGrid=result.querySelector(".v60-result-grid");
 if(visual&&oldGrid){const d=disclosure("＋ 結果の詳細・判断材料", [oldGrid]);if(d)d.open=false;}
 const duplicate=result.querySelector(".v60-trip-stats");if(duplicate)duplicate.remove();
 if(typ==="education"&&key&&visual){
  const marks=key==="a"?[["学習","2 / 3回"],["見守り","4 → 5時間"]]:key==="b"?[["学習","3 / 3回"],["送迎","2 → 4時間"]]:[["体験","2 / 2回"],["継続","未判定"]];
  // Essential context is concise; exact tables and original evaluation remain in disclosure.
  const cue=E("div","hc-cue",key==="a"?"学習目標に未達・購入月は予算内":key==="b"?"学習目標達成・毎月の予算は不足":"体験できた。継続方法はこれから。");visual.append(cue);
 }else if(typ==="car"&&key&&visual){
  visual.append(E("div","hc-cue",key==="hold"?"点検で判断材料を得た｜整備・購入は未実施":key==="b"?"資金余力2万円｜安全性は未確認":"資金余力86万円｜安全性は未確認"));
 }else if(typ==="travel"&&visual){
  visual.append(E("div","hc-cue",["担当を分けた｜負担の偏りは未確認","購入・決済と予約確定は別","カード利用と引落しは同じ費用"][idx]));
  const actions=result.querySelector(".v60-result-actions");if(actions&&idx<2){const next=E("button","v60-btn hc-next","次の工程へ →");next.type="button";next.onclick=()=>setTravelStep(idx+1);actions.prepend(next)}
 }
}


function threeColumns(root,body){
 const E=(tag,cls,html)=>{const e=document.createElement(tag);e.className=cls||"";if(html!==undefined)e.innerHTML=html;return e};
 const typ=state.topic,key=state.choice,idx=state.step;
 const topicNav=root.querySelector(".v60-topics");if(topicNav)topicNav.classList.add("kt3-fixed");
 const svg=(content,label)=>'<svg viewBox="0 0 120 92" role="img" aria-label="'+label+'" xmlns="http://www.w3.org/2000/svg">'+content+'</svg>';
 const travelArt=[
 svg([24,60,96].map((x,i)=>'<circle cx="'+x+'" cy="21" r="11" fill="#f0d5bd" stroke="#648677"/><path d="M'+(x-11)+' 36 Q'+x+' 29 '+(x+11)+' 36 V54 H'+(x-11)+'Z" fill="'+["#7092a4","#b78d91","#d5b56c"][i]+'"/><path d="M'+x+' 55 V65" stroke="#648677" stroke-width="2"/><rect x="'+(x-14)+'" y="67" width="28" height="17" rx="3" fill="#dceadf" stroke="#648677"/>').join(""),"家族で役割分担"),
 svg('<rect x="25" y="8" width="70" height="76" rx="5" fill="#e5f0e7" stroke="#648677" stroke-width="2"/>'+[26,45,64].map(y=>'<path d="M36 '+y+' l5 5 l9 -11 M59 '+y+' H82" fill="none" stroke="#287b50" stroke-width="2.5" stroke-linecap="round"/>').join(""),"予約内容を確認"),
 svg('<rect x="15" y="19" width="90" height="54" rx="6" fill="#7092a4"/><rect x="15" y="29" width="90" height="10" fill="#536d80"/><rect x="25" y="50" width="26" height="10" rx="2" fill="#dceadf"/><circle cx="92" cy="69" r="17" fill="#d5b56c" stroke="#b58a50"/><text x="92" y="76" text-anchor="middle" font-size="18" fill="#655c51">¥</text>',"支払管理")
 ];
 const spec={
 education:[["自宅学習","自宅","4,000円","参考書・問題集代｜初回一時支出","見守り：月4時間"],["学習教室","教室","12,000円／月","教材費込み月謝｜継続支出","送迎：月2時間"],["無料体験","体験","1,000円","2回分の交通費等｜一時支出","継続費用は未確定"]],
 car:[["整備する","整備","12万円","今の車の整備費見積｜一時支出","燃費10km/L"],["買い替える","購入","95万円","中古車の購入費見積｜一時支出","候補車の燃費15km/L"],["まず点検","点検","6,000円","点検費｜判断前の一時支出","修理・購入は未定"]],
 travel:[["役割分担","準備","誰が担当？","宿泊・移動・現地準備","役割と残作業を確認"],["予約確認","予約","何を確認？","条件確認・購入判断・予約照合","予約確定と決済を区別"],["支払管理","支払","いつ支払う？","旅行費10.5万円の見込み","予算・費用・引落日を区別"]]
 };
 const items=spec[typ];if(!items)return;
 const grid=body.querySelector(typ==="travel"?".v60-step-nav":".v60-choice-grid");
 if(!grid)return;grid.classList.add("kt3-fixed","kt3-choices");grid.setAttribute("aria-label",typ==="travel"?"旅行の3工程":"3つの方法");
 const active=typ==="travel"?idx:["a","b","hold"].indexOf(key);
 [...grid.querySelectorAll("button")].forEach((b,i)=>{
 const a=items[i];if(!a)return;
 const art=typ==="travel"?travelArt[i]:b.querySelector(".hc-scene")?.innerHTML||"";
 const selected=active===i;
 b.innerHTML='<span class="kt3-letter">'+(typ==="travel"?"STEP "+(i+1):["A","B","C"][i])+'</span><span class="kt3-art">'+art+'</span><strong class="kt3-name"><span class="kt3-full">'+a[0]+'</span><span class="kt3-short">'+a[1]+'</span></strong><span class="kt3-price">'+a[2]+'</span><span class="kt3-arrow" aria-hidden="true">'+(selected?"▴":"▾")+'</span>';
 b.classList.add("kt3-tile");b.setAttribute("aria-label",(typ==="travel"?"STEP "+(i+1):["A","B","C"][i])+" "+a[0]+" "+a[2]+" "+a[3]+" "+a[4]);if(typ!=="travel")b.setAttribute("aria-expanded",String(selected));
 });
 const old=body.querySelector(".kt3-selection");if(old)old.remove();
 if(active<0){grid.after(E("p","kt3-hint","イラストを押して確認"));return}
 const a=items[active];const selected=E("section","kt3-selection");selected.setAttribute("aria-label","選択した内容の条件");
 selected.innerHTML='<div class="kt3-selected-head"><strong>'+a[0]+'</strong><b>'+a[2]+'</b></div><div class="kt3-selected-detail"><span>'+a[3]+'</span><span>'+a[4]+'</span></div>';
 grid.after(selected);
}


function readableHousehold(root,body){
 const q=(s,p=root)=>p.querySelector(s);
 const getOffset=()=>{
  const h=document.querySelector(".k-site-header"),j=document.querySelector("#app .journey");
  const height=(n)=>n&&getComputedStyle(n).display!=="none"&&["sticky","fixed"].includes(getComputedStyle(n).position)?n.getBoundingClientRect().height:0;
  const top=Math.ceil(height(h)+height(j)+8);
  root.style.setProperty("--kt4-scroll-top",top+"px");return top;
 };
 getOffset();
 if(!root.dataset.kt4Resize){root.dataset.kt4Resize="1";window.addEventListener("resize",()=>{if(root.isConnected)getOffset()},{passive:true});}
 const behavior=()=>matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth";
 const reveal=(n)=>{if(!n||!n.isConnected)return;const box=n.matches("summary")?n.parentElement:n;const trigger=n.matches("summary")?n:(n.querySelector(".kt3-tile[aria-expanded=true],.kt3-tile[aria-current=step]")||n);const result=n.matches(".kt3-choices")?body.querySelector(".v60-result"):null;ktBoxScroll(root,box,trigger,result)};
 // All native details in the household exercise: single +/− marker and an accessible close control.
 body.querySelectorAll("details").forEach(d=>{
  const s=d.querySelector(":scope > summary");if(!s||d.dataset.kt4)return;d.dataset.kt4="1";
  const label=s.textContent.replace(/^\s*[＋+−－-]\s*/,"").trim();
  s.textContent=label;s.classList.add("kt4-summary");d.classList.add("kt4-detail");
  const bottom=document.createElement("button");bottom.type="button";bottom.className="kt4-close";bottom.textContent="− 閉じる";bottom.setAttribute("aria-label",label+"を閉じる");bottom.addEventListener("click",()=>{d.open=false;reveal(s);s.focus({preventScroll:true})});d.append(bottom);
  // Native toggle events can also be fired during construction; only user-opened boxes scroll.
  let userAction=false;s.addEventListener("click",()=>{userAction=true});
  d.addEventListener("toggle",()=>{s.setAttribute("aria-expanded",String(d.open));if(userAction&&d.open)reveal(s);userAction=false;});
  s.setAttribute("aria-expanded",String(d.open));
 });
 const grid=q(".kt3-choices",body);if(!grid)return;
 [...grid.querySelectorAll(".kt3-tile")].forEach((b,i)=>{
  const ar=b.querySelector(".kt3-arrow");if(ar){ar.textContent=state.topic==="travel"?"確認":b.getAttribute("aria-expanded")==="true"?"− 閉じる":"＋ 結果";ar.removeAttribute("aria-hidden")}
  b.addEventListener("click",()=>{const selected=b.getAttribute("aria-expanded")==="true";requestAnimationFrame(()=>{
   if(!root.isConnected)return;
   const next=q(".kt3-choices",body);const current=q(".kt3-selection",body);
   // Choice controls stay just above the newly revealed result rather than being scrolled away.
   if(next&&(state.topic==="travel"||current||selected))reveal(next);
  })});
 });
}


function fourQuestions(root,body){
 const typ=state.topic,key=state.choice,idx=state.step;
 const result=body.querySelector(".v60-result");if(!result)return;
 const travel=typ==="travel";
 if(!travel&&!key)return;
 const d=DATA[typ],r=d.results[travel?tripKeys[idx]:key];if(!r)return;
 const chosen=travel?d.options[tripKeys[idx]]:d.options[key];
 const actual=travel?["準備・役割分担（支払いは未確認）","交通費25,000円をカード決済","旅行費105,000円の見込み"][idx]:[chosen.name,r.rows?.[0]?.[2]].filter(Boolean).join("｜");
 const purpose=travel?d.purpose:scenario[typ].purpose;
 const answer3=travel?r.evaluation:scenario[typ].meaning[key][0];
 const answer4=travel?r.next:scenario[typ].meaning[key][1];
 const data=[["何に使った？","何に？",actual],["どうしたかった？","目的は？",purpose],["どうだった？","結果は？",answer3],["次はどうする？","次は？",answer4]];
 const art=[
 '<rect x="9" y="20" width="48" height="34" rx="5" fill="#dceadf" stroke="#648677" stroke-width="2"/><path d="M9 29 H57" stroke="#648677" stroke-width="2"/><rect x="43" y="34" width="20" height="12" rx="4" fill="#fff" stroke="#648677"/><circle cx="28" cy="14" r="10" fill="#d5b56c" stroke="#b58a50"/><text x="28" y="18" font-size="13" text-anchor="middle" fill="#655c51">¥</text>',
 '<circle cx="35" cy="32" r="25" fill="#e7efe8" stroke="#648677" stroke-width="2"/><circle cx="35" cy="32" r="16" fill="white" stroke="#77b58a" stroke-width="2"/><circle cx="35" cy="32" r="7" fill="#77b58a"/><path d="M35 32 L59 8 M51 8 H59 V16" fill="none" stroke="#287b50" stroke-width="3" stroke-linecap="round"/>',
 '<rect x="14" y="13" width="42" height="45" rx="4" fill="#fff" stroke="#648677" stroke-width="2"/><rect x="25" y="7" width="20" height="10" rx="3" fill="#dceadf" stroke="#648677"/><path d="M23 28 L27 32 L35 23 M39 29 H49 M23 43 L27 47 L35 38 M39 44 H49" stroke="#287b50" stroke-width="2.5" fill="none" stroke-linecap="round"/>',
 '<path d="M10 48 H29 Q35 48 35 40 V14 M35 40 Q35 33 43 33 H60" fill="none" stroke="#648677" stroke-width="5" stroke-linecap="round"/><path d="M25 23 L35 13 L45 23 M52 25 L62 33 L52 41" fill="none" stroke="#287b50" stroke-width="3" stroke-linecap="round"/><circle cx="10" cy="48" r="5" fill="#d5b56c"/>'
 ];
 const E=(tag,cls,t)=>{const el=document.createElement(tag);el.className=cls||"";if(t!==undefined)el.textContent=t;return el};
 const icon=i=>'<svg viewBox="0 0 70 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'+art[i]+'</svg>';
 const box=E("section","kt-fourq kt5-fourq");box.setAttribute("aria-label","選択から振り返りまで");
 box.append(E("h3","kt-fourq-title","同じ画面で、4つの問いを振り返る"));
 const grid=E("div","kt-fourq-grid kt5-four-grid");
 const detail=E("div","kt5-four-detail");detail.id="kt5-four-answer";detail.hidden=true;
 const buttons=[];
 function offset(){const h=document.querySelector(".k-site-header"),j=document.querySelector("#app .journey");return [h,j].reduce((n,x)=>n+(x&&getComputedStyle(x).display!=="none"&&["sticky","fixed"].includes(getComputedStyle(x).position)?x.getBoundingClientRect().height:0),8)}
 function scrollControls(){ktBoxScroll(root,box,grid,active>=0?detail:null)}
 let active=-1;
 function update(i,scroll=true){active=active===i?-1:i;buttons.forEach((b,k)=>{b.setAttribute("aria-expanded",String(k===active));b.querySelector(".kt5-plus").textContent=k===active?"−":"＋"});detail.replaceChildren();detail.hidden=active<0;if(active>=0){const heading=E("strong","",data[active][0]);const p=E("p","",data[active][2]);const close=E("button","kt5-close","− 閉じる");close.type="button";close.addEventListener("click",()=>{const prev=active;update(prev);buttons[prev]?.focus({preventScroll:true})});detail.append(heading,p,close)}if(scroll)scrollControls()}
 data.forEach(([q,short,a],i)=>{
 const item=E("article","kt-fourq-item kt5-four-item");
 const wide=E("div","kt5-wide");wide.innerHTML=icon(i);wide.append(E("strong","",q),E("p","",a));
 const b=E("button","kt5-four-button");b.type="button";b.setAttribute("aria-expanded","false");b.setAttribute("aria-controls","kt5-four-answer");b.setAttribute("aria-label",q+"｜回答を開閉");b.innerHTML=icon(i);b.append(E("span","kt5-question",short),E("span","kt5-plus","＋"));b.addEventListener("click",()=>update(i));buttons.push(b);item.append(wide,b);grid.append(item)
 });
 box.append(grid,detail);result.querySelector(".v60-result-actions")?.before(box);if(!box.parentNode)result.append(box);
 // Keep the selected condition ahead of the result, not displaced by the old late reconcile.
 if(!travel){const selected=body.querySelector(".kt3-selection");if(selected&&selected.parentNode&&selected.nextElementSibling!==result){selected.after(result);result.classList.add("kt-flow-inline")}}
}


function balancedHousehold(root,body){
 // Restore the approved savings split as primary information, not an optional footnote.
 const reserve=root.querySelector(".hc-reserve");if(reserve){const title=reserve.querySelector(".hv-title"),grid=reserve.querySelector(".hv-grid");if(title)reserve.before(title);if(grid)reserve.before(grid);reserve.remove();}
 const typ=state.topic,key=state.choice,plan=body.querySelector(".hv-plan");
 // Before the decision, the main comparison belongs on the page. Detailed numbers remain optional.
 if(plan&&(!key||typ==="travel")){const wrap=plan.closest(".hc-detail");if(wrap){wrap.before(plan);plan.classList.add("kt6-primary-plan");}}
 const result=body.querySelector(".v60-result"),visual=result?.querySelector(".hv-result"),detail=result?.querySelector(".hc-detail");
 // Reuse the existing table disclosure and event handlers, but give its table the entire available width.
 const tableBox=result?.querySelector(".v60-result-grid .hv-details");
 if(result&&visual&&tableBox){visual.after(tableBox);tableBox.classList.add("kt6-full-table");const s=tableBox.querySelector("summary");if(s)s.textContent="予定・仮想結果の数値表";}
 // Primary assumptions are kept visible as concise labels; no duplicate full explanation.
 const focus=body.querySelector(".v60-focus"),lead=focus?.querySelector(".hv-topic-intro");
 if(lead&&!lead.querySelector(".kt6-assumption")){
 const a=document.createElement("p");a.className="kt6-assumption";a.textContent=typ==="education"?"予定貯蓄 25,000円／月":typ==="car"?"生活防衛資金100万円｜燃料170円/L":"貯蓄からの一時支出";lead.after(a);
 }
 const adjust=()=>{
  if(!root.isConnected)return;
  const wide=root.clientWidth>=820;
  const mode=wide?"wide":"compact";
  if(body.dataset.kt6Mode===mode)return;
  body.dataset.kt6Mode=mode;
  if(tableBox)tableBox.open=wide;
 };
 if(root._kt6Resize)root._kt6Resize.disconnect();
 body.dataset.kt6Mode="";adjust();
 root._kt6Resize=new ResizeObserver(adjust);root._kt6Resize.observe(root);
}


/* One geometry rule for all actual household disclosures. */
function ktBoxScroll(root,box,trigger,tail){if(window.ktGlobalBoxScroll)window.ktGlobalBoxScroll(box,trigger,tail);}
function ktBoxMarkers(root,body){
 // All actual native disclosures use exactly one state-dependent marker.
 root.querySelectorAll("details").forEach(d=>{
  const s=d.querySelector(":scope > summary");if(!s)return;
  s.classList.add("kt7-summary");if(!s.dataset.kt7Label){s.dataset.kt7Label="1";const first=s.firstChild;if(first?.nodeType===3)first.textContent=first.textContent.replace(/^\s*[＋+−－-]\s*/,"")}
  s.setAttribute("aria-expanded",String(d.open));
  if(d.dataset.kt7)return;d.dataset.kt7="1";
  let user=false;s.addEventListener("click",()=>{user=true});
  d.addEventListener("toggle",()=>{s.setAttribute("aria-expanded",String(d.open));if(user&&d.open)ktBoxScroll(root,d,s,null);user=false});
 });
 // The A/B/C cards open and close a result box. Travel step navigation is not a disclosure.
 const grid=body.querySelector(".kt3-choices");
 if(grid&&state.topic==="travel"){
  grid.querySelectorAll(".kt3-tile").forEach(b=>{b.removeAttribute("aria-expanded");const marker=b.querySelector(".kt3-arrow");if(marker)marker.textContent="確認";});
 }else if(grid){
  grid.querySelectorAll(".kt3-tile").forEach(b=>{
   const marker=b.querySelector(".kt3-arrow");if(marker){marker.textContent=b.getAttribute("aria-expanded")==="true"?"−":"＋";marker.classList.add("kt7-choice-marker")}
  });
 }
}


/* V11: single renderer for each information role. No previous visual decorators called. */
const K11=(tag,cls,t)=>element(tag,cls,t);
const K11icons={house:'<path d="M10 43L50 9L90 43V84H10Z" fill="#dceadf" stroke="#648677" stroke-width="3"/><rect x="41" y="54" width="18" height="30" fill="#fff" stroke="#648677"/>',school:'<path d="M10 30H90V84H10Z" fill="#dceaf0" stroke="#7092a4" stroke-width="3"/><path d="M5 30L50 9L95 30" fill="#d5b56c" stroke="#a8894e" stroke-width="3"/><path d="M23 43H37V57H23ZM63 43H77V57H63ZM42 64H58V84H42Z" fill="white"/>',search:'<circle cx="42" cy="39" r="26" fill="#e5eef2" stroke="#648677" stroke-width="5"/><path d="M61 59L85 83" stroke="#648677" stroke-width="10" stroke-linecap="round"/>',car:'<path d="M10 45L24 24H74L90 45V72H10Z" fill="#dceaf0" stroke="#648677" stroke-width="3"/><path d="M29 29H70L80 45H20Z" fill="#fff"/><circle cx="28" cy="72" r="10" fill="#536d60"/><circle cx="73" cy="72" r="10" fill="#536d60"/>',wrench:'<path d="M67 12Q45 6 37 26Q33 37 41 45L15 71Q10 78 18 84Q24 88 30 81L56 55Q76 63 86 42L72 45L60 34Z" fill="#a8bdc4" stroke="#648677" stroke-width="2"/>',people:'<circle cx="22" cy="25" r="12" fill="#e8cbb5"/><circle cx="50" cy="19" r="12" fill="#e8cbb5"/><circle cx="78" cy="25" r="12" fill="#e8cbb5"/><path d="M7 73V48Q22 32 37 48V73Z" fill="#7092a4"/><path d="M35 73V43Q50 27 65 43V73Z" fill="#b9899c"/><path d="M63 73V48Q78 32 93 48V73Z" fill="#d5b56c"/>',father:'<circle cx="50" cy="24" r="17" fill="#e8cbb5"/><path d="M24 84V58Q50 32 76 58V84Z" fill="#7092a4"/>',mother:'<circle cx="50" cy="24" r="17" fill="#e8cbb5"/><path d="M24 84V58Q50 32 76 58V84Z" fill="#b9899c"/>',child:'<circle cx="50" cy="32" r="15" fill="#e8cbb5"/><path d="M30 84V62Q50 41 70 62V84Z" fill="#d5b56c"/>',check:'<rect x="25" y="18" width="50" height="63" rx="6" fill="#fff" stroke="#648677" stroke-width="2"/><rect x="38" y="12" width="24" height="12" rx="3" fill="#dceadf" stroke="#648677"/><path d="M34 38l6 6 10-13M55 39H66M34 59l6 6 10-13M55 60H66" stroke="#287b50" fill="none" stroke-width="3"/>',wallet:'<rect x="12" y="25" width="73" height="44" rx="7" fill="#dceadf" stroke="#648677" stroke-width="2"/><path d="M12 36H85" stroke="#648677" stroke-width="2"/><circle cx="38" cy="20" r="12" fill="#d5b56c"/><text x="38" y="25" text-anchor="middle" font-size="14" fill="#655c51">¥</text>',book:'<path d="M13 22Q33 15 50 28Q67 15 87 22V69Q66 63 50 75Q32 63 13 69Z" fill="#e5f0e7" stroke="#648677" stroke-width="2"/><path d="M50 28V75M21 35L40 38M60 38L79 35" stroke="#648677" stroke-width="2" fill="none"/>',clock:'<circle cx="50" cy="45" r="31" fill="#e5eef2" stroke="#7092a4" stroke-width="3"/><path d="M50 24V45L66 54" stroke="#476c80" stroke-width="4" fill="none" stroke-linecap="round"/>',factory:'<path d="M10 78V41L34 28V43L58 28V44H73V15H86V78Z" fill="#dceadf" stroke="#648677" stroke-width="2"/><path d="M20 56H30V66H20ZM42 56H52V66H42ZM64 56H74V66H64Z" fill="#fff"/>',target:'<circle cx="50" cy="45" r="31" fill="#e7efe8" stroke="#648677" stroke-width="2"/><circle cx="50" cy="45" r="20" fill="#fff" stroke="#77b58a" stroke-width="2"/><circle cx="50" cy="45" r="8" fill="#77b58a"/><path d="M50 45L82 13M71 13H82V24" stroke="#287b50" fill="none" stroke-width="4"/>'};
function kPic(key){const n=K11("div","k11-pic");n.innerHTML='<svg viewBox="0 0 100 94" aria-hidden="true">'+(K11icons[key]||K11icons.check)+'</svg>';return n}
function kZone(role,title,sub){const n=K11("section","k11-zone k11-"+role);n.dataset.role=role;n.append(K11("h2","k11-heading",title));if(sub)n.append(K11("p","k11-sub",sub));return n}
function kGrid(n=3){return K11("div","k11-grid k11-n"+n)}
function kTile(i,t,v,small){const n=K11("article","k11-tile");if(i)n.append(kPic(i));n.append(K11("span","k11-label",t),K11("strong","k11-value",v));if(small)n.append(K11("small","k11-note",small));return n}
function kTable(head,rows){const n=rowData(head,rows);n.classList.add("k11-table");return n}
function kDetails(title,content){const d=K11("details","k11-details");d.append(K11("summary","",title),content);return d}
function kNext(t,fn,primary=true){return button(t,primary?"k11-next k11-primary":"k11-next",fn)}
function kLegend(){const n=K11("div","k11-legend");for(const [r,t] of [["pre","前提条件"],["choose","選択・比較"],["result","結果"],["analysis","分析"],["explain","解説"]])n.append(K11("span","k11-"+r,t));return n}
function kScroll(root,zone,control,tail){if(state.topic==="education"&&state.choice){window.kt28RevealEducation?.(state.choice);return;}requestAnimationFrame(()=>{if(!zone?.isConnected)return;const marker=control?.querySelector(".k11-direct-mark");if(marker&&tail){window.kt14Reveal?.(marker,tail,root.querySelector(".k11-analysis")||tail)}else{window.kt14Reveal?.(control||zone,tail||zone,tail||zone)}})}
const k11Keys=["a","b","hold"];
const k11Edu=[
 {name:"自宅学習",icon:"house",cost:"4,000円",unit:"初回教材費",rows:[["初回教材費","4,000円","4,500円"],["見守り","月4時間","月5時間"],["学習回数","週3回","週2回"]],analysis:[["wallet","購入月の自由枠","5,500円残る"],["target","学習目標","1回未達"],["clock","家族の時間","1時間増"]],hook:"費用を抑えても、無理なく続けられる？",work:"内製",roles:["内製の必要性","費用・時間","実際の仕事量"],metrics:["作業時間","発生費用","業務の達成状況"],summary:"外部への支払いと、社内の負担は別。"},
 {name:"学習教室",icon:"school",cost:"12,000円",unit:"教材費込み月謝",rows:[["月謝","12,000円","12,000円"],["送迎","月2時間","月4時間"],["学習回数","週3回","週3回"]],analysis:[["wallet","毎月の自由枠","2,000円不足"],["target","学習目標","達成"],["clock","送迎時間","2時間増"]],hook:"目標を達成しても、費用と送迎の負担を続けられる？",work:"外部委託",roles:["委託目的","委託費・管理負担","仕事への影響"],metrics:["委託費","社内対応時間","期待した成果"],summary:"外注の成果と全体の負担を分けて評価。"},
 {name:"無料体験",icon:"search",cost:"1,000円",unit:"2回分の交通費等",rows:[["交通費等","1,000円","1,000円"],["体験回数","2回","2回"],["継続学習","未判定","未判定"]],analysis:[["wallet","購入月の自由枠","9,000円残る"],["target","学習の継続","未判定"],["clock","今後の負担","要確認"]],hook:"体験できたことと、続けられることは同じ？",work:"試験的な外部委託",roles:["試行目的","費用・継続条件","業務の変化"],metrics:["試行費用","対応品質","本格運用の負担"],summary:"試行は本格運用の成果ではなく、判断材料。"}
];
const k11Car=[
 {name:"整備",icon:"wrench",cost:"12万円",unit:"整備見積",rows:[["整備費","12万円","14万円"]],spend:14,room:86,saving:"186万円",hook:"整備しただけで、将来も安心して使える？",work:"設備保全",roles:["事業継続","保全費用","設備の状態"],metrics:["点検記録","故障履歴","保全費用","停止影響"],summary:"修理の実施と安定稼働は別。"},
 {name:"買い替え",icon:"car",cost:"95万円",unit:"購入見積",rows:[["購入費","95万円","98万円"]],spend:98,room:2,saving:"102万円",hook:"燃料費が下がっても、手元資金は十分？",work:"設備更新",roles:["投資目的","資金・総費用","利用上の効果"],metrics:["初期投資","維持費","資金余力","更新後の効果"],summary:"維持費の改善と投資全体の妥当性は別。"},
 {name:"点検",icon:"search",cost:"6,000円",unit:"点検費",rows:[["点検費","6,000円","6,000円"],["要修理部品","未把握","1件"],["修理見積","未把握","3万円"]],spend:.6,room:99.4,saving:"199.4万円",hook:"修理の必要性・緊急度は？",work:"予備部品の管理",roles:["停止リスク","在庫・保有費用","部品の必要性"],metrics:["故障頻度","調達期間","停止影響","保有費用","予備品在庫"],summary:"なぜ、その部品を、その数量だけ持つのか。"}
];
const k11Trip=[
 {name:"役割分担",icon:"people",entry:"家族3人・旅行予算10万円",ask:"誰が何をする？",out:"担当・条件・残作業を共有",next:"担当者が予約条件を確認",work:"職務・責任範囲"},
 {name:"予約・購入",icon:"check",entry:"担当・条件・残作業を共有済み",ask:"誰が決め、誰が実行する？",out:"条件・予約・決済を確認",next:"父が購入・支払情報を集約",work:"購買申請・決裁権限"},
 {name:"支払管理",icon:"wallet",entry:"購入・支払情報を集約",ask:"いくら必要で、いつ支払う？",out:"予算超過を把握",next:"家族で旅行内容・予算を再判断",work:"予算管理・資金繰り"}
];
function kFamily(){if(state.topic==="travel"){const n=K11("div","k20-inactive-family");n.hidden=true;n.style.display="none";return n;}const n=kZone("pre","前提条件｜家族と家計");const g=kGrid(3);for(const [i,t] of [["father","父"],["mother","母"],["child","子ども（小学生）"]])g.append(kTile(i,t,""));n.append(g);const cash=kGrid(4);for(const [t,v] of [["手取り／月","32万円"],["生活費／月","28.5万円"],["予定貯蓄／月","2.5万円"],["自由枠／月","1万円"]])cash.append(kTile(null,t,v));n.append(cash);return n}
function kRows(rows){const n=K11("div","k11-result-rows");const head=K11("div","k11-result-row k11-rowhead");for(const v of ["確認項目","予定","","仮想結果"])head.append(K11("span","",v));n.append(head);for(const [t,a,b] of rows){const r=K11("div","k11-result-row");r.append(K11("strong","",t),K11("span","",a),K11("span","k11-arrow","→"),K11("b","",b));n.append(r)}return n}
function kFuel(){const n=K11("div","k11-fuel");n.append(K11("strong","","月の燃料費｜旧車・候補車の同条件試算"));for(const [t,v,w] of [["旧車","12,240円",100],["候補車","8,160円",66.6667]]){const line=K11("div","k11-barline");line.append(K11("span","",t),K11("b","",v));const track=K11("div","k11-track"),bar=K11("div","k11-bar");bar.style.width=w+"%";track.append(bar);n.append(line,track)}n.append(K11("small","k11-note","月4,080円差。購入後の実測値ではありません。"));return n}
function kChoice(root,body,typ){const arr=typ==="education"?k11Edu:k11Car;const pre=kZone("pre","前提条件｜今回の目的",scenario[typ].purpose);pre.append(K11("div","k11-note",typ==="education"?"学習目標：週3回":"月720km・燃料単価170円/L"));if(typ==="car")pre.append(k12Capital());body.append(pre);
 const choose=kZone("choose","選択・比較｜何に使う？","A・Bは実行方法、Cは事前に確かめる方法。");const grid=kGrid(3);grid.id="k11-choices";arr.forEach((s,i)=>{const key=k11Keys[i],on=state.choice===key;const b=button("","k11-choice",()=>{setChoice(key);const newGrid=root.querySelector("#k11-choices"),tail=root.querySelector(".k11-result");if(state.choice)kScroll(root,newGrid,newGrid?.querySelector("[aria-expanded=true]"),tail);else{const marker=newGrid?.querySelector("[data-v60-choice="+key+"] .k11-direct-mark");if(marker)window.kt14Reveal?.(marker,marker,marker)}});b.setAttribute("aria-expanded",String(on));b.setAttribute("aria-label",s.name+(on?"を閉じる":"の結果を開く"));b.dataset.v60Choice=key;b.append(kPic(s.icon),K11("strong","","ABC"[i]+" "+s.name),K11("b","k11-value",s.cost),K11("small","",s.unit),K11("span","k11-direct-mark",on?"−":"＋"));grid.append(b)});choose.append(grid);
 if(typ==="education"){choose.append(K11("p","k11-note","Aの教材費・Cの体験費は一時支出。Bの月謝は継続支出。"))}else choose.append(kFuel());body.append(choose);
 const i=k11Keys.indexOf(state.choice);if(i<0)return;const s=arr[i];
 const result=kZone("result","結果｜どうだった？",s.name+"｜予定と仮想結果");result.append(kRows(s.rows));if(typ==="car")result.append(kTile(null,"支出後の貯蓄",s.saving));body.append(result);
 const analysis=kZone("analysis","分析｜次はどうする？");if(typ==="education"){const ag=kGrid(3);s.analysis.forEach(x=>ag.append(kTile(...x)));analysis.append(ag);if(i===0)analysis.append(K11("small","k11-note","購入月の予定貯蓄2.5万円は維持。"));if(i===1)analysis.append(K11("small","k11-note","貯蓄を守るには他の支出の調整が必要。"));if(i===2)analysis.append(K11("small","k11-note","2回の体験だけでは継続の成果は判断できない。"))}else{const bar=K11("div","k11-split k11-capital");for(const [cl,w] of [["k11-defense",100],["k11-room",s.room],["k11-spent",s.spend]]){const b=K11("span",cl);b.style.flex=String(w);bar.append(b)}analysis.append(bar,K11("small","k11-note","青：防衛資金100万円　紫：残る余力　茶：今回の支出"),kTile(null,"生活防衛資金を除く余力",s.room+"万円"),K11("small","k11-note",i===2?"点検で判明した3万円は整備Aと同一範囲とは未確認。":"将来の安全性は未確認。燃費だけでは比較できない。"))}analysis.append(K11("strong","k11-hook",s.hook));const actions=K11("div","k11-actions");actions.append(kNext("別の方法を選ぶ",()=>{state.choice=null;sync();draw();root.querySelector("#k11-choices")?.scrollIntoView({block:"start"})},false),kNext("03 会社なら？ →",()=>go03(typ,state.choice)));analysis.append(actions);body.append(analysis);
}
function kRoleRow(name,icon,items){const n=kTile(icon,name,"");const list=K11("div","k11-role-items");items.forEach(t=>list.append(K11("span","",t)));n.append(list);return n}

/* V15: reasons for payment terms, then three possible decisions. */
const k13Terms=[
 {key:"early",title:"A 価格優先",total:100000,share:30000,collectAmount:70000,advance:70000,date:"12/10",collect:"2/28",desc:"早期割引を利用し、親族分を立て替える。",note:"全員の費用を抑えられるが、幹事家族は親族分7万円を約2か月半立て替える。"},
 {key:"late",title:"B 資金優先",total:102000,share:30600,collectAmount:71400,advance:0,date:"旅行当日",collect:"2/28",desc:"通常料金で予約し、集金後に支払う。",note:"全員の負担が少し増えるが、幹事家族の立替は不要。"},
 {key:"negotiate",title:"C 条件交渉",total:100000,share:30000,collectAmount:70000,advance:0,date:"12/10",collect:"12/9",desc:"早期割引のメリットを伝え、親族に早めの集金を相談。",note:"早期入金に合意できれば、全員の費用と幹事家族の立替負担を抑えられる。合意できなければA・Bを再検討する。"}
];
const k13Cash=v=>v.toLocaleString("ja-JP")+"円";
function k13Payment(){const q=new URLSearchParams(location.search).get("pay"),saved=sessionStorage.getItem("kt-joint-trip-payment");return k13Terms.some(t=>t.key===q)?q:k13Terms.some(t=>t.key===saved)?saved:null}
function k13Select(key){if(key)sessionStorage.setItem("kt-joint-trip-payment",key);else sessionStorage.removeItem("kt-joint-trip-payment");const q=new URL(location.href);if(key)q.searchParams.set("pay",key);else q.searchParams.delete("pay");history.replaceState(history.state,"",q.pathname+q.search+q.hash)}
function k13Current(){return k13Terms.find(t=>t.key===k13Payment())||null}
function k16Shares(t){const wrap=K11("div","k16-share");wrap.dataset.total=String(t.total);wrap.dataset.collect=String(t.collectAmount);wrap.append(K11("strong","k16-total","宿泊費合計 "+k13Cash(t.total)));const bar=K11("div","k16-share-bar");const g=kGrid(3);[["幹事家族",30],["親族A",40],["親族B",30]].forEach(([name,p],i)=>{const b=K11("span","k16-segment",p+"%");b.style.width=p+"%";b.style.background=["#527E9B","#357A54","#A67C35"][i];bar.append(b);const amount=Math.round(t.total*p/100);const n=kTile(null,name,k13Cash(amount));n.dataset.familyShare=String(amount);g.append(n)});wrap.append(bar,g);return wrap}
function k13Svg(t){const n=K11("div","k13-cashgraph"),early=t.key==="early",late=t.key==="late";const y=v=>88-v*.0008;const collect=t.collectAmount;const events=early?[[100,-t.total,"−10万円"],[230,-t.share,"＋7万円"]]:late?[[230,collect,"＋7.14万円"],[306,-t.share,"−10.2万円"]]:[[60,collect,"＋7万円"],[100,-t.share,"−10万円"]];let d="M35 88";for(const [x,v] of events)d+="H"+x+"V"+y(v);d+="H324";const labels=events.map(([x,v,label],i)=>'<text x="'+(late&&i===1?289:x)+'" y="'+(i===0&&early?185:v>0?y(v)-8:y(v)+19)+'">'+label+'</text>').join("");n.innerHTML='<svg viewBox="0 0 350 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+t.title+'：'+t.collect+'に'+k13Cash(collect)+'集金、'+t.date+'に宿泊費'+k13Cash(t.total)+'を支払い、最終自己負担'+k13Cash(t.share)+'"><g stroke="#bdcec2" stroke-dasharray="4 3"><path d="M35 24H324M35 88H324M35 168H324"/></g><g fill="#52695b" font-size="10" text-anchor="end"><text x="31" y="28">+8万</text><text x="31" y="92">0</text><text x="31" y="172">−10万</text></g><path d="'+d+'" fill="none" stroke="#357a54" stroke-width="3.5" stroke-linejoin="round"/><g fill="#275c3e" font-size="12" font-weight="bold" text-anchor="middle">'+labels+'</g><g stroke="#a7bbb0" stroke-dasharray="3 3"><path d="M100 36V188M230 36V188M306 36V188"/></g><g fill="#31543f" font-size="11" text-anchor="middle">'+(t.key==="negotiate"?'<text x="60" y="200">12/9</text>':'')+'<text x="100" y="200">12/10</text><text x="230" y="200">2/28</text><text x="306" y="200">3月・旅行</text></g></svg>';return n}
function k16CompanyRoles(){const block=K11("section","k16-company-roles");block.append(K11("h3","","共通の目的｜会社全体の利益と資金の安定"));const g=kGrid(3);g.append(kTile("wallet","購買部門","仕入価格を重視"),kTile("clock","総務・経理","資金繰りを重視"),kTile("target","経営者","会社全体で判断"));block.append(g,K11("p","k11-note","親族旅行では全員の費用と幹事の立替を考える。会社では部門ごとの判断を利益・資金の両面からつなぐ。"));return block}
function k13People(){const g=kGrid(3);g.append(kRoleRow("父","father",["会計・集金"]),kRoleRow("母","mother",["旅行立案・予約手配"]),kRoleRow("子ども","child",["観光先の希望"]));return g}
function k15Reasons(){const n=K11("div","k15-reasons");for(const [ic,who,why] of [["house","宿泊施設","早期の予約・代金確保のため、全額前払いなら2,000円割引。"],["check","予約担当","早期割引を利用して、3家族の旅行費用を抑えたい。"],["people","親族2家族","費用は安くしたいが、支払いは旅行直前の2月末にしたい。"],["wallet","幹事・会計係","全員の費用を抑えたいが、親族分の立替は避けたい。"]]){const r=K11("div","k15-reason");r.append(kPic(ic),K11("strong","",who),K11("span","",why));n.append(r)}return n}

/* V19: approved independent single-person cash-flow case; internal route key travel retained. */
const k19Options=[["a","一括払い","1月に12万円","wallet"],["b","分割払い","月2万円×6回","clock"],["hold","今回は我慢","賞与後に再検討","search"]];
function k19Calc(key){const pay=Array.from({length:6},(_,i)=>key==="a"?(i===0?12:0):key==="b"?2:0);let cur=10;const bal=pay.map((v,i)=>cur+=4+(i===5?30:0)-([1,3].includes(i)?8:0)-v);return {pay,bal,min:Math.min(10,...bal),end:bal[5]}}
function k19Money(v){return v+"万円"}
function k19Art(kind){const n=K11("div","k19-art "+kind);if(kind==="watch"){n.innerHTML='<svg viewBox="0 0 100 140" role="img" aria-label="腕時計"><rect x="35" y="0" width="30" height="140" rx="6" fill="#52616e"/><circle cx="50" cy="70" r="38" fill="#adb7bf" stroke="#52616e" stroke-width="2"/><circle cx="50" cy="70" r="32" fill="#253b4b"/>'+Array.from({length:12},(_,i)=>'<line x1="'+(50+Math.sin(i*Math.PI/6)*25)+'" y1="'+(70-Math.cos(i*Math.PI/6)*25)+'" x2="'+(50+Math.sin(i*Math.PI/6)*29)+'" y2="'+(70-Math.cos(i*Math.PI/6)*29)+'" stroke="white" stroke-width="2"/>').join("")+'<path d="M50 70L34 58M50 70L68 45" stroke="white" stroke-width="2.5" stroke-linecap="round"/><circle cx="50" cy="70" r="3" fill="#c7a66a"/></svg>'}else{n.innerHTML='<svg viewBox="0 0 125 110" role="img" aria-label="単身者と賃貸マンション"><rect x="5" y="5" width="72" height="100" rx="3" fill="white" stroke="#527e9b" stroke-width="1.5"/>'+Array.from({length:6},(_,i)=>'<rect x="'+(16+i%2*30)+'" y="'+(15+Math.floor(i/2)*24)+'" width="19" height="17" fill="#eaf2f8" stroke="#527e9b"/>').join("")+'<rect x="32" y="86" width="20" height="19" fill="#527e9b"/><circle cx="100" cy="48" r="12" fill="#dcc0a5"/><path d="M82 105V78Q100 52 118 78V105Z" fill="#527e9b"/></svg>'}return n}
function k19Tiles(items,cols=3){const g=kGrid(cols);for(const [ic,t,v,d] of items)g.append(kTile(ic,t,v,d));return g}
function k19Chart(key){const {bal}=k19Calc(key);const n=K11("div","k19-chart");n.dataset.balances=bal.join(",");n.innerHTML='<svg viewBox="0 0 350 234" role="img" aria-label="月末資金残高 '+bal.join("、")+'万円">'+[-10,0,10,20,30,40,50].map(v=>'<line x1="32" y1="'+(168-v*2.9)+'" x2="343" y2="'+(168-v*2.9)+'" stroke="'+(v===0?"#52695b":"#b9ccbf")+'" stroke-dasharray="'+(v===0?"":"3 3")+'"/><text x="27" y="'+(172-v*2.9)+'" text-anchor="end" font-size="10" fill="#52695b">'+v+'</text>').join("")+'<text x="3" y="10" font-size="10" fill="#52695b">万円</text>'+bal.map((v,i)=>'<rect x="'+(43+i*51)+'" y="'+(v>=0?168-v*2.9:168)+'" height="'+(Math.abs(v)*2.9)+'" width="28" rx="2" fill="'+(v<0?"#b65d51":"#357a54")+'"/><text x="'+(57+i*51)+'" y="'+(v<0?181-v*2.9:161-v*2.9)+'" font-weight="bold" font-size="12" text-anchor="middle" fill="'+(v<0?"#9b4e42":"#275c3e")+'">'+v+'</text><text x="'+(57+i*51)+'" y="215" font-size="11" text-anchor="middle" fill="#275c3e">'+(i+1)+'月</text><text x="'+(57+i*51)+'" y="231" font-size="10" text-anchor="middle" fill="#52695b">'+["","税金","","保険","","賞与"][i]+'</text>').join("")+'</svg>';return n}
function k19Table(key){const {pay,bal}=k19Calc(key);const rows=[["期首・前月残",10,...bal.slice(0,5)],["自由資金",4,4,4,4,4,4],["税金",0,-8,0,0,0,0],["保険",0,0,0,-8,0,0],["時計",...pay.map(v=>-v)],["賞与",0,0,0,0,0,30],["月末残高",...bal]];const t=kTable(["万円","1月","2月","3月","4月","5月","6月"],rows.map(row=>row.map((v,i)=>i===0?String(v):v===0?"—":String(v))));t.classList.add("k19-table");return t}
function k19Current(){return ["a","b","hold"].includes(state.choice)?state.choice:null}
function kTrip(root,body){root.dataset.k20Topic="bonus";root.querySelector('[data-v60-topic="travel"]')?.replaceChildren(document.createTextNode("💰 ボーナスの使い道"));const pre=kZone("pre","前提条件｜単身・会社員");const family=K11("div","k19-person");const desc=K11("div","");desc.append(K11("strong","","単身・会社員"),K11("p","","賃貸マンションに居住"),K11("b","","毎月の手取り25万円"));family.append(k19Art("person"),desc);const bar=K11("div","k19-income");const l=K11("span","","家賃・生活費 21万円"),r=K11("span","","4万円");bar.append(l,r);pre.append(family,bar,k19Tiles([[null,"現在の準備資金","10万円"],[null,"毎月の自由資金","4万円"],[null,"6月の賞与","30万円"]]),K11("strong","k11-hook","今後の確定支払予定"),k19Tiles([["book","2月｜税金の納付","8万円"],["check","4月｜保険料の年払い","8万円"]],2));body.append(pre);
 const choose=kZone("choose","選択｜1月・欲しかった腕時計");const product=K11("div","k19-person");const p=K11("div","");p.append(K11("strong","","腕時計"),K11("b","k19-price","120,000円"),K11("p","","どうする？"));product.append(k19Art("watch"),p);choose.append(product);const nav=kGrid(3);nav.id="k11-choices";const selected=k19Current();k19Options.forEach(([key,t,d,ic],i)=>{const on=selected===key,b=button("","k11-choice",()=>{setChoice(key);const g=root.querySelector("#k11-choices"),tail=root.querySelector("#k19-result");if(state.choice)kScroll(root,g,g?.querySelector("[aria-expanded=true]"),tail);else{const mark=g?.querySelector("[data-v60-choice="+key+"] .k11-direct-mark");if(mark)window.kt14Reveal?.(mark,mark,mark)}});b.dataset.v60Choice=key;b.setAttribute("aria-expanded",String(on));b.setAttribute("aria-pressed",String(on));b.append(K11("small","",["A","B","C"][i]),kPic(ic),K11("strong","",t),K11("small","",d),K11("span","k11-direct-mark",on?"−":"＋"));nav.append(b)});choose.append(nav);body.append(choose);if(!selected)return;
 const {bal,min,end}=k19Calc(selected);const result=kZone("result","結果｜"+k19Options.find(x=>x[0]===selected)[1]);result.id="k19-result";result.append(K11("strong","k11-hook","月末の資金残高"),k19Chart(selected));const det=K11("details","k19-details");const sum=K11("summary","","月別資金繰り表");sum.append(K11("span","k19-detailmark","＋"));det.append(sum,k19Table(selected));det.addEventListener("toggle",()=>{sum.querySelector(".k19-detailmark").textContent=det.open?"−":"＋";if(det.open)window.kt14Reveal?.(sum,det,det)});result.append(det);body.append(result);
 const a=kZone("analysis","分析｜必要な時に、お金が足りるか");a.id="k19-analysis";a.append(k19Tiles([[null,"時計の購入",selected==="hold"?"見送り":"購入"],[null,"最低資金残高",k19Money(min)],[null,"6月末残高",k19Money(end)]]));a.append(K11("strong","k11-hook"+(min<0?" k19-negative":""),selected==="a"?"支払時期に資金が不足する。":selected==="b"?"支払えるが、余裕は少ない。":"資金に余裕を残せる。"),K11("p","k11-note",selected==="a"?"2月・4月に2万円の不足を予測。":selected==="b"?"4月には残高が2万円まで減少。":"賞与後に購入しても36万円残る。"),K11("small","k11-note","給与・賞与は支払い前に入金。自由資金は繰越。分割手数料なしと仮定。税金は給与天引き分とは別の納付予定額。"));const acts=K11("div","k11-actions");acts.append(kNext("別の方法を考える",()=>{setChoice(selected);root.querySelector("#k11-choices")?.scrollIntoView({block:"center"})},false),kNext("03 会社の仕事に置き換える →",()=>{sessionStorage.setItem("kt-bonus19-choice",selected);location.href="/method/experience/?section=3&topic=travel&decision="+selected}));a.append(acts);body.append(a)
}
function k19RecapKey(){const key=new URLSearchParams(location.search).get("decision")||sessionStorage.getItem("kt-bonus19-choice")||(typeof S!=="undefined"?S.decision:null);return ["a","b","hold"].includes(key)?key:"a"}
function k13Recap(){const key=k19RecapKey(),c=k19Calc(key),n=K11("div","k19-recap");n.append(K11("strong","","選択："+k19Options.find(x=>x[0]===key)[1]),k19Chart(key),k19Table(key),k19Tiles([[null,"最低残高",k19Money(c.min)],[null,"6月末残高",k19Money(c.end)]],2));return n}
function k13Company(zone){const h=K11("div","k17-map-head");h.append(kTile("house","家計",""),K11("span","k17-arrow","→"),kTile("factory","会社",""));zone.append(h);const g=K11("div","k13-company-map");for(const [ic,a,b] of [["wallet","給与・賞与","入金予定"],["book","税金・保険","支払予定"],["clock","一括・分割払い","支払条件の調整"],["search","購入見送り","発注時期の調整"],["target","月別資金残高","資金繰り表"]]){const row=K11("div","k13-map-row");row.append(kPic(ic),K11("span","",a),K11("span","k11-arrow","→"),K11("strong","",b));g.append(row)}zone.append(g,K11("strong","k11-hook","必要な時に、お金が足りるか。"))}

function k12Capital(){const n=K11("div","k12-capital");n.append(K11("strong","k11-saving","現在の貯蓄 200万円"));const b=K11("div","k11-split");b.append(K11("span","k11-defense","生活防衛資金 100万円"),K11("span","k11-usable","自由資金 100万円"));n.append(b,K11("small","k11-note","この家族が守ると決めた100万円は月の生活費28.5万円の約3.5か月分。一般的な適正額ではない。"));return n;}
function draw(){const root=document.getElementById("v60-household");if(!root)return;root.classList.add("k11-app");root.querySelectorAll("[data-v60-topic]").forEach(x=>x.setAttribute("aria-pressed",String(x.dataset.v60Topic===state.topic)));const body=root.querySelector("#v60-topic-body");body.replaceChildren(kLegend(),kFamily());if(state.topic==="travel")kTrip(root,body);else kChoice(root,body,state.topic)}
function kRecap(typ,key){if(typ==="travel")return k13Recap();const s=(typ==="education"?k11Edu:k11Car)[k11Keys.indexOf(key)];return kTable(["確認項目","予定","仮想結果"],s.rows.concat(typ==="car"?[["支出後の貯蓄","—",s.saving]]:[]))}
function classified03(){const d=app.querySelector(".compact-debrief"),co=app.querySelector(".company-explanation");if(!d||!co||d.dataset.k11)return;const typ=S.topic,key=S.decision,i=k11Keys.indexOf(key);if(!["education","car","travel"].includes(typ)||i<0)return;d.dataset.k11="1";co.dataset.k11="1";d.classList.add("k11-app");co.classList.add("k11-app");const ey=d.querySelector(".eyebrow"),h=d.querySelector("h1");d.replaceChildren(ey||K11("div","eyebrow home-explainer","03 解説｜判断の違いを考える"),h||K11("h1","qhead","同じ数字から、何を判断する？"));const recap=kDetails("家計で選んだ数値を確認",kRecap(typ,key));d.append(recap);
 const zone=kZone("explain","家計から会社への置き換え");const perspectives=kZone("explain","立場別の見方");{const s=(typ==="travel"?[{"icon":"wallet","name":"一括払い","work":"支払条件の調整","roles":["一括支払の可否を判断","支払後の資金不足を予測","発注・支払予定を共有"],"metrics":["入金予定","支払予定","月別資金残高","資金不足額"],"summary":"一括で買えることと、必要な支払いを続けられることは別。"},{"icon":"clock","name":"分割払い","work":"支払条件の調整","roles":["分割条件の妥当性を判断","毎月の支払額と残高を管理","発注・納入予定を共有"],"metrics":["入金予定","毎月の支払額","月別資金残高","支払総額"],"summary":"支払総額が同じでも、支払時期で資金残高は変わる。"},{"icon":"search","name":"購入見送り","work":"発注時期の調整","roles":["発注の延期・再検討を判断","次の入金までの資金計画","必要時期と業務への影響を共有"],"metrics":["入金予定","支払予定","月別資金残高","発注の必要時期"],"summary":"必要な支払いを確保し、発注時期を見直す。"}]:typ==="education"?k11Edu:k11Car)[i];const pair=K11("div","k11-transfer");pair.append(kTile(s.icon,"家計",s.name),K11("span","k11-arrow","→"),kTile("factory","会社",s.work));zone.append(pair);const g=kGrid(3);["経営者","総務経理","社員"].forEach((n,j)=>g.append(kTile(["target","wallet","people"][j],n,s.roles[j])));perspectives.append(g,K11("h3","","確かめる数字・情報"));const metrics=K11("div","k11-chips");s.metrics.forEach(m=>metrics.append(K11("span","",m)));perspectives.append(metrics,K11("strong","k11-hook",s.summary))}
 perspectives.append(K11("div","k11-flowline","共通の目的・数字・ルールで判断をつなぐ"));zone.classList.add("k22-transfer-zone");perspectives.classList.add("k22-perspectives-zone");const down=K11("div","k22-explain-divider","↓");down.setAttribute("aria-hidden","true");co.replaceChildren(zone,down,perspectives);d.append(K11("p","k11-note","選んだ結果を、会社で必要な判断・仕組みに置き換えます。"));}
let k11Pending=false;new MutationObserver(()=>{if(k11Pending)return;k11Pending=true;requestAnimationFrame(()=>{k11Pending=false;classified03()})}).observe(app,{childList:true,subtree:true});

function drawAlternatives(host){
 const typ=state.topic,cfg=scenario[typ],d=DATA[typ];
 const intro=element("section","v60-panel v60-focus");
 add(intro,element("small","v60-kicker","① 判断前｜目的と制約"),heading("h2",cfg.purpose));
 const conditions=element("div","v60-conditions");cfg.conditions.forEach(([name,val])=>conditions.append(conditionCard(name,val)));intro.append(conditions);
 if(typ==="car")intro.append(helpText("安全性の数値比較は未設定。費用や燃料費だけで「どちらが安全か」は判断できません。"));
 else intro.append(helpText("同じ目的に対して、A・Bは継続方法、Cは事前に試して確かめる方法です。"));
 host.append(intro);
 const choose=element("section","v60-panel");
 add(choose,element("small","v60-kicker","② 進め方を選ぶ"),heading("h2",typ==="car"?"整備・買い替え・点検から選ぶ":"自宅学習・教室・体験から選ぶ"));
 const opts=element("div","v60-choice-grid");
 [["a","A"],["b","B"],["hold","C"]].forEach(([key,label])=>{
  const o=d.options[key],node=button("","v60-choice",()=>setChoice(key));
  const expanded=state.choice===key;
  node.dataset.v60Choice=key;
  node.setAttribute("aria-pressed",String(expanded));
  node.setAttribute("aria-expanded",String(expanded));
  node.setAttribute("aria-label",label+" "+o.name+"｜"+(expanded?"仮想結果を閉じる":"仮想結果を開く"));
  const role=key==="hold"?(typ==="car"?"判断前の点検":"判断前の体験"):"実行方法";
  add(node,element("small","",label+"｜"+o.amount),element("strong","",o.name),element("span","v62-card-role",role),element("em","",expanded?"仮想結果を閉じる":"仮想結果を開く"));
  opts.append(node);
 });
 choose.append(opts);
 const details=element("details","v60-compare-details");
 if(!state.choice)details.open=true;
 details.append(element("summary","", "A・Bの計画を比較（Cは別の条件）"));
 const compareLabel=typ==="education"?["確認項目","A 自宅学習","B 学習教室"]:["確認項目","A 整備","B 買い替え"];
 details.append(rowData(compareLabel,cfg.plans));
 details.append(helpText(typ==="car"?"燃料費は旧車と候補車の同条件での試算。購入後の実測値ではありません。":"家庭の見守り時間と送迎時間は性質が異なり、時間数だけで負担は判断できません。"));
 choose.append(details);
 const note=helpText(typ==="car"?"Cの点検はA・Bを決める前に状態を確かめる方法です。費用と結果は同じ条件では比較できません。":"Cの体験は2回だけの一時支出です。Aは初回教材購入、Bは継続月謝。Cは判断前の体験であり、費用の性質を区別します。","v60-choice-note");
 choose.append(note);host.append(choose);
 if(state.choice)drawAlternativeResult(host);else host.append(element("div","v60-empty","A・B・CのBOXを押すと仮想結果が開きます。同じBOXをもう一度押すと閉じます。"));
}
function drawAlternativeResult(host){
 const typ=state.topic,key=state.choice,cfg=scenario[typ],d=DATA[typ],data=d.results[key],opts=d.options[key];
 const panel=element("section","v60-result");panel.id="v60-result";
 const title=element("div","v60-result-head");
 const h=element("div");add(h,element("small","v60-kicker","③ 選択後｜予定と仮想結果"),element("strong","",opts.name));
 add(title,h,element("span","v60-status","架空のシミュレーション"));panel.append(title);
 const layout=element("div","v60-result-grid"),left=element("div"),right=element("aside","v60-insight");
 const extra=(typeof DISPLAY36!=="undefined"&&DISPLAY36[typ+"-"+key]?.rows)||[];
 const filtered=typ==="car"?data.rows.filter(x=>!x[0].includes("燃料費")):data.rows;
 const rows=filtered.concat(extra);
 const diffs=cfg.diff[key];
 const entries=rows.map((r,i)=>[r[0],r[1],r[2],diffs[i]||"—"]);
 left.append(rowData(["確認項目","予定・基準","仮想結果","差・変化"],entries));
 if(typ==="car"&&key!=="hold"){
  const fuel=element("div","v60-warning");
  fuel.textContent="参考｜月720kmの燃料費（同条件の試算）：旧車12,240円／候補車8,160円。差額4,080円／月。これは予定と仮想結果の差ではありません。";
  left.append(fuel);
 }
 if(!(typ==="car"&&key!=="hold"))left.append(helpText(cfg.foot[key],"v60-footnote"));
 add(right,element("strong","","この結果から何が言える？"),helpText(cfg.meaning[key][0]),element("strong","","次に判断すること"),helpText(cfg.meaning[key][1]));
 add(layout,left,right);panel.append(layout);
 const acts=element("div","v60-result-actions");
 add(acts,button("別の方法を比較する","v60-btn",()=>{state.choice=null;sync();draw()}),button("03 解説へ進む →","v60-btn v60-btn-primary",()=>go03(typ,key)));
 panel.append(acts);host.append(panel);
}
function drawTravel(host){
 const d=DATA.travel;
 const intro=element("section","v60-panel v60-focus");
 add(intro,element("small","v60-kicker","① 判断前｜今回の目的と制約"),heading("h2",d.purpose));
 const cond=element("div","v60-conditions");
 [["旅行人数","家族3人"],["旅行予算","100,000円"],["費用の性質","一時支出"],["支出前の貯蓄","200万円"]].forEach(([k,v])=>cond.append(conditionCard(k,v)));
 intro.append(cond);intro.append(helpText("旅行はA・B・Cから一つ選ぶ話ではありません。準備・予約・支払管理の3工程を順番に進めます。"));host.append(intro);
 const frame=element("section","v60-panel");
 add(frame,element("small","v60-kicker","② 進め方｜3つの工程はつながっています"),heading("h2","準備 → 予約・購入 → 予算と資金"));
 const nav=element("div","v60-step-nav");
 tripTitles.forEach((title,i)=>{const b=button("","",()=>setTravelStep(i));b.setAttribute("aria-current",state.step===i?"step":"false");add(b,element("small","","STEP "+(i+1)),element("strong","",title));nav.append(b)});
 frame.append(nav);host.append(frame);
 const idx=state.step,key=tripKeys[idx],result=d.results[key],note=tripPrompts[idx];
 const resultPanel=element("section","v60-result");
 const head=element("div","v60-result-head");
 const title=element("div");add(title,element("small","v60-kicker","③ この工程で変わったこと"),element("strong","","STEP "+(idx+1)+"｜"+tripTitles[idx]));
 add(head,title,element("span","v60-status","仮想の経過"));resultPanel.append(head);
 if(idx===2){
  const stats=element("div","v60-trip-stats");
  [["旅行予算","100,000円"],["費用の合計見込み","105,000円"],["予算超過","5,000円"]].forEach(([k,v])=>stats.append(conditionCard(k,v)));resultPanel.append(stats);
 }
 const body=element("div","v60-result-grid"),left=element("div"),right=element("aside","v60-insight");
 const headers=["確認項目",idx===2?"計画・基準":"変更前","仮想結果・確認内容"];
 left.append(rowData(headers,result.rows));
 if(idx===2){
  const separate=element("div","v60-warning","12/12の交通費カード利用25,000円と、1/27の口座引落25,000円は同じ費用です。旅行費を2回計上しません。");
  left.append(separate);
 }
 left.append(helpText(result.money,"v60-footnote"));
 add(right,element("strong","",note[0]),helpText(note[1]),element("strong","","この工程で分かったこと"),helpText(note[2]));
 add(body,left,right);resultPanel.append(body);
 const actions=element("div","v60-result-actions");
 if(idx>0)actions.append(button("← 前の工程","v60-btn",()=>setTravelStep(idx-1)));if(idx<2)actions.append(button(["STEP 2｜予約・購入へ →","STEP 3｜予算・支払管理へ →"][idx],"v60-btn v60-btn-primary",()=>{setTravelStep(idx+1);requestAnimationFrame(()=>{const nav=document.querySelector("#v60-household .v60-step-nav");if(nav&&window.ktGlobalBoxScroll)window.ktGlobalBoxScroll(nav,nav,document.querySelector("#v60-household .v60-result"))})}));else actions.append(button("03 会社の購買業務なら？ →","v60-btn v60-btn-primary",()=>{sessionStorage.setItem("kotoneya-v61-last-step","2");go03("travel","hold")}));
 resultPanel.append(actions);host.append(resultPanel);
}
function patch03(){classified03();}
function patch(){
 const original=app.querySelector(".one-household:not(.v60-app)");
 if(original){
  if(typeof DATA.travel==="undefined")return;
  const dest=build();original.replaceWith(dest);
  if(!attached){attached=true;document.addEventListener("keydown",e=>{if(e.key==="Escape"&&document.querySelector("#k56-panel")?.dataset.open==="true"){const n=document.querySelector("#k56-panel");n.dataset.open="false"}})}
  const p=document.querySelector("#k56-panel");if(p)p.dataset.open="false";
  sync();draw();
 }
 if(app.querySelector(".compact-debrief"))patch03();
}
let waiting=false;
const obs=new MutationObserver(()=>{if(waiting)return;waiting=true;requestAnimationFrame(()=>{waiting=false;patch()})});
obs.observe(app,{childList:true,subtree:false});
patch();
})();


window.kt28RevealEducation=function(key){
 const align=()=>{
  const root=document.getElementById("v60-household"),mark=root?.querySelector('#k11-choices [data-v60-choice="'+key+'"][aria-expanded="true"] .k11-direct-mark'),result=root?.querySelector('.k11-zone.k11-result'),analysis=root?.querySelector('.k11-zone.k11-analysis');if(!mark||!result||!analysis||root.querySelector('[data-v60-topic="education"]')?.getAttribute('aria-pressed')!=='true')return;
  const h=window.innerHeight||document.documentElement.clientHeight;let top=8,bottom=h-8;
  for(const el of document.querySelectorAll('.k-site-header,#v47nav,#app .journey,#v47bottom,.v13-bottom')){
   const style=getComputedStyle(el),r=el.getBoundingClientRect();if(!['sticky','fixed'].includes(style.position)||r.height<=0||r.bottom<=0||r.top>=h)continue;
   if(r.top<=110)top=Math.max(top,r.bottom+8);
   if(r.bottom>=h-80&&r.top>top)bottom=Math.min(bottom,r.top-8)
  }
  const m=mark.getBoundingClientRect(),z=analysis.getBoundingClientRect();
  const target=z.bottom-m.top<=bottom-top?Math.max(top,Math.min(m.top,bottom-(z.bottom-m.top))):top;
  const delta=m.top-target;
  if(Math.abs(delta)>1){window.scrollBy({top:delta,behavior:"instant"});const now=mark.getBoundingClientRect().top;if(Math.abs(now-target)>2){const sc=document.scrollingElement||document.documentElement;sc.scrollTop+=now-target}}
  root.dataset.k28Reveal=key;
 };
 requestAnimationFrame(()=>requestAnimationFrame(()=>{align();requestAnimationFrame(align)}));
};