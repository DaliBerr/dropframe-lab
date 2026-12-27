(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const icon = id => `<svg class="icon" aria-hidden="true"><use href="#i-${id}"/></svg>`;
  const aria = (id,name) => $(id).setAttribute('aria-label',name);
  const put = (id,text) => { $(id).textContent=text; };
  const display = (id,visible) => { $(id).hidden=!visible; };
  const press = (node,on) => node.setAttribute('aria-pressed',String(on));
  const params=new URLSearchParams(location.search);
  const classMode=params.get('mode')==='class';
  const s={lang:params.get('lang')==='zh'?'zh':'en',level:0,trial:0,guess:30,sure:-1,
    phase:'setup',frame:'shore',playing:false,slow:false,t:0,attempt:null,claim:-1,
    get q(){return Flight.trials[this.trial]}};
  const correct=[1,0,2];
  const storageKey='dropframe.logs.v1';
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  let saved=true, history=[], raf=0, last=0, drag=null;
  const w=()=>Words[s.lang];
  function valid(a){
    return a && Number.isInteger(a.trial) && Flight.trials[a.trial] && Number.isInteger(a.guess)
      && (a.trial>=2?a.guess>=0&&a.guess<=60:a.guess>=-10&&a.guess<=110)
      && [-1,0,1,2].includes(a.sure)
      && [-1,0,1,2].includes(a.firstReason) && [-1,0,1,2].includes(a.reason);
  }
  try{
    const rows=JSON.parse(localStorage.getItem(storageKey)||'[]');
    if(Array.isArray(rows)) history=rows.filter(valid);
  }catch{ saved=false; }
  function save(){
    try{localStorage.setItem(storageKey,JSON.stringify(history));saved=true;}catch{saved=false;}
    put('count',history.length);
  }
  function progress(input){
    const frac=(Number(input.value)-Number(input.min))/(Number(input.max)-Number(input.min));
    input.style.setProperty('--progress', (frac*100)+'%');
  }
  function describe(){
    const a=Flight.at(s.q,s.level===2?s.guess:0,s.t);
    const zh=s.lang==='zh', fmt=n=>+n.toFixed(1);
    const group=zh ? `时间 ${fmt(a.t)} 秒，飞机在 ${fmt(a.plane)} 米，包裹在 ${fmt(a.x)} 米，高 ${fmt(a.y)} 米。`
      : `Time ${fmt(a.t)} seconds. Plane at ${fmt(a.plane)} m. Parcel at ${fmt(a.x)} m, ${fmt(a.y)} m high.`;
    const boat=a.boat==null?'':zh?` 船在 ${fmt(a.boat)} 米，速度 ${s.q.u} 米每秒。`:` Boat at ${fmt(a.boat)} m, velocity ${s.q.u} m/s.`;
    put('pictureText',group+boat);
    $('timeline').setAttribute('aria-valuetext',group+boat);
  }
  function draw(){
    const C=w(), total=Flight.time(s.q);
    const ready=s.phase==='setup';
    Theatre.draw(s,{...C,release:C.launch});
    if(!ready){
      const time=s.t.toFixed(2);
      const p=Flight.at(s.q,s.level===2?s.guess:0,s.t),zh=s.lang==='zh';
      const metric=(id,name,x)=>{ $(id).innerHTML=name+' <b>'+Number(x.toFixed(1))+' m</b>' };
      metric('planeX',C.plane,p.plane);
      metric('boxX',zh?'包裹':'Parcel',p.x);
      if(p.boat!=null)metric('thirdX',zh?'船':'Boat',p.boat);
      else metric('thirdX',zh?'水平间距':'Gap',p.x-p.plane);
      $('timeline').max=total*100;
      $('timeline').value=Math.round(s.t*100);
      progress($('timeline'));
      put('clock',time+' / '+total+' s');
      const control=s.playing?'pause':s.t>=total?'replay':'play';
      if($('toggle').dataset.control!==control){
        $('toggle').dataset.control=control;
        $('toggle').innerHTML=icon(control==='replay'?'again':control);
      }
      aria('toggle',C[control]);
      put('slow',s.slow?'0.5×':'1×'); press($('slow'),s.slow);
      press($('ground'),s.frame==='shore');press($('follow'),s.frame==='plane');
      display('frameNotice',s.frame==='plane');
      display('model',s.frame!=='plane');
    }
    describe();
  }
  function guess(value){
    const input=$('guess');
    input.value=String(value);s.guess=+input.value;
    $('minus').disabled=s.guess<=Number(input.min);$('plus').disabled=s.guess>=Number(input.max);
    put('guessOutput',s.guess+' m');input.setAttribute('aria-valuetext',s.guess+' m');
    progress(input);draw();
  }
  function eText(r) {
    const C=w();
    if(!r.error) return C.exact;
    const dir=r.error<0?C.short:C.long;
    return s.lang==='zh'?`${dir} ${Math.abs(r.error)} m`:`${Math.abs(r.error)} m ${dir}`;
  }
  function render(){
    const C=w(), l=s.level, q=s.q, ready=s.phase==='setup', rescue=l===2;
    document.documentElement.lang=s.lang==='zh'?'zh-CN':'en';
    document.title='Dropframe Lab · '+C.questions[l];
    for(const n of document.querySelectorAll('[data-copy]')) n.textContent=C[n.dataset.copy];
    put('lang',s.lang==='zh'?'EN':'中文');
    for(const k of ['notes','guide','time','close','rate','left','right']){
      const id={notes:'log',rate:'slow',time:'timeline',left:'minus',right:'plus'}[k]||k;
      aria(id,C[k]);$(id).title=C[k];
    }
    aria('lang',s.lang==='zh'?'Switch to English':'切换到中文');
    aria('missions',s.lang==='zh'?'选择实验':'Experiments');
    aria('givens',s.lang==='zh'?'初始条件':'Initial conditions');
    put('count',history.length);
    $('missions').innerHTML=C.levels.map((title,i)=>{
      const done=history.some(a=>Math.min(a.trial,2)===i);
      return `<button data-index="${i}" ${i===l?'aria-current="step"':''}><b>0${i+1}</b>${title}${done?icon('check'):''}</button>`;
    }).join('<span class="pathBar"></span>');
    put('question',C.questions[l]);
    const followUp=s.lang==='zh'?['从岸边看是弧线。从飞机看呢？切换视角，对比同一次投放。','留意飞机与包裹的水平间距。哪一个受到了减速的力？','回放最后一秒。包裹和船还分别要走多远？']:['Does the path look the same from the plane? Switch views and replay the very same drop.','Watch the gap between the parcel and the plane. Which one feels the braking force?','Scrub the last second. How far does each object still have to travel?'];
    put('prompt',ready?C.prompts[l]:followUp[l]);
    $('givens').innerHTML=(rescue?[q.v,q.h,q.boat]:[q.v,q.h]).map((v,i)=>
      `<div><span>${C.data[i===0&&l===1?3:i]}</span><strong>${v} <small>${C.units[i]}</small></strong></div>`).join('');
    put('guessLabel',C.label[rescue?1:0]);
    if(classMode) $('drop').querySelector('span').textContent=C.before;
    $('guess').min=rescue?0:-10;$('guess').max=rescue?60:110;
    $('confidence').innerHTML=C.sure.map((choice,i)=>`<button data-index="${i}" aria-pressed="${s.sure===i}">${choice}</button>`).join('');
    $('next').querySelector('span').textContent=C.next[l];
    for(const id of ['flightData','transport','camera']) display(id,!ready);
    display('model',s.frame!=='plane');
    display('setup',ready);display('frameNotice',!ready&&s.frame==='plane');
    display('next',!!s.attempt);
    $('hint').innerHTML=icon(ready?'ruler':'again')+(ready?C.instruction[rescue?1:0]:C.camera);
    put('frameNotice',C.translating);
    display('outcome',!!s.attempt);display('reasoning',!!s.attempt);
    if(s.attempt) outcome();
    guess(s.guess);
  }
  function outcome(){
    const C=w(), q=s.q, r=Flight.result(q,s.guess), l=s.level, rescue=l===2, zh=s.lang==='zh';
    const headline=rescue?(r.hit ? (zh?'接住了！':'A perfect pickup!'):(zh?`包裹落在 ${r.x} 米，船在 ${r.boat} 米。`:`Parcel at ${r.x} m. Boat at ${r.boat} m.`)):l===0?C.under:C.brake;
    $('feedback').innerHTML=`<div class="eyebrow">${C.observed} · ${r.t} s &nbsp; / &nbsp; ${C.offset} · ${eText(r)}</div><h3>${headline}</h3>
      <p>${C.feedback[Flight.diagnose(q,s.guess)]}</p>`;
    const dist=q.v*r.t;
    const rows=[[C.fall,`√(2 × ${q.h} / 10) = ${r.t} s`],[C.travel,`${q.v} × ${r.t} = ${dist} m`]];
    if(rescue){
      rows.push([C.finalBoat,`${q.boat} ${q.u<0?'−':'+'} ${Math.abs(q.u)} × ${r.t} = ${r.boat} m`],[C.target,`${r.boat} − ${dist} = ${r.answer} m`]);
    } else rows.push([C.planeDist,l?`${dist} − 2 × ${r.t}² = ${r.plane} m`:`${q.v} × ${r.t} = ${r.plane} m`]);
    $('math').innerHTML=rows.map(([label,value])=>`<div><span>${label}</span><strong>${value}</strong></div>`).join('');
    const a=s.attempt;
    $('reasoning').innerHTML=`<h3>${C.explain}</h3><div class="reasons">${C.claims[l].map((claim,i)=>
       `<button data-index="${i}" aria-pressed="${a.reason===i}"><b>${'ABC'[i]}</b>${claim}</button>`).join('')}</div>
       <div class="explain" role="status">${a.reason<0?'':`<strong>${a.reason===correct[l]?C.correct:C.revise}</strong><p>${C.rationale[l]}</p>`}</div>`;
  }
  function stop(){
    cancelAnimationFrame(raf);s.playing=false;
  }
  function finish(){
    stop();s.t=Flight.time(s.q);s.phase='review';
    if(!s.attempt){
      s.attempt={trial:s.trial,guess:s.guess,sure:s.sure,reason:s.claim,firstReason:s.claim};
      if(classMode)s.attempt.before=true;
      history.push(s.attempt);save();
      render();
      put('announce',$('feedback').textContent);
      if($('feedback').getBoundingClientRect().bottom>innerHeight-15){
        const scene=$('scene').getBoundingClientRect();
        const delta=Math.min(scene.top-5,$('feedback').getBoundingClientRect().bottom-innerHeight+20);
        if(delta>0) window.scrollBy({top:delta,behavior:motion.matches?'instant':'smooth'});
      }
    } else draw();
  }
  function tick(now){
    if(!s.playing)return;
    const dt=Math.max(0,now-last)/1000; last=now;
    s.t+=dt*(s.slow?.5:1);
    if(s.t>=Flight.time(s.q)) return finish();
    draw();raf=requestAnimationFrame(tick);
  }
  function play(){
    if(s.playing){ stop();draw();return; }
    if(s.t>=Flight.time(s.q)) s.t=0;
    s.playing=true;last=performance.now();draw();raf=requestAnimationFrame(tick);
  }
  function enter(trial,focus=false,retain=false){
    stop();
    s.level=Math.min(trial,2);s.trial=trial;s.t=0;s.phase='setup';s.frame='shore';s.attempt=null;s.sure=-1;
    s.claim=-1;
    if(!retain)s.guess=s.level===2?10:30;
    render();
    put('announce',w().questions[s.level]);
    if(focus){
      $('question').scrollIntoView({block:'nearest'});
      $('guess').focus({preventScroll:true});
    }
  }
  function choose(el, handler){
    $(el).addEventListener('click',ev=>{
      const b=ev.target.closest('button[data-index]');
      if(b) handler(+b.dataset.index,b);
    });
  }
  choose('missions',i=>{
    if(s.level===i)return;
    enter(i);document.querySelector('#missions [aria-current]').focus({preventScroll:true});
  });
  choose('confidence',i=>{
    s.sure=s.sure===i?-1:i;
    Array.from($('confidence').children).forEach((b,j)=>press(b,s.sure===j));
  });
  choose('reasoning',i=>{
    if(!s.attempt)return;
    if(s.attempt.firstReason===-1) s.attempt.firstReason=i;
    s.attempt.reason=i;save();outcome();
    document.querySelector('#reasoning [aria-pressed="true"]').focus({preventScroll:true});
    $('reasoning').querySelector('.explain').scrollIntoView({block:'nearest'});
  });
  $('guess').oninput=e=>guess(e.target.value);
  $('minus').onclick=()=>guess(s.guess-1);
  $('plus').onclick=()=>guess(s.guess+1);
  $('scene').addEventListener('pointerdown',e=>{
    if(s.phase!=='setup'||!e.isPrimary||e.button!==0)return;
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,horizontal:false};
    $('scene').setPointerCapture(e.pointerId);
  });
  $('scene').addEventListener('pointermove',e=>{
    if(drag?.id!==e.pointerId||s.phase!=='setup')return;
    if(Math.abs(e.clientX-drag.x)>5) drag.horizontal=true;
    if(drag.horizontal) guess(Theatre.pointer(s.q,e.clientX));
  });
  $('scene').addEventListener('pointerup',e=>{
    if(drag?.id===e.pointerId && s.phase==='setup' && (drag.horizontal||Math.abs(e.clientY-drag.y)<8))
      guess(Theatre.pointer(s.q,e.clientX));
    drag=null;
  });
  $('scene').addEventListener('pointercancel',()=>{drag=null;});
  function launch(){
    if(s.phase!=='setup') return;
    s.phase='flight';s.t=0;render();
    $('toggle').focus({preventScroll:true});
    if(motion.matches)finish();else play();
  }
  $('drop').onclick=()=>classMode?showDialog('claim'):launch();
  $('toggle').onclick=play;
  $('slow').onclick=()=>{s.slow=!s.slow;draw()};
  $('ground').onclick=()=>{s.frame='shore';draw()};
  $('follow').onclick=()=>{s.frame='plane';draw()};
  $('timeline').oninput=e=>{
    stop();s.t=+e.target.value/100;
    if(s.t>=Flight.time(s.q)) finish();else draw();
  };
  $('next').onclick=()=>enter(s.trial+1===Flight.trials.length?2:s.trial+1,true);
  $('retry').onclick=()=>enter(s.trial,true,true);
  $('lang').onclick=()=>{s.lang=s.lang==='en'?'zh':'en';render()};
  function csv(){
    const rows=[['run','condition','variant','speed_mps','height_m','plane_accel_mps2','boat_start_m','boat_speed_mps','decision','prediction_m','confidence','answer_m','signed_error_m','impact_time_s','parcel_at_impact_m','boat_at_impact_m','first_reason_timing','first_reason','last_reason','first_reason_correct','within_2m']];
    history.forEach((a,i)=>{
      const l=Math.min(a.trial,2), q=Flight.trials[a.trial], r=Flight.result(q,a.guess);
      const reason=k=>k===-1?'':Words.en.claims[l][k];
      rows.push([i+1,Words.en.levels[l],a.trial,q.v,q.h,q.a,q.boat,q.u,l===2?'release':'landing',a.guess,Words.en.sure[a.sure],
        r.answer,r.error,r.t,r.x,r.boat,a.firstReason<0?'':a.before?'before':'after',reason(a.firstReason),reason(a.reason),a.firstReason<0?'':a.firstReason===correct[l],r.hit]);
    });
    const text=rows.map(row=>row.map(v=>'"'+String(v??'').replaceAll('"','""')+'"').join(',')).join('\r\n');
    const url=URL.createObjectURL(new Blob(['\ufeff',text],{type:'text/csv;charset=utf-8'}));
    const a=document.createElement('a');a.href=url;a.download='dropframe-notes.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
  }
  function showDialog(kind){
    if(s.playing){stop();draw();}
    const C=w(), root=$('dialogContent');
    put('title',kind==='help'?C.guide:C.notes);
    if(kind==='claim'){
      put('title',C.commit);
      root.innerHTML=`<p>${C.label[s.level===2?1:0]} <b>${s.guess} m</b>. ${C.beforeHint}</p>
        <div class="reasons" id="choices">${C.claims[s.level].map((claim,i)=>
        `<button data-index="${i}" aria-pressed="false"><b>${'ABC'[i]}</b>${claim}</button>`).join('')}</div>
        <div class="row"><button id="commitDrop" class="action" disabled>${C.release} ${icon('down')}</button>
        <button id="edit" class="secondary">${C.rethink}</button></div>`;
      let choice=-1;
      choose('choices',(i,btn)=>{
        choice=i;
        Array.from($('choices').children).forEach(b=>press(b,b===btn));
        $('commitDrop').disabled=false;
      });
      $('edit').onclick=()=>$('dialog').close();
      $('commitDrop').onclick=()=>{
        if(choice<0)return;
        s.claim=choice;
        $('dialog').close();
        launch();
      };
    }else if(kind==='help'){
      const guide=classMode&&s.phase==='setup'?C.classGuide:C.guideText;
      root.innerHTML=guide+`<button class="action" id="start">${C.start} ${icon('arrow')}</button>`;
      $('start').onclick=()=>$('dialog').close();
    }else if(!history.length) root.innerHTML=`<p>${C.none}</p>`;
    else if(kind==='clear'){
      root.innerHTML=`<p>${C.confirm}?</p><div class="row"><button id="cancel" class="secondary">${C.cancel}</button><button id="erase" class="action">${C.confirm}</button></div>`;
      $('cancel').onclick=()=>showDialog('log');
      $('erase').onclick=()=>{history=[];save();enter(s.trial);showDialog('log')};
    }else{
      const seen=new Set();
      const notes=history.map((a,i)=>{
        const l=Math.min(a.trial,2),q=Flight.trials[a.trial],r=Flight.result(q,a.guess);
        const first=!seen.has(a.trial);seen.add(a.trial);
        const status=a.firstReason===-1?C.notYet:'ABC'[a.firstReason]+' · '+(a.firstReason===correct[l]?C.rightReason:C.wrong);
        return `<article class="entry"><div class="summary"><b>${i+1}. ${C.levels[l]}${l===2?' '+(a.trial-1):''}</b><span>${first?C.first:C.count} · ${C.sure[a.sure]||'—'}</span></div>
          <p class="number">${C.label[l===2?1:0]} ${a.guess} m · ${C.actual} ${r.answer} m</p>
          <p>${C.offset} · ${eText(r)} &nbsp; / &nbsp; ${a.before?C.commit:C.explain} · ${status}</p></article>`;
      }).reverse().join('');
      root.innerHTML=`<p><b>${saved?C.record:C.temp}</b> · ${C.noData}</p>${notes}<div class="row"><button class="action" id="export">${icon('down')}${C.export}</button><button id="print" class="secondary">${C.print}</button><button id="clear" class="tool">${C.clear}</button></div>`;
      $('export').onclick=csv;
      $('print').onclick=()=>window.print();
      $('clear').onclick=()=>showDialog('clear');
    }
    if(!$('dialog').open)$('dialog').showModal();
    $('dialog').scrollTop=0;
    $('close').focus({preventScroll:true});
  }
  $('log').onclick=()=>showDialog('log');
  $('guide').onclick=()=>showDialog('help');
  $('close').onclick=()=>$('dialog').close();
  document.addEventListener('visibilitychange',()=>{if(document.hidden && s.playing){stop();draw()}});
  window.addEventListener('resize',draw);
  enter(params.get('trial')==='brake'?1:params.get('trial')==='rescue'?2:0);
})();
