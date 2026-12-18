// =====================================================================
//  포션 부스 · 내면의 틈 에니어그램 결과 (스크롤 서사 페이지)
// =====================================================================

// --- Archetypes Metadata ---
const archetypesMeta = {
  1: { number: 1, name: "시간을 멈춘 시계공", center: "장(본능) 중심", img: "assets/char_top_clean_1.jpg", color: "#8e6c43", keywords: ["원칙", "수리", "기억", "질서"] },
  2: { number: 2, name: "화살 잃은 큐피드", center: "가슴(감정) 중심", img: "assets/char_top_clean_2.jpg", color: "#e879f9", keywords: ["다정함", "섬세함", "외로움", "진심"] },
  3: { number: 3, name: "끝없이 달리는 소녀", center: "가슴(감정) 중심", img: "assets/char_top_clean_3.jpg", color: "#f97316", keywords: ["도전", "인내", "희망", "성취"] },
  4: { number: 4, name: "거울 수집가", center: "가슴(감정) 중심", img: "assets/char_top_clean_4.jpg", color: "#8b5cf6", keywords: ["개성", "통찰", "탐구", "자아"] },
  5: { number: 5, name: "세상을 저장하는 방랑자", center: "머리(사고) 중심", img: "assets/char_top_clean_5.jpg", color: "#6366f1", keywords: ["과묵", "사색", "관찰", "지혜"] },
  6: { number: 6, name: "답을 기다리는 예언자", center: "머리(사고) 중심", img: "assets/char_top_clean_6.jpg", color: "#3b82f6", keywords: ["신중함", "기다림", "징조", "신뢰"] },
  7: { number: 7, name: "웃지 않는 광대", center: "머리(사고) 중심", img: "assets/char_top_clean_7.jpg", color: "#eab308", keywords: ["열정", "모험", "즐거움", "위로"] },
  8: { number: 8, name: "갑옷을 벗지 않는 기사", center: "장(본능) 중심", img: "assets/char_top_clean_8.jpg", color: "#ef4444", keywords: ["강인함", "보호", "용기", "신념"] },
  9: { number: 9, name: "잠든 거인", center: "장(본능) 중심", img: "assets/char_top_clean_9.jpg", color: "#10b981", keywords: ["평화", "고요", "조화", "소망"] }
};

// --- Wing Descriptions Dictionary ---
const wingDescriptions = {
  "1w9": { title: "이상주의자 (The Idealist)", desc: "차분하고 원칙적이며, 객관적인 통찰과 내면의 평온을 중시합니다. 분노를 겉으로 드러내지 않고 사색적으로 문제를 해결합니다." },
  "1w2": { title: "변호인 (The Advocate)", desc: "정의롭고 따뜻한 온기를 품고 있으며, 타인의 아픔을 직접 도와주고 바로잡는 데 헌신적인 열정을 발휘합니다." },
  "2w1": { title: "봉사자 (The Servant)", desc: "도덕성과 원칙을 바탕으로 조용히 헌신하며, 자신이 올바르고 가치 있는 사람으로 기억되길 바랍니다." },
  "2w3": { title: "주최자 (The Host)", desc: "활기차고 사교적이며 매력적입니다. 사람들의 마음을 열고 관계를 주도하는 데 뛰어난 능력을 발휘합니다." },
  "3w2": { title: "매력적인 조력자 (The Charmer)", desc: "목표 지향적이면서도 친화력이 뛰어나며, 사람들에게 인정받고 영감을 주는 뛰어난 리더십을 보입니다." },
  "3w4": { title: "전문가 (The Professional)", desc: "자신만의 고유한 스타일과 탁월한 전문성을 추구하며, 일의 완성도와 심미적인 성공에 깊이 몰입합니다." },
  "4w3": { title: "귀족 (The Aristocrat)", desc: "세련된 감수성과 야망을 결합하여, 세상에 자신만의 독창적인 예술적 가치와 특별함을 표현합니다." },
  "4w5": { title: "보헤미안 (The Bohemian)", desc: "깊은 내면의 사색과 철학적 탐구에 몰두하며, 이국적이고 신비로운 시선으로 세상을 관찰합니다." },
  "5w4": { title: "도상파 (The Iconoclast)", desc: "직관적 통찰과 지적 분석이 어우러져, 세상의 보이지 않는 심오한 원리를 독창적으로 연구합니다." },
  "5w6": { title: "문제 해결자 (The Problem Solver)", desc: "체계적이고 분석적이며, 현실적인 데이터와 검증된 지식을 기반으로 안정적인 솔루션을 만듭니다." },
  "6w5": { title: "수호자 (The Defender)", desc: "신중하고 철저하며, 위기와 위험을 사전에 방어하기 위해 지식과 규칙을 충실히 활용합니다." },
  "6w7": { title: "동반자 (The Buddy)", desc: "유쾌하고 정이 많으며, 사람들과의 신뢰 깊은 우정과 안전한 유대를 형성하는 데 뛰어납니다." },
  "7w6": { title: "엔터테이너 (The Entertainer)", desc: "밝고 따뜻하며 다정합니다. 주변 사람들에게 유쾌한 에너지를 전하고 함께 행복을 누리고자 합니다." },
  "7w8": { title: "현실주의자 (The Realist)", desc: "대담하고 추진력이 강하며, 새로운 기회와 모험을 직접 행동으로 개척해 나가는 개척자입니다." },
  "8w7": { title: "독립자 (The Nonconformist)", desc: "에너지가 넘치고 모험적이며, 자신의 신념을 관철하기 위해 거침없이 전진하고 도전합니다." },
  "8w9": { title: "곰 (The Bear)", desc: "묵묵하고 든든한 바위 같습니다. 평화로운 온화함 속에 강력한 수호의 힘을 품고 있습니다." },
  "9w8": { title: "중재자 (The Referee)", desc: "포용력과 평화를 사랑하면서도, 갈등 상황에서 굳건한 결단력과 실질적인 조율 능력을 발휘합니다." },
  "9w1": { title: "몽상가 (The Dreamer)", desc: "순수하고 이상적인 조화를 꿈꾸며, 도덕적이고 질서 있는 평화로운 세상을 만들기 원합니다." }
};

// --- Supabase Credentials ---
const DEFAULT_SUPABASE_URL = 'https://qcfpkwubdngeqtmxrjrz.supabase.co';
const DEFAULT_SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFjZnBrd3ViZG5nZXF0bXhyanJ6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODg0NTM0MDQsImV4cCI6MjEwNDAyOTQwNH0.rnziVpIWggyCBeF6uIMc1OaDMSNJGAIQ9NMm7aho7dg';

let supabaseClient = null;
let allRecords = [];
let loadFailed = false;
let activeRecordId = null;
let barChartInstance = null;
let radarChartInstance = null;

// DOM
const searchInput = document.getElementById('search-name');
const searchStatus = document.getElementById('search-status');
const searchResults = document.getElementById('search-results');
const syncBadge = document.getElementById('sync-badge');
const reportEl = document.getElementById('report');

// HTML escape for user-provided strings
function esc(v) {
  return String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function getCleanSupabaseCredentials() {
  let url = localStorage.getItem('supabase_url') || DEFAULT_SUPABASE_URL;
  let key = localStorage.getItem('supabase_anon_key') || DEFAULT_SUPABASE_KEY;
  url = url.trim().replace(/\/rest\/v1\/?$/, '').replace(/\/$/, '');
  return { url, key };
}

function initSupabase() {
  const { url, key } = getCleanSupabaseCredentials();
  if (url && key && window.supabase) {
    try {
      supabaseClient = window.supabase.createClient(url, key);
      supabaseClient
        .channel('enneagram_results_realtime')
        .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'enneagram_results' }, () => loadAllRecords())
        .subscribe();
    } catch (e) {
      console.warn('Supabase init error:', e);
    }
  }
}

function extractScore(scores, num) {
  if (!scores) return 0;
  if (scores[num] !== undefined) return Number(scores[num]);
  if (scores[String(num)] !== undefined) return Number(scores[String(num)]);
  return 0;
}

function extractPct(pcts, num, fallbackScore) {
  if (!pcts) return Math.round((fallbackScore / 40) * 100);
  if (pcts[num] !== undefined) return Number(pcts[num]);
  if (pcts[String(num)] !== undefined) return Number(pcts[String(num)]);
  return Math.round((fallbackScore / 40) * 100);
}

// --- Load Records (Supabase SDK + REST fallback) ---
async function loadAllRecords() {
  const { url, key } = getCleanSupabaseCredentials();
  let rawRows = [];
  let reached = false;

  if (supabaseClient) {
    try {
      const { data, error } = await supabaseClient
        .from('enneagram_results')
        .select('*')
        .order('created_at', { ascending: false });
      if (!error && Array.isArray(data)) reached = true;
      if (!error && Array.isArray(data) && data.length > 0) rawRows = data;
    } catch (e) {}
  }

  if (rawRows.length === 0 && url && key) {
    try {
      const res = await fetch(`${url}/rest/v1/enneagram_results?select=*&order=created_at.desc`, {
        headers: { 'apikey': key, 'Authorization': `Bearer ${key}` }
      });
      if (res.ok) { rawRows = await res.json(); reached = true; }
    } catch (err) {
      console.warn('REST fallback error:', err);
    }
  }

  // Keep showing the last good data if a refresh fails
  if (!reached) {
    loadFailed = allRecords.length === 0;
    if (loadFailed && syncBadge) {
      syncBadge.textContent = '○ 서버 연결 안 됨';
      syncBadge.classList.remove('ok');
    }
    if (searchInput && searchInput.value.trim()) renderSearchResults();
    return allRecords;
  }
  loadFailed = false;

  // Ignore pre-launch test entries (same cutoff as before)
  const RESET_CUTOFF_MS = new Date('2026-09-05T02:45:00Z').getTime();
  const validRows = rawRows.filter(row => {
    const rowId = Number(row.id || 0);
    const rowTime = row.created_at ? new Date(row.created_at).getTime() : 0;
    return rowId > 6 && rowTime > RESET_CUTOFF_MS;
  });

  allRecords = validRows.map(row => {
    const rowScores = row.type_scores || {};
    const rowPercentages = row.type_percentages || {};
    const sortedList = [];
    for (let i = 1; i <= 9; i++) {
      const sc = extractScore(rowScores, i);
      sortedList.push({ type: i, score: sc, percentage: extractPct(rowPercentages, i, sc) });
    }
    sortedList.sort((a, b) => b.score - a.score);
    const pNum = sortedList[0] ? sortedList[0].type : (row.primary_type_number || 1);

    const leftNum = pNum === 1 ? 9 : pNum - 1;
    const rightNum = pNum === 9 ? 1 : pNum + 1;
    const leftScore = extractScore(rowScores, leftNum);
    const rightScore = extractScore(rowScores, rightNum);
    const domNum = leftScore >= rightScore ? leftNum : rightNum;

    const digits = (row.contact ? String(row.contact) : '').replace(/\D/g, '');

    return {
      id: row.id,
      tester: { name: (row.name || '방랑자').trim(), age: row.age || '', job: row.job || '' },
      contactLast4: digits.length >= 4 ? digits.slice(-4) : digits,
      primaryNum: pNum,
      sortedList,
      wing: { code: `${pNum}w${domNum}`, leftWingNum: leftNum, leftWingScore: leftScore, rightWingNum: rightNum, rightWingScore: rightScore },
      scores: rowScores,
      percentages: rowPercentages,
      createdAt: row.created_at
    };
  });

  if (syncBadge) {
    syncBadge.textContent = allRecords.length > 0 ? `● 결과 ${allRecords.length}건` : '○ 연결 대기';
    syncBadge.classList.toggle('ok', allRecords.length > 0);
  }

  // Refresh the suggestion list if the user is mid-search
  if (searchInput && searchInput.value.trim()) renderSearchResults();
  return allRecords;
}

// --- Search ---
function formatDate(iso, withTime = true) {
  if (!iso) return '-';
  const d = new Date(iso);
  const opts = withTime
    ? { month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' }
    : { year: 'numeric', month: 'long', day: 'numeric' };
  return d.toLocaleString('ko-KR', opts);
}

function renderSearchResults() {
  const q = searchInput.value.trim().toLowerCase().replace(/\s+/g, '');
  searchResults.innerHTML = '';

  if (!q) {
    searchStatus.textContent = '';
    return;
  }

  const matches = allRecords.filter(r => r.tester.name.toLowerCase().replace(/\s+/g, '').includes(q));

  if (matches.length === 0) {
    searchStatus.textContent = loadFailed
      ? '지금 결과 서버에 연결할 수 없어요. 부스 스태프에게 알려 주세요.'
      : allRecords.length === 0
        ? '결과를 불러오는 중입니다. 잠시만 기다려 주세요…'
        : `'${searchInput.value.trim()}' 이름으로 저장된 결과가 아직 없어요. 검사할 때 입력한 이름을 확인해 주세요.`;
    return;
  }

  searchStatus.textContent = matches.length === 1
    ? '결과를 찾았어요. 눌러서 확인해 보세요.'
    : `${matches.length}명의 결과가 있어요. 검사한 시간을 보고 내 결과를 골라 주세요.`;

  matches.slice(0, 20).forEach((r, idx) => {
    const meta = archetypesMeta[r.primaryNum] || archetypesMeta[1];
    const li = document.createElement('li');
    li.innerHTML = `
      <button type="button" class="result-item ${r.id === activeRecordId ? 'active' : ''}" style="--i:${idx}">
        <img src="${meta.img}" alt="">
        <div class="result-item-main">
          <div class="result-item-name">${esc(r.tester.name)}</div>
          <div class="result-item-sub">${formatDate(r.createdAt)} 검사${r.contactLast4 ? ` · 전화 끝 ${esc(r.contactLast4)}` : ''}</div>
        </div>
        <span class="result-item-go">결과 보기 ↓</span>
      </button>`;
    li.querySelector('button').addEventListener('click', () => showReport(r));
    searchResults.appendChild(li);
  });
}

// --- Report ---
function showReport(record) {
  activeRecordId = record.id;
  document.querySelectorAll('.result-item').forEach(el => el.classList.remove('active'));
  renderSearchResults();

  const scores = record.scores;
  const percentages = record.percentages;
  const primaryNum = record.primaryNum;
  const primaryMeta = archetypesMeta[primaryNum] || archetypesMeta[1];
  const tester = record.tester;

  // Hero
  const portrait = document.getElementById('report-portrait');
  portrait.src = primaryMeta.img;
  portrait.alt = primaryMeta.name;
  document.getElementById('report-name').textContent = `${tester.name} 님의 틈`;
  document.getElementById('report-primary').textContent = `주유형 ${primaryNum}번 · ${primaryMeta.name}`;
  const metaItems = [
    tester.age ? `나이 ${tester.age}` : null,
    tester.job ? `직업 ${tester.job}` : null,
    `검사일 ${formatDate(record.createdAt)}`
  ].filter(Boolean);
  document.getElementById('report-meta').innerHTML = metaItems.map(t => `<li>${esc(t)}</li>`).join('');

  // Primary type detail (characteristics + strengths / weaknesses / growth)
  renderTypeDetail(primaryNum, primaryMeta);

  // Top 3
  const sortedList = record.sortedList;
  document.getElementById('top3-container').innerHTML = sortedList.slice(0, 3).map((item, i) => {
    const meta = archetypesMeta[item.type];
    return `
      <div class="top3-card rank-${i + 1}">
        <span class="top3-rank">${i + 1}순위</span>
        <div class="top3-img"><img src="${meta.img}" alt="${meta.name}"></div>
        <div class="top3-name serif">${item.type}번. ${meta.name}</div>
        <div class="top3-score">${item.score}점 <span>(${item.percentage}%)</span></div>
        <div class="top3-keywords">${meta.keywords.join(' · ')}</div>
      </div>`;
  }).join('');

  // All 9 scores
  const rankMap = {};
  sortedList.forEach((e, idx) => { rankMap[e.type] = idx + 1; });
  let allHTML = '';
  for (let i = 1; i <= 9; i++) {
    const meta = archetypesMeta[i];
    const sc = extractScore(scores, i);
    const pct = extractPct(percentages, i, sc);
    const rank = rankMap[i];
    const rankText = rank === 1 ? '🥇 1순위 (주유형)' : rank === 2 ? '🥈 2순위' : rank === 3 ? '🥉 3순위' : `${rank}순위`;
    allHTML += `
      <div class="score-card ${i === primaryNum ? 'dominant' : ''}">
        <div class="score-card-head">
          <span class="score-card-name serif">${i}번. ${meta.name}</span>
          <span class="score-card-rank">${rankText}</span>
        </div>
        <div class="score-card-center">${meta.center}</div>
        <div class="score-card-body">
          <span class="score-card-score">${sc}점</span>
          <span class="score-card-pct">백분위 ${pct}%</span>
        </div>
        <div class="bar-track"><div class="bar-fill" data-w="${Math.min(100, Math.max(0, pct))}" style="background:${meta.color}"></div></div>
      </div>`;
  }
  document.getElementById('all-scores-container').innerHTML = allHTML;

  // Wing
  const wing = record.wing;
  const wingInfo = wingDescriptions[wing.code] || { title: `${wing.code} 유형`, desc: '주유형의 잠재력과 이웃한 날개 유형의 에너지가 결합하여 고유한 성향을 이룹니다.' };
  document.getElementById('wing-container').innerHTML = `
    <div class="wing-code serif">🪽 ${wing.code} · ${wingInfo.title}</div>
    <div class="wing-scores">왼쪽 날개(${wing.leftWingNum}번) ${wing.leftWingScore}점 · 오른쪽 날개(${wing.rightWingNum}번) ${wing.rightWingScore}점</div>
    <p>${wingInfo.desc}</p>`;

  // Triad
  const heart = extractScore(scores, 2) + extractScore(scores, 3) + extractScore(scores, 4);
  const head = extractScore(scores, 5) + extractScore(scores, 6) + extractScore(scores, 7);
  const gut = extractScore(scores, 8) + extractScore(scores, 9) + extractScore(scores, 1);
  const total = (heart + head + gut) || 1;
  const triad = [
    { cls: 'heart', label: '💖 가슴(감정) 중심', types: '2, 3, 4번', score: heart, desc: '관계, 타인의 인정, 감정적 연결과 수치심 조절을 동기로 행동합니다.' },
    { cls: 'head', label: '🧠 머리(사고) 중심', types: '5, 6, 7번', score: head, desc: '지적 탐구, 미래의 안전과 예측, 불안을 줄이기 위한 전략을 추구합니다.' },
    { cls: 'gut', label: '🛡️ 장(본능) 중심', types: '8, 9, 1번', score: gut, desc: '생존과 주도권, 내면의 정의감과 자율성을 지키기 위해 에너지를 씁니다.' }
  ];
  document.getElementById('triad-container').innerHTML = triad.map(t => {
    const pct = Math.round((t.score / total) * 100);
    return `
      <div class="triad-card ${t.cls}">
        <div class="triad-head"><span class="serif">${t.label}</span><span>${t.types}</span></div>
        <div class="triad-score">${t.score}점 <span>(${pct}%)</span></div>
        <div class="bar-track"><div class="bar-fill" data-w="${pct}"></div></div>
        <p>${t.desc}</p>
      </div>`;
  }).join('');

  // Reveal report & animate bars
  reportEl.hidden = false;
  reportEl.style.animation = 'none';
  void reportEl.offsetWidth; // restart entrance animation
  reportEl.style.animation = '';
  requestAnimationFrame(() => {
    reportEl.querySelectorAll('.bar-fill').forEach(el => { el.style.width = el.dataset.w + '%'; });
  });
  renderCharts(scores);
  setTimeout(() => reportEl.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
}

// --- Primary type detail ---
function renderTypeDetail(num, meta) {
  const box = document.getElementById('type-detail-container');
  if (!box) return;
  const d = (typeof typeDetails !== 'undefined') ? typeDetails[num] : null;
  if (!d) { box.innerHTML = ''; return; }
  const f = d.features;
  const list = arr => `<ul class="detail-list">${arr.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`;
  box.innerHTML = `
    <div class="detail-head">
      <p class="detail-name serif">${num}번. ${esc(meta.name)}</p>
      <p class="detail-tagline">${esc(d.tagline)}</p>
      <p class="detail-rift">잃어버린 틈 · <strong>${esc(d.rift)}</strong></p>
    </div>

    <div class="detail-card features">
      <h5 class="detail-title serif">✦ 주요 특징</h5>
      <dl class="feature-list">
        <div><dt>성격</dt><dd>${esc(f.personality)}</dd></div>
        <div><dt>핵심 욕구</dt><dd>${esc(f.motivation)}</dd></div>
        <div><dt>두려움</dt><dd>${esc(f.fear)}</dd></div>
        <div><dt>행동 패턴</dt><dd>${esc(f.pattern)}</dd></div>
        <div><dt>키워드</dt><dd>${f.keywords.map(k => `<span class="kw">${esc(k)}</span>`).join('')}</dd></div>
      </dl>
    </div>

    <div class="detail-trio">
      <div class="detail-card strengths">
        <h5 class="detail-title serif">💪 강점</h5>
        ${list(d.strengths)}
      </div>
      <div class="detail-card weaknesses">
        <h5 class="detail-title serif">⚠️ 약점</h5>
        ${list(d.weaknesses)}
      </div>
      <div class="detail-card growth">
        <h5 class="detail-title serif">🌱 보완할 방향</h5>
        ${list(d.growth)}
      </div>
    </div>`;
}

// --- Charts ---
function renderCharts(scores) {
  if (typeof Chart === 'undefined') return;
  Chart.defaults.font.family = "'Pretendard', -apple-system, 'Apple SD Gothic Neo', sans-serif";
  const labels = ['1번 시계공', '2번 큐피드', '3번 달리는소녀', '4번 거울수집가', '5번 방랑자', '6번 예언자', '7번 광대', '8번 기사', '9번 거인'];
  const data = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => extractScore(scores, i));
  const colors = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => archetypesMeta[i].color);
  const gridColor = 'rgba(167, 139, 250, 0.14)';
  const tickColor = '#b7bfe6';

  try {
    const bar = document.getElementById('scoresBarChart');
    if (bar) {
      if (barChartInstance) barChartInstance.destroy();
      barChartInstance = new Chart(bar, {
        type: 'bar',
        data: {
          labels: ['1번', '2번', '3번', '4번', '5번', '6번', '7번', '8번', '9번'],
          datasets: [{ label: '유형별 점수', data, backgroundColor: colors.map(c => c + 'cc'), borderColor: colors, borderWidth: 1.5, borderRadius: 8 }]
        },
        options: {
          responsive: true, maintainAspectRatio: false,
          scales: {
            y: { beginAtZero: true, grid: { color: gridColor }, ticks: { color: tickColor } },
            x: { grid: { display: false }, ticks: { color: '#eef0ff' } }
          },
          plugins: {
            legend: { display: false },
            tooltip: { callbacks: { title: items => labels[items[0].dataIndex], label: item => `점수: ${item.raw}점` } }
          }
        }
      });
    }

    const radar = document.getElementById('triadRadarChart');
    if (radar) {
      if (radarChartInstance) radarChartInstance.destroy();
      radarChartInstance = new Chart(radar, {
        type: 'radar',
        data: {
          labels: ['1.시계공', '2.큐피드', '3.소녀', '4.거울', '5.방랑자', '6.예언자', '7.광대', '8.기사', '9.거인'],
          datasets: [{
            label: '유형별 다면 분포', data,
            backgroundColor: 'rgba(124, 92, 255, 0.28)', borderColor: '#a78bfa', borderWidth: 2,
            pointBackgroundColor: '#60a5fa', pointBorderColor: '#fff', pointHoverRadius: 5
          }]
        },
        options: {
          responsive: true, maintainAspectRatio: false,
          scales: {
            r: {
              angleLines: { color: gridColor }, grid: { color: gridColor },
              pointLabels: { color: '#eef0ff', font: { size: 12 } },
              ticks: { backdropColor: 'transparent', color: '#7d87b8', showLabelBackdrop: false }
            }
          },
          plugins: { legend: { display: false } }
        }
      });
    }
  } catch (err) {
    console.warn('Chart rendering error:', err);
  }
}

// --- Scroll storytelling ---
function setupScrollEffects() {
  // Stagger index from data-delay
  document.querySelectorAll('.reveal').forEach(el => {
    if (el.dataset.delay) el.style.setProperty('--i', el.dataset.delay);
  });

  // Steps 1 → 5 light up in order
  document.querySelectorAll('#steps-visual .step-glow').forEach((el, i) => el.style.setProperty('--s', i));
  document.querySelectorAll('#steps-visual .step-mark').forEach((el, i) => el.style.setProperty('--s', i));

  const animated = document.querySelectorAll('.reveal, .link-cards');

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !('IntersectionObserver' in window)) {
    animated.forEach(el => el.classList.add('in'));
  } else {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.18, rootMargin: '0px 0px -8% 0px' });
    animated.forEach(el => io.observe(el));
  }

  // Active chapter in nav
  const navLinks = document.querySelectorAll('.chapter-nav a');
  if ('IntersectionObserver' in window) {
    const chapterIO = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(a => a.classList.toggle('active', a.dataset.chapter === entry.target.id));
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('section.chapter').forEach(s => chapterIO.observe(s));
  }

  // Topbar background
  const topbar = document.getElementById('topbar');
  let ticking = false;
  const onScroll = () => {
    topbar.classList.toggle('scrolled', window.scrollY > 40);
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();
}

// --- Poster lightbox (QR click) ---
function setupPosterLightbox() {
  const box = document.getElementById('poster-lightbox');
  const openBtn = document.getElementById('btn-open-poster');
  const closeBtn = document.getElementById('poster-close');
  if (!box || !openBtn) return;
  const open = () => { box.hidden = false; document.body.style.overflow = 'hidden'; closeBtn.focus(); };
  const close = () => { box.hidden = true; document.body.style.overflow = ''; openBtn.focus({ preventScroll: true }); };
  openBtn.addEventListener('click', open);
  closeBtn.addEventListener('click', close);
  box.addEventListener('click', e => { if (e.target === box) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !box.hidden) close(); });
}

function createStars() {
  const container = document.getElementById('stars');
  if (!container) return;
  const count = window.innerWidth < 600 ? 50 : 110;
  const frag = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const s = document.createElement('span');
    s.className = 'star';
    s.style.left = `${Math.random() * 100}%`;
    s.style.top = `${Math.random() * 100}%`;
    const size = Math.random() < 0.15 ? 3 : 2;
    s.style.width = s.style.height = `${size}px`;
    s.style.setProperty('--d', `${3 + Math.random() * 5}s`);
    s.style.setProperty('--delay', `${Math.random() * 6}s`);
    s.style.setProperty('--o', `${0.3 + Math.random() * 0.6}`);
    frag.appendChild(s);
  }
  container.appendChild(frag);
}

// --- Init ---
document.addEventListener('DOMContentLoaded', () => {
  createStars();
  setupScrollEffects();
  setupPosterLightbox();

  let debounce;
  searchInput.addEventListener('input', () => {
    clearTimeout(debounce);
    debounce = setTimeout(renderSearchResults, 120);
  });
  searchInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      const first = searchResults.querySelector('.result-item');
      if (first) first.click();
    }
  });

  document.getElementById('btn-print-report').addEventListener('click', () => window.print());
  document.getElementById('btn-close-report').addEventListener('click', () => {
    reportEl.hidden = true;
    activeRecordId = null;
    searchInput.value = '';
    renderSearchResults();
    document.getElementById('result').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => searchInput.focus({ preventScroll: true }), 500);
  });

  initSupabase();
  loadAllRecords();
  setInterval(loadAllRecords, 15000);
});
