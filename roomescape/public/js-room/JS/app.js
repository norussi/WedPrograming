/*
 * JavaScript 동아리방 방탈출 (입문자용)
 *
 * [채점 방식]
 * 입력한 코드는 이 페이지에서 eval()로 실행하지 않습니다.
 * 대신 sandbox iframe(allow-scripts만 허용, 부모 페이지와 분리된 origin) 안에서 실행하고,
 * 코드가 만들어 낸 "결과 DOM"을 mission.check()로 검사합니다.
 * 그래서 어떤 방법으로 고쳐도(인자 추가, 순서 변경, 함수 수정 등) 결과만 맞으면 정답입니다.
 */

/* =====================================================================
 * ★ 미션 1을 풀면 나타나는 사진을 여기서 직접 지정하세요 ★
 *  - src    : 사진 파일 경로(index.html 기준) 또는 https:// 주소
 *             예) "assets/club1.jpg"  /  "https://example.com/photo.jpg"
 *  - caption: 사진 아래에 보일 설명
 *  - emoji  : 사진 파일을 못 찾을 때 대신 보일 아이콘
 *  개수는 1~8개까지 자유롭게 바꿀 수 있습니다. (미션 1 문제·정답도 자동으로 맞춰집니다)
 * ===================================================================== */
const PHOTOS = [
  { src: "assets/image1.png", caption: "단체 사진", emoji: "🎉" },
  { src: "assets/image2.png", caption: "JS 스터디", emoji: "💻" },
  { src: "assets/image3.png", caption: "동아리 MT", emoji: "🍺" },
  { src: "assets/image4.png", caption: "멘토멘티", emoji: "📚" }
];

/* =====================================================================
 * ★ 배경음악 파일 ★
 *  - 사용할 음악 파일의 경로를 아래 BGM_SRC에 적으세요.   예) const BGM_SRC = "./assets/bgm.mp3";  (index.html 기준 경로)
 *  - 비워 두면("") 음악이 재생되지 않습니다.
 *  - 웹페이지에서는 ⋮ 메뉴 → 배경음악 설정에서 켜기/끄기와 볼륨만 조절할 수 있습니다.
 * ===================================================================== */
const BGM_SRC = "./assets/js_room_BGM.mp3";

/* =====================================================================
 * ★ 메인 화면 연동 ★
 *  ⋮ 메뉴의 "메인 화면" 버튼을 누르면 아래 함수가 실행됩니다.
 *  메인 화면과 연동하는 코드를 이 함수 안에 작성하세요.
 *  예) window.location.href = "../main/index.html";
 * ===================================================================== */
function goToMainScreen() {
  localStorage.setItem("break_elapsed_ms", String(state.secondsElapsed * 1000)); // [통합]
  location.href = "../index.html";
}

/* ---------- 칠판: 미션 순서와 상관없이 섞여 있는 메모 ---------- */
const BOARD_NOTES = [
  { title: "⚖️ === 는 깐깐해", text: "=== 는 값과 '자료형'까지 같아야 true\ntrue === 'true'  →  false  (불리언 vs 문자열)\n1 === '1'  →  false\n따옴표가 붙으면 그건 문자열이다!" },
  { title: "🎯 하나 vs 전부", text: "querySelector('.a')  →  첫 번째 하나만\nquerySelectorAll('.a')  →  전부 (NodeList)\n하나만 가져오면 .length 는 undefined\n반복하려면 All 이 필요하다" },
  { title: "🖱 이벤트 이름", text: "요소.addEventListener('click', 함수)\n이벤트 이름 앞에 on 을 붙이지 않는다!\n'onclick' ✘   'click' ✔\n함수() 처럼 괄호를 붙이면 바로 실행돼 버림" },
  { title: "`백틱` 의 마법", text: "'${이름}'  →  그냥 글자 ${이름}\n`${이름}`  →  변수 값이 쏙!\n${ } 는 백틱(`) 안에서만 동작한다\n(키보드 숫자 1 왼쪽 키)" },
  { title: "🔁 in 과 of", text: "for (const x in 배열)  →  x = '0', '1', '2' (번호)\nfor (const x of 배열)  →  x = 실제 값\n배열 안의 물건을 꺼낼 땐 of!\nundefined 가 찍히면 반복문을 확인" },
  { title: "🔒 var vs let", text: "var 는 반복문 전체가 i 하나를 같이 씀\nlet 은 반복할 때마다 새 i 를 만든다\n나중에 실행되는 함수(setTimeout) 안에서\nvar i 는 이미 끝난 값!" },
  { title: "#️⃣ 아이디로 찾기", text: "getElementById('box')  ← # 없이!\nquerySelector('#box')  ← # 붙여서\n못 찾으면 결과는 null\n→ Cannot set properties of null" },
  { title: "➡️ 화살표 함수", text: "x => x * 2        자동으로 return ✔\nx => { x * 2 }   중괄호면 return 필수!\nreturn 이 없으면 결과는 undefined\nmap 결과가 비어 보이면 의심!" }
];

/* ---------- 책장: 힌트 책 4권 + 관련 없는 책 3권 (순서는 섞여 있음) ---------- */
const BOOKS = [
  {
    title: "DOM 탐험 지도", color: "#2f6fa5",
    text:
      "DOM은 웹페이지를 자바스크립트가 다룰 수 있게 만든 '요소 나무'입니다. 원하는 요소를 먼저 찾아야 글자나 사진을 바꿀 수 있어요.\n\n" +
      "  document.querySelector('.photo')      // 조건에 맞는 첫 번째 요소 하나\n" +
      "  document.querySelectorAll('.photo')   // 맞는 요소 전부 (NodeList)\n" +
      "  document.getElementById('title')      // id로 찾기 — # 을 붙이지 않음!\n\n" +
      "querySelector는 요소 하나를 돌려주기 때문에 .length 가 없습니다(undefined). 여러 개를 반복하려면 querySelectorAll을 써야 하고, 결과는 images[0], images[1] 처럼 0번부터 꺼냅니다.\n\n" +
      "getElementById('#title') 처럼 # 을 붙이면 'id가 #title인 요소'를 찾게 되어 결과가 null 입니다. null에 .textContent 를 넣으려 하면\n  TypeError: Cannot set properties of null\n오류가 납니다. 이 오류가 보이면 요소를 찾는 줄부터 확인하세요."
  },
  { title: "CSS 레이아웃 사전", color: "#3b6ea5", text:
      "웹페이지의 모양을 꾸미는 언어가 CSS입니다. 글자 크기와 색, 여백, 배경처럼 눈에 보이는 것을 다룹니다.\n\n화면을 배치할 때는 flex와 grid를 많이 씁니다. flex는 가로 또는 세로로 한 줄로 늘어놓을 때, grid는 바둑판처럼 행과 열로 나눌 때 편합니다. display: flex; 한 줄만 적으면 자식 요소들이 나란히 서고, justify-content로 간격을, align-items로 세로 정렬을 정합니다.\n\n반응형 디자인은 화면 크기에 따라 모양이 바뀌게 하는 기법입니다. @media (max-width: 600px) { … } 처럼 조건을 걸어 모바일에서만 다른 규칙을 적용할 수 있습니다.\n\n마지막 장에서는 색 대비와 글자 크기를 정해 읽기 편한 페이지를 만드는 요령을 소개합니다." },
  {
    title: "JS의 별난 습관", color: "#6b3ba5",
    text:
      "자바스크립트에는 처음 배우는 사람을 당황하게 하는 습관이 몇 가지 있습니다.\n\n" +
      "① var 와 let\n" +
      "  for (var i = 0; i < 3; i++) setTimeout(() => console.log(i), 0);  // 3, 3, 3\n" +
      "  for (let i = 0; i < 3; i++) setTimeout(() => console.log(i), 0);  // 0, 1, 2\n" +
      "var 로 만든 i는 반복문 전체에서 하나뿐이라, 나중에 실행되는 함수가 i를 볼 때는 이미 반복이 끝난 마지막 값입니다. let 은 반복할 때마다 새 i를 만들어 그 순간의 값을 기억합니다. 그래서 images[i] 가 undefined 가 되는 일이 생기죠.\n\n" +
      "② 따옴표와 백틱\n" +
      "  const name = 'JS';\n" +
      "  '${name} Club'   // 화면에 ${name} Club 이 그대로 찍힘\n" +
      "  `${name} Club`   // JS Club\n" +
      "${ } 안에 변수를 넣는 '템플릿 문자열'은 백틱(`)으로 감쌀 때만 동작합니다."
  },
  { title: "개발자의 커피 레시피", color: "#7a5a3b", text:
      "개발자의 하루는 커피 한 잔으로 시작합니다. 이 책은 원두의 종류부터 이야기합니다. 아라비카는 산미와 향이 좋고, 로부스타는 쓴맛이 강하고 카페인이 많습니다.\n\n코딩 중에는 50분 집중하고 10분 쉬는 방식이 인기입니다. 쉬는 시간에는 화면에서 눈을 떼고 물을 마시거나 가볍게 스트레칭을 해 보세요. 오래 앉아 있으면 어깨와 허리가 먼저 항의합니다.\n\n밤샘 작업은 다음 날의 집중력을 크게 떨어뜨립니다. 잠을 충분히 잔 다음 날 어제 막혔던 문제가 의외로 쉽게 풀렸다는 개발자들의 경험담이 마지막 장에 실려 있습니다." },
  {
    title: "이벤트 사용 설명서", color: "#a5483b",
    text:
      "버튼을 눌렀을 때 무언가 일어나게 하려면 '이벤트 리스너'를 붙입니다.\n" +
      "  button.addEventListener('click', showList);\n\n" +
      "이벤트 이름은 'click', 'input', 'keydown' 처럼 on 없이 씁니다. HTML 속성(onclick=\"…\")과 헷갈려 'onclick' 이라고 쓰면 그런 이벤트는 없어서 버튼을 아무리 눌러도 반응이 없어요.\n\n" +
      "두 번째 재료로는 함수 '자체'를 넘깁니다.\n" +
      "  addEventListener('click', showList)     // ✔ 클릭할 때 실행\n" +
      "  addEventListener('click', showList())   // ✘ 지금 바로 실행돼 버림\n\n" +
      "덧붙여, 배열을 반복할 때 for…in 과 for…of 는 다릅니다.\n" +
      "  for (const m in members)  // m = '0', '1', '2'  (번호)\n" +
      "  for (const m of members)  // m = { name: … }   (실제 값)\n" +
      "번호로 m.name 을 꺼내면 undefined 가 나옵니다."
  },
  { title: "React 맛보기", color: "#2b8fa8", text:
      "React는 화면을 '컴포넌트'라는 작은 부품으로 나눠 만드는 라이브러리입니다. 버튼, 카드, 목록처럼 반복해서 쓰는 조각을 함수 하나로 만들어 두고 필요한 곳에 가져다 씁니다.\n\n컴포넌트 안에서는 JSX라는 문법으로 HTML처럼 보이는 코드를 쓸 수 있습니다. 화면에 따라 바뀌는 값은 '상태(state)'로 관리하는데, useState라는 도구로 만들고 값이 바뀌면 화면이 자동으로 다시 그려집니다.\n\n이 책은 설치 방법과 첫 번째 예제(숫자를 올리는 카운터)까지 안내합니다. 따라 하려면 Node.js와 패키지 관리자가 먼저 필요합니다." },
  {
    title: "배열 삼총사", color: "#2f7d6d",
    text:
      "배열에는 반복을 대신해 주는 편리한 메서드가 있습니다.\n" +
      "  filter  — 조건이 true 인 것만 골라 새 배열로\n" +
      "  map     — 하나씩 바꿔서 새 배열로\n" +
      "  forEach — 하나씩 꺼내서 일만 시킴 (돌려주는 값 없음)\n\n" +
      "filter 조건에서 자주 하는 실수는 자료형입니다. === 는 값뿐 아니라 자료형까지 같아야 true 예요.\n" +
      "  true === true     // true\n" +
      "  true === 'true'   // false  ← 따옴표가 붙으면 문자열!\n" +
      "조건이 한 번도 맞지 않으면 filter 결과는 빈 배열 [] 이 됩니다.\n\n" +
      "map 에 화살표 함수를 쓸 때 중괄호 { } 를 열면 return 을 직접 적어야 합니다.\n" +
      "  arr.map(x => x * 2)            // [2, 4, 6]\n" +
      "  arr.map(x => { x * 2; })       // [undefined, undefined, undefined]\n" +
      "  arr.map(x => { return x * 2; }) // [2, 4, 6]"
  },
];

/* ---------- 미션 데이터 ---------- */
/*
 * 각 미션의 check()는 sandbox iframe 안에서 실행됩니다(바깥 변수 사용 금지).
 * action()이 있으면 사용자 코드 실행 후 → action() 실행(예: 버튼 클릭) → check() 순서로 진행합니다.
 * check()가 돌려주는 data는 서버(server.js)의 정답 검증 형식과 같아야 합니다.
 */
const missionData = [
  /* ===== 미션 1: 이미지 복구하기 (querySelector vs querySelectorAll + var/let 스코프) ===== */
  {
    title: "이미지 복구하기",
    prompt:
      "[상황] 동아리 웹페이지의 사진 " + PHOTOS.length + "장이 깨져 보입니다. 사진 자리(.gallery-img)를 찾아 반복문으로 주소를 연결하는 코드가 있는데, 사진이 하나도 나오지 않아요.\n" +
      "[할 일] 사진 " + PHOTOS.length + "장이 모두 순서대로 알맞은 주소로 연결되도록 코드를 고치세요.\n" +
      "[알아두면 좋은 말] querySelector는 요소를 '하나'만, querySelectorAll은 '전부' 가져옵니다. 그리고 var와 let은 반복문 안에서 다르게 동작해요. 특히 나중에 실행되는 함수(setTimeout) 안에서요!",
    starterCode:
      "// 사진 주소 목록 (0번째, 1번째, ... 순서)\n" +
      "const urls = [\n" +
      PHOTOS.map((p) => "  '" + p.src + "'").join(",\n") + "\n" +
      "];\n\n" +
      "// 웹페이지의 사진 자리(.gallery-img)들을 가져옵니다.\n" +
      "const images = document.querySelector('.gallery-img');\n\n" +
      "// 사진을 한 장씩 불러와 연결합니다. (setTimeout: 잠시 뒤에 실행)\n" +
      "for (var i = 0; i < images.length; i++) {\n" +
      "  setTimeout(function () {\n" +
      "    images[i].src = urls[i];\n" +
      "  }, 0);\n" +
      "}",
    expected: PHOTOS.map((p) => p.src),
    dom: "<div id=\"gallery\">" + PHOTOS.map((p, i) => '<img class="gallery-img" alt="사진 ' + (i + 1) + '">').join("") + "</div>",
    check: function (expected) {
      var imgs = Array.prototype.slice.call(document.querySelectorAll(".gallery-img"));
      if (imgs.length !== expected.length) return { ok: false, message: ".gallery-img 요소가 " + expected.length + "개여야 합니다." };
      var strip = function (v) { return String(v || "").replace(/^\.\//, ""); };
      var wrong = [];
      imgs.forEach(function (img, i) {
        var s = strip(img.getAttribute("src"));
        var e = strip(expected[i]);
        if (!s || (s !== e && !s.endsWith("/" + e))) wrong.push(i + 1);
      });
      if (wrong.length === imgs.length && imgs.every(function (img) { return !img.getAttribute("src"); })) {
        return { ok: false, message: "사진이 하나도 연결되지 않았습니다. 반복문이 한 번이라도 실행되었나요? images.length 값을 console.log로 확인해 보세요." };
      }
      if (wrong.length) return { ok: false, message: wrong.join(", ") + "번째 사진의 주소가 올바르지 않습니다." };
      return { ok: true, message: "정답입니다! 모든 사진이 순서대로 연결되었습니다.", data: { srcs: imgs.map(function (img) { return strip(img.getAttribute("src")).split("/").pop(); }) } }; // 서버는 파일 이름(imageN.png)으로 검증
    }
  },

  /* ===== 미션 2: 텍스트 복구하기 (getElementById 사용법 + 템플릿 문자열) ===== */
  {
    title: "텍스트 복구하기",
    prompt:
      "[상황] 동아리 소개 영역의 제목과 소개 글이 나타나지 않고, 콘솔에는 빨간 오류가 뜹니다.\n" +
      "[할 일] 제목에는 \"JS Club\", 소개에는 \"함께 배우고 함께 만드는 JavaScript 동아리\"가 나타나도록 코드를 고치세요.\n" +
      "[알아두면 좋은 말] 요소를 찾지 못하면 결과는 null이에요. 또 ${ }로 변수를 끼워 넣는 '템플릿 문자열'은 아무 따옴표에서나 동작하지 않습니다.",
    // 미션 창에 복사 버튼으로 보여 줄 기호 (키보드로 치기 어려운 문자)
    copyChars: [{ char: "`", label: "백틱" }],
    starterCode:
      "// 동아리 정보 객체\n" +
      "const club = { name: 'JS', lang: 'JavaScript' };\n\n" +
      "// 제목과 소개 글이 들어갈 요소를 찾습니다.\n" +
      "const title = document.getElementById('#clubTitle');\n" +
      "const desc = document.querySelector('.club-desc');\n\n" +
      "// 템플릿 문자열로 글자를 만들어 넣습니다.\n" +
      "title.textContent = '${club.name} Club';\n" +
      "desc.textContent = '함께 배우고 함께 만드는 ${club.lang} 동아리';",
    dom: '<h1 id="clubTitle"></h1><p class="club-desc"></p>',
    check: function () {
      var norm = function (v) { return String(v || "").replace(/\s+/g, " ").trim().replace(/\.$/, ""); };
      var title = norm(document.getElementById("clubTitle").textContent);
      var desc = norm(document.querySelector(".club-desc").textContent);
      if (title.indexOf("${") !== -1 || desc.indexOf("${") !== -1) return { ok: false, message: "화면에 ${...} 가 글자 그대로 찍혔습니다. 변수 값이 들어가지 않았어요. 현재 제목: \"" + title + "\"" };
      if (title !== "JS Club") return { ok: false, message: "제목이 \"JS Club\"이 아닙니다. 현재: \"" + title + "\"" };
      if (desc !== "함께 배우고 함께 만드는 JavaScript 동아리") return { ok: false, message: "소개 글이 올바르지 않습니다. 현재: \"" + desc + "\"" };
      return { ok: true, message: "정답입니다! 제목과 소개 글이 복구되었습니다.", data: { title: title, desc: desc } };
    }
  },

  /* ===== 미션 3: 활동 정보 복구하기 (filter + === 자료형 비교 + 화살표 함수 return) ===== */
  {
    title: "활동 정보 복구하기",
    prompt:
      "[상황] '모집 중인 활동' 목록이 비어 있습니다. 활동 배열에서 모집 중(open이 true)인 것만 골라 글자로 바꾼 뒤 목록에 붙이는 코드인데 어딘가 잘못됐어요.\n" +
      "[할 일] 모집 중인 활동 3개가 \"알고리즘 스터디 - 화요일 18시\"처럼 순서대로 나오도록 코드를 고치세요.\n" +
      "[알아두면 좋은 말] filter는 조건이 true인 것만 고르고, map은 하나씩 바꾼 새 배열을 만듭니다. ===는 자료형까지 같아야 true이고, 화살표 함수에서 중괄호 { }를 쓰면 return을 직접 적어야 해요.",
    starterCode:
      "const activities = [\n" +
      "  { name: '알고리즘 스터디', day: '화', time: 18, open: true },\n" +
      "  { name: '종강 파티', day: '토', time: 20, open: false },\n" +
      "  { name: '프로젝트 해커톤', day: '금', time: 19, open: true },\n" +
      "  { name: 'DOM 세미나', day: '목', time: 17, open: true }\n" +
      "];\n" +
      "const list = document.querySelector('#activityList');\n\n" +
      "// 1) 모집 중인(open이 true인) 활동만 고릅니다.\n" +
      "const openActivities = activities.filter((a) => a.open === 'true');\n\n" +
      "// 2) 활동마다 \"이름 - 요일요일 시간시\" 글자를 만듭니다.\n" +
      "const texts = openActivities.map((a) => {\n" +
      "  `${a.name} - ${a.day}요일 ${a.time}시`;\n" +
      "});\n\n" +
      "// 3) 글자마다 <li>를 만들어 목록에 붙입니다.\n" +
      "texts.forEach((text) => {\n" +
      "  const li = document.createElement('li');\n" +
      "  li.textContent = text;\n" +
      "  list.append(li);\n" +
      "});",
    dom: '<ul id="activityList"></ul>',
    check: function () {
      var expected = ["알고리즘 스터디 - 화요일 18시", "프로젝트 해커톤 - 금요일 19시", "DOM 세미나 - 목요일 17시"];
      var items = Array.prototype.slice.call(document.querySelectorAll("#activityList li"));
      if (items.length === 0) return { ok: false, message: "목록 안에 <li>가 하나도 없습니다. filter가 고른 활동이 있는지 console.log로 확인해 보세요." };
      if (items.length !== expected.length) return { ok: false, message: "<li>가 " + items.length + "개입니다. 모집 중인 활동은 정확히 " + expected.length + "개여야 합니다." };
      var texts = items.map(function (li) { return String(li.textContent || "").replace(/\s+/g, " ").trim(); });
      if (texts.every(function (t) { return t === "" || t === "undefined"; })) return { ok: false, message: "<li>는 3개인데 글자가 비어 있습니다. map이 값을 돌려주고 있나요?" };
      for (var i = 0; i < expected.length; i++) {
        if (texts[i] !== expected[i]) return { ok: false, message: (i + 1) + "번째 줄이 올바르지 않습니다. (정답 예: " + expected[i] + ") 현재: \"" + texts[i] + "\"" };
      }
      return { ok: true, message: "정답입니다! 모집 중인 활동 3개가 목록에 표시되었습니다.", data: { items: texts } };
    }
  },

  /* ===== 미션 4: 부원 명단 복구하기 (addEventListener 이벤트 이름 + for...in vs for...of) ===== */
  {
    title: "부원 명단 복구하기",
    prompt:
      "[상황] [명단 불러오기] 버튼을 누르면 부원 명단 표가 나타나야 하는데, 버튼을 눌러도 아무 반응이 없습니다.\n" +
      "[할 일] 버튼을 '클릭했을 때' 부원 3명이 이름과 \"N학년\" 두 칸으로 표에 한 줄씩 보이도록 코드를 고치세요. (채점할 때 버튼을 자동으로 한 번 눌러 봅니다)\n" +
      "[알아두면 좋은 말] addEventListener(이벤트 이름, 함수)로 이벤트를 연결해요. 그리고 배열을 반복할 때 for...in과 for...of는 꺼내 주는 것이 서로 다릅니다.",
    starterCode:
      "const members = [\n" +
      "  { name: '김숭실', grade: 3 },\n" +
      "  { name: '홍길동', grade: 2 },\n" +
      "  { name: '이슈아', grade: 1 }\n" +
      "];\n" +
      "const body = document.querySelector('#memberBody');\n" +
      "const button = document.querySelector('#loadMembers');\n\n" +
      "// 부원 한 명(member)을 받아서 표 한 줄(<tr>)을 만들어 돌려주는 함수\n" +
      "function makeRow(member) {\n" +
      "  const tr = document.createElement('tr');\n" +
      "  const nameCell = document.createElement('td');\n" +
      "  nameCell.textContent = member.name;\n" +
      "  const gradeCell = document.createElement('td');\n" +
      "  gradeCell.textContent = member.grade + '학년';\n" +
      "  tr.append(nameCell, gradeCell);\n" +
      "  return tr;\n" +
      "}\n\n" +
      "// 표를 비우고 부원마다 한 줄씩 붙이는 함수\n" +
      "function showMembers() {\n" +
      "  body.innerHTML = '';\n" +
      "  for (const member in members) {\n" +
      "    body.append(makeRow(member));\n" +
      "  }\n" +
      "}\n\n" +
      "// 버튼을 클릭하면 명단을 보여 줍니다.\n" +
      "button.addEventListener('onclick', showMembers);",
    dom: '<button id="loadMembers" type="button">명단 불러오기</button><table><tbody id="memberBody"></tbody></table>',
    // 사용자 코드 실행 뒤, 채점 전에 버튼을 한 번 클릭합니다.
    action: function () {
      document.body.setAttribute("data-rows-before", String(document.querySelectorAll("#memberBody tr").length));
      var button = document.getElementById("loadMembers");
      if (button) button.click();
    },
    check: function () {
      var expected = [["김숭실", 3], ["홍길동", 2], ["이슈아", 1]];
      if (!document.getElementById("loadMembers")) return { ok: false, message: "#loadMembers 버튼이 사라졌습니다. 버튼은 그대로 두세요." };
      if (Number(document.body.getAttribute("data-rows-before")) > 0) return { ok: false, message: "버튼을 누르기도 전에 명단이 나타났습니다. 함수가 '클릭할 때' 실행되도록 연결했나요? (함수 이름 뒤 괄호 주의)" };
      var rows = Array.prototype.slice.call(document.querySelectorAll("#memberBody tr"));
      if (rows.length === 0) return { ok: false, message: "버튼을 눌렀지만 표가 비어 있습니다. 클릭 이벤트가 제대로 연결되었나요?" };
      if (rows.length !== expected.length) return { ok: false, message: "표에 " + rows.length + "줄이 있습니다. 부원 " + expected.length + "명이 한 줄씩 있어야 합니다." };
      var out = [];
      for (var i = 0; i < expected.length; i++) {
        var cells = rows[i].querySelectorAll("td");
        if (cells.length < 2) return { ok: false, message: (i + 1) + "번째 줄에는 <td>가 2칸(이름, 학년) 필요합니다." };
        var name = String(cells[0].textContent).trim();
        var grade = String(cells[1].textContent).trim();
        if (name !== expected[i][0]) return { ok: false, message: (i + 1) + "번째 줄 이름은 \"" + expected[i][0] + "\"이어야 합니다. 현재: \"" + name + "\" — 반복문이 꺼내 주는 값을 console.log로 확인해 보세요." };
        if (grade !== expected[i][1] + "학년") return { ok: false, message: (i + 1) + "번째 줄의 둘째 칸은 \"" + expected[i][1] + "학년\"이어야 합니다. 현재: \"" + grade + "\"" };
        out.push(name + " · " + grade);
      }
      return { ok: true, message: "정답입니다! 버튼을 누르자 부원 명단이 복구되었습니다.", data: { rows: out } };
    }
  }
];

const DEFAULT_INFO_LABELS = ["동아리 소개 · 미션 2에서 복구", "활동 정보 · 미션 3에서 복구", "부원 명단 · 미션 4에서 복구"];

const state = {
  solved: [false, false, false, false],
  currentMission: 0,
  secondsElapsed: Math.floor((Number(localStorage.getItem("break_elapsed_ms")) || 0) / 1000), // [통합] 앞 방 누적 시간 이어받기
  _unused0: 0, // 경과 시간(초) — 시간 제한 없이 계속 쌓입니다
  timerId: null,
  paused: false,
  running: false
};
const $ = (selector) => document.querySelector(selector);
const computerModal = $("#computerModal");
const hintModal = $("#hintModal");
const bookModal = $("#bookModal");
const editor = $("#codeEditor");
const consoleOutput = $("#consoleOutput");
const timerText = $("#timerText");
const musicModal = $("#musicModal");
const menuDropdown = $("#menuDropdown");

/* ---------- 배경음악 (웹페이지에서는 켜기/끄기·볼륨만 조절) ---------- */
const bgm = new Audio();
bgm.loop = true;
const music = { on: true, failed: false, unlockArmed: false };

function readSetting(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : value;
  } catch (error) { return fallback; } // 저장소를 쓸 수 없는 환경이면 기본값
}
function saveSetting(key, value) {
  try { localStorage.setItem(key, String(value)); } catch (error) { /* 무시 */ }
}
function setMusicVolume(percent, save) {
  bgm.volume = percent / 100;
  $("#musicVolume").value = String(percent);
  $("#musicVolumeText").textContent = percent + "%";
  if (save) saveSetting("jsClubBgmVolume", percent);
}
function updateMusicUI() {
  const sw = $("#musicSwitch");
  sw.setAttribute("aria-checked", String(music.on));
  sw.classList.toggle("on", music.on);
  $("#musicState").textContent = music.on ? "켜짐" : "꺼짐";
  const note = $("#musicNote");
  if (!BGM_SRC) { note.textContent = "배경음악 파일이 아직 지정되지 않았어요."; note.hidden = false; }
  else if (music.failed) { note.textContent = "음악 파일을 불러오지 못했어요. 파일 경로를 확인해 주세요."; note.hidden = false; }
  else note.hidden = true;
}
function tryPlayMusic() {
  if (!BGM_SRC || !music.on) return;
  const promise = bgm.play();
  if (promise && promise.catch) promise.catch(armMusicUnlock);
}
// 브라우저가 자동재생을 막으면, 화면을 처음 클릭/키 입력할 때 한 번 더 재생을 시도합니다.
function armMusicUnlock() {
  if (music.unlockArmed) return;
  music.unlockArmed = true;
  const retry = () => {
    document.removeEventListener("pointerdown", retry);
    document.removeEventListener("keydown", retry);
    music.unlockArmed = false;
    tryPlayMusic();
  };
  document.addEventListener("pointerdown", retry);
  document.addEventListener("keydown", retry);
}
function setMusicOn(on) {
  music.on = on;
  saveSetting("jsClubBgmOn", on ? "1" : "0");
  if (on) tryPlayMusic(); else bgm.pause();
  updateMusicUI();
}
function initMusic() {
  const saved = Number(readSetting("jsClubBgmVolume", "50"));
  setMusicVolume(saved >= 0 && saved <= 100 ? saved : 50, false);
  music.on = readSetting("jsClubBgmOn", "1") !== "0";
  if (BGM_SRC) bgm.src = BGM_SRC;
  bgm.addEventListener("error", () => { if (BGM_SRC) { music.failed = true; updateMusicUI(); } });
  updateMusicUI();
  tryPlayMusic();
}
function openMusic() {
  updateMusicUI();
  musicModal.hidden = false;
  $("#closeMusic").focus();
}
function closeMusic() { musicModal.hidden = true; }

/* ---------- ⋮ 메뉴 ---------- */
function openMenu() {
  $("#checklistPanel").hidden = true;
  $("#checklistToggle").setAttribute("aria-expanded", "false");
  menuDropdown.hidden = false;
  $("#menuToggle").setAttribute("aria-expanded", "true");
}
function closeMenu() {
  menuDropdown.hidden = true;
  $("#menuToggle").setAttribute("aria-expanded", "false");
}
function toggleMenu() { if (menuDropdown.hidden) openMenu(); else closeMenu(); }
async function restartFromMenu() {
  closeMenu();
  if (!window.confirm('JavaScript 동아리방을 처음부터 다시 시작할까요? 앞 실습실의 진행과 경과 시간은 유지됩니다.')) return;
  try {
    await BreakAPI.restartRoom('js');
    location.href = location.pathname + '?restart=1';
  } catch (error) { BreakAPI.report(error); }
}

function init() {
  renderMissionTabs();
  renderChecklist();
  renderProgress();
  renderPreviewPlaceholders();
  renderMission(0);
  initMusic();
  bindEvents();
  startTimer();
}

function bindEvents() {
  $("#computerHotspot").addEventListener("click", openComputer);
  $("#boardHotspot").addEventListener("click", showBoard);
  $("#bookHotspot").addEventListener("click", openBook);
  $("#closeComputer").addEventListener("click", closeComputer);
  $("#closeHint").addEventListener("click", closeHint);
  $("#hintDone").addEventListener("click", closeHint);
  $("#closeBook").addEventListener("click", closeBook);
  $("#runCode").addEventListener("click", runCurrentCode);
  editor.addEventListener("input", () => updateLineNumbers());
  editor.addEventListener("scroll", () => { $("#lineNumbers").scrollTop = editor.scrollTop; });
  editor.addEventListener("keydown", (event) => {
    if (event.key === "Tab") {
      event.preventDefault();
      editor.setRangeText("  ", editor.selectionStart, editor.selectionEnd, "end");
      updateLineNumbers();
    }
  });
  $("#timerToggle").addEventListener("click", toggleTimer);
  $("#pauseResume").addEventListener("click", toggleTimer);
  $("#checklistToggle").addEventListener("click", toggleChecklist);
  $("#endingClose").addEventListener("click", () => {
    location.href = "../index.html?scene=ending";
  });
  $("#showClubSite").addEventListener("click", openClubShowcase);
  $("#showcaseContinue").addEventListener("click", () => {
    location.href = "../index.html?scene=ending";
  });
  $("#retryButton").addEventListener("click", () => {
    if (window.confirm('새 플레이를 처음부터 시작할까요? 현재 플레이 기록은 보존됩니다.')) location.href='../index.html?new=1';
  });

  // ⋮ 메뉴
  $("#menuToggle").addEventListener("click", toggleMenu);
  $("#menuRestart").addEventListener("click", restartFromMenu);
  $("#menuMain").addEventListener("click", () => { closeMenu(); goToMainScreen(); });
  $("#menuMusic").addEventListener("click", () => { closeMenu(); openMusic(); });
  document.addEventListener("click", (event) => {
    if (!menuDropdown.hidden && !event.target.closest(".menu-wrap")) closeMenu();
  });
  // 배경음악 설정
  $("#closeMusic").addEventListener("click", closeMusic);
  $("#musicSwitch").addEventListener("click", () => setMusicOn(!music.on));
  $("#musicVolume").addEventListener("input", (event) => setMusicVolume(Number(event.target.value), true));

  [computerModal, hintModal, bookModal, musicModal].forEach((modal) => {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) modal.hidden = true;
    });
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (!musicModal.hidden) closeMusic();
      else if (!menuDropdown.hidden) closeMenu();
      else if (!hintModal.hidden) closeHint();
      else if (!bookModal.hidden) closeBook();
      else if (!computerModal.hidden) closeComputer();
    }
  });
}

function openComputer() {
  if (state.paused) return;
  computerModal.hidden = false;
  renderMission(state.currentMission);
  $("#closeComputer").focus();
}
function closeComputer() { computerModal.hidden = true; }

/* 칠판: 미션 순서와 상관없이 섞여 있는 메모 */
function showBoard() {
  if (state.paused || !window.confirm("힌트를 사용하시겠습니까?")) return;
  BreakHint.add('js','mission'+(state.currentMission+1),1).catch(BreakAPI.report);
  $("#hintTitle").textContent = "JS Club 칠판";
  const notes = $("#hintText");
  notes.innerHTML = "";
  BOARD_NOTES.forEach((note) => {
    const box = document.createElement("div");
    box.className = "board-note";
    const title = document.createElement("strong");
    title.textContent = note.title;
    const body = document.createElement("span");
    body.textContent = note.text;
    box.append(title, body);
    notes.append(box);
  });
  hintModal.hidden = false;
  $("#closeHint").focus();
}
function closeHint() { hintModal.hidden = true; }

/* 책장: 여러 책 중 하나를 골라 읽어야 힌트를 찾을 수 있음 */
function openBook() {
  if (state.paused || !window.confirm("힌트를 사용하시겠습니까?")) return;
  BreakHint.add('js','mission'+(state.currentMission+1),2).catch(BreakAPI.report);
  renderBookshelf();
  bookModal.hidden = false;
  $("#closeBook").focus();
}
function closeBook() { bookModal.hidden = true; }
function renderBookshelf() {
  const shelf = $("#bookShelf");
  shelf.innerHTML = "";
  $("#readerTitle").textContent = "";
  $("#readerText").textContent = "책을 클릭해서 읽어보세요.";
  BOOKS.forEach((book, i) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "book-spine";
    button.style.background = book.color;
    button.style.height = (150 + ((i * 37) % 40)) + "px";
    button.textContent = book.title;
    button.addEventListener("click", () => {
      Array.from(shelf.children).forEach((el) => el.classList.remove("open"));
      button.classList.add("open");
      $("#readerTitle").textContent = "📖 " + book.title;
      $("#readerText").textContent = book.text;
    });
    shelf.append(button);
  });
}

function renderMissionTabs() {
  const tabs = $("#missionTabs");
  tabs.innerHTML = "";
  missionData.forEach((mission, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "mission-tab";
    button.textContent = "미션 " + (index + 1);
    button.addEventListener("click", () => {
      missionData[state.currentMission].draftCode = editor.value; // 작성 중인 코드 보관(원본 starterCode는 유지)
      state.currentMission = index;
      renderMission(index);
    });
    tabs.append(button);
  });
}
function renderMission(index) {
  const mission = missionData[index];
  $("#windowTitle").textContent = mission.title;
  $("#questionPrompt").textContent = mission.prompt;
  renderCopyChars(mission.copyChars);
  $("#questionNumber").textContent = (index + 1) + " / " + missionData.length;
  editor.value = mission.draftCode ?? mission.starterCode;
  updateLineNumbers();
  $("#consoleStatus").textContent = "미션 코드를 입력하세요";
  consoleOutput.textContent = "실행 결과와 오류 메시지가 여기에 표시됩니다.";
  consoleOutput.classList.remove("ok");
  Array.from($("#missionTabs").children).forEach((tab, tabIndex) => {
    tab.classList.toggle("active", tabIndex === index);
    tab.classList.toggle("done", state.solved[tabIndex]);
  });
}

/* ---------- 기호 복사 박스: 키보드로 치기 어려운 기호(예: 백틱)를 클릭 한 번으로 복사 ---------- */
function renderCopyChars(chars) {
  const box = $("#copyChars");
  box.innerHTML = "";
  box.hidden = !(chars && chars.length);
  if (box.hidden) return;
  const label = document.createElement("span");
  label.className = "copy-chars-label";
  label.textContent = "기호 복사:";
  box.append(label);
  chars.forEach(({ char, label: name }) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "copy-char";
    button.title = name + " 기호 복사";
    const sample = document.createElement("code");
    sample.textContent = char;
    const text = document.createElement("span");
    text.textContent = name + " 복사";
    button.append(sample, text);
    button.addEventListener("click", async () => {
      const ok = await copyText(char);
      button.classList.toggle("copied", ok);
      text.textContent = ok ? "복사됨! 편집기에 붙여넣기(Ctrl/⌘+V)" : "복사 실패 — 기호를 드래그해서 복사하세요";
      clearTimeout(button._timer);
      button._timer = setTimeout(() => { button.classList.remove("copied"); text.textContent = name + " 복사"; }, 1800);
    });
    box.append(button);
  });
  const tip = document.createElement("span");
  tip.textContent = "(키보드 숫자 1 왼쪽, 영문 상태에서 입력)";
  box.append(tip);
}
async function copyText(value) {
  try {
    if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(value); return true; }
  } catch (error) { /* 아래 방법으로 다시 시도 */ }
  // http:// 등 clipboard API를 못 쓰는 환경용 예비 방법
  const temp = document.createElement("textarea");
  temp.value = value;
  temp.setAttribute("readonly", "");
  temp.style.cssText = "position:fixed;left:-9999px;top:0;";
  document.body.append(temp);
  temp.select();
  let ok = false;
  try { ok = document.execCommand("copy"); } catch (error) { ok = false; }
  temp.remove();
  return ok;
}

function updateLineNumbers(errorLine = 0) {
  const box = $("#lineNumbers");
  const count = editor.value.split("\n").length;
  box.textContent = "";
  for (let n = 1; n <= count; n += 1) {
    const span = document.createElement("span");
    span.textContent = String(n);
    if (n === errorLine) span.className = "err";
    box.append(span);
  }
  box.scrollTop = editor.scrollTop;
}

function renderChecklist() {
  const list = $("#checklistItems");
  list.innerHTML = "";
  missionData.forEach((mission, index) => {
    const item = document.createElement("li");
    item.textContent = "미션 " + (index + 1) + ": " + mission.title;
    item.classList.toggle("done", state.solved[index]);
    list.append(item);
  });
  const doneCount = state.solved.filter(Boolean).length;
  $("#checklistCount").textContent = "(" + doneCount + "/" + missionData.length + ")";
}
function renderProgress() {
  const doneCount = state.solved.filter(Boolean).length;
  const percent = Math.round((doneCount / missionData.length) * 100);
  $("#progressPercent").textContent = percent + "%";
  $("#progressCount").textContent = doneCount + " / " + missionData.length + " 미션 완료";
  $("#progressFill").style.width = percent + "%";
  $(".progress-track").setAttribute("aria-valuenow", String(percent));
}

function renderPreviewPlaceholders() {
  const images = $("#imageGrid");
  const info = $("#infoGrid");
  images.innerHTML = "";
  info.innerHTML = "";
  $("#previewSectionTitle").textContent = "웹페이지 미리보기";
  $("#previewDescription").textContent = "미션을 해결하면 동아리 웹페이지가 복구됩니다.";
  images.style.setProperty("--cols", String(Math.min(PHOTOS.length, 4)));
  for (let index = 0; index < PHOTOS.length; index += 1) {
    const card = document.createElement("div");
    card.className = "broken-card";
    card.dataset.previewIndex = String(index);
    card.innerHTML = '<span><span class="broken-icon">▧</span><br>복구할 사진 영역</span>';
    images.append(card);
  }
  DEFAULT_INFO_LABELS.forEach((label, index) => {
    const slot = document.createElement("div");
    slot.className = "info-slot";
    slot.dataset.infoIndex = String(index);
    slot.textContent = label;
    info.append(slot);
  });
}

function startTimer() {
  stopTimer();
  state.paused = false;
  updateTimerDisplay();
  updateTimerButton();
  state.timerId = window.setInterval(() => {
    if (state.paused) return;
    state.secondsElapsed += 1;
    localStorage.setItem("break_elapsed_ms", String(state.secondsElapsed * 1000)); // [통합]
    updateTimerDisplay();
  }, 1000);
}
function stopTimer() {
  if (state.timerId !== null) {
    window.clearInterval(state.timerId);
    state.timerId = null;
  }
}
function formatTime(totalSeconds) {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const mm = String(minutes).padStart(2, "0") + ":" + String(seconds).padStart(2, "0");
  return hours > 0 ? hours + ":" + mm : mm;
}
function updateTimerDisplay() {
  timerText.textContent = formatTime(state.secondsElapsed);
}
function updateTimerButton() {
  const button = $("#timerToggle");
  button.textContent = state.paused ? "▶ 재개" : "Ⅱ 정지";
  button.setAttribute("aria-label", state.paused ? "타이머 재개" : "타이머 일시정지");
  applyPauseState();
}
// 타이머가 멈춰 있는 동안에는 미션(컴퓨터)·힌트(칠판, 책장)를 이용할 수 없습니다.
function applyPauseState() {
  ["#computerHotspot", "#boardHotspot", "#bookHotspot"].forEach((selector) => { $(selector).disabled = state.paused; });
  $("#pauseNotice").hidden = !state.paused;
  $(".room").classList.toggle("is-paused", state.paused);
  if (state.paused) { closeComputer(); closeHint(); closeBook(); }
}
async function toggleTimer() {
  if (state.solved.every(Boolean)) return;
  try {
    await (state.paused?BreakAPI.resume():BreakAPI.pause());
    state.paused=!state.paused;
    updateTimerButton();
  }catch(e){BreakAPI.report(e);}
}
function toggleChecklist() {
  const panel = $("#checklistPanel");
  const willOpen = panel.hidden;
  if (willOpen) closeMenu();
  panel.hidden = !willOpen;
  $("#checklistToggle").setAttribute("aria-expanded", String(willOpen));
}

/* ---------- 코드 실행 & 채점 (sandbox iframe) ---------- */
const SANDBOX_TIMEOUT_MS = 3000;

function buildSandboxDoc(id, mission, code) {
  // </script> 등이 코드에 섞여 있어도 안전하도록 < 문자를 이스케이프
  const safe = (value) => JSON.stringify(value).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  const checkSource = "(" + String(mission.check) + ")(" + JSON.stringify(mission.expected ?? null) + ")";
  const actionSource = mission.action ? "(" + String(mission.action) + ")()" : "";
  return (
    "<!doctype html><html><body>" + mission.dom + "<script>" +
    "(function () {" +
    "var ID = " + safe(id) + ", USER_CODE = " + safe(code) + ", CHECK = " + safe(checkSource) + ", ACTION = " + safe(actionSource) + ";" +
    "var logs = [], err = null;" +
    "function fmt(args) { return Array.prototype.map.call(args, function (x) { if (typeof x === 'string') return x; try { return JSON.stringify(x); } catch (e) { return String(x); } }).join(' '); }" +
    "['log','info','warn','error'].forEach(function (k) { console[k] = function () { logs.push((k === 'log' || k === 'info' ? '' : '[' + k + '] ') + fmt(arguments)); }; });" +
    // 오류 이벤트에서 이름·메시지·줄·칸 번호를 받아 둔다
    "window.addEventListener('error', function (e) { if (err) return; var er = e.error;" +
    "err = { name: (er && er.name) || 'Error', message: (er && er.message) || String(e.message || '').replace(/^Uncaught\\s+(\\w+:\\s*)?/, ''), line: e.lineno || 0, col: e.colno || 0 }; e.preventDefault(); });" +
    // 사용자 코드는 <script>로 실행해야 줄 번호가 코드 기준(1번 줄부터)으로 나온다
    "var s = document.createElement('script'); s.textContent = USER_CODE; document.body.appendChild(s);" +
    // (action이 있으면) 버튼 클릭 같은 동작을 먼저 해 본 뒤 채점한다
    "function grade() {" +
    "var result = { ok: false, logs: logs, error: err, message: '', data: null };" +
    "if (!err) { try { var c = (0, eval)(CHECK); result.ok = !!c.ok; result.message = c.message || ''; result.data = c.data || null; }" +
    "catch (e) { result.message = '채점 중 오류가 발생했습니다: ' + e.message; } }" +
    "parent.postMessage({ id: ID, result: result }, '*');" +
    "}" +
    "setTimeout(function () {" +
    "if (!ACTION || err) return grade();" +
    "try { (0, eval)(ACTION); } catch (e) { if (!err) err = { name: e.name || 'Error', message: e.message, line: 0, col: 0 }; }" +
    "setTimeout(grade, 60);" +
    "}, 60);" +
    "})();" +
    "</script></body></html>"
  );
}

function runInSandbox(mission, code) {
  return new Promise((resolve) => {
    const id = "run-" + Math.random().toString(36).slice(2);
    const iframe = document.createElement("iframe");
    iframe.setAttribute("sandbox", "allow-scripts"); // allow-same-origin 없음 → 부모 페이지에 접근 불가
    iframe.setAttribute("aria-hidden", "true");
    iframe.style.cssText = "position:fixed;left:-9999px;top:0;width:800px;height:600px;border:0;";
    let finished = false;
    const finish = (result) => {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      window.removeEventListener("message", onMessage);
      iframe.remove();
      resolve(result);
    };
    const onMessage = (event) => {
      if (event.source === iframe.contentWindow && event.data && event.data.id === id) finish(event.data.result);
    };
    const timer = setTimeout(
      () => finish({ ok: false, logs: [], error: { raw: true, message: "Script timed out after " + SANDBOX_TIMEOUT_MS + "ms (possible infinite loop)", line: 0, col: 0 }, message: "", data: null }),
      SANDBOX_TIMEOUT_MS
    );
    window.addEventListener("message", onMessage);
    iframe.srcdoc = buildSandboxDoc(id, mission, code);
    document.body.append(iframe);
  });
}

function formatError(err, code) {
  const out = [err.raw ? err.message : "Uncaught " + err.name + ": " + err.message];
  if (err.line > 0) {
    out.push("    at main.js:" + err.line + ":" + err.col, "");
    const src = code.split("\n");
    for (let n = Math.max(1, err.line - 1); n <= Math.min(src.length, err.line + 1); n += 1) {
      out.push((n === err.line ? "> " : "  ") + String(n).padStart(3) + " | " + src[n - 1]);
    }
  }
  return out;
}

async function runCurrentCode() {
  if (state.running || state.paused) return;
  const index = state.currentMission;
  const mission = missionData[index];
  const runButton = $("#runCode");
  const code = editor.value;
  mission.draftCode = code;
  state.running = true;
  runButton.disabled = true;
  $("#consoleStatus").textContent = "검사 중…";
  consoleOutput.classList.remove("ok");

  const result = await runInSandbox(mission, code);
  state.running = false;
  runButton.disabled = false;

  const passed = result.ok && !result.error;
  if (state.currentMission === index) {
    const lines = [];
    if (result.logs && result.logs.length) lines.push(...result.logs, "");
    if (result.error) lines.push(...formatError(result.error, code));
    else if (passed) lines.push("✅ " + (result.message || "정답입니다."));
    else lines.push("❌ " + (result.message || "아직 통과 조건을 만족하지 않았습니다."));
    consoleOutput.textContent = lines.join("\n");
    consoleOutput.classList.toggle("ok", passed);
    $("#consoleStatus").textContent = result.error ? "1 error" : passed ? "실행 성공" : "확인 필요";
    updateLineNumbers(result.error ? result.error.line : 0);
  }
  if (passed) {
    try {
      const status=await BreakAPI.mission('js','mission'+(index+1),result.data||{});
      localStorage.setItem('break_hint_count',String(status.hintCount));BreakHint.render();
      completeMission(index,result.data);
    }catch(err){
      consoleOutput.textContent='서버 검증 실패: '+err.message;
      consoleOutput.classList.remove('ok');
      $('#consoleStatus').textContent='서버 확인 필요';
    }
  }
}

function completeMission(index, data) {
  if (state.solved[index]) return;
  state.solved[index] = true;
  restorePreviewItem(index, data || {});
  renderMissionTabs();
  Array.from($("#missionTabs").children).forEach((tab, i) => tab.classList.toggle("active", i === state.currentMission));
  renderChecklist();
  renderProgress();
  if (state.solved.every(Boolean)) {
    stopTimer();
    computerModal.hidden = true;
    $("#endingTime").textContent = "걸린 시간 " + formatTime(state.secondsElapsed);
    $("#endingModal").hidden = false;
  }
}

function setInfoSlot(index, text) {
  const slot = document.querySelector('[data-info-index="' + index + '"]');
  if (!slot) return;
  slot.classList.add("restored-info");
  slot.textContent = text;
}
function restorePreviewItem(index, data) {
  const clip = (value) => String(value ?? "").slice(0, 120);
  if (index === 0) {
    document.querySelectorAll(".broken-card").forEach((card, i) => {
      const photo = PHOTOS[i % PHOTOS.length];
      card.classList.add("restored", "has-photo", "photo-" + ((i % 4) + 1));
      card.textContent = "";
      const caption = document.createElement("span");
      caption.className = "photo-caption";
      caption.textContent = photo.caption;
      const img = document.createElement("img");
      img.alt = photo.caption;
      img.src = photo.src;
      img.addEventListener("error", () => {
        // 사진 파일을 못 찾으면 아이콘 카드로 대신 표시
        img.remove();
        const icon = document.createElement("span");
        icon.className = "photo-emoji";
        icon.textContent = photo.emoji || "🖼";
        card.prepend(icon);
      });
      card.append(img, caption);
    });
  } else if (index === 1) {
    $("#previewSectionTitle").textContent = clip(data.title);
    $("#previewDescription").textContent = clip(data.desc);
    setInfoSlot(0, clip(data.title) + "\n" + clip(data.desc));
  } else if (index === 2) {
    setInfoSlot(1, "활동 정보\n" + (data.items || []).map(clip).join("\n"));
  } else if (index === 3) {
    setInfoSlot(2, "부원 명단\n" + (data.rows || []).map(clip).join("\n"));
  }
}

function openClubShowcase() {
  const content = $("#showcaseContent");
  content.replaceChildren();
  const site = $(".web-preview").cloneNode(true);
  site.classList.add("showcase-site");
  content.append(site);
  $("#endingModal").hidden = true;
  $("#clubShowcase").hidden = false;
  $("#showcaseContinue").focus();
}

function resetGame() {
  $("#endingModal").hidden = true;
  closeMenu();
  state.solved = [false, false, false, false];
  state.currentMission = 0;
  // [통합] 누적 시간은 유지 (앞 방 기록 보존)
  missionData.forEach((mission) => { delete mission.draftCode; });
  renderMissionTabs();
  renderChecklist();
  renderProgress();
  renderPreviewPlaceholders();
  renderMission(0);
  startTimer();
}

// DevTools can no longer grant server completion by calling local UI functions.
init();
BreakAPI.guard('js').then(status=>{
  if(!status)return;
  state.secondsElapsed=status.elapsedSeconds;
  state.paused=status.paused;
  for(let i=0;i<4;i++)if(status.solved.js['mission'+(i+1)]){
    state.solved[i]=true;
    restorePreviewItem(i,status.evidence.js['mission'+(i+1)]||{});
  }
  renderMissionTabs();renderChecklist();renderProgress();updateTimerDisplay();updateTimerButton();
  if(state.solved.every(Boolean)) {
    stopTimer();computerModal.hidden=true;
    $('#endingTime').textContent='걸린 시간 '+formatTime(state.secondsElapsed);
    $('#endingModal').hidden=false;
  }
});
