const test = require('node:test');
const assert = require('node:assert/strict');
const { trials, g, time, at, result, relative, diagnose } = require('../src/physics');
const [cruise, brake, rescue] = trials;
test('45 m, no vertical launch speed, g = 10', () => {
  assert.equal(time(cruise), 3);
  assert.deepEqual(at(cruise, 0, 1), { t: 1, x: 20, y: 40, plane: 20, planeSpeed: 20, boat: null });
  assert.equal(result(cruise, 0).answer, 60);
  assert.equal(result(brake, 0).answer, 60);
  assert.equal(result(brake, 0).plane, 42);
  assert.equal(result(brake, 0).planeSpeed, 8);
});
test('plane braking can never drag the free parcel along', () => {
  for (let i=0; i<=300; i++) {
    const a=at(cruise, 0, i/100), b=at(brake, 0, i/100);
    assert.equal(a.x, b.x);
    assert.equal(a.y, b.y);
    assert.equal(relative(a), 0);
    assert.ok(Math.abs(relative(b) - 2*b.t*b.t) < 1e-10);
  }
});
test('large time steps clamp at release or touchdown', () => {
  assert.deepEqual(at(brake, 3, 88), at(brake, 3, 3));
  assert.deepEqual(at(brake, 3, -1), at(brake, 3, 0));
});
test('all rescue trials are reachable with a 1 m control and keep the boat in view', () => {
  for (const q of trials.slice(2)) {
    const ideal = result(q,0).answer;
    assert.ok(ideal >= 0 && ideal <= 60 && Number.isInteger(ideal));
    assert.equal(result(q,ideal).x, result(q,ideal).boat);
    assert.equal(result(q,ideal).t, Math.sqrt(2*q.h/g));
    for (let launch=0; launch<=60; launch++) {
      const r=result(q,launch);
      assert.equal(r.error,r.x-r.boat);
      assert.equal(r.hit,Math.abs(r.x-r.boat)<=2);
      assert.ok(r.boat>0 && r.boat<=140 && r.x<=140);
    }
  }
});
test('misconception feedback distinguishes equal-looking misses', () => {
  assert.equal(diagnose(cruise,0),'vertical');
  assert.equal(diagnose(brake,42),'tied');
  assert.equal(diagnose(cruise,-6),'backwards');
  assert.equal(diagnose(cruise,58),'hit');
  assert.equal(diagnose(cruise,63),'long');
  assert.equal(diagnose(rescue,8),'stillBoat');
  assert.equal(diagnose(rescue,32),'hit');
  assert.equal(diagnose(rescue,41),'overshoot');
});
test('trajectory invariants on 81,180 states, including displaced origins', () => {
  for (let v=0; v<=40; v++) for (let h=1;h<=33;h++) for(let i=0;i<60;i++) {
    const t=i/59*Math.sqrt(h/5), q={v,h,a:0};
    const p=at(q, -5, t);
    assert.ok(Math.abs(p.x+5-v*t)<1e-10);
    assert.ok(Math.abs(p.y+5*t*t-h)<1e-10);
    assert.ok(p.y>=0 && p.y<=h);
  }
});
