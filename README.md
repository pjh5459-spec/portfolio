# 박종현의 반응형 포트폴리오 웹사이트

HTML5, CSS3, 순수 JavaScript(Vanilla JS)만을 사용하여 제작한 개인 반응형 포트폴리오 웹사이트입니다.

## 배포 주소
- **GitHub Pages:** https://pjh5459-spec.github.io/portfolio/

## 주요 기능
- **시맨틱 HTML & 반응형 레이아웃:** 모바일 퍼스트 설계(768px, 1024px 브레이크포인트)와 Flexbox/Grid 레이아웃 적용
- **다크 모드 / 라이트 모드 전환:** CSS 변수(`:root`, `[data-theme="dark"]`)와 `localStorage`를 활용한 테마 전환 및 상태 유지
- **인터랙티브 UI:** 모바일 햄버거 메뉴 토글 및 스크롤 감지 헤더 스타일 변경
- **GitHub API 연동:** `fetch` 및 `async/await`를 이용해 실제 GitHub 저장소 목록을 비동기로 불러와 프로젝트 카드로 자동 렌더링
- **연락처 폼 유효성 검사:** 필수 입력값 검증 및 사용자 피드백 제공

## 기술 스택
- HTML5, CSS3, JavaScript (ES6+)
- Git & GitHub / GitHub Pages