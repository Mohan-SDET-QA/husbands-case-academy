/* Module 13: routine. Content only; helpers come from js/links.js. Lesson ids are saved in progress: never rename. */
MODS.push({id:'routine', title:'Court routine and deadlines', sum:'How to conduct yourself and speak in court, organise your case file, use eCourts and certified copies, read order sheets, and never miss a deadline.', lessons:[

 {id:'etiquette', t:'Etiquette and how to speak in court', m:9, b:`
  <p class="lead">Judges form impressions quickly. A party in person who is punctual, brief, respectful and organised is listened to. One who interrupts, argues and complains is not, however strong his case.</p>
  <h3>Basics</h3>
  <ul><li>Dress neatly and plainly: a formal shirt and trousers. No black coat or band; those are for advocates.</li><li>Arrive before the court sits. Tell the court clerk (reader) you are present and appearing in person.</li><li>Stand when the judge enters and leaves, and when you speak. Address the judge as "Your Honour" or "Sir" / "Madam".</li><li>Refer to her lawyer as "my learned friend" or "the learned counsel for the petitioner".</li><li>Phone switched off. No recording in the courtroom.</li><li>Do not eat, chat or read papers loudly while other cases are heard.</li></ul>
  <h3>How to speak</h3>
  ${tbl(['Situation','What to say'],[
   ['Your case is called','"Your Honour, I am the respondent, appearing in person."'],
   ['You have several points','"Your Honour, I have three short points." Then make three points.'],
   ['Referring to a document','"May I refer Your Honour to page 14 of my reply, the bank statement?"'],
   ['You disagree with her lawyer','"With respect, Your Honour, that is not correct. The record at page 9 shows..."'],
   ['You do not understand an order','"Could Your Honour kindly clarify what I need to file by the next date?"'],
   ['You need time','"Your Honour, I request a short date to file my reply. I will serve it a week in advance."'],
   ['Something should be recorded','"May it kindly be recorded that the reply was served on me today?"'],
   ['The judge rules against you','"Thank you, Your Honour." Then challenge it properly later.']])}
  <h3>Mentioning and passing over</h3>
  <ul><li><strong>Mentioning</strong>: briefly raising an urgent matter before the judge, usually at the start of the day, to ask for urgent listing or a direction. Keep it to one or two sentences.</li><li><strong>Passing over</strong>: asking for your case to be taken up later in the day, for example if her lawyer is in another court or you need a few minutes. Ask the clerk or the judge politely.</li></ul>
  ${warn('Things that damage you in court', `<ul><li>Interrupting the judge or her lawyer.</li><li>Raising your voice, gesturing at her, or making personal remarks.</li><li>Speaking about your wife's character instead of the issues.</li><li>Arguing after the judge has decided a point.</li><li>Approaching the judge outside court or sending letters directly. Everything goes through filings in the case.</li></ul>`)}
  ${note('If the judge seems hostile', `<p>Stay calm and polite. Make your points on the record, in writing where possible, and ask that important submissions or objections be recorded. If you believe an order is wrong, use the proper remedy. If you have serious, specific grounds to believe the judge cannot be fair, an application for transfer can be made to the District Judge or High Court, but only with strong grounds; take advice first.</p>`)}`, k:['Stand, be brief, never interrupt.','Ask for important things to be recorded.','Ask the judge to clarify rather than guess.','Challenge orders through remedies, not arguments after the order.']},

 {id:'records', t:'Your case file and record keeping', m:9, b:`
  <p class="lead">Lawyers win partly because they are organised. With several cases running at once, a party in person who can find any document in ten seconds has a real advantage.</p>
  <h3>The case binder (one per case)</h3>
  ${tbl(['Tab','Contents'],[
   ['1. Index and case card','Court, case number, CNR number, judge, her lawyer\'s name and phone, stage, next date.'],
   ['2. Order sheets','Every order, newest on top. Download from eCourts after each date.'],
   ['3. Her pleadings','Petition, applications, affidavits, with her documents.'],
   ['4. Your pleadings','Everything you filed, with filing receipts and proof of service.'],
   ['5. Evidence','Your affidavit, exhibit list, depositions of every witness.'],
   ['6. Notes','Hearing log, contradiction chart, arguments.']])}
  <h3>The master files (across all cases)</h3>
  <ul>
   <li><strong>Master case list</strong>: every case on both sides, with court, number, stage, next date and purpose.</li>
   <li><strong>Master chronology</strong>: one dated timeline of every event in the marriage and the dispute, with the document that proves each. Use it for every pleading, so your story never contradicts itself.</li>
   <li><strong>Payment ledger</strong>: every payment of maintenance, alimony or expenses: date, amount, mode, reference, which order it relates to.</li>
   <li><strong>Communication log</strong>: every message, call and meeting with her or her family after separation: date, mode, summary, saved where.</li>
   <li><strong>Visitation log</strong>: each scheduled visit, what happened, proof.</li>
  </ul>
  ${tpl('t-hearinglog', `HEARING LOG: [Case name and number]

Date       | What happened                                  | Next date | Purpose      | To do before next date
05.01.2025 | Her reply to IA 3 filed. Time given to me.     | 12.02.2025| Arguments IA 3 | File rejoinder by 31.01; serve copy
12.02.2025 | IA 3 argued. Orders reserved.                  | 03.03.2025| Orders on IA 3 | Download order; check deadline`)}
  ${note('Digital backup', `<p>Scan everything. Keep it in a cloud folder only you control, organised by case and tab, plus an encrypted external drive. Keep originals safely at home, not in the case binder you carry to court.</p>`)}`, k:['One binder per case; master files across all cases.','A single master chronology keeps your story consistent everywhere.','Update the hearing log and ledgers the same day.']},

 {id:'ecourts', t:'eCourts, cause lists, order sheets and certified copies', m:9, b:`
  <p class="lead">Most of what you need to track your cases is online, free.</p>
  <h3>eCourts</h3>
  <ul><li><strong>${A('ecourts','eCourts Services')}</strong> and the eCourts app: search by CNR number (a 16-character case ID), party name or case number to see status, next date and orders. Save the CNR of every case.</li><li><strong>Cause lists</strong>: published the evening before. Check your item number and courtroom the night before each date.</li><li><strong>Orders</strong>: usually uploaded within days. Download and file each one.</li><li><strong>E-filing</strong>: many district courts and High Courts accept e-filing through the eCourts e-filing portal.</li><li><strong>High Court and Supreme Court</strong>: case status on each court's website and the ${A('sci','Supreme Court website')}.</li></ul>
  <h3>Reading an order sheet</h3>
  ${tbl(['Entry','Meaning'],[
   ['P / R present, or "Pet. in person, Resp. with counsel"','Who appeared.'],
   ['"For WS" / "For reply"','Next date is for filing the written statement or reply.'],
   ['"For PE" / "For RE"','Petitioner\'s evidence / respondent\'s evidence.'],
   ['"For CE" / "For cross"','Cross-examination.'],
   ['"For args"','Final arguments.'],
   ['"Ex parte"','The court is proceeding without a party who did not appear.'],
   ['"Last opportunity"','The next adjournment will probably be refused.'],
   ['"Costs of Rs ___"','Costs imposed as a condition for adjournment; pay them before or on the next date.'],
   ['"Reserved for orders / judgment"','Arguments are over; the court will pronounce.']])}
  <h3>Certified copies</h3>
  ${flow([['Apply','At the copying section, or online where available, on the day of the order. Pay the copying fee.'],['Note dates','Keep the application receipt: the date you applied and the date the copy was ready. This time is excluded from limitation (s.12 Limitation Act).'],['Use','Certified copies are needed for appeals, revisions, execution and to prove orders in other cases.']])}
  ${note('Video hearings', `<p>Many courts allow video hearings. Ask by application, giving your reasons (distance, multiple cases, health). Test your connection and camera before the date, and dress and behave exactly as you would in the courtroom.</p>`)}`, k:['Save the CNR number of every case.','Check the cause list the night before.','Learn the order sheet abbreviations.','Apply for certified copies on the day of the order.']},

 {id:'limits', t:'Limitation chart', m:6, b:`
  <p class="lead">Missing a deadline can end a remedy. Note every deadline in your calendar the day an order is passed, and act well before it.</p>
  ${tbl(['Step','Time limit','Source'],[
   ['Written statement','30 days from service; up to 90 with leave',A('cpc','Order VIII Rule 1 CPC')],
   ['Witness list','15 days after issues are framed',A('cpc','Order XVI Rule 1 CPC')],
   ['Divorce petition after marriage','Not within 1 year, unless leave for exceptional hardship',A('hma','s.14 HMA')],
   ['Divorce on desertion','At least 2 years\' desertion before filing',A('hma','s.13(1)(ib) HMA')],
   ['Mutual consent: first motion','At least 1 year separate living',A('hma','s.13B HMA')],
   ['Mutual consent: second motion','Between 6 and 18 months after first motion (6 months waivable)',A('hma','s.13B(2) HMA')],
   ['Divorce after RCR or judicial separation decree','1 year with no resumption',A('hma','s.13(1A) HMA')],
   ['Nullity on fraud or force','Within 1 year of discovery or cessation',A('hma','s.12(2) HMA')],
   ['Restoration (dismissed for default)','30 days',A('lim','Art. 122 Limitation Act')],
   ['Set aside ex parte decree','30 days from decree or knowledge',A('lim','Art. 123 Limitation Act')],
   ['Set aside ex parte s.144 BNSS order','3 months from the order','Proviso to s.145(2) BNSS (old 126(2) CrPC)'],
   ['Review','30 days',A('lim','Art. 124 Limitation Act')],
   ['Appeal from family court','30 days (s.28 HMA says 90; play safe)',A('fca','s.19(3) FCA')],
   ['DV Act appeal','30 days',A('dv','s.29 DV Act')],
   ['Criminal revision','90 days',A('lim','Art. 131 Limitation Act')],
   ['Maintenance arrears claim','Within 1 year of falling due',A('bnss','s.144(3) BNSS')],
   ['Contempt petition','1 year',A('coc','s.20 Contempt of Courts Act')],
   ['Execution of a decree','12 years',A('lim','Art. 136 Limitation Act')],
   ['SLP to Supreme Court','90 days from High Court judgment','Supreme Court Rules']])}
  <ul><li>Time spent obtaining a certified copy is excluded (s.12 Limitation Act).</li><li>If the last day falls when the court is closed, you can file on the day it reopens (s.4 Limitation Act).</li><li>Late filings need a condonation application (s.5) explaining each day of delay.</li></ul>
  <p>Use the <a href="#tools">Deadline calculator</a> to turn these into dates.</p>`, k:['Most remedies against orders: 30 days. Revisions: 90 days.','Certified-copy time is excluded.','Diary every deadline the day the order is passed.']}
], quiz:[
 {q:'What is a CNR number?', o:['Your Aadhaar','A unique 16-character case ID on eCourts','The judge\'s code'], a:1, w:'CNR is the case number record used on eCourts.'},
 {q:'The order sheet says "last opportunity". What does it mean?', o:['The case is closed','The next adjournment will probably be refused','You must settle'], a:1, w:'Be ready on the next date.'},
 {q:'Time limit to restore a petition dismissed for default?', o:['30 days','90 days','1 year'], a:0, w:'Art. 122 Limitation Act: 30 days.'},
 {q:'Why keep a single master chronology across all cases?', o:['To impress the judge','So your story never contradicts itself across cases','It is required by law'], a:1, w:'Contradictions between your own filings are the easiest way to lose credibility.'},
 {q:'The last day to appeal falls on a court holiday. What then?', o:['You lose the right','You can file on the day the court reopens','You must file the day before'], a:1, w:'s.4 Limitation Act.'}
]});
