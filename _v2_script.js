(function(){
  'use strict';

  var KEY='yungwak_v1_state';
  var OPEN_DATE=new Date(2027,0,4);
  var DAYS=['월','화','수','목','금','토','일'];
  var CLAY_SRC=__CLAY__;
  var TABS=['work','students','consult','books','money','open'];
  var TASK_CATS=['수업준비','프린트','오답체크','행정','기타'];
  var BOOK_STATUS=['기획','제작중','검수','완간'];
  var STAGES=['문의','테스트','등록','보류'];
  var EXP_CATS=['인테리어','교재·인쇄','집기·가전','홍보','행정·보험','통신','기타'];

  /* ---------------- 기본 데이터 ---------------- */
  function defaultBooks(){
    return [
      {id:'bk_da_s',subject:'대수',title:'스케치',status:'완간',note:'145쪽 · 기본 개념서'},
      {id:'bk_da_d',subject:'대수',title:'드로잉',status:'완간',note:'61쪽 · 유형 부교재'},
      {id:'bk_da_c',subject:'대수',title:'컬러링',status:'완간',note:'136쪽 · 실전 심화'},
      {id:'bk_cm1_s',subject:'공통수학1',title:'스케치',status:'완간',note:'93쪽 · 기본 개념서'},
      {id:'bk_cm1_d',subject:'공통수학1',title:'드로잉',status:'완간',note:'53쪽 · 유형 부교재'},
      {id:'bk_cm1_c',subject:'공통수학1',title:'컬러링 Vol.1',status:'완간',note:'130쪽 · 실전 심화'},
      {id:'bk_cm2_s',subject:'공통수학2',title:'스케치',status:'완간',note:'124쪽 · 기본 개념서'},
      {id:'bk_cm2_d',subject:'공통수학2',title:'드로잉',status:'완간',note:'67쪽 · 유형 부교재'},
      {id:'bk_cm2_c',subject:'공통수학2',title:'컬러링 Vol.1',status:'완간',note:'136쪽 · 실전 심화'},
      {id:'bk_mi1_s',subject:'미적분Ⅰ',title:'스케치',status:'완간',note:'116쪽 · 해설 44쪽'},
      {id:'bk_mi1_d',subject:'미적분Ⅰ',title:'드로잉',status:'완간',note:'141쪽 · 해설 114쪽 · 64 THEME 768문항'},
      {id:'bk_mi1_c',subject:'미적분Ⅰ',title:'컬러링',status:'기획',note:'고쟁이 Step 2 후반~일품급 예정'},
      {id:'bk_m31_s',subject:'중3-1',title:'스케치',status:'완간',note:'97쪽 · 해설 36쪽'},
      {id:'bk_m31_d',subject:'중3-1',title:'드로잉',status:'기획',note:'「스케치」와 1:1 싱크 예정'},
      {id:'bk_m32_s',subject:'중3-2',title:'스케치',status:'완간',note:'66쪽 · 해설 23쪽'},
      {id:'bk_m32_d',subject:'중3-2',title:'드로잉',status:'기획',note:'「스케치」와 1:1 싱크 예정'},
      {id:'bk_pt',subject:'포인팅',title:'평촌 내신대비',status:'기획',note:'평촌 일대 학교별 내신 대비'}
    ];
  }
  function defaultPromos(){
    return [
      {id:'pr1',title:'네이버 블로그 1번 글 — 개원 철학',note:'모집 문구 없이 브랜딩 기록으로만 · 1,700~2,100자 · 원본 사진 5~7장',done:false},
      {id:'pr2',title:'블로그 2번 글 — 평촌·안양권 학교 내신 분석',note:'기말 시즌 검색 유입용 · 학교명은 본문에만',done:false},
      {id:'pr3',title:'블로그 3번 글 — 중위권 자체 교재 「윤곽수학」 이야기',note:'교재 실물·그림 정리 캡처 2~3장',done:false},
      {id:'pr4',title:'네이버 플레이스 「윤곽수학」 등록',note:'명칭변경·간판·시트지 후 한 번에 등록',done:false},
      {id:'pr5',title:'인스타그램 계정 개설 · 첫 카드뉴스 세트',note:'5~7장 카드 + 캡션 + 해시태그',done:false},
      {id:'pr6',title:'겨울방학 모집 공지',note:'교습소 명칭·신고번호·교습과목·교습비 표시',done:false},
      {id:'pr7',title:'교재 홍보물(썸네일·교재 컷) 정리',note:'블로그·인스타 공용 이미지 세트',done:false},
      {id:'pr8',title:'학부모 상담용 3줄 리포트 템플릿 확정',note:'주간 보고서 양식 그대로 사용',done:false}
    ];
  }

  function defaults(){
    return {
      lessons:[
        {id:'l1',day:1,time:'19:00',dur:90,name:'평촌고 1학년',school:'평촌고',grade:'고1',material:'스케치+드로잉',place:'508호 수업실',memo:'기말 대비 진도 우선'},
        {id:'l2',day:2,time:'17:00',dur:90,name:'평촌중 2학년',school:'평촌중',grade:'중2',material:'스케치+드로잉',place:'508호 수업실',memo:''},
        {id:'l3',day:2,time:'19:30',dur:90,name:'동안고 1학년',school:'동안고',grade:'고1',material:'컬러링 Vol.1+2',place:'508호 수업실',memo:''},
        {id:'l4',day:3,time:'19:00',dur:90,name:'평촌고 1학년',school:'평촌고',grade:'고1',material:'스케치+드로잉',place:'508호 수업실',memo:''},
        {id:'l5',day:4,time:'17:00',dur:90,name:'평촌중 2학년',school:'평촌중',grade:'중2',material:'스케치+드로잉',place:'508호 수업실',memo:'오답 노트 검사'},
        {id:'l6',day:4,time:'19:30',dur:90,name:'동안고 1학년',school:'동안고',grade:'고1',material:'컬러링 Vol.1+2',place:'508호 수업실',memo:''},
        {id:'l7',day:5,time:'19:00',dur:90,name:'평촌고 1학년',school:'평촌고',grade:'고1',material:'스케치+드로잉',place:'508호 수업실',memo:'주간 확인 테스트'},
        {id:'l8',day:6,time:'13:00',dur:120,name:'인덕원고 1학년',school:'인덕원고',grade:'고1',material:'크로키+포인팅',place:'508호 수업실',memo:'주말 보강'}
      ],
      students:[
        {id:'s1',name:'김도윤',school:'평촌중',grade:'중2',track:'스케치+드로잉',current:'4등급',target:'2등급',started:'2027-01-05',
          memos:[
            {id:'m1',date:'2026-11-24',type:'취약 단원',text:'이차함수 그래프의 평행이동에서 부호 실수가 반복됩니다. 다음 주 드로잉 04단원 8문항을 추가로 배정했습니다.'},
            {id:'m2',date:'2026-11-19',type:'숙제',text:'드로잉 12문항 중 10문항 완료(83%). 틀린 2문항은 풀이 과정이 생략되어 있어 과정 쓰기부터 지도할 예정입니다.'}
          ]},
        {id:'s2',name:'박서연',school:'평촌고',grade:'고1',track:'컬러링 Vol.1+2',current:'3등급',target:'1등급',started:'2027-01-05',
          memos:[
            {id:'m3',date:'2026-11-25',type:'시험',text:'2학기 기말 모의 78점(3등급). 미적분 진도보다 공통수학2 복습을 먼저 하는 편이 좋겠습니다.'},
            {id:'m4',date:'2026-11-20',type:'상담',text:'학부모 상담: 평일 야간 자습 시간 확보가 어려우시다고 해서 주말 보강 1회를 제안했습니다.'}
          ]},
        {id:'s3',name:'이준호',school:'동안고',grade:'고1',track:'스케치+드로잉',current:'4등급',target:'3등급',started:'2027-01-05',
          memos:[
            {id:'m5',date:'2026-11-24',type:'숙제',text:'스케치 03단원 개념 정리 노트를 제출했습니다. 스스로 요약하는 습관이 붙고 있습니다.'}
          ]},
        {id:'s4',name:'최하은',school:'인덕원고',grade:'고1',track:'크로키+포인팅',current:'5등급',target:'3등급',started:'2027-01-05',
          memos:[
            {id:'m6',date:'2026-11-22',type:'취약 단원',text:'경우의 수 문제에서 조건을 빠뜨리는 경우가 많습니다. 크로키 02단원을 다시 풀게 할 예정입니다.'}
          ]}
      ],
      reports:[],
      todos:[
        {id:'t1',title:'갈미O&M프라자 508호 상가 계약',detail:'보증금 500만 원 / 월세 65만 원 · 11/20 계약 체결',done:true,due:'2026-11-20'},
        {id:'t2',title:'교육청 교습소 양도·양수 허가',detail:'안양과천교육지원청 · 11/25 허가 완료',done:true,due:'2026-11-25'},
        {id:'t3',title:'교육청 교습자 변경 신고',detail:'11/25 신고 완료 · 변경된 교습자로 게시표 갱신',done:true,due:'2026-11-25'},
        {id:'t12',title:'메가스터디 인강 및 현우진 교재 패키지 구매',detail:'11월 29일(일) 전까지 구매 완료',done:false,due:'2026-11-29'},
        {id:'t4',title:'학원배상책임보험 증권 한도 확인 및 교육청 제출',detail:'대인·대물 한도 확인 후 증권 사본 제출 · 12/2 이내',done:false,due:'2026-12-02'},
        {id:'t5',title:'교습소 031 대표번호 개통',detail:'추천: 031-0314 / 031-1414 계열 · 개통 후 게시표·플레이스에 반영',done:false,due:'2026-12-08'},
        {id:'t6a',title:'인테리어 문의 완료: 철거(파란철거) · 전기(안양전기수리다원) · 간판(간판팩토리)',detail:'철거 파란철거 · 전기 안양전기수리다원 · 간판 간판팩토리(오로지광고디자인) 문의 완료 (일정·시안 조율 대기)',done:true,due:'2026-11-28'},
        {id:'t6b',title:'인테리어 문의 예정: 텍스 천장 · 인테리어 코지',detail:'텍스 천장 신규시공 · 코지(도장·못빼기/템바보드/싱크대·하부장/데코타일) 문의 필요',done:false,due:'2026-11-30'},
        {id:'t6',title:'간소화 인테리어 본공사 진행',detail:'철거 → 전기 → 텍스 천장 → LED매립등 → 도장·데코타일·싱크대·템바보드 → 칠판·간판/시트지',done:false,due:'2026-12-20'},
        {id:'t7',title:'세움터 508호 건축물현황도(도면) 발급 확인',detail:'시설 변경신고서에 첨부할 건축물대장 현황도 발급',done:false,due:'2026-12-05'},
        {id:'t8',title:"교육청 명칭('윤곽수학')·시설·교습비 변경신고 및 게시표 부착",detail:'변경신고 후 게시표를 학부모가 보는 곳에 부착',done:false,due:'2026-12-22'},
        {id:'t9',title:'홈택스 사업자등록 상호 정정',detail:"방문과외 사업자 상호를 '윤곽수학'으로 정정",done:false,due:'2026-12-10'},
        {id:'t10',title:"네이버 플레이스 '윤곽수학' 등록 및 블로그 첫 글 발행",detail:'플레이스 등록 후 블로그 첫 글 연결 · 학원법 사전홍보 문구 주의',done:false,due:'2026-12-15'},
        {id:'t11',title:'미니가전·책걸상·화이트보드 구매 및 세팅',detail:'공사 마감일 맞춰 배송 지정 · 책걸상 4세트 · 미니 냉장고/전자레인지',done:false,due:'2026-12-28'}
      ],
      tasks:[], consults:[], tuition:[], expenses:[],
      books:defaultBooks(), promos:defaultPromos(),
      ui:{tab:'work',day:null,grade:'all',student:null,todoFilter:'all',taskFilter:'all',stuSec:'tt',stage:'all',bookFilter:'all',openSec:'prep',month:null}
    };
  }

  /* ---------------- 상태 ---------------- */
  var state=null;
  var modalKind=null;

  function load(){
    try{
      var raw=localStorage.getItem(KEY);
      if(!raw) return defaults();
      var o=JSON.parse(raw);
      if(!o||typeof o!=='object') return defaults();
      var d=defaults();
      o.lessons=Array.isArray(o.lessons)?o.lessons:d.lessons;
      o.students=Array.isArray(o.students)?o.students:d.students;
      o.reports=Array.isArray(o.reports)?o.reports:[];
      o.todos=Array.isArray(o.todos)?o.todos:d.todos;
      o.tasks=Array.isArray(o.tasks)?o.tasks:[];
      o.consults=Array.isArray(o.consults)?o.consults:[];
      o.tuition=Array.isArray(o.tuition)?o.tuition:[];
      o.expenses=Array.isArray(o.expenses)?o.expenses:[];
      o.books=Array.isArray(o.books)&&o.books.length?o.books:defaultBooks();
      o.promos=Array.isArray(o.promos)&&o.promos.length?o.promos:defaultPromos();
      o.ui=Object.assign({},d.ui,o.ui||{});
      var dirty=false;

      /* v1의 탭 이름을 v2 6개 탭으로 한 번만 옮긴다 */
      if(o.mig2!=='v2-tabs-1'){
        var TABMAP={map:'open',timetable:'students',report:'students',todos:'open'};
        if(o.ui&&TABMAP[o.ui.tab]){
          if(o.ui.tab==='timetable') o.ui.stuSec='tt';
          else if(o.ui.tab==='report') o.ui.stuSec='report';
          o.ui.tab=TABMAP[o.ui.tab];
        }
        if(!o.ui.stuSec) o.ui.stuSec='tt';
        o.mig2='v2-tabs-1'; dirty=true;
      }
      if(TABS.indexOf(o.ui.tab)<0) o.ui.tab='work';
      if(!o.ui.month) o.ui.month=ymd(new Date()).slice(0,7);

      /* 저장된 화면에도 t6a 업체명을 한 번만 맞춰 넣는다 (사용자가 직접 고친 문구는 그대로 둔다) */
      try{
        if(o.mig!=='t6a-vendors-1'){
          var oldT6a='인테리어 문의 완료: 철거(파란철거) · 전기 · 간판(간판팩토리)';
          for(var mi=0;mi<o.todos.length;mi++){
            var mt=o.todos[mi];
            if(mt&&mt.id==='t6a'&&mt.title===oldT6a){
              mt.title='인테리어 문의 완료: 철거(파란철거) · 전기(안양전기수리다원) · 간판(간판팩토리)';
              mt.detail='철거 파란철거 · 전기 안양전기수리다원 · 간판 간판팩토리(오로지광고디자인) 문의 완료 (일정·시안 조율 대기)';
            }
          }
          o.mig='t6a-vendors-1'; dirty=true;
        }
      }catch(e){}
      if(dirty){ try{ localStorage.setItem(KEY,JSON.stringify(o)); }catch(e){} }
      return o;
    }catch(e){ return defaults(); }
  }
  var saveTimer=null;
  function save(){
    try{ localStorage.setItem(KEY,JSON.stringify(state)); }catch(e){}
    var f=document.getElementById('saveFlag');
    if(f) f.innerHTML='<i></i> 저장됨 · '+hm(new Date());
    if(saveTimer) clearTimeout(saveTimer);
    saveTimer=setTimeout(function(){
      var g=document.getElementById('saveFlag');
      if(g) g.innerHTML='<i></i> 자동 저장 켜짐';
    },2600);
  }

  /* ---------------- 작은 도구들 ---------------- */
  function $(id){return document.getElementById(id)}
  function val(id){var e=$(id);return e?(e.value||''):''}
  function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  function uid(){return 'x'+Math.random().toString(36).slice(2,9)}
  function pad(n){return String(n).padStart(2,'0')}
  function ymd(d){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
  function md(d){return (d.getMonth()+1)+'/'+d.getDate()}
  function hm(d){return pad(d.getHours())+':'+pad(d.getMinutes())}
  function parseYmd(s){ if(!s) return null; var p=String(s).split('-').map(Number); if(p.length<3||!p[0]) return null; return new Date(p[0],p[1]-1,p[2]); }
  function today0(){var n=new Date();return new Date(n.getFullYear(),n.getMonth(),n.getDate())}
  function daysBetween(a,b){return Math.round((b-a)/86400000)}
  function weekStart(base){var d=new Date(base.getFullYear(),base.getMonth(),base.getDate());var wd=(d.getDay()+6)%7;d.setDate(d.getDate()-wd);return d}
  function daysLeft(){return daysBetween(today0(),OPEN_DATE)}
  function dlabel(left){ if(left>0) return 'D-'+left; if(left===0) return 'D-DAY'; return 'D+'+Math.abs(left); }
  function num(v){var n=Number(v);return isFinite(n)?n:0}
  function won(n){return num(n).toLocaleString('ko-KR')}
  function monthLabel(m){var p=String(m||'').split('-');return p.length===2&&p[0]?(Number(p[0])+'년 '+(Number(p[1]))+'월'):m}
  function shiftMonth(m,delta){
    var p=String(m||'').split('-'); if(p.length<2) return ymd(new Date()).slice(0,7);
    var d=new Date(Number(p[0]),Number(p[1])-1+Number(delta),1);
    return d.getFullYear()+'-'+pad(d.getMonth()+1);
  }

  var TINTS=[
    {bg:'#EAF3EE',fg:'#256B4E',bd:'#CBE0D4'},
    {bg:'#FBEDE6',fg:'#9C4F31',bd:'#EFD2C4'},
    {bg:'#F5EFE2',fg:'#7A5528',bd:'#E2D2B4'},
    {bg:'#EEF0F7',fg:'#4A4E77',bd:'#CFD3E5'},
    {bg:'#F9F0DC',fg:'#8A6420',bd:'#E9D9B4'},
    {bg:'#F3EDF6',fg:'#6B4C7A',bd:'#DCCFE4'}
  ];
  function tintFor(name){
    var s=String(name||'');var h=0;
    for(var i=0;i<s.length;i++) h=(h*31+s.charCodeAt(i))%997;
    return TINTS[h%TINTS.length];
  }
  var LESSON_TINTS=['#EDF5F0','#FBEDE6','#F5EFE2','#EEF0F7','#F9F0DC','#F3EDF6'];
  var LESSON_INK=['#23664A','#8F4728','#6F4B20','#41466E','#7C5B1B','#5F4269'];
  function lessonTint(l){var s=String(l.school||l.name||'');var h=0;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))%997;return {bg:LESSON_TINTS[h%LESSON_TINTS.length],fg:LESSON_INK[h%LESSON_INK.length]}}

  function toast(msg){
    var t=$('toast'); if(!t) return;
    t.textContent=msg; t.classList.add('on');
    clearTimeout(toast._t);
    toast._t=setTimeout(function(){t.classList.remove('on')},2200);
  }

  /* ---------------- 모달 ---------------- */
  function openModal(o){
    modalKind=o.kind||'';
    $('modalEmoji').textContent=o.emoji||'';
    $('modalTitle').textContent=o.title||'';
    $('modalSub').textContent=o.sub||'';
    $('modalSub').style.display=o.sub?'block':'none';
    $('modalBody').innerHTML=o.body||'';
    $('modalFoot').innerHTML=o.footer||'';
    $('modalFoot').style.display=o.footer?'flex':'none';
    $('modal').classList.toggle('wide',!!o.wide);
    $('overlay').classList.add('on');
    document.body.style.overflow='hidden';
  }
  function closeModal(){
    $('overlay').classList.remove('on');
    modalKind=null;
    document.body.style.overflow='';
  }

  /* ---------------- 통계 ---------------- */
  function stats(){
    var ls=state.lessons||[];
    var done=(state.todos||[]).filter(function(t){return t.done}).length;
    var total=(state.todos||[]).length;
    return {
      left:daysLeft(),
      students:(state.students||[]).length,
      lessons:ls.length,
      mins:ls.reduce(function(a,l){return a+(Number(l.dur)||0)},0),
      done:done,total:total,
      pct:total?Math.round(done/total*100):0
    };
  }
  function dueChip(due,done){
    var d=parseYmd(due); if(!d) return '';
    if(done) return '<span class="chip">'+esc(due)+'</span>';
    var dl=daysBetween(today0(),d);
    if(dl<0) return '<span class="chip red">기한 지남 · '+esc(due)+'</span>';
    if(dl===0) return '<span class="chip terra">오늘 마감</span>';
    if(dl<=7) return '<span class="chip terra">D-'+dl+' · '+esc(due)+'</span>';
    return '<span class="chip">D-'+dl+' · '+esc(due)+'</span>';
  }
  function progressCard(el,title,done,total,subLeft,subRight){
    var pct=total?Math.round(done/total*100):0;
    el.innerHTML=
      '<div class="prog-h"><b>'+esc(title)+'</b><span class="chip '+(pct>=60?'sage':'gold')+'">'+done+' / '+total+' 완료</span><span class="num">'+pct+'%</span></div>'+
      '<div class="bar"><i style="width:'+pct+'%"></i></div>'+
      '<div class="prog-n"><span>'+subLeft+'</span><span>'+subRight+'</span></div>';
    return pct;
  }

  /* ================= 1. 수업·할일 ================= */
  function renderWork(){
    var now=new Date(); var wd=(now.getDay()+6)%7+1;
    var todays=(state.lessons||[]).filter(function(l){return Number(l.day)===wd}).sort(byTime);
    var all=state.tasks||[];
    var open=all.filter(function(t){return !t.done});
    var todayStr=ymd(now);
    var dueToday=open.filter(function(t){return t.due&&t.due<=todayStr});
    var next=dueToday[0]||open.slice().sort(function(a,b){return String(a.due||'9999').localeCompare(String(b.due||'9999'))})[0];

    var lessonsHTML=todays.length?todays.map(function(l){
      return '<div class="tlesson"><b>'+esc(l.time)+'</b><span>'+esc(l.name)+'</span><span class="muted" style="font-size:11px">'+esc(l.material||'교재 미정')+' · '+esc(l.dur||0)+'분</span></div>';
    }).join(''):'<div class="empty-mini">오늘은 수업이 없는 날입니다 · 교재·행정 정리하기 좋은 날</div>';

    var prepList=open.slice().sort(function(a,b){return String(a.due||'9999').localeCompare(String(b.due||'9999'))}).slice(0,4);
    var prepHTML=prepList.length?prepList.map(function(t){
      return '<div class="prepitem"><i></i><span><b style="font-weight:800">'+esc(t.cat||'기타')+'</b> · '+esc(t.title)+'</span></div>';
    }).join(''):'<div class="prepitem"><i></i><span>오늘 남은 할 일이 없습니다. 내일 수업 준비를 미리 적어 두세요.</span></div>';

    $('todayCard').innerHTML=
      '<div>'+
        '<div class="tday">'+now.getFullYear()+'년 '+(now.getMonth()+1)+'월 '+now.getDate()+'일 '+DAYS[wd-1]+'요일</div>'+
        '<div class="tbig">오늘 수업 '+todays.length+'개 · 남은 할 일 '+open.length+'개</div>'+
        '<div class="tchips">'+
          '<span class="chip '+(todays.length?'sage':'')+'">'+(todays.length?'🗓️ 수업 '+todays.length+'개':'☕ 수업 없음')+'</span>'+
          '<span class="chip '+(dueToday.length?'terra':'')+'">'+(dueToday.length?'⏰ 오늘까지 '+dueToday.length+'개':'오늘 마감 없음')+'</span>'+
          '<span class="chip gold">🌱 개원 '+dlabel(daysLeft())+'</span>'+
          (next?'<span class="chip">다음 · '+esc(next.title)+'</span>':'')+
        '</div>'+
        '<div class="tlessons">'+lessonsHTML+'</div>'+
      '</div>'+
      '<div class="tprep"><h4>먼저 할 일</h4>'+prepHTML+
        '<button class="btn btn-ghost btn-block sm" data-action="add-task" style="margin-top:9px">＋ 할 일 추가</button></div>';

    var f=state.ui.taskFilter||'all';
    var done=all.filter(function(t){return t.done});
    $('taskFilters').innerHTML=
      '<button class="fchip" data-action="filter-task" data-f="all" aria-pressed="'+(f==='all')+'">전체 '+all.length+'</button>'+
      '<button class="fchip" data-action="filter-task" data-f="todo" aria-pressed="'+(f==='todo')+'">미완료 '+open.length+'</button>'+
      '<button class="fchip" data-action="filter-task" data-f="done" aria-pressed="'+(f==='done')+'">완료 '+done.length+'</button>';

    var pend=open.slice().sort(function(a,b){return String(a.due||'9999').localeCompare(String(b.due||'9999'))});
    var html='';
    function row(t){
      return '<div class="todo'+(t.done?' done':'')+'">'+
        '<button class="chk" data-action="toggle-task" data-id="'+t.id+'" aria-label="완료 표시" aria-pressed="'+!!t.done+'">✓</button>'+
        '<div class="tmain"><div class="ttl">'+esc(t.title)+'</div>'+
        (t.note?'<div class="tdet">'+esc(t.note)+'</div>':'')+
        '<div class="tmeta"><span class="chip">'+esc(t.cat||'기타')+'</span>'+dueChip(t.due,t.done)+(t.done?'<span class="chip sage">완료</span>':'')+'</div></div>'+
        '<div class="tacts"><button class="mini-btn" data-action="edit-task" data-id="'+t.id+'">수정</button>'+
        '<button class="mini-btn dn" data-action="del-task" data-id="'+t.id+'">삭제</button></div></div>';
    }
    if(f==='all'||f==='todo'){
      if(pend.length){ if(f==='all') html+='<div class="todo-sec">할 일</div>'; html+=pend.map(row).join(''); }
      else html+='<div class="empty"><b>🎉</b>남은 할 일이 없습니다</div>';
    }
    if(f==='all'||f==='done'){
      if(done.length){ if(f==='all') html+='<div class="todo-sec" style="margin-top:18px">완료</div>'; html+=done.map(row).join(''); }
      else if(f==='done') html+='<div class="empty"><b>✅</b>완료한 할 일이 없습니다</div>';
    }
    $('taskList').innerHTML=html;
  }

  /* ---------------- 오피스 맵 ---------------- */
  function renderMap(){
    var s=stats();
    var hours=(s.mins/60);
    var hoursTxt=(Math.round(hours*10)/10).toString().replace('.0','')+'시간';
    $('mapStats').innerHTML=
      '<div class="stat"><span class="stat-ico">🌱</span><div class="stat-k">개원까지</div>'+
      '<div class="stat-v">'+dlabel(s.left)+'</div><div class="stat-s">2027년 1월 4일 개원</div></div>'+
      '<div class="stat"><span class="stat-ico">🧸</span><div class="stat-k">등록 학생</div>'+
      '<div class="stat-v">'+s.students+'<small>명</small></div><div class="stat-s">소수정예 정원 6석</div></div>'+
      '<div class="stat"><span class="stat-ico">🗓️</span><div class="stat-k">이번 주 수업</div>'+
      '<div class="stat-v">'+s.lessons+'<small>회</small></div><div class="stat-s">주 '+hoursTxt+' · 월~토</div></div>'+
      '<div class="stat"><span class="stat-ico">✅</span><div class="stat-k">개원 준비</div>'+
      '<div class="stat-v">'+s.pct+'<small>%</small></div><div class="mini"><i style="width:'+s.pct+'%"></i></div>'+
      '<div class="stat-s">'+s.done+' / '+s.total+' 완료</div></div>';

    var books=state.books||[];
    var fin=books.filter(function(b){return b.status==='완간'}).length;
    var pend=(state.tasks||[]).filter(function(t){return !t.done}).length;
    var cons=(state.consults||[]).filter(function(c){return c.stage!=='등록'&&c.stage!=='보류'}).length;
    var q=[
      {t:'work',i:'✏️',a:'수업·할일',b:'남은 할 일 '+pend+'개'},
      {t:'students',i:'👥',a:'학생관리',b:'학생 '+s.students+'명'},
      {t:'consult',i:'💬',a:'상담 관리',b:'진행 중 '+cons+'건'},
      {t:'books',i:'📚',a:'교재 제작',b:'완간 '+fin+'권'}
    ];
    $('quickLinks').innerHTML=q.map(function(x){
      return '<button class="qcard" data-action="tab" data-tab="'+x.t+'"><span class="qico">'+x.i+'</span><span><span class="qt">'+x.a+'</span><span class="qs">'+x.b+'</span></span></button>';
    }).join('');
  }

  function byTime(a,b){return String(a.time||'').localeCompare(String(b.time||''))}

  /* ---------------- 핀 팝업 ---------------- */
  function pinContent(kind){
    if(kind==='class'){
      var now=new Date();var wd=(now.getDay()+6)%7+1;
      var today=state.lessons.filter(function(l){return Number(l.day)===wd}).sort(byTime);
      var body='<div class="kv" style="margin-top:0">'+
        '<div><k>이번 주 수업</k><b>'+state.lessons.length+'회</b></div>'+
        '<div><k>정원</k><b>6석 · 소수정예</b></div></div>';
      body+='<label class="f" style="margin-top:14px">오늘('+DAYS[wd-1]+') 수업</label>';
      if(today.length){
        body+='<div class="picklist">'+today.map(function(l){
          return '<div class="pick"><b>'+esc(l.time)+' '+esc(l.name)+'</b><span>'+esc(l.material||'')+' · '+esc(l.dur||0)+'분</span></div>';
        }).join('')+'</div>';
      }else{
        body+='<div class="empty" style="padding:18px"><b>☕</b>오늘은 수업이 없습니다</div>';
      }
      return {emoji:'👩‍🏫',title:'수업실',sub:'화이트보드 앞 책상 4개 · 소수정예 수업',body:body,
        footer:'<button class="btn btn-primary" data-action="go" data-tab="students" data-sec="tt">시간표 열기</button>'};
    }
    if(kind==='books'){
      var books=state.books||[];
      var subjects=[];
      books.forEach(function(b){ if(subjects.indexOf(b.subject)<0) subjects.push(b.subject); });
      var fin=books.filter(function(b){return b.status==='완간'});
      var body='<div class="kv" style="margin-top:0"><div><k>완간 교재</k><b>'+fin.length+'권</b></div><div><k>전체 권수</k><b>'+books.length+'권</b></div></div>';
      body+='<div style="margin-top:13px;display:flex;flex-direction:column;gap:7px">'+subjects.map(function(sub){
        var list=books.filter(function(b){return b.subject===sub});
        return '<div style="display:flex;align-items:flex-start;gap:8px;background:#FCF8F1;border:1px solid rgba(139,94,60,.09);border-radius:12px;padding:9px 11px">'+
          '<b style="font-size:12.5px;min-width:64px;letter-spacing:-.02em;padding-top:2px">'+esc(sub)+'</b>'+
          '<span style="display:flex;gap:4px;flex-wrap:wrap">'+list.map(function(b){
            return '<span class="badge '+(b.status==='완간'?'':'br')+'">'+esc(b.title)+(b.status==='완간'?'':' · '+esc(b.status))+'</span>';
          }).join('')+'</span></div>';
      }).join('')+'</div>';
      body+='<p class="muted" style="margin-top:11px;font-size:11px">📦 508호 책장 한 칸에 인쇄본 비치 · 학생 확정 후 수량 발주</p>';
      return {emoji:'📚',title:'교재실',sub:'윤곽수학 완간 '+fin.length+'권',body:body,
        footer:'<button class="btn btn-primary" data-action="go" data-tab="books">교재 현황 열기</button>'};
    }
    if(kind==='office'){
      var pend=state.todos.filter(function(t){return !t.done}).sort(function(a,b){return String(a.due||'').localeCompare(String(b.due||''))}).slice(0,3);
      var body='<div class="kv" style="margin-top:0"><div><k>남은 할 일</k><b>'+state.todos.filter(function(t){return !t.done}).length+'개</b></div><div><k>개원까지</k><b>'+dlabel(daysLeft())+'</b></div></div>';
      body+='<label class="f" style="margin-top:14px">가까운 일정</label>';
      body+=pend.length?pend.map(function(t){
        var d=parseYmd(t.due); var left=d?daysBetween(today0(),d):null;
        var tag=left===null?'':(left<0?'<span class="chip red">기한 지남</span>':(left===0?'<span class="chip terra">오늘</span>':'<span class="chip">D-'+left+'</span>'));
        return '<div style="display:flex;align-items:center;gap:8px;padding:9px 0;border-bottom:1px dashed rgba(139,94,60,.12)">'+
          '<span style="flex:1;font-size:12.5px;font-weight:750;letter-spacing:-.02em">'+esc(t.title)+'</span>'+tag+'</div>';
      }).join(''):'<div class="empty" style="padding:16px">남은 일정이 없습니다 🎉</div>';
      return {emoji:'💼',title:'원장실',sub:'개원 준비 · 행정 서류 진행 상황',body:body,
        footer:'<button class="btn btn-primary" data-action="go" data-tab="open" data-sec="prep">개원준비일정 열기</button>'};
    }
    // lounge
    var reps=state.reports||[];
    var body='<div class="kv" style="margin-top:0"><div><k>저장된 보고서</k><b>'+reps.length+'건</b></div><div><k>이번 주</k><b>'+weekRangeText()+'</b></div></div>';
    if(reps.length){
      body+='<div style="margin-top:12px;display:flex;flex-direction:column;gap:7px">'+reps.slice(0,2).map(function(r){
        return '<div style="background:#FCF8F1;border-radius:12px;padding:9px 11px;font-size:11.5px;font-weight:650;color:#5B4B3D">'+
          '<b style="display:block;font-size:12px;margin-bottom:2px">'+esc((r.school||'')+' '+(r.grade||'')+' '+r.name)+'</b>'+
          esc((r.text||'').split('\n').slice(2,3).join('')||'보고서')+'</div>';
      }).join('')+'</div>';
    }else{
      body+='<div class="empty" style="padding:20px;margin-top:12px"><b>☕</b>아직 저장된 보고서가 없습니다<br>이번 주 수업을 3~4줄로 정리해 보세요</div>';
    }
    return {emoji:'💬',title:'상담존',sub:'소파 · 학부모 상담 공간',body:body,
      footer:'<button class="btn btn-primary" data-action="go" data-tab="students" data-sec="report">학습보고서 쓰기</button>'};
  }

  /* ---------------- 시간표 ---------------- */
  function renderTimetable(){
    var ws=weekStart(new Date());
    var todayIdx=(new Date().getDay()+6)%7+1;
    var total=state.lessons.reduce(function(a,l){return a+(Number(l.dur)||0)},0);
    $('ttSummary').textContent='이번 주 '+state.lessons.length+'개 수업 · '+(Math.round(total/60*10)/10).toString().replace('.0','')+'시간 · '+md(ws)+'~'+md(new Date(ws.getFullYear(),ws.getMonth(),ws.getDate()+6));

    var cols='';
    for(var d=1;d<=7;d++){
      var date=new Date(ws.getFullYear(),ws.getMonth(),ws.getDate()+d-1);
      var list=state.lessons.filter(function(l){return Number(l.day)===d}).sort(byTime);
      cols+='<div class="day'+(d===todayIdx?' today':'')+'">'+
        '<div class="dhead"><b>'+DAYS[d-1]+'</b><span>'+md(date)+'</span></div>';
      if(list.length){
        cols+=list.map(function(l){
          var t=lessonTint(l);
          return '<button class="lesson" data-action="edit-lesson" data-id="'+l.id+'" style="background:'+t.bg+';color:'+t.fg+'">'+
            '<span class="lt">'+esc(l.time)+' · '+esc(l.dur||0)+'분</span>'+
            '<span class="ln">'+esc(l.name)+'</span>'+
            '<span class="lm">'+esc(l.material||'교재 미정')+'</span></button>';
        }).join('');
      }else{
        cols+='<div class="dayempty">수업 없음</div>';
      }
      cols+='</div>';
    }
    $('ttDesktop').innerHTML=cols;

    if(!state.ui.day || state.ui.day<1 || state.ui.day>7) state.ui.day=todayIdx;
    var sd=state.ui.day;
    var tabs='';
    for(var k=1;k<=7;k++){
      var dt=new Date(ws.getFullYear(),ws.getMonth(),ws.getDate()+k-1);
      var cnt=state.lessons.filter(function(l){return Number(l.day)===k}).length;
      tabs+='<button class="dtab" data-action="pick-day" data-day="'+k+'" aria-selected="'+(k===sd)+'">'+
        '<span>'+DAYS[k-1]+'</span><small>'+md(dt)+'</small>'+(cnt?'<span class="dot"></span>':'<span class="dot" style="background:transparent"></span>')+'</button>';
    }
    var mlist=state.lessons.filter(function(l){return Number(l.day)===sd}).sort(byTime);
    $('ttMobile').innerHTML='<div class="daytabs">'+tabs+'</div><div class="mlist">'+
      (mlist.length?mlist.map(function(l){
        var t=lessonTint(l);
        return '<button class="mcard" data-action="edit-lesson" data-id="'+l.id+'" style="background:'+t.bg+';color:'+t.fg+'">'+
          '<span class="mtime">'+esc(l.time)+'</span>'+
          '<span class="mbody"><b>'+esc(l.name)+'</b><span>'+esc(l.material||'교재 미정')+' · '+esc(l.dur||0)+'분 · '+esc(l.place||'508호')+'</span></span></button>';
      }).join(''):'<div class="empty"><b>☕</b>'+DAYS[sd-1]+'요일은 수업이 없습니다</div>')+'</div>';
  }

  /* ---------------- 학생 ---------------- */
  function renderStudentFilters(){
    var grades=[];
    state.students.forEach(function(s){ if(s.grade && grades.indexOf(s.grade)<0) grades.push(s.grade); });
    var html='<button class="fchip" data-action="filter-grade" data-grade="all" aria-pressed="'+(state.ui.grade==='all')+'">전체 '+state.students.length+'</button>';
    grades.forEach(function(g){
      var n=state.students.filter(function(s){return s.grade===g}).length;
      html+='<button class="fchip" data-action="filter-grade" data-grade="'+esc(g)+'" aria-pressed="'+(state.ui.grade===g)+'">'+esc(g)+' '+n+'</button>';
    });
    $('stuFilters').innerHTML=html;
  }

  function renderStudentList(){
    var q=(val('stuSearch')||'').trim().toLowerCase();
    var f=state.ui.grade||'all';
    var list=state.students.filter(function(s){
      var hay=((s.name||'')+' '+(s.school||'')+' '+(s.grade||'')).toLowerCase();
      return (!q||hay.indexOf(q)>=0)&&(f==='all'||s.grade===f);
    });
    if(!list.length){
      $('studentList').innerHTML='<div class="empty"><b>🔍</b>조건에 맞는 학생이 없습니다</div>';
      return;
    }
    $('studentList').innerHTML=list.map(function(s){
      var t=tintFor(s.school);
      var memos=s.memos||[];
      var last=memos.slice().sort(function(a,b){return String(b.date||'').localeCompare(String(a.date||''))})[0];
      return '<button class="scard'+(state.ui.student===s.id?' sel':'')+'" data-action="pick-student" data-id="'+s.id+'">'+
        '<span class="ava" style="background:'+t.bg+';color:'+t.fg+'">'+esc((s.name||'?').charAt(0))+'</span>'+
        '<span class="sinfo"><span class="sname">'+esc(s.name)+'</span>'+
        '<span class="ssub">'+esc(s.school)+' '+esc(s.grade)+' · 현재 '+esc(s.current||'-')+' → 목표 '+esc(s.target||'-')+'</span>'+
        '<span class="smeta"><span class="badge br">'+esc(s.track||'교재 미정')+'</span><span class="badge">메모 '+memos.length+'</span>'+
        (last?'<span class="muted" style="font-size:10px">최근 '+esc(last.date)+'</span>':'')+'</span></span>'+
        '<span class="chev">›</span></button>';
    }).join('');
  }

  function studentDetailHTML(id){
    var s=state.students.filter(function(x){return x.id===id})[0];
    if(!s) return '<div class="empty"><b>👨‍🎓</b>학생을 선택하면 메모장이 열립니다</div>';
    var t=tintFor(s.school);
    var memos=(s.memos||[]).slice().sort(function(a,b){return String(b.date||'').localeCompare(String(a.date||''))});
    var types=['취약 단원','숙제','시험','상담','기타'];
    var html='<div class="dtop">'+
      '<span class="ava" style="background:'+t.bg+';color:'+t.fg+'">'+esc((s.name||'?').charAt(0))+'</span>'+
      '<div style="min-width:0"><div class="dname">'+esc(s.name)+'</div>'+
      '<div class="dsub">'+esc(s.school)+' '+esc(s.grade)+' · 등록 '+esc(s.started||'-')+'</div>'+
      '<div class="dtags"><span class="badge br">'+esc(s.track||'교재 미정')+'</span><span class="badge">현재 '+esc(s.current||'-')+'</span><span class="badge">목표 '+esc(s.target||'-')+'</span></div></div>'+
      '<div class="dacts"><button class="icobtn" data-action="edit-student" data-id="'+s.id+'" title="학생 정보 수정">✎</button>'+
      '<button class="icobtn" data-action="del-student" data-id="'+s.id+'" title="학생 삭제">🗑</button></div></div>'+
      '<div class="kv"><div><k>메모</k><b>'+memos.length+'건</b></div><div><k>최근 기록</k><b>'+(memos[0]?esc(memos[0].date):'-')+'</b></div></div>'+
      '<div class="memof">'+
        '<div class="row2"><select id="mType" aria-label="메모 종류">'+types.map(function(x){return '<option>'+x+'</option>'}).join('')+'</select>'+
        '<input type="date" id="mDate" value="'+ymd(new Date())+'" aria-label="메모 날짜"></div>'+
        '<textarea id="mText" rows="3" placeholder="취약 단원, 숙제 이행도, 시험 점수, 상담 내용을 적어 두세요"></textarea>'+
        '<button class="btn btn-sage btn-block sm" data-action="add-memo" data-id="'+s.id+'">＋ 메모 추가</button>'+
      '</div>'+
      '<div class="memolist">'+(memos.length?memos.map(function(m){
        return '<div class="memo"><div class="memo-h"><b>'+esc(m.date)+'</b><span class="badge">'+esc(m.type||'기타')+'</span></div>'+
          '<p>'+esc(m.text)+'</p><button class="del" data-action="del-memo" data-id="'+s.id+'" data-memo="'+m.id+'" title="삭제">✕</button></div>';
      }).join(''):'<div class="empty" style="padding:20px"><b>📝</b>아직 메모가 없습니다<br>첫 수업 기록을 남겨 보세요</div>')+'</div>';
    return html;
  }

  function renderStudents(){
    renderStudentFilters();
    renderStudentList();
    var id=state.ui.student;
    if(!id && state.students.length) id=state.students[0].id;
    state.ui.student=id;
    $('studentDetail').innerHTML=studentDetailHTML(id);
  }

  function refreshStudentView(id){
    if(modalKind==='student:'+id){
      $('modalBody').innerHTML=studentDetailHTML(id);
    }else{
      renderStudentList();
      $('studentDetail').innerHTML=studentDetailHTML(id);
    }
  }

  /* ---------------- 보고서 ---------------- */
  function weekRangeText(){
    var ws=weekStart(new Date());var we=new Date(ws.getFullYear(),ws.getMonth(),ws.getDate()+6);
    return md(ws)+'~'+md(we);
  }
  function fillReportStudents(){
    var sel=$('rpStudent'); if(!sel) return;
    var cur=sel.value||(state.students[0]&&state.students[0].id)||'';
    sel.innerHTML=state.students.length?state.students.map(function(s){
      return '<option value="'+s.id+'">'+esc(s.school+' '+s.grade+' '+s.name)+'</option>';
    }).join(''):'<option value="">학생을 먼저 추가하세요</option>';
    if(cur && state.students.some(function(s){return s.id===cur})) sel.value=cur;
  }
  function collectReport(){
    return {
      studentId:val('rpStudent'),
      unit:(val('rpUnit')||'').trim(),
      homework:val('rpHw')||'0',
      good:(val('rpGood')||'').trim(),
      improve:(val('rpImprove')||'').trim(),
      next:(val('rpNext')||'').trim()
    };
  }
  function buildReportText(r,withHeader){
    var st=state.students.filter(function(s){return s.id===r.studentId})[0];
    var who=st?(st.school+' '+st.grade+' '+st.name):'학생';
    var L=[];
    if(withHeader!==false) L.push('[윤곽수학 주간 학습보고서] '+weekRangeText());
    L.push(who+' · 숙제 이행률 '+(r.homework||0)+'%');
    if(r.unit) L.push('이번 주: '+r.unit);
    if(r.good) L.push('잘한 점: '+r.good);
    if(r.improve) L.push('보완점: '+r.improve);
    if(r.next) L.push('다음 주: '+r.next);
    return L.join('\n');
  }
  function updatePreview(){
    var hw=$('rpHw'); if(hw) $('hwOut').textContent=hw.value+'%';
    var r=collectReport();
    var txt=buildReportText(r);
    $('rpPreview').textContent=txt;
  }
  function renderReports(){
    var reps=state.reports||[];
    $('reportCount').textContent=reps.length?reps.length+'건':'' ;
    if(!reps.length){
      $('reportHistory').innerHTML='<div class="empty"><b>🗂️</b>아직 저장한 보고서가 없습니다<br>위에서 내용을 채우고 <b style="display:inline;font-size:12.5px;color:#8B5E3C">저장하기</b>를 눌러 주세요</div>';
      return;
    }
    $('reportHistory').innerHTML=reps.map(function(r){
      var when=r.savedAt?new Date(r.savedAt):null;
      return '<div class="hist"><div class="hist-h"><b>'+esc((r.school||'')+' '+(r.grade||'')+' '+r.name)+'</b>'+
        '<span class="chip">'+esc(weekRangeText())+'</span>'+
        (when?'<span class="muted">'+md(when)+' '+hm(when)+' 저장</span>':'')+
        '<span class="sp"><button class="mini-btn" data-action="copy-saved" data-id="'+r.id+'">복사</button>'+
        '<button class="mini-btn dn" data-action="del-report" data-id="'+r.id+'">삭제</button></span></div>'+
        '<pre>'+esc(r.text)+'</pre></div>';
    }).join('');
  }

  /* ---------------- 개원준비 ---------------- */
  function renderTodos(){
    var all=state.todos||[];
    var done=all.filter(function(t){return t.done});
    var pend=all.filter(function(t){return !t.done}).sort(function(a,b){return String(a.due||'9999').localeCompare(String(b.due||'9999'))});
    var next=pend[0];
    var left=daysLeft();
    progressCard($('progCard'),'개원 준비 진행률',done.length,all.length,
      '🌱 개원까지 '+dlabel(left)+' (2027.01.04)',
      next?'다음 할 일 · '+esc(next.title):'모든 준비 완료 🎉');

    var f=state.ui.todoFilter||'all';
    $('todoFilters').innerHTML=
      '<button class="fchip" data-action="filter-todo" data-f="all" aria-pressed="'+(f==='all')+'">전체 '+all.length+'</button>'+
      '<button class="fchip" data-action="filter-todo" data-f="todo" aria-pressed="'+(f==='todo')+'">예정 '+pend.length+'</button>'+
      '<button class="fchip" data-action="filter-todo" data-f="done" aria-pressed="'+(f==='done')+'">완료 '+done.length+'</button>';

    var html='';
    function row(t){
      return '<div class="todo'+(t.done?' done':'')+'">'+
        '<button class="chk" data-action="toggle-todo" data-id="'+t.id+'" aria-label="완료 표시" aria-pressed="'+!!t.done+'">✓</button>'+
        '<div class="tmain"><div class="ttl">'+esc(t.title)+'</div>'+
        (t.detail?'<div class="tdet">'+esc(t.detail)+'</div>':'')+
        '<div class="tmeta">'+dueChip(t.due,t.done)+(t.done?'<span class="chip sage">완료</span>':'')+'</div></div>'+
        '<div class="tacts"><button class="mini-btn" data-action="edit-todo" data-id="'+t.id+'">수정</button>'+
        '<button class="mini-btn dn" data-action="del-todo" data-id="'+t.id+'">삭제</button></div></div>';
    }
    if(f==='all'||f==='todo'){
      if(pend.length){ if(f==='all') html+='<div class="todo-sec">예정</div>'; html+=pend.map(row).join(''); }
      else html+='<div class="empty" style="margin-top:8px"><b>🎉</b>남은 일정이 없습니다</div>';
    }
    if(f==='all'||f==='done'){
      if(done.length){ if(f==='all') html+='<div class="todo-sec">완료</div>'; html+=done.map(row).join(''); }
      else if(f==='done') html+='<div class="empty"><b>✅</b>완료한 일정이 없습니다</div>';
    }
    $('todoList').innerHTML=html;
  }

  function renderPromos(){
    var all=state.promos||[];
    var done=all.filter(function(t){return t.done});
    progressCard($('promoCard'),'홍보 진행률',done.length,all.length,
      '📣 블로그 · 플레이스 · 인스타',
      done.length===all.length&&all.length?'모두 완료 🎉':('남은 항목 '+(all.length-done.length)+'개'));
    var pend=all.filter(function(t){return !t.done});
    var html='';
    function row(t){
      return '<div class="todo'+(t.done?' done':'')+'">'+
        '<button class="chk" data-action="toggle-promo" data-id="'+t.id+'" aria-label="완료 표시" aria-pressed="'+!!t.done+'">✓</button>'+
        '<div class="tmain"><div class="ttl">'+esc(t.title)+'</div>'+
        (t.note?'<div class="tdet">'+esc(t.note)+'</div>':'')+'</div>'+
        '<div class="tacts"><button class="mini-btn" data-action="edit-promo" data-id="'+t.id+'">수정</button>'+
        '<button class="mini-btn dn" data-action="del-promo" data-id="'+t.id+'">삭제</button></div></div>';
    }
    if(pend.length) html+='<div class="todo-sec">할 일</div>'+pend.map(row).join('');
    if(done.length) html+='<div class="todo-sec">완료</div>'+done.map(row).join('');
    $('promoList').innerHTML=html;
  }

  /* ================= 3. 상담 ================= */
  function stageChip(st){
    var i=STAGES.indexOf(st);
    var cls=['gold','terra','sage',''][i]||'';
    return '<span class="chip '+cls+'">'+esc(st||'문의')+'</span>';
  }
  function renderConsult(){
    var all=state.consults||[];
    var counts={};
    STAGES.forEach(function(s){counts[s]=all.filter(function(c){return (c.stage||'문의')===s}).length});
    $('consultStats').innerHTML=STAGES.map(function(s){
      return '<div class="stat"><div class="stat-k">'+s+'</div><div class="stat-v">'+counts[s]+'<small>건</small></div>'+
        '<div class="stat-s">'+(s==='문의'?'새로 들어온 상담':(s==='테스트'?'진단 테스트 예정':(s==='등록'?'등록 완료':'보류 · 재연락')))+'</div></div>';
    }).join('');

    var f=state.ui.stage||'all';
    $('stageFilters').innerHTML=
      '<button class="fchip" data-action="filter-stage" data-stage="all" aria-pressed="'+(f==='all')+'">전체 '+all.length+'</button>'+
      STAGES.map(function(s){
        return '<button class="fchip" data-action="filter-stage" data-stage="'+s+'" aria-pressed="'+(f===s)+'">'+s+' '+counts[s]+'</button>';
      }).join('');

    var list=all.filter(function(c){return f==='all'||(c.stage||'문의')===f});
    if(!list.length){
      $('consultList').innerHTML='<div class="empty" style="grid-column:1/-1"><b>💬</b>'+(all.length?'조건에 맞는 상담이 없습니다':'아직 등록된 상담이 없습니다<br>문의가 오면 이름·연락처·학교만 적어 두세요')+'</div>';
      return;
    }
    list=list.slice().sort(function(a,b){return String(b.updated||'').localeCompare(String(a.updated||''))});
    $('consultList').innerHTML=list.map(function(c){
      var t=tintFor(c.school||c.name);
      var stage=c.stage||'문의';
      return '<div class="ccard">'+
        '<div class="chead"><span class="ava" style="background:'+t.bg+';color:'+t.fg+'">'+esc((c.name||'?').charAt(0))+'</span>'+
        '<div class="cwho"><div class="cname">'+esc(c.name||'이름 없음')+'</div>'+
        '<div class="csub">'+esc([c.school,c.grade].filter(Boolean).join(' ')||'학교 미정')+'</div></div>'+
        stageChip(stage)+'</div>'+
        '<div class="cmeta">'+
          (c.phone?'<a class="tel" href="tel:'+esc(String(c.phone).replace(/[^0-9+]/g,''))+'">📱 '+esc(c.phone)+'</a>':'<span class="mlab">연락처 없음</span>')+
          (c.testAt?'<span class="chip '+(c.testAt<ymd(new Date())?'red':'terra')+'">🧪 테스트 '+esc(c.testAt)+'</span>':'')+
          (c.updated?'<span class="mlab">최근 '+esc(c.updated)+'</span>':'')+
        '</div>'+
        (c.note?'<p class="cnote">'+esc(c.note)+'</p>':'')+
        '<div class="cfoot"><select data-change="consult-stage" data-id="'+c.id+'" aria-label="상담 단계">'+
          STAGES.map(function(s){return '<option'+(s===stage?' selected':'')+'>'+s+'</option>'}).join('')+
        '</select><span class="sp"><button class="mini-btn" data-action="edit-consult" data-id="'+c.id+'">수정</button>'+
        '<button class="mini-btn dn" data-action="del-consult" data-id="'+c.id+'">삭제</button></span></div>'+
      '</div>';
    }).join('');
  }

  /* ================= 4. 교재 ================= */
  function bookStatusCls(st){var i=BOOK_STATUS.indexOf(st);return 'st'+(i<0?0:i)}
  function renderBooks(){
    var all=state.books||[];
    var fin=all.filter(function(b){return b.status==='완간'}).length;
    progressCard($('bookCard'),'「윤곽수학」 제작 현황',fin,all.length,
      '📚 완간 '+fin+'권 · 전체 '+all.length+'권',
      '남은 권 '+(all.length-fin)+'권');

    var f=state.ui.bookFilter||'all';
    $('bookFilters').innerHTML='<button class="fchip" data-action="filter-book" data-f="all" aria-pressed="'+(f==='all')+'">전체 '+all.length+'</button>'+
      BOOK_STATUS.map(function(s){
        var n=all.filter(function(b){return b.status===s}).length;
        return '<button class="fchip" data-action="filter-book" data-f="'+s+'" aria-pressed="'+(f===s)+'">'+s+' '+n+'</button>';
      }).join('');

    var list=all.filter(function(b){return f==='all'||b.status===f});
    if(!list.length){
      $('bookList').innerHTML='<div class="empty"><b>📚</b>'+(all.length?'해당 상태의 교재가 없습니다':'등록된 교재가 없습니다')+'</div>';
      return;
    }
    var subjects=[];
    list.forEach(function(b){ if(subjects.indexOf(b.subject)<0) subjects.push(b.subject); });
    $('bookList').innerHTML=subjects.map(function(sub){
      var items=list.filter(function(b){return b.subject===sub});
      var dn=items.filter(function(b){return b.status==='완간'}).length;
      return '<div class="bgroup"><div class="bgroup-h"><b>'+esc(sub)+'</b><span class="n">완간 '+dn+' / '+items.length+'</span></div>'+
        items.map(function(b){
          var st=b.status||'기획';
          return '<div class="brow"><div class="bt"><b>'+esc(b.title||'제목 없음')+'</b>'+
            (b.note?'<span>'+esc(b.note)+'</span>':'')+'</div>'+
            '<select class="'+bookStatusCls(st)+'" data-change="book-status" data-id="'+b.id+'" aria-label="진행 상태">'+
              BOOK_STATUS.map(function(s){return '<option'+(s===st?' selected':'')+'>'+s+'</option>'}).join('')+
            '</select>'+
            '<div class="acts"><button class="mini-btn" data-action="edit-book" data-id="'+b.id+'">수정</button>'+
            '<button class="mini-btn dn" data-action="del-book" data-id="'+b.id+'">삭제</button></div></div>';
        }).join('')+'</div>';
    }).join('');
  }

  /* ================= 5. 수납·지출 ================= */
  function tuitRec(sid,month){
    return (state.tuition||[]).filter(function(r){return r.sid===sid&&r.month===month})[0];
  }
  function lastAmount(sid,month){
    var list=(state.tuition||[]).filter(function(r){return r.sid===sid&&Number(r.amount)>0&&String(r.month)<String(month)})
      .sort(function(a,b){return String(b.month).localeCompare(String(a.month))});
    return list.length?num(list[0].amount):0;
  }
  function ensureMonth(month){
    var changed=false;
    (state.students||[]).forEach(function(s){
      if(tuitRec(s.id,month)) return;
      var pre=lastAmount(s.id,month);
      if(pre>0){
        state.tuition.push({id:uid(),sid:s.id,month:month,amount:pre,paid:false,paidAt:''});
        changed=true;
      }
    });
    if(changed) save();
  }
  function upsertTui(sid,month,patch){
    var r=tuitRec(sid,month);
    if(!r){
      r={id:uid(),sid:sid,month:month,amount:0,paid:false,paidAt:''};
      state.tuition.push(r);
    }
    Object.assign(r,patch);
    save(); renderMoney();
  }

  function renderMoney(){
    var month=state.ui.month||ymd(new Date()).slice(0,7);
    var mt=$('moneyMonth'); if(mt) mt.value=month;
    ensureMonth(month);

    var students=state.students||[];
    var recs=students.map(function(s){return {s:s,r:tuitRec(s.id,month)}});
    var paidSum=0,unpaidSum=0;
    recs.forEach(function(x){
      if(!x.r) return;
      if(x.r.paid) paidSum+=num(x.r.amount); else unpaidSum+=num(x.r.amount);
    });
    var exps=(state.expenses||[]).filter(function(e){return String(e.date||'').slice(0,7)===month});
    var expSum=exps.reduce(function(a,e){return a+num(e.amount)},0);
    var net=paidSum-expSum;

    $('moneyStats').innerHTML=
      '<div class="stat"><span class="stat-ico">💵</span><div class="stat-k">수납 합계</div>'+
        '<div class="stat-v">'+won(paidSum)+'<small>원</small></div><div class="stat-s">'+monthLabel(month)+' · 납부 완료</div></div>'+
      '<div class="stat"><span class="stat-ico">⏳</span><div class="stat-k">미납</div>'+
        '<div class="stat-v">'+won(unpaidSum)+'<small>원</small></div><div class="stat-s">'+recs.filter(function(x){return x.r&&!x.r.paid&&num(x.r.amount)>0}).length+'명 미수</div></div>'+
      '<div class="stat"><span class="stat-ico">🧾</span><div class="stat-k">지출 합계</div>'+
        '<div class="stat-v">'+won(expSum)+'<small>원</small></div><div class="stat-s">'+exps.length+'건</div></div>'+
      '<div class="stat"><span class="stat-ico">🧮</span><div class="stat-k">순액</div>'+
        '<div class="stat-v" style="color:'+(net<0?'#B14A35':'#246147')+'">'+won(net)+'<small>원</small></div><div class="stat-s">수납 − 지출</div></div>';

    if(!students.length){
      $('tuitionList').innerHTML='<div class="empty-mini">학생을 먼저 등록하면 월별 수납 체크가 나타납니다</div>';
    }else{
      $('tuitionList').innerHTML='<div class="rowhead">'+students.length+'명 <span class="sp">납부 '+recs.filter(function(x){return x.r&&x.r.paid}).length+'명</span></div>'+
        recs.map(function(x){
          var s=x.s,r=x.r;
          var amt=r?num(r.amount):0;
          var t=tintFor(s.school);
          return '<div class="mrow'+(r&&r.paid?' paid':'')+'">'+
            '<button class="chk" data-action="toggle-tui" data-id="'+s.id+'" aria-label="납부 표시" aria-pressed="'+(!!(r&&r.paid))+'">✓</button>'+
            '<span class="ava" style="width:30px;height:30px;flex:0 0 30px;border-radius:10px;font-size:12px;background:'+t.bg+';color:'+t.fg+'">'+esc((s.name||'?').charAt(0))+'</span>'+
            '<span class="nm">'+esc(s.name)+'<small>'+esc([s.school,s.grade].filter(Boolean).join(' '))+'</small></span>'+
            '<span class="moneybox"><input type="number" inputmode="numeric" step="1000" min="0" data-change="tui-amount" data-id="'+s.id+'" value="'+(amt?amt:'')+'" placeholder="금액" aria-label="'+esc(s.name)+' 학원비">원</span>'+
            '<span class="moneybox">'+(r&&r.paid?'<span class="chip sage">납부</span>':'')+
              '<input type="date" data-change="tui-date" data-id="'+s.id+'" value="'+(r&&r.paidAt?esc(r.paidAt):'')+'" aria-label="납부일"></span>'+
          '</div>';
        }).join('');
    }

    if(!exps.length){
      $('expenseList').innerHTML='<div class="empty-mini">'+monthLabel(month)+'에 기록된 지출이 없습니다</div>';
    }else{
      var sorted=exps.slice().sort(function(a,b){return String(b.date||'').localeCompare(String(a.date||''))});
      $('expenseList').innerHTML='<div class="rowhead">합계 <span class="sp">'+won(expSum)+'원</span></div>'+
        sorted.map(function(e){
          return '<div class="exrow"><span class="dt">'+esc((e.date||'').slice(5)||'-')+'</span>'+
            '<span class="it">'+esc(e.item||'지출')+'</span>'+
            '<span class="chip">'+esc(e.cat||'기타')+'</span>'+
            '<span class="am">'+won(e.amount)+'원</span>'+
            '<button class="mini-btn dn" data-action="del-expense" data-id="'+e.id+'">삭제</button></div>';
        }).join('');
    }
  }

  /* ---------------- 렌더 ---------------- */
  function renderAll(){
    renderWork();
    renderMap();
    renderTimetable();
    renderStudents();
    fillReportStudents();
    updatePreview();
    renderReports();
    renderTodos();
    renderPromos();
    renderConsult();
    renderBooks();
    renderMoney();
    fillExpCats();
    setStuSec(state.ui.stuSec||'tt');
    setOpenSec(state.ui.openSec||'prep');
  }

  function fillExpCats(){
    var sel=$('exCat'); if(!sel) return;
    var cur=sel.value;
    sel.innerHTML=EXP_CATS.map(function(c){return '<option>'+c+'</option>'}).join('');
    if(cur) sel.value=cur;
  }

  function setStuSec(sec){
    if(['tt','list','report'].indexOf(sec)<0) sec='tt';
    state.ui.stuSec=sec;
    var bs=document.querySelectorAll('[data-action="stu-sec"]');
    for(var i=0;i<bs.length;i++) bs[i].setAttribute('aria-selected',bs[i].dataset.sec===sec?'true':'false');
    ['tt','list','report'].forEach(function(s){
      var el=$('stuSec-'+s); if(el) el.classList.toggle('on',s===sec);
    });
  }
  function setOpenSec(sec){
    if(['prep','promo'].indexOf(sec)<0) sec='prep';
    state.ui.openSec=sec;
    var bs=document.querySelectorAll('[data-action="open-sec"]');
    for(var i=0;i<bs.length;i++) bs[i].setAttribute('aria-selected',bs[i].dataset.sec===sec?'true':'false');
    ['prep','promo'].forEach(function(s){
      var el=$('open-'+s); if(el) el.classList.toggle('on',s===sec);
    });
  }

  /* ---------------- 탭 이동 ---------------- */
  function goTab(name,sec){
    if(TABS.indexOf(name)<0) name='work';
    state.ui.tab=name;
    var tabs=document.querySelectorAll('.tab');
    for(var i=0;i<tabs.length;i++){
      tabs[i].setAttribute('aria-selected',tabs[i].dataset.tab===name?'true':'false');
    }
    var panels=document.querySelectorAll('.panel');
    for(var j=0;j<panels.length;j++){
      panels[j].classList.toggle('on',panels[j].id==='panel-'+name);
    }
    if(sec){
      if(name==='students') setStuSec(sec);
      if(name==='open') setOpenSec(sec);
    }
    save();
    window.scrollTo({top:0,behavior:'smooth'});
  }

  /* ---------------- 폼 HTML ---------------- */
  function taskFormHTML(t){
    return '<label class="f">할 일</label><input type="text" id="fTaskTitle" placeholder="예: 평촌중 2학년 오답 프린트" value="'+(t?esc(t.title):'')+'">'+
      '<div class="grid2"><div><label class="f">분류</label><select id="fTaskCat">'+
        TASK_CATS.map(function(c){return '<option'+(t&&t.cat===c?' selected':'')+'>'+c+'</option>'}).join('')+
      '</select></div>'+
      '<div><label class="f">마감일</label><input type="date" id="fTaskDue" value="'+(t&&t.due?esc(t.due):'')+'"></div></div>'+
      '<label class="f">메모</label><textarea id="fTaskNote" rows="3" placeholder="준비물 · 몇 부 · 어느 반">'+(t?esc(t.note||''):'')+'</textarea>';
  }
  function consultFormHTML(c){
    var st=(c&&c.stage)||'문의';
    return '<div class="grid2"><div><label class="f">이름</label><input type="text" id="fCName" placeholder="예: 김도윤 어머니" value="'+(c?esc(c.name):'')+'"></div>'+
      '<div><label class="f">연락처</label><input type="text" id="fCPhone" inputmode="tel" placeholder="010-0000-0000" value="'+(c?esc(c.phone||''):'')+'"></div></div>'+
      '<div class="grid2"><div><label class="f">학교</label><input type="text" id="fCSchool" placeholder="예: 평촌중" value="'+(c?esc(c.school||''):'')+'"></div>'+
      '<div><label class="f">학년</label><input type="text" id="fCGrade" placeholder="예: 중2" value="'+(c?esc(c.grade||''):'')+'"></div></div>'+
      '<div class="grid2"><div><label class="f">단계</label><select id="fCStage">'+
        STAGES.map(function(s){return '<option'+(s===st?' selected':'')+'>'+s+'</option>'}).join('')+
      '</select></div>'+
      '<div><label class="f">진단 테스트 일정</label><input type="date" id="fCTest" value="'+(c&&c.testAt?esc(c.testAt):'')+'"></div></div>'+
      '<label class="f">상담 메모</label><textarea id="fCNote" rows="3" placeholder="학교 성적 · 희망 시간 · 상담 내용">'+(c?esc(c.note||''):'')+'</textarea>';
  }
  function bookFormHTML(b){
    var st=(b&&b.status)||'기획';
    return '<div class="grid2"><div><label class="f">과목</label><input type="text" id="fBSubject" placeholder="예: 미적분Ⅱ" value="'+(b?esc(b.subject):'')+'"></div>'+
      '<div><label class="f">권 이름</label><input type="text" id="fBTitle" placeholder="예: 스케치" value="'+(b?esc(b.title):'')+'"></div></div>'+
      '<label class="f">상태</label><select id="fBStatus">'+
        BOOK_STATUS.map(function(s){return '<option'+(s===st?' selected':'')+'>'+s+'</option>'}).join('')+
      '</select>'+
      '<label class="f">메모</label><textarea id="fBNote" rows="2" placeholder="쪽수 · 문항 수 · 남은 작업">'+(b?esc(b.note||''):'')+'</textarea>';
  }
  function lessonFormHTML(l){
    var dayOpts=DAYS.map(function(d,i){
      return '<option value="'+(i+1)+'" '+((l&&Number(l.day)===i+1)?'selected':'')+'>'+d+'요일</option>';
    }).join('');
    return '<label class="f">요일</label><select id="fDay">'+dayOpts+'</select>'+
      '<div class="grid2"><div><label class="f">시작 시간</label><input type="time" id="fTime" value="'+(l?esc(l.time):'19:00')+'"></div>'+
      '<div><label class="f">수업 시간(분)</label><input type="number" id="fDur" min="30" step="10" value="'+(l?(l.dur||90):90)+'"></div></div>'+
      '<label class="f">수업 이름</label><input type="text" id="fName" placeholder="예: 평촌중 2학년" value="'+(l?esc(l.name):'')+'">'+
      '<div class="grid2"><div><label class="f">학교</label><input type="text" id="fSchool" placeholder="예: 평촌중" value="'+(l?esc(l.school):'')+'"></div>'+
      '<div><label class="f">학년</label><input type="text" id="fGrade" placeholder="예: 중2" value="'+(l?esc(l.grade):'')+'"></div></div>'+
      '<label class="f">교재</label><input type="text" id="fMaterial" placeholder="예: 스케치+드로잉" value="'+(l?esc(l.material):'')+'">'+
      '<label class="f">장소</label><input type="text" id="fPlace" value="'+(l?esc(l.place):'508호 수업실')+'">'+
      '<label class="f">메모</label><textarea id="fMemo" rows="2" placeholder="준비물 · 결석 규칙 등">'+(l?esc(l.memo||''):'')+'</textarea>';
  }
  function studentFormHTML(s){
    return '<div class="grid2"><div><label class="f">이름</label><input type="text" id="fSName" placeholder="예: 김도윤" value="'+(s?esc(s.name):'')+'"></div>'+
      '<div><label class="f">학교</label><input type="text" id="fSSchool" placeholder="예: 평촌중" value="'+(s?esc(s.school):'')+'"></div></div>'+
      '<div class="grid2"><div><label class="f">학년</label><input type="text" id="fSGrade" placeholder="예: 중2" value="'+(s?esc(s.grade):'')+'"></div>'+
      '<div><label class="f">등록일</label><input type="date" id="fSStarted" value="'+(s&&s.started?esc(s.started):'2027-01-05')+'"></div></div>'+
      '<label class="f">현재 교재 단계</label><input type="text" id="fSTrack" placeholder="예: 스케치+드로잉" value="'+(s?esc(s.track):'')+'">'+
      '<p class="muted" style="margin-top:6px;font-size:11px">스케치+드로잉 · 컬러링 Vol.1+2 · 크로키+포인팅</p>'+
      '<div class="grid2"><div><label class="f">현재 등급</label><input type="text" id="fSCur" placeholder="예: 4등급" value="'+(s?esc(s.current):'')+'"></div>'+
      '<div><label class="f">목표 등급</label><input type="text" id="fSTar" placeholder="예: 2등급" value="'+(s?esc(s.target):'')+'"></div></div>';
  }
  function todoFormHTML(t){
    return '<label class="f">할 일</label><input type="text" id="fTTitle" placeholder="예: 학원배상책임보험 증권 제출" value="'+(t?esc(t.title):'')+'">'+
      '<label class="f">상세 메모</label><textarea id="fTDetail" rows="3" placeholder="금액 · 담당 기관 · 준비물">'+(t?esc(t.detail||''):'')+'</textarea>'+
      '<label class="f">마감일</label><input type="date" id="fTDue" value="'+(t&&t.due?esc(t.due):'')+'">';
  }
  function promoFormHTML(p){
    return '<label class="f">항목</label><input type="text" id="fPTitle" placeholder="예: 인스타 첫 카드뉴스 세트" value="'+(p?esc(p.title):'')+'">'+
      '<label class="f">메모</label><textarea id="fPNote" rows="2" placeholder="채널 · 분량 · 주의사항">'+(p?esc(p.note||''):'')+'</textarea>';
  }

  /* ---------------- 동작 ---------------- */
  document.addEventListener('click',function(e){
    var el=e.target.closest('[data-action]');
    if(!el) return;
    var a=el.dataset.action, id=el.dataset.id;

    if(a==='tab'||a==='go'){
      goTab(el.dataset.tab,el.dataset.sec);
      if(a==='go') closeModal();
      return;
    }
    if(a==='stu-sec'){ setStuSec(el.dataset.sec); save(); return; }
    if(a==='open-sec'){ setOpenSec(el.dataset.sec); save(); return; }
    if(a==='close-modal'){closeModal();return;}
    if(a==='pin'){
      var p=pinContent(el.dataset.pin);
      openModal({emoji:p.emoji,title:p.title,sub:p.sub,body:p.body,footer:p.footer,kind:'pin'});
      return;
    }
    if(a==='pick-day'){
      state.ui.day=Number(el.dataset.day);
      renderTimetable(); save();
      return;
    }

    /* ---- 수업·할일 ---- */
    if(a==='filter-task'){state.ui.taskFilter=el.dataset.f;renderWork();save();return;}
    if(a==='add-task'){
      openModal({emoji:'✏️',title:'할 일 추가',sub:'오늘 할 일 · 수업 준비 · 프린트 · 오답 체크',body:taskFormHTML(null),
        footer:'<button class="btn btn-ghost" data-action="close-modal">취소</button><button class="btn btn-primary" data-action="save-task">추가하기</button>',kind:'taskform'});
      return;
    }
    if(a==='edit-task'){
      var tk=(state.tasks||[]).filter(function(x){return x.id===id})[0]; if(!tk) return;
      openModal({emoji:'✎',title:'할 일 수정',body:taskFormHTML(tk),
        footer:'<button class="btn btn-ghost" data-action="close-modal">취소</button><button class="btn btn-primary" data-action="save-task" data-id="'+tk.id+'">저장</button>',kind:'taskform'});
      return;
    }
    if(a==='save-task'){
      var tit=(val('fTaskTitle')||'').trim();
      if(!tit){toast('할 일을 적어 주세요');return;}
      var tobj={title:tit,cat:val('fTaskCat')||'기타',due:val('fTaskDue')||'',note:(val('fTaskNote')||'').trim()};
      if(id){
        var tex=(state.tasks||[]).filter(function(x){return x.id===id})[0];
        if(tex) Object.assign(tex,tobj);
        toast('할 일을 수정했어요');
      }else{
        tobj.id=uid(); tobj.done=false; tobj.created=ymd(new Date());
        state.tasks.push(tobj); toast('할 일을 추가했어요');
      }
      save(); closeModal(); renderWork(); renderMap();
      return;
    }
    if(a==='toggle-task'){
      var tt2=(state.tasks||[]).filter(function(x){return x.id===id})[0]; if(!tt2) return;
      tt2.done=!tt2.done;
      if(tt2.done&&!tt2.doneAt) tt2.doneAt=ymd(new Date());
      if(!tt2.done) delete tt2.doneAt;
      save(); renderWork(); renderMap();
      toast(tt2.done?'완료! 오늘 할 일 하나를 끝냈습니다':'다시 미완료로 돌렸습니다');
      return;
    }
    if(a==='del-task'){
      if(!confirm('이 할 일을 지울까요?')) return;
      state.tasks=(state.tasks||[]).filter(function(x){return x.id!==id});
      save(); renderWork(); renderMap(); toast('할 일을 지웠어요');
      return;
    }

    /* ---- 상담 ---- */
    if(a==='filter-stage'){state.ui.stage=el.dataset.stage;renderConsult();save();return;}
    if(a==='add-consult'){
      openModal({emoji:'💬',title:'상담 추가',sub:'이름 · 연락처 · 학교만 있으면 시작할 수 있습니다',body:consultFormHTML(null),
        footer:'<button class="btn btn-ghost" data-action="close-modal">취소</button><button class="btn btn-primary" data-action="save-consult">추가하기</button>',kind:'consultform'});
      return;
    }
    if(a==='edit-consult'){
      var c0=(state.consults||[]).filter(function(x){return x.id===id})[0]; if(!c0) return;
      openModal({emoji:'✎',title:esc(c0.name||'상담')+' 수정',body:consultFormHTML(c0),
        footer:'<button class="btn btn-ghost" data-action="close-modal">취소</button><button class="btn btn-primary" data-action="save-consult" data-id="'+c0.id+'">저장</button>',kind:'consultform'});
      return;
    }
    if(a==='save-consult'){
      var cn=(val('fCName')||'').trim();
      if(!cn){toast('이름을 적어 주세요');return;}
      var cobj={name:cn,phone:(val('fCPhone')||'').trim(),school:(val('fCSchool')||'').trim(),grade:(val('fCGrade')||'').trim(),
        stage:val('fCStage')||'문의',testAt:val('fCTest')||'',note:(val('fCNote')||'').trim(),updated:ymd(new Date())};
      if(id){
        var cex=(state.consults||[]).filter(function(x){return x.id===id})[0];
        if(cex) Object.assign(cex,cobj);
        toast('상담 내용을 저장했어요');
      }else{
        cobj.id=uid(); state.consults.push(cobj); toast('상담을 추가했어요');
      }
      save(); closeModal(); renderConsult(); renderMap();
      return;
    }
    if(a==='del-consult'){
      if(!confirm('이 상담 기록을 지울까요?')) return;
      state.consults=(state.consults||[]).filter(function(x){return x.id!==id});
      save(); renderConsult(); renderMap(); toast('상담 기록을 지웠어요');
      return;
    }

    /* ---- 교재 ---- */
    if(a==='filter-book'){state.ui.bookFilter=el.dataset.f;renderBooks();save();return;}
    if(a==='add-book'){
      openModal({emoji:'📚',title:'교재 권 추가',sub:'과목과 권 이름을 적어 두세요',body:bookFormHTML(null),
        footer:'<button class="btn btn-ghost" data-action="close-modal">취소</button><button class="btn btn-primary" data-action="save-book">추가하기</button>',kind:'bookform'});
      return;
    }
    if(a==='edit-book'){
      var b0=(state.books||[]).filter(function(x){return x.id===id})[0]; if(!b0) return;
      openModal({emoji:'✎',title:'교재 수정',body:bookFormHTML(b0),
        footer:'<button class="btn btn-ghost" data-action="close-modal">취소</button><button class="btn btn-primary" data-action="save-book" data-id="'+b0.id+'">저장</button>',kind:'bookform'});
      return;
    }
    if(a==='save-book'){
      var bsub=(val('fBSubject')||'').trim(), bti=(val('fBTitle')||'').trim();
      if(!bsub||!bti){toast('과목과 권 이름을 적어 주세요');return;}
      var bobj={subject:bsub,title:bti,status:val('fBStatus')||'기획',note:(val('fBNote')||'').trim()};
      if(id){
        var bex=(state.books||[]).filter(function(x){return x.id===id})[0];
        if(bex) Object.assign(bex,bobj);
        toast('교재 정보를 저장했어요');
      }else{
        bobj.id=uid(); state.books.push(bobj); toast('교재를 추가했어요');
      }
      save(); closeModal(); renderBooks(); renderMap();
      return;
    }
    if(a==='del-book'){
      if(!confirm('이 교재를 목록에서 지울까요?')) return;
      state.books=(state.books||[]).filter(function(x){return x.id!==id});
      save(); renderBooks(); renderMap(); toast('교재를 지웠어요');
      return;
    }

    /* ---- 수납·지출 ---- */
    if(a==='month-step'){
      state.ui.month=shiftMonth(state.ui.month||ymd(new Date()).slice(0,7),Number(el.dataset.d)||0);
      renderMoney(); save();
      return;
    }
    if(a==='toggle-tui'){
      var month=state.ui.month||ymd(new Date()).slice(0,7);
      var rec=tuitRec(id,month);
      var nowPaid=!(rec&&rec.paid);
      upsertTui(id,month,{paid:nowPaid,paidAt:nowPaid?ymd(new Date()):''});
      toast(nowPaid?'납부 완료로 표시했습니다':'미납으로 돌렸습니다');
      return;
    }
    if(a==='add-expense'){
      var exItem=(val('exItem')||'').trim();
      var exAmt=num(val('exAmount'));
      if(!exItem){toast('지출 항목을 적어 주세요');return;}
      if(!exAmt){toast('금액을 적어 주세요');return;}
      var exDate=val('exDate')||ymd(new Date());
      state.expenses.push({id:uid(),date:exDate,item:exItem,cat:val('exCat')||'기타',amount:exAmt});
      save();
      if(String(exDate).slice(0,7)!==(state.ui.month||'')) state.ui.month=String(exDate).slice(0,7);
      renderMoney(); renderMap();
      $('exItem').value=''; $('exAmount').value='';
      toast('지출을 기록했어요');
      return;
    }
    if(a==='del-expense'){
      if(!confirm('이 지출을 지울까요?')) return;
      state.expenses=(state.expenses||[]).filter(function(x){return x.id!==id});
      save(); renderMoney(); toast('지출을 지웠어요');
      return;
    }

    /* ---- 개원준비 ---- */
    if(a==='filter-todo'){state.ui.todoFilter=el.dataset.f;renderTodos();save();return;}
    if(a==='toggle-todo'){
      var td=state.todos.filter(function(x){return x.id===id})[0];
      if(!td) return;
      td.done=!td.done; save(); renderTodos(); renderMap();
      toast(td.done?'완료! 진행률이 올라갔습니다':'다시 예정으로 돌렸습니다');
      return;
    }
    if(a==='add-todo'){
      openModal({emoji:'✅',title:'일정 추가',sub:'마감일을 정해 두면 D-day가 표시됩니다',body:todoFormHTML(null),
        footer:'<button class="btn btn-ghost" data-action="close-modal">취소</button><button class="btn btn-primary" data-action="save-todo">추가하기</button>',kind:'todoform'});
      return;
    }
    if(a==='edit-todo'){
      var tt=state.todos.filter(function(x){return x.id===id})[0]; if(!tt) return;
      openModal({emoji:'✎',title:'일정 수정',body:todoFormHTML(tt),
        footer:'<button class="btn btn-ghost" data-action="close-modal">취소</button><button class="btn btn-primary" data-action="save-todo" data-id="'+tt.id+'">저장</button>',kind:'todoform'});
      return;
    }
    if(a==='save-todo'){
      var tit2=(val('fTTitle')||'').trim();
      if(!tit2){toast('할 일을 적어 주세요');return;}
      var to={title:tit2,detail:(val('fTDetail')||'').trim(),due:val('fTDue')||''};
      if(id){
        var ex=state.todos.filter(function(x){return x.id===id})[0];
        if(ex) Object.assign(ex,to);
        toast('일정을 수정했어요');
      }else{
        to.id=uid(); to.done=false; state.todos.push(to); toast('일정을 추가했어요');
      }
      save(); closeModal(); renderTodos(); renderMap();
      return;
    }
    if(a==='del-todo'){
      if(!confirm('이 일정을 지울까요?')) return;
      state.todos=state.todos.filter(function(x){return x.id!==id});
      save(); closeModal(); renderTodos(); renderMap(); toast('일정을 지웠어요');
      return;
    }

    /* ---- 홍보 체크리스트 ---- */
    if(a==='toggle-promo'){
      var p0=(state.promos||[]).filter(function(x){return x.id===id})[0]; if(!p0) return;
      p0.done=!p0.done; save(); renderPromos();
      toast(p0.done?'체크했습니다':'다시 미완료로 돌렸습니다');
      return;
    }
    if(a==='add-promo'){
      openModal({emoji:'📣',title:'홍보 항목 추가',body:promoFormHTML(null),
        footer:'<button class="btn btn-ghost" data-action="close-modal">취소</button><button class="btn btn-primary" data-action="save-promo">추가하기</button>',kind:'promoform'});
      return;
    }
    if(a==='edit-promo'){
      var pp=(state.promos||[]).filter(function(x){return x.id===id})[0]; if(!pp) return;
      openModal({emoji:'✎',title:'홍보 항목 수정',body:promoFormHTML(pp),
        footer:'<button class="btn btn-ghost" data-action="close-modal">취소</button><button class="btn btn-primary" data-action="save-promo" data-id="'+pp.id+'">저장</button>',kind:'promoform'});
      return;
    }
    if(a==='save-promo'){
      var pt=(val('fPTitle')||'').trim();
      if(!pt){toast('항목을 적어 주세요');return;}
      if(id){
        var pex=(state.promos||[]).filter(function(x){return x.id===id})[0];
        if(pex){ pex.title=pt; pex.note=(val('fPNote')||'').trim(); }
        toast('항목을 수정했어요');
      }else{
        state.promos.push({id:uid(),title:pt,note:(val('fPNote')||'').trim(),done:false});
        toast('항목을 추가했어요');
      }
      save(); closeModal(); renderPromos();
      return;
    }
    if(a==='del-promo'){
      if(!confirm('이 항목을 지울까요?')) return;
      state.promos=(state.promos||[]).filter(function(x){return x.id!==id});
      save(); renderPromos(); toast('항목을 지웠어요');
      return;
    }

    /* ---- 수업 ---- */
    if(a==='add-lesson'){
      openModal({emoji:'🗓️',title:'수업 추가',sub:'요일과 시간을 정하면 주간 시간표에 바로 들어갑니다',
        body:lessonFormHTML(null),
        footer:'<button class="btn btn-ghost" data-action="close-modal">취소</button><button class="btn btn-primary" data-action="save-lesson">추가하기</button>',kind:'lesson'});
      return;
    }
    if(a==='edit-lesson'){
      var l=state.lessons.filter(function(x){return x.id===id})[0]; if(!l) return;
      openModal({emoji:'🗓️',title:esc(l.name)+' 수업',sub:DAYS[Number(l.day)-1]+'요일 '+l.time,
        body:lessonFormHTML(l),
        footer:'<button class="btn btn-danger" data-action="del-lesson" data-id="'+l.id+'">삭제</button><button class="btn btn-primary" data-action="save-lesson" data-id="'+l.id+'">저장</button>',kind:'lesson'});
      return;
    }
    if(a==='save-lesson'){
      var name=(val('fName')||'').trim();
      var tm=val('fTime');
      if(!name){toast('수업 이름을 적어 주세요');return;}
      if(!tm){toast('시작 시간을 정해 주세요');return;}
      var obj={
        day:Number(val('fDay'))||1,time:tm,dur:Number(val('fDur'))||90,name:name,
        school:(val('fSchool')||'').trim(),grade:(val('fGrade')||'').trim(),
        material:(val('fMaterial')||'').trim(),place:(val('fPlace')||'').trim(),
        memo:(val('fMemo')||'').trim()
      };
      if(id){
        var t=state.lessons.filter(function(x){return x.id===id})[0];
        if(t) Object.assign(t,obj);
        toast('수업을 수정했어요');
      }else{
        obj.id=uid(); state.lessons.push(obj); toast('수업을 추가했어요');
      }
      save(); closeModal(); renderMap(); renderTimetable(); renderWork();
      return;
    }
    if(a==='del-lesson'){
      if(!confirm('이 수업을 시간표에서 지울까요?')) return;
      state.lessons=state.lessons.filter(function(x){return x.id!==id});
      save(); closeModal(); renderMap(); renderTimetable(); renderWork(); toast('수업을 지웠어요');
      return;
    }

    /* ---- 학생 ---- */
    if(a==='filter-grade'){state.ui.grade=el.dataset.grade;renderStudentFilters();renderStudentList();save();return;}
    if(a==='pick-student'){
      state.ui.student=id;
      if(window.matchMedia('(max-width:860px)').matches){
        var st=state.students.filter(function(x){return x.id===id})[0];
        openModal({emoji:'👨‍🎓',title:(st?st.name:'학생')+' 메모장',sub:st?(st.school+' '+st.grade+' · '+st.track):'',
          body:studentDetailHTML(id),wide:true,kind:'student:'+id});
      }else{
        renderStudentList();
        $('studentDetail').innerHTML=studentDetailHTML(id);
        save();
        $('studentDetail').scrollIntoView({behavior:'smooth',block:'nearest'});
      }
      return;
    }
    if(a==='add-student'){
      openModal({emoji:'👨‍🎓',title:'학생 추가',sub:'학교·학년과 교재 단계를 적어 두세요',body:studentFormHTML(null),
        footer:'<button class="btn btn-ghost" data-action="close-modal">취소</button><button class="btn btn-primary" data-action="save-student">추가하기</button>',kind:'studentform'});
      return;
    }
    if(a==='edit-student'){
      var s=state.students.filter(function(x){return x.id===id})[0]; if(!s) return;
      openModal({emoji:'✎',title:esc(s.name)+' 정보 수정',body:studentFormHTML(s),
        footer:'<button class="btn btn-ghost" data-action="close-modal">취소</button><button class="btn btn-primary" data-action="save-student" data-id="'+s.id+'">저장</button>',kind:'studentform'});
      return;
    }
    if(a==='save-student'){
      var nm=(val('fSName')||'').trim();
      if(!nm){toast('이름을 적어 주세요');return;}
      var sobj={name:nm,school:(val('fSSchool')||'').trim(),grade:(val('fSGrade')||'').trim(),
        started:val('fSStarted')||ymd(new Date()),track:(val('fSTrack')||'').trim(),
        current:(val('fSCur')||'').trim(),target:(val('fSTar')||'').trim()};
      if(id){
        var ss=state.students.filter(function(x){return x.id===id})[0];
        if(ss) Object.assign(ss,sobj);
        toast('학생 정보를 저장했어요');
      }else{
        sobj.id=uid(); sobj.memos=[]; state.students.push(sobj); state.ui.student=sobj.id;
        toast('학생을 추가했어요');
      }
      save(); closeModal(); renderStudents(); fillReportStudents(); renderMap(); updatePreview(); renderMoney();
      return;
    }
    if(a==='del-student'){
      var d0=state.students.filter(function(x){return x.id===id})[0]; if(!d0) return;
      if(!confirm(d0.name+' 학생과 메모 '+((d0.memos||[]).length)+'건을 지울까요?')) return;
      state.students=state.students.filter(function(x){return x.id!==id});
      if(state.ui.student===id) state.ui.student=state.students[0]?state.students[0].id:null;
      save(); closeModal(); renderStudents(); fillReportStudents(); updatePreview(); renderMap(); renderMoney(); toast('학생을 삭제했어요');
      return;
    }
    if(a==='add-memo'){
      var txt=(val('mText')||'').trim();
      if(!txt){toast('메모 내용을 적어 주세요');return;}
      var stu=state.students.filter(function(x){return x.id===id})[0]; if(!stu) return;
      stu.memos=stu.memos||[];
      stu.memos.push({id:uid(),date:val('mDate')||ymd(new Date()),type:val('mType')||'기타',text:txt});
      save(); refreshStudentView(id); toast('메모를 추가했어요');
      return;
    }
    if(a==='del-memo'){
      if(!confirm('이 메모를 지울까요?')) return;
      var sm=state.students.filter(function(x){return x.id===id})[0]; if(!sm) return;
      sm.memos=(sm.memos||[]).filter(function(m){return m.id!==el.dataset.memo});
      save(); refreshStudentView(id); toast('메모를 지웠어요');
      return;
    }

    /* ---- 보고서 ---- */
    if(a==='copy-report'||a==='copy-saved'){
      var text;
      if(a==='copy-report'){ text=buildReportText(collectReport()); }
      else{ var r0=state.reports.filter(function(x){return x.id===id})[0]; text=r0?r0.text:''; }
      copyText(text);
      return;
    }
    if(a==='save-report'){
      var r=collectReport();
      if(!r.studentId){toast('보고서를 쓸 학생을 먼저 골라 주세요');return;}
      var st1=state.students.filter(function(x){return x.id===r.studentId})[0];
      if(!st1){toast('학생 정보를 찾지 못했어요');return;}
      var saved={id:uid(),studentId:r.studentId,name:st1.name,school:st1.school,grade:st1.grade,
        unit:r.unit,homework:r.homework,good:r.good,improve:r.improve,next:r.next,
        text:buildReportText(r),savedAt:new Date().toISOString()};
      state.reports.unshift(saved);
      save(); renderReports(); renderMap();
      toast('보고서를 저장했어요 · 아래 최근 보고서에 쌓입니다');
      return;
    }
    if(a==='del-report'){
      if(!confirm('이 보고서를 지울까요?')) return;
      state.reports=state.reports.filter(function(x){return x.id!==id});
      save(); renderReports(); renderMap(); toast('보고서를 지웠어요');
      return;
    }

    /* ---- 백업 ---- */
    if(a==='backup'){
      var blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'});
      var url=URL.createObjectURL(blob);
      var link=document.createElement('a');
      link.href=url; link.download='윤곽수학_원장실_백업_'+ymd(new Date())+'.json';
      document.body.appendChild(link); link.click(); link.remove();
      setTimeout(function(){URL.revokeObjectURL(url)},1500);
      toast('백업 파일을 내려받았어요');
      return;
    }
    if(a==='import'){ $('importFile').click(); return; }
    if(a==='reset'){
      if(!confirm('모든 내용을 처음 상태로 되돌릴까요?\n저장한 수업·학생·메모·보고서·일정·할일·상담·수납이 모두 지워집니다.')) return;
      try{localStorage.removeItem(KEY)}catch(e){}
      state=defaults(); save(); renderAll(); goTab('work'); toast('처음 상태로 되돌렸어요');
      return;
    }
  });

  function copyText(text){
    if(!text){toast('복사할 내용이 없어요');return;}
    function done(){toast('복사했어요 · 카톡에 붙여넣기 하세요')}
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(text).then(done,function(){fallback()});
    }else{ fallback(); }
    function fallback(){
      var ta=document.createElement('textarea');
      ta.value=text; ta.style.position='fixed'; ta.style.top='-1000px';
      document.body.appendChild(ta); ta.focus(); ta.select();
      try{document.execCommand('copy');done()}catch(e){toast('복사가 안 되면 길게 눌러 직접 복사해 주세요')}
      ta.remove();
    }
  }

  document.addEventListener('input',function(e){
    if(e.target.closest('#reportForm')) updatePreview();
  });
  document.addEventListener('change',function(e){
    var el=e.target.closest('[data-change]');
    if(el){
      var k=el.dataset.change, id=el.dataset.id;
      if(k==='money-month'){
        var mv=el.value||ymd(new Date()).slice(0,7);
        state.ui.month=mv; renderMoney(); save(); return;
      }
      if(k==='tui-amount'){
        var month=state.ui.month||ymd(new Date()).slice(0,7);
        upsertTui(id,month,{amount:num(el.value)}); return;
      }
      if(k==='tui-date'){
        var mo=state.ui.month||ymd(new Date()).slice(0,7);
        var rec=tuitRec(id,mo);
        if(!rec && !el.value) return;
        upsertTui(id,mo,{paidAt:el.value||'',paid:!!el.value}); return;
      }
      if(k==='consult-stage'){
        var c1=(state.consults||[]).filter(function(x){return x.id===id})[0];
        if(c1&&el.value&&c1.stage!==el.value){
          c1.stage=el.value; c1.updated=ymd(new Date());
          save(); renderConsult(); renderMap(); toast('단계를 옮겼습니다 · '+el.value);
        }
        return;
      }
      if(k==='book-status'){
        var b1=(state.books||[]).filter(function(x){return x.id===id})[0];
        if(b1&&el.value){
          b1.status=el.value;
          el.className=bookStatusCls(b1.status);
          save(); renderBooks(); renderMap(); toast('상태를 바꿨습니다 · '+el.value);
        }
        return;
      }
    }
    if(e.target.closest('#reportForm')) updatePreview();
  });
  var searchEl=document.getElementById('stuSearch');
  if(searchEl) searchEl.addEventListener('input',renderStudentList);

  $('importFile').addEventListener('change',function(e){
    var f=e.target.files&&e.target.files[0]; if(!f) return;
    var rd=new FileReader();
    rd.onload=function(){
      try{
        var o=JSON.parse(String(rd.result));
        if(!o||!Array.isArray(o.lessons)||!Array.isArray(o.todos)) throw new Error('bad');
        if(!confirm('지금 내용을 백업 파일로 바꿀까요?')) return;
        state={
          lessons:o.lessons,students:Array.isArray(o.students)?o.students:[],
          reports:Array.isArray(o.reports)?o.reports:[],todos:o.todos,
          tasks:Array.isArray(o.tasks)?o.tasks:[],
          consults:Array.isArray(o.consults)?o.consults:[],
          tuition:Array.isArray(o.tuition)?o.tuition:[],
          expenses:Array.isArray(o.expenses)?o.expenses:[],
          books:Array.isArray(o.books)&&o.books.length?o.books:defaultBooks(),
          promos:Array.isArray(o.promos)&&o.promos.length?o.promos:defaultPromos(),
          ui:Object.assign({tab:'work',day:null,grade:'all',student:null,todoFilter:'all',taskFilter:'all',stuSec:'tt',stage:'all',bookFilter:'all',openSec:'prep',month:null},o.ui||{}),
          mig:o.mig,mig2:'v2-tabs-1'
        };
        save(); renderAll(); goTab(state.ui.tab||'work'); toast('백업을 불러왔어요');
      }catch(err){ toast('불러올 수 없는 파일이에요 (JSON 백업 파일인지 확인해 주세요)'); }
    };
    rd.readAsText(f);
    e.target.value='';
  });

  $('overlay').addEventListener('click',function(e){ if(e.target===$('overlay')) closeModal(); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape' && $('overlay').classList.contains('on')) closeModal(); });

  /* ---------------- 시작 ---------------- */
  state=load();
  if(!state.ui) state.ui=defaults().ui;
  if(!state.ui.month) state.ui.month=ymd(new Date()).slice(0,7);
  $('clayMap').src=CLAY_SRC;
  var t0=(new Date().getDay()+6)%7+1;
  if(!state.ui.day) state.ui.day=t0;
  var exd=$('exDate'); if(exd) exd.value=ymd(new Date());
  renderAll();
  goTab(state.ui.tab||'work');
})();
