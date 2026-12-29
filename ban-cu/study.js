'use strict';
/* KENDO FIGHT — study.js (A20)
   Trung tâm Học & Thi trong game: sách kĩ thuật + thi lên đai là
   tính năng cày cuốc/học tập của vòng lặp game, không phải trang
   nhúng rời. Học sách -> luyện tập -> thi -> điểm/huy hiệu đổ vào
   hồ sơ nhân vật (hạng/mở trang bị theo luật hiện có).
   Dữ liệu câu hỏi + sách tải lười (study-questions.js / book-data.js)
   chỉ khi mở tính năng, sảnh/trận không gánh thêm. */
(function () {
  const PASS_PCT = 70;
  const LEVELS = [
    { id:'6kyu',name:'6 Kyu',kanji:'六級',kind:'kyu',minutes:5,nq:5 },
    { id:'5kyu',name:'5 Kyu',kanji:'五級',kind:'kyu',minutes:10,nq:10 },
    { id:'4kyu',name:'4 Kyu',kanji:'四級',kind:'kyu',minutes:10,nq:10 },
    { id:'3kyu',name:'3 Kyu',kanji:'三級',kind:'kyu',minutes:10,nq:10 },
    { id:'2kyu',name:'2 Kyu',kanji:'二級',kind:'kyu',minutes:10,nq:10 },
    { id:'1kyu',name:'1 Kyu',kanji:'一級',kind:'kyu',minutes:10,nq:10 },
    { id:'1dan',name:'1 Dan',kanji:'初段',kind:'dan',minutes:15,nq:10 },
    { id:'2dan',name:'2 Dan',kanji:'二段',kind:'dan',minutes:15,nq:10 },
    { id:'3dan',name:'3 Dan',kanji:'三段',kind:'dan',minutes:15,nq:10 },
    { id:'4dan',name:'4 Dan',kanji:'四段',kind:'dan',minutes:15,nq:10 },
    { id:'5dan',name:'5 Dan',kanji:'五段',kind:'dan',minutes:15,nq:10 }
  ];
  const DIFFS = [
    { id:'easy',name:'Sơ cấp',kanji:'初級',n:10,minutes:10,points:10,pool:'Pool kyu · 30 câu' },
    { id:'medium',name:'Trung cấp',kanji:'中級',n:20,minutes:20,points:20,pool:'Kyu + 1–3 Dan · 54 câu' },
    { id:'hard',name:'Cao cấp',kanji:'上級',n:30,minutes:30,points:30,pool:'Toàn bộ 70 câu' }
  ];
  const DAN_POINTS = { '1dan':100,'2dan':200,'3dan':350,'4dan':500,'5dan':700 };
  let ctx = null, root = null, session = null, lastResult = null, bookPage = 1;
  const loaded = {};
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  const shuffle = a => { const x=a.slice(); for(let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]];} return x; };
  const fmt = s => String(Math.floor(Math.max(0,s)/60)).padStart(2,'0')+':'+String(Math.max(0,s)%60).padStart(2,'0');
  const today = () => new Date().toLocaleDateString('vi-VN');
  const passNeeded = n => Math.ceil(n * PASS_PCT / 100);
  function prof(){ return ctx.profile(); }
  function st(){
    const p=prof();
    if(!p.study) p.study={studyPoints:0,passed:{},diffPass:{easy:0,medium:0,hard:0},practiceAwarded:{},practiceCorrect:0,shinStreak:0,shinBest:0,advStreak90:0,advStreak95:0,shogo:{},danFail:null,bookPage:1,bookRead:{},rankAwarded:{}};
    return p.study;
  }
  function save(){ ctx.save(); ctx.refresh(); }
  function loadScript(src, key){
    if(loaded[key]) return loaded[key];
    loaded[key]=new Promise((resolve,reject)=>{
      const s=document.createElement('script'); s.src=src; s.async=true;
      s.onload=resolve; s.onerror=()=>reject(new Error('Không tải được '+src));
      document.head.appendChild(s);
    });
    return loaded[key];
  }
  const loadQuestions=()=>loadScript('study-questions.js','q').then(()=>window.KF_QUESTIONS);
  const loadBook=()=>loadScript('book-data.js','b').then(()=>window.KF_BOOK);
  function levelById(id){return LEVELS.find(l=>l.id===id);}
  function diffById(id){return DIFFS.find(d=>d.id===id);}
  function weekId(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
  function sundayStatus(now){
    const d=now?new Date(now):new Date();
    if(d.getDay()===0){const end=new Date(d);end.setHours(23,59,59,999);return{open:true,endsAt:end,weekId:weekId(d)};}
    const next=new Date(d);next.setDate(d.getDate()+((7-d.getDay())%7));next.setHours(0,0,0,0);
    return{open:false,nextStart:next,weekId:weekId(next)};
  }
  function countdown(target){
    let s=Math.max(0,Math.floor((target-new Date())/1000));const d=Math.floor(s/86400);s-=d*86400;
    const h=Math.floor(s/3600);s-=h*3600;const m=Math.floor(s/60);s-=m*60;
    return (d?d+' ngày ':'')+String(h).padStart(2,'0')+':'+String(m).padStart(2,'0')+':'+String(s).padStart(2,'0');
  }
  function danEligibility(id){
    const i=LEVELS.findIndex(l=>l.id===id),prev=LEVELS[i-1],s=st();
    if(!s.passed[prev.id])return{ok:false,reason:'Cần đỗ '+prev.name+' trước'};
    if(s.studyPoints<DAN_POINTS[id])return{ok:false,reason:'Cần '+DAN_POINTS[id]+' điểm học (đang có '+s.studyPoints+')'};
    const w=sundayStatus();
    if(!w.open)return{ok:false,reason:'Kì thi dan mở Chủ nhật — còn '+countdown(w.nextStart)};
    if(s.danFail&&s.danFail.levelId===id&&s.danFail.weekId===w.weekId)return{ok:false,reason:'Đã trượt kì này — đợi Chủ nhật sau'};
    return{ok:true};
  }
  function kyuUnlocked(id){const i=LEVELS.findIndex(l=>l.id===id);return i===0||!!st().passed[LEVELS[i-1].id];}
  function badgeLevels(){
    const s=st();
    return {
      sword:s.diffPass.hard>0?3:s.diffPass.medium>0?2:s.diffPass.easy>0?1:0,
      mind:s.shinBest>=30?3:s.shinBest>=20?2:s.shinBest>=10?1:0,
      shinsa:Object.keys(s.passed).length>=11?3:Object.keys(s.passed).length>=6?2:Object.keys(s.passed).length>=3?1:0,
      keiko:s.practiceCorrect>=100?3:s.practiceCorrect>=50?2:s.practiceCorrect>=10?1:0
    };
  }
  function syncBadges(awards){
    const lv=badgeLevels();
    [['study-sword','Huy hiệu Kiếm học tập',lv.sword],['study-mind','Huy hiệu Tâm',lv.mind],
     ['study-shinsa','Huy hiệu Thăng cấp',lv.shinsa],['study-keiko','Huy hiệu Rèn Luyện',lv.keiko]
    ].forEach(([id,name,level])=>{
      for(let i=1;i<=level;i++) if(ctx.awardBadge(id+i,name+' cấp '+i)) awards.push(name+' cấp '+i);
    });
    const s=st();
    if(s.passed['5dan']&&!s.shogo.renshi&&s.advStreak90>=1){s.shogo.renshi=today();awards.push('Shogo Renshi 錬士');}
    if(s.shogo.renshi&&!s.shogo.kyoshi&&s.advStreak90>=3){s.shogo.kyoshi=today();awards.push('Shogo Kyoshi 教士');}
    if(s.shogo.kyoshi&&!s.shogo.hanshi&&s.advStreak95>=5){s.shogo.hanshi=today();awards.push('Shogo Hanshi 範士');}
  }
  function awardRankOnce(key,points,awards,label){
    const s=st(); if(s.rankAwarded[key])return 0;
    s.rankAwarded[key]=true; ctx.addRankPoints(points);
    awards.push(label+' +'+points+' điểm hạng'); return points;
  }
  function header(active){
    return `<header class="study-head">
      <div class="study-title"><span class="study-seal">稽</span><div><div class="lobby-eyebrow">Keiko · Cày cuốc &amp; học tập</div><h2>Học &amp; Thi lên đai</h2></div></div>
      <figure class="scene-figure study-figure"><canvas class="scene-cv" data-scene="study" width="360" height="480"></canvas><figcaption>Seiza đọc sách</figcaption></figure>
      <nav class="study-tabs" aria-label="Khu học tập">
        <button data-study-view="hub" class="${active==='hub'?'active':''}">Trung tâm</button>
        <button data-study-view="book" class="${active==='book'?'active':''}">Sách kĩ thuật</button>
        <button data-study-view="exam" class="${active==='exam'?'active':''}">Thi lên đai</button>
        <button id="study-close" class="study-close">Về sảnh</button>
      </nav></header>`;
  }
  function bindHeader(){
    root.querySelectorAll('[data-study-view]').forEach(b=>b.addEventListener('click',()=>openView(b.dataset.studyView)));
    const c=$('study-close'); if(c)c.addEventListener('click',close);
  }
  function openView(view){
    stopTimer(); clearVideo();
    if(view==='book')return renderBook();
    if(view==='exam')return renderExamHome();
    return renderHub();
  }
  function close(){ stopTimer(); clearVideo(); ctx.onExit(); }
  function stopTimer(){ if(session&&session.timerId){clearInterval(session.timerId);session.timerId=null;} }
  function clearVideo(){ root.querySelectorAll('iframe').forEach(f=>{f.src='about:blank';f.remove();}); }

  async function renderHub(){
    root.innerHTML=header('hub')+'<div class="study-loading">Đang mở trung tâm học tập…</div>'; bindHeader();
    try{ await Promise.all([loadQuestions(),loadBook()]); }catch(e){ root.innerHTML=header('hub')+'<p class="study-error">'+esc(e.message)+'</p>';bindHeader();return; }
    const s=st(),rank=ctx.rank(),lv=badgeLevels(),w=sundayStatus();
    const read=Object.keys(s.bookRead).length,passed=Object.keys(s.passed).length;
    const nextLevel=LEVELS.find(l=>!s.passed[l.id]);
    const nextDan=LEVELS.find(l=>l.kind==='dan'&&!s.passed[l.id]);
    const shogo=s.shogo.hanshi?'Hanshi 範士':s.shogo.kyoshi?'Kyoshi 教士':s.shogo.renshi?'Renshi 錬士':'Chưa có Shogo';
    root.innerHTML=header('hub')+`
    <div class="study-hub">
      <section class="study-progress-card">
        <div class="lobby-eyebrow">Tiến triển nhân vật</div>
        <div class="study-rank-line"><b>${esc(rank.name)}</b><span>${prof().points.total} điểm hạng</span></div>
        <div class="study-bar"><i style="width:${rank.pointsInTier}%"></i></div>
        <p>${rank.pointsToNext?'Còn '+rank.pointsToNext+' điểm lên hạng tiếp':'Đã đạt hạng cao nhất'} · Điểm học <b>${s.studyPoints}</b></p>
        <div class="study-stat-grid">
          <div><b>${read}/29</b><span>trang sách đã đọc</span></div>
          <div><b>${passed}/11</b><span>cấp thi đã đỗ</span></div>
          <div><b>${s.practiceCorrect}</b><span>câu luyện đúng</span></div>
          <div><b>${s.shinBest}</b><span>chuỗi đúng tốt nhất</span></div>
        </div>
        <div class="study-badges">
          <span>Kiếm cấp ${lv.sword}</span><span>Tâm cấp ${lv.mind}</span><span>Thăng cấp cấp ${lv.shinsa}</span><span>Rèn Luyện cấp ${lv.keiko}</span><span>${esc(shogo)}</span>
        </div>
        <p class="study-note">${nextLevel?'Mục tiêu thi tiếp: <b>'+nextLevel.name+' '+nextLevel.kanji+'</b>':'Đã đỗ toàn bộ thang cấp'}${nextDan?' · Ngưỡng '+nextDan.name+': '+s.studyPoints+'/'+DAN_POINTS[nextDan.id]+' điểm học':''}</p>
        <p class="study-note ${w.open?'open':''}">${w.open?'Kì thi dan tuần đang mở đến 23:59 hôm nay':'Kì thi dan Chủ nhật mở sau '+countdown(w.nextStart)}</p>
      </section>
      <section class="study-feature book-feature">
        <div class="study-feature-kanji">本</div><div class="lobby-eyebrow">Học trước</div>
        <h3>Sách kĩ thuật</h3><p>29 trang · 17 hình · 20 video. Đọc trang mới lần đầu +1 điểm hạng; đọc để mở đường thi.</p>
        <div class="study-bar"><i style="width:${Math.round(read/29*100)}%"></i></div>
        <button class="menu-btn primary" id="hub-book">${read?'Đọc tiếp trang '+s.bookPage:'Bắt đầu đọc'}</button>
      </section>
      <section class="study-feature exam-feature">
        <div class="study-feature-kanji">審</div><div class="lobby-eyebrow">Thi &amp; cày điểm</div>
        <h3>Thi lên đai</h3><p>70 câu · Sơ/Trung/Cao · thang 6 Kyu–5 Dan · luyện tập theo chương. Đỗ đổ điểm vào hạng + huy hiệu.</p>
        <div class="study-bar"><i style="width:${Math.round(passed/11*100)}%"></i></div>
        <button class="menu-btn primary" id="hub-exam">Vào phòng thi</button>
      </section>
    </div>
    <div class="study-loop"><span>1 · Đọc sách</span><i>→</i><span>2 · Luyện chương</span><i>→</i><span>3 · Thi độ khó</span><i>→</i><span>4 · Thi lên cấp</span><i>→</i><span>5 · Điểm · hạng · mở trang bị</span></div>
    <p class="study-honest">Lưu ý thật: đề dan ngoài đời là tự luận, game chuyển thành trắc nghiệm chọn ý đúng nhất. Kyu phần lớn không thi viết; đỗ ≥70% là luật game.</p>`;
    bindHeader();
    $('hub-book').addEventListener('click',()=>renderBook(s.bookPage||1));
    $('hub-exam').addEventListener('click',renderExamHome);
  }

  async function renderBook(page){
    root.innerHTML=header('book')+'<div class="study-loading">Đang mở sách…</div>';bindHeader();
    let book; try{book=await loadBook();}catch(e){root.innerHTML=header('book')+'<p class="study-error">'+esc(e.message)+'</p>';bindHeader();return;}
    const s=st(); bookPage=Math.min(29,Math.max(1,page||s.bookPage||1));
    const pg=book.pages[bookPage-1]; const first=!s.bookRead[bookPage];
    s.bookRead[bookPage]=true; s.bookPage=bookPage;
    const awards=[]; if(first)awardRankOnce('book-'+bookPage,1,awards,'Đọc trang '+bookPage);
    syncBadges(awards); save();
    const toc=book.pages.map(p=>`<button class="toc-item ${p.n===bookPage?'active':''} ${s.bookRead[p.n]?'read':''}" data-page="${p.n}"><b>${p.n}</b><span>${esc(p.title)}</span>${s.bookRead[p.n]?'<i>✓</i>':''}</button>`).join('');
    const videos=(pg.video||[]).map((v,i)=>`<div class="book-video"><div class="book-video-head"><b>Video kĩ thuật</b><span>${esc(v.channel)}</span></div>
      <button class="video-play" data-video="${esc(v.id)}" data-title="${esc(v.title)}">▶ Phát video</button>
      <p><b>${esc(v.title)}</b><br>${esc(v.shows)}</p></div>`).join('');
    root.innerHTML=header('book')+`
    <div class="book-layout">
      <aside class="book-toc"><div class="lobby-eyebrow">Mục lục · đã đọc ${Object.keys(s.bookRead).length}/29</div><div class="toc-list">${toc}</div></aside>
      <article class="book-page" id="book-page">
        <div class="book-kicker">${esc(pg.kicker)} · Trang ${pg.n}/29 ${first?'· +1 điểm hạng':''}</div>
        <h3>${esc(pg.title)}</h3>${pg.html}${videos}
        <div class="book-nav"><button id="book-prev" ${bookPage===1?'disabled':''}>← Trang trước</button><span>${bookPage} / 29</span><button id="book-next" ${bookPage===29?'disabled':''}>Trang sau →</button></div>
      </article>
    </div>`;
    bindHeader();
    root.querySelectorAll('[data-page]').forEach(b=>b.addEventListener('click',()=>renderBook(+b.dataset.page)));
    $('book-prev').addEventListener('click',()=>renderBook(bookPage-1));
    $('book-next').addEventListener('click',()=>renderBook(bookPage+1));
    root.querySelectorAll('.video-play').forEach(b=>b.addEventListener('click',()=>{
      const wrap=document.createElement('div');wrap.className='video-frame';
      wrap.innerHTML='<iframe title="'+esc(b.dataset.title)+'" src="https://www.youtube-nocookie.com/embed/'+encodeURIComponent(b.dataset.video)+'?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe>';
      b.replaceWith(wrap);
    }));
    const bp=$('book-page'); if(bp)bp.scrollTop=0;
  }

  async function renderExamHome(){
    root.innerHTML=header('exam')+'<div class="study-loading">Đang mở phòng thi…</div>';bindHeader();
    let data;try{data=await loadQuestions();}catch(e){root.innerHTML=header('exam')+'<p class="study-error">'+esc(e.message)+'</p>';bindHeader();return;}
    const s=st(),w=sundayStatus(),lv=badgeLevels();
    const diffCards=DIFFS.map(df=>`<div class="exam-card"><div class="exam-kanji">${df.kanji}</div><h4>Đề ${df.name}</h4>
      <p>${df.n} câu · ${df.minutes} phút · đỗ ≥70%<br>${df.pool}</p><span class="study-chip">Đỗ +${df.points} điểm học${s.diffPass[df.id]?' · đã đỗ '+s.diffPass[df.id]+' lần':''}</span>
      <button class="menu-btn" data-diff="${df.id}">Thi đề ${df.name}</button></div>`).join('');
    const ladder=LEVELS.map(l=>{
      const passed=s.passed[l.id],open=l.kind==='dan'?danEligibility(l.id).ok:kyuUnlocked(l.id);
      const reason=l.kind==='dan'&&!passed&&!open?danEligibility(l.id).reason:(l.kind==='kyu'&&!open?'Đỗ cấp trước để mở':'');
      return `<div class="ladder-card ${passed?'passed':''} ${!open&&!passed?'locked':''}"><div class="exam-kanji">${l.kanji}</div><h4>${l.name}</h4>
      <p>${l.nq} câu · ${l.minutes} phút</p><span>${passed?'合格 '+passed.score+'/'+l.nq+' · '+esc(passed.date):reason?'Khóa · '+esc(reason):l.kind==='dan'?'Kì thi Chủ nhật':'Thi bất cứ lúc nào'}</span>
      <button class="menu-btn ${passed?'ghost':''}" data-level="${l.id}" ${!open&&!passed?'disabled':''}>${passed?'Thi lại':open?'Thi ngay':'Đang khóa'}</button></div>`;
    }).join('');
    const chapters=data.chapters.map(ch=>{const n=data.questions.filter(q=>q.chapter===ch.n).length;
      return `<button class="chapter-card" data-chapter="${ch.n}"><b>Chương ${ch.n}</b><span>${esc(ch.title)}</span><small>${n} câu · đúng lần đầu +1 điểm học +1 điểm hạng</small></button>`;}).join('');
    root.innerHTML=header('exam')+`
    <div class="exam-home">
      <section class="exam-summary"><div><div class="lobby-eyebrow">Hồ sơ thi</div><h3>${esc(ctx.rank().name)} · ${s.studyPoints} điểm học</h3>
      <p>Huy hiệu Kiếm cấp ${lv.sword} · Tâm cấp ${lv.mind} · Thăng cấp cấp ${lv.shinsa} · Rèn Luyện cấp ${lv.keiko}</p></div>
      <p class="study-note ${w.open?'open':''}">${w.open?'Kì thi dan đang mở':'Thi dan Chủ nhật · còn '+countdown(w.nextStart)}</p></section>
      <h3 class="study-section-title">Đề theo độ khó — cày điểm</h3><div class="exam-grid">${diffCards}</div>
      <h3 class="study-section-title">Thang thăng cấp — 6 Kyu → 5 Dan</h3><div class="ladder-grid">${ladder}</div>
      <h3 class="study-section-title">Luyện tập theo chương — không tính giờ</h3><div class="chapter-grid">${chapters}</div>
      <p class="study-honest">Đề dan thật là tự luận; game chuyển thành trắc nghiệm. Điểm học làm ngưỡng thi dan, điểm hạng đổ vào tiến triển nhân vật/mở trang bị.</p>
    </div>`;
    bindHeader();
    root.querySelectorAll('[data-diff]').forEach(b=>b.addEventListener('click',()=>openIntro({diffId:b.dataset.diff})));
    root.querySelectorAll('[data-level]').forEach(b=>b.addEventListener('click',()=>openIntro({levelId:b.dataset.level})));
    root.querySelectorAll('[data-chapter]').forEach(b=>b.addEventListener('click',()=>openIntro({chapterN:+b.dataset.chapter})));
  }
  function poolFor(sel,data){
    const lower=id=>LEVELS.slice(0,LEVELS.findIndex(l=>l.id===id)).map(l=>l.id);
    if(sel.chapterN)return shuffle(data.questions.filter(q=>q.chapter===sel.chapterN)).slice(0,10);
    if(sel.diffId){
      const df=diffById(sel.diffId);
      const pool=sel.diffId==='easy'?data.questions.filter(q=>q.level.endsWith('kyu'))
        :sel.diffId==='medium'?data.questions.filter(q=>q.level.endsWith('kyu')||['1dan','2dan','3dan'].includes(q.level)):data.questions;
      return shuffle(pool).slice(0,df.n);
    }
    const lv=levelById(sel.levelId),own=shuffle(data.questions.filter(q=>q.level===lv.id));
    const below=shuffle(data.questions.filter(q=>lower(lv.id).includes(q.level)));
    return shuffle(own.concat(below.slice(0,lv.kind==='dan'?2:Math.max(0,lv.nq-own.length)))).slice(0,lv.nq);
  }
  async function openIntro(sel){
    const data=await loadQuestions();
    const mode=sel.levelId?(levelById(sel.levelId).kind==='dan'?'dan':'exam'):sel.diffId?'diff':'practice';
    session={mode,...sel,idx:0,answers:[],questions:[],submitted:false};
    let title,rules;
    if(mode==='practice'){title='Luyện tập — Chương '+sel.chapterN;rules=['Không tính giờ, trả lời xong hiện đáp án + giải thích.','Câu đúng lần đầu +1 điểm học và +1 điểm hạng; đúng lặp lại vẫn tính huy hiệu Rèn Luyện.','Chuỗi đúng liên tiếp tính Huy hiệu Tâm.'];}
    else if(mode==='diff'){const df=diffById(sel.diffId);title='Đề '+df.name+' '+df.kanji;rules=[df.n+' câu · '+df.minutes+' phút · hết giờ tự nộp.','Đang thi không hiện đáp án.','Đỗ ≥70% nhận +'+df.points+' điểm học; lần đỗ đầu thêm điểm hạng.'];}
    else{const lv=levelById(sel.levelId);title=(mode==='dan'?'Kì thi dan tuần — ':'Thi thăng cấp — ')+lv.name+' '+lv.kanji;
      rules=[lv.nq+' câu · '+lv.minutes+' phút · hết giờ tự nộp.','Đang thi không hiện đáp án.','Đỗ từ '+passNeeded(lv.nq)+'/'+lv.nq+' (70%).'+(mode==='dan'?' Trượt đợi Chủ nhật sau.':' Mở cấp tiếp theo.')];}
    root.innerHTML=header('exam')+`<section class="exam-intro"><div class="study-seal big">審</div><h3>${esc(title)}</h3>
      <p>Thí sinh: <b>${esc(ctx.playerName())}</b> · Hạng game: <b>${esc(ctx.rank().name)}</b></p>
      <ul>${rules.map(r=>'<li>'+esc(r)+'</li>').join('')}</ul>
      <div class="study-actions"><button class="menu-btn ghost" id="intro-back">Quay lại</button><button class="menu-btn primary" id="intro-start">Bắt đầu</button></div></section>`;
    bindHeader();$('intro-back').addEventListener('click',renderExamHome);
    $('intro-start').addEventListener('click',()=>startSession(data));
  }
  function startSession(data){
    const raw=poolFor(session,data);
    session.questions=raw.map(q=>({src:q,opts:shuffle(q.options.map((text,i)=>({text,correct:i===q.answer})))}));
    session.answers=new Array(session.questions.length).fill(null);session.idx=0;session.startedAt=Date.now();session.submitted=false;session.practicePoints=0;session.pointAwardedIdx={};
    const minutes=session.mode==='practice'?null:session.mode==='diff'?diffById(session.diffId).minutes:levelById(session.levelId).minutes;
    session.timeLeft=minutes===null?null:minutes*60;
    renderQuestion();
    if(session.timeLeft!==null)session.timerId=setInterval(()=>{session.timeLeft--;const t=$('exam-timer');if(t){t.textContent=fmt(session.timeLeft);t.classList.toggle('low',session.timeLeft<=60);}if(session.timeLeft<=0)finish(true);},1000);
  }
  function sourceLabel(tag){
    if(/^(CKF|AUSKF|Kaminarikan|BUSHIZO|Kendostar|RMKIF)/.test(tag))return 'Đề thi viết thật — '+tag;
    if(tag==='cơ bản')return 'Kiến thức nền tảng — sách kĩ thuật trong game';
    return 'Nguồn: '+tag;
  }
  function renderQuestion(){
    const q=session.questions[session.idx],total=session.questions.length,answered=session.answers[session.idx]!==null;
    const title=session.mode==='practice'?'Luyện tập Chương '+session.chapterN:session.mode==='diff'?'Đề '+diffById(session.diffId).name:'Thi '+levelById(session.levelId).name;
    const palette=session.questions.map((qq,i)=>`<button class="pal ${session.answers[i]!==null?'answered':''} ${i===session.idx?'current':''} ${session.mode==='practice'&&session.answers[i]!==null?(qq.opts[session.answers[i]].correct?'correct':'wrong'):''}" data-q="${i}">${i+1}</button>`).join('');
    const opts=q.opts.map((o,i)=>`<button class="study-opt ${answered&&session.answers[session.idx]===i?'selected':''} ${session.mode==='practice'&&answered?(o.correct?'right':session.answers[session.idx]===i?'wrong':''):''}" data-opt="${i}" ${session.mode==='practice'&&answered?'disabled':''}><b>${'ABCD'[i]}</b><span>${esc(o.text)}</span></button>`).join('');
    let feedback='';
    if(session.mode==='practice'&&answered){
      const chosen=q.opts[session.answers[session.idx]],awarded=session.pointAwardedIdx[session.idx];
      feedback=`<div class="study-feedback ${chosen.correct?'':'bad'}"><b>${chosen.correct?(awarded?'Đúng rồi! +1 điểm học · +1 điểm hạng.':'Đúng rồi! Câu này đã tính điểm.'):('Sai rồi — đáp án đúng là '+'ABCD'[q.opts.findIndex(o=>o.correct)]+'.')}</b><p>${esc(q.src.explain)}</p><small>${esc(sourceLabel(q.src.source))} · Chương ${q.src.chapter}</small></div>`;
    }
    root.innerHTML=header('exam')+`<section class="exam-play">
      <div class="exam-play-head"><div><div class="lobby-eyebrow">${esc(title)}</div><h3>Câu ${session.idx+1} / ${total}</h3></div><div id="exam-timer" class="exam-timer">${session.timeLeft===null?'∞':fmt(session.timeLeft)}</div></div>
      <div class="study-bar"><i style="width:${Math.round(session.answers.filter(a=>a!==null).length/total*100)}%"></i></div>
      <div class="palette">${palette}</div><p class="study-question">${esc(q.src.q)}</p><div class="study-options">${opts}</div>${feedback}
      <div class="study-actions spread"><button class="menu-btn ghost" id="q-prev" ${session.idx===0?'disabled':''}>← Câu trước</button>
      <button class="menu-btn ghost" id="q-next" ${session.idx===total-1?'disabled':''}>Câu sau →</button>
      <button class="menu-btn primary" id="q-submit">${session.mode==='practice'?'Kết thúc luyện tập':'Nộp bài'}</button></div></section>`;
    bindHeader();
    root.querySelectorAll('[data-q]').forEach(b=>b.addEventListener('click',()=>{session.idx=+b.dataset.q;renderQuestion();}));
    root.querySelectorAll('[data-opt]').forEach(b=>b.addEventListener('click',()=>choose(+b.dataset.opt)));
    $('q-prev').addEventListener('click',()=>{if(session.idx>0){session.idx--;renderQuestion();}});
    $('q-next').addEventListener('click',()=>{if(session.idx<total-1){session.idx++;renderQuestion();}});
    $('q-submit').addEventListener('click',()=>{
      const un=session.answers.filter(a=>a===null).length;
      if(un&&!window.confirm('Còn '+un+' câu chưa trả lời. Nộp bài luôn?'))return;
      finish(false);
    });
  }
  function choose(i){
    if(session.submitted||(session.mode==='practice'&&session.answers[session.idx]!==null))return;
    session.answers[session.idx]=i;
    if(session.mode==='practice'){
      const q=session.questions[session.idx],s=st(),awards=[];
      if(q.opts[i].correct){
        s.practiceCorrect++;
        if(!s.practiceAwarded[q.src.id]){s.practiceAwarded[q.src.id]=true;s.studyPoints++;session.practicePoints++;session.pointAwardedIdx[session.idx]=true;awardRankOnce('practice-'+q.src.id,1,awards,'Câu luyện đúng');}
        s.shinStreak++;s.shinBest=Math.max(s.shinBest,s.shinStreak);
      }else s.shinStreak=0;
      syncBadges(awards);save();
    }
    renderQuestion();
  }
  function finish(auto){
    if(!session||session.submitted)return;session.submitted=true;stopTimer();
    const details=session.questions.map((q,i)=>{const chosen=session.answers[i],correct=q.opts.find(o=>o.correct);
      return{q:q.src,chosen,correct:chosen!==null&&q.opts[chosen].correct,chosenText:chosen!==null?q.opts[chosen].text:null,correctLetter:'ABCD'[q.opts.indexOf(correct)],correctText:correct.text};});
    const score=details.filter(d=>d.correct).length,total=details.length,passed=session.mode==='practice'?null:score>=passNeeded(total);
    const s=st(),awards=[];let rankDelta=0;
    if(session.mode==='exam'||session.mode==='dan'){
      const lv=levelById(session.levelId);
      if(passed){const first=!s.passed[lv.id];s.passed[lv.id]={name:ctx.playerName(),score,date:today()};awards.push('Đỗ '+lv.name+' — chứng nhận '+lv.name);
        if(first)rankDelta+=awardRankOnce('level-'+lv.id,lv.kind==='dan'?30:15,awards,'Đỗ '+lv.name);}
      else if(session.mode==='dan'){s.danFail={levelId:lv.id,weekId:sundayStatus().weekId};awards.push('Trượt kì dan này — đợi Chủ nhật sau.');}
    }else if(session.mode==='diff'){
      const df=diffById(session.diffId),pct=Math.round(score/total*100);
      if(passed){const first=s.diffPass[df.id]===0;s.studyPoints+=df.points;s.diffPass[df.id]++;awards.push('Đỗ đề '+df.name+' +'+df.points+' điểm học');
        rankDelta+=first?awardRankOnce('diff-'+df.id,df.points,awards,'Đỗ đề '+df.name+' lần đầu'):(ctx.addRankPoints(2),awards.push('Đỗ lại đề '+df.name+' +2 điểm hạng'),2);}
      if(session.diffId==='hard'){s.advStreak90=passed&&pct>=90?s.advStreak90+1:0;s.advStreak95=passed&&pct>=95?s.advStreak95+1:0;}
    }else awards.push('Luyện tập xong +'+session.practicePoints+' điểm học · chuỗi đúng '+s.shinStreak+' (tốt nhất '+s.shinBest+')');
    syncBadges(awards);save();
    lastResult={mode:session.mode,levelId:session.levelId,diffId:session.diffId,chapterN:session.chapterN,details,score,total,passed,awards,rankDelta,auto,usedSec:Math.round((Date.now()-session.startedAt)/1000)};
    renderResult();
  }
  function renderResult(){
    const r=lastResult;
    const label=r.mode==='practice'?'Luyện tập Chương '+r.chapterN:r.mode==='diff'?'Đề '+diffById(r.diffId).name:'Thi '+levelById(r.levelId).name;
    const wrong=[...new Set(r.details.filter(d=>!d.correct).map(d=>d.q.chapter))];
    root.innerHTML=header('exam')+`<section class="exam-result">
      <div class="result-stamp ${r.passed===false?'fail':''}">${r.mode==='practice'?'練習':r.passed?'合格':'不合格'}</div>
      <h3>${r.score}/${r.total} · ${Math.round(r.score/r.total*100)}%</h3>
      <p>${esc(label)} · ${esc(ctx.playerName())} · ${fmt(r.usedSec)}${r.auto?' · hết giờ tự nộp':''}</p>
      <p>${r.mode==='practice'?'Xem lại câu sai và mở sách ôn đúng chương.':r.passed?'Đỗ rồi — điểm và huy hiệu đã đổ vào tiến triển nhân vật.':'Chưa đỗ — cần từ '+passNeeded(r.total)+'/'+r.total+'. Ôn chương còn sai rồi thi lại.'}</p>
      ${r.awards.length?'<div class="study-awards">'+r.awards.map(a=>'<div>★ '+esc(a)+'</div>').join('')+'</div>':''}
      ${wrong.length?'<div class="review-chips">'+wrong.map(n=>'<button data-review-chapter="'+n+'">Ôn Chương '+n+' trong sách</button>').join('')+'</div>':''}
      <div class="study-actions"><button class="menu-btn ghost" id="result-review">Xem lại từng câu</button>
      <button class="menu-btn" id="result-retry">Làm lại</button><button class="menu-btn primary" id="result-hub">Về trung tâm</button></div>
      <div id="review-list"></div></section>`;
    bindHeader();
    $('result-hub').addEventListener('click',renderHub);
    $('result-retry').addEventListener('click',()=>openIntro({levelId:r.levelId,diffId:r.diffId,chapterN:r.chapterN}));
    root.querySelectorAll('[data-review-chapter]').forEach(b=>b.addEventListener('click',async()=>{
      const book=await loadBook();const ch=+b.dataset.reviewChapter;
      // Chương quiz 1..9 map gần nhất tới vùng sách tương ứng.
      const page=[2,4,7,9,11,19,22,24,26][ch-1]||1;renderBook(page);
    }));
    $('result-review').addEventListener('click',()=>{
      $('review-list').innerHTML=r.details.map((d,i)=>`<div class="review-q"><h4>Câu ${i+1}. ${esc(d.q.q)}</h4>
        <p>Đáp án đúng: <b class="ok">${d.correctLetter}) ${esc(d.correctText)}</b></p>
        <p>${d.chosen===null?'Chưa trả lời.':'Bạn chọn: <b class="'+(d.correct?'ok':'no')+'">'+'ABCD'[d.chosen]+') '+esc(d.chosenText)+'</b>'}</p>
        <p>${esc(d.q.explain)}</p><small>${esc(sourceLabel(d.q.source))} · Chương ${d.q.chapter}</small></div>`).join('');
      $('review-list').scrollIntoView({behavior:'smooth'});
    });
  }
  function init(context){
    ctx=context;root=$('study-root');
    return {open:()=>renderHub(),openBook:()=>renderBook(),openExam:()=>renderExamHome(),close,
      summary:()=>{const s=st();return{studyPoints:s.studyPoints,passed:Object.keys(s.passed).length,bookRead:Object.keys(s.bookRead).length,badges:badgeLevels(),shogo:s.shogo};}};
  }
  window.KFStudy={init,_test:{LEVELS,DIFFS,DAN_POINTS,passNeeded,sundayStatus}};
})();
