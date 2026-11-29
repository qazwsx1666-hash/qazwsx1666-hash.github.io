/* ==========================================================================
   첫인상 아우라 테스트 · 분위기 색 8종
   축: 밝기(밝음/차분) · 온도(따뜻함/서늘함) · 무게(가벼움/묵직함)
   ========================================================================== */
(function () {
  "use strict";

  /* 축 0: 1=밝음, 0=차분 / 축 1: 1=따뜻함, 0=서늘함 / 축 2: 1=가벼움, 0=묵직함 */
  var Q = [
    {
      axis: 0,
      q: "처음 보는 사람이 나에게 가장 많이 하는 말은?",
      hint: "실제로 들었던 말로.",
      opts: [
        { t: "“밝다, 에너지 좋다”", v: 1 },
        { t: "“웃는 얼굴이 좋다”", v: 1 },
        { t: "“차분해 보인다”", v: 0 },
        { t: "“조용해 보인다, 무슨 생각인지 모르겠다”", v: 0 }
      ]
    },
    {
      axis: 0,
      q: "처음 들어가는 모임에서 나는?",
      hint: "첫 10분을 떠올려 보세요.",
      opts: [
        { t: "먼저 인사하고 자리를 잡는다", v: 1 },
        { t: "분위기를 보며 적당히 웃는다", v: 1 },
        { t: "자리를 정하고 누가 어떤지 지켜본다", v: 0 },
        { t: "가능하면 조용한 쪽에 앉는다", v: 0 }
      ]
    },
    {
      axis: 0,
      q: "사진을 찍을 때 나는?",
      hint: "누가 찍어 줬을 때.",
      opts: [
        { t: "크게 웃는 편이다", v: 1 },
        { t: "밝은 표정을 만든다", v: 1 },
        { t: "무표정이 편하다", v: 0 },
        { t: "표정보다 눈빛으로 말한다", v: 0 }
      ]
    },
    {
      axis: 1,
      q: "내 첫인상에 가까운 단어는?",
      hint: "하나만 고른다면.",
      opts: [
        { t: "포근하다", v: 1 },
        { t: "친근하다", v: 1 },
        { t: "시크하다", v: 0 },
        { t: "단정하다", v: 0 }
      ]
    },
    {
      axis: 1,
      q: "말투는 어떤 편인가?",
      hint: "녹음한 목소리를 상상해 보세요.",
      opts: [
        { t: "다정하고 부드럽게", v: 1 },
        { t: "리액션이 크고 밝게", v: 1 },
        { t: "담백하고 짧게", v: 0 },
        { t: "논리적으로 또박또박", v: 0 }
      ]
    },
    {
      axis: 1,
      q: "낯선 사람이 말을 걸어오면?",
      hint: "처음 만난 자리에서.",
      opts: [
        { t: "반갑게 받아 주고 이야기를 이어 간다", v: 1 },
        { t: "먼저 이것저것 물어본다", v: 1 },
        { t: "필요한 만큼만 답한다", v: 0 },
        { t: "어색해서 짧게 끝낸다", v: 0 }
      ]
    },
    {
      axis: 2,
      q: "내가 풍기는 분위기에 가까운 건?",
      hint: "스스로 느끼는 느낌.",
      opts: [
        { t: "산뜻하다", v: 1 },
        { t: "발랄하다", v: 1 },
        { t: "묵직하다", v: 0 },
        { t: "깊다", v: 0 }
      ]
    },
    {
      axis: 2,
      q: "옷을 고를 때 끌리는 쪽은?",
      hint: "오늘 옷장을 열었을 때.",
      opts: [
        { t: "밝은 색, 가벼운 소재", v: 1 },
        { t: "편하고 캐주얼한 스타일", v: 1 },
        { t: "어두운 색, 단정한 핏", v: 0 },
        { t: "클래식하고 무게감 있게", v: 0 }
      ]
    },
    {
      axis: 2,
      q: "사람들이 나에게 자주 하는 말은?",
      hint: "칭찬이든 농담이든.",
      opts: [
        { t: "“같이 있으면 편해”", v: 1 },
        { t: "“웃기다, 재밌다”", v: 1 },
        { t: "“믿음이 간다”", v: 0 },
        { t: "“처음엔 무서웠다”", v: 0 }
      ]
    }
  ];

  var TYPES = {
    "111": {
      name: "레몬 소다",
      sub: "들어오는 순간 분위기가 밝아지는 사람",
      emoji: "🍋",
      colors: ["#F7D94C", "#FFE98A", "#FFF6D6"],
      keywords: ["밝다", "친근하다", "리액션 좋다"],
      desc: "웃음이 먼저 나오고 인사가 자연스럽습니다. 처음 보는 사람도 금방 편해지고, 어색한 자리에서 말문을 열어 주는 역할을 합니다. 밝은 에너지가 좋아서 사람들이 먼저 다가오지만, 가끔은 ‘이 사람은 힘들 때는 어떨까’ 궁금해하는 사람도 있습니다.",
      real: "속으로는 생각이 많고 집에 오면 조용합니다. 밝은 모습이 부담이 될까 봐 힘든 이야기는 잘 꺼내지 않습니다.",
      charm: "리액션이 진심이라 대화가 즐거워집니다. 칭찬을 아끼지 않아 상대의 기분을 올려 줍니다.",
      best: "모카 브라운",
      bestWhy: "당신의 밝음을 편안하게 받아 줍니다.",
      worst: "미드나잇 블랙",
      worstWhy: "차가운 반응에 기운이 빠집니다.",
      quote: "“안녕하세요! 어, 저 여기 처음인데요.”",
      link: "/picks/gift-outdoor.html",
      linkTitle: "선물·아웃도어 추천템",
      linkWhy: "밝은 분위기에 어울리는 나들이 준비물을 모았습니다."
    },
    "110": {
      name: "살구 크림",
      sub: "포근해서 자꾸 기대고 싶은 사람",
      emoji: "🍑",
      colors: ["#F2A97E", "#FFD3B0", "#FFEBDC"],
      keywords: ["따뜻하다", "편안하다", "믿음 간다"],
      desc: "목소리와 말투에 온기가 있습니다. 사람을 챙기는 게 자연스럽고, 대화할 때 상대의 말을 끝까지 듣습니다. 처음엔 수줍어 보이지만 한 번 친해지면 오래 가는 관계를 만듭니다.",
      real: "챙기는 데 익숙해서 정작 자기 이야기는 잘 안 합니다. 서운함을 참다가 한 번에 터지는 편입니다.",
      charm: "기억력이 좋아서 지난번에 한 말을 기억합니다. 그게 사람을 붙잡습니다.",
      best: "새벽 안개",
      bestWhy: "조용한 사람의 마음을 열게 합니다.",
      worst: "아이스 라떼",
      worstWhy: "차가운 말투에 상처를 오래 곱씹습니다.",
      quote: "“밥은 먹었어? …아니, 그냥 궁금해서.”",
      link: "/picks/kitchen-living.html",
      linkTitle: "주방·살림 추천템",
      linkWhy: "챙기기 좋아하는 사람에게 맞는 살림 목록입니다."
    },
    "101": {
      name: "민트 브리즈",
      sub: "산뜻한데 어딘가 선이 있는 사람",
      emoji: "🌿",
      colors: ["#7FD9C0", "#B9EEDF", "#E6FAF4"],
      keywords: ["산뜻하다", "센스 있다", "깔끔하다"],
      desc: "밝지만 들이대지 않습니다. 말은 가볍게, 태도는 단정합니다. 처음 보는 사람에게 호감을 주면서도 거리를 지켜서 ‘센스 있다’는 말을 자주 듣습니다.",
      real: "호감은 쉽게 주지만 마음을 여는 데는 시간이 걸립니다. 친해지기 전까지는 리액션이 조금 계산되어 있습니다.",
      charm: "분위기를 읽는 속도가 빠릅니다. 어색한 순간을 가볍게 넘기는 재주가 있습니다.",
      best: "딥 버건디",
      bestWhy: "무게를 더해 주는 사람과 균형이 맞습니다.",
      worst: "살구 크림",
      worstWhy: "서로의 온도 차이를 오해할 수 있습니다.",
      quote: "“괜찮아요, 그럴 수 있죠. 다음엔 이렇게 해봐요.”",
      link: "/picks/winter-home.html",
      linkTitle: "겨울 홈 무드 추천템",
      linkWhy: "산뜻한 분위기를 유지하는 홈 스타일링 목록입니다."
    },
    "100": {
      name: "아이스 라떼",
      sub: "똑부러지는 인상, 알고 보면 다정한 사람",
      emoji: "🧊",
      colors: ["#A9C6DE", "#D6E6F3", "#F2F8FC"],
      keywords: ["똑부러진다", "지적이다", "단정하다"],
      desc: "말이 짧고 정리되어 있습니다. 처음 보면 차갑다기보다 ‘일 잘할 것 같다’는 인상을 줍니다. 실제로는 챙길 건 챙기고, 자기 사람에게는 조용히 오래 잘합니다.",
      real: "감정 표현이 서툴러서 다정함이 전달되지 않을 때가 있습니다. 무뚝뚝한 말투가 오해를 만들기도 합니다.",
      charm: "말이 정확해서 믿음이 갑니다. 어려운 상황에서도 침착합니다.",
      best: "레몬 소다",
      bestWhy: "밝은 에너지가 당신의 말투를 부드럽게 풀어 줍니다.",
      worst: "딥 버건디",
      worstWhy: "둘 다 표현이 적어 거리감이 커집니다.",
      quote: "“결론부터 말하면, 그건 좀 어려울 것 같아.”",
      link: "/picks/desk-it.html",
      linkTitle: "데스크·IT 추천템",
      linkWhy: "단정한 인상에 맞는 데스크 셋업을 모았습니다."
    },
    "011": {
      name: "모카 브라운",
      sub: "말 붙이기 좋은, 은근한 사람",
      emoji: "☕",
      colors: ["#8B6F5A", "#C4A991", "#EADFD5"],
      keywords: ["편안하다", "은근하다", "말 붙이기 좋다"],
      desc: "조용하지만 어딘가 편안해서 사람들이 먼저 말을 겁니다. 튀지 않는데 기억에 남고, 자리에 한 명쯤 있으면 좋은 사람입니다. 처음 보면 무난해 보이지만 오래 볼수록 매력이 드러납니다.",
      real: "무난해 보이는 게 고민입니다. 존재감을 내고 싶지만 나서는 게 어색합니다.",
      charm: "들어주는 힘이 좋습니다. 말을 잘 끊지 않아 상대가 편하게 이야기합니다.",
      best: "레몬 소다",
      bestWhy: "당신의 차분함을 밝게 채워 줍니다.",
      worst: "미드나잇 블랙",
      worstWhy: "조용한 둘이라 대화가 시작되지 않습니다.",
      quote: "“저기… 이거 물어봐도 돼요?”",
      link: "/picks/start-alone.html",
      linkTitle: "혼자 시작하는 생활 준비물",
      linkWhy: "조용한 일상을 채우는 물건들을 골라 두었습니다."
    },
    "010": {
      name: "딥 버건디",
      sub: "분위기로 기억되는 사람",
      emoji: "🍷",
      colors: ["#7B2233", "#A8455A", "#E8C9D0"],
      keywords: ["분위기 있다", "카리스마", "중후하다"],
      desc: "말수는 많지 않은데 존재감이 있습니다. 목소리 톤과 시선이 차분해서 사람들이 조금 긴장합니다. 알고 보면 정이 많고, 한 번 마음을 주면 깊게 갑니다.",
      real: "긴장하게 만드는 인상이 부담스러울 때가 있습니다. 웃으면 반전 매력으로 분위기가 확 풀립니다.",
      charm: "말보다 태도로 신뢰를 줍니다. 결정적인 순간에 사람을 안심시킵니다.",
      best: "민트 브리즈",
      bestWhy: "산뜻한 사람이 당신의 무게를 가볍게 해 줍니다.",
      worst: "레몬 소다",
      worstWhy: "에너지 방향이 정반대라 서로 피곤할 수 있습니다.",
      quote: "“그건 좀 아니라고 생각해.” (조용히, 단호하게)",
      link: "/fortune-life/chemistry.html",
      linkTitle: "우리 둘 궁합 테스트",
      linkWhy: "분위기가 강한 사람끼리 궁합이 궁금하다면."
    },
    "001": {
      name: "새벽 안개",
      sub: "신비롭고 조용한, 알고 보면 섬세한 사람",
      emoji: "🌫️",
      colors: ["#9AA6BF", "#C9D2E2", "#EFF2F7"],
      keywords: ["신비롭다", "조용하다", "섬세하다"],
      desc: "말이 적고 표정 변화가 크지 않아 ‘무슨 생각을 하는지 모르겠다’는 말을 듣습니다. 실제로는 분위기와 표정을 세밀하게 읽고 있고, 마음에 든 사람에게만 조금씩 다가갑니다.",
      real: "오해받는 게 익숙해서 설명을 포기했습니다. 먼저 다가오는 사람에게는 의외로 금방 마음을 엽니다.",
      charm: "관찰력이 좋아서 말하지 않은 것도 알아챕니다. 그 섬세함이 위로가 됩니다.",
      best: "살구 크림",
      bestWhy: "먼저 다가와 주는 온기가 필요합니다.",
      worst: "민트 브리즈",
      worstWhy: "둘 다 거리를 두어 친해지기까지 오래 걸립니다.",
      quote: "“…………” (다 들었고, 다 생각 중)",
      link: "/fortune-life/today-fortune.html",
      linkTitle: "오늘의 운세",
      linkWhy: "조용한 하루의 기운을 가볍게 확인해 보세요."
    },
    "000": {
      name: "미드나잇 블랙",
      sub: "시크한 존재감, 말보다 분위기",
      emoji: "🌑",
      colors: ["#1E2230", "#3A4055", "#D5D9E3"],
      keywords: ["시크하다", "단호하다", "존재감 있다"],
      desc: "처음 보면 긴장되는 인상입니다. 말이 적고 표정이 정적이라 ‘무섭다’는 말도 듣습니다. 실제로는 기준이 명확하고, 마음에 들지 않으면 굳이 맞추지 않습니다. 그 태도가 오히려 신뢰가 되기도 합니다.",
      real: "차가운 인상 때문에 손해를 볼 때가 있습니다. 친해지면 의외로 장난기가 많습니다.",
      charm: "쉽게 흔들리지 않아 위기에서 믿음이 갑니다. 한마디가 무게 있게 들립니다.",
      best: "살구 크림",
      bestWhy: "따뜻한 사람이 당신의 긴장을 풀어 줍니다.",
      worst: "레몬 소다",
      worstWhy: "밝은 텐션을 맞추기 어려워 서로 지칩니다.",
      quote: "“그렇게까지 할 필요는 없어.”",
      link: "/fortune-life/saju.html",
      linkTitle: "무료 사주 풀이",
      linkWhy: "타고난 기질을 다른 각도에서 보고 싶다면."
    }
  };

  var quizEl = CT.$("#quiz");
  var resultEl = CT.$("#result");
  var qCount = CT.$("#qCount");
  var qPercent = CT.$("#qPercent");
  var qBar = CT.$("#qBar");
  var qNo = CT.$("#qNo");
  var qTitle = CT.$("#qTitle");
  var qHint = CT.$("#qHint");
  var qOpts = CT.$("#qOpts");
  var prevBtn = CT.$("#prevBtn");

  var idx = 0;
  var answers = new Array(Q.length).fill(null);
  var last = null;

  function render() {
    var q = Q[idx];
    qCount.textContent = (idx + 1) + " / " + Q.length;
    qPercent.textContent = Math.round((idx / Q.length) * 100) + "% 완료";
    qBar.style.width = (idx / Q.length) * 100 + "%";
    qNo.textContent = "Q" + (idx + 1);
    qTitle.textContent = q.q;
    qHint.textContent = q.hint || "";
    qOpts.innerHTML = "";

    q.opts.forEach(function (o, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "opt" + (answers[idx] === i ? " is-picked" : "");
      b.innerHTML = '<span class="k">' + "ABCD".charAt(i) + '</span><span class="t">' + CT.esc(o.t) + "</span>";
      b.addEventListener("click", function () { pick(i); });
      qOpts.appendChild(b);
    });

    prevBtn.disabled = idx === 0;
    if (idx === 0) prevBtn.classList.add("hide"); else prevBtn.classList.remove("hide");
  }

  function pick(i) {
    answers[idx] = i;
    var nodes = CT.$$(".opt", qOpts);
    nodes.forEach(function (n) { n.classList.remove("is-picked"); });
    if (nodes[i]) nodes[i].classList.add("is-picked");

    setTimeout(function () {
      if (idx < Q.length - 1) {
        idx += 1;
        render();
        quizEl.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        finish();
      }
    }, 230);
  }

  function compute() {
    var score = [0, 0, 0];
    var total = [0, 0, 0];
    answers.forEach(function (a, i) {
      var o = Q[i].opts[a] || Q[i].opts[0];
      var ax = Q[i].axis;
      total[ax] += 1;
      if (o.v === 1) score[ax] += 1;
    });
    var bits = score.map(function (s, i) { return total[i] ? (s * 2 >= total[i] ? 1 : 0) : 0; });
    var pct = score.map(function (s, i) { return total[i] ? Math.round((s / total[i]) * 100) : 0; });
    return { bits: bits, pct: pct, score: score };
  }

  function bar(label, pct, dark) {
    return '<div class="axis">' +
      '<div class="axis-head"><span class="lo">' + label + '</span><span class="mid">' + pct + '%</span></div>' +
      '<div class="axis-track' + (dark ? " on-dark" : "") + '"><i style="width:' + pct + '%"></i></div>' +
      "</div>";
  }

  function palette(t) {
    return '<div style="display:flex;justify-content:center;gap:8px;margin-top:12px;">' +
      t.colors.map(function (c) {
        return '<span style="display:inline-block;width:20px;height:20px;border-radius:50%;background:' + c +
          ';border:2px solid rgba(255,255,255,.6);"></span>';
      }).join("") + "</div>";
  }

  function showResult(bits, pct, score) {
    var key = bits.join("");
    var t = TYPES[key] || TYPES["111"];
    last = { key: key, type: t, pct: pct, score: score };

    CT.$("#resHero").innerHTML =
      '<div class="result-hero">' +
        '<span class="r-label">나의 첫인상 아우라</span>' +
        '<div class="r-emoji">' + t.emoji + "</div>" +
        "<h2>" + t.name + "</h2>" +
        '<p class="r-sub">' + t.sub + "</p>" +
        palette(t) +
        '<div class="axes on-dark-text">' +
          bar("밝기", pct[0], true) +
          bar("온기", pct[1], true) +
          bar("가벼움", pct[2], true) +
        "</div>" +
      "</div>";

    CT.$("#resBody").innerHTML =
      '<span class="type-badge">' + t.emoji + " " + t.name + "</span>" +
      "<h3>첫인상 키워드</h3>" +
      '<div class="tag-row" style="margin-top:8px;">' + t.keywords.map(function (x) { return "<span>" + x + "</span>"; }).join("") + "</div>" +
      "<h3>사람들이 처음 느끼는 나</h3><p>" + t.desc + "</p>" +
      "<h3>첫인상과 다른 점</h3><p>" + t.real + "</p>" +
      "<h3>호감 포인트</h3><p>" + t.charm + "</p>" +
      "<h3>내 아우라 축</h3>" +
      '<div class="axes" style="margin-top:10px;">' +
        '<div class="axis"><div class="axis-head"><span class="lo">차분</span><span class="mid">밝음 ' + pct[0] + '%</span><span class="hi">밝음</span></div><div class="axis-track"><i style="width:' + pct[0] + '%"></i></div></div>' +
        '<div class="axis"><div class="axis-head"><span class="lo">서늘함</span><span class="mid">따뜻함 ' + pct[1] + '%</span><span class="hi">따뜻함</span></div><div class="axis-track"><i style="width:' + pct[1] + '%"></i></div></div>' +
        '<div class="axis"><div class="axis-head"><span class="lo">묵직함</span><span class="mid">가벼움 ' + pct[2] + '%</span><span class="hi">가벼움</span></div><div class="axis-track"><i style="width:' + pct[2] + '%"></i></div></div>' +
      "</div>" +
      '<div class="match-grid">' +
        '<div class="match good"><b>잘 맞는 아우라</b><span>' + t.best + "</span></div>" +
        '<div class="match bad"><b>부딪히는 아우라</b><span>' + t.worst + "</span></div>" +
      "</div>" +
      '<p class="subtle" style="margin-top:8px;font-size:12.5px;color:var(--ink-3);">' + t.bestWhy + " " + t.worstWhy + "</p>" +
      '<div class="quote">' + t.quote + "<small>이 아우라가 실제로 할 법한 말</small></div>" +
      '<div class="tag-row">' + t.colors.map(function (c, i) { return "<span>" + ["메인", "서브", "라이트"][i] + " " + c + "</span>"; }).join("") + "</div>" +
      "<h3>이어서 보면 좋은 것</h3>" +
      '<div class="related" style="grid-template-columns:1fr;margin-top:10px;">' +
        '<a href="' + t.link + '"><strong>' + t.linkTitle + "</strong><span>" + t.linkWhy + "</span></a>" +
      "</div>";

    quizEl.classList.add("hide");
    resultEl.classList.remove("hide");
    CT.setHashCode(score.join("-"));
    resultEl.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function finish() {
    var r = compute();
    showResult(r.bits, r.pct, r.score);
  }

  function reset() {
    idx = 0;
    answers = new Array(Q.length).fill(null);
    last = null;
    resultEl.classList.add("hide");
    quizEl.classList.remove("hide");
    try { history.replaceState(null, "", location.pathname); } catch (e) { /* noop */ }
    render();
    quizEl.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  prevBtn.addEventListener("click", function () {
    if (idx > 0) { idx -= 1; render(); }
  });

  CT.$("#copyResult").addEventListener("click", function () {
    if (!last) return;
    var t = last.type;
    CT.copy(
      "[요즘 테스트] 첫인상 아우라 테스트\n" +
      "나의 아우라: " + t.emoji + " " + t.name + " (" + t.sub + ")\n" +
      "첫인상 키워드: " + t.keywords.join(" · ") + "\n" +
      "너는 뭐 나와: " + CT.resultUrl(last.score.join("-")),
      "결과를 복사했어요. 친구에게 붙여넣기!"
    );
  });

  CT.$("#shareResult").addEventListener("click", function () {
    if (!last) return;
    var t = last.type;
    CT.share({
      title: "첫인상 아우라 테스트",
      text: "내 첫인상 아우라는 " + t.emoji + " " + t.name + " — " + t.sub,
      url: CT.resultUrl(last.score.join("-"))
    });
  });

  CT.$("#retryBtn").addEventListener("click", reset);

  function applyHash() {
    var m = /^([0-3])-([0-3])-([0-3])$/.exec(CT.getHashCode() || "");
    if (!m) return false;
    var score = [parseInt(m[1], 10), parseInt(m[2], 10), parseInt(m[3], 10)];
    var pct = score.map(function (s) { return Math.round((s / 3) * 100); });
    var bits = score.map(function (s) { return s * 2 >= 3 ? 1 : 0; });
    showResult(bits, pct, score);
    return true;
  }

  if (!applyHash()) render();
  window.addEventListener("hashchange", function () { applyHash(); });
})();
