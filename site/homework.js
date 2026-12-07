/* 프클 3기 숙제 제출처 — 결제자 안내(/)와 공지 게시판(/board)이 함께 읽어요.
   제출 방식이 바뀌면(예: 탈리 → 플랫폼) 아래 url과 문구만 바꾸면 두 페이지가 같이 바뀌어요. */
var HOMEWORK = {
  url: 'https://tally.so/r/7X2b9P',
  button: '은환매직 제출하기',
  title: '은환매직을 카페에 올렸다면, 여기서 제출해 주세요',
  desc: '프클 3기 숙제는 매주 은환매직 1편이에요. 카페에 올린 은환매직 글의 주소를 복사해서 아래 버튼으로 제출해 주세요. 제출하는 곳은 매주 같아요. 바뀌게 되면 이 자리의 버튼도 함께 바꿔 둘게요.',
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
