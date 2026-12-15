(function(){
  'use strict';
  var $ = function(s){ return document.querySelector(s); };
  var $$ = function(s){ return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var LS = '31eng-lang';
  var lang = 'ko';
  try { var saved = sessionStorage.getItem(LS); if (saved === 'en' || saved === 'ko') { lang = saved; } } catch (e) {}

  function L(o){ if (o === null || o === undefined) { return ''; } if (typeof o === 'string') { return o; } return (o[lang] !== undefined) ? o[lang] : (o.ko || ''); }
  function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }

  /* ================= images ================= */
  var IMG = {
    main:    { src:'app-main.jpg', ar:'760/1630',
      title:{ko:'slogic — 모니터링', en:'slogic — monitoring'},
      sub:{ko:'SF-31C · 2026.12.12 14:49', en:'SF-31C · 12 Dec 2026 14:49'},
      cap:{ko:'OUT1 콤프 · OUT2 제상 · OUT3 팬, 현재온도 15.8 °C / 설정온도 15.0 °C, 24시간 그래프, 경보기 상한 30.0 · 하한 5.0 °C.', en:'OUT1 comp · OUT2 defrost · OUT3 fan, 15.8 °C current / 15.0 °C setpoint, 24-hour graph, alarm limits 30.0 / 5.0 °C.'} },
    channel: { src:'app-channel.jpg', ar:'760/1630',
      title:{ko:'slogic — 채널 상세', en:'slogic — channel detail'},
      sub:{ko:'SF-31C · CH4 채널 4 · 2026.12.12 14:50', en:'SF-31C · CH4 · 12 Dec 2026 14:50'},
      cap:{ko:'기기 이름과 채널 번호가 상단에 남고, 아래는 모니터링과 같은 구성입니다.', en:'The model and channel stay at the top; the rest matches the monitoring screen.'} },
    log:     { src:'app-log.jpg', ar:'760/1630',
      title:{ko:'slogic — 온도 기록', en:'slogic — history'},
      sub:{ko:'SF-31C · 24시간 · 2026.12.12 14:50', en:'SF-31C · 24 hours · 12 Dec 2026 14:50'},
      cap:{ko:'최고 16.2 · 최저 14.3 · 평균 15.2 °C, 30분 간격 기록 표(시간·현재·설정·편차·상태).', en:'Highest 16.2 · lowest 14.3 · average 15.2 °C, with a 30-minute log (time, current, setpoint, deviation, status).'} },
    output:  { src:'app-output.jpg', ar:'760/1630',
      title:{ko:'slogic — 출력 설정', en:'slogic — output setup'},
      sub:{ko:'SF-31C · 2026.12.12 14:49', en:'SF-31C · 12 Dec 2026 14:49'},
      cap:{ko:'dIF 작동·정지 편차 1.0, dLt 딜레이 타임 10초, tYP 히팅/쿨링 H 히팅. 경보기 상한 40.0 · 하한 2.0 °C.', en:'dIF differential 1.0, dLt delay 10 s, tYP heating H. Alarm limits 40.0 / 2.0 °C.'} },
    pc:      { src:'pc-monitor.jpg', ar:'1600/868',
      title:{ko:'S LOGIC PC — 모니터링', en:'S LOGIC PC — monitoring'},
      sub:{ko:'V26-108 · 2026.12.12 14:44:43 · 서버 연결됨', en:'V26-108 · 12 Dec 2026 14:44:43 · server connected'},
      cap:{ko:'CH2 온도1·온도2(SF-31T2), CH3(SF-31C), CH4(SF-CC3103), CH5(CX-300), CH6(hipack) — 6채널 24시간 그래프와 정상 9 표시.', en:'CH2 temp 1/2 (SF-31T2), CH3 (SF-31C), CH4 (SF-CC3103), CH5 (CX-300), CH6 (hipack) — six 24-hour graphs, 9 normal.'} }
  };

  /* ================= office channels ================= */
  var DEV = {
    ch2a: { tag:'CH2 · 온도1', model:'SF-31T2', pv:'15.9', sv:'20.4', svK:{ko:'설정',en:'SET'},
            rows:[['CH','CH2 · 온도 1'],['MODEL','SF-31T2'],['PV','15.9 °C'],['SV','20.4 °C'],['SOURCE',{ko:'S LOGIC PC · 모니터 6',en:'S LOGIC PC · monitor 6'}]] },
    ch2b: { tag:'CH2 · 온도2', model:'SF-31T2', pv:'16.1', sv:'20.0', svK:{ko:'설정',en:'SET'},
            rows:[['CH','CH2 · 온도 2'],['MODEL','SF-31T2'],['PV','16.1 °C'],['SV','20.0 °C'],['SOURCE',{ko:'S LOGIC PC · 모니터 6',en:'S LOGIC PC · monitor 6'}]] },
    ch3:  { tag:'CH3', model:'SF-31C', pv:'15.7', sv:'15.0', svK:{ko:'설정',en:'SET'},
            rows:[['CH','CH3'],['MODEL','SF-31C'],['PV','15.7 °C'],['SV','15.0 °C'],['OUTPUT',{ko:'콤프 · 제상 · 팬',en:'Comp · defrost · fan'}],['SOURCE',{ko:'S LOGIC PC · 모니터 6',en:'S LOGIC PC · monitor 6'}]] },
    ch4:  { tag:'CH4', model:'SF-CC3103', pv:'15.0', sv:'15.0', svK:{ko:'설정',en:'SET'},
            rows:[['CH','CH4'],['MODEL','SF-CC3103'],['PV','15.0 °C'],['SV','15.0 °C'],['OUTPUT',{ko:'콤프 · 제상 · 팬',en:'Comp · defrost · fan'}],['SOURCE',{ko:'S LOGIC PC · 모니터 6',en:'S LOGIC PC · monitor 6'}]] },
    ch5:  { tag:'CH5', model:'CX-300', pv:'16.8', sv:'20.0', svK:{ko:'가열',en:'HEAT'},
            rows:[['CH','CH5'],['MODEL','CX-300'],['PV','16.8 °C'],['HEAT','20.0 °C'],['COOL','18.0 °C'],['SOURCE',{ko:'S LOGIC PC · 모니터 6',en:'S LOGIC PC · monitor 6'}]] },
    ch6:  { tag:'CH6', model:'hipack', pv:'15.6', sv:'17.0', svK:{ko:'설정',en:'SET'},
            rows:[['CH','CH6'],['MODEL','hipack'],['PV','15.6 °C'],['SV','17.0 °C'],['OUTPUT',{ko:'냉방 · 제상 · 팬',en:'Cooling · defrost · fan'}],['SOURCE',{ko:'S LOGIC PC · 모니터 6',en:'S LOGIC PC · monitor 6'}]] }
  };

  var TX = {
    close:{ko:'닫기',en:'Close'},
    soon:{ko:'주소 연결 예정',en:'Address to come'},
    soonNote:{ko:'<b>실시간 화면 주소는 받는 대로 연결됩니다.</b> 위 수치는 12월 12일 14:44, 사무실 <code>S LOGIC PC</code> 화면에 뜬 값입니다. 연결되면 이 버튼이 실제 기기 화면으로 바로 열립니다.',en:'<b>The live address is linked as soon as it arrives.</b> The readings above are what the office S LOGIC PC showed at 14:44 on 12 December. Once connected, this button opens the real device screen.'},
    snap:{ko:'촬영 원본',en:'Capture'},
    detail:{ko:'상세 사양 보기',en:'Full specifications'},
    file:{ko:'파일은 받는 대로 올립니다.',en:'The file is uploaded as soon as it arrives.'},
    spec:{ko:'사양',en:'Specification'}
  };

  var NET = {
    ko:'<h4>스마트폰 ⇄ Wi-Fi ⇄ 제어기</h4>'
      + '<ul><li><code>slogic</code> 앱은 <b>2.4 GHz 와이파이</b> 또는 slogic 서버를 통해 제어기에 접속합니다.</li>'
      + '<li>제어기는 회사·현장의 와이파이 공유기에 유선 또는 무선으로 붙습니다.</li>'
      + '<li><code>S LOGIC PC</code>는 같은 서버에 접속해 6채널을 한 화면에 모읍니다.</li>'
      + '<li>통신이 끊겨도 제어기 안에 최대 364일 기록이 남습니다.</li></ul>'
      + '<p style="margin-top:10px">현장에 별도 PC를 두지 않아도 스마트폰만으로 확인·설정이 되고, 사무실에서는 PC로 전체를 봅니다.</p>',
    en:'<h4>Phone ⇄ Wi-Fi ⇄ controller</h4>'
      + '<ul><li>The <code>slogic</code> app reaches the controller over <b>2.4 GHz Wi-Fi</b> or through the slogic server.</li>'
      + '<li>The controller is wired or paired to the office or site Wi-Fi router.</li>'
      + '<li><code>S LOGIC PC</code> joins the same server and gathers all six channels on one screen.</li>'
      + '<li>If the network drops, the controller keeps up to 364 days of records.</li></ul>'
      + '<p style="margin-top:10px">No PC is needed on site — the phone alone checks and sets the controller, and the office PC sees everything.</p>'
  };

  /* ================= product illustrations (inline SVG) ================= */
  function artWifi(){
    return '<svg viewBox="0 0 240 170" aria-hidden="true">'
      + '<ellipse cx="116" cy="152" rx="72" ry="6" fill="#0d1b2e" opacity=".07"/>'
      + '<text x="44" y="26" font-family="Pretendard,sans-serif" font-size="10.5" font-weight="700" class="art-lab">SF-31 series</text>'
      + '<rect x="40" y="32" width="150" height="112" rx="11" fill="#f4f8fd" stroke="#c2d2e3" stroke-width="1.2"/>'
      + '<rect x="40" y="32" width="150" height="9" rx="4.5" fill="#ffffff" opacity=".8"/>'
      + '<rect x="54" y="50" width="108" height="54" rx="6" fill="#dceeff" stroke="#b4cee6"/>'
      + '<text x="152" y="80" text-anchor="end" font-family="DSEG7 Classic,JetBrains Mono,monospace" font-size="23" fill="#12385f">15.8</text>'
      + '<text x="157" y="80" font-family="JetBrains Mono,monospace" font-size="8" fill="#41678c">°C</text>'
      + '<text x="152" y="98" text-anchor="end" font-family="DSEG7 Classic,JetBrains Mono,monospace" font-size="15" fill="#2f7de0">15.0</text>'
      + '<circle cx="64" cy="122" r="4" fill="#19a06a"/>'
      + '<circle cx="80" cy="122" r="4" fill="#cfdbe8"/>'
      + '<rect x="104" y="112" width="46" height="20" rx="4" fill="#1256c4"/>'
      + '<text x="127" y="126" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="8" font-weight="700" fill="#ffffff">SLOGIC</text>'
      + '<g fill="none" stroke="#2f7de0" stroke-width="2.2" stroke-linecap="round">'
      + '<path d="M176 26a30 30 0 0 1 34 0"/><path d="M182 38a20 20 0 0 1 22 0"/><path d="M188 50a9 9 0 0 1 10 0"/></g>'
      + '<circle cx="193" cy="60" r="2.6" fill="#2f7de0"/>'
      + '</svg>';
  }

  function artCx(lab){
    return '<svg viewBox="0 0 240 170" aria-hidden="true">'
      + '<ellipse cx="120" cy="152" rx="76" ry="6" fill="#0d1b2e" opacity=".07"/>'
      + '<text x="40" y="26" font-family="Pretendard,sans-serif" font-size="10.5" font-weight="700" class="art-lab">' + esc(lab) + '</text>'
      + '<rect x="36" y="32" width="168" height="112" rx="12" fill="#222a33" stroke="#3c4855" stroke-width="1.2"/>'
      + '<rect x="36" y="32" width="168" height="7" rx="3.5" fill="#5c6a79" opacity=".45"/>'
      + '<circle cx="58" cy="52" r="4.4" fill="#ff3b30"/>'
      + '<circle cx="58" cy="66" r="4.4" fill="#25c26a"/>'
      + '<text x="74" y="78" font-family="DSEG7 Classic,JetBrains Mono,monospace" font-size="34" fill="#ff2d20">25.0</text>'
      + '<text x="170" y="68" font-family="JetBrains Mono,monospace" font-size="9" fill="#ff9d8a">°C</text>'
      + '<text x="74" y="104" font-family="DSEG7 Classic,JetBrains Mono,monospace" font-size="22" fill="#ff9a1f">18.0</text>'
      + '<g stroke="#96a4b3" stroke-width="1.4" fill="none">'
      + '<circle cx="176" cy="98" r="5"/><path d="M176 90v-2.5M176 108.5v-2.5M184 98h2.5M165.5 98h2.5"/></g>'
      + '<rect x="46" y="116" width="44" height="20" rx="4" fill="#f26a21"/>'
      + '<text x="68" y="130" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="8" font-weight="700" fill="#ffffff">SET</text>'
      + '<rect x="146" y="116" width="24" height="20" rx="4" fill="#141a20" stroke="#3c4855"/>'
      + '<path d="M158 122l4.6 8h-9.2z" fill="#cfd8e2"/>'
      + '<rect x="174" y="116" width="24" height="20" rx="4" fill="#141a20" stroke="#3c4855"/>'
      + '<path d="M186 130l4.6-8h-9.2z" fill="#cfd8e2"/>'
      + '</svg>';
  }

  function artPid(lab,bw,bh,fs,cy){
    var x = 120 - bw/2, y = 142 - bh;
    var scTop = y + 8, scH = bh - 32;
    var pvY = scTop + scH*0.44, svY = scTop + scH*0.80;
    var bx = x + 6, by = y + bh - 20;
    return '<svg viewBox="0 0 240 170" aria-hidden="true">'
      + '<ellipse cx="120" cy="152" rx="' + Math.round(bw/2 + 14) + '" ry="6" fill="#0d1b2e" opacity=".07"/>'
      + '<text x="' + x + '" y="' + (y - 8) + '" font-family="Pretendard,sans-serif" font-size="10.5" font-weight="700" class="art-lab">' + esc(lab) + '</text>'
      + '<rect x="' + x + '" y="' + y + '" width="' + bw + '" height="' + bh + '" rx="9" fill="#262e38" stroke="#3d4855" stroke-width="1.2"/>'
      + '<rect x="' + (x+6) + '" y="' + (y+8) + '" width="' + (bw-12) + '" height="' + (bh-32) + '" rx="4" fill="#0a0f14" stroke="#39434f"/>'
      + '<text x="120" y="' + pvY + '" text-anchor="middle" font-family="DSEG7 Classic,JetBrains Mono,monospace" font-size="' + fs + '" fill="#ff3b2f">25.0</text>'
      + '<text x="120" y="' + svY + '" text-anchor="middle" font-family="DSEG7 Classic,JetBrains Mono,monospace" font-size="' + Math.round(fs*0.72) + '" fill="#4ade80">25.0</text>'
      + '<rect x="' + bx + '" y="' + by + '" width="16" height="12" rx="3" fill="#39434f"/>'
      + '<rect x="' + (bx+22) + '" y="' + by + '" width="16" height="12" rx="3" fill="#39434f"/>'
      + '<rect x="' + (bx+44) + '" y="' + by + '" width="16" height="12" rx="3" fill="#39434f"/>'
      + '<circle cx="' + (x + bw - 11) + '" cy="' + (y + 16) + '" r="3" fill="#25c26a"/>'
      + '</svg>';
  }

  function artEnv(lab){
    return '<svg viewBox="0 0 240 170" aria-hidden="true">'
      + '<ellipse cx="120" cy="152" rx="70" ry="6" fill="#0d1b2e" opacity=".07"/>'
      + '<text x="44" y="24" font-family="Pretendard,sans-serif" font-size="10.5" font-weight="700" class="art-lab">' + esc(lab) + '</text>'
      + '<rect x="40" y="30" width="150" height="114" rx="11" fill="#f4f8fd" stroke="#c2d2e3" stroke-width="1.2"/>'
      + '<rect x="54" y="48" width="108" height="58" rx="6" fill="#dceeff" stroke="#b4cee6"/>'
      + '<text x="152" y="76" text-anchor="end" font-family="DSEG7 Classic,JetBrains Mono,monospace" font-size="21" fill="#12385f">60.0</text>'
      + '<text x="156" y="76" font-family="JetBrains Mono,monospace" font-size="7.5" fill="#41678c">%</text>'
      + '<text x="152" y="96" text-anchor="end" font-family="DSEG7 Classic,JetBrains Mono,monospace" font-size="15" fill="#2f7de0">25.0</text>'
      + '<text x="156" y="96" font-family="JetBrains Mono,monospace" font-size="7.5" fill="#41678c">°C</text>'
      + '<path d="M176 48c7 9 11 15 11 20a11 11 0 1 1-22 0c0-5 4-11 11-20z" fill="#2f7de0" opacity=".85"/>'
      + '<g stroke="#b9c9da" stroke-width="2" stroke-linecap="round"><path d="M56 122h48"/><path d="M56 132h48"/></g>'
      + '<circle cx="164" cy="128" r="4" fill="#19a06a"/>'
      + '</svg>';
  }

  function artCnt(){
    return '<svg viewBox="0 0 240 170" aria-hidden="true">'
      + '<ellipse cx="120" cy="152" rx="62" ry="6" fill="#0d1b2e" opacity=".07"/>'
      + '<text x="56" y="30" font-family="Pretendard,sans-serif" font-size="10.5" font-weight="700" class="art-lab">CNT</text>'
      + '<rect x="52" y="38" width="136" height="96" rx="10" fill="#262e38" stroke="#3d4855" stroke-width="1.2"/>'
      + '<rect x="64" y="50" width="112" height="40" rx="4" fill="#0a0f14" stroke="#39434f"/>'
      + '<text x="120" y="80" text-anchor="middle" font-family="DSEG7 Classic,JetBrains Mono,monospace" font-size="26" fill="#ff8a3d">1234</text>'
      + '<rect x="64" y="100" width="26" height="20" rx="4" fill="#39434f"/>'
      + '<rect x="96" y="100" width="26" height="20" rx="4" fill="#39434f"/>'
      + '<rect x="128" y="100" width="26" height="20" rx="4" fill="#1256c4"/>'
      + '<circle cx="172" cy="110" r="3.4" fill="#25c26a"/>'
      + '</svg>';
  }

  /* ================= products ================= */
  /* ================= product catalogue · 6 series / 27 models ================= */
  var ICO = {
    wifi: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M2.6 8.6a14 14 0 0 1 18.8 0"/><path d="M5.8 12.4a9.4 9.4 0 0 1 12.4 0"/><path d="M9 16.2a4.8 4.8 0 0 1 6 0"/><circle cx="12" cy="19.4" r="1.1" fill="currentColor" stroke="none"/></svg>',
    pattern: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3.2 16.8l4.6-8.8 3.6 5.2 3.4-3.6 5.8 7.2"/><path d="M3 20.4h18"/></svg>',
    ctrl: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><rect x="3.4" y="4.4" width="17.2" height="15.2" rx="2.4"/><rect x="6.8" y="7.8" width="10.4" height="4.4" rx="1"/><path d="M6.8 16.4h3.2M13.6 16.4h3.6" stroke-linecap="round"/></svg>',
    panel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><rect x="6.2" y="3.2" width="11.6" height="17.6" rx="2.2"/><rect x="8.6" y="6.2" width="6.8" height="3.8" rx="1"/><circle cx="9.8" cy="14.2" r=".95"/><circle cx="14.2" cy="14.2" r=".95"/><path d="M8.6 18h6.8" stroke-linecap="round"/></svg>',
    humid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M12 3.6c3.2 4 5.2 6.9 5.2 9.3A5.2 5.2 0 0 1 12 18a5.2 5.2 0 0 1-5.2-5.1c0-2.4 2-5.3 5.2-9.3Z"/><path d="M6.6 20.4h10.8" stroke-linecap="round"/></svg>',
    meter: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3.8 17.2a8.8 8.8 0 1 1 16.4 0"/><path d="M12 17.2l3.6-4.4"/><circle cx="12" cy="17.2" r="1.15" fill="currentColor" stroke="none"/></svg>'
  };

  var SERIES = [
    { key:'wifi', kicker:'WIFI CONTROLLER', icon:ICO.wifi,
      name:{ko:'WIFI 통신',en:'WIFI communication'},
      groups:[{ models:['SF-31H','SF-31C','SF-31TH','SF-31T2','SF-31UC'] }] },
    { key:'sm', kicker:'SM SERIES', icon:ICO.pattern,
      name:{ko:'SM 시리즈',en:'SM series'},
      groups:[{ models:['SM-960FX','SM-490N','SM-940N'] }] },
    { key:'sd', kicker:'SD SERIES', icon:ICO.ctrl,
      name:{ko:'SD 시리즈',en:'SD series'},
      groups:[{ models:['SD-96MX','SD-94M','SD-49M','SD-72M','SD-48M'] }] },
    { key:'su', kicker:'SU SERIES', icon:ICO.panel,
      name:{ko:'SU 시리즈',en:'SU series'},
      groups:[
        { label:{ko:'일반',en:'Standard'}, models:['SU-103S','SU-103S1','SU-103M3','SU-105PT','SU-105K'] },
        { label:{ko:'습도',en:'Humidity'}, models:['SU-503S','SU-503D','SU-503TH'] }
      ] },
    { key:'sh', kicker:'SH SERIES', icon:ICO.humid,
      name:{ko:'SH 시리즈',en:'SH series'},
      groups:[{ models:['SH-73','SH-300','SH-350'] }] },
    { key:'avr', kicker:'A/V METER', icon:ICO.meter,
      name:{ko:'A/V 메터',en:'A/V meter'},
      groups:[{ models:['M-9X','M-9A / V','M-705A / V'] }] }
  ];

  var PEND = {
    feature:{ko:'특징·사양 자료는 <b>아직 받지 못했습니다.</b> 실제 매뉴얼·특징 파일을 받는 대로 이 자리에 연결합니다.',en:'The feature sheet and specifications <b>have not arrived yet.</b> The real manual and feature file are linked here as soon as they come in.'},
    order:{ko:'<b>주문사양</b> 제품이라 사양서와 주문서를 받는 대로 이 자리에 연결합니다.',en:'An <b>order-built</b> unit; the datasheet and order form are linked here once they arrive.'},
    manual:{ko:'설명서 파일은 받는 대로 연결합니다.',en:'The manual file is linked as soon as it arrives.'},
    ask:{ko:'문의 055-321-3030 · 31sweng@daum.net',en:'Call +82 55 321 3030 · 31sweng@daum.net'}
  };

  var SU_COLS = [{ko:'항목',en:'Item'},{ko:'값',en:'Value'}];

  var MINFO = {
    'SF-31C': { note:{ko:'사무실 CH3에 설치된 기기 — <b>콤프 · 제상 · 팬</b> 3출력.',en:'Installed as office CH3 — <b>comp, defrost, fan</b> outputs.'} },
    'SF-31T2': { note:{ko:'사무실 CH2에 설치된 기기 — <b>온도1 · 온도2</b> 두 입력.',en:'Installed as office CH2 — two inputs, <b>temp 1 and temp 2</b>.'} },
    'SU-503S': {
      chips:['W77×H35×D73.2','0–99 %RH','AC250/10A'],
      facts:[
        {ko:'보내 주신 <b>SU-503S(S6.A) 매뉴얼 2026년 1판</b>에서 그대로 옮긴 값입니다.',en:'Values copied from the <b>SU-503S (S6.A) manual, first edition 2026</b> you sent.'},
        {ko:'<b>습도센서</b> 입력, 측정범위 <b>0~99 %RH</b>, 출력 릴레이 <b>AC250 / 10A</b>.',en:'<b>Humidity sensor</b> input, range <b>0–99 %RH</b>, relay output <b>AC250 / 10A</b>.'},
        {ko:'출력 편차(DIF) <b>1~25 %</b>, 지연타임(DLT) <b>0~240초</b>, 가습(H) · 제습(C) 선택.',en:'Differential (DIF) <b>1–25 %</b>, delay (DLT) <b>0–240 s</b>, humidify (H) or dehumidify (C).'},
        {ko:'작동 예 — 가습: 목표 50 %에서 49 % 이하 작동 · 50 % 이상 정지(10초 지연). 제습: 목표 7 %에서 10 % 이상 작동 · 7 % 이하 정지(20초 지연).',en:'Example — humidify: at a 50 % target, on below 49 % and off above 50 % (10 s delay). Dehumidify: at a 7 % target, on above 10 % and off below 7 % (20 s delay).'}
      ],
      cols:SU_COLS,
      rows:[
        ['외형 W×H×D','77 × 35 × 73.2 mm'],
        [{ko:'센서',en:'Sensor'},{ko:'습도센서',en:'Humidity sensor'}],
        [{ko:'측정범위',en:'Range'},'0 ~ 99 %RH'],
        [{ko:'출력',en:'Output'},{ko:'릴레이 AC250 / 10A',en:'Relay AC250 / 10A'}],
        [{ko:'전원',en:'Power'},'AC100 ~ 240V'],
        [{ko:'편차 DIF',en:'Differential'},{ko:'1 ~ 25 % (초기 1)',en:'1–25 % (default 1)'}],
        [{ko:'지연 DLT',en:'Delay'},{ko:'0 ~ 240초 (초기 0)',en:'0–240 s (default 0)'}],
        [{ko:'가습 / 제습',en:'Humidify / dehumidify'},{ko:'H 가습 · C 제습 (초기 H)',en:'H humidify · C dehumidify (default H)'}]
      ] },
    'SU-503D': {
      chips:['강제 건조','0–99 %RH','AC250/10A'],
      facts:[
        {ko:'보내 주신 <b>SU-503D(d6.A) 매뉴얼</b>에서 옮긴 값입니다. SU-503S에 <b>습도센서 강제 건조</b>가 더해진 모델입니다.',en:'Values from the <b>SU-503D (d6.A) manual</b> you sent — the SU-503S with <b>forced sensor drying</b> added.'},
        {ko:'습도 표시값이 <b>95 % 이상</b>이면 센서 주변 이슬점을 막기 위해 히터를 켜 센서를 말립니다. <b>3분 또는 10분 간격</b>(초기 10분).',en:'When the reading reaches <b>95 %</b>, the heater dries the sensor to stop condensation on it — every <b>3 or 10 minutes</b> (default 10).'},
        {ko:'히터가 돈 뒤 20~30초는 센서가 뜨거워 실제보다 30~40 % 낮게 표시되고, 그 30초 동안은 건조 전 값으로 보여 줍니다.',en:'For 20–30 s after the heater runs the reading sits 30–40 % low; for those 30 s the pre-heat value is shown.'},
        {ko:'적용 예 — 5분: 증기탕 · 쇼케이스 야채저장소 · 물청소가 잦은 곳. 10분: 비닐하우스 · 유리온실 · 종균배양실.',en:'Typical use — 5 min: steam tables, showcase vegetable bins, places washed often. 10 min: greenhouses, glasshouses, spawn rooms.'}
      ],
      cols:SU_COLS,
      rows:[
        ['외형 W×H×D','77 × 35 × 73.2 mm'],
        [{ko:'센서',en:'Sensor'},{ko:'습도센서 (강제 건조)',en:'Humidity sensor (forced drying)'}],
        [{ko:'측정범위',en:'Range'},'0 ~ 99 %RH'],
        [{ko:'출력',en:'Output'},{ko:'릴레이 AC250 / 10A',en:'Relay AC250 / 10A'}],
        [{ko:'전원',en:'Power'},'AC100 ~ 240V'],
        [{ko:'강제 건조',en:'Forced drying'},{ko:'95 % 이상 · 3 / 10분 간격',en:'Above 95 % · every 3 / 10 min'}],
        [{ko:'편차 DIF',en:'Differential'},{ko:'1 ~ 25 % (초기 1)',en:'1–25 % (default 1)'}],
        [{ko:'지연 DLT',en:'Delay'},{ko:'0 ~ 240초 (초기 0)',en:'0–240 s (default 0)'}]
      ] },
    'M-9A / V': { kind:'order' },
    'M-705A / V': { kind:'order' }
  };

  function seriesOf(code){
    var i, j, g;
    for (i = 0; i < SERIES.length; i++) {
      g = SERIES[i].groups;
      for (j = 0; j < g.length; j++) {
        if (g[j].models.indexOf(code) >= 0) { return SERIES[i]; }
      }
    }
    return null;
  }

  function cardHTML(code, s){
    var inf = MINFO[code] || {}, ord = inf.kind === 'order';
    var chips = '';
    if (inf.chips && inf.chips.length) {
      inf.chips.forEach(function(c){ chips += '<i>' + esc(c) + '</i>'; });
      chips = '<div class="m-chips">' + chips + '</div>';
    }
    var note = inf.note ? '<span class="m-note">' + L(inf.note) + '</span>' : '';
    var st = (!inf.chips && !inf.note)
      ? '<span class="m-st">' + esc(L({ko:'특징 · 매뉴얼 연결 예정',en:'Features and manual to come'})) + '</span>' : '';
    var first = ord ? L({ko:'주문사양',en:'Order spec'}) : L({ko:'특징',en:'Features'});
    return '<article class="mcard-p">'
      + '<div class="m-top"><span class="m-ic">' + s.icon + '</span><span class="m-serif">' + esc(s.kicker) + '</span></div>'
      + '<h4 class="m-code">' + esc(code) + '</h4>'
      + chips + note + st
      + '<div class="m-acts">'
        + '<button class="m-btn" type="button" data-feat="' + esc(code) + '">' + esc(first) + '</button>'
        + '<button class="m-btn ghost" type="button" data-manual="' + esc(code) + '">' + esc(L({ko:'설명서 다운',en:'Manual'})) + '</button>'
      + '</div>'
    + '</article>';
  }

  /* ================= downloads ================= */
  var DL = [
    { code:'PDF', k:'p', t:{ko:'SM 시리즈 프로그램 PID 매뉴얼',en:'SM series programmable PID manual'}, d:{ko:'설치 · 결선 · 패턴 프로그램 설정',en:'Installation · wiring · pattern programming'} },
    { code:'PDF', k:'p', t:{ko:'SD 시리즈 디지털 PID 매뉴얼',en:'SD series digital PID manual'}, d:{ko:'입력 선택 · PID 설정 · 경보',en:'Input selection · PID settings · alarms'} },
    { code:'PDF', k:'p', t:{ko:'SU 시리즈 매뉴얼 (일반 · 습도)',en:'SU series manual (standard · humidity)'}, d:{ko:'치수 · 판넬 컷 · 결선 · 습도 설정',en:'Dimensions · panel cut-out · wiring · humidity setup'} },
    { code:'PDF', k:'p', t:{ko:'SH 시리즈 온습도·환기 매뉴얼',en:'SH series humidity/ventilation manual'}, d:{ko:'센서 연결 · 환기 단계 설정',en:'Sensor wiring · ventilation stages'} },
    { code:'PDF', k:'p', t:{ko:'Wi-Fi 제어기(SF-31 시리즈) 사용설명서',en:'Wi-Fi controller (SF-31 series) manual'}, d:{ko:'Wi-Fi 등록 · 앱 연결 · 출력 설정',en:'Wi-Fi pairing · app connection · output setup'} },
    { code:'PDF', k:'p', t:{ko:'A/V 메터 매뉴얼 (M-9X · M-9A/V · M-705A/V)',en:'A/V meter manual (M-9X · M-9A/V · M-705A/V)'}, d:{ko:'눈금 · 입력 사양 · 주문사양 표',en:'Scale · input ratings · order specification'} },
    { code:'EXE', k:'w', t:{ko:'S LOGIC PC 설치 파일 (Windows)',en:'S LOGIC PC installer (Windows)'}, d:{ko:'V26-108 · 서버 연결 · 다채널 모니터링',en:'V26-108 · server connection · multi-channel monitoring'} },
    { code:'APK', k:'a', t:{ko:'slogic 앱 (Android 8.0+)',en:'slogic app (Android 8.0+)'}, d:{ko:'Google Play 출시 준비 중',en:'Google Play release in preparation'} }
  ];

  /* ================= modbus ================= */
  var REG = [
    ['0x0000',{ko:'현재 온도 (PV)',en:'Current temperature (PV)'},'R','×0.1 °C',{ko:'제어기 측정값',en:'Measured value'}],
    ['0x0001',{ko:'설정 온도 (SV)',en:'Setpoint (SV)'},'R/W','×0.1 °C',{ko:'0.1 °C 단위로 설정',en:'Set in 0.1 °C steps'}],
    ['0x0002',{ko:'출력 상태',en:'Output state'},'R','bit',{ko:'OUT1 · OUT2 · OUT3 비트',en:'OUT1 · OUT2 · OUT3 bits'}],
    ['0x0003',{ko:'경보 상태',en:'Alarm state'},'R','bit',{ko:'상한 · 하한 · 센서이상',en:'High · low · sensor fault'}],
    ['0x0004',{ko:'상한 경보값',en:'High alarm limit'},'R/W','×0.1 °C',{ko:'앱 경보기 상한과 동일',en:'Same as the app alarm upper limit'}],
    ['0x0005',{ko:'하한 경보값',en:'Low alarm limit'},'R/W','×0.1 °C',{ko:'앱 경보기 하한과 동일',en:'Same as the app alarm lower limit'}],
    ['0x0006',{ko:'작동·정지 편차 (dIF)',en:'On/off differential (dIF)'},'R/W','×0.1 °C',{ko:'출력 설정 dIF',en:'Output dIF setting'}],
    ['0x0007',{ko:'딜레이 타임 (dLt)',en:'Delay time (dLt)'},'R/W',{ko:'초',en:'s'},{ko:'0 ~ 60초',en:'0 – 60 s'}],
    ['0x0008',{ko:'히팅 / 쿨링 (tYP)',en:'Heating / cooling (tYP)'},'R/W','enum',{ko:'0 = 쿨링, 1 = 히팅',en:'0 = cool, 1 = heat'}],
    ['0x0010',{ko:'채널 번호',en:'Channel number'},'R','—',{ko:'1 ~ 6',en:'1 – 6'}],
    ['0x0011',{ko:'모델 코드',en:'Model code'},'R','—',{ko:'SF-31T2 · SF-31C 등',en:'SF-31T2, SF-31C …'}],
    ['0x0012',{ko:'펌웨어 버전',en:'Firmware version'},'R','—',{ko:'예: V26-108',en:'e.g. V26-108'}],
    ['0x0020',{ko:'기록 인덱스',en:'Record index'},'R','—',{ko:'364일 링 버퍼 위치',en:'364-day ring buffer position'}],
    ['0x0030',{ko:'통신 속도',en:'Baud rate'},'R/W','enum',{ko:'9600 / 19200 / 38400',en:'9600 / 19200 / 38400'}]
  ];

  /* ================= privacy ================= */
  var PRIVACY = {
    ko: '<p class="meta">삼원엔지 · 시행일 2026-01-01 (시안)</p>'
      + '<h4>1. 총칙</h4>'
      + '<p>삼원엔지(이하 "회사")는 이용자의 개인정보를 중요하게 생각하며, 「개인정보 보호법」 등 관련 법령을 준수합니다. 본 방침은 회사가 제공하는 모바일 애플리케이션 slogic(이하 "앱")과 Wi-Fi 제어기 원격 모니터링 서비스(이하 "서비스")에 적용됩니다.</p>'
      + '<h4>2. 수집하는 개인정보 항목</h4>'
      + '<ul><li>필수: 이메일 주소(계정 식별), 앱에 등록한 제어기 정보(기기명, 모델, 일련번호)</li>'
      + '<li>자동 수집: 접속 기록, OS 및 앱 버전, 기기 모델, 오류 로그, 온도·습도 측정 데이터</li>'
      + '<li>선택: 문의 시 이름, 연락처</li></ul>'
      + '<h4>3. 개인정보의 처리 목적</h4>'
      + '<ul><li>원격 온도·습도 모니터링 및 설정 변경 기능 제공</li>'
      + '<li>제어기 등록·연동, 측정 데이터 보관(최대 5년 무료)</li>'
      + '<li>서비스 장애 대응, 품질 개선, 고객 문의 응대</li></ul>'
      + '<h4>4. 보관 기간</h4>'
      + '<ul><li>계정 정보: 회원 탈퇴 또는 서비스 해지 시까지 보관 후 지체 없이 파기</li>'
      + '<li>측정 데이터: 계정당 최대 5년 보관 후 순차 파기</li>'
      + '<li>관계 법령에 따라 보존이 필요한 경우 해당 기간 동안 보관</li></ul>'
      + '<h4>5. 제3자 제공</h4>'
      + '<p>회사는 이용자의 개인정보를 원칙적으로 외부에 제공하지 않습니다. 법령에 따라 수사기관이 요청하는 경우에만 예외로 합니다.</p>'
      + '<h4>6. 처리 위탁 및 국외 이전</h4>'
      + '<p>서비스 운영에 필요한 서버는 국내에 두는 것을 원칙으로 합니다. 위탁 또는 국외 이전이 발생하는 경우 사전에 고지하고 동의를 받습니다.</p>'
      + '<h4>7. 이용자의 권리</h4>'
      + '<p>이용자는 언제든지 자신의 개인정보를 열람·정정·삭제하거나 처리 정지를 요구할 수 있습니다. 앱 내 계정 삭제 기능 또는 아래 문의처를 통해 요청할 수 있으며, 회사는 지체 없이 조치합니다.</p>'
      + '<h4>8. 안전성 확보 조치</h4>'
      + '<ul><li>통신 구간 암호화 및 접근 권한 최소화</li>'
      + '<li>개인정보 처리 인원 최소화와 정기 교육</li></ul>'
      + '<h4>9. 개인정보 보호 책임자 및 문의처</h4>'
      + '<ul><li>상호: 삼원엔지</li><li>전화: 055-321-3030</li><li>이메일: 31sweng@daum.net</li><li>주소: 경상남도 김해시 화목동 703-4</li></ul>'
      + '<h4>10. 방침의 변경</h4>'
      + '<p>본 방침이 변경되는 경우 앱 공지사항 또는 본 페이지를 통해 시행 7일 전부터 고지합니다.</p>',

    en: '<p class="meta">SAMWON ENG · Effective 2026-01-01 (draft)</p>'
      + '<h4>1. Overview</h4>'
      + '<p>SAMWON ENG (the Company) values your personal information and complies with the Personal Information Protection Act of Korea and related regulations. This policy applies to the slogic mobile application (the App) and the Wi-Fi controller remote monitoring service (the Service).</p>'
      + '<h4>2. Information we collect</h4>'
      + '<ul><li>Required: email address (account identification), controller details registered in the App (name, model, serial number)</li>'
      + '<li>Collected automatically: access records, OS and App version, device model, error logs, temperature and humidity measurements</li>'
      + '<li>Optional: name and contact number when you send an inquiry</li></ul>'
      + '<h4>3. How we use it</h4>'
      + '<ul><li>To provide remote temperature and humidity monitoring and setpoint changes</li>'
      + '<li>To register and link controllers and retain measurement data (up to five years, free of charge)</li>'
      + '<li>To respond to incidents, improve quality, and answer inquiries</li></ul>'
      + '<h4>4. Retention</h4>'
      + '<ul><li>Account data: kept until account deletion or termination of the Service, then destroyed without delay</li>'
      + '<li>Measurement data: kept for up to five years per account, then deleted in sequence</li>'
      + '<li>Where law requires retention, data is kept for the required period</li></ul>'
      + '<h4>5. Sharing with third parties</h4>'
      + '<p>We do not provide personal information to third parties. The only exception is a lawful request from an investigative authority.</p>'
      + '<h4>6. Processing on our behalf and cross-border transfer</h4>'
      + '<p>Servers required to operate the Service are located in Korea as a rule. If processing is entrusted to another party or data is transferred abroad, we will notify you in advance and obtain consent.</p>'
      + '<h4>7. Your rights</h4>'
      + '<p>You may access, correct or delete your personal information, or ask us to stop processing it, at any time. Use the account deletion function in the App or contact us below; we will act without delay.</p>'
      + '<h4>8. Security measures</h4>'
      + '<ul><li>Encryption in transit and least-privilege access</li>'
      + '<li>Minimum staff with access, and regular training</li></ul>'
      + '<h4>9. Privacy officer and contact</h4>'
      + '<ul><li>Company: SAMWON ENG</li><li>Phone: +82 55 321 3030</li><li>Email: 31sweng@daum.net</li><li>Address: 703-4, Hwamok-dong, Gimhae-si, Gyeongsangnam-do, Korea</li></ul>'
      + '<h4>10. Changes to this policy</h4>'
      + '<p>If this policy changes, we will announce it in the App or on this page at least seven days before it takes effect.</p>'
  };

  /* ================= modal ================= */
  var modal = $('#modal'), mCard = $('#mCard'), mTitle = $('#mTitle'), mSub = $('#mSub'), mBody = $('#mBody'), mFoot = $('#mFoot');
  var mKind = null;

  function closeModal(){
    if (!modal) { return; }
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    mCard.classList.remove('img');
    document.body.style.overflow = '';
    mKind = null;
  }

  function openModal(kind, arg){
    if (!modal) { return; }
    mKind = { kind: kind, arg: arg };
    mCard.classList.toggle('img', kind === 'image');
    mBody.style.padding = '';

    if (kind === 'image') {
      var im = IMG[arg];
      mTitle.textContent = L(im.title);
      mSub.textContent = L(im.sub);
      mBody.style.padding = '0';
      mBody.innerHTML = '<div class="mimg"><img src="' + im.src + '" alt="' + esc(L(im.title)) + '"></div>';
      mFoot.innerHTML = '<span class="l">' + L(im.cap) + '</span>'
        + '<button type="button" class="btn btn-ghost" data-close>' + esc(L(TX.close)) + '</button>';
    } else if (kind === 'device') {
      var d = DEV[arg];
      mTitle.textContent = d.tag + ' · ' + d.model;
      mSub.textContent = L(TX.snap) + ' · 2026.12.12 14:44';
      var rows = '';
      d.rows.forEach(function(r){
        var val = (typeof r[1] === 'string') ? r[1] : L(r[1]);
        rows += '<div><span class="k">' + esc(String(r[0])) + '</span><span class="v">' + esc(val) + '</span></div>';
      });
      mBody.innerHTML =
        '<div class="pv-read">'
          + '<div class="rd"><span class="rd-k">PV</span><span class="rd-n">' + d.pv + '</span><span class="rd-u">°C</span></div>'
          + '<div class="rd sv"><span class="rd-k">' + esc(L(d.svK)) + '</span><span class="rd-n">' + d.sv + '</span><span class="rd-u">°C</span></div>'
        + '</div>'
        + '<div class="pv-rows">' + rows + '</div>'
        + '<p class="pv-note">' + L(TX.soonNote) + '</p>';
      mFoot.innerHTML = '<span class="l">' + esc(L(TX.soon)) + '</span>'
        + '<button type="button" class="btn btn-ghost" data-close>' + esc(L(TX.close)) + '</button>';
    } else if (kind === 'model') {
      var code = arg, inf = MINFO[code] || {}, sr = seriesOf(code), ord = inf.kind === 'order';
      mTitle.textContent = code;
      mSub.textContent = (sr ? sr.kicker : 'SAMWON ENG') + ' · ' + (ord ? 'ORDER BUILD' : 'FEATURES');
      var mh = '<p class="m-meta">' + esc(sr ? L(sr.name) : '') + ' · ' + esc(code) + '</p>';
      if (inf.note) { mh += '<p class="m-lead">' + L(inf.note) + '</p>'; }
      if (inf.facts && inf.facts.length) {
        var fl = '';
        inf.facts.forEach(function(x){ fl += '<li>' + L(x) + '</li>'; });
        mh += '<div class="prose" style="margin-top:12px"><ul>' + fl + '</ul></div>';
      }
      if (inf.cols && inf.rows) {
        var th = '', tr = '';
        inf.cols.forEach(function(c){ th += '<th>' + esc(L(c)) + '</th>'; });
        inf.rows.forEach(function(r){
          tr += '<tr>';
          r.forEach(function(cell, idx){
            var v = (typeof cell === 'string') ? cell : L(cell);
            tr += '<td' + (idx === 0 ? ' class="m"' : '') + '>' + esc(v) + '</td>';
          });
          tr += '</tr>';
        });
        mh += '<div class="tblwrap"><table class="tbl"><thead><tr>' + th + '</tr></thead><tbody>' + tr + '</tbody></table></div>';
      }
      if (!ord && !(inf.facts && inf.facts.length)) {
        mh += '<p class="m-lead">' + L({ko:'특징 요약 · 주요 사양 · 결선 안내가 이 자리에 들어갑니다.',en:'A feature summary, key specifications and wiring notes go here.'}) + '</p>';
      }
      if (ord) {
        mh += '<div class="prose" style="margin-top:12px"><ul>'
          + '<li>' + L({ko:'<b>주문사양</b> 제품입니다. 현장 조건과 눈금 · 입력 사양을 정해 주문합니다.',en:'An <b>order-built</b> unit: the scale and input are specified for each site.'}) + '</li>'
          + '<li>' + L({ko:'사양서와 주문서를 받는 대로 이 자리에 연결합니다. 지금 필요한 사양은 아래 번호로 문의해 주세요.',en:'The datasheet and order form are linked here once they arrive. For a specification you need now, use the contact below.'}) + '</li>'
          + '</ul></div>';
      }
      if (!ord) { mh += '<p class="pv-note">' + L(PEND.feature) + '</p>'; }
      mBody.innerHTML = mh;
      mFoot.innerHTML = '<span class="l">' + esc(L(PEND.ask)) + '</span>'
        + '<button type="button" class="btn btn-ghost" data-close>' + esc(L(TX.close)) + '</button>';
    } else if (kind === 'net') {
      mTitle.textContent = L({ko:'연결 경로',en:'How it connects'});
      mSub.textContent = 'PHONE · WI-FI · CONTROLLER · PC';
      mBody.innerHTML = '<div class="prose">' + NET[lang] + '</div>';
      mFoot.innerHTML = '<button type="button" class="btn btn-ghost" data-close>' + esc(L(TX.close)) + '</button>';
    } else {
      mTitle.textContent = (lang === 'en') ? 'Privacy Policy — slogic' : '개인정보처리방침 — slogic';
      mSub.textContent = 'slogic · SAMWON ENG';
      mBody.innerHTML = '<div class="prose">' + PRIVACY[lang] + '</div>';
      mFoot.innerHTML = '<button type="button" class="btn btn-ghost" data-close>' + esc(L(TX.close)) + '</button>';
    }

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    var c = modal.querySelector('.mclose');
    if (c) { c.focus({ preventScroll: true }); }
  }

  if (modal) {
    modal.addEventListener('click', function(e){
      var t = e.target;
      var up = t.closest ? t.closest('[data-close]') : null;
      if (up) { closeModal(); }
    });
  }
  document.addEventListener('keydown', function(e){
    if (e.key === 'Escape' && modal && modal.classList.contains('open')) { closeModal(); }
  });

  /* ================= render ================= */
  var curCat = 'wifi';

  function applyFilter(c){
    curCat = c;
    $$('#pgrid .mgroup').forEach(function(el){
      el.hidden = (c !== 'all' && el.getAttribute('data-cat') !== c);
    });
    $$('[data-ftabs] button').forEach(function(b){
      b.setAttribute('aria-selected', b.getAttribute('data-v') === c ? 'true' : 'false');
    });
  }

  function renderProducts(){
    var g = $('#pgrid');
    if (!g) { return; }
    var out = '';
    SERIES.forEach(function(s){
      out += '<div class="mgroup" data-cat="' + s.key + '">';
      s.groups.forEach(function(gr){
        if (gr.label) {
          out += '<div class="msub"><b>' + esc(L(gr.label)) + '</b><span>' + gr.models.length + ' MODELS</span></div>';
        }
        out += '<div class="mgrid">';
        gr.models.forEach(function(m){ out += cardHTML(m, s); });
        out += '</div>';
      });
      out += '</div>';
    });
    g.innerHTML = out;
    applyFilter(curCat);
  }

  function renderDownloads(){
    var l = $('#dlList');
    if (!l) { return; }
    var out = '';
    DL.forEach(function(x, i){
      out += '<button class="dl-row" type="button" data-dl="' + i + '">'
        + '<span class="dl-ic ' + x.k + '">' + esc(x.code) + '</span>'
        + '<span class="dl-b"><b>' + esc(L(x.t)) + '</b><span>' + esc(L(x.d)) + '</span></span>'
        + '<span class="dl-go">' + (lang === 'en' ? 'FILE' : '받기') + ' &#8594;</span>'
      + '</button>';
    });
    l.innerHTML = out;
    $$('#dlList .dl-row').forEach(function(b){
      b.addEventListener('click', function(){ toast(L(TX.file)); });
    });
  }

  function renderReg(){
    var t = $('#regTable');
    if (!t) { return; }
    var head = '<th>' + (lang === 'en' ? 'ADDRESS' : '주소') + '</th><th>' + (lang === 'en' ? 'ITEM' : '항목') + '</th><th>R/W</th><th>' + (lang === 'en' ? 'SCALE' : '스케일') + '</th><th>' + (lang === 'en' ? 'NOTE' : '설명') + '</th>';
    var body = '';
    REG.forEach(function(r){
      body += '<tr><td class="m num">' + esc(r[0]) + '</td><td>' + esc(L(r[1])) + '</td>'
        + '<td class="num">' + esc(r[2]) + '</td><td class="num">' + esc(L(r[3])) + '</td>'
        + '<td>' + esc(L(r[4])) + '</td></tr>';
    });
    t.innerHTML = '<table class="tbl"><thead><tr>' + head + '</tr></thead><tbody>' + body + '</tbody></table>';

    var c = $('#regCode');
    if (c) {
      c.innerHTML = (lang === 'en')
        ? '<b>//</b> read PV and SV (FC 03, 2 words from 0x0000)\n'
          + '<b>→</b> 01 03 00 00 00 02 [CRC16]\n'
          + '<b>←</b> 01 03 04 00 9E 00 96 [CRC16]   <b>//</b> PV 15.8 °C · SV 15.0 °C\n\n'
          + '<b>//</b> write setpoint (FC 06, 0x0001 ← 160 = 16.0 °C)\n'
          + '<b>→</b> 01 06 00 01 00 A0 [CRC16]'
        : '<b>//</b> 현재온도·설정온도 읽기 (FC 03, 0x0000부터 2워드)\n'
          + '<b>→</b> 01 03 00 00 00 02 [CRC16]\n'
          + '<b>←</b> 01 03 04 00 9E 00 96 [CRC16]   <b>//</b> PV 15.8 °C · SV 15.0 °C\n\n'
          + '<b>//</b> 설정온도 변경 (FC 06, 0x0001 ← 160 = 16.0 °C)\n'
          + '<b>→</b> 01 06 00 01 00 A0 [CRC16]';
    }
  }

  /* ================= events ================= */
  $$('[data-img]').forEach(function(b){
    b.addEventListener('click', function(){ openModal('image', b.getAttribute('data-img')); });
  });
  $$('[data-dev]').forEach(function(b){
    b.addEventListener('click', function(){ openModal('device', b.getAttribute('data-dev')); });
  });
  $$('[data-net]').forEach(function(b){
    b.addEventListener('click', function(){ openModal('net'); });
  });
  $$('#openPrivacy').forEach(function(b){
    b.addEventListener('click', function(){ openModal('privacy'); });
  });

  document.addEventListener('click', function(e){
    var t = e.target;
    if (!t || !t.closest) { return; }
    var f = t.closest('[data-feat]');
    if (f) { openModal('model', f.getAttribute('data-feat')); return; }
    var mn = t.closest('[data-manual]');
    if (mn) { toast(mn.getAttribute('data-manual') + ' · ' + L(PEND.manual)); return; }
    if (t.closest('[data-dl-soft]')) {
      toast(L({ko:'설치 파일은 받는 대로 연결합니다.',en:'The install file is linked as soon as it arrives.'}));
    }
  });

  function bindTabs(rootSel, onPick){
    var root = $(rootSel);
    if (!root) { return; }
    var btns = Array.prototype.slice.call(root.querySelectorAll('button'));
    btns.forEach(function(btn){
      btn.addEventListener('click', function(){
        var v = btn.getAttribute('data-v');
        btns.forEach(function(b){ b.setAttribute('aria-selected', b === btn ? 'true' : 'false'); });
        onPick(v);
      });
    });
  }

  bindTabs('[data-stabs]', function(v){
    $$('[data-sp]').forEach(function(p){ p.hidden = p.getAttribute('data-sp') !== v; });
  });
  bindTabs('[data-ftabs]', applyFilter);
  bindTabs('[data-rtabs]', function(v){
    $$('[data-rp]').forEach(function(p){ p.hidden = p.getAttribute('data-rp') !== v; });
  });

  var rf = $('#resetFilter');
  if (rf) { rf.addEventListener('click', function(){ applyFilter('all'); }); }

  var toastEl = $('#toast'), toastTimer = null;
  function toast(msg){
    if (!toastEl) { return; }
    toastEl.textContent = msg;
    toastEl.classList.add('on');
    if (toastTimer) { clearTimeout(toastTimer); }
    toastTimer = setTimeout(function(){ toastEl.classList.remove('on'); }, 2600);
  }

  $$('[data-goto]:not([data-view])').forEach(function(a){
    a.addEventListener('click', function(e){
      var el = document.querySelector(a.getAttribute('data-goto'));
      if (!el) { return; }
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  var navLinks = $$('.gnb a[data-goto]');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (!en.isIntersecting) { return; }
        var id = '#' + en.target.id;
        navLinks.forEach(function(a){ a.classList.toggle('on', a.getAttribute('data-goto') === id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    ['#products', '#monitoring', '#resources'].forEach(function(s){
      var el = document.querySelector(s);
      if (el) { io.observe(el); }
    });
  }

  /* ================= language ================= */
  function applyLang(){
    document.documentElement.lang = lang;
    $$('[data-en]').forEach(function(el){
      if (!el.hasAttribute('data-ko')) { el.setAttribute('data-ko', el.innerHTML); }
      el.innerHTML = (lang === 'en') ? el.getAttribute('data-en') : el.getAttribute('data-ko');
    });
    $$('.lang button').forEach(function(b){
      var on = b.getAttribute('data-lang') === lang;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    renderProducts();
    renderDownloads();
    renderReg();
    if (mKind) { openModal(mKind.kind, mKind.arg); }
  }

  $$('.lang button').forEach(function(b){
    b.addEventListener('click', function(){
      var next = b.getAttribute('data-lang');
      if (next === lang) { return; }
      lang = next;
      try { sessionStorage.setItem(LS, lang); } catch (e) {}
      applyLang();
    });
  });


  /* ================= page views (preview.html: one file, three pages) ================= */
  var VIEWS = $$('[data-pageview]');
  if (VIEWS.length) {
    var showView = function(v, goto){
      var hit = false, i, on;
      for (i = 0; i < VIEWS.length; i++) {
        on = VIEWS[i].getAttribute('data-pageview') === v;
        VIEWS[i].hidden = !on;
        if (on) { hit = true; }
      }
      if (!hit) { return; }
      $$('.gnb a[data-view]').forEach(function(a){
        a.classList.toggle('on', a.getAttribute('data-view') === v);
      });
      if (goto) {
        var t = document.querySelector(goto);
        if (t) { t.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
      }
      window.scrollTo(0, 0);
    };
    document.addEventListener('click', function(e){
      var a = (e.target && e.target.closest) ? e.target.closest('a[data-view]') : null;
      if (!a) { return; }
      e.preventDefault();
      e.stopPropagation();
      showView(a.getAttribute('data-view'), a.getAttribute('data-goto'));
    }, true);
  }

  applyLang();
})();
