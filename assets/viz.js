/* ==========================================================================
   생활 도구 포털 — 시각화 모듈 (viz.js)
   · 계산 결과를 SVG 도넛 / 막대 / 누적 막대 / 게이지 / 성장 곡선으로 그립니다.
   · 값은 모두 화면에 이미 계산된 결과 DOM에서 읽어 옵니다(계산 로직을 건드리지 않음).
   · 입력이 바뀌면 MutationObserver로 자동 갱신되며, 외부 라이브러리를 쓰지 않습니다.
   · 계산은 여전히 브라우저 안에서만 이뤄지고, 어떤 값도 전송하지 않습니다.
   ========================================================================== */
(function () {
  'use strict';

  var NS = 'http://www.w3.org/2000/svg';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------------- utils */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function num(v) {
    if (typeof v === 'number') return v;
    var t = String(v == null ? '' : v).replace(/,/g, '').replace(/[^0-9.\-]/g, '');
    var n = parseFloat(t);
    return isFinite(n) ? n : 0;
  }
  function txt(id) { var el = document.getElementById(id); return el ? el.textContent : ''; }
  function val(id) { return num(txt(id)); }
  function fmt(n) {
    var x = Math.round(Number(n) || 0);
    return x.toLocaleString('ko-KR');
  }
  function won(n) { return fmt(n) + '원'; }
  function shortWon(n) {
    var a = Math.abs(Number(n) || 0);
    if (a >= 100000000) return (n / 100000000).toFixed(a >= 1000000000 ? 0 : 1).replace(/\.0$/, '') + '억';
    if (a >= 10000) return Math.round(n / 10000).toLocaleString('ko-KR') + '만';
    return fmt(n);
  }
  function el(tag, attrs, parent) {
    var n = document.createElementNS(NS, tag);
    if (attrs) for (var k in attrs) if (attrs.hasOwnProperty(k)) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  function cssVar(name, fallback) {
    var v = getComputedStyle(document.body).getPropertyValue(name);
    return (v && v.trim()) || fallback;
  }

  /* ------------------------------------------------------------ renderers */
  /* 도넛: segments[{label,value,color}], center{label,value} */
  function donut(host, spec) {
    var size = spec.size || 190;
    var r = size / 2 - 16;
    var c = size / 2;
    var thick = spec.thick || 18;
    var total = spec.segments.reduce(function (a, s) { return a + Math.max(0, s.value); }, 0);
    if (!(total > 0)) total = 1;

    var svg = el('svg', {
      viewBox: '0 0 ' + size + ' ' + size, width: size, height: size,
      class: 'viz-donut', focusable: 'false', 'aria-hidden': 'true'
    });
    el('circle', { cx: c, cy: c, r: r, fill: 'none', stroke: '#eef0f4', 'stroke-width': thick }, svg);

    var circ = 2 * Math.PI * r;
    var acc = 0;
    spec.segments.forEach(function (s, i) {
      var frac = Math.max(0, s.value) / total;
      if (frac <= 0) return;
      var arc = el('circle', {
        cx: c, cy: c, r: r, fill: 'none', stroke: s.color, 'stroke-width': thick,
        'stroke-linecap': 'butt',
        'stroke-dasharray': (frac * circ) + ' ' + circ,
        'stroke-dashoffset': -acc * circ,
        transform: 'rotate(-90 ' + c + ' ' + c + ')',
        'class': 'viz-arc'
      }, svg);
      if (!reduce) arc.style.animation = 'vizDraw .55s ease ' + (i * 0.06) + 's both';
      acc += frac;
    });

    if (spec.center) {
      var g = el('g', null, svg);
      var t1 = el('text', {
        x: c, y: spec.center.value ? c - 2 : c + 4, 'text-anchor': 'middle',
        'font-size': spec.center.value ? 17 : 13, 'font-weight': 800, fill: '#0b1220'
      }, g);
      t1.textContent = spec.center.value || spec.center.label || '';
      if (spec.center.value && spec.center.label) {
        var t2 = el('text', {
          x: c, y: c + 16, 'text-anchor': 'middle', 'font-size': 10.5, 'font-weight': 600, fill: '#7a8494'
        }, g);
        t2.textContent = spec.center.label;
      }
    }
    host.appendChild(svg);
    return { total: total };
  }

  /* 수평 막대 비교: items[{label,value,color,sub}] */
  function bars(host, spec) {
    var wrap = document.createElement('div');
    wrap.className = 'viz-bars';
    var max = spec.max || Math.max.apply(null, spec.items.map(function (i) { return Math.abs(i.value); }).concat([1]));
    spec.items.forEach(function (it) {
      var row = document.createElement('div');
      row.className = 'viz-bar-row';
      var pct = Math.max(0, Math.min(100, (Math.abs(it.value) / max) * 100));
      row.innerHTML =
        '<div class="viz-bar-head"><span class="nm">' + it.label + '</span>' +
        '<span class="vl">' + (it.text || won(it.value)) + '</span></div>' +
        '<div class="viz-bar-track"><i class="viz-bar-fill" style="width:0;background:' + (it.color || '#334155') + '"></i></div>';
      wrap.appendChild(row);
      var fill = $('.viz-bar-fill', row);
      requestAnimationFrame(function () { fill.style.width = pct + '%'; });
    });
    host.appendChild(wrap);
  }

  /* 누적 막대(구성비): segments[{label,value,color}] */
  function stack(host, spec) {
    var total = spec.segments.reduce(function (a, s) { return a + Math.max(0, s.value); }, 0) || 1;
    var wrap = document.createElement('div');
    wrap.className = 'viz-stack';
    var bar = document.createElement('div');
    bar.className = 'viz-stack-bar';
    spec.segments.forEach(function (s) {
      var frac = (Math.max(0, s.value) / total) * 100;
      if (frac <= 0) return;
      var seg = document.createElement('i');
      seg.style.cssText = 'width:' + frac + '%;background:' + s.color;
      seg.title = s.label + ' ' + won(s.value);
      bar.appendChild(seg);
    });
    wrap.appendChild(bar);
    var lg = document.createElement('div');
    lg.className = 'viz-legend';
    spec.segments.forEach(function (s) {
      if (s.value <= 0) return;
      var d = document.createElement('span');
      d.innerHTML = '<i style="background:' + s.color + '"></i>' + s.label +
        '<b>' + shortWon(s.value) + '</b>';
      lg.appendChild(d);
    });
    wrap.appendChild(lg);
    host.appendChild(wrap);
  }

  /* 게이지(구간형): value, min, max, bands[{to,label,color}] */
  function gauge(host, spec) {
    var w = 320, h = 96, pad = 14;
    var min = spec.min, max = spec.max;
    var span = max - min || 1;
    var x = function (v) { return pad + ((Math.max(min, Math.min(max, v)) - min) / span) * (w - pad * 2); };
    var svg = el('svg', { viewBox: '0 0 ' + w + ' ' + h, class: 'viz-gauge', 'aria-hidden': 'true', focusable: 'false' });
    var y = 44, bh = 14;
    var prev = min;
    spec.bands.forEach(function (b) {
      var x1 = x(prev), x2 = x(b.to);
      el('rect', { x: x1, y: y, width: Math.max(0, x2 - x1), height: bh, fill: b.color, rx: 3 }, svg);
      var tl = el('text', { x: (x1 + x2) / 2, y: y + bh + 15, 'text-anchor': 'middle', 'font-size': 9.5, fill: '#7a8494', 'font-weight': 600 }, svg);
      tl.textContent = b.label;
      prev = b.to;
    });
    /* 마커 */
    var mx = x(spec.value);
    el('polygon', {
      points: (mx - 6) + ',' + (y - 6) + ' ' + (mx + 6) + ',' + (y - 6) + ' ' + mx + ',' + (y + 1),
      fill: spec.markerColor || '#0b1220'
    }, svg);
    var vt = el('text', {
      x: mx, y: y - 12, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 800, fill: spec.markerColor || '#0b1220'
    }, svg);
    vt.textContent = spec.markerText || '';
    /* 최소·최대 눈금 */
    var l0 = el('text', { x: pad, y: h - 4, 'font-size': 9, fill: '#9aa3b2' }, svg);
    l0.textContent = spec.minLabel || min;
    var l1 = el('text', { x: w - pad, y: h - 4, 'text-anchor': 'end', 'font-size': 9, fill: '#9aa3b2' }, svg);
    l1.textContent = spec.maxLabel || max;
    host.appendChild(svg);
  }

  /* 성장 곡선: points[{x,y}], series[{name,color,points}] */
  function area(host, spec) {
    var w = 520, h = 190, padL = 8, padR = 8, padT = 12, padB = 26;
    var series = spec.series || [];
    var maxY = 0, maxX = 1;
    series.forEach(function (s) {
      s.points.forEach(function (p) { maxY = Math.max(maxY, p.y); maxX = Math.max(maxX, p.x); });
    });
    maxY = maxY || 1;
    var X = function (x) { return padL + (x / maxX) * (w - padL - padR); };
    var Y = function (y) { return h - padB - (y / maxY) * (h - padT - padB); };
    var svg = el('svg', { viewBox: '0 0 ' + w + ' ' + h, class: 'viz-area', 'aria-hidden': 'true', focusable: 'false' });
    /* 가로 눈금 */
    [0, 0.5, 1].forEach(function (f) {
      var yy = Y(maxY * f);
      el('line', { x1: padL, x2: w - padR, y1: yy, y2: yy, stroke: '#eef0f4', 'stroke-width': 1 }, svg);
      var t = el('text', { x: padL, y: yy - 4, 'font-size': 9, fill: '#9aa3b2' }, svg);
      t.textContent = shortWon(maxY * f);
    });
    series.forEach(function (s) {
      if (!s.points.length) return;
      var d = s.points.map(function (p, i) { return (i ? 'L' : 'M') + X(p.x).toFixed(1) + ' ' + Y(p.y).toFixed(1); }).join(' ');
      if (s.fill) {
        el('path', {
          d: d + ' L' + X(s.points[s.points.length - 1].x).toFixed(1) + ' ' + Y(0) + ' L' + X(s.points[0].x).toFixed(1) + ' ' + Y(0) + ' Z',
          fill: s.fill, stroke: 'none'
        }, svg);
      }
      el('path', { d: d, fill: 'none', stroke: s.color, 'stroke-width': 2.4, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, svg);
    });
    var xl = el('text', { x: w - padR, y: h - 8, 'text-anchor': 'end', 'font-size': 9.5, fill: '#9aa3b2' }, svg);
    xl.textContent = spec.xLabel || '';
    host.appendChild(svg);
  }

  /* ------------------------------------------------------- page renderers */
  /* 각 페이지에서 '무엇을 읽어 어떤 차트를 그릴지' 정의합니다. */
  var C = {
    navy: '#17357d', navy2: '#2f6fed', sky: '#93c5fd',
    teal: '#0f766e', teal2: '#2dd4bf', amber: '#d97706', coral: '#f472b6',
    violet: '#7c3aed', slate: '#64748b', red: '#dc2626', green: '#15803d'
  };

  var CHARTS = {
    /* 연봉 실수령액 — 실수령 vs 공제 도넛 + 공제 구성 누적 막대 */
    'salary': function () {
      var net = val('outSalaryNet');
      var ded = val('outSalaryDeduct');
      if (!net && !ded) return null;
      var parts = [];
      var rows = $$('#outSalaryRows tr');
      rows.forEach(function (tr) {
        var tds = $$('td', tr);
        if (tds.length < 3) return;
        var name = tds[0].textContent.split('\n')[0].replace(/\s+/g, ' ').trim();
        var v = num(tds[2].textContent);
        if (name && v > 0) parts.push({ label: name, value: v });
      });
      var colors = [C.navy, C.navy2, C.sky, C.teal2, C.amber, C.slate];
      return [
        {
          type: 'donut', cls: 'viz-card viz-card--donut',
          title: '월급 구성',
          cap: '입력한 조건에서 세전 월급 중 실제로 통장에 들어오는 비중입니다.',
          spec: {
            segments: [
              { label: '실수령액', value: net, color: C.navy2 },
              { label: '공제 합계', value: ded, color: '#e2e8f0' }
            ],
            center: { value: shortWon(net), label: '월 실수령' }
          },
          text: '세전 월급에서 공제 ' + won(ded) + '를 뺀 실수령액은 ' + won(net) + '입니다.'
        },
        parts.length ? {
          type: 'stack', cls: 'viz-card',
          title: '공제는 어디로 나가나',
          cap: '4대보험과 세금이 공제액에서 차지하는 비중입니다.',
          spec: { segments: parts.map(function (p, i) { return { label: p.label, value: p.value, color: colors[i % colors.length] }; }) },
          text: parts.map(function (p) { return p.label + ' ' + won(p.value); }).join(', ')
        } : null
      ].filter(Boolean);
    },

    /* 예적금 — 만기 수령액 구성 도넛 + 세 가지 과세 비교 막대 */
    'savings': function () {
      var principal = val('outSavePrincipal');
      var interest = val('outSaveInterest');
      if (!principal && !interest) return null;
      var taxRows = $$('#outSaveTaxRows tr').map(function (tr) {
        var tds = $$('td', tr);
        return {
          label: tds[0] ? tds[0].textContent.trim() : '',
          tax: tds[2] ? num(tds[2].textContent) : 0,
          after: tds[4] ? num(tds[4].textContent) : 0,
          afterInterest: tds[3] ? num(tds[3].textContent) : 0
        };
      }).filter(function (r) { return r.label; });

      var out = [{
        type: 'donut', cls: 'viz-card viz-card--donut',
        title: '만기 수령액 구성',
        cap: '원금과 세전 이자가 차지하는 비율입니다.',
        spec: {
          segments: [
            { label: '원금', value: principal, color: C.slate },
            { label: '세전 이자', value: interest, color: C.teal }
          ],
          center: { value: shortWon(principal + interest), label: '만기 수령' }
        },
        text: '원금 ' + won(principal) + '에 이자 ' + won(interest) + '가 붙습니다.'
      }];
      if (taxRows.length) {
        out.push({
          type: 'bars', cls: 'viz-card',
          title: '세금 3가지, 세후 이자 비교',
          cap: '같은 이자에 세금만 바꾼 결과입니다. 막대가 길수록 더 받습니다.',
          spec: {
            items: taxRows.map(function (r, i) {
              return {
                label: r.label + (r.tax ? ' (세금 ' + shortWon(r.tax) + ')' : ''),
                value: r.afterInterest,
                text: won(r.afterInterest),
                color: i === 0 ? C.slate : (i === 1 ? C.teal2 : C.teal)
              };
            })
          },
          text: taxRows.map(function (r) { return r.label + ' 세후 이자 ' + won(r.afterInterest); }).join(', ')
        });
      }
      return out;
    },

    /* 대환 — 월 납입금 비교 막대 + 총이자 비교 */
    'refinance': function () {
      var oldPay = val('outLoanPayOld');
      var newPay = val('outLoanPayNew');
      if (!oldPay || !newPay) return null;
      var cmp = $$('#outLoanCompare tr').map(function (tr) {
        return $$('td', tr).map(function (td) { return td.textContent.trim(); });
      });
      var interestRow = cmp.filter(function (r) { return r[0] && r[0].indexOf('이자') !== -1; })[0];
      var items = [
        { label: '지금 대출', value: oldPay, color: C.slate },
        { label: '갈아탄 뒤', value: newPay, color: C.teal }
      ];
      var out = [{
        type: 'bars', cls: 'viz-card',
        title: '월 납입금 비교',
        cap: '같은 잔액·같은 기간에서 금리만 바꿨을 때의 월 원리금입니다.',
        spec: { items: items },
        text: '기존 ' + won(oldPay) + ', 갈아탄 뒤 ' + won(newPay) + '입니다.'
      }];
      if (interestRow && interestRow.length >= 3) {
        var oi = num(interestRow[1]), ni = num(interestRow[2]);
        if (oi || ni) {
          out.push({
            type: 'bars', cls: 'viz-card',
            title: '총 이자 비교',
            cap: '만기까지 내는 이자 총액입니다.',
            spec: {
              items: [
                { label: '지금 대출', value: oi, color: C.slate },
                { label: '갈아탄 뒤', value: ni, color: C.teal }
              ]
            },
            text: '총 이자 ' + won(oi) + ' → ' + won(ni)
          });
        }
      }
      return out;
    },

    /* 청약 가점 — 84점 게이지 */
    'housing': function () {
      var total = val('outPtTotal');
      if (!total) return null;
      var a = val('outPtA'), b = val('outPtB');
      return [
        {
          type: 'gauge', cls: 'viz-card',
          title: '청약 가점 위치',
          cap: '무주택기간·부양가족·통장기간 3항목 합계(84점 만점)가 어디에 있는지 보여 줍니다.',
          spec: {
            value: total, min: 0, max: 84, minLabel: '0점', maxLabel: '84점',
            markerText: total + '점',
            markerColor: C.navy,
            bands: [
              { to: 30, label: '30점 이하', color: '#e6ecfa' },
              { to: 45, label: '45점', color: '#c7d7f7' },
              { to: 60, label: '60점', color: '#8fb1ee' },
              { to: 84, label: '84점', color: '#4f7bdc' }
            ]
          },
          text: '청약 가점 합계 ' + total + '점(84점 만점)입니다.'
        }
      ];
    },

    /* 복리 적립 — 자산 성장 곡선 */
    'compound': function () {
      var final = val('outCmpFinal');
      var principal = val('outCmpPrincipal');
      if (!final) return null;
      var mEl = document.getElementById('inCmpMonthly');
      var yEl = document.getElementById('inCmpYears');
      var rEl = document.getElementById('inCmpRate');
      if (!mEl || !yEl || !rEl) return null;
      var monthly = num(mEl.value), years = Math.max(1, Math.min(60, Math.round(num(yEl.value)))) || 1;
      var rate = num(rEl.value);
      if (!monthly) return null;
      var i = rate / 100 / 12;
      var series = [];
      var bal = 0;
      for (var m = 0; m <= years * 12; m++) {
        if (m > 0) bal = i > 0 ? (bal + monthly) * (1 + i) : bal + monthly;
        if (m % 12 === 0) series.push({ x: m / 12, y: bal });
      }
      return [{
        type: 'area', cls: 'viz-card',
        title: '자산이 늘어나는 모양',
        cap: '매달 같은 금액을 넣었을 때 연도별 평가액입니다(복리 월 단위).',
        spec: {
          series: [{ name: '평가액', color: C.teal, fill: 'rgba(15,118,110,.10)', points: series }],
          xLabel: years + '년'
        },
        text: years + '년 뒤 ' + won(final) + ' (납입 원금 ' + won(principal) + ')'
      }];
    },

    /* 연말정산 — 환급액 강조 도넛 + 공제 구성 */
    'yearend': function () {
      var refund = val('outYtRefund');
      var decided = val('outYtDecided');
      var paid = val('outYtPaid');
      if (!paid && !decided) return null;
      var isRefund = refund >= 0;
      var parts = $$('#outYtRows tr').map(function (tr) {
        var tds = $$('td', tr);
        if (tds.length < 2) return null;
        var name = tds[0].textContent.trim();
        var v = num(tds[tds.length - 1].textContent);
        return name && v ? { label: name, value: v } : null;
      }).filter(Boolean).slice(0, 6);
      var colors = [C.navy, C.navy2, C.sky, C.teal2, C.amber, C.violet];
      var out = [{
        type: 'donut', cls: 'viz-card viz-card--donut',
        title: isRefund ? '돌려받는 돈' : '더 내는 돈',
        cap: isRefund ? '기납부세액 중 환급받는 금액입니다.' : '기납부세액보다 결정세액이 큰 경우 추가로 내는 금액입니다.',
        spec: {
          segments: [
            { label: '기납부세액', value: paid, color: '#e2e8f0' },
            { label: isRefund ? '환급' : '추납', value: Math.abs(refund), color: isRefund ? C.teal : C.red }
          ],
          center: { value: shortWon(Math.abs(refund)), label: isRefund ? '환급' : '추납' }
        },
        text: (isRefund ? '환급 ' : '추납 ') + won(Math.abs(refund))
      }];
      if (parts.length >= 2) {
        out.push({
          type: 'stack', cls: 'viz-card',
          title: '공제 항목 구성',
          cap: '입력한 공제 중 금액이 큰 순서입니다.',
          spec: { segments: parts.map(function (p, i) { return { label: p.label, value: p.value, color: colors[i % colors.length] }; }) },
          text: parts.map(function (p) { return p.label + ' ' + won(p.value); }).join(', ')
        });
      }
      return out;
    },

    /* BMI — 구간 게이지 */
    'bmi': function () {
      var v = num(txt('outBmiValue'));
      if (!v) return null;
      var bands = [
        { to: 18.5, label: '저체중', color: '#cfe0fb' },
        { to: 23, label: '정상', color: '#9fd8bf' },
        { to: 25, label: '과체중', color: '#f6d68f' },
        { to: 40, label: '비만', color: '#f0a9a0' }
      ];
      return [{
        type: 'gauge', cls: 'viz-card',
        title: 'BMI 위치',
        cap: '대한비만학회 기준(정상 18.5~22.9, 과체중 23~24.9, 비만 25 이상)으로 표시했습니다.',
        spec: {
          value: v, min: 14, max: 40, minLabel: '14', maxLabel: '40',
          markerText: v.toFixed(1), markerColor: C.navy, bands: bands
        },
        text: 'BMI ' + v.toFixed(1) + ' — ' + txt('outBmiGrade')
      }];
    }
  };

  /* --------------------------------------------------------------- render */
  function render(host) {
    var kind = host.getAttribute('data-viz');
    var build = CHARTS[kind];
    if (!build) return;
    var charts;
    try { charts = build(); } catch (e) { charts = null; }
    host.innerHTML = '';
    if (!charts || !charts.length) { host.setAttribute('hidden', ''); return; }
    host.removeAttribute('hidden');
    charts.forEach(function (ch) {
      var card = document.createElement('div');
      card.className = 'viz ' + (ch.cls || 'viz-card');
      var head = document.createElement('div');
      head.className = 'viz-head';
      head.innerHTML = '<b>' + ch.title + '</b>';
      card.appendChild(head);
      var body = document.createElement('div');
      body.className = 'viz-body viz-body--' + ch.type;
      card.appendChild(body);
      host.appendChild(card);

      var measure = { type: ch.type, cls: 'viz-body' };
      if (ch.type === 'donut') donut(body, ch.spec);
      else if (ch.type === 'bars') bars(body, ch.spec);
      else if (ch.type === 'stack') stack(body, ch.spec);
      else if (ch.type === 'gauge') gauge(body, ch.spec);
      else if (ch.type === 'area') area(body, ch.spec);
      void measure;

      if (ch.cap) {
        var cap = document.createElement('p');
        cap.className = 'viz-cap';
        cap.textContent = ch.cap;
        card.appendChild(cap);
      }
      var sr = document.createElement('p');
      sr.className = 'visually-hidden';
      sr.textContent = ch.text || '';
      card.appendChild(sr);
    });
  }

  var scheduled = false;
  function renderAll() {
    scheduled = false;
    $$('[data-viz]').forEach(render);
  }
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(function () { setTimeout(renderAll, 30); });
  }

  /* ---------------------------------------------------------------- init */
  function init() {
    renderAll();

    /* 계산 결과 DOM이 바뀌면 다시 그립니다 (차트 내부 변화는 무시) */
    var mo = new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var t = muts[i].target;
        if (t && t.nodeType === 1 && t.closest && t.closest('[data-viz]')) continue;
        var p = t && t.parentNode;
        if (p && p.nodeType === 1 && p.closest && p.closest('[data-viz]')) continue;
        schedule();
        return;
      }
    });
    mo.observe(document.body, { childList: true, subtree: true, characterData: true });

    /* 입력·선택 변경 시에도 확실히 갱신 */
    document.addEventListener('input', schedule, true);
    document.addEventListener('change', schedule, true);

    /* 빠른 금액 프리셋: <div class="presets" data-presets="inputId"><button data-value="50000000"> */
    document.addEventListener('click', function (e) {
      var btn = e.target.closest && e.target.closest('[data-presets] button[data-value]');
      if (!btn) return;
      var box = btn.closest('[data-presets]');
      var input = document.getElementById(box.getAttribute('data-presets'));
      if (!input) return;
      var raw = String(btn.getAttribute('data-value')).replace(/[^0-9.]/g, '');
      input.value = /\./.test(raw) ? raw : Number(raw).toLocaleString('ko-KR');
      $$('button', box).forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
    }, true);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
