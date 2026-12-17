/* 프클 3기 일정 — 공지 게시판(/board)과 결제자 안내(/)가 함께 읽어요.
   url을 넣으면 그 주에 두 페이지에 수업 바로가기 버튼이 떠요. */
var EVENTS = [
  { d: '2026-11-03', type: 'x', star: true, title: '무료특강 1일차', meta: '밤 8:30~10시 (예정)' },
  { d: '2026-11-04', type: 'x', title: '무료특강 2일차', meta: '밤 8:30~10시 (예정)' },
  { d: '2026-11-05', type: 'x', title: '무료특강 3일차', meta: '밤 8:30~10시 (예정)' },
  { d: '2026-11-06', type: 'x', title: '무료특강 4일차', meta: '밤 8:30~10시 (예정)' },
  { d: '2026-11-08', type: 'p', star: true, title: '시작 설문지(사전 설문지) 마감', meta: '설문 제출을 꼭 확인해 주세요' },
  { d: '2026-11-10', type: 'p', title: '혜택강의 오픈', meta: '팬딩에서 볼 수 있어요' },
  { d: '2026-11-12', type: 'p', star: true, title: 'CC방 참여요청 마감', meta: '수강생 전체 단톡방 · ‘참여요청’ 버튼까지 눌러 주세요' },
  { d: '2026-11-12', type: 'f', title: '특강 — 지금 내 자리 찾기', meta: '팬딩 · 밤 9시' },
  { d: '2026-11-13', type: 'p', title: 'CC방 입장 시작', meta: '오후 2시부터 관리자가 순서대로 승인해요' },
  { d: '2026-11-17', type: 'f', star: true, title: '즉문즉답 Q&A 세션', meta: '팬딩 · 밤 9시 · 다시보기 11/18 오전 11시' },
  { d: '2026-11-18', type: 'p', title: '조 발표 · 조별 단톡방 오픈', meta: '완료' },
  { d: '2026-11-19', type: 'p', star: true, title: '킥오프 참석 여부 마감', meta: '밤 12시까지 · 오시는 분도, 못 오시는 분도 알려 주세요' },
  { d: '2026-11-22', type: 'p', star: true, title: 'AI 특강 사전 설문 마감', meta: '약 2분 · 고민을 모아 특강에서 함께 풀어요' },
  { d: '2026-11-26', type: 'f', title: 'AI 특강', meta: '팬딩 · 밤 9시 · 다시보기 11/27 오전 11시', url: 'https://fanding.kr/@ocmd_membership/course/1225/7645/', cta: '특강 들어가기' },
  { d: '2026-11-27', type: 'p', title: '입장 QR 문자 발송', meta: '참석하시는 분께 설문에 적은 번호로 보내 드려요' },
  { d: '2026-11-28', type: 'p', star: true, title: '3기 오프라인 킥오프', meta: '스카이아트홀 · 오후 1시~5시 (12시부터 입장)' },
  { d: '2026-12-01', type: 'p', star: true, title: '본강의 1 — 수익화 목표 설정 & 오리지널 코드 진단', meta: '온라인 · 밤 9시', url: 'https://fanding.kr/@ocmd_membership/course/1225/7685/', cta: '챕터 1 강의실 가기' },
  { d: '2026-12-03', type: 'f', title: '특강', meta: '팬딩 · 밤 9시', url: 'https://fanding.kr/@ocmd_membership/course/1225/7715/', cta: '12/3 특강 들어가기' },
  { d: '2026-12-07', type: 'p', star: true, short: '1주차 숙제 제출', title: '1주차 숙제(은환매직) 제출 마감', meta: '밤 12시까지 · 카페 글 주소로 제출', url: 'https://tally.so/r/7X2b9P', cta: '은환매직 제출하기' },
  { d: '2026-12-08', type: 'p', title: '본강의 2 — 수익 모델 & 내 타깃 정의', meta: '온라인 · 밤 9시', url: 'https://fanding.kr/@ocmd_membership/course/1225/7686/', cta: '챕터 2 강의실 가기' },
  { d: '2026-12-10', type: 'f', title: '특강 — 잘 버는 선배들의 공통점 Case Study', meta: '팬딩 · 밤 9시', url: 'https://fanding.kr/@ocmd_membership/course/1225/7728/', cta: '12/10 특강 들어가기' },
  { d: '2026-12-11', type: 'p', short: '다음 주 슬라이도 오픈', title: '다음 주 슬라이도 오픈', meta: '오후 2시 · 챕터 3, 12/16 AI 특강, 12/17 멘탈강의' },
  { d: '2026-12-13', type: 'p', short: '챕터 2 만족도 조사 마감', title: '챕터 2 만족도 조사 마감', meta: '설문지는 12/8 강의 후 안내' },
  { d: '2026-12-14', type: 'p', star: true, short: '2주차 숙제 제출', title: '2주차 숙제(은환매직) 제출 마감', meta: '밤 12시까지 · 카페 글 주소를 ocmd.kr에 제출', url: 'https://ocmd.kr/homework/b39aca5f-7d63-49ac-843c-5474bc965d6b?from=lecture', cta: '숙제 제출하기' },
  { d: '2026-12-15', type: 'p', title: '본강의 3 — 타깃 & 콘텐츠 전략 설계', meta: '온라인 · 밤 9시', url: 'https://fanding.kr/@ocmd_membership/course/1225/7687/', cta: '챕터 3 강의실 가기' },
  { d: '2026-12-16', type: 'f', short: 'AI 특강', title: 'AICC님의 AI 특강', meta: '팬딩 · 밤 9시', url: 'https://fanding.kr/@ocmd_membership/course/1225/7788/', cta: '12/16 AI 특강 들어가기' },
  { d: '2026-12-17', type: 'f', title: '멘탈강의 1회차', meta: '팬딩 · 밤 9시', url: 'https://fanding.kr/@ocmd_membership/course/1225/7730/', cta: '12/17 특강 들어가기' },
  { d: '2026-12-18', type: 'p', short: '다음 주 슬라이도 오픈', title: '다음 주 슬라이도 오픈', meta: '오후 2시 · 챕터 4, 팬딩 특강' },
  { d: '2026-12-20', type: 'p', short: '챕터 3 만족도 조사 마감', title: '챕터 3 만족도 조사 마감', meta: '설문지는 12/15 강의 후 안내' },
  { d: '2026-12-21', type: 'p', star: true, short: '3주차 숙제 제출', title: '3주차 숙제(은환매직) 제출 마감', meta: '밤 12시까지 · 카페 글 주소를 ocmd.kr에 제출', url: 'https://ocmd.kr/homework/14b2ef99-700f-490c-984f-42e7848c8630?from=lecture', cta: '숙제 제출하기' },
  { d: '2026-12-22', type: 'p', title: '본강의 4 — 시장 트렌드 & 경쟁사 분석', meta: '온라인 · 밤 9시', url: 'https://fanding.kr/@ocmd_membership/course/1225/7688/', cta: '챕터 4 강의실 가기' },
  { d: '2026-12-29', type: 'f', title: '12월 수강생 합동라이브', meta: '팬딩 · 밤 9시', url: 'https://fanding.kr/@ocmd_membership/course/1225/7767/', cta: '합동라이브 들어가기' },
  { d: '2027-01-05', type: 'p', title: '본강의 5 — 전환 구조 설계 (지갑 여는 구조)', meta: '온라인 · 밤 9시', url: 'https://fanding.kr/@ocmd_membership/course/1225/7689/', cta: '챕터 5 강의실 가기' },
  { d: '2027-01-07', type: 'f', title: '특강', meta: '팬딩 · 밤 9시', url: 'https://fanding.kr/@ocmd_membership/course/1225/7731/', cta: '1/7 특강 들어가기' },
  { d: '2027-01-12', type: 'p', title: '본강의 6 — 고객 경험 설계', meta: '온라인 · 밤 9시', url: 'https://fanding.kr/@ocmd_membership/course/1225/7690/', cta: '챕터 6 강의실 가기' },
  { d: '2027-01-14', type: 'f', title: '멘탈강의 2회차', meta: '팬딩 · 밤 9시', url: 'https://fanding.kr/@ocmd_membership/course/1225/7732/', cta: '1/14 특강 들어가기' },
  { d: '2027-01-19', type: 'p', title: '본강의 7 — AI 활용, 콘텐츠 피드백', meta: '온라인 · 밤 9시', url: 'https://fanding.kr/@ocmd_membership/course/1225/7691/', cta: '챕터 7 강의실 가기' },
  { d: '2027-01-21', type: 'f', title: '특강', meta: '팬딩 · 밤 9시', url: 'https://fanding.kr/@ocmd_membership/course/1225/7733/', cta: '1/21 특강 들어가기' },
  { d: '2027-01-26', type: 'p', star: true, title: '본강의 8 — 브랜딩, Q&A', meta: '온라인 · 밤 9시 · 마지막 본강의', url: 'https://fanding.kr/@ocmd_membership/course/1225/7692/', cta: '챕터 8 강의실 가기' },
  { d: '2027-01-28', type: 'f', title: '1월 수강생 합동라이브', meta: '팬딩 · 밤 9시', url: 'https://fanding.kr/@ocmd_membership/course/1225/7768/', cta: '합동라이브 들어가기' },
  { d: '2027-02-04', type: 'f', title: '3기 Wrap Up 1회차', meta: '팬딩 · 밤 9시', url: 'https://fanding.kr/@ocmd_membership/course/1225/7734/', cta: 'Wrap Up 1회차 들어가기' },
  { d: '2027-02-11', type: 'f', title: '3기 Wrap Up 2회차', meta: '팬딩 · 밤 9시', url: 'https://fanding.kr/@ocmd_membership/course/1225/7735/', cta: 'Wrap Up 2회차 들어가기' },
  { d: '2027-02-18', type: 'f', title: '3기 Wrap Up 3회차', meta: '팬딩 · 밤 9시', url: 'https://fanding.kr/@ocmd_membership/course/1225/7736/', cta: 'Wrap Up 3회차 들어가기' },
  { d: '2027-02-25', type: 'f', title: '2월 수강생 합동라이브', meta: '팬딩 · 밤 9시', url: 'https://fanding.kr/@ocmd_membership/course/1225/7769/', cta: '합동라이브 들어가기' },
  { d: '2027-02-27', type: 'p', star: true, title: '100일 종강 기념 오프라인 모임', meta: '장소와 시간은 추후 안내' }
];

/* 슬라이도(질문함) 마감: 수업 이틀 전 밤 12시 (본강의 화 → 일요일, 팬딩 특강 목 → 화요일).
   다른 날로 바꾸려면 그 일정에 ask: { until: 'YYYY-MM-DD' }, 슬라이도가 없으면 noAsk: true 를 넣어요.
   슬라이도 링크는 외부 유출 위험이 있어 이 페이지에 직접 넣지 않아요. 수업 url(강의실)이 있으면 '강의실에서 질문 남기기' 버튼이 생겨요. */
function askDeadline(e){
  if (e.noAsk || !(e.type === 'p' || e.type === 'f') || !/밤 9시/.test(e.meta || '')) return null;
  var src = (e.ask && e.ask.until) || e.d, p = src.split('-');
  var d = new Date(+p[0], +p[1] - 1, +p[2]);
  if (!(e.ask && e.ask.until)) d.setDate(d.getDate() - 2);
  return d;
}
function askOpen(e){
  /* 슬라이도 오픈: 수업 주의 직전 금요일 오후 2시. 다른 시각이면 ask: { open: 'YYYY-MM-DDTHH:MM' } */
  if (e.ask && e.ask.open) return new Date(e.ask.open + ':00+09:00');
  var p = e.d.split('-'), d = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2]));
  d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7) - 3);
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), 5, 0)); /* 한국 시간 오후 2시 */
}
function askLine(e, today){
  var d = askDeadline(e); if (!d) return '';
  var W = ['일','월','화','수','목','금','토'];
  function md(x){ return (x.getMonth() + 1) + '/' + x.getDate() + '(' + W[x.getDay()] + ')'; }
  if (today > d) return '<div class="askl closed"><span>슬라이도가 마감되었습니다.</span></div>';
  var o = askOpen(e);
  if (new Date() < o){
    var k = new Date(o.getTime() + 9 * 3600000), h = k.getUTCHours(), od = (k.getUTCMonth() + 1) + '/' + k.getUTCDate() + '(' + W[k.getUTCDay()] + ')';
    return '<div class="askl soon"><span>슬라이도 오픈 ' + od + ' ' + (h < 12 ? '오전 ' : '오후 ') + ((h + 11) % 12 + 1) + '시</span></div>';
  }
  var label = +today === +d ? '오늘 자정 슬라이도 마감' : '슬라이도 마감 ' + md(d) + ' 자정';
  return '<div class="askl"><span>' + label + '</span>' + (e.url ? '<a href="' + e.url + '" target="_blank" rel="noopener">강의실에서 질문 남기기 ↗</a>' : '') + '</div>';
}

/* 오늘 날짜를 한국 시간 기준으로 (해외에서 열어도 일정·마감이 한국 날짜에 맞게) */
function kstToday(){ var k = new Date(Date.now() + 9 * 3600000); return new Date(k.getUTCFullYear(), k.getUTCMonth(), k.getUTCDate()); }

/* '이번 주 일정' 카드 — 공지 게시판과 결제자 안내 페이지가 함께 써요.
   한 일정당 한 줄(날짜 · 할 일 · 버튼), 지난 일정은 회색으로 '완료'·'마감'. 슬라이도는 열려 있는 동안 마감일에 한 줄로 보여요.
   이번 주 일정이 모두 지나면(nextIfDone) 다음 주 일정을 보여 줘요. */
function weekShortName(e){
  if (e.short) return e.short;
  var m = e.title.match(/^본강의 (\d)/); if (m) return '챕터 ' + m[1] + ' 수업';
  if (/합동라이브/.test(e.title)) return '합동라이브';
  if (/멘탈강의/.test(e.title)) return e.title.replace(/.*(멘탈강의 \d회차).*/, '$1');
  if (/Wrap Up/.test(e.title)) return e.title.replace(/.*(Wrap Up \d회차).*/, '$1');
  if (e.type === 'f') return '팬딩 특강';
  return e.title;
}
function weekRows(from, to, today){
  function kd(iso){ var p = iso.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function timeOf(e){ var m = (e.meta || '').match(/(밤 \d+시|오후 \d+시|오전 \d+시)/); return m ? (m[1] === '밤 12시' ? '자정까지' : m[1]) : ''; }
  var now = new Date(), rows = [];
  EVENTS.forEach(function(e){
    var d = kd(e.d);
    if (d >= from && d <= to) rows.push({ d: d, name: weekShortName(e), time: timeOf(e), url: e.url, btn: /마감/.test(e.title) ? '제출' : '입장', past: d < today });
    var dl = askDeadline(e);
    if (dl && dl >= from && dl <= to && now >= askOpen(e))
      rows.push({ d: dl, name: (e.type === 'p' ? weekShortName(e).replace(' 수업', '') : (/AI/.test(e.title) ? 'AI 특강' : /멘탈/.test(e.title) ? '멘탈강의' : '특강')) + ' 슬라이도 마감', time: '자정까지', url: e.url, btn: '질문', past: dl < today });
  });
  return rows.sort(function(a, b){ return a.d - b.d; });
}
function renderWeekCard(el, today, nextIfDone){
  if (!el) return false;
  var W = ['일','월','화','수','목','금','토'];
  var mon = new Date(today); mon.setDate(today.getDate() - ((today.getDay() + 6) % 7));
  var sun = new Date(mon); sun.setDate(mon.getDate() + 6);
  var rows = weekRows(mon, sun, today), label = '이번 주 일정';
  if (nextIfDone && !rows.some(function(r){ return !r.past; })){
    var nm = new Date(mon); nm.setDate(mon.getDate() + 7); var ns = new Date(mon); ns.setDate(mon.getDate() + 13);
    var nr = weekRows(nm, ns, today); if (nr.length){ rows = nr; label = '다음 주 일정'; }
  }
  if (!rows.length) return false;
  /* 같은 날 일정은 날짜를 한 번만 쓰고, 그날 일정끼리 한 묶음으로 보여 줘요 */
  var days = [];
  rows.forEach(function(r){ var last = days[days.length - 1]; if (last && +last.d === +r.d) last.items.push(r); else days.push({ d: r.d, items: [r] }); });
  el.innerHTML = '<div class="wk-l">' + label + '</div>' + days.map(function(g){
    var isToday = +g.d === +today, allPast = g.items.every(function(r){ return r.past; });
    return '<div class="wk-day' + (isToday ? ' today' : '') + (allPast ? ' past' : '') + (g.items.length > 1 ? ' multi' : '') + '"><span class="wk-d">' + (isToday ? '오늘' : (g.d.getMonth() + 1) + '/' + g.d.getDate()) + '<small>' + W[g.d.getDay()] + '</small></span><div class="wk-items">' +
      g.items.map(function(r){
        return '<div class="wk-row' + (r.past ? ' past' : '') + '"><span class="wk-t">' + r.name + (r.time ? '<small>' + r.time + '</small>' : '') + '</span>' +
          (r.past ? '<em>' + (r.btn !== '입장' ? '마감' : '완료') + '</em>' : (r.url ? '<a href="' + r.url + '" target="_blank" rel="noopener">' + r.btn + '</a>' : '<span></span>')) + '</div>';
      }).join('') + '</div></div>';
  }).join('');
  el.hidden = false;
  return true;
}
