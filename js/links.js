/* Official links, HTML helpers and the old-to-new section map. Loaded first. */
const IC = n => 'https://www.indiacode.nic.in/handle/123456789/' + n;
const L = {
  crpc:'https://indiacode.nic.in/bitstream/123456789/15381/1/ccp1973.pdf', bnss:IC(20099), ipc:IC(12850), bns:IC(20062),
  iea:'https://cdn.ncw.gov.in/wp-content/uploads/2022/12/THEINDIANEVIDENCEACT1872_0.pdf', bsa:IC(20063),
  hma:IC(1560), hama:IC(1638), sma:IC(1387), fca:IC(1844), dv:IC(2021), gwa:IC(2318), hmga:IC(1649), cpc:IC(2191),
  dpa:IC(1679), lim:IC(1565), coc:IC(1514), med:IC(19637), adv:IC(1631), lsa:IC(1925),
  coi:'https://legislative.gov.in/constitution-of-india', nalsa:'https://nalsa.gov.in', ecourts:'https://services.ecourts.gov.in',
  sci:'https://www.sci.gov.in', tele:'https://telemanas.mohfw.gov.in/home', ic:'https://www.indiacode.nic.in'
};
const A = (k, t) => `<a href="${L[k]}" target="_blank" rel="noopener">${t}</a>`;
const flow = s => `<ol class="flow">${s.map(x => `<li><b>${x[0]}</b><span>${x[1]}</span></li>`).join('')}</ol>`;
const tbl = (h, r) => `<div class="scroll"><table class="stack"><thead><tr>${h.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${r.map(x => `<tr>${x.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const note = (t, b) => `<div class="note"><b>${t}</b>${b}</div>`;
const warn = (t, b) => `<div class="warn"><b>${t}</b>${b}</div>`;
const tpl = (id, txt) => `<div class="tpl"><button class="btn" data-copy="${id}">Copy</button><pre id="${id}">${txt}</pre></div>`;

/* ---------- section map ---------- */
const MAP = [
  ['Maintenance of wife, children, parents','125','CrPC','crpc','144','BNSS','bnss'],
  ['Change in maintenance amount','127','CrPC','crpc','146','BNSS','bnss'],
  ['Enforcing a maintenance order','128','CrPC','crpc','147','BNSS','bnss'],
  ['Cruelty to a wife','498A','IPC','ipc','85 (offence), 86 (definition)','BNS','bns'],
  ['Dowry death','304B','IPC','ipc','80','BNS','bns'],
  ['Criminal breach of trust (stridhan)','406','IPC','ipc','316','BNS','bns'],
  ['Criminal intimidation','506','IPC','ipc','351','BNS','bns'],
  ['Notice of appearance instead of arrest','41A','CrPC','crpc','35(3)','BNSS','bnss'],
  ['Registering an FIR','154','CrPC','crpc','173','BNSS','bnss'],
  ['Anticipatory bail','438','CrPC','crpc','482','BNSS','bnss'],
  ['Regular bail (Magistrate)','437','CrPC','crpc','480','BNSS','bnss'],
  ["High Court's inherent power (quashing)",'482','CrPC','crpc','528','BNSS','bnss'],
  ['Transfer of criminal case by Supreme Court','406','CrPC','crpc','446','BNSS','bnss'],
  ['Transfer of criminal case by High Court','407','CrPC','crpc','447','BNSS','bnss'],
  ['Revision','397','CrPC','crpc','438','BNSS','bnss'],
  ['Certificate for electronic evidence','65B','Evidence Act','iea','63','BSA','bsa']
];
