/* ==========================================================================
   멘탈 배터리 테스트 · 방전 유형 8종
   축: 사람/혼자 · 저전력/과열 · 정지/움직임 + 배터리 잔량
   ========================================================================== */
(function () {
  "use strict";

  /* 축 0: 1=혼자, 0=사람 / 축 1: 1=과열, 0=저전력 / 축 2: 1=움직임, 0=정지 */
  var Q = [
    {
      axis: 0,
      q: "주말에 가장 충전되는 건?",
      hint: "실제로 기분이 올라오는 쪽.",
      opts: [
        { t: "친구를 만나 수다 떨기", v: 0, d: 1 },
        { t: "가족·모임에서 사람들과 어울리기", v: 0, d: 0 },
        { t: "집에서 아무도 안 만나고 있기", v: 1, d: 0 },
        { t: "혼자 카페나 산책 다녀오기", v: 1, d: 1 }
      ]
    },
    {
      axis: 0,
      q: "이번 주에 약속이 세 개 잡혔다.",
      hint: "첫 반응으로.",
      opts: [
        { t: "설렌다. 다 나갈 수 있다", v: 0, d: 1 },
        { t: "좋다. 대신 다음 날은 쉬어야 한다", v: 0, d: 2 },
        { t: "하나는 취소하고 싶다", v: 1, d: 2 },
        { t: "다 취소하고 집에 있고 싶다", v: 1, d: 3 }
      ]
    },
    {
      axis: 0,
      q: "힘든 일이 생겼을 때 나는?",
      hint: "가장 먼저 하는 행동.",
      opts: [
        { t: "친구에게 바로 연락한다", v: 0, d: 0 },
        { t: "가족이나 가까운 사람과 통화한다", v: 0, d: 0 },
        { t: "혼자 정리될 때까지 생각한다", v: 1, d: 2 },
        { t: "아무에게도 말하지 않고 삭힌다", v: 1, d: 3 }
      ]
    },
    {
      axis: 1,
      q: "요즘 내 상태에 가장 가까운 건?",
      hint: "최근 며칠 기준으로.",
      opts: [
        { t: "아무것도 하기 싫고 멍하다", v: 0, d: 3 },
        { t: "잠만 자고 싶다", v: 0, d: 2 },
        { t: "일이든 취미든 계속 붙잡고 있다", v: 1, d: 2 },
        { t: "머리가 계속 돌아가서 잠이 늦다", v: 1, d: 2 }
      ]
    },
    {
      axis: 1,
      q: "스트레스를 받으면 나는?",
      hint: "겉으로 드러나는 반응.",
      opts: [
        { t: "말수가 줄고 축 처진다", v: 0, d: 3 },
        { t: "자고 나면 조금 나아진다", v: 0, d: 1 },
        { t: "오히려 텐션이 올라간다", v: 1, d: 1 },
        { t: "짜증이 확 올라온다", v: 1, d: 2 }
      ]
    },
    {
      axis: 1,
      q: "일이 한꺼번에 몰릴 때 나는?",
      hint: "지난번 그 상황을 떠올려 보세요.",
      opts: [
        { t: "우선순위만 겨우 처리한다", v: 0, d: 2 },
        { t: "하루만 미루고 싶다", v: 0, d: 2 },
        { t: "밤을 새워서라도 끝낸다", v: 1, d: 3 },
        { t: "완벽하게 하려다 시간이 터진다", v: 1, d: 2 }
      ]
    },
    {
      axis: 2,
      q: "기분이 가라앉을 때 나를 살리는 건?",
      hint: "실제로 효과가 있었던 것.",
      opts: [
        { t: "누워서 아무것도 안 한다", v: 0, d: 1 },
        { t: "따뜻하게 씻고 잔다", v: 0, d: 0 },
        { t: "밖에 나가 걷는다", v: 1, d: 0 },
        { t: "집을 정리하거나 몸을 움직인다", v: 1, d: 0 }
      ]
    },
    {
      axis: 2,
      q: "완전히 쉬는 날, 가장 하고 싶은 건?",
      hint: "아무도 뭐라 하지 않는다면.",
      opts: [
        { t: "침대에서 영상 보기", v: 0, d: 1 },
        { t: "계획 없이 멍때리기", v: 0, d: 0 },
        { t: "가까운 곳이라도 나가 걷기", v: 1, d: 0 },
        { t: "운동이나 취미에 시간 쓰기", v: 1, d: 0 }
      ]
    },
    {
      axis: 2,
      q: "에너지가 완전히 바닥일 때 나는?",
      hint: "솔직하게.",
      opts: [
        { t: "그냥 잔다", v: 0, d: 2 },
        { t: "아무것도 안 하고 멍하니 있다", v: 0, d: 2 },
        { t: "그래도 씻고 밖에 나가 본다", v: 1, d: 1 },
        { t: "가벼운 운동으로 분위기를 바꾼다", v: 1, d: 0 }
      ]
    }
  ];

  var TYPES = {
    "011": {
      name: "텐션 과부하",
      sub: "모임의 텐션 담당, 집에 오면 방전",
      emoji: "😵‍💫",
      desc: "사람을 만나면 에너지가 올라가서 말도 많아지고 분위기도 띄웁니다. 문제는 그 텐션이 오래가지 않는다는 것. 집에 돌아오는 길에 갑자기 말이 없어지고, 다음 날까지 피로가 남습니다. 즐거웠는데 왜 이렇게 지친가 싶은 유형입니다.",
      signs: ["모임 다음 날 일정이 있으면 후회한다", "대화가 끝나면 혼자 있고 싶다", "주말 약속이 두 개면 하나는 취소하고 싶다"],
      drain: "사람을 만나는 동안 올린 텐션을 내리는 데 시간이 걸립니다. 특히 처음 보는 사람이 많은 자리에서 에너지가 크게 나갑니다.",
      charge: ["모임 다음 날은 아무 일정 없는 날로 비워 두기", "모임 중간에 5분씩 밖에 나가 숨 돌리기", "귀가 후 30분은 아무 말도 하지 않기"],
      tags: ["#모임텐션", "#인싸피로", "#다음날방전", "#과열형"],
      best: "조용한 관찰자",
      bestWhy: "텐션을 올려 주지 않아도 대화가 이어집니다.",
      worst: "저전력 순응형",
      worstWhy: "당신의 텐션을 맞춰 주기 어려워 서로 피곤해집니다.",
      quote: "“오늘 진짜 재밌었어… 근데 내일은 아무도 만나기 싫어.”",
      link: "/health-calc/sleep.html",
      linkTitle: "수면 계산기",
      linkWhy: "모임 다음 날 몇 시간 자야 회복되는지 계산해 볼 수 있습니다."
    },
    "010": {
      name: "웃는 얼굴 과열기",
      sub: "겉은 괜찮은데 속은 끓고 있다",
      emoji: "🫠",
      desc: "힘들어도 티를 잘 안 냅니다. 웃고 맞장구치면서 속으로는 계산하고 참습니다. 그래서 주변이 보기엔 멀쩡한데, 어느 순간 톡 끊기듯 지칩니다. 화를 내지 않아서 더 쌓이는 유형입니다.",
      signs: ["‘괜찮아’를 하루에 여러 번 말한다", "집에 오면 아무 말도 하기 싫다", "별일 아닌데 눈물이 날 때가 있다"],
      drain: "참는 시간 자체가 에너지를 씁니다. 특히 부당한 일을 넘길 때 소모가 큽니다.",
      charge: ["하루 한 번 혼자 숨 돌리는 시간 만들기", "서운함을 한 문장으로 말해 보기", "퇴근 후 30분은 아무에게도 답하지 않기"],
      tags: ["#겉바속촉", "#감정노동", "#참는형", "#과열"],
      best: "조용한 관찰자",
      bestWhy: "말을 재촉하지 않아 마음을 열기 쉽습니다.",
      worst: "텐션 과부하",
      worstWhy: "당신이 참는 동안 상대는 눈치채지 못합니다.",
      quote: "“괜찮아요. 진짜로요.” (아닌데)",
      link: "/health-calc/caffeine.html",
      linkTitle: "카페인 계산기",
      linkWhy: "커피로 버티는 시간이 얼마나 되는지 확인해 보세요."
    },
    "001": {
      name: "조용한 관찰자",
      sub: "말수는 적지만 다 보고 있다",
      emoji: "👀",
      desc: "무리 안에서 앞에 나서기보다 흐름을 봅니다. 사람을 싫어하는 게 아니라 에너지를 아껴 쓰는 방식입니다. 필요한 순간에 한마디 하면 분위기가 정리되고, 소수와 깊게 이야기할 때 충전됩니다.",
      signs: ["모임에서 말수는 줄지만 집중은 하고 있다", "여럿보다 1:1 대화가 훨씬 편하다", "시끄러운 자리에서는 일찍 나오고 싶다"],
      drain: "큰 모임, 소음, 처음 보는 사람이 많은 자리에서 에너지가 빠릅니다.",
      charge: ["소수와 깊게 이야기하기", "짧은 산책으로 머리 비우기", "익숙한 장소에서의 루틴 지키기"],
      tags: ["#관찰자", "#말수적음", "#1대1선호", "#저전력"],
      best: "텐션 과부하",
      bestWhy: "상대가 분위기를 맡아 줘서 편하게 있을 수 있습니다.",
      worst: "생각 과열형",
      worstWhy: "둘 다 말이 적어 대화가 겉돌기 쉽습니다.",
      quote: "“듣고 있어요. 다 들었어요.”",
      link: "/picks/start-alone.html",
      linkTitle: "혼자 시작하는 생활 준비물",
      linkWhy: "혼자 있는 시간을 알차게 쓰는 목록입니다."
    },
    "000": {
      name: "저전력 순응형",
      sub: "나가긴 나가는데 집 생각이 난다",
      emoji: "😮‍💨",
      desc: "약속을 깨지 않으려고 나갑니다. 자리에서는 적당히 맞추고 웃지만, 속으로는 몇 시에 끝나는지 계산합니다. 싫어서가 아니라 지금 에너지가 없어서입니다. 그래서 혼자 있는 시간이 확보되면 금방 돌아옵니다.",
      signs: ["약속 전날부터 피곤하다", "나가면 즐겁지만 집에 가고 싶다", "취소하고 싶은 마음을 계속 누른다"],
      drain: "억지로 맞추는 사회적 시간과 이동 시간이 가장 크게 작용합니다.",
      charge: ["약속 다음 날은 아무 계획 없애기", "이동 시간을 줄이고 가까운 곳에서 만나기", "짧게 만나고 일찍 헤어지기"],
      tags: ["#억지약속", "#집이최고", "#저전력", "#회복필요"],
      best: "루틴 충전형",
      bestWhy: "조용한 루틴을 같이 지켜 줘서 편합니다.",
      worst: "텐션 과부하",
      worstWhy: "상대의 텐션을 맞추다 더 지칩니다.",
      quote: "“나갈게! …몇 시에 끝나?”",
      link: "/picks/winter-home.html",
      linkTitle: "겨울 집콕 준비물",
      linkWhy: "집에서 회복하는 시간을 조금 더 편하게 만들어 줍니다."
    },
    "111": {
      name: "혼자 불태우는 형",
      sub: "혼자 있을 때 오히려 과열된다",
      emoji: "🔥",
      desc: "사람이 없을 때 일이나 취미에 깊이 들어갑니다. 시작하면 끝을 봐야 하고, 밤을 새우는 것도 마다하지 않습니다. 성과는 좋지만 그 뒤에 오는 방전이 큽니다. 혼자 있는 시간이 회복이 아니라 소모로 바뀌는 유형입니다.",
      signs: ["새벽 2시까지 일하거나 취미에 몰입한다", "끝내고 나면 허무하다", "다음 날 일정을 망친다"],
      drain: "끝나는 시간을 정하지 않은 몰입이 가장 큰 소모입니다.",
      charge: ["끝나는 시간을 미리 정해 두기", "60분마다 일어나 몸 움직이기", "다음 날은 가벼운 일정만 두기"],
      tags: ["#몰입형", "#밤샘", "#혼자과열", "#번아웃주의"],
      best: "루틴 충전형",
      bestWhy: "루틴으로 과열을 식혀 줍니다.",
      worst: "생각 과열형",
      worstWhy: "둘 다 밤에 혼자 과열돼 잠을 잃습니다.",
      quote: "“이거만 끝내고 자야지.” (새벽 3시)",
      link: "/health-calc/caffeine.html",
      linkTitle: "카페인 계산기",
      linkWhy: "밤샘 뒤 남은 카페인이 잠을 얼마나 미루는지 볼 수 있습니다."
    },
    "110": {
      name: "생각 과열형",
      sub: "누워 있는데 머리는 제일 바쁘다",
      emoji: "🌀",
      desc: "몸은 쉬는데 머리가 계속 돌아갑니다. 오늘 한 말을 되감고, 내일 할 일을 미리 시뮬레이션합니다. 그러다 잠이 늦어지고 다음 날 피로가 쌓입니다. 혼자 있는 걸 좋아하지만 그 시간이 생각으로 가득 차면 회복이 되지 않습니다.",
      signs: ["누우면 생각이 많아진다", "대화를 다시 떠올린다", "잠들기까지 30분 이상 걸린다"],
      drain: "끝나지 않은 대화와 정해지지 않은 일이 계속 에너지를 먹습니다.",
      charge: ["생각을 종이에 꺼내 적기", "걱정하는 시간을 하루 15분으로 정하기", "생각보다 몸을 먼저 움직이기"],
      tags: ["#생각많은사람", "#잠못드는밤", "#혼자과열", "#오버싱킹"],
      best: "루틴 충전형",
      bestWhy: "정해진 루틴이 생각의 끝을 만들어 줍니다.",
      worst: "혼자 불태우는 형",
      worstWhy: "서로 밤을 새우는 방향으로 끌어당깁니다.",
      quote: "“그때 그 말을 왜 했지.” (새벽 1시)",
      link: "/health-calc/sleep.html",
      linkTitle: "수면 계산기",
      linkWhy: "지금 자면 몇 시간 자는지 확인하고 일단 눕는 데 도움이 됩니다."
    },
    "101": {
      name: "루틴 충전형",
      sub: "작은 루틴이 나를 다시 켠다",
      emoji: "🌱",
      desc: "혼자 조용히 몸을 움직일 때 회복됩니다. 산책, 운동, 정리, 요리처럼 손이 움직이는 일이 에너지를 채워 줍니다. 루틴이 깨지면 급격히 방전되지만 다시 루틴을 세우면 회복도 빠릅니다. 여덟 유형 중 가장 안정적으로 관리하는 편입니다.",
      signs: ["산책 다녀오면 기분이 풀린다", "집이 어질러지면 마음도 어지럽다", "루틴이 깨지면 하루가 무너진다"],
      drain: "갑작스러운 일정 변경과 계획 없는 주말이 루틴을 깨뜨립니다.",
      charge: ["아침 10분 산책", "하루 한 가지 손으로 하는 일", "주말 오전 루틴은 지키기"],
      tags: ["#루틴", "#산책", "#운동", "#혼자회복"],
      best: "저전력 순응형",
      bestWhy: "조용한 속도를 서로 이해합니다.",
      worst: "텐션 과부하",
      worstWhy: "갑작스러운 약속이 루틴을 깨뜨립니다.",
      quote: "“일단 나가서 걸으면 좀 나아져.”",
      link: "/picks/start-alone.html",
      linkTitle: "혼자 시작하는 생활 준비물",
      linkWhy: "루틴을 만들어 주는 작은 물건들을 모아 두었습니다."
    },
    "100": {
      name: "충전 중인 사람",
      sub: "지금은 아무것도 안 하는 게 회복",
      emoji: "🔋",
      desc: "에너지가 바닥이라 아무것도 하기 싫고 멍해집니다. 이건 게으름이 아니라 배터리가 실제로 비어서 그런 상태입니다. 이 유형에서는 ‘더 노력하기’가 오히려 역효과입니다. 아무것도 안 하는 시간을 허락하고 잠을 확보하는 것이 먼저입니다.",
      signs: ["씻는 것도 귀찮다", "연락이 오면 미루게 된다", "하루가 통째로 사라진 느낌"],
      drain: "스스로를 몰아붙이는 마음이 회복을 가장 늦춥니다.",
      charge: ["아무것도 안 하기 허용하기", "잠부터 채우기", "아주 작은 일 하나만 하기"],
      tags: ["#방전", "#회복기", "#멍때리기", "#쉬어가기"],
      best: "저전력 순응형",
      bestWhy: "같이 조용히 있어 줘서 부담이 없습니다.",
      worst: "혼자 불태우는 형",
      worstWhy: "쉬어야 할 때 과열을 부추깁니다.",
      quote: "“오늘은 아무것도 안 할 거야. 진짜로.”",
      link: "/picks/winter-home.html",
      linkTitle: "겨울 집콕 준비물",
      linkWhy: "집에서 아무것도 안 하기 좋은 환경을 만드는 목록입니다."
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
    var drain = 0;
    answers.forEach(function (a, i) {
      var o = Q[i].opts[a] || Q[i].opts[0];
      var ax = Q[i].axis;
      total[ax] += 1;
      if (o.v === 1) score[ax] += 1;
      drain += o.d || 0;
    });
    var maxDrain = Q.length * 3;
    var battery = Math.max(12, 100 - Math.round((drain / maxDrain) * 84));
    var bits = score.map(function (s, i) { return total[i] ? (s * 2 >= total[i] ? 1 : 0) : 0; });
    var pct = score.map(function (s, i) { return total[i] ? Math.round((s / total[i]) * 100) : 0; });
    return { bits: bits, pct: pct, score: score, battery: battery };
  }

  function batteryLabel(b) {
    if (b >= 85) return "충전 충분";
    if (b >= 70) return "양호";
    if (b >= 55) return "조금 부족";
    if (b >= 40) return "충전 필요";
    if (b >= 25) return "많이 방전";
    return "회복 우선";
  }

  function recoveryLabel(b) {
    if (b >= 70) return "하루면 회복돼요";
    if (b >= 55) return "하루 정도 필요해요";
    if (b >= 40) return "주말 하루가 필요해요";
    if (b >= 25) return "2~3일이 필요해요";
    return "일주일은 천천히 쉬어야 해요";
  }

  function bar(label, pct, dark) {
    return '<div class="axis">' +
      '<div class="axis-head"><span class="lo">' + label + '</span><span class="mid">' + pct + '%</span></div>' +
      '<div class="axis-track' + (dark ? " on-dark" : "") + '"><i style="width:' + pct + '%"></i></div>' +
      "</div>";
  }

  function showResult(bits, pct, score, battery) {
    var key = bits.join("");
    var t = TYPES[key] || TYPES["100"];
    last = { key: key, type: t, pct: pct, score: score, battery: battery };

    CT.$("#resHero").innerHTML =
      '<div class="result-hero">' +
        '<span class="r-label">나의 멘탈 유형</span>' +
        '<div class="r-emoji">' + t.emoji + "</div>" +
        "<h2>" + t.name + "</h2>" +
        '<p class="r-sub">' + t.sub + "</p>" +
        '<div class="axes on-dark-text">' +
          '<div class="axis"><div class="axis-head"><span class="lo">남은 멘탈 배터리</span><span class="mid">' + battery + "%</span></div>" +
          '<div class="axis-track on-dark"><i style="width:' + battery + '%"></i></div></div>' +
        "</div>" +
        '<p class="r-sub" style="margin-top:10px;font-size:13px;">' + batteryLabel(battery) + " · " + recoveryLabel(battery) + "</p>" +
      "</div>";

    CT.$("#resBody").innerHTML =
      '<span class="type-badge">' + t.emoji + " " + t.name + "</span>" +
      "<h3>남은 배터리</h3>" +
      '<p style="font-size:34px;font-weight:900;color:var(--brand-dark);letter-spacing:-.04em;line-height:1.1;margin-top:6px;">' + battery + "%</p>" +
      '<p class="subtle" style="color:var(--ink-3);font-size:13px;margin-top:4px;">' + batteryLabel(battery) + " · " + recoveryLabel(battery) + "</p>" +
      "<h3>내 에너지 축</h3>" +
      '<div class="axes" style="margin-top:10px;">' +
        '<div class="axis"><div class="axis-head"><span class="lo">사람</span><span class="mid">혼자 ' + pct[0] + '%</span><span class="hi">혼자</span></div><div class="axis-track"><i style="width:' + pct[0] + '%"></i></div></div>' +
        '<div class="axis"><div class="axis-head"><span class="lo">저전력</span><span class="mid">과열 ' + pct[1] + '%</span><span class="hi">과열</span></div><div class="axis-track"><i style="width:' + pct[1] + '%"></i></div></div>' +
        '<div class="axis"><div class="axis-head"><span class="lo">정지</span><span class="mid">움직임 ' + pct[2] + '%</span><span class="hi">움직임</span></div><div class="axis-track"><i style="width:' + pct[2] + '%"></i></div></div>' +
      "</div>" +
      "<h3>이런 사람이에요</h3><p>" + t.desc + "</p>" +
      "<h3>요즘 나에게 나타나는 신호</h3><ul>" + t.signs.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>" +
      "<h3>에너지가 새는 곳</h3><p>" + t.drain + "</p>" +
      "<h3>충전법</h3><ul>" + t.charge.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>" +
      '<div class="match-grid">' +
        '<div class="match good"><b>잘 맞는 유형</b><span>' + t.best + "</span></div>" +
        '<div class="match bad"><b>서로 지치는 유형</b><span>' + t.worst + "</span></div>" +
      "</div>" +
      '<p class="subtle" style="margin-top:8px;font-size:12.5px;color:var(--ink-3);">' + t.bestWhy + " " + t.worstWhy + "</p>" +
      '<div class="quote">' + t.quote + "<small>이 유형이 실제로 할 법한 말</small></div>" +
      '<div class="tag-row">' + t.tags.map(function (x) { return "<span>" + x + "</span>"; }).join("") + "</div>" +
      "<h3>이어서 보면 좋은 것</h3>" +
      '<div class="related" style="grid-template-columns:1fr;margin-top:10px;">' +
        '<a href="' + t.link + '"><strong>' + t.linkTitle + "</strong><span>" + t.linkWhy + "</span></a>" +
      "</div>" +
      '<p class="notice info" style="margin-top:14px;">이 결과는 재미와 자기 점검을 위한 것입니다. 번아웃이나 우울감이 2주 이상 이어지면 전문가 상담을 권합니다. 자살예방상담전화 109.</p>';

    quizEl.classList.add("hide");
    resultEl.classList.remove("hide");
    CT.setHashCode(score.join("-") + "-" + battery);
    resultEl.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function finish() {
    var r = compute();
    showResult(r.bits, r.pct, r.score, r.battery);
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
      "[요즘 테스트] 멘탈 배터리 테스트\n" +
      "나의 유형: " + t.emoji + " " + t.name + " (" + t.sub + ")\n" +
      "남은 멘탈 배터리: " + last.battery + "% · " + batteryLabel(last.battery) + "\n" +
      "에너지: 사람 " + (100 - last.pct[0]) + "% · 과열 " + last.pct[1] + "% · 움직임 " + last.pct[2] + "%\n" +
      "너는 뭐 나와: " + CT.resultUrl(last.score.join("-") + "-" + last.battery),
      "결과를 복사했어요. 친구에게 붙여넣기!"
    );
  });

  CT.$("#shareResult").addEventListener("click", function () {
    if (!last) return;
    var t = last.type;
    CT.share({
      title: "멘탈 배터리 테스트",
      text: "내 멘탈 유형은 " + t.emoji + " " + t.name + " — 남은 배터리 " + last.battery + "%",
      url: CT.resultUrl(last.score.join("-") + "-" + last.battery)
    });
  });

  CT.$("#retryBtn").addEventListener("click", reset);

  function applyHash() {
    var m = /^([0-3])-([0-3])-([0-3])-(\d{1,3})$/.exec(CT.getHashCode() || "");
    if (!m) return false;
    var score = [parseInt(m[1], 10), parseInt(m[2], 10), parseInt(m[3], 10)];
    var battery = Math.min(100, Math.max(12, parseInt(m[4], 10)));
    var pct = score.map(function (s) { return Math.round((s / 3) * 100); });
    var bits = score.map(function (s) { return s * 2 >= 3 ? 1 : 0; });
    showResult(bits, pct, score, battery);
    return true;
  }

  if (!applyHash()) render();
  window.addEventListener("hashchange", function () { applyHash(); });
})();
