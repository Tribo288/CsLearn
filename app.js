const lessons = [
  {id:"intro",n:1,title:"CSS hoạt động thế nào?",category:"NỀN TẢNG",minutes:8,xp:20,objectives:["Hiểu CSS là gì","Liên kết HTML và CSS","Chạy thử style đầu tiên"],explanation:"CSS mô tả cách các phần tử HTML được trình bày. Một quy tắc gồm selector để chọn phần tử và declaration để đặt thuộc tính.",syntax:"h1 {\n  color: blue;\n}",example:"Chọn thẻ <strong>h1</strong> bằng selector và đổi màu chữ thành xanh.",starter:".preview-card {\n  background: #ffe66d;\n}",solution:".preview-card {\n  background: #ff83bd;\n}",hint:"Hãy thay giá trị màu nền trong thuộc tính background.",quiz:{question:"Selector .card sẽ chọn phần tử nào?",answers:["Tất cả thẻ card","Phần tử có class='card'","Phần tử có id='card'","Thẻ <card>"],correct:1,explanation:"Dấu chấm (.) biểu thị class selector."}},
  {id:"basic",n:2,title:"Selector cơ bản",category:"CHỌN PHẦN TỬ",minutes:12,xp:30,objectives:["Dùng element selector","Dùng class và ID","Nhận biết universal selector"],explanation:"Selector cơ bản gồm tên thẻ, class và ID. Element selector chọn theo tên thẻ, class dùng dấu chấm, còn ID dùng dấu thăng.",syntax:".card { color: red; }\n#main { width: 100%; }",example:"Dùng <strong>.preview-card</strong> để chọn card trong khung bên cạnh.",starter:".preview-card {\n  border-radius: 0;\n}",solution:".preview-card {\n  border-radius: 16px;\n}",hint:"Thêm border-radius với giá trị phù hợp.",quiz:{question:"Selector nào chọn phần tử có id='main'?",answers:[".main","main","#main","*main"],correct:2,explanation:"ID được chọn bằng dấu #."}},
  {id:"combinators",n:3,title:"Selector kết hợp",category:"CHỌN CHÍNH XÁC",minutes:15,xp:35,objectives:["Dùng descendant selector","Dùng child selector","Dùng sibling selector"],explanation:"Combinator mô tả quan hệ giữa các phần tử. Dấu cách chọn phần tử con ở mọi cấp, dấu > chọn con trực tiếp, dấu + chọn anh em liền kề.",syntax:".card p {\n  line-height: 1.6;\n}",example:"Trong <strong>.preview-card</strong>, thẻ <strong>p</strong> là phần tử con.",starter:".preview-card p {\n  color: black;\n}",solution:".preview-card p {\n  color: #315dff;\n  font-weight: 700;\n}",hint:"Thêm thuộc tính color cho selector .preview-card p.",quiz:{question:".menu > li sẽ chọn phần tử nào?",answers:["Mọi li bên trong menu","Chỉ li con trực tiếp của menu","Phần tử li đầu tiên","Menu đứng sau li"],correct:1,explanation:"Dấu > chỉ chọn quan hệ cha-con trực tiếp."}},
  {id:"pseudo",n:4,title:"Pseudo-class",category:"TRẠNG THÁI",minutes:12,xp:35,objectives:["Bắt sự kiện hover/focus","Dùng nth-child","Phân biệt pseudo-class"],explanation:"Pseudo-class mô tả trạng thái hoặc vị trí đặc biệt của phần tử. Ví dụ :hover khi rê chuột và :nth-child(2) chọn phần tử thứ hai.",syntax:"button:hover {\n  background: yellow;\n}",example:"Di chuột vào preview card để xem trạng thái hover.",starter:".preview-card:hover {\n  transform: none;\n}",solution:".preview-card:hover {\n  transform: translate(-4px, -4px);\n  box-shadow: 8px 8px 0 #171717;\n}",hint:"Viết quy tắc .preview-card:hover để thay đổi trạng thái hover.",quiz:{question:"Pseudo-class nào chạy khi người dùng rê chuột?",answers:[":click",":hover",":over",":mouse"],correct:1,explanation:":hover là trạng thái khi con trỏ nằm trên phần tử."}},
  {id:"properties",n:5,title:"Thuộc tính nền tảng",category:"ĐIỀU KHIỂN GIAO DIỆN",minutes:18,xp:40,objectives:["Đặt màu và kiểu chữ","Điều chỉnh kích thước","Sử dụng border và padding"],explanation:"Thuộc tính màu, chữ, kích thước, padding và border tạo nên hầu hết giao diện. Giá trị thuộc tính luôn đi sau dấu hai chấm.",syntax:".card {\n  padding: 20px;\n  border: 3px solid black;\n}",example:"Thay đổi padding và border-radius để card trông chắc chắn hơn.",starter:".preview-card {\n  padding: 20px;\n  border: 3px solid #171717;\n}",solution:".preview-card {\n  padding: 28px;\n  border: 3px solid #171717;\n  border-radius: 12px;\n}",hint:"Tăng padding từ 20px lên 28px.",quiz:{question:"Thuộc tính nào tạo khoảng cách bên trong border?",answers:["margin","padding","gap","spacing"],correct:1,explanation:"padding tạo khoảng trống bên trong phần tử; margin nằm ở ngoài border."}},
  {id:"boxmodel",n:6,title:"Box model",category:"CẤU TRÚC",minutes:15,xp:40,objectives:["Nhận diện 4 phần box model","Hiểu box-sizing","Tính kích thước phần tử"],explanation:"Mỗi phần tử là một hộp gồm content, padding, border và margin. box-sizing: border-box giúp width bao gồm cả padding và border.",syntax:"* {\n  box-sizing: border-box;\n}",example:"Khung card cần tính padding vào trong tổng width.",starter:".preview-card {\n  width: 100%;\n  box-sizing: content-box;\n}",solution:".preview-card {\n  width: 100%;\n  box-sizing: border-box;\n  padding: 24px;\n}",hint:"Đổi box-sizing thành border-box.",quiz:{question:"Phần nào nằm ngoài border?",answers:["Content","Padding","Margin","Width"],correct:2,explanation:"Thứ tự từ trong ra ngoài: content → padding → border → margin."}}
];

const state = { view:"dashboard", lessonId:"intro", completed:[], xp:120, streak:3, drafts:{} };
try {
  const saved = JSON.parse(localStorage.getItem("cssLabState"));
  if(saved && typeof saved === "object") Object.assign(state, saved);
} catch (_) {}

const app = document.querySelector("#app");
const sidebar = document.querySelector("#sidebar");
const menuButton = document.querySelector("#menuButton");
const backdrop = document.querySelector("#sidebarBackdrop");

function save(){ localStorage.setItem("cssLabState", JSON.stringify(state)); updateHeader(); }
function escapeHTML(v){return String(v).replace(/[&<>'"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"}[c]))}
function getLesson(id){return lessons.find(l=>l.id===id)||lessons[0]}
function closeMenu(){sidebar.classList.remove("open");backdrop.classList.remove("show");menuButton.setAttribute("aria-expanded","false")}

function updateHeader(){
  const pct=Math.round((state.completed.length/lessons.length)*100);
  document.querySelector("#topProgress").style.width=pct+"%";
  document.querySelector(".top-progress").setAttribute("aria-valuenow",pct);
  document.querySelector("#topProgressText").textContent=pct+"%";
  document.querySelector("#xpValue").textContent=state.xp+" XP";
  document.querySelector("#sidebarXp").textContent=state.xp+" / 300 XP";
  document.querySelector("#sidebarProgress").style.width=Math.min(100,state.xp/300*100)+"%";
}

function renderNav(){
  document.querySelector("#lessonNav").innerHTML=lessons.map((l,i)=>{
    const complete=state.completed.includes(l.id);
    const locked=i>0 && state.completed.length===0 && i>1;
    return `<a class="nav-item ${complete?"complete":""} ${l.id===state.lessonId?"active":""} ${locked?"locked":""}" href="#lesson/${l.id}">
      <span class="nav-dot">${complete?"✓":l.n}</span><span>${l.title}</span>
    </a>`;
  }).join("")+`<a class="nav-item ${state.view==="cheatsheet"?"active":""}" href="#cheatsheet"><span class="nav-dot">⌘</span><span>Cheat Sheet</span></a>`;
}

function dashboard(){
  state.view="dashboard";
  const completed=state.completed.length,pct=Math.round(completed/lessons.length*100);
  const next=getLesson(lessons.find(l=>!state.completed.includes(l.id))?.id||lessons[0].id);
  app.innerHTML=`
    <section class="hero">
      <div class="hero-main">
        <span class="eyebrow">Khóa học CSS cơ bản</span>
        <h1>HỌC CSS<br/>NHƯ CHƠI!</h1>
        <p>Chọn phần tử. Thử thuộc tính. Xem kết quả tức thì.</p>
        <button class="cta" data-route="lesson/${next.id}">${completed?"TIẾP TỤC HỌC":"BẮT ĐẦU HỌC"} →</button>
        <div class="hero-sticker">{ }</div>
      </div>
      <div class="hero-side">
        <div class="stat-grid">
          <div class="stat-card hot"><strong>${completed}/${lessons.length}</strong><span>Bài hoàn thành</span></div>
          <div class="stat-card"><strong>${state.streak} ngày</strong><span>Chuỗi học</span></div>
        </div>
        <div class="level-card"><span class="eyebrow">LEVEL 03</span><h3>${state.xp} XP đã thu thập</h3><div class="progress-track"><span style="width:${Math.min(100,state.xp/300*100)}%"></span></div><p>${pct}% hoàn thành khóa học</p></div>
      </div>
    </section>
    <section>
      <div class="section-heading"><h2>Bài học tiếp theo</h2><button class="mini-button" data-route="cheatsheet">TRA CỨU CSS</button></div>
      <div class="lesson-grid">
        ${lessons.slice(0,6).map(l=>lessonCard(l)).join("")}
      </div>
    </section>
    <section>
      <div class="section-heading"><h2>Luyện theo chủ đề</h2></div>
      <div class="categories">
        <article class="category"><div class="category-icon">. # *</div><h3>Chọn phần tử</h3><p>Class, ID, element và combinator.</p></article>
        <article class="category"><div class="category-icon">{ }</div><h3>Điều khiển style</h3><p>Màu sắc, chữ, khoảng cách và box model.</p></article>
        <article class="category"><div class="category-icon">&gt; :hover</div><h3>Thách thức thực tế</h3><p>Xây giao diện bằng CSS từng bước.</p></article>
      </div>
    </section>`;
}

function lessonCard(l){
  const complete=state.completed.includes(l.id);
  return `<article class="lesson-card ${complete?"complete":""}">
    <div class="lesson-card__top"><span class="lesson-number">${complete?"✓":l.n}</span><span>${l.minutes} phút</span></div>
    <h3>${l.title}</h3><p>${l.category}</p>
    <div class="lesson-card__footer"><span>+${l.xp} XP</span><button class="mini-button" data-route="lesson/${l.id}">${complete?"HỌC LẠI":"MỞ BÀI"}</button></div>
  </article>`;
}

function lessonView(id){
  const l=getLesson(id); state.lessonId=id; state.view="lesson";
  save();
  const idx=lessons.findIndex(x=>x.id===id), prev=lessons[idx-1], next=lessons[idx+1];
  app.innerHTML=`<div class="lesson-layout">
    <article class="lesson-main">
      <div class="lesson-title-row"><div><span class="eyebrow">Bài ${l.n} · ${l.category}</span><h1>${l.title}</h1></div><span>${l.minutes} phút</span></div>
      <h2>Mục tiêu học tập</h2>
      <div class="objectives">${l.objectives.map(x=>`<div class="objective">✓ ${x}</div>`).join("")}</div>
      <p>${l.explanation}</p>
      <div class="syntax-box">${escapeHTML(l.syntax)}</div>
      <div class="visual-example"><strong>Ví dụ trực quan</strong><p>${l.example}</p><div class="visual-demo"><div class="demo-item">01</div><div class="demo-item target">02</div><div class="demo-item">03</div></div></div>

      <section class="playground">
        <div class="playground-head"><h2>Thực hành ngay</h2><button class="mini-button" id="resetCode">RESET</button></div>
        <div class="editor-wrap">
          <div class="code-pane"><label for="cssEditor">CSS — file styles.css</label><textarea id="cssEditor" spellcheck="false">${escapeHTML(state.drafts[id]||l.starter)}</textarea></div>
          <div class="preview-pane"><div class="preview-toolbar"><strong>PREVIEW</strong><button class="mini-button" id="mobilePreview">MOBILE</button></div><div class="preview-frame" id="previewFrame"><article class="preview-card" id="previewCard"><h3>Thẻ đang học CSS</h3><p>Đây là phần tử con của card.</p></article></div><div class="preview-status" id="previewStatus">Chưa chạy CSS</div></div>
        </div>
        <div class="check-row"><input id="selectorInput" aria-label="Nhập selector" value=".preview-card"/><button class="brutal-button" id="runCode">CHẠY CSS</button><button class="brutal-button" id="hintButton">GỢI Ý</button></div>
        <div class="hint-box" id="hintBox">💡 ${l.hint}</div>
      </section>

      <section class="quiz-panel"><span class="eyebrow">Quiz nhỏ</span><h3>${l.quiz.question}</h3><div class="answer-grid">${l.quiz.answers.map((a,i)=>`<button class="answer-button" data-answer="${i}">${String.fromCharCode(65+i)}. ${a}</button>`).join("")}</div><p id="quizFeedback" aria-live="polite"></p></section>
      <div class="lesson-nav-bottom">${prev?`<button class="brutal-button" data-route="lesson/${prev.id}">← BÀI TRƯỚC</button>`:`<button class="brutal-button" data-route="dashboard">← DASHBOARD</button>`}<button class="brutal-button" id="completeLesson">HOÀN THÀNH +${l.xp} XP</button>${next?`<button class="brutal-button" data-route="lesson/${next.id}">BÀI TIẾP →</button>`:`<button class="brutal-button" data-route="cheatsheet">CHEAT SHEET →</button>`}</div>
    </article>
    <aside class="lesson-aside"><div><strong>Tiến độ bài học</strong><div class="progress-track"><span style="width:${state.completed.includes(id)?"100":"35"}%"></span></div></div><div><strong>Mẹo</strong><p>Thay đổi một thuộc tính nhỏ và chạy lại để quan sát hiệu ứng.</p></div></aside>
  </div>`;
  renderNav(); bindLesson(l);
  app.querySelector("#runCode").click();
}

function bindLesson(l){
  const editor=app.querySelector("#cssEditor"), preview=app.querySelector("#previewFrame"), status=app.querySelector("#previewStatus");
  function run(){
    let css=editor.value; state.drafts[l.id]=css; save();
    preview.querySelector("style")?.remove();
    const style=document.createElement("style");
    style.textContent=css.replace(/([.#][\w-]+)|(^|})\s*([a-z][\w-]*)/g, m=>m); 
    preview.appendChild(style);
    const selector=app.querySelector("#selectorInput").value.trim();
    try{const count=preview.querySelectorAll(selector).length; status.textContent=count?`✓ Đã chọn ${count} phần tử bằng ${selector}`:"Không có phần tử nào được chọn";}catch(e){status.textContent="Selector không hợp lệ — kiểm tra cú pháp"}
  }
  app.querySelector("#runCode").addEventListener("click",run);
  app.querySelector("#resetCode").addEventListener("click",()=>{editor.value=l.starter;delete state.drafts[l.id];save();run();});
  app.querySelector("#mobilePreview").addEventListener("click",()=>preview.classList.toggle("mobile"));
  app.querySelector("#hintButton").addEventListener("click",()=>app.querySelector("#hintBox").classList.toggle("open"));
  app.querySelectorAll(".answer-button").forEach(btn=>btn.addEventListener("click",()=>{
    const chosen=Number(btn.dataset.answer), correct=l.quiz.correct, feedback=app.querySelector("#quizFeedback");
    app.querySelectorAll(".answer-button").forEach(b=>b.classList.remove("correct","wrong"));
    btn.classList.add(chosen===correct?"correct":"wrong");
    if(chosen===correct){feedback.textContent="Chính xác! "+l.quiz.explanation}else{feedback.textContent="Chưa đúng. "+l.quiz.explanation}
  }));
  app.querySelector("#completeLesson").addEventListener("click",()=>{
    if(!state.completed.includes(l.id)){state.completed.push(l.id);state.xp+=l.xp;showToast(`Hoàn thành! +${l.xp} XP`)}else showToast("Bài học đã được ghi nhận!");
    save();renderNav();lessonView(l.id);
  });
}

function cheatsheet(){
  state.view="cheatsheet";
  const items=[
    ["Basic selector",".card","Chọn class card",".card { }"],["ID selector","#main","Chọn ID main","#main { }"],["Element","p","Chọn mọi thẻ p","p { }"],
    ["Descendant",".card p","p bên trong card",".card p { }"],["Child",".menu > li","li con trực tiếp",".menu > li { }"],["Pseudo","a:hover","Khi rê chuột","a:hover { }"],
    ["Màu","color","Màu chữ","color: #171717;"],["Nền","background","Màu nền","background: yellow;"],["Box model","padding","Khoảng trong","padding: 16px;"],
    ["Border","border","Đường viền","border: 3px solid;"],["Bo góc","border-radius","Bo góc","border-radius: 12px;"],["Kích thước","box-sizing","Kiểm soát width","box-sizing: border-box;"]
  ];
  app.innerHTML=`<div class="section-heading"><div><span class="eyebrow">Tra cứu nhanh</span><h2>CSS CHEAT SHEET</h2></div></div><input class="search-box" id="cheatSearch" placeholder="Tìm selector hoặc thuộc tính…" aria-label="Tìm trong cheat sheet"><div class="cheatsheet-grid" id="cheatGrid">${items.map(x=>`<article class="cheat-card"><span>${x[0]}</span><code>${x[1]}</code><strong>${x[2]}</strong><code>${x[3]}</code></article>`).join("")}</div>`;
  app.querySelector("#cheatSearch").addEventListener("input",e=>{const q=e.target.value.toLowerCase();app.querySelectorAll(".cheat-card").forEach(card=>card.style.display=card.textContent.toLowerCase().includes(q)?"block":"none")});
}

function route(){
  const hash=location.hash||"#dashboard", parts=hash.slice(1).split("/");
  closeMenu();
  if(parts[0]==="lesson")lessonView(parts[1]||"intro");
  else if(parts[0]==="cheatsheet")cheatsheet();
  else dashboard();
  renderNav();window.scrollTo({top:0,behavior:"smooth"});
}

function showToast(text){const toast=document.querySelector("#toast");toast.textContent=text;toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),2600)}

document.addEventListener("click",e=>{
  const routeEl=e.target.closest("[data-route]");
  if(routeEl){location.hash=routeEl.dataset.route;}
});
menuButton.addEventListener("click",()=>{sidebar.classList.toggle("open");backdrop.classList.toggle("show");menuButton.setAttribute("aria-expanded",sidebar.classList.contains("open"))});
backdrop.addEventListener("click",closeMenu);
window.addEventListener("hashchange",route);
updateHeader();route();
