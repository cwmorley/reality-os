// Run against the exact embedded script. No packages or real notes required.
const fs = require('node:fs');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, '../HQ/Note-Finder.html'), 'utf8');
const script = html.split('<script>')[1].split('</script>')[0];
const verify = async (script) => {
  let n = 0;
  function check(value, name) {
    if (!value) throw Error('FAIL ' + name);
    n++;
  }
  class Element {
    constructor() {
      this.children=[]; this.value=''; this.dataset={}; this.textContent='';
    }
    replaceChildren() {this.children=[]}
    append(...items) {this.children.push(...items)}
    setAttribute(k,v) {this[k]=v}
    querySelectorAll(tag) {return this.children.flatMap(x => [x,...x.querySelectorAll(tag)]).filter(x=>x.tag===tag)}
    focus() {}
    select() {this.selected=true}
  }
  const all = new Map(), window={addEventListener(){}};
  const document = {
    createElement(tag) {return Object.assign(new Element(),{tag})},
    getElementById(id) {if (!all.has(id)) all.set(id,new Element());return all.get(id)}
  };
  const {finder:F, el, loadFiles, clearAll} = Function('document','window',script +
    '\nreturn {finder,el,loadFiles,clearAll}')(document,window);
  const file = (name,t,time=1) => ({name,size:t.length,lastModified:time,text:async()=>t});
  const parse = (body, name='Project.md', id=1) => F.parse(file(name,body),body,id);
  const base = parse('---\r\nstatus: active\r\n---\r\n# Work\r\nApproved by owner.\r\n');
  check(base.lines[1].n===5 && base.lines.length===2,'original line numbers');
  check(F.find([base],'PROJECT approved').length===1,'case insensitive file and text');
  check(!F.find([base],'missing').length,'missing evidence');
  for (const path of ['.hidden.md','dir/escape.md','..\\unsafe.md','a.html','~lock.txt','a.md.exe']) {
    check(!parse('test',path),'reject ' + path);
  }
  for(const value of ['sensitivity: private','  sensitivity: "Personal"','classification: restricted',
    'test\u0000item','---\ninvalid','Email a@example.org b@example.org c@example.org',
    'api_key: fake','password: example','000-00-0000','\n'.repeat(12000)+'test']) {
    check(!parse(value),'quarantine suspicious input');
  }
  check(!F.allowed({name:'A.md',size:1000000}),'size');
  const mail = parse('Email test@example.org or (202) 555-0101 today','private-title.md');
  const hit = F.find([mail],'email')[0];
  const sample = F.packet([hit]);
  check(!/example|555|private-title/.test(sample),'mask and suppress file name');
  check(sample.includes('[email]')&&sample.includes('[number]'),'visible masking');
  const big = F.find([parse('x'.repeat(6100),'big.md',2)],'')[0];
  const a = F.toggle([],hit);
  check(F.toggle(a,big)===a,'budget does not silently truncate');
  check(F.toggle(a,hit).length===0,'unpin duplicate');
  check(!F.packet([]),'empty text when empty');
  const many = parse('hello\n'.repeat(80));
  check(F.find([many],'hello').length===61,'result limit sentinel');
  await el('demo').onclick();
  check(/2 loaded.*1 skipped/.test(el('state').textContent),'demo filters private note');
  el('query').value='deadline';el('query').oninput();
  const rows=el('results').children;
  check(rows.length===2 && /Proposed/.test(rows[0].children[0].children[1].textContent) &&
    /Approved/.test(rows[1].children[0].children[1].textContent),'preserve both versions, newest first');
  rows[1].children[1].onclick();
  check(/Approved deadline/.test(el('preview').value) && !/Thursday/.test(el('preview').value),'opt-in pin');
  el('select').onclick();
  check(el('preview').selected,'select text');
  await loadFiles([file('Changed.md','new content')]);
  check(!el('preview').value&&el('select').disabled&&!el('query').value,'selection clears stale pins');
  await loadFiles([file('same.md','one',1),file('same.md','two',2)]);
  check(el('results').children.length===2 && el('results').children[0].children[0].children[0].textContent.includes('Note 2'),'equal filenames retain independent citations');
  const literal = '<img src=x onerror="alert(1)"> do this now';
  await loadFiles([file('unsafe.md',literal)]);
  check(el('results').children[0].children[0].children[1].textContent===literal,'untrusted content shown as text');
  let finish;
  const slow={name:'slow.md',size:10,text:()=>new Promise(resolve=>{finish=resolve})};
  const pending=loadFiles([slow]);
  clearAll();finish('late');await pending;
  check(el('state').textContent==='No files selected'&&!el('preview').value,'clear cancels queued reads');
  const race=loadFiles([slow]);
  await loadFiles([file('latest.md','latest')]);finish('old');await race;
  check(el('results').children[0].children[0].children[1].textContent==='latest','new selection beats old');
  await loadFiles([{name:'bad.txt',size:4,text:async()=>{throw Error('unavailable')}}]);
  check(/0 loaded.*1 skipped/.test(el('state').textContent),'unreadable note skipped');
  let opened=0;
  const counted={name:'x.md',size:2,text:async()=>{opened++;return 'ok'}};
  await loadFiles(Array(49).fill(counted));
  check(!opened,'count gate before reads');
  await loadFiles(Array(12).fill({...counted,size:900000}));
  check(!opened,'size gate before reads');
  check(!/\b(?:fetch|XMLHttpRequest|WebSocket|localStorage|sessionStorage|indexedDB|sendBeacon|innerHTML|document\.write|eval)\b/.test(script),'no active destinations or HTML sinks');
  return n;
};
verify(script).then(n => console.log(n + ' Note Finder checks passed')).catch(err => {
  console.error(err);
  process.exitCode = 1;
});
