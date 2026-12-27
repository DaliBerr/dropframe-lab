/* Run with node --test checks/browser-flow.cjs after installing jsdom.
   This checks the actual generated file, including its inline scripts.
   Geometry, fonts and visual output still need a real browser. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const {join} = require('node:path');
const {JSDOM, VirtualConsole} = require('jsdom');
const html = fs.readFileSync(join(__dirname,'..','index.html'),'utf8');
const key = 'dropframe.logs.v1';

function openLab(t,query='',{reduced=true,privateTab=false,logs}={}) {
  const console = new VirtualConsole(), errors=[];
  console.on('jsdomError', e=>errors.push(e.message));
  let download;
  const dom=new JSDOM(html,{
    url:privateTab?'file:///index.html'+query:'https://example.org/'+query,
    virtualConsole:console,runScripts:'dangerously',pretendToBeVisual:true,
    beforeParse(w){
      w.matchMedia=()=>({matches:reduced});
      w.scrollBy=()=>{};
      w.HTMLElement.prototype.scrollIntoView=()=>{};
      w.HTMLDialogElement.prototype.showModal=function(){ this.open=true; };
      w.HTMLDialogElement.prototype.close=function(){ this.open=false; };
      w.URL.createObjectURL=blob=>{download=blob;return 'blob:lab';};
      w.HTMLAnchorElement.prototype.click=()=>{};
      if (logs) w.localStorage.setItem(key,JSON.stringify(logs));
    }
  });
  const w=dom.window, d=w.document, $=id=>d.getElementById(id);
  const click=id=>$(id).click();
  const select=(id,k)=>$(id).querySelector('button[data-index="'+k+'"]').click();
  const set=(id,x)=>{ $(id).value=x;$(id).dispatchEvent(new w.Event('input')); };
  const csv=()=>new Promise((resolve,reject)=>{
    click('log');click('export');
    const reader=new w.FileReader();
    reader.onload=()=>resolve(reader.result);
    reader.onerror=()=>reject(reader.error);
    reader.readAsText(download);
  });
  t.after(()=>{ w.close();assert.deepEqual(errors,[]); });
  return {w,d,$,click,select,set,csv,rows:()=>JSON.parse(w.localStorage.getItem(key))};
}

test('replays keep the original flag, confidence and first explanation',async t=>{
  const {$,set,click,select,rows,csv}=openLab(t);
  set('guess',0);select('confidence',2);click('drop');
  assert.match($('feedback').textContent,/forward speed/);
  select('reasoning',0);select('reasoning',1);
  click('follow');set('timeline',150);
  assert.equal($('thirdX').textContent,'Gap 0 m');
  assert.equal($('boxX').textContent,'Parcel 30 m');
  set('timeline',300);
  assert.deepEqual(rows(),[{trial:0,guess:0,sure:2,firstReason:0,reason:1}]);
  click('retry');set('guess',60);click('drop');
  assert.equal(rows().length,2);
  const sheet=(await csv()).trim().split('\r\n');
  assert.equal(sheet.length,3);
  assert.match(sheet[1],/"Certain","60","-60"/);
  assert.match(sheet[1],/"Gravity removes.*","It keeps.*","false","false"$/);
  assert.match(sheet[2],/"","","","true"$/);
});

test('manual time controls do not log an unfinished flight',t=>{
  const {$,set,click,rows}=openLab(t,'?trial=brake',{reduced:false});
  set('guess',42);click('drop');click('toggle');click('slow');
  assert.equal($('slow').textContent,'0.5×');
  set('timeline',200);click('follow');
  assert.equal($('thirdX').textContent,'Gap 8 m');
  assert.equal(rows(),null);
  set('timeline',300);
  assert.match($('feedback').textContent,/plane’s final position/);
  assert.equal($('thirdX').textContent,'Gap 18 m');
  assert.equal($('planeX').textContent,'Plane 42 m');
  click('toggle');set('timeline',300);
  assert.equal(rows().length,1);
});

test('six moving-boat transfers, both directions, both languages',t=>{
  const {$,set,click,select,rows,d}=openLab(t,'?lang=zh&trial=rescue');
  assert.equal(d.documentElement.lang,'zh-CN');
  const answers=[32,13,50,30,16,23], targets=[104,79,82,102,84,61];
  answers.forEach((v,i)=>{
    set('guess',v);click('drop');
    assert.match($('feedback').textContent,i===0?/接住了/:/perfect pickup/);
    if(!i)click('lang');
    assert.equal($('thirdX').textContent,'Boat '+targets[i]+' m');
    assert.equal($('boxX').textContent,'Parcel '+targets[i]+' m');
    select('reasoning',2);
    click('next');
  });
  assert.deepEqual(rows().map(a=>a.trial),[2,3,4,5,6,7]);
  assert.match($('givens').textContent,/80 m/);
  set('guess',8);click('drop');
  assert.match($('feedback').textContent,/boat’s starting position/);
});

test('class mode records a reason before feedback and keeps it through revisions',async t=>{
  const {$,set,click,select,rows,csv}=openLab(t,'?trial=brake&mode=class');
  click('guide');
  assert.doesNotMatch($('dialogContent').textContent,/vt − 2/);
  click('start');
  set('guess',42);click('drop');
  assert.equal($('commitDrop').disabled,true);
  select('choices',1);click('edit');
  assert.equal(rows(),null);
  click('drop');
  assert.equal($('commitDrop').disabled,true);
  select('choices',1);click('commitDrop');
  assert.equal($('dialog').open,false);
  assert.match($('reasoning').textContent,/Look again/);
  select('reasoning',0);
  assert.deepEqual(rows(),[{trial:1,guess:42,sure:-1,firstReason:1,reason:0,before:true}]);
  assert.match(await csv(),/"before","The parcel and the plane.*","Only the plane.*","false","false"/);
  click('close');click('retry');click('lang');click('drop');
  assert.match($('title').textContent,/投放前/);
  assert.equal($('commitDrop').disabled,true);
});

test('notes still work for the session when storage is denied',t=>{
  const {$,click}=openLab(t,'',{privateTab:true});
  click('drop');click('log');
  assert.match($('dialogContent').textContent,/this tab only/);
  assert.equal($('dialogContent').querySelectorAll('article').length,1);
  click('clear');click('cancel');click('clear');click('erase');
  assert.equal($('count').textContent,'0');
  assert.equal($('setup').hidden,false);
});

test('discard corrupt rows, preserve a well-formed earlier attempt',t=>{
  const row={trial:1,guess:42,sure:2,firstReason:2,reason:0};
  const {$,click}=openLab(t,'',{logs:[row,null,{}, {...row,trial:100}, {...row,guess:'bad'}]});
  assert.equal($('count').textContent,'1');
  click('log');
  assert.match($('dialogContent').textContent,/42 m/);
});
