/* ============================================================================
   「我看金融與科技」BLOG 模組
   ----------------------------------------------------------------------------
   設計目標：本模組可從簡歷網站中整包搬出，嵌入任何網站獨立運作。

   遷移時只需複製三個部分：
     1. index.html 的 <style> 內標示「blog 我看金融與科技」的 CSS 區塊
     2. index.html 的 <section id="blog"> … </section> 區塊
     3. 本檔案 blog.js（文章資料 BLOG_POSTS + 設定 BLOG_CONFIG）

   留言與點讚資料存放在 GitHub Discussions，與網站本身完全無耦合，
   遷移網站不會影響任何既有留言。
   ----------------------------------------------------------------------------
   文章維護（不需懂程式，照格式抄即可）：
     · 新增文章：在下方 BLOG_POSTS 陣列中複製一筆 {}，修改 id（唯一、
       英文小寫與連字號）、date、title、tags、excerpt、body 即可
     · 排序：每篇文章可加上 order:數字，數字越小越前面；
       不填 order 則依陣列中的原始順序排列
     · 開頭「最新觀點」精選列：自動顯示排序後的第一篇文章，
       想換精選文章，調整 order 或陣列順序即可
     · 刪除文章：整筆 {} 刪掉即可，GitHub 上的留言不會消失
   ----------------------------------------------------------------------------
   Giscus 啟用步驟（首次設定約 10 分鐘，之後永久免維護）：
     a. 在 GitHub 建立一個「公開」倉庫，例如 blog-comments
     b. 至 https://github.com/apps/giscus 安裝 giscus，並授權該倉庫
     c. 在該倉庫 Settings → General → Features 勾選 Discussions
     d. 至 https://giscus.app ，輸入倉庫名稱與 Discussion 分類，
        產生 repo-id 與 category-id
     e. 將四個值填入下方 BLOG_CONFIG 即可
   文章留言會以 GitHub Discussion 形式保存，可於 GitHub 上管理（隱藏／刪除）。
   ============================================================================ */

const BLOG_CONFIG = {
  repo:       'eRichard24/WhoIsRichardBlogComment', // GitHub 倉庫
  repoId:     'R_kgDOVaJjRA',                       // giscus repo-id
  category:   'Announcements',                      // Discussion 分類名稱
  categoryId: 'DIC_kwDOVaJjRM4DJzT0',               // giscus category-id
  lang:       'zh-TW'
};

/* 文章資料：id 為唯一識別（英文小寫與連字號），date / title / tags / excerpt / body */
const BLOG_POSTS = [
{
  id:'agentic-platform-first-lesson',
  order:0,
  date:'2026.12.16',
  title:'Agentic Platform 第一課：別先問「選哪個模型」，先重新設計工作',
  tags:['Agentic AI','人機分工','保險科技'],
  excerpt:'導入 AI 不該從「選哪個模型」開始，而是先回答：哪些工作交給 Agent、哪些判斷留在人手上，以及每一次決策能否被回溯與再現。',
  body:[
    '談到企業導入 AI，許多討論會從同一個問題開始：「我們應該選哪一個模型？」我認為，這通常不是最重要的第一個問題。',
    '當 AI 從生成內容的工具，逐漸成為能夠理解目標、調用系統、執行任務的 Agent，企業真正需要重新思考的是：未來的工作應該如何分配？專業判斷如何形成？每一次決策能否被追溯與再現？經驗又能否成為下一次判斷的基礎？這也是理解 Agentic Platform 的第一課。',
    '<b>從人機分工開始：Replace、Rely、Retain</b><br>我習慣先用三個詞，描述人與 Agent 之間的工作關係。',
    '<b>Replace，代表由 Agent 執行。</b><br>文件分類、資料輸入、跨系統查詢、格式檢核、補件追蹤與會議摘要等任務，只要輸入輸出清楚、結果可以驗證、錯誤容易修正，就適合逐步交由 Agent 處理。人的角色則轉向例外處理、品質監督與流程改善。這裡被取代的主要是任務，不一定是完整崗位。',
    '<b>Rely，代表依賴 Agent 的分析能力。</b><br>面對核保、理賠、風險評估等專業工作，Agent 可以整理證據、比對規則、找出異常並提出方案，讓專業人員把更多時間用在真正需要判斷的地方。但依賴它的分析，不代表盲信它的答案，更不代表把專業判斷交給它。',
    '<b>Retain，代表保留人的判斷與責任。</b><br>涉及重大客戶權益、風險胃納、政策例外與最終問責的決策，仍應由具備權責的人決定。Agent 可以取得作業權限，但不能自動繼承人的責任。',
    '<b>第四個關鍵：Reflect</b><br>分工並不是終點。企業還必須知道，Agent 為什麼做出某個判斷，以及這次經驗能否改善下一次判斷。Reflect，代表在可回溯、可再現的決策過程上，進行復盤、驗證與學習。',
    '這裡有兩個不可或缺的前提。<br><b>第一是可回溯：</b>企業不能只保存 Agent 的最終答案，還要保存答案如何形成。包括當時的任務目標、輸入資料、證據來源、模型與提示詞版本、知識庫內容、工具調用、中間步驟，以及人員在哪個環節修改、退回或核准。<br><b>第二是可再現：</b>企業應能重建當時的決策環境，重新檢視同一案件在相同條件下如何被處理，或在模型、知識與規則更新後進行對照測試。',
    '因此，Reflect 不只是閱讀系統日誌，也不是事後補寫一段決策理由，而是要盡可能再現：Agent 當時知道什麼、看到了什麼、使用了什麼、採取了哪些行動，以及最終為什麼形成這個結果。',
    '這種能力讓企業可以回答：<br>當時發生了什麼？<br>判斷依據是否充分？<br>錯誤從哪個環節開始？<br>如果使用不同模型、知識或規則，結果會如何改變？<br>人員的修改改善了什麼？<br>哪些經驗值得在下一次重用？',
    '<b>從再現決策，到沉澱經驗</b><br>可回溯與可再現，讓企業能夠重建事實；Reflect 則進一步要求企業從這些事實中形成理解。',
    '不過，所有決策都應留下紀錄，不代表所有紀錄都應直接進入知識庫。一次例外不應被誤當成通則，一次錯誤也不應被 Agent 反覆學習。',
    '而且，結果好不一定代表決策過程正確，結果差也不一定代表當初的判斷錯誤。因此，學習不能只看最終結果，而應重新檢視整個決策過程。',
    '比較穩健的路徑是：<br>保存決策快照 → 回溯與再現過程 → 專業人員復盤 → 提取可重用的經驗 → 審核與版本化 → 回歸測試 → 發布給 Agent 使用。',
    '經驗也應依性質進入不同位置：<br>可重用的案件脈絡，進入案例庫。<br>已確認的專業原則，進入知識庫。<br>必須遵守的限制，進入規則或政策引擎。<br>曾經發生的錯誤，進入測試與評估集，防止再次發生。<br>工具或流程設計的問題，則應修正系統本身，而不是只靠提示詞補救。',
    '所以，Reflect 並不是讓 Agent 不受控制地自我學習，而是建立一個以決策證據為基礎、由人治理的學習閉環。',
    '四個概念合在一起，就是：<br>Replace 重新分配工作，Rely 增強專業判斷，Retain 保留人的責任，Reflect 讓決策過程可回溯、可再現，並將經過驗證的經驗轉化為下一次判斷的基礎。',
    '<b>Agentic Platform 不只是模型，而是一套工作系統</b><br>一個能在企業正式運作的 Agent，不能只有大型語言模型。它還需要任務狀態、工具調用、知識存取、身份權限、人工核准、行動稽核、版本管理、決策再現與營運監控。',
    '尤其在金融與保險產業，Agentic Platform 不應直接取代保單、理賠或收付費等核心交易系統，而應成為核心系統之外，一個受治理的行動與決策支援層。',
    '各種技術應各司其職：<br>讓 LLM 處理語意與協調，讓規則引擎處理規則，讓核心系統處理交易。',
    '核心系統仍然是事實來源；Agent 的摘要與推論，不能未經驗證就成為事實。讀取資料、草擬內容與正式寫入核心，也應該是三種不同的權限。',
    '同樣地，企業也應區分三種紀錄：<br><b>交易紀錄：</b>最後寫入了什麼。<br><b>行動紀錄：</b>Agent 實際執行了哪些步驟。<br><b>決策紀錄：</b>Agent 根據哪些資料、知識與版本形成判斷。',
    '只有三者結合，企業才可能真正回溯與再現決策，而不是只知道最後發生了什麼。',
    '<b>自主權與學習權，都應逐步取得</b><br>企業不需要一開始就追求全自動。',
    'Agent 可以先從只讀與摘要開始，接著草擬建議、由人核准，再在低風險且結果可驗證的任務中有限自動執行。每一次擴大權限，都應建立在真實案件的品質、穩定性與治理證據上。',
    '同樣地，Agent 也不應未經控制便改變自己的知識與行為。哪些經驗可以學習、由誰核准、如何驗證、如何再現更新前後的差異，以及出錯時如何回退，都必須被設計。',
    '因此，評估 Agentic Platform 時，我關心的不只是它能做多少事，而是：<br>它是否能提出可追溯的證據？<br>它是否只在授權範圍內行動？<br>它遇到不確定時，是否會主動升級給人？<br>它是否保存完整的輸入、知識、工具與版本資訊？<br>同一案件的決策過程能否被回溯與再現？<br>系統更新後，能否對照更新前後的判斷差異？<br>它能否從經過驗證的經驗中改善，而不是累積未經過濾的資訊？<br>它出錯時，企業是否能暫停、接管、復原與回退？',
    '沒有證據，就不應形成高影響建議；沒有授權，就不應採取行動；沒有完整紀錄，就無法回溯；沒有版本與環境資訊，就難以再現；沒有專業驗證，就不應把經驗變成知識。',
    '<b>從一條流程開始，而不是從一場大革命開始</b><br>導入 Agentic AI 不需要先重寫整個核心系統。更務實的方式，是選擇一條具有明確痛點的價值流，先建立現況基準線，再透過離線測試、影子模式與人工核准，逐步驗證效益。',
    '真正值得追求的，不是一場令人驚豔的 Demo，而是一個能持續運作、被人信任、可以被治理，也能從經驗中改善的工作系統。',
    '這就是我理解 Agentic Platform 的起點：先設計人與 Agent 的分工，再設計系統；讓每一次行動都有邊界，每一次判斷都能回溯與再現，每一次經過驗證的經驗，都能成為下一次做得更好的基礎。'
  ]
},
{
  id:'cio-three-topics',
  order:1,
  date:'2026.10.28',
  title:'作為保險公司的 CIO，你最關心的三個主題是什麼？——我的自問自答',
  tags:['CIO 視角','保險科技','IT 策略'],
  excerpt:'核心系統換不換？AI 怎麼落地？人才從哪裡來？這是我在顧問工作中最常被客戶問起的問題，也是我每年都會重新回答自己的問題。以下用自問自答的方式，分享我的三個答案。',
  body:[
    '每年這個時候，我都會把下面這三個問題重新問自己一次——它們未必有標準答案，也未必適用每一家公司，但思考的角度，值得每一位保險科技領導者參考。',
    '<b>問：核心系統到底要不要換？什麼時候換？</b><br><b>答：</b>這恐怕是每一位保險 CIO 心底最大的一顆石頭。老核心系統真正的風險，不在「還能用」，而在「沒人敢動」——熟悉它的工程師逐年退休、文件散落各地、每一次監管調整都像在瓷器店裡跳舞。我的建議是把「換不換」重新框架成「我們願意承擔多少風險」：建立核心系統風險量表（人才斷層、維護成本、監管因應速度），讓董事會用數據而非情緒做決策。至於路徑——整包更換、逐步現代化、或先外掛 API 層——沒有標準答案，但有標準的評估方法。',
    '<b>問：數據與 AI 是機會，還是燙手山芋？</b><br><b>答：</b>兩者皆是。董事會期待 AI 的成果，但多數公司的數據地基還沒打好。CIO 最該關心的不是哪一個模型，而是三件事：數據治理的責任歸屬（數據品質到底誰負責）、語義層是否統一（同一個指標，全公司是否只有一個定義）、以及 AI 應用的風險分級（哪些場景可以自動化、哪些必須維持人機協作）。把這三件事做好，AI 應用會自然長出來；做不好，採購再多的工具，也只是用更快的速度製造混亂。',
    '<b>問：科技團隊的人才與文化，跟得上轉型的速度嗎？</b><br><b>答：</b>系統可以採購，人才買不到。保險公司的科技部門普遍面臨「留不住、招不來」的困境：薪資結構敵不過科技公司，技術形象又顯得老舊。我建議 CIO 把人才策略當作產品來經營：給工程師清晰的技術發展路徑、讓團隊和業務一起打仗的成就感、以及容許試錯的文化。同時，供應商管理也要升級——從「買人頭」轉向「買能力」，把廠商變成能力互補的長期夥伴，而不是按人計價的人力派遣。',
    '回頭看，這三個主題其實是同一個命題的三個切面：風險、價值與人。核心系統是風險的底線，數據與 AI 是價值的引擎，人才與文化則決定了前兩者能否真正落地。',
    '你的答案是什麼？如果今天你坐上保險公司 CIO 的位置，你最關心的三個主題會是什麼？歡迎在下方留言，分享你的觀點，我會親自回覆。'
  ]
}];

/* 介面文字（依網站語系切換；文章內容維持繁體中文作者原稿） */
const BLOG_STR = {
'zh-Hant': {
  readMore:'閱讀全文', close:'收合',
  comments:'留言與點讚', like:'點讚', liked:'已點讚',
  cta:'點讚支持 · 留言交流',
  giscusHint:'使用 GitHub 帳號即可留言，並以表情符號為文章點讚 · 留言同時保存於本站 GitHub 討論區',
  setupTitle:'留言功能即將開放',
  setupBody:'本站留言與點讚由 GitHub Discussions 支援（免費、無廣告）。站長完成 Giscus 設定後即可使用。'
},
'zh-Hans': {
  readMore:'阅读全文', close:'收合',
  comments:'留言与点赞', like:'点赞', liked:'已点赞',
  cta:'点赞支持 · 留言交流',
  giscusHint:'使用 GitHub 帐号即可留言，并以表情符号为文章点赞 · 留言同时保存于本站 GitHub 讨论区',
  setupTitle:'留言功能即将开放',
  setupBody:'本站留言与点赞由 GitHub Discussions 支援（免费、无广告）。站长完成 Giscus 设定后即可使用。'
},
'en': {
  readMore:'Read', close:'Close',
  comments:'Comments & Reactions', like:'Like', liked:'Liked',
  cta:'Like this post · Join the discussion',
  giscusHint:'Sign in with GitHub to comment and react · Comments are stored in this site’s GitHub Discussions',
  setupTitle:'Comments opening soon',
  setupBody:'Comments and reactions are powered by GitHub Discussions (free, ad-free). Available once the site owner finishes the one-time Giscus setup.'
}};

/* ---------- 狀態 ---------- */
let blogOpenId = null;
function blogLikes(){ try{ return JSON.parse(localStorage.getItem('rc-blog-likes')||'[]'); }catch(e){ return []; } }
function blogIsLiked(id){ return blogLikes().includes(id); }
function blogToggleLike(id){
  let a = blogLikes();
  a = a.includes(id) ? a.filter(x=>x!==id) : a.concat(id);
  localStorage.setItem('rc-blog-likes', JSON.stringify(a));
}
function blogConfigured(){
  return !/YOUR_|xxxx/.test(BLOG_CONFIG.repo + BLOG_CONFIG.repoId + BLOG_CONFIG.categoryId);
}
/* 排序：order 數字小者在前，未填 order 依陣列順序 */
function blogSorted(){
  return BLOG_POSTS.slice().sort((a,b)=>(a.order||0)-(b.order||0));
}
function blogIsDark(){
  return document.documentElement.getAttribute('data-theme') === 'B';
}
/* 切換配色時同步更新已載入的 Giscus 佈景（深/淺） */
function blogSyncTheme(){
  const th = blogIsDark() ? 'dark' : 'light';
  document.querySelectorAll('iframe.giscus-frame').forEach(f=>{
    try{ f.contentWindow.postMessage({giscus:{setConfig:{theme:th}}}, 'https://giscus.app'); }catch(e){}
  });
}
const blogGiscusMounted = {};

/* ---------- Giscus 載入 ---------- */
function blogMountGiscus(post){
  const box = document.querySelector(`.post[data-id="${post.id}"] .giscus-box`);
  if(!box || blogGiscusMounted[post.id]) return;
  const s = BLOG_STR[LANG] || BLOG_STR['zh-Hant'];
  if(!blogConfigured()){
    box.innerHTML = `<div class="giscus-note"><b>${s.setupTitle}</b><br>${s.setupBody}</div>`;
    blogGiscusMounted[post.id] = true;
    return;
  }
  box.innerHTML = '';
  const scr = document.createElement('script');
  const attrs = {
    src:'https://giscus.app/client.js',
    'data-repo':BLOG_CONFIG.repo,
    'data-repo-id':BLOG_CONFIG.repoId,
    'data-category':BLOG_CONFIG.category,
    'data-category-id':BLOG_CONFIG.categoryId,
    'data-mapping':'specific',
    'data-term':'我看金融與科技 · ' + post.id,
    'data-reactions-enabled':'1',
    'data-emit-metadata':'0',
    'data-input-position':'top',
    'data-theme':blogIsDark()?'dark':'light',
    'data-lang':BLOG_CONFIG.lang,
    'data-loading':'lazy',
    crossorigin:'anonymous',
    async:'true'
  };
  Object.entries(attrs).forEach(([k,v])=>scr.setAttribute(k,v));
  box.appendChild(scr);
  blogGiscusMounted[post.id] = true;
}

/* ---------- 渲染（由主程式 renderAll 呼叫） ---------- */
function renderBlog(){
  const t = BLOG_STR[LANG] || BLOG_STR['zh-Hant'];
  const wrap = document.getElementById('blogList');
  if(!wrap) return;
  wrap.innerHTML = blogSorted().map(p=>{
    const liked = blogIsLiked(p.id);
    const open = blogOpenId === p.id;
    return `
    <article class="post${open?' open':''}" data-id="${p.id}">
      <div class="row">
        <div class="date tnum">${p.date}</div>
        <div class="head">
          <h3>${p.title}</h3>
          <div class="tags">${p.tags.map(x=>`<i>${x}</i>`).join('')}</div>
          <p class="excerpt">${p.excerpt}</p>
          <div class="meta">
            <button class="like${liked?' liked':''}" data-like="${p.id}" aria-pressed="${liked}">
              <svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.9-10-9.3C.3 8.6 2.2 4.5 6.1 4.1c2.2-.2 4.3 1 5.9 3 1.6-2 3.7-3.2 5.9-3 3.9.4 5.8 4.5 4.1 7.6C19.5 16.1 12 21 12 21z"/></svg>
              <span>${liked?t.liked:t.like}</span>
            </button>
            <span class="more">${open?t.close:t.readMore}</span>
          </div>
        </div>
        <div class="pm">+</div>
      </div>
      <div class="body"><div class="body-in">
        ${p.body.map(x=>`<p class="p">${x}</p>`).join('')}
        <div class="cmts">
          <div class="clabel">${t.comments}</div>
          <p class="giscus-hint">${t.giscusHint}</p>
          <div class="giscus-box"></div>
        </div>
      </div></div>
    </article>`;
  }).join('');
  if(blogOpenId){
    const p = blogSorted().find(x=>x.id===blogOpenId);
    if(p) blogMountGiscus(p);
  }
  blogRenderHighlight();
}

/* ---------- 開頭「最新觀點」精選列：自動帶入排序後的第一篇 ---------- */
function blogRenderHighlight(){
  const hl = document.getElementById('heroHl');
  if(!hl) return;
  const p = blogSorted()[0];
  if(!p){ hl.style.display = 'none'; return; }
  document.getElementById('hlTitle').textContent = p.title;
  document.getElementById('hlDate').textContent = p.date;
  hl.style.display = 'flex';
}

/* ---------- 互動事件 ---------- */
document.addEventListener('click', e=>{
  // 開頭精選列 → 跳至觀點區並展開該篇
  const hl = e.target.closest('#heroHl');
  if(hl){
    e.preventDefault();
    const p = blogSorted()[0];
    if(!p) return;
    blogOpenId = p.id;
    renderBlog();
    const sec = document.getElementById('blog');
    if(sec) sec.scrollIntoView({behavior:'smooth'});
    return;
  }
  const likeBtn = e.target.closest('[data-like]');
  if(likeBtn){
    e.stopPropagation();
    blogToggleLike(likeBtn.dataset.like);
    renderBlog();
    return;
  }
  const post = e.target.closest('.post');
  if(!post) return;
  const s = BLOG_STR[LANG] || BLOG_STR['zh-Hant'];
  const id = post.dataset.id;
  blogOpenId = (blogOpenId === id) ? null : id;
  document.querySelectorAll('#blogList .post').forEach(x=>{
    x.classList.remove('open');
    const m = x.querySelector('.more');
    if(m) m.textContent = s.readMore;
  });
  if(blogOpenId){
    post.classList.add('open');
    const m = post.querySelector('.more');
    if(m) m.textContent = s.close;
    const p = blogSorted().find(x=>x.id===blogOpenId);
    if(p) blogMountGiscus(p);
    if(window.innerWidth < 861){
      setTimeout(()=>post.scrollIntoView({behavior:'smooth', block:'start'}), 80);
    }
  }
});
