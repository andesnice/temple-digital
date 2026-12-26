const {test} = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const code = fs.readFileSync(__dirname + '/local-runtime.js', 'utf8');
const KEY = 'pangyou:claude-basics:v1';
function boot(map = new Map(), options = {}) {
  const warning = {hidden: true};
  const context = {window: {}, URLSearchParams, location: {search: options.search || '', pathname: '/courses/claude-basics/'},
    history: {replaceState() {}}, document: {body: {getAttribute: () => options.key || null}, getElementById: () => warning},
    localStorage: {
      getItem(key) {if (options.blocked) throw Error('blocked'); return map.get(key) || null;},
      setItem(key, value) {if (options.blocked) throw Error('blocked'); map.set(key, value);},
      removeItem(key) {if (options.blocked) throw Error('blocked'); map.delete(key);}
    }};
  vm.runInNewContext(code, context);
  return {api: context.window.API_1484_11, storage: context.window.PangyouCourseStorage, warning, map};
}
test('committed reading position resumes without touching another course', () => {
  const map = new Map([['other-course', 'keep']]);
  const first = boot(map); first.api.Initialize('');
  assert.equal(first.api.SetValue('cmi.suspend_data', '{"l":2,"v":[0,1,2]}'), 'true');
  first.api.SetValue('cmi.location', '2'); first.api.Commit('');
  const second = boot(map);
  assert.equal(second.api.GetValue('cmi.entry'), 'resume');
  assert.equal(second.api.GetValue('cmi.location'), '2');
  assert.equal(map.get('other-course'), 'keep');
});
test('exercise collections report their actual stored count', () => {
  const {api} = boot(); api.Initialize('');
  api.SetValue('cmi.interactions.0.id', 'one'); api.SetValue('cmi.interactions.1.id', 'two');
  api.SetValue('cmi.objectives.0.id', 'practice');
  assert.equal(api.GetValue('cmi.interactions._count'), '2');
  assert.equal(api.GetValue('cmi.objectives._count'), '1');
});
test('oversized and out-of-scope values are rejected', () => {
  const {api} = boot(); api.Initialize('');
  assert.equal(api.SetValue('secret', 'no'), 'false');
  assert.equal(api.SetValue('cmi.suspend_data', 'a'.repeat(64001)), 'false');
  assert.equal(api.GetLastError(), '406');
  assert.equal(api.GetValue('secret'), '');
});
test('blocked persistence explicitly warns while current-page practice still works', () => {
  const {api, warning} = boot(new Map(), {blocked: true});
  assert.equal(warning.hidden, false); api.Initialize('');
  assert.equal(api.SetValue('cmi.location', '1'), 'true');
  assert.equal(api.Commit(''), 'true'); assert.equal(api.GetValue('cmi.location'), '1');
});
test('corrupt saved data does not prevent learning', () => {
  const {api, warning} = boot(new Map([[KEY, '{broken']]));
  assert.equal(warning.hidden, false); api.Initialize('');
  assert.equal(api.GetValue('cmi.entry'), 'ab-initio');
});
test('one-time reset clears only this course even after the old page flushed', () => {
  const map = new Map([['other-course', 'keep']]);
  const first = boot(map); first.api.Initialize('');
  first.api.SetValue('cmi.location', '3'); first.api.SetValue('cmi.suspend_data', '{"l":3}');
  first.storage.reset(); first.api.Terminate(''); // old page's pagehide flush
  const fresh = boot(map, {search: '?reset-course=1'});
  assert.equal(fresh.api.GetValue('cmi.entry'), 'ab-initio');
  assert.equal(fresh.api.GetValue('cmi.location'), '');
  assert.equal(map.get('other-course'), 'keep');
});

test('course keys isolate resume and reset across three new courses and Claude', () => {
 const map = new Map();
 for (const slug of ['claude-basics','notion-basics','okr-basics','para-basics']) {
  const r=boot(map,{key:'pangyou:'+slug+':v1'});r.api.Initialize('');
  r.api.SetValue('cmi.location',slug);r.api.Commit('');
 }
 boot(map,{key:'pangyou:notion-basics:v1',search:'?reset-course=1'});
 for (const slug of ['claude-basics','okr-basics','para-basics']) {
  assert.equal(boot(map,{key:'pangyou:'+slug+':v1'}).api.GetValue('cmi.location'),slug);
 }
 assert.equal(boot(map,{key:'pangyou:notion-basics:v1'}).api.GetValue('cmi.location'),'');
});
test('invalid course keys cannot replace arbitrary origin storage', () => {
 const map = new Map([['unrelated-account','keep']]);
 assert.throws(()=>boot(map,{key:'unrelated-account'}),/Invalid course storage key/);
 assert.equal(map.get('unrelated-account'),'keep');
});
