/* 공지 목록: 공지 게시판(board)과 결제자 안내 페이지(새 공지 팝업)가 함께 써요.
   새 공지를 추가하면 결제자 안내 페이지에서 '새 공지가 있어요' 팝업이 떠요.
   alert: true 는 꼭 확인해야 하는 공지(빨간 테두리로 강조, 맨 위 고정). */
var NOTICES = [
  /* until: 마감일. 마감일 다음 날이 되면 자동으로 '지난 공지'로 옮겨져요. 마감일이 없으면 status로 정해요. */
  { date: '2026-12-17', until: '2026-12-24', tag: '다시보기', must: true, status: 'open', title: '학습 자료 & 합동라이브 다시보기 · 이유식 라방 앨리노트, 합동라이브 3편', body: 'n-1217' },
  { date: '2026-12-14', until: '2026-12-20', tag: '안내', must: true, status: 'open', title: '12월 3주차 공지 · 챕터 3, AI 특강, 팬딩 특강, 슬라이도 마감, 만족도 조사', body: 'n-1214' },
  { date: '2026-12-14', tag: '안내', must: true, status: 'open', title: 'GPT 봇 사용 중지 안내 · 루틴봇은 OCMD.KR AI 마켓에서', body: 'n-bot' },
  /* 12/11 슬라이도 공지는 12월 3주차 공지로 합쳐서 지난 공지로 옮겼어요 */
  { date: '2026-12-11', tag: '안내', must: true, status: 'done', title: '다음 주 슬라이도 3개 · 12/15 챕터 3, 12/16 AI 특강(추가), 12/17 멘탈강의', body: 'n-1211' },
  { date: '2026-12-09', tag: '필수 확인', must: true, alert: true, status: 'open', title: '⚠️ 줌 입장 이름 변경 필수 안내 · 조 / 이름 / 닉네임', body: 'n-1209' },
  { date: '2026-12-07', until: '2026-12-13', tag: '안내', must: true, status: 'open', title: '12월 2주차 공지 · 숙제 제출, 챕터 2, 특강 슬라이도, 만족도 조사', body: 'n-1207' },
  { date: '2026-12-04', until: '2026-12-07', tag: '숙제', must: true, status: 'open', title: '1주차 숙제 · 은환매직 1편 올리고 제출하는 방법', body: 'n-1204' },
  { date: '2026-11-30', until: '2026-12-06', tag: '안내', must: true, status: 'open', title: '12월 1주차 공지 · 수업 링크, 다시보기, 설문·이벤트, CC방 안내', body: 'n-1201' },
  { date: '2026-11-26', tag: '다시보기', must: true, status: 'done', title: '11/26 AI 특강 보는 방법 (11/27 오전 11시 업로드)', body: 'n-1126' },
  { date: '2026-11-24', until: '2026-11-26', tag: '준비', must: true, status: 'done', title: 'AI 특강 전까지 AI 도구 4가지 설치해 주세요', body: 'n-install' },
  { date: '2026-11-17', tag: '다시보기', must: true, status: 'done', title: '11/17 즉문즉답 Q&A 세션 보는 방법', body: 'n-1117' },
  { date: '2026-11-17', until: '2026-11-22', tag: '설문', must: true, status: 'done', title: 'AI 특강 사전 설문에 참여해 주세요', body: 'n-ai' },
  { date: '2026-11-13', until: '2026-11-19', tag: '설문', must: true, status: 'done', title: '11/28 킥오프 참석 여부를 알려 주세요', body: 'n-kick' },
  { date: '2026-11-13', tag: '준비', must: true, status: 'done', title: '[퍼실·추가 결제자] 팬딩 가입 + 시작 설문지 두 가지', body: 'n-1113' },
  { date: '2026-11-12', until: '2026-11-27', tag: '준비', status: 'done', title: '킥오프 전까지 할 일 · 혜택강의 듣는 순서', body: 'n-1112' },
  { date: '2026-11-06', tag: '강의', status: 'done', title: '프리미엄 클래스 3기 강의 안내', body: 'n-1106' },
  { until: '2026-11-08', tag: '준비', status: 'done', title: '결제 후 해야 하는 2가지', body: 'n-1108' }
];
function noticeStatus(n){
  if (n.until){ var e = new Date(n.until + 'T00:00:00+09:00'); e.setDate(e.getDate() + 1); if (new Date() >= e) return 'done'; }
  return n.status;
}
/* 확인한 공지 기록 (이 브라우저에만 저장돼요) */
var SEEN_KEY = 'ocmd3-seen-notices';
function seenNotices(){ try { return JSON.parse(localStorage.getItem(SEEN_KEY) || '[]'); } catch(e){ return []; } }
function markNoticesSeen(ids){ try { var s = seenNotices(); ids.forEach(function(id){ if (s.indexOf(id) < 0) s.push(id); }); localStorage.setItem(SEEN_KEY, JSON.stringify(s)); } catch(e){} }
function openNotices(){
  return NOTICES.filter(function(n){ return n.body && noticeStatus(n) === 'open'; })
    .sort(function(a,b){ return (b.alert?1:0) - (a.alert?1:0) || (b.date||'').localeCompare(a.date||''); });
}
