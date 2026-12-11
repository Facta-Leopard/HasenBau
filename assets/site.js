/* HasenBau 사이트 설정. kit.js보다 먼저 불러옴 */
window.SITE = {
  id: 'hasenbau',
  name: 'HasenBau',
  defaultLang: 'ko',
  langs: [['ko', '한국어'], ['en', 'English']],
  logo: { light: 'assets/img/icon-64.webp' },
  nav: [
    { k: 'support', href: 'support.html', label: { ko: '지원', en: 'Support' } },
    { k: 'privacy', href: 'privacy.html', label: { ko: '개인정보 처리방침', en: 'Privacy' } }
  ],
  cta: { href: 'https://apps.apple.com/us/app/hasenbau/id6818912190', label: { ko: 'App Store', en: 'App Store' } },
  titles: {
    home: { ko: 'HasenBau — 건축구조 원리학습', en: 'HasenBau — Structural engineering, from the foundations' },
    support: { ko: 'HasenBau 지원', en: 'HasenBau Support' },
    privacy: { ko: 'HasenBau 개인정보 처리방침', en: 'HasenBau Privacy Policy' },
    notfound: { ko: '페이지를 찾을 수 없습니다 — HasenBau', en: 'Page not found — HasenBau' }
  },
  descriptions: {
    home: { ko: '기출문제에서 놓친 기초를 찾고 대한민국의 건축구조를 수학적으로 이해하는 iPad 학습 앱.', en: 'An iPad study app for the mathematical foundations of structural engineering in Korea.' },
    support: { ko: 'HasenBau 사용, 학습 자료 오류, 개인정보 문의 안내.', en: 'Help with HasenBau, study material issues and privacy questions.' },
    privacy: { ko: 'HasenBau의 기기 내 학습 자료, 권한, 광고와 개인정보 선택에 관한 처리방침.', en: 'How HasenBau handles on-device study data, permissions, advertising and privacy choices.' }
  },
  foot: {
    links: [
      { href: 'index.html', label: { ko: '홈', en: 'Home' } },
      { href: 'support.html', label: { ko: '지원', en: 'Support' } },
      { href: 'privacy.html', label: { ko: '개인정보 처리방침', en: 'Privacy Policy' } },
      { href: 'mailto:shteosis@gmail.com?subject=HasenBau', label: { ko: '문의', en: 'Contact' } },
      { href: 'https://facta-leopard.github.io/app-ads.txt', label: { ko: 'app-ads.txt', en: 'app-ads.txt' } }
    ],
    notes: [{ ko: 'Apple, Apple 로고, iPad, App Store는 Apple Inc.의 상표입니다.', en: 'Apple, the Apple logo, iPad and App Store are trademarks of Apple Inc.' }],
    copy: '© 2026 Facta-Leopard'
  }
};

/* 예전 주소의 앵커(#contact, #advertising 등)를 지금 언어의 같은 구역으로 이어 줌.
   App Store Connect의 Privacy Choices URL(privacy.html#contact)이 계속 맞는 곳을 열게 함 */
(function () {
  var MAP = { local: 'device', permissions: 'device', deletion: 'retention', services: 'third', advertising: 'ads', website: 'third', contact: 'contact', updates: 'changes', main: 'top' };
  window.addEventListener('load', function () {
    var h = decodeURIComponent((location.hash || '').slice(1));
    if (!h || document.getElementById(h) || !window.LG) return;
    // 개인정보 처리방침의 예전 #contact(문의와 권리)는 권리 행사 구역으로
    if (h === 'contact' && document.body.dataset.page === 'privacy') h = 'rights';
    var el = document.getElementById((MAP[h] || h) + '-' + window.LG.lang);
    if (el) el.scrollIntoView();
  });
})();
