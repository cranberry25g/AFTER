# AFTER — GitHub Pages

AFTER 세계관 공식 사이트 템플릿입니다. HTML/CSS/JavaScript만으로 동작하며 별도 빌드 과정이나 서버가 필요하지 않습니다.

## GitHub Pages 배포

1. GitHub에서 새 저장소(repository)를 만듭니다.
2. 이 폴더 안의 `index.html`, `assets/`, `README.md`를 저장소 최상위(root)에 업로드합니다.
3. 저장소의 **Settings → Pages**로 이동합니다.
4. **Build and deployment**에서 `Deploy from a branch`를 선택합니다.
5. Branch는 `main`, 폴더는 `/ (root)`를 선택하고 Save를 누릅니다.
6. 잠시 기다리면 Pages 주소가 생성됩니다.

## 캐릭터 추가하기

`assets/js/members.js`의 `window.AFTER_MEMBERS` 배열에 아래 형식의 객체를 추가하세요.

```js
{
  id: "character-unique-id",
  name: "캐릭터 이름",
  age: "27",
  role: "카드에 표시될 짧은 소개",
  bio: "카드를 눌렀을 때 표시될 상세 소개",
  purpose: "원나잇 / FWB / 연애 등",
  tag: "MEMBER"
}
```

`id`는 캐릭터마다 고유하게 작성하세요. 검색은 이름, 소개, 상세 설명, 이용 목적, 태그를 대상으로 동작합니다.

## 수정 위치

- `index.html`: 페이지 문구와 섹션 구성
- `assets/css/style.css`: 색상, 레이아웃, 반응형 디자인
- `assets/js/members.js`: 캐릭터 데이터
- `assets/js/main.js`: 검색, 필터, 프로필 팝업 동작

## 참고

- 웹폰트는 Google Fonts를 사용하므로 온라인 연결이 필요합니다.
- 본 사이트는 AFTER AI 채팅 세계관을 위한 가상의 서비스 소개 페이지이며 실제 데이팅 서비스가 아닙니다.
