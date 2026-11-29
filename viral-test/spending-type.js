/* ==========================================================================
   소비 습관 테스트 · 지갑 속 캐릭터 8종
   축: 계획/즉흥 · 짠테크/플렉스 · 실용/경험
   ========================================================================== */
(function () {
  "use strict";

  /* 축 0: 1=계획, 0=즉흥 / 축 1: 1=짠테크, 0=플렉스 / 축 2: 1=실용, 0=경험 */
  var AXES = [
    { key: "plan", lo: "즉흥", hi: "계획", label: "소비 계획" },
    { key: "save", lo: "플렉스", hi: "짠테크", label: "지갑 성향" },
    { key: "util", lo: "경험", hi: "실용", label: "돈 쓰는 목적" }
  ];

  var Q = [
    {
      axis: 0,
      q: "장바구니에 물건을 담았다. 보통 어떻게 되나?",
      hint: "실제로 결제까지 가는 비율로.",
      opts: [
        { t: "일주일쯤 두고 보다가 대부분 지운다", v: 1 },
        { t: "필요한 것만 미리 목록에 적어 두고 산다", v: 1 },
        { t: "그날 기분이 좋으면 바로 결제한다", v: 0 },
        { t: "세일이 끝나기 전에 일단 산다", v: 0 }
      ]
    },
    {
      axis: 0,
      q: "월급이 들어온 날, 가장 먼저 하는 일은?",
      hint: "통장을 열었을 때의 순서.",
      opts: [
        { t: "저축·고정지출을 먼저 빼고 남은 돈을 본다", v: 1 },
        { t: "이번 달 카드값과 약속을 정리해 둔다", v: 1 },
        { t: "일단 맛있는 걸 먹고 생각한다", v: 0 },
        { t: "사고 싶었던 걸 하나 지른다", v: 0 }
      ]
    },
    {
      axis: 0,
      q: "여행을 갈 때 나는?",
      hint: "계획과 즉흥 중 가까운 쪽.",
      opts: [
        { t: "숙소·동선·예산을 미리 정해 둔다", v: 1 },
        { t: "큰 틀만 정하고 세부는 그때 정한다", v: 1 },
        { t: "가서 발길 닿는 대로 다닌다", v: 0 },
        { t: "당일 아침에 뭐 할지 정한다", v: 0 }
      ]
    },
    {
      axis: 1,
      q: "친구가 '이거 진짜 좋아' 하며 8만 원짜리를 추천했다.",
      hint: "지금 필요하지는 않은 물건.",
      opts: [
        { t: "좋아 보여도 가격부터 보고 고민한다", v: 1 },
        { t: "더 싼 곳이나 중고를 먼저 찾아본다", v: 1 },
        { t: "친구가 좋다면 믿고 산다", v: 0 },
        { t: "다음에 필요해지면 그때 산다…며 사버린다", v: 0 }
      ]
    },
    {
      axis: 1,
      q: "커피값, 나에게 어느 쪽이 가까운가?",
      hint: "하루 지출을 떠올려 보세요.",
      opts: [
        { t: "가능하면 집이나 회사 커피로 해결한다", v: 1 },
        { t: "쿠폰·적립이 있을 때만 사 먹는다", v: 1 },
        { t: "하루 한두 잔은 그냥 산다", v: 0 },
        { t: "기분 좋으면 디저트까지 산다", v: 0 }
      ]
    },
    {
      axis: 1,
      q: "갖고 싶은 게 생겼을 때 나는?",
      hint: "가격과 마음 사이에서.",
      opts: [
        { t: "예산 안에 들어오는지 먼저 계산한다", v: 1 },
        { t: "반값 딜이 나올 때까지 기다린다", v: 1 },
        { t: "지금 마음이 중요하다고 생각한다", v: 0 },
        { t: "쓸 돈이 있으면 쓴다", v: 0 }
      ]
    },
    {
      axis: 2,
      q: "돈을 쓸 때 더 끌리는 쪽은?",
      hint: "같은 금액이라면.",
      opts: [
        { t: "오래 쓰는 물건, 확실한 기능", v: 1 },
        { t: "생활이 편해지는 실용템", v: 1 },
        { t: "여행·공연·맛집 같은 기억", v: 0 },
        { t: "사람들과 함께한 시간", v: 0 }
      ]
    },
    {
      axis: 2,
      q: "10만 원이 생겼다. 가장 먼저 드는 생각은?",
      hint: "정답은 없어요.",
      opts: [
        { t: "필요한 생활용품부터 산다", v: 1 },
        { t: "저축하거나 비상금에 넣는다", v: 1 },
        { t: "맛있는 거 먹거나 짧게 여행 간다", v: 0 },
        { t: "보고 싶던 공연·전시를 예약한다", v: 0 }
      ]
    },
    {
      axis: 2,
      q: "물건을 살 때 가장 중요하게 보는 것은?",
      hint: "하나만 고른다면.",
      opts: [
        { t: "가격 대비 성능과 내구성", v: 1 },
        { t: "집에서 얼마나 자주 쓸지", v: 1 },
        { t: "사고 나서의 기분과 설렘", v: 0 },
        { t: "누구와 함께 즐길 수 있는지", v: 0 }
      ]
    }
  ];

  var TYPES = {
    "111": {
      name: "냉장고 파먹기 장인",
      sub: "안 쓰는 게 가장 확실한 절약",
      emoji: "🥬",
      desc: "냉장고에 있는 걸로 한 끼를 만들고, 오래된 가전은 고쳐 씁니다. 결제 전에 최소 세 곳을 비교하고, 배송비가 아까우면 그냥 안 삽니다. 통장 잔고는 늘 안정적이지만, 가끔은 '이 정도면 좀 써도 되지 않나' 싶은 순간에도 손이 잘 안 갑니다.",
      inner: "속마음은 “쓰면 아깝고, 아끼면 안심된다”에 가깝습니다. 지출 자체가 불안을 만들기 때문에, 사고 나서도 더 싼 곳이 있었는지 검색하게 됩니다.",
      habit: "장바구니에 담아 두고 일주일 뒤 정리하는 편이고, 그사이 대부분 지웁니다. 친구가 좋다고 한 물건도 가격을 보고 나서 결정합니다.",
      tips: [
        "월 1회 ‘품질 예산’을 따로 두세요. 아껴서 삶의 질이 떨어지면 오래 못 갑니다.",
        "아낀 돈의 목적지를 정해 두세요. 목적 없는 절약은 성과가 눈에 안 보입니다.",
        "비교에 쓰는 시간을 10분으로 제한하세요. 3천 원 아끼려 30분 쓰면 손해입니다."
      ],
      tags: ["#냉장고파먹기", "#가성비장인", "#무지출", "#비교필수"],
      best: "알뜰 여행 플래너",
      bestWhy: "같이 있으면 여행 경비가 절반으로 줄어듭니다.",
      worst: "오늘만 사는 사람",
      worstWhy: "한 명이 아끼고 한 명이 쓰면 계산이 계속 어긋납니다.",
      quote: "“반값이면 사야지… 아니, 안 사면 100% 할인.”",
      link: "/picks/",
      linkTitle: "생활 준비물 추천템 7개 테마",
      linkWhy: "살 것만 골라 둔 목록이라 비교 시간을 줄여 줍니다."
    },
    "110": {
      name: "알뜰 여행 플래너",
      sub: "경험은 사되, 바가지 없이",
      emoji: "✈️",
      desc: "여행·공연·맛집처럼 기억에 남는 일에는 지갑을 열지만, 그 안에서 최대한 효율을 뽑습니다. 얼리버드와 적립, 제휴 할인을 미리 조합해 두고, 현지에서는 아끼려고 스트레스받지 않습니다.",
      inner: "속마음은 “비싸게 사는 건 억울하지만, 안 가보는 건 더 억울하다”입니다. 그래서 정보 수집을 게을리하지 않습니다.",
      habit: "예약 전에 할인 코드부터 찾고, 숙소는 후기 수를 보고 고릅니다. 다녀와서는 경비를 정리해 다음 여행 예산에 반영합니다.",
      tips: [
        "적립·쿠폰은 자동화하세요. 사람이 매번 챙기면 피곤해서 오래 못 갑니다.",
        "여행 예산에 ‘체험비’를 따로 두세요. 그 돈은 아끼지 않아도 됩니다.",
        "정보 수집 시간을 정해 두세요. 검색이 길어지면 설렘이 줄어듭니다."
      ],
      tags: ["#얼리버드", "#적립생활", "#여행예산", "#가성비여행"],
      best: "큰돈 플래너",
      bestWhy: "큰 지출을 계획하는 감각이 닮아 준비가 편합니다.",
      worst: "기분 전환 쇼퍼",
      worstWhy: "즉흥 결제가 여행 예산을 계속 흔듭니다.",
      quote: "“비싼 건 싫지만, 안 가보는 건 더 싫어.”",
      link: "/picks/gift-outdoor.html",
      linkTitle: "선물·아웃도어 추천템",
      linkWhy: "여행과 나들이 준비물을 한 번에 볼 수 있습니다."
    },
    "101": {
      name: "큰돈 플래너",
      sub: "평소엔 조용히, 큰 것엔 확실히",
      emoji: "🛋️",
      desc: "커피 몇 잔은 아끼지만 가전·가구·노트북처럼 오래 쓰는 물건에는 제대로 씁니다. 살 때 스펙과 A/S를 꼼꼼히 보고, 한 번 사면 오래 씁니다. 대신 큰 지출이 몰리는 달에는 현금이 팍 줄어듭니다.",
      inner: "속마음은 “싼 걸 여러 번 사느니 좋은 걸 한 번 사자”입니다. 그래서 소액 결제에는 무덤덤하고, 큰 결제 앞에서만 진지해집니다.",
      habit: "사기 전에 최소 일주일은 고민하고, 그사이 리뷰와 가격 변동을 봅니다. 사고 나면 “이걸 왜 진작 안 샀지”라고 말합니다.",
      tips: [
        "큰 지출은 3개월 분할 적립으로 준비하세요. 한 달에 몰리면 통장이 흔들립니다.",
        "소액 결제도 월 합계로 보세요. 큰돈만 관리하면 새는 돈을 놓칩니다.",
        "구매 후 30일 가격 보호와 환불 규정을 확인하세요."
      ],
      tags: ["#큰돈결제", "#오래쓰는물건", "#스펙비교", "#가전러"],
      best: "냉장고 파먹기 장인",
      bestWhy: "생활비를 아껴 주는 사람과 함께하면 큰 지출이 편해집니다.",
      worst: "번개 지출러",
      worstWhy: "즉흥 지출이 큰 지출 계획을 자주 깨뜨립니다.",
      quote: "“커피는 아껴도 노트북은 제대로.”",
      link: "/picks/desk-it.html",
      linkTitle: "데스크·IT 추천템",
      linkWhy: "오래 쓰는 장비를 고르는 기준을 정리해 두었습니다."
    },
    "100": {
      name: "예약 장인",
      sub: "돈으로 시간과 기억을 산다",
      emoji: "🎟️",
      desc: "여행·공연·전시·맛집 예약을 미리 해 두고 그날을 오래 기다립니다. 가격보다 ‘얼마나 좋은 경험이냐’를 먼저 보고, 예약이 차면 조금 비싸게라도 잡습니다. 대신 취소가 어려운 예약이 쌓이면 일정이 숙제가 됩니다.",
      inner: "속마음은 “기회는 오늘 오지 않을 수 있다”입니다. 놓치는 것에 대한 두려움이 지갑을 여는 힘입니다.",
      habit: "알림을 켜 두고 오픈런을 합니다. 예약 후에는 캘린더에 바로 넣고, 함께 갈 사람에게 일정을 공유합니다.",
      tips: [
        "예약 전 취소·변경 규정을 먼저 확인하세요. 싼 예약이 더 비쌀 때가 있습니다.",
        "한 달 예약은 두 건까지만. 일정이 많으면 경험이 아니라 소화가 됩니다.",
        "예약금과 현장 지출을 나눠 예산을 잡으세요."
      ],
      tags: ["#오픈런", "#예약필수", "#경험소비", "#캘린더정리"],
      best: "알뜰 여행 플래너",
      bestWhy: "같이 준비하면 일정과 가격이 모두 촘촘해집니다.",
      worst: "세일 탐정",
      worstWhy: "반값 딜을 따라가다 예약 일정이 자꾸 바뀝니다.",
      quote: "“예약 안 해두면 못 갈 것 같아서.”",
      link: "/fortune-life/today-fortune.html",
      linkWhy: "나들이 날짜를 고를 때 가볍게 참고하기 좋습니다.",
      linkTitle: "오늘의 운세"
    },
    "011": {
      name: "세일 탐정",
      sub: "필요 없어도 반값이면 일단 담는다",
      emoji: "🕵️",
      desc: "세일 알림이 오면 손이 먼저 갑니다. 원래 살 생각이 없던 물건도 ‘이 가격이면’ 싶으면 결제하고, 나중에 안 쓰는 경우도 있습니다. 대신 진짜 필요한 것의 최저가는 정확히 알고 있어서, 급할 때는 실속 있게 삽니다.",
      inner: "속마음은 “지금 안 사면 손해”입니다. 할인율이 만족감을 만들기 때문에, 사고 난 뒤의 사용 여부는 잘 따져보지 않습니다.",
      habit: "장바구니에 스무 개가 기본이고, 알림이 울리면 10분 안에 결제합니다. 안 쓴 물건은 “언젠가 쓰겠지” 하며 서랍에 들어갑니다.",
      tips: [
        "장바구니 72시간 규칙을 쓰세요. 3일 뒤에도 사고 싶으면 진짜입니다.",
        "결제 전에 ‘지금 없으면 불편한가’를 한 번 묻세요.",
        "세일 알림은 필요한 카테고리만 켜 두세요."
      ],
      tags: ["#핫딜사냥", "#반값", "#장바구니20개", "#즉시결제"],
      best: "냉장고 파먹기 장인",
      bestWhy: "아껴 주는 사람과 있으면 안 쓰는 물건이 줄어듭니다.",
      worst: "오늘만 사는 사람",
      worstWhy: "둘 다 즉흥이라 할인만 보고 지출이 늘어납니다.",
      quote: "“안 사면 손해잖아. 쓰는지는 나중에 생각하자.”",
      link: "/picks/",
      linkTitle: "가성비 추천템 7개 테마",
      linkWhy: "정말 사도 되는 것만 골라 두었습니다."
    },
    "010": {
      name: "번개 지출러",
      sub: "즉흥이지만 가성비는 놓치지 않는다",
      emoji: "⚡",
      desc: "친구 연락 한 통에 바로 나가고, 그 자리에서 가장 괜찮은 가격을 찾습니다. 계획은 없지만 크게 쓰지도 않아서 통장이 망가지지는 않습니다. 문제는 당일 약속이 잦은 주에 교통비와 식비가 조용히 불어난다는 점입니다.",
      inner: "속마음은 “재밌는 건 지금뿐”입니다. 계획을 세우면 설렘이 줄어든다고 느낍니다.",
      habit: "약속이 잡히면 리뷰와 가격을 5분 안에 검색하고, 쿠폰이 있으면 바로 씁니다. 집에 와서 내역을 보면 생각보다 많이 나와 있습니다.",
      tips: [
        "주말 예산을 현금이나 선불카드로 정해 두세요. 보이는 한도가 즉흥을 줄입니다.",
        "약속 전에 이동·식비 평균을 알고 있으면 충격이 줄어듭니다.",
        "한 달에 한 번 결제 내역을 카테고리로 보세요."
      ],
      tags: ["#당일약속", "#즉흥모임", "#가성비", "#주말지출"],
      best: "기분 전환 쇼퍼",
      bestWhy: "가벼운 지출을 서로 이해해서 스트레스가 없습니다.",
      worst: "냉장고 파먹기 장인",
      worstWhy: "아껴 주는 사람에게는 당일 지출이 부담으로 보입니다.",
      quote: "“나갈까? 좋아, 30분 뒤에 봐.”",
      link: "/picks/gift-outdoor.html",
      linkTitle: "나들이·아웃도어 추천템",
      linkWhy: "당일 나들이 준비물을 빠르게 고를 수 있습니다."
    },
    "001": {
      name: "기분 전환 쇼퍼",
      sub: "스트레스 받으면 작은 걸 산다",
      emoji: "🍰",
      desc: "큰돈은 잘 안 쓰지만, 기분이 가라앉으면 디저트·소품·앱 결제처럼 작은 소비로 기분을 바꿉니다. 한 번은 작아도 반복되면 월말에 꽤 큰 금액이 됩니다. 대신 자기 기분을 빨리 회복하는 방법을 알고 있는 유형입니다.",
      inner: "속마음은 “이 정도면 괜찮아”입니다. 소액이라 죄책감이 적어서 같은 패턴이 반복됩니다.",
      habit: "힘든 날에는 퇴근길에 뭔가 하나 삽니다. 사고 나면 기분이 나아지고, 다음 날엔 왜 샀는지 잘 기억이 안 납니다.",
      tips: [
        "소액 결제 월 한도를 정하세요. 3만 원처럼 구체적인 숫자가 좋습니다.",
        "기분 전환 수단을 소비 말고 두 개 더 만들어 두세요. 산책·샤워·통화처럼.",
        "구독 결제는 분기마다 내역을 확인하세요."
      ],
      tags: ["#소확행", "#디저트", "#스트레스소비", "#소액반복"],
      best: "번개 지출러",
      bestWhy: "작은 지출을 서로 봐줘서 기분 전환이 편합니다.",
      worst: "알뜰 여행 플래너",
      worstWhy: "효율을 중시하는 사람에겐 반복 소액이 이해되지 않습니다.",
      quote: "“3천 원인데 뭐. 기분이 나아지면 된 거지.”",
      link: "/health-calc/caffeine.html",
      linkTitle: "카페인 계산기",
      linkWhy: "오늘 커피를 몇 잔 마셨는지 세어 볼 수 있습니다."
    },
    "000": {
      name: "오늘만 사는 사람",
      sub: "지금 재밌으면 결제한다",
      emoji: "🎈",
      desc: "계획보다 지금의 기분을 믿습니다. 여행·모임·취미에 아낌없이 쓰고, 결제할 때 통장 잔고를 확인하는 편입니다. 살아 있는 느낌이 확실하지만, 고정지출이 겹치는 달에는 카드값을 보고 놀라기도 합니다.",
      inner: "속마음은 “아끼다가 못 쓰면 어떡해”입니다. 그래서 미래보다 지금의 만족을 먼저 봅니다.",
      habit: "마음에 들면 일단 결제하고, 나중에 할부를 정리합니다. 구독 서비스는 가입한 걸 잊고 몇 달씩 냅니다.",
      tips: [
        "고정지출 목록을 먼저 만들어 중복 구독을 정리하세요. 효과가 가장 큽니다.",
        "큰 결제 전에는 통장 잔고와 다음 카드값을 함께 보세요.",
        "연말정산과 적립 혜택을 챙기면 같은 소비로 조금 돌려받습니다."
      ],
      tags: ["#YOLO", "#지금이중요", "#구독부자", "#경험우선"],
      best: "예약 장인",
      bestWhy: "미리 준비해 주는 사람과 있으면 여행이 훨씬 알찹니다.",
      worst: "냉장고 파먹기 장인",
      worstWhy: "한 명이 아끼고 한 명이 쓰면 갈등이 반복됩니다.",
      quote: "“내일 아끼면 되지, 오늘은 하고 싶어.”",
      link: "/picks/yearend-tax.html",
      linkTitle: "연말정산 준비물",
      linkWhy: "돌려받을 건 챙기는 것이 가장 확실한 절약입니다."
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
      var picked = answers[idx] === o.v && answers[idx] !== null;
      var b = document.createElement("button");
      b.type = "button";
      b.className = "opt" + (picked ? " is-picked" : "");
      b.innerHTML = '<span class="k">' + "ABCD".charAt(i) + '</span><span class="t">' + CT.esc(o.t) + "</span>";
      b.addEventListener("click", function () { pick(i); });
      qOpts.appendChild(b);
    });

    prevBtn.disabled = idx === 0;
    if (idx === 0) prevBtn.classList.add("hide"); else prevBtn.classList.remove("hide");
  }

  function pick(i) {
    answers[idx] = Q[idx].opts[i].v;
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

  function bitsFromAnswers() {
    var score = [0, 0, 0];
    var total = [0, 0, 0];
    answers.forEach(function (v, i) {
      var ax = Q[i].axis;
      total[ax] += 1;
      if (v === 1) score[ax] += 1;
    });
    var bits = score.map(function (s, i) {
      if (total[i] === 0) return 0;
      return s * 2 >= total[i] ? 1 : 0;
    });
    var pct = score.map(function (s, i) {
      return total[i] ? Math.round((s / total[i]) * 100) : 0;
    });
    return { bits: bits, pct: pct, score: score };
  }

  function bar(label, pct, dark) {
    return '<div class="axis">' +
      '<div class="axis-head"><span class="lo">' + label + '</span><span class="mid">' + pct + '%</span></div>' +
      '<div class="axis-track' + (dark ? " on-dark" : "") + '"><i style="width:' + pct + '%"></i></div>' +
      "</div>";
  }

  function showResult(bits, pct, score) {
    var key = bits.join("");
    var t = TYPES[key] || TYPES["111"];
    last = { key: key, type: t, pct: pct, score: score };

    CT.$("#resHero").innerHTML =
      '<div class="result-hero">' +
        '<span class="r-label">나의 지갑 캐릭터</span>' +
        '<div class="r-emoji">' + t.emoji + "</div>" +
        "<h2>" + t.name + "</h2>" +
        '<p class="r-sub">' + t.sub + "</p>" +
        '<div class="axes on-dark-text">' +
          bar("계획", pct[0], true) +
          bar("짠테크", pct[1], true) +
          bar("실용", pct[2], true) +
        "</div>" +
      "</div>";

    CT.$("#resBody").innerHTML =
      '<span class="type-badge">' + t.emoji + " " + t.name + "</span>" +
      "<h3>내 소비 축</h3>" +
      '<div class="axes" style="margin-top:10px;">' +
        '<div class="axis"><div class="axis-head"><span class="lo">즉흥</span><span class="mid">계획 ' + pct[0] + "%</span><span class=\"hi\">계획</span></div>" +
        '<div class="axis-track"><i style="width:' + pct[0] + '%"></i></div></div>' +
        '<div class="axis"><div class="axis-head"><span class="lo">플렉스</span><span class="mid">짠테크 ' + pct[1] + "%</span><span class=\"hi\">짠테크</span></div>" +
        '<div class="axis-track"><i style="width:' + pct[1] + '%"></i></div></div>' +
        '<div class="axis"><div class="axis-head"><span class="lo">경험</span><span class="mid">실용 ' + pct[2] + "%</span><span class=\"hi\">실용</span></div>" +
        '<div class="axis-track"><i style="width:' + pct[2] + '%"></i></div></div>' +
      "</div>" +
      "<h3>이런 사람이에요</h3><p>" + t.desc + "</p>" +
      "<p>" + t.inner + "</p>" +
      "<h3>돈 쓰는 장면</h3><p>" + t.habit + "</p>" +
      "<h3>한 달 소비 처방</h3><ul>" + t.tips.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>" +
      '<div class="match-grid">' +
        '<div class="match good"><b>잘 맞는 유형</b><span>' + t.best + "</span></div>" +
        '<div class="match bad"><b>예산이 부딪히는 유형</b><span>' + t.worst + "</span></div>" +
      "</div>" +
      '<p class="subtle" style="margin-top:8px;font-size:12.5px;color:var(--ink-3);">' + t.bestWhy + " " + t.worstWhy + "</p>" +
      '<div class="quote">' + t.quote + "<small>이 유형이 실제로 할 법한 말</small></div>" +
      '<div class="tag-row">' + t.tags.map(function (x) { return "<span>" + x + "</span>"; }).join("") + "</div>" +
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
    var r = bitsFromAnswers();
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

  function summaryText() {
    var t = last.type;
    return "[요즘 테스트] 소비 습관 테스트\n" +
      "나의 지갑 캐릭터: " + t.emoji + " " + t.name + " (" + t.sub + ")\n" +
      "계획 " + last.pct[0] + "% · 짠테크 " + last.pct[1] + "% · 실용 " + last.pct[2] + "%\n";
  }

  CT.$("#copyResult").addEventListener("click", function () {
    if (!last) return;
    CT.copy(summaryText() + "너는 뭐 나와: " + CT.resultUrl(last.key), "결과를 복사했어요. 친구에게 붙여넣기!");
  });

  CT.$("#shareResult").addEventListener("click", function () {
    if (!last) return;
    var t = last.type;
    CT.share({
      title: "소비 습관 테스트",
      text: "내 지갑 캐릭터는 " + t.emoji + " " + t.name + " — " + t.sub,
      url: CT.resultUrl(last.key)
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
