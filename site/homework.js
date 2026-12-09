/* 프클 3기 숙제 제출처 — 결제자 안내(/)와 공지 게시판(/board)이 함께 읽어요.
   제출 방식이 바뀌면(예: 탈리 → ocmd.kr, 2주차부터) 아래 url과 문구만 바꾸면 두 페이지가 같이 바뀌어요. */
var HOMEWORK = {
  url: 'https://ocmd.kr/homework/b39aca5f-7d63-49ac-843c-5474bc965d6b?from=lecture',
  button: 'ocmd.kr에서 숙제 제출하기',
  title: '카페에 글을 올렸다면, ocmd.kr에서 제출해 주세요',
  desc: '2주차부터는 숙제를 학습 사이트 ocmd.kr에서 제출해요. 카페에 올린 글의 주소를 복사해서, ocmd.kr의 「2강 숙제」에 붙여 넣고 제출하시면 돼요. 아래 버튼을 누르면 「2강 숙제」 화면으로 바로 가요. 로그인 화면이 먼저 나오면 「카카오로 시작하기」로 로그인한 뒤 버튼을 한 번 더 눌러 주세요. 처음이라면 프클 3기 사전 설문지에 적어 주신 휴대폰 번호로 인증하시면 돼요.',
  sticky: '카페 글 주소로 제출'
};
(function(){
  function render(){
    var el = document.getElementById('hwfix');
    if (!el) return;
    el.innerHTML = '<p class="hwfix-k">📮 숙제 제출처 · 매주 여기서 제출해요</p>' +
      '<p class="hwfix-t">' + HOMEWORK.title + '</p>' +
      '<p class="hwfix-d">' + HOMEWORK.desc + '</p>' +
      '<a class="hwfix-btn cta" href="' + HOMEWORK.url + '" target="_blank" rel="noopener">' + HOMEWORK.button + ' ↗</a>';
    el.hidden = false;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render); else render();
})();
