/* Course content: modules, lessons, quizzes, scenarios, glossary and checklists. Edit lessons here. */
const MODS = [
{id:'start', title:'Start here', sum:'How this course works, the 2024 law change, and how to stay steady while your case runs.', lessons:[
 {id:'how', t:'How to use this academy', m:4, b:`
  <p class="lead">This course teaches a husband in India to run his own matrimonial case — as respondent or petitioner — in a family court, a Magistrate's court or a High Court, without a lawyer.</p>
  <p>Each module is a set of short lessons. Finish a lesson, mark it complete, and take the quiz at the end of the module. Your progress is saved in this browser only.</p>
  ${flow([['Modules 1–3, once, end to end','Your right to appear, how the court works, and the map of every case that can run between you and your wife.'],['Module 4 for each case you are in','Step-by-step roadmaps. Open the one that matches the notice or petition you received.'],['Module 5 before any urgent hearing','Interim applications: maintenance, injunctions, restoration, stay.'],['Modules 6–8 as you reach those stages','Drafting, evidence and cross-examination, real courtroom situations.'],['Modules 9–12 as reference','Settlement and appeals, court routine and deadlines, glossary, checklists.']])}
  ${warn('Important limits', `<ul><li>This is general legal information, not legal advice on your case. Section numbers, time limits and judgments were checked in December 2026, but local rules and court practice differ by state and courtroom.</li><li>Confirm anything decisive — a deadline, a ground, a jurisdiction point — against the bare Act, your court's rules, or with free legal aid.</li><li>The course covers Hindu law (HMA, HAMA, HMGA) and the secular laws that apply to everyone (Special Marriage Act, BNSS, BNS, DV Act, GWA). Muslim, Christian and Parsi personal laws have their own divorce rules.</li></ul>`)}
  <p>The course is written for husbands, but the law itself is neutral. Courts respond best to a husband who is calm, prepared and respectful of every order — even an order he thinks is wrong. Every lesson is built around that.</p>`, k:['Progress saves in this browser only.','Start with modules 1–3, then the roadmap for your case.','Check every deadline against the bare Act or legal aid before acting.']},
 {id:'newlaw', t:'Old law, new law: the 1 July 2024 switch', m:5, b:`
  <p class="lead">India replaced its three main criminal and evidence laws on 1 July 2024. You will see both old and new section numbers in your papers.</p>
  <ul><li>The ${A('crpc','Code of Criminal Procedure (CrPC)')} became the ${A('bnss','Bharatiya Nagarik Suraksha Sanhita, 2023')} (BNSS).</li><li>The ${A('ipc','Indian Penal Code (IPC)')} became the ${A('bns','Bharatiya Nyaya Sanhita, 2023')} (BNS).</li><li>The ${A('iea','Indian Evidence Act')} became the ${A('bsa','Bharatiya Sakshya Adhiniyam, 2023')} (BSA).</li></ul>
  ${note('Which numbers apply to you?', `<p>An FIR or case registered before 1 July 2024 normally continues under the old law. Anything registered on or after that date runs under the new law. Courts often write both, for example "s.144 BNSS (old s.125 CrPC)". Do the same in your filings.</p>`)}
  <p>The civil family laws were <strong>not</strong> replaced: ${A('hma','Hindu Marriage Act')}, ${A('sma','Special Marriage Act')}, ${A('fca','Family Courts Act')}, ${A('cpc','CPC')}, ${A('dv','Domestic Violence Act')}, ${A('gwa','Guardians and Wards Act')} and ${A('hmga','Hindu Minority and Guardianship Act')} keep their numbers.</p>
  ${tbl(['Subject','Old','New'], MAP.map(r => [r[0], `<span class="nw">${A(r[3], 's.' + r[1] + ' ' + r[2])}</span>`, `<span class="nw">${A(r[6], 's.' + r[4] + ' ' + r[5])}</span>`]))}
  <p>Use the <a href="#tools">Section converter</a> in Tools to look up any of these quickly.</p>`, k:['Cases from before 1 July 2024 usually stay on old numbers.','Family and civil laws were not renumbered.','Write both numbers in filings when in doubt.']},
 {id:'steady', t:'Staying steady while the case runs', m:5, b:`
  <p class="lead">Matrimonial cases in India commonly run for years. The husbands who do best treat it as a long, boring project — not a fight to be won on every date.</p>
  <h3>Rules that protect your case</h3>
  <ul><li><strong>Obey every order</strong>, including interim maintenance, even while you appeal it. Non-payment is the fastest way to lose a court's sympathy, and arrears can lead to arrest warrants under ${A('bnss','s.144(3) BNSS')}.</li><li><strong>No contact that can be called harassment.</strong> Don't send angry messages, don't visit her parents' house uninvited, don't post about the case on social media. Assume every message will be read in court.</li><li><strong>Never use the children as messengers</strong> or speak badly of their mother to them. Custody judges ask children about this.</li><li><strong>Keep working.</strong> Courts expect an able-bodied husband to earn; quitting a job rarely reduces maintenance and often hurts credibility.</li><li><strong>Keep your own family calm.</strong> Parents and siblings who threaten or confront your wife can become accused persons themselves.</li></ul>
  <h3>Look after yourself</h3>
  <p>Stress, sleeplessness, anger and hopelessness are common during these cases. Talking to a professional is not weakness and is confidential.</p>
  ${note('Free help, any time', `<p>${A('tele','Tele-MANAS')} is the Government of India's free 24×7 mental-health helpline: call <strong>14416</strong> or 1-800-891-4416, in your language. In any emergency call <strong>112</strong>.</p>`)}
  <p>Many husbands also find peer support groups helpful. Choose ones that focus on following the law and getting through the process, not on anger at the other side.</p>`, k:['Comply first, challenge through the court.','Every message you send may become evidence.','Call 14416 (Tele-MANAS) if you are struggling.']}
], quiz:[
 {q:'Your wife\'s FIR was registered in March 2024. Which law normally governs it?', o:['BNSS and BNS','CrPC and IPC','Either, at your choice'], a:1, w:'Cases registered before 1 July 2024 usually continue under the old CrPC and IPC.'},
 {q:'Which of these laws was NOT replaced in 2024?', o:['Indian Penal Code','Hindu Marriage Act','Code of Criminal Procedure'], a:1, w:'Civil family laws such as the HMA keep their section numbers.'},
 {q:'You think the interim maintenance order is too high. What should you do first?', o:['Stop paying until the appeal is decided','Pay as ordered and challenge it in the proper forum','Pay half and explain in court'], a:1, w:'Comply and challenge. Non-payment brings warrants and loses the court\'s sympathy.'}
]},

{id:'right', title:'Your right to appear', sum:'Where the right to argue your own case comes from, what it means day to day, and when to get a lawyer anyway.', lessons:[
 {id:'source', t:'Where the right comes from', m:4, b:`
  <p class="lead">You have a legal right to conduct your own case in every Indian court, and the family court is the forum most designed for it. No judge can refuse to hear you because you have no lawyer.</p>
  ${tbl(['Source','What it says','Why it matters'],[
   [A('cpc','Order III Rule 1, CPC'),'Any appearance or act in court may be made by the party in person, a recognised agent, or a pleader.','Your right to appear yourself in any civil case, including HMA petitions.'],
   [A('fca','Section 13, Family Courts Act, 1984'),'No party in a family court is entitled <strong>as of right</strong> to a lawyer. The court may appoint a legal expert as <em>amicus curiae</em>.','The Act was written for parties-in-person. Most family courts still allow lawyers on request, so your wife will often have one.'],
   [A('adv','Section 32, Advocates Act, 1961'),'A court may permit a non-advocate to appear in a particular case.','The basis for asking leave for a helper in rare cases.'],
   [A('coi','Articles 21 and 39A, Constitution'),'Fair hearing and equal access to justice, including free legal aid.','You can ask for legal aid at any stage.'],
   [A('lsa','Section 12, Legal Services Authorities Act, 1987'),'Women, children, SC/ST persons, people in custody, persons with disability and those below an income limit get free legal services.','A wife qualifies regardless of income. A husband qualifies only under another category or his state\'s income limit.']])}
  <div class="quote">High Courts have split on how strictly Section 13 bars lawyers. Either way, <strong>the choice to appear in person is always yours.</strong></div>`, k:['Order III Rule 1 CPC gives you the right to appear yourself.','Family Courts Act s.13 was written for parties-in-person.','Husbands get free legal aid only under a category or the income limit.']},
 {id:'practice', t:'What appearing in person means in practice', m:4, b:`
  <ul><li><strong>You sign everything yourself.</strong> Petitions, counters (replies), affidavits and applications carry your signature and verification. There is no vakalatnama.</li><li><strong>You file a memo of appearance</strong> (in some courts a simple letter) saying you appear in person, with your address, mobile and email for service. Notices sent there count as served — keep it current.</li><li><strong>You argue, examine and cross-examine yourself</strong>, and are cross-examined by your wife's lawyer.</li><li><strong>Nobody else may argue for you</strong> without leave. Relatives cannot argue for you, and courts generally refuse to let a power-of-attorney holder plead or argue.</li><li><strong>Same rules as a lawyer.</strong> Judges explain procedure and allow some latitude on format, but not on deadlines.</li><li><strong>Attend every date</strong>, in person or by video if allowed. If you are absent, your petition may be dismissed for default or you may be set ex parte (<a href="#m/interim/restore">Module 5</a>).</li></ul>
  <h3>Higher courts screen parties-in-person</h3>
  <p>The Supreme Court and several High Courts run a screening step. A registrar or committee may interview you, check you can follow procedure, and sometimes suggest legal aid. Ask that court's filing section for its party-in-person form before filing.</p>`, k:['No vakalatnama — you sign and verify everything.','Your address for service must stay current.','Absence can mean dismissal or an ex parte order.']},
 {id:'help', t:'Free help and when to get a lawyer', m:4, b:`
  <h3>Free help you should use</h3>
  <ul><li><strong>${A('nalsa','District Legal Services Authority (DLSA)')}</strong> — usually inside the district court complex. Ask for advice even if you keep appearing in person.</li><li><strong>Family court counsellors</strong> run counselling and reconciliation sessions and know the court's practice.</li><li><strong>Mediation centres</strong> in district courts and High Courts — free (<a href="#m/settle">Module 9</a>).</li><li><strong>Legal aid clinics</strong> at law colleges.</li><li><strong>Filing counter staff</strong> will point out format and fee defects if asked politely.</li></ul>
  <h3>Get at least one consultation for</h3>
  <ul><li>A criminal complaint against you or your family (${A('bns','s.85 BNS / old 498A')}, dowry), especially for anticipatory bail.</li><li>A High Court or Supreme Court petition: quashing, transfer, appeal, Article 227.</li><li>Complex property, business income, an NRI element (foreign decree, child abroad) or risk of child removal.</li><li>Drafting your first written statement or petition — it fixes your case for the whole trial. A wrong admission is hard to undo.</li></ul>`, k:['DLSA advice is free even if you appear in person.','Pay for a lawyer at least for criminal and High Court matters.','Your first pleading is the one to get right.']}
], quiz:[
 {q:'Which provision lets you appear in person in a civil case?', o:['Order III Rule 1, CPC','Section 32, Advocates Act','Article 39A only'], a:0, w:'Order III Rule 1 CPC allows appearance by the party in person.'},
 {q:'Can your brother argue your case for you in the family court?', o:['Yes, any relative can','Only with the court\'s leave, and courts rarely allow it','Yes, if he holds your power of attorney'], a:1, w:'Courts generally refuse PoA holders and relatives as arguers. Leave is needed and rarely given.'},
 {q:'Is a husband automatically entitled to free legal aid?', o:['Yes, every litigant is','No — only under a category or the state income limit','Only in the High Court'], a:1, w:'Section 12 LSA Act covers women regardless of income; men need a category or income eligibility.'}
]},

{id:'court', title:'How the court system works', sum:'Which court hears what, who is who in the courtroom, how to read a cause list, and the stages every case passes through.', lessons:[
 {id:'which', t:'Which court hears what', m:5, b:`
  <p class="lead">Matrimonial disputes are split between civil (family) courts and criminal (Magistrate) courts. Most husbands end up in both at once.</p>
  ${tbl(['Court','What it hears','Appeal or revision to'],[
   ['Family Court (Principal Judge / Additional Judge)','Divorce, RCR, judicial separation, nullity, HMA maintenance, custody, guardianship, s.144 BNSS maintenance (where a family court exists), property of spouses — under '+A('fca','s.7 Family Courts Act'),'High Court, under '+A('fca','s.19 FCA')],
   ['District / Civil Judge','The same matters where no family court has been set up for the area','District Court or High Court'],
   ['Judicial Magistrate First Class (JMFC)','DV Act applications, criminal trials for s.85 BNS / 498A, dowry, s.316 BNS; s.144 BNSS maintenance where no family court','Sessions Court'],
   ['Sessions Court','Anticipatory bail, appeals under DV Act s.29, criminal revisions, trial of serious offences like dowry death','High Court'],
   ['High Court','Appeals from family courts, quashing (s.528 BNSS), transfer within the state, writs and Article 227 petitions','Supreme Court'],
   ['Supreme Court','Special leave petitions, transfer between states (s.25 CPC / s.446 BNSS)','—']])}
  <h3>Where a case can be filed (territorial jurisdiction)</h3>
  <p>Under ${A('hma','s.19 HMA')}, a petition can be filed where the marriage was solemnised, where the respondent lives, where the couple last lived together, or where the wife lives if she is the petitioner. DV and maintenance cases can usually be filed where the wife lives — which is why many husbands must travel. <a href="#m/roadmaps/transfer">Transfer petitions</a> deal with that.</p>`, k:['Civil (family) and criminal cases run separately and in parallel.','Family court appeals go straight to the High Court.','Wives can usually file where they live.']},
 {id:'people', t:'Who\'s who in the courtroom', m:4, b:`
  ${tbl(['Person','Role','How to deal with them'],[
   ['Judge (Presiding Officer)','Decides your case','Address as "Your Honour" or "Sir/Madam". Stand when speaking.'],
   ['Bench clerk (Reader / Peshkar)','Calls cases, keeps the file, gives next dates','Be polite and patient. Confirm the next date and purpose with them.'],
   ['Stenographer','Types orders and depositions','Ask the court to record important statements.'],
   ['Process server / Nazir','Delivers summons and notices','Pay process fee on time; check service reports.'],
   ['Counsellor','Family court counselling sessions','Be calm and constructive; reports can reach the judge.'],
   ['Public Prosecutor','Prosecutes criminal cases for the State','Not your wife\'s lawyer, but argues against you in 498A/BNS 85 trials.'],
   ['Copying section','Issues certified copies','Apply the same day an order is passed.']])}`, k:['The bench clerk controls the file and dates — be courteous.','Ask the judge to record any important statement.','Apply for certified copies immediately.']},
 {id:'day', t:'The cause list and a day in court', m:5, b:`
  <p>The <strong>cause list</strong> is the daily list of cases before each court, with item numbers and the stage (for example "for evidence" or "for arguments"). Check it the night before on ${A('ecourts','eCourts Services')} using your CNR number.</p>
  ${flow([['Arrive 30 minutes early','Find the courtroom, check the board, keep your file in order.'],['Wait for your item number','Cases are called by number; the clerk may call your name.'],['When called, stand and introduce yourself','"Your Honour, I am the respondent-husband, appearing in person."'],['Say what the date is for','"The matter is listed for my reply to IA 2 of 2026. I have filed it with a copy to the other side."'],['Listen to the order dictated','Note exactly what is said and the next date.'],['Confirm with the clerk','Check the next date and purpose, then check the order online within a few days.']])}
  ${note('Bring every time', `<ul><li>Your complete case file with an index</li><li>Two extra copies of anything you file</li><li>ID proof, a pen and a notebook</li><li>Money for court fee stamps and copies</li></ul>`)}`, k:['Check the cause list online the night before.','Always say what today\'s date is for.','Write down the order and next date before leaving.']},
 {id:'stages', t:'The stages of a case', m:5, b:`
  <p>Almost every civil matrimonial case moves through the same stages. Knowing the stage tells you what you must do on the next date.</p>
  ${flow([['Filing and registration','The petition is checked for defects and given a number.'],['Notice / summons','The court sends notice to the other side.'],['Appearance','You file a memo of appearance.'],['Counselling / mediation','Family courts refer most cases first (FCA s.9; HMA s.23(2)).'],['Written statement (counter)','Your para-wise reply, normally within 30 days of service.'],['Interim applications','Maintenance, custody, injunctions — decided along the way.'],['Framing of issues','The court lists the questions to be decided.'],['Evidence','Chief affidavits, cross-examination, documents marked as exhibits.'],['Arguments','Oral and written.'],['Judgment and decree','The final decision; certified copy; appeal window starts.']])}`, k:['Every listing has a stage — prepare for that stage only.','Mediation comes early in family courts.','The appeal clock starts from judgment.']}
], quiz:[
 {q:'Where does an appeal from a family court judgment go?', o:['District Court','Sessions Court','High Court'], a:2, w:'s.19 Family Courts Act: appeals lie to the High Court.'},
 {q:'Who hears a DV Act application?', o:['Family Court only','Judicial Magistrate','High Court'], a:1, w:'DV Act applications go to the Magistrate (s.12 DV Act).'},
 {q:'What should you check the night before every hearing?', o:['The cause list for your item number and stage','Your wife\'s social media','Nothing — the clerk will call you'], a:0, w:'The cause list tells you whether you are listed and for what.'}
]},

{id:'map', title:'The master map', sum:'Every case that can run between a husband and wife, which law and court it uses, and what to do in the first 72 hours.', lessons:[
 {id:'all', t:'Every proceeding at a glance', m:6, b:`
  <p class="lead">A single separation often produces four to six cases. Map all of them on day one so nothing surprises you.</p>
  ${tbl(['Proceeding','Law','Court','Who usually files'],[
   ['Divorce (contested)',A('hma','s.13 HMA')+' / '+A('sma','s.27 SMA'),'Family Court','Either spouse'],
   ['Divorce by mutual consent',A('hma','s.13B HMA')+' / '+A('sma','s.28 SMA'),'Family Court','Both together'],
   ['Restitution of conjugal rights (RCR)',A('hma','s.9 HMA'),'Family Court','Either spouse'],
   ['Judicial separation',A('hma','s.10 HMA'),'Family Court','Either spouse'],
   ['Nullity (void / voidable marriage)',A('hma','ss.11–12 HMA'),'Family Court','Either spouse'],
   ['Interim maintenance and litigation costs',A('hma','s.24 HMA'),'Family Court, inside the main case','Either spouse (usually wife)'],
   ['Permanent alimony',A('hma','s.25 HMA'),'Family Court, at or after decree','Either spouse'],
   ['Maintenance (criminal-side, quick)',A('bnss','s.144 BNSS')+' (old 125 CrPC)','Family Court or Magistrate','Wife, children, parents'],
   ['Maintenance under Hindu law',A('hama','s.18 HAMA'),'Family Court','Hindu wife'],
   ['Domestic violence reliefs',A('dv','ss.12, 18–23 DV Act'),'Magistrate','Wife'],
   ['Cruelty / dowry criminal case',A('bns','s.85 BNS')+' (old 498A), '+A('dpa','Dowry Prohibition Act'),'Police, then Magistrate','Wife (FIR)'],
   ['Stridhan / joint property',A('hma','s.27 HMA')+', '+A('bns','s.316 BNS'),'Family Court / Magistrate','Wife'],
   ['Custody and visitation',A('gwa','GWA ss.7, 25')+', '+A('hmga','HMGA s.6')+', '+A('hma','s.26 HMA'),'Family Court','Either parent'],
   ['Transfer of case',A('cpc','ss.24–25 CPC')+', '+A('bnss','ss.446–447 BNSS'),'High Court / Supreme Court','Either spouse'],
   ['Quashing criminal case',A('bnss','s.528 BNSS')+' (old 482 CrPC)','High Court','Accused (husband and family)'],
   ['Anticipatory bail',A('bnss','s.482 BNSS')+' (old 438 CrPC)','Sessions Court / High Court','Accused']])}`, k:['Expect parallel civil and criminal cases.','Each maintenance route has its own court and test.','Write your own case map on day one.']},
 {id:'first72', t:'The first 72 hours after a notice', m:5, b:`
  <p class="lead">Whether it is a summons, a DV notice or a police call, the first three days decide how calm the next three years are.</p>
  ${flow([['Read every page and note the next date','Find the case number, court, stage, and date of appearance. Missing that date is the worst first mistake.'],['Identify the law','Is it civil (HMA, GWA), quasi-criminal (DV Act, s.144 BNSS) or criminal (BNS 85)? Use the map above.'],['If it is criminal, act today','Consult a lawyer about anticipatory bail and keep a s.35(3) BNSS notice reply ready (<a href="#m/roadmaps/crim">Roadmap 4.6</a>).'],['Search eCourts','Look for other cases filed against you or your family using your name and her name.'],['Collect your documents','Salary slips, ITRs, bank statements, rent agreement, marriage proof, messages — see <a href="#checklists">Checklists</a>.'],['Write a dated timeline','Marriage, each event, separation date, money paid, gifts given. You will use it in every pleading.'],['Don\'t contact her about the case','Let communication go through the court, counsellor or mediator.']])}`, k:['Never miss the first date.','Criminal notices need action the same day.','A dated timeline is your most useful document.']}
], quiz:[
 {q:'Which maintenance route is decided inside the divorce case itself?', o:['s.144 BNSS','s.24 HMA','s.18 HAMA'], a:1, w:'s.24 HMA interim maintenance is an application inside the main HMA case.'},
 {q:'A wife files a cruelty FIR. Which section applies after 1 July 2024?', o:['s.498A IPC','s.85 BNS','s.13 HMA'], a:1, w:'s.85 BNS replaced s.498A IPC.'},
 {q:'What is the first thing to do with a summons?', o:['Ignore it until the police call','Note the date of appearance and the court','Call your wife to discuss it'], a:1, w:'Missing the first date risks an ex parte order.'}
]},

{id:'roadmaps', title:'Case roadmaps', sum:'Step-by-step paths for each case a husband faces or files: divorce, mutual consent, maintenance, DV, criminal cases, custody, stridhan, transfer and quashing.', lessons:[
 {id:'defend', t:'4.1 Defending a divorce or RCR petition', m:7, b:`
  <p class="lead">If your wife files for divorce, RCR or judicial separation, you are the respondent. Your written statement is the most important document you will file.</p>
  ${flow([['Appear on the first date','File a memo of appearance and collect copies of the petition and documents.'],['Attend counselling / mediation','Be constructive. Saying you want the marriage to work, if true, is never held against you.'],['File your written statement','Within 30 days of service (courts may extend up to 90 days under '+A('cpc','Order VIII Rule 1 CPC')+'). Reply para by para.'],['Consider a counter-claim','You can seek divorce on your own grounds in the same case.'],['Defend the s.24 application','File your income-and-assets affidavit (<a href="#m/roadmaps/maint">4.4</a>).'],['Evidence and arguments','Chief affidavit, cross-examination, written arguments (<a href="#m/evidence">Module 7</a>).']])}
  <h3>How to reply para by para</h3>
  <ul><li>For each paragraph say <strong>admitted</strong>, <strong>denied</strong> or <strong>not known</strong>. Anything not specifically denied may be taken as admitted.</li><li>Deny the allegation, then state your true version briefly with dates.</li><li>Don't insult or abuse — it reads as cruelty against you.</li><li>Raise preliminary objections first: jurisdiction, limitation, petition filed within one year of marriage (${A('hma','s.14 HMA')}).</li></ul>`, k:['Your written statement fixes your defence.','Every allegation must be specifically answered.','You can counter-claim for divorce in the same case.']},
 {id:'file', t:'4.2 Filing your own contested divorce', m:8, b:`
  <p class="lead">A husband can file for divorce under ${A('hma','s.13 HMA')} on the same grounds as a wife. Cruelty and desertion are the grounds most often used.</p>
  ${tbl(['Ground','What you must prove'],[
   ['Cruelty (s.13(1)(ia))','Conduct that makes it unsafe or impossible to live together. Mental cruelty counts: repeated humiliation, false criminal complaints, threats of suicide, refusal of marital relations without reason.'],
   ['Desertion (s.13(1)(ib))','She left without reasonable cause and without your consent for at least <strong>2 years</strong> before filing, intending to end cohabitation.'],
   ['Adultery (s.13(1)(i))','Voluntary sexual relations with another person after marriage. Adultery is no longer a crime, but it remains a divorce ground.'],
   ['Conversion (s.13(1)(ii))','She ceased to be Hindu by converting to another religion.'],
   ['Mental disorder (s.13(1)(iii))','Incurable unsoundness of mind or a mental disorder of such a kind that you cannot reasonably be expected to live with her. Needs medical evidence.'],
   ['Non-resumption (s.13(1A))','No cohabitation for 1 year after a decree of judicial separation, or no restitution for 1 year after an RCR decree. Either spouse can use this.']])}
  ${note('Judgments worth reading', `<ul><li><strong>Samar Ghosh v Jaya Ghosh (2007)</strong> — Supreme Court's illustrative list of mental cruelty.</li><li><strong>K. Srinivas Rao v D.A. Deepa (2013)</strong> — filing false criminal complaints against the husband and his family can amount to mental cruelty.</li><li><strong>Naveen Kohli v Neelu Kohli (2006)</strong> — long separation and repeated litigation as cruelty.</li></ul><p>Search these on the ${A('sci','Supreme Court website')} or the eCourts judgment search before quoting them.</p>`)}
  ${flow([['Draft the petition','Marriage details, children, residence history, grounds with dated facts, prayer (<a href="#m/drafting/petition">template</a>).'],['File where jurisdiction lies','s.19 HMA: place of marriage, where she lives, or where you last lived together.'],['Pay court fee and process fee','Small fixed fees in most states.'],['Serve notice','Through the court; track the service report.'],['Then counselling, evidence, arguments','As in 4.1, with you as petitioner.']])}
  ${warn('Timing bar', `<p>Under ${A('hma','s.14 HMA')} no divorce petition can be filed within one year of marriage unless the court grants leave for exceptional hardship.</p>`)}`, k:['Cruelty and desertion are the usual grounds.','False criminal complaints can be mental cruelty.','Desertion needs 2 continuous years.']},
 {id:'mutual', t:'4.3 Divorce by mutual consent', m:6, b:`
  <p class="lead">Mutual consent under ${A('hma','s.13B HMA')} is the fastest and cheapest exit — often months, not years — if you can agree terms.</p>
  ${flow([['Agree terms in writing','Alimony, stridhan return, custody and visitation, withdrawal of all cases. Usually through mediation (<a href="#m/settle/mou">MoU checklist</a>).'],['First motion','Joint petition stating you have lived separately for at least 1 year and agree to dissolve the marriage. Both appear and give statements.'],['Cooling-off period','The second motion is filed not earlier than 6 months and not later than 18 months after the first.'],['Ask for waiver if justified','In <strong>Amardeep Singh v Harveen Kaur (2017)</strong> the Supreme Court held the 6-month wait can be waived where separation is long, settlement is complete and reunion impossible.'],['Second motion and decree','Both confirm consent; the court grants the decree.']])}
  ${warn('Protect yourself on payments', `<p>Either spouse can withdraw consent before the second motion. Tie payments to stages: a part at the first motion, the balance only when the decree is passed and criminal cases are withdrawn or quashed. Pay by bank transfer or demand draft, never cash.</p>`)}
  <p>Only the Supreme Court, under Article 142, can dissolve a marriage for irretrievable breakdown without both consents (<strong>Shilpa Sailesh v Varun Sreenivasan, 2023</strong>). Family courts cannot.</p>`, k:['1 year separate living is the entry condition.','The 6-month wait can be waived (Amardeep Singh).','Link every payment to a stage.']},
 {id:'maint', t:'4.4 Maintenance claims against you', m:9, b:`
  <p class="lead">Maintenance is where most husbands lose money unnecessarily — by hiding income, paying late or not filing the disclosure affidavit properly.</p>
  ${tbl(['Route','Court','Key points'],[
   [A('bnss','s.144 BNSS')+' (old 125 CrPC)','Family Court / Magistrate','Quick, summary. Wife, minor children, adult disabled children, parents. Wife living in adultery or refusing to live with you without sufficient reason is not entitled ('+A('bnss','s.144(4)')+').'],
   [A('hma','s.24 HMA'),'Family Court, inside the HMA case','Interim maintenance and litigation expenses while the case runs. Either spouse can claim.'],
   [A('hma','s.25 HMA'),'Family Court','Permanent alimony at or after decree; lump sum or periodic.'],
   [A('hama','s.18 HAMA'),'Family Court','Hindu wife\'s right to live separately with maintenance in listed situations.'],
   [A('dv','s.20 DV Act'),'Magistrate','Monetary relief as part of a DV case.']])}
  <h3>Rajnesh v Neha (Supreme Court, 2020)</h3>
  <p>This judgment governs every maintenance case today:</p>
  <ul><li><strong>Both spouses</strong> must file an affidavit of disclosure of assets and liabilities in the prescribed format. Hiding income can lead to perjury proceedings.</li><li>Maintenance is normally payable <strong>from the date of application</strong>.</li><li>Where she has several cases, amounts in one must be <strong>adjusted</strong> in the others; she must disclose earlier orders.</li><li>Courts weigh both incomes, her needs, children's education, your reasonable expenses, dependent parents and loan EMIs.</li></ul>
  ${note('What helps your side', `<ul><li>Salary slips, Form 16 and ITRs for 3 years — real figures, not reduced ones.</li><li>Proof of fixed outgoings: rent, EMIs, parents' medical costs, insurance.</li><li>Evidence of her qualifications, past employment or current income. Courts distinguish "capable of earning" from "actually earning" (<strong>Shailja v Khobbanna, 2018</strong>), so actual earnings matter most.</li><li>Proof of amounts you already pay voluntarily — ask for adjustment.</li></ul>`)}
  ${warn('What hurts', `<ul><li>Resigning or claiming to be unemployed: courts expect an able-bodied husband to earn (<strong>Shamima Farooqui v Shahid Khan, 2015</strong>; <strong>Anju Garg v Deepak Kumar Garg, 2022</strong>).</li><li>Late payment: under ${A('bnss','s.144(3) BNSS')} a warrant can issue for arrears, and you can be jailed up to one month for each month unpaid. Arrears must be claimed within one year of falling due.</li><li>Some courts have struck off the defence of husbands who did not pay interim maintenance ordered in an HMA case.</li></ul>`)}
  <p>If your income falls or hers rises, apply to change the amount under ${A('bnss','s.146 BNSS')} (old 127 CrPC) or the corresponding HMA provision.</p>`, k:['File an honest Rajnesh affidavit with documents.','Ask for adjustment across overlapping cases.','Never fall into arrears; apply to modify instead.']},
 {id:'dv', t:'4.5 A domestic violence case against you', m:7, b:`
  <p class="lead">A DV Act case is quasi-civil: it is filed before a Magistrate but seeks civil reliefs like residence, money and custody. It is not a criminal conviction — unless you breach an order.</p>
  ${tbl(['Section','Relief she can seek'],[
   [A('dv','s.18'),'Protection order — stop violence, contact, entering her workplace.'],
   [A('dv','s.19'),'Residence order — right to stay in the "shared household" or alternative accommodation.'],
   [A('dv','s.20'),'Monetary relief — maintenance, medical costs, loss of earnings.'],
   [A('dv','s.21'),'Temporary custody of children.'],
   [A('dv','s.22'),'Compensation for injuries, including mental distress.'],
   [A('dv','s.23'),'Interim and ex parte orders while the case runs.']])}
  ${flow([['Receive notice and appear','Often with a Domestic Incident Report from the Protection Officer.'],['File your reply','Para-wise, with documents. Attach your Rajnesh affidavit if money is claimed.'],['Interim order hearing','Argue on facts; offer reasonable interim arrangements if they help you.'],['Evidence','Usually on affidavit with cross-examination.'],['Final order','Appeal to the Sessions Court within 30 days under '+A('dv','s.29 DV Act')+'.']])}
  ${note('Points husbands often miss', `<ul><li><strong>Shared household</strong> can include your parents' house if she lived there in the marriage (<strong>Satish Chander Ahuja v Sneha Ahuja, 2020</strong>). Whether she can be removed depends on facts.</li><li>Female relatives can also be named as respondents (<strong>Hiral P. Harsora, 2016</strong>).</li><li>Breaking a protection order is an offence under ${A('dv','s.31')} — follow it to the letter, even about messages.</li></ul>`)}`, k:['DV reliefs are civil, but breaching an order is a crime.','Answer every paragraph and attach your income affidavit.','Appeal goes to Sessions within 30 days.']},
 {id:'crim', t:'4.6 A cruelty or dowry criminal case', m:10, b:`
  <p class="lead">A complaint under ${A('bns','s.85 BNS')} (old s.498A IPC) is the most frightening case a husband faces. The law now has several protections — use them early and get a lawyer.</p>
  ${tbl(['Point','Rule'],[
   ['Punishment','Up to 3 years and fine (s.85 BNS). Dowry offences under the '+A('dpa','Dowry Prohibition Act')+' carry separate punishments.'],
   ['Nature','Cognizable, non-bailable and non-compoundable (cannot be privately compromised; the High Court can quash on settlement).'],
   ['Preliminary enquiry','Because the punishment is 3 years or more but under 7, police may hold a preliminary enquiry of up to 14 days, with a DSP\'s permission, before registering an FIR ('+A('bnss','s.173(3) BNSS')+').'],
   ['No automatic arrest','<strong>Arnesh Kumar v State of Bihar (2014)</strong>: for offences up to 7 years, police must justify arrest and normally issue a notice of appearance under '+A('bnss','s.35(3) BNSS')+' (old 41A CrPC).'],
   ['Vague allegations against relatives','<strong>Kahkashan Kausar (2022)</strong> and <strong>Dara Lakshmi Narayana v State of Telangana (2024)</strong>: general, omnibus allegations against in-laws without specific acts are grounds for quashing.']])}
  ${flow([['If police call you','Go with documents; give a calm written reply. Never ignore a s.35(3) notice — not complying can lead to arrest.'],['Anticipatory bail','Apply to the Sessions Court or High Court under '+A('bnss','s.482 BNSS')+' for yourself and named family members. Expect conditions like joining investigation.'],['Investigation','Give your version and documents in writing. Ask that your statement be recorded.'],['Chargesheet or closure','If chargesheeted, the Magistrate takes cognizance and issues summons.'],['Bail at the Magistrate','Appear with surety; regular bail under '+A('bnss','s.480 BNSS')+'.'],['Discharge or trial','Argue discharge if the chargesheet shows no case; otherwise trial with prosecution witnesses first.'],['Parallel: quashing','A High Court petition under '+A('bnss','s.528 BNSS')+' (<a href="#m/roadmaps/quash">4.10</a>).']])}
  ${warn('Do not', `<ul><li>Contact witnesses or pressure her family — it can cancel your bail.</li><li>Travel abroad without checking your bail conditions.</li><li>Delete messages or social media — preserve everything as evidence.</li></ul>`)}`, k:['Use the s.35(3) BNSS and Arnesh Kumar protections.','Apply for anticipatory bail early for yourself and family.','Specific allegations matter — vague ones can be quashed.']},
 {id:'custody', t:'4.7 Custody and visitation of your children', m:8, b:`
  <p class="lead">The only test in custody is the <strong>welfare of the child</strong>. Neither parent has an absolute right; the court decides what serves the child best.</p>
  ${tbl(['Law','What it says'],[
   [A('hmga','s.6 HMGA'),'The father is the natural guardian of a Hindu minor, after him the mother — but custody of a child under 5 is ordinarily with the mother.'],
   [A('hmga','s.13 HMGA'),'Welfare of the minor is the paramount consideration.'],
   [A('gwa','ss.7, 17, 25 GWA'),'Court may appoint a guardian or order return of a child; welfare, age, sex, wishes of an intelligent child and parents\' character are considered.'],
   [A('hma','s.26 HMA'),'Custody, maintenance and education orders inside a divorce case.']])}
  ${flow([['Ask for interim visitation early','Weekends, half the vacations, festivals, birthdays, daily or weekly video calls. Courts routinely grant these.'],['Show a stable home','Room for the child, school and medical plan, who cares for the child while you work.'],['Show involvement','School reports, fee receipts, photos, messages with teachers or doctors.'],['Attend every visit on time','Courts track missed visits. Keep a log of visits given and denied.'],['Never involve the child in the dispute','Judges often meet children privately in chambers.']])}
  ${note('Useful Supreme Court rulings', `<ul><li><strong>Gita Hariharan v RBI (1999)</strong> — mother can also act as natural guardian; both parents matter.</li><li><strong>Vivek Singh v Romani Singh (2017)</strong> — welfare and the child's bond with both parents.</li><li><strong>Yashita Sahu v State of Rajasthan (2020)</strong> — the non-custodial parent should get visitation and video contact.</li></ul>`)}
  <p>If visitation orders are not followed, file an application for compliance; repeated wilful breach can be raised as contempt or as a reason to change custody.</p>`, k:['Welfare of the child is the only test.','Ask for a specific visitation schedule, including video calls.','Keep a visit log and never involve the child.']},
 {id:'stridhan', t:'4.8 Stridhan and household articles', m:5, b:`
  <p class="lead">Stridhan is the wife's absolute property — gifts made to her before, at or after marriage. Holding it back is the single most common trigger for a criminal case.</p>
  <ul><li>Under ${A('hma','s.27 HMA')} the court can divide property presented at or about the time of marriage that belongs jointly to both.</li><li>Refusing to return stridhan entrusted to you or your family can be criminal breach of trust under ${A('bns','s.316 BNS')} (old 406 IPC) — <strong>Pratibha Rani v Suraj Kumar (1985)</strong>.</li><li>Gifts to the husband or his family are not her stridhan; a list of what was given to whom matters.</li></ul>
  ${flow([['Make a written inventory','Jewellery, cash, articles, with photos and who holds each item.'],['Offer return in writing','Through the court, mediator or a registered letter, proposing a date and witnesses.'],['Return with a receipt','Signed list, preferably before the counsellor, mediator or police.'],['Record it in the case','File the receipt so it cannot later be claimed again.']])}`, k:['Stridhan belongs to her absolutely.','Offer return in writing and get a signed receipt.','Keep a dated inventory with photos.']},
 {id:'transfer', t:'4.9 Transfer petitions', m:6, b:`
  <p class="lead">Wives often file where they live, and may ask to move your case there too. You can also ask for a transfer, though courts usually favour the wife's convenience.</p>
  ${tbl(['Case type','Within the state','Between states'],[
   ['Civil (HMA, GWA)',A('cpc','s.24 CPC')+' — High Court or District Judge',A('cpc','s.25 CPC')+' — Supreme Court'],
   ['Criminal (BNS 85, DV)',A('bnss','s.447 BNSS')+' (old 407 CrPC) — High Court',A('bnss','s.446 BNSS')+' (old 406 CrPC) — Supreme Court']])}
  <h3>If she asks to transfer your case</h3>
  <ul><li>Offer to pay her travel and stay for each date, with a companion — courts often accept this instead of transferring.</li><li>Ask for video-conference appearance where the court allows it. The Supreme Court in <strong>Santhini v Vijaya Venketesh (2018)</strong> allowed video hearings after settlement efforts fail, with the court's discretion.</li><li>Point to your own hardship with evidence: job, dependent parents, health, children with you.</li></ul>`, k:['Civil transfers: s.24/25 CPC. Criminal: s.446/447 BNSS.','Offering travel costs often defeats a transfer request.','Video appearance can be requested.']},
 {id:'quash', t:'4.10 Quashing a criminal case', m:6, b:`
  <p class="lead">The High Court can quash an FIR or criminal proceedings under ${A('bnss','s.528 BNSS')} (old 482 CrPC) to prevent abuse of process. This is specialist work — use a lawyer.</p>
  <h3>Common grounds</h3>
  <ul><li>The FIR, read as a whole, discloses no offence (<strong>State of Haryana v Bhajan Lal, 1992</strong> lists categories).</li><li>Vague, general allegations against relatives with no specific act, date or place (<strong>Kahkashan Kausar, 2022</strong>; <strong>Dara Lakshmi Narayana, 2024</strong>).</li><li>The complaint was filed as a counterblast after the husband filed for divorce.</li><li>Genuine settlement between the parties — the High Court can quash even non-compoundable matrimonial offences (<strong>B.S. Joshi, 2003</strong>; <strong>Gian Singh, 2012</strong>).</li></ul>
  ${note('Settlement route', `<p>When you settle, the MoU should say your wife will cooperate with the quashing petition and file an affidavit of no objection. Pay the final instalment only after quashing.</p>`)}`, k:['s.528 BNSS is the quashing power.','Vague allegations against relatives are a strong ground.','Settlement can lead to quashing even for s.85 BNS.']},
 {id:'exec', t:'4.11 Execution, arrears and enforcing your orders', m:5, b:`
  <ul><li><strong>Maintenance arrears against you:</strong> recovery as a fine, attachment of salary or property, and warrants under ${A('bnss','s.144(3) BNSS')}. Pay and apply for modification rather than default.</li><li><strong>Civil decrees</strong> (alimony, custody, return of articles) are executed under ${A('cpc','Order XXI CPC')}.</li><li><strong>Your orders</strong> — visitation, return of your belongings, costs — can also be executed. File an execution petition with a certified copy of the order.</li><li><strong>Wilful disobedience</strong> of a court order can be contempt (<a href="#m/settle/contempt">Module 9</a>).</li></ul>`, k:['Arrears lead to attachment and warrants.','Execution works for your orders too.','Always keep certified copies.']}
], quiz:[
 {q:'How long must you live separately before filing for mutual consent divorce?', o:['6 months','1 year','2 years'], a:1, w:'s.13B HMA requires at least one year of separate living.'},
 {q:'Under Rajnesh v Neha, from when is maintenance normally payable?', o:['From the date of the order','From the date of application','From the date of marriage'], a:1, w:'The Supreme Court held maintenance is normally payable from the date of application.'},
 {q:'Police call you about a s.85 BNS complaint. What protection applies first?', o:['Arrest is mandatory','A s.35(3) BNSS notice of appearance is normally issued instead of arrest','You must go abroad'], a:1, w:'Arnesh Kumar and s.35(3) BNSS: for offences up to 7 years, police normally issue a notice instead of arresting.'},
 {q:'What is the only test in a custody case?', o:['The father\'s income','The welfare of the child','Which parent filed first'], a:1, w:'Welfare of the child is paramount under HMGA s.13 and GWA s.17.'},
 {q:'How long is desertion required for a divorce on that ground?', o:['1 year','2 years','7 years'], a:1, w:'s.13(1)(ib) HMA needs at least 2 continuous years.'}
]},

{id:'interim', title:'Interim applications', sum:'The applications that decide your life while the main case runs: maintenance, injunctions, rejection, restoration, amendment and stay.', lessons:[
 {id:'ia', t:'How interim applications work', m:5, b:`
  <p class="lead">An interim application (IA) asks the court for an order before the final decision. In family courts, interim orders often matter more than the final judgment.</p>
  ${flow([['Draft the IA','Title, provision invoked, short facts, grounds, prayer, verification (<a href="#m/drafting/ia">template</a>).'],['Support with an affidavit','Facts you swear to; attach documents.'],['Serve a copy','On the other side or their lawyer; keep proof.'],['Reply / rejoinder','The other side replies; you may file a short rejoinder.'],['Argue and get an order','Keep arguments to 5–10 minutes on the key facts.']])}
  <p>Most IAs are filed under a specific provision plus ${A('cpc','s.151 CPC')} (the court's inherent power).</p>`, k:['Interim orders can decide practical life for years.','Every IA needs an affidavit and proof of service.','Cite the specific provision plus s.151 CPC.']},
 {id:'inj', t:'Injunctions (Order XXXIX)', m:5, b:`
  <p>Under ${A('cpc','Order XXXIX Rules 1–2 CPC')} the court can restrain a party — for example from selling joint property, removing a child from the jurisdiction, or entering a particular house.</p>
  <p>You must show three things:</p>
  <ul><li><strong>A prima facie case</strong> — a serious question to be tried.</li><li><strong>Balance of convenience</strong> in your favour.</li><li><strong>Irreparable injury</strong> if the order is refused.</li></ul>
  ${note('Common husband IAs', `<ul><li>Restraining removal of the child abroad without consent; deposit of the child's passport.</li><li>Restraining defamatory posts about you or your family.</li><li>Restraining alienation of jointly owned property.</li></ul>`)}`, k:['Prima facie case, balance of convenience, irreparable injury.','Useful against child removal and property sale.']},
 {id:'o711', t:'Rejecting a petition at the threshold (Order VII Rule 11)', m:4, b:`
  <p>Under ${A('cpc','Order VII Rule 11 CPC')} a petition can be rejected at the start if it discloses no cause of action, is barred by law, or is undervalued or unstamped. The court looks only at the petition and its documents, not your defence.</p>
  <p>Examples in matrimonial cases: a divorce petition filed within one year of marriage without leave (${A('hma','s.14 HMA')}), or a petition filed in a court with no territorial jurisdiction.</p>`, k:['Judged on the petition alone.','Use it for clear legal bars, not disputed facts.']},
 {id:'restore', t:'Absence, ex parte orders and condonation', m:6, b:`
  ${tbl(['Situation','Remedy','Time limit'],[
   ['Your petition dismissed because you were absent','Restoration under '+A('cpc','Order IX Rule 9 CPC'),'30 days from dismissal ('+A('lim','Limitation Act')+' Art. 122)'],
   ['Decree passed ex parte against you','Set aside under '+A('cpc','Order IX Rule 13 CPC')+' — show you were not served or had sufficient cause','30 days from decree, or from knowledge if not duly served (Art. 123)'],
   ['Set ex parte during the case, decree not yet passed','Application to join proceedings, explaining absence','As soon as possible'],
   ['You missed a deadline','Condonation of delay under '+A('lim','s.5 Limitation Act')+' — explain each day of delay','Filed with the late appeal or application']])}
  ${note('Writing a good delay explanation', `<p>Give specific dates and reasons (illness with medical certificate, no service, travel for work with proof). Courts condone honest, documented delay; vague excuses fail.</p>`)}`, k:['Restoration and ex parte set-aside: 30 days.','Explain every day of delay with proof.']},
 {id:'amend', t:'Amendment, interim custody and stay', m:5, b:`
  <ul><li><strong>Amendment of pleadings</strong> under ${A('cpc','Order VI Rule 17 CPC')} — allowed if necessary to decide the real dispute; after trial begins you must show you could not have raised it earlier with due diligence.</li><li><strong>Interim custody / visitation</strong> under ${A('hma','s.26 HMA')} or ${A('gwa','GWA s.12')} — ask for a specific schedule.</li><li><strong>Stay of proceedings</strong> — a higher court can stay a lower court's case while it decides your appeal, revision or quashing petition. Ask in the same petition.</li><li><strong>Adjournment</strong> under ${A('cpc','Order XVII CPC')} — courts limit adjournments; ask only with a real reason and in writing.</li></ul>`, k:['Amend early; late amendments need due diligence.','Ask for stays from the higher court with your petition.']}
], quiz:[
 {q:'What three things must you show for an injunction?', o:['Income, assets, liabilities','Prima facie case, balance of convenience, irreparable injury','Notice, service, appearance'], a:1, w:'Order XXXIX CPC injunctions need all three.'},
 {q:'A divorce decree was passed ex parte because you were never served. Which remedy?', o:['Order IX Rule 13 CPC','Order VII Rule 11 CPC','s.144 BNSS'], a:0, w:'Order IX Rule 13 sets aside ex parte decrees.'},
 {q:'Order VII Rule 11 rejection is decided by looking at…', o:['Your written statement','The petition and its documents only','Witness evidence'], a:1, w:'Only the plaint/petition and its documents are considered.'}
]},

{id:'drafting', title:'Drafting toolkit', sum:'Ready-to-adapt formats for every document you will file, with the rules that make them acceptable to the court.', lessons:[
 {id:'rules', t:'Rules every filing must follow', m:4, b:`
  <ul><li><strong>Format:</strong> A4 or legal size, one side, double spaced, margins on the left, page numbers, an index on top.</li><li><strong>Cause title:</strong> Court name, case type and number, parties with full addresses, who is petitioner and respondent.</li><li><strong>Numbered paragraphs</strong>, one fact per paragraph, with dates.</li><li><strong>Verification</strong> at the end: which paras are true to your knowledge and which on information or belief.</li><li><strong>Affidavit</strong> sworn before an oath commissioner or notary.</li><li><strong>Copies:</strong> one for the court, one for each opposite party, one for you — with proof of service.</li></ul>
  ${warn('Never', `<p>State something you cannot prove, or deny something you know is true. A false affidavit can lead to perjury proceedings.</p>`)}`, k:['One fact per numbered paragraph.','Verification must separate knowledge from belief.','Never swear to anything false.']},
 {id:'memo', t:'Memo of appearance', m:2, b:`
  ${tpl('t-memo', `IN THE COURT OF THE PRINCIPAL JUDGE, FAMILY COURT, [CITY]

[Case type] No. ____ of 20__

[Wife's name] ..... Petitioner
Versus
[Your name] ..... Respondent

MEMO OF APPEARANCE

I, [your name], son of [father's name], aged __, residing at [full address], the Respondent above named, appear in person in the above case.

Address for service: [full address]
Mobile: [number]      Email: [email]

Place:
Date:                                        [Signature]
                                             Respondent in person`)}`, k:['File it on your first date.','Keep the address for service current.']},
 {id:'counter', t:'Written statement (counter)', m:5, b:`
  ${tpl('t-ws', `IN THE COURT OF ...  [cause title as above]

WRITTEN STATEMENT ON BEHALF OF THE RESPONDENT

PRELIMINARY OBJECTIONS
1. This Hon'ble Court lacks territorial jurisdiction because ...
2. The petition is barred by ... / discloses no cause of action because ...

PARA-WISE REPLY
3. Para 1 of the petition is admitted.
4. Para 2 is denied. It is false that ... The true facts are that on [date] ...
5. Para 3: the respondent has no knowledge of ... and puts the petitioner to strict proof.
...
ADDITIONAL FACTS
__. [Your short dated account of material facts not covered above.]

PRAYER
It is therefore prayed that this Hon'ble Court may be pleased to dismiss the petition with costs and pass such other orders as it deems fit.

Respondent in person

VERIFICATION
I, [name], the respondent, verify that the contents of paras __ to __ are true to my knowledge and paras __ to __ are true on information received and believed to be true. Verified at [place] on [date].
                                             [Signature]`)}`, k:['Objections first, then para-wise reply.','Answer every paragraph specifically.']},
 {id:'petition', t:'Petition for divorce', m:5, b:`
  ${tpl('t-pet', `IN THE COURT OF THE PRINCIPAL JUDGE, FAMILY COURT, [CITY]

H.M.O.P. No. ____ of 20__

[Your name], son of ..., aged __, residing at ... ..... Petitioner
Versus
[Wife's name], daughter of ..., aged __, residing at ... ..... Respondent

PETITION UNDER SECTION 13(1)(ia) [and (ib)] OF THE HINDU MARRIAGE ACT, 1955

1. The marriage between the parties was solemnised on [date] at [place] according to Hindu rites. Copy of marriage certificate / invitation / photographs: Document 1.
2. The parties are Hindus by religion.
3. Children: [names, dates of birth, present custody].
4. The parties last resided together at [address] until [date].
5-__. GROUNDS: [Specific dated incidents of cruelty / facts of desertion, one per paragraph.]
__. No earlier proceedings between the parties for the same relief. [Or list all pending cases with numbers.]
__. There is no collusion, and the petition is not presented in collusion with the respondent.
__. There is no unnecessary or improper delay in filing.
__. Jurisdiction: this Court has jurisdiction under s.19 HMA because ...
__. Court fee of Rs __ is paid.

PRAYER
(a) Dissolve the marriage by a decree of divorce;
(b) [Custody / visitation of the child: specific schedule];
(c) Costs and such other orders as deemed fit.

Petitioner in person
[Verification as in the written statement]`)}`, k:['State all other pending cases.','Include the no-collusion and no-delay statements.']},
 {id:'ia', t:'Interim application and affidavit', m:4, b:`
  ${tpl('t-ia', `IN THE COURT OF ...  [cause title]

I.A. No. ____ of 20__ in [main case number]

APPLICATION UNDER [provision] READ WITH SECTION 151 CPC FOR [relief]

1. The applicant is the respondent in the main case, which is pending at the stage of ...
2. [Short facts making the application necessary, with dates.]
3. [Grounds: why the court should grant it now.]
4. The applicant will suffer irreparable loss if ... The balance of convenience is in his favour.

PRAYER
It is prayed that this Hon'ble Court may be pleased to [specific order] and pass such other orders as it deems fit.

Applicant in person

AFFIDAVIT
I, [name], son of ..., aged __, residing at ..., solemnly affirm and state:
1. I am the applicant and know the facts of the case.
2. The facts in paras 1 to __ of the application are true to my knowledge.
Solemnly affirmed at [place] on [date].            Deponent`)}`, k:['Every IA needs a supporting affidavit.','State the stage of the main case.']},
 {id:'args', t:'Written arguments and list of documents', m:4, b:`
  ${tpl('t-arg', `WRITTEN ARGUMENTS ON BEHALF OF THE RESPONDENT

1. Brief facts (half a page, dated).
2. Issues framed by the Court: [copy them].
3. Issue-wise submissions:
   Issue 1 — [answer]. Evidence: Ex. R-3 (bank statement), PW-1 cross-examination at page 12 admitting ...
   Issue 2 — ...
4. Judgments relied on: [name, year, citation, the one sentence that helps].
5. Relief sought.

Respondent in person`)}
  ${tpl('t-docs', `LIST OF DOCUMENTS FILED BY THE RESPONDENT

S.No. | Date      | Description                         | Original / copy | Pages
1     | 12.05.2021| Marriage invitation                 | Copy            | 1-2
2     | 2023-24   | Income tax return                   | Copy            | 3-8
3     | 01.03.2024| Chat messages with s.63 BSA certificate | Printout     | 9-30`)}`, k:['Argue issue by issue with exhibit references.','Number and paginate every document.']}
], quiz:[
 {q:'What must every verification clause separate?', o:['Facts and law','Statements true to your knowledge and those on information or belief','Old and new section numbers'], a:1, w:'The verification states which paragraphs are from personal knowledge and which are on information or belief.'},
 {q:'In a written statement, an allegation you don\'t specifically deny may be…', o:['Ignored','Taken as admitted','Sent to mediation'], a:1, w:'Order VIII CPC: allegations not specifically denied may be treated as admitted.'}
]},

{id:'evidence', title:'Evidence and cross-examination', sum:'How to give evidence, mark documents, prove WhatsApp and call recordings, and cross-examine your wife and her witnesses.', lessons:[
 {id:'chief', t:'Your chief affidavit and exhibits', m:5, b:`
  <p class="lead">In civil cases your examination-in-chief is filed as an affidavit (${A('cpc','Order XVIII Rule 4 CPC')}). You then enter the witness box to confirm it and are cross-examined.</p>
  ${flow([['Write the affidavit','Your story in numbered, dated paragraphs, matching your pleading. Refer to each document by number.'],['Mark exhibits','Each document gets a number like Ex. R-1 (respondent) or Ex. P-1 (petitioner) when you tender it.'],['Produce originals','Bring originals for comparison; copies alone may be objected to.'],['Confirm in the box','"I am the deponent; the affidavit is mine; the contents are true; I rely on Ex. R-1 to R-12."'],['Face cross-examination','Answer short and true. "I don\'t remember" is fine if true.']])}
  <p>${A('fca','Section 14 Family Courts Act')} lets a family court receive any evidence that helps it deal with the dispute, even if it would not be strictly admissible under the BSA. Family courts are flexible — but your evidence must still be credible.</p>`, k:['Chief evidence is by affidavit in civil cases.','Bring originals of every exhibit.','Family courts can accept wider evidence (FCA s.14).']},
 {id:'digital', t:'WhatsApp, emails and call recordings', m:7, b:`
  <p class="lead">Most matrimonial evidence today is digital. It needs a certificate to be admissible in the regular way.</p>
  ${tbl(['Rule','What it means'],[
   [A('bsa','s.63 BSA')+' (old 65B Evidence Act)','A printout or copy of electronic records needs a certificate in the format in the BSA Schedule, signed by the person in charge of the device (Part A) and an expert (Part B).'],
   ['<strong>Arjun Panditrao Khotkar (2020)</strong>','The certificate is mandatory when you rely on a copy rather than the original device.'],
   ['<strong>Vibhor Garg v Neha (2025)</strong>','Secretly recorded phone calls between spouses are admissible in matrimonial cases, subject to relevance, speaker identification and accuracy.']])}
  ${flow([['Preserve originals','Keep the phone; export chats with media; back up to two places.'],['Make the copy','Print or burn to a CD/pen drive with file details (date, size, hash if possible).'],['Prepare the certificate','Describe the device, how the copy was made, that the device was working, and sign.'],['Transcribe recordings','Typed transcript with timestamps, translated if needed.'],['File with your list of documents','And be ready to identify the voices in the witness box.']])}
  ${warn('Stay legal', `<p>Recording your own call is different from hacking her phone, installing spyware or reading her email without permission — those can be offences and can sink your case.</p>`)}`, k:['Attach a s.63 BSA certificate to every electronic copy.','Spousal call recordings are admissible (Vibhor Garg, 2025).','Never hack or install spyware.']},
 {id:'cross', t:'Cross-examining your wife and her witnesses', m:8, b:`
  <p class="lead">Cross-examination is where self-represented husbands win or lose. The goal is not to make her cry or confess — it is to show the court specific contradictions.</p>
  <h3>The method</h3>
  <ul><li><strong>Prepare a question sheet</strong> from her petition, affidavit and documents. Mark every contradiction with page references.</li><li><strong>Ask short, leading questions</strong> that can be answered yes or no: "You left the house on 3 March 2023, correct?"</li><li><strong>One fact per question.</strong> Never ask "why" — it lets the witness explain.</li><li><strong>Put your case to her</strong>: "I suggest that you left voluntarily and no one asked you to leave." If you don't put your version, the court may assume you accept hers.</li><li><strong>Confront with documents</strong>: show the message or bank entry and ask her to confirm it.</li><li><strong>Stop when you get the answer.</strong></li></ul>
  ${tbl(['Avoid','Instead'],[
   ['Arguing with the witness','Ask the next question; argue in final arguments'],
   ['Insulting or personal questions','Questions tied to a specific allegation'],
   ['Asking about things you don\'t know the answer to','Only ask where you have documents or her earlier statement'],
   ['Long speeches','Short, numbered questions from your sheet']])}
  <p>If her lawyer objects, stop, listen, and answer the judge briefly on why the question is relevant.</p>`, k:['Short, leading, one-fact questions.','Always put your version to the witness.','Ask only what you can prove.']},
 {id:'witness', t:'Summoning witnesses and documents', m:4, b:`
  <ul><li>File a list of witnesses and apply for summons under ${A('cpc','Order XVI CPC')}, depositing their expenses.</li><li>To prove her income, summon her employer's HR or ask the court to direct production of salary records or bank statements.</li><li>Request documents in her possession through interrogatories or discovery under ${A('cpc','Order XI CPC')}.</li><li>Use the counsellor's or Protection Officer's report only as the court allows — ask for copies.</li></ul>`, k:['Summon employers or banks to prove income.','Deposit witness expenses with the summons application.']}
], quiz:[
 {q:'What must accompany a printout of WhatsApp chats?', o:['A notarised photo','A certificate under s.63 BSA','Nothing in family court'], a:1, w:'Copies of electronic records need a s.63 BSA certificate (old 65B).'},
 {q:'Which is the best cross-examination question?', o:['"Why did you leave?"','"You left the house on 3 March 2023, correct?"','"Explain your behaviour."'], a:1, w:'Short, leading, one-fact questions keep control.'},
 {q:'What did Vibhor Garg v Neha (2025) decide?', o:['Spousal call recordings are inadmissible','Secretly recorded spousal calls are admissible in matrimonial cases','Only video recordings count'], a:1, w:'The Supreme Court held them admissible subject to relevance, identification and accuracy.'}
]},

{id:'scenarios', title:'Courtroom scenarios', sum:'Twenty real situations husbands face in court and exactly what to say or do in each.', lessons:[
 {id:'sc', t:'Twenty situations and what to do', m:15, b:'__SCEN__', k:['Stay calm and brief in every situation.','Ask for things to be recorded.','Put every request in writing when possible.']}
], quiz:[
 {q:'The other side files a bulky reply on the day of hearing. What do you ask?', o:['To proceed anyway','For time to read and respond','To dismiss their case'], a:1, w:'Ask for reasonable time and request that it be recorded.'},
 {q:'Your wife\'s lawyer insults you in court. You should…', o:['Respond in kind','Stay calm and request the court to record it if it continues','Walk out'], a:1, w:'Never retaliate; ask the court to intervene.'}
]},

{id:'settle', title:'Settlement, appeals and contempt', sum:'Mediation and settlement terms that protect you, then appeals, revisions, review, and contempt when orders are broken.', lessons:[
 {id:'mediation', t:'Mediation and Lok Adalat', m:5, b:`
  <p class="lead">Family courts must try to settle disputes first (${A('fca','FCA s.9')}; ${A('hma','HMA s.23(2)')}). A good settlement ends every case at once.</p>
  <ul><li><strong>Court-annexed mediation</strong> is free, confidential and voluntary. What is said there cannot be used as evidence.</li><li>The ${A('med','Mediation Act, 2023')} sets up a statutory framework for mediation.</li><li><strong>Lok Adalat</strong> (under the ${A('lsa','Legal Services Authorities Act')}) awards are final and have no appeal — read terms carefully.</li><li>You can propose mediation at any stage, even in a criminal case through the High Court.</li></ul>`, k:['Mediation is confidential and free.','Lok Adalat awards cannot be appealed.']},
 {id:'mou', t:'A settlement MoU that protects you', m:6, b:`
  <h3>Every MoU should cover</h3>
  <ul class="cl" data-list="mou">${['Full and final settlement of all claims — maintenance, alimony, stridhan, future claims','Divorce by mutual consent: dates for first and second motion and request for waiver','Withdrawal of all civil cases and DV case; consent to quashing of criminal cases with her affidavit','Exact amount, mode (bank transfer/DD) and schedule linked to stages','Return of stridhan and articles with an inventory and receipt','Custody and a detailed visitation schedule, including holidays and video calls','Child\'s education and maintenance terms, if any','No future cases on the same facts; no defamatory posts','What happens if either side backs out'].map((x, i) => `<li><label><input type="checkbox" data-ck="mou-${i}"><span>${x}</span></label></li>`).join('')}</ul>
  ${warn('Timing', `<p>Pay the largest instalment only at the second motion and after criminal quashing. Get the MoU recorded by the mediator and the court.</p>`)}`, k:['One MoU should end all cases.','Link payments to stages.']},
 {id:'appeal', t:'Appeals, revision and review', m:6, b:`
  ${tbl(['Order','Remedy','Where','Time'],[
   ['Family court final judgment / order','Appeal under '+A('fca','s.19 FCA'),'High Court (Division Bench)','30 days under s.19(3) FCA. s.28 HMA gives 90 days; High Courts differ — file within 30 days to be safe.'],
   ['Family court s.144 BNSS order','Revision under '+A('fca','s.19(4) FCA'),'High Court','Check your High Court\'s rules; act within 90 days'],
   ['Magistrate s.144 BNSS order','Revision under '+A('bnss','s.438 BNSS'),'Sessions Court','90 days ('+A('lim','Limitation Act')+' Art. 131)'],
   ['DV Act order','Appeal under '+A('dv','s.29 DV Act'),'Sessions Court','30 days'],
   ['Interlocutory family court order','Petition under Article 227','High Court','Promptly; no fixed limit'],
   ['Error apparent on the record','Review under '+A('cpc','Order XLVII CPC'),'Same court','30 days (Art. 124)'],
   ['High Court judgment','Special leave petition, Article 136','Supreme Court','90 days']])}
  <p>Time spent getting a certified copy is excluded under ${A('lim','s.12 Limitation Act')}. Apply for the copy the day the order is passed.</p>
  ${note('Remarriage', `<p>Under ${A('hma','s.15 HMA')} you may remarry only after the appeal period has expired with no appeal, or the appeal has been dismissed.</p>`)}`, k:['Family court appeals: file within 30 days.','Apply for certified copies immediately.','Don\'t remarry until the appeal window closes.']},
 {id:'contempt', t:'Contempt of court', m:4, b:`
  <ul><li>Wilful disobedience of a court order is civil contempt under the ${A('coc','Contempt of Courts Act, 1971')}.</li><li>It can be used if visitation, return of articles or an undertaking is deliberately broken — not for honest disagreement or inability.</li><li>Petitions must be filed within <strong>one year</strong> of the contempt (s.20).</li><li>Punishment can be up to 6 months' imprisonment or fine (s.12). An apology may be accepted.</li><li>Remember it works both ways: missing maintenance payments or breaking a protection order can bring contempt or criminal action against you.</li></ul>`, k:['Only wilful disobedience is contempt.','One-year limit to file.']}
], quiz:[
 {q:'Within how many days should you appeal a family court divorce judgment to be safe?', o:['30 days','90 days','1 year'], a:0, w:'s.19(3) FCA gives 30 days; s.28 HMA says 90, but High Courts differ — 30 is the safe course.'},
 {q:'Can you appeal a Lok Adalat award?', o:['Yes, to the High Court','No — it is final','Only within 30 days'], a:1, w:'Lok Adalat awards are final and binding.'},
 {q:'When can you remarry after a divorce decree?', o:['Immediately','After the appeal period expires with no appeal, or the appeal is dismissed','After 5 years'], a:1, w:'s.15 HMA.'}
]},

{id:'routine', title:'Court routine and deadlines', sum:'Etiquette, record keeping, using eCourts, getting certified copies, and the limitation chart for every step.', lessons:[
 {id:'etiquette', t:'Etiquette and how to speak', m:4, b:`
  <ul><li>Dress neatly and plainly — a formal shirt and trousers. No black coat or band (those are for advocates).</li><li>Stand when the judge enters and when you speak. Address the judge as "Your Honour" or "Sir/Madam".</li><li>Speak only when your case is called. Don't interrupt anyone, including her lawyer.</li><li>Phone switched off. No recording inside the courtroom.</li><li>Be brief: "Your Honour, I have three points." Then make three points.</li><li>If you don't understand an order, politely ask: "Could Your Honour kindly clarify what I need to file by the next date?"</li></ul>`, k:['Stand, be brief, never interrupt.','Ask the judge to clarify rather than guess.']},
 {id:'records', t:'Your case file and record keeping', m:4, b:`
  <ul><li>One file per case, with an index, all pleadings in date order, all orders in a separate tab.</li><li>A hearing log: date, what happened, next date, what to do — update it the same evening.</li><li>A payment log of every rupee of maintenance or alimony with bank references.</li><li>Scanned copies in cloud storage; originals at home in a safe place.</li></ul>`, k:['Update your hearing log the same day.','Keep a payment log with bank references.']},
 {id:'ecourts', t:'eCourts, cause lists and certified copies', m:5, b:`
  <ul><li><strong>${A('ecourts','eCourts Services')}</strong> and the eCourts app: search by CNR number (a 16-character case ID), party name or case number to see status, next date and orders.</li><li><strong>Cause lists</strong> are published the evening before.</li><li><strong>Orders</strong> are usually uploaded within days; download and file them.</li><li><strong>Certified copies</strong>: apply at the copying section or online where available; you need them for appeals and execution.</li><li><strong>Video hearings</strong>: many courts allow them on request; ask through an application.</li><li><strong>High Court and Supreme Court</strong> status: on each court's website and the ${A('sci','Supreme Court website')}.</li></ul>`, k:['Save your CNR number for every case.','Download every order as soon as it is uploaded.']},
 {id:'limits', t:'Limitation chart', m:5, b:`
  ${tbl(['Step','Time limit','Source'],[
   ['Written statement','30 days from service; up to 90 with leave',A('cpc','Order VIII Rule 1 CPC')],
   ['Divorce petition after marriage','Not within 1 year, unless leave for exceptional hardship',A('hma','s.14 HMA')],
   ['Divorce on desertion','At least 2 years\' desertion before filing',A('hma','s.13(1)(ib) HMA')],
   ['Mutual consent: first motion','At least 1 year separate living',A('hma','s.13B HMA')],
   ['Mutual consent: second motion','Between 6 and 18 months after first motion (6 months waivable)',A('hma','s.13B(2) HMA')],
   ['Nullity on fraud or force','Within 1 year of discovery or cessation',A('hma','s.12(2) HMA')],
   ['Restoration (dismissed for default)','30 days',A('lim','Art. 122 Limitation Act')],
   ['Set aside ex parte decree','30 days from decree or knowledge',A('lim','Art. 123 Limitation Act')],
   ['Review','30 days',A('lim','Art. 124 Limitation Act')],
   ['Appeal from family court','30 days (s.28 HMA says 90; play safe)',A('fca','s.19(3) FCA')],
   ['DV Act appeal','30 days',A('dv','s.29 DV Act')],
   ['Criminal revision','90 days',A('lim','Art. 131 Limitation Act')],
   ['Maintenance arrears claim','Within 1 year of falling due',A('bnss','s.144(3) BNSS')],
   ['Contempt petition','1 year',A('coc','s.20 Contempt of Courts Act')],
   ['SLP to Supreme Court','90 days from High Court judgment','Supreme Court Rules']])}
  <p>Use the <a href="#tools">Deadline calculator</a> to turn these into dates.</p>`, k:['Most remedies against orders: 30 days.','Revisions: 90 days.','Certified-copy time is excluded.']}
], quiz:[
 {q:'What is a CNR number?', o:['Your Aadhaar','A unique 16-character case ID on eCourts','The judge\'s code'], a:1, w:'CNR is the case number record used on eCourts.'},
 {q:'Time limit to restore a petition dismissed for default?', o:['30 days','90 days','1 year'], a:0, w:'Art. 122 Limitation Act: 30 days.'}
]},

{id:'glossary', title:'Glossary', sum:'Court words you will see on cause lists, order sheets and notices, explained in plain language.', lessons:[
 {id:'terms', t:'Court terms A–Z', m:10, b:'__GLOSS__', k:['Look up any word on your order sheet here.']}
], quiz:[]},

{id:'checklists', title:'Checklists', sum:'Tick-off lists for hearing days, documents, the income affidavit, and what to do after every order.', lessons:[
 {id:'cl', t:'Printable-style checklists', m:6, b:'__CHECK__', k:['Tick items as you finish them; ticks save in this browser.']}
], quiz:[]}
];

const SCEN = [
 ['Your wife\'s lawyer files a long reply on the hearing day','"Your Honour, I have just received this reply of 40 pages. I request a short date to read it and respond." Ask that the late service be recorded.'],
 ['The judge asks why you have no lawyer','"Your Honour, I have chosen to appear in person, as the Family Courts Act and Order III Rule 1 CPC permit. I will follow the procedure."'],
 ['The judge asks if reconciliation is possible','Answer honestly and calmly. If you are open to it: "I am willing to attend counselling." If not: "We have tried; I respectfully believe it is not possible, but I will cooperate with mediation."'],
 ['Interim maintenance is about to be fixed and you are asked your income','State your net take-home salary and point to your Rajnesh affidavit and salary slips. Mention fixed outgoings with proof. Never guess or understate.'],
 ['You cannot pay the full maintenance ordered this month','Pay what you can before the date, file an application explaining with proof, and ask for instalments. Don\'t simply skip.'],
 ['She alleges in court that you have not paid','Hand up your payment log and bank statements: "Your Honour, payments for January to March are at pages 3 to 5, by bank transfer."'],
 ['Her lawyer makes personal remarks about you','Stay silent and calm. If it continues: "Your Honour, I request that the remarks be recorded and that arguments be confined to the case."'],
 ['You are not ready on a date','Request an adjournment in writing with a genuine reason before the hearing. Expect costs to be imposed; pay them.'],
 ['You arrive late and the case was already called','Go to the clerk immediately; request that it be called again. If ex parte was ordered, file an application that day explaining your delay.'],
 ['The judge passes an order you think is wrong','Don\'t argue after the order. Note it, get a certified copy, comply, and challenge it in the proper forum within time.'],
 ['She withdraws consent before the second motion','You cannot force consent. Ask the court to record the stage; revert to your contested case and recover any amounts paid as per the MoU.'],
 ['Police come to your house with a complaint','Stay calm; ask for the notice or FIR copy; inform your lawyer; give a written statement; don\'t sign blank papers.'],
 ['A s.35(3) BNSS notice arrives','Appear on the date with documents and your lawyer. Ask for a receipt of documents submitted. Comply with every condition.'],
 ['You are denied visitation despite an order','Log the date and time; message politely to confirm; file an application for compliance with your log at the next date.'],
 ['Your child is brought to court and is upset','Don\'t pressure the child. Tell the court you want the child\'s comfort first and are happy for the judge to speak to the child alone.'],
 ['The counsellor asks you to sign a settlement','Never sign on the spot. Ask for a draft, take it home, check it against the MoU checklist, and sign later.'],
 ['She produces a document you have never seen','Object to its admission: "Your Honour, this document was not filed earlier; I object to its admission and request time to examine it."'],
 ['Your wife\'s witness gives evidence beyond her pleadings','Object: "This is beyond the pleadings and should not be recorded." Note it for final arguments.'],
 ['You are asked to give your evidence today but haven\'t filed your affidavit','Ask for a short date to file it; if refused, ask permission to give oral evidence and request your documents be taken on record.'],
 ['The judge suggests mediation in your criminal case','Agree if you are open to settlement. Say that any settlement must cover all cases between the parties.']
];

const GLOSS = [
 ['Adjournment','Postponing a hearing to another date.'],['Affidavit','A written statement of facts sworn on oath before a notary or oath commissioner.'],['Amicus curiae','A lawyer appointed by the court to assist it.'],['Anticipatory bail','Bail granted before arrest, under s.482 BNSS (old 438 CrPC).'],['Caveat','A notice asking the court to hear you before passing an order in a case filed against you (s.148A CPC).'],['Cause list','Daily list of cases to be heard in each court.'],['Certified copy','An officially attested copy of an order or document, issued by the copying section.'],['Chargesheet','Police report filed after investigation stating offences against the accused.'],['Chief examination','Your own evidence, usually filed as an affidavit in civil cases.'],['CNR','Case Number Record — a unique 16-character ID for every case on eCourts.'],['Cognizable offence','An offence where police can register an FIR and investigate without a Magistrate\'s order.'],['Compoundable','An offence the parties can settle privately with court permission.'],['Condonation of delay','The court excusing a late filing for sufficient cause (s.5 Limitation Act).'],['Contempt','Wilful disobedience of a court order.'],['Counter / written statement','The respondent\'s reply to a petition.'],['Cross-examination','Questioning the other side\'s witness.'],['Decree','The formal final decision in a civil case.'],['Deponent','The person who swears an affidavit.'],['Discharge','Release of an accused before trial because the chargesheet shows no case.'],['Ex parte','A hearing or order without one party being present.'],['Execution petition','A petition to enforce a decree or order.'],['Exhibit','A document formally marked and admitted in evidence (e.g. Ex. R-1).'],['FIR','First Information Report — the police record of a complaint of a cognizable offence.'],['Interim / interlocutory order','A temporary order made while the main case continues.'],['Issues','The questions of fact and law the court frames for decision.'],['Judicial separation','A decree that spouses need not live together, without ending the marriage (s.10 HMA).'],['Jurisdiction','A court\'s power to hear a case — by place, subject and value.'],['Lok Adalat','A settlement forum whose awards are final and not appealable.'],['Memo of appearance','A note to the court that you appear in person, with your address for service.'],['Next date','The date fixed for the next hearing, noted on the order sheet.'],['Non-bailable','An offence where bail is at the court\'s discretion, not a right.'],['Order sheet','The running record of each hearing, kept in the court file.'],['Para-wise reply','Answering each numbered paragraph of the other side\'s pleading.'],['Party-in-person','A litigant who argues his own case without a lawyer.'],['Pleadings','The petition and written statement that set out each side\'s case.'],['Prayer','The relief you ask the court to grant, at the end of a pleading.'],['Process fee','The fee paid for the court to serve notices.'],['Quashing','A High Court order ending a criminal case at the threshold (s.528 BNSS).'],['RCR','Restitution of conjugal rights — a petition asking that the other spouse return to cohabitation (s.9 HMA).'],['Rejoinder','A reply to the other side\'s reply.'],['Revision','A higher court checking a lower court\'s order for legality, without a full appeal.'],['Service','Formal delivery of a notice or summons to a party.'],['Shared household','The home a woman lived in during a domestic relationship (s.2(s) DV Act).'],['SLP','Special Leave Petition — a request to the Supreme Court under Article 136.'],['Stridhan','Property given to a woman that belongs to her absolutely.'],['Summons','A court order requiring a person to appear.'],['Surety','A person who guarantees that an accused will appear in court.'],['Vakalatnama','The document authorising a lawyer to act for you — not needed when you appear in person.'],['Verification','The closing statement in a pleading confirming which facts are true to knowledge and which on belief.']
];

const CHECKS = [
 ['Hearing day','hd',['Checked the cause list and item number the night before','Complete file with index and all orders','Two extra copies of anything to be filed','Proof of service of documents on the other side','ID proof, pen, notebook','Money for court fee and copies','Notes: what today\'s date is for and three points to make','Phone silent on entering court']],
 ['Documents to collect','dc',['Marriage certificate, invitation, photos','Your salary slips, Form 16, ITRs for 3 years','Bank statements for 12–24 months','Proof of rent, EMIs, insurance, parents\' medical costs','Proof of maintenance or money already paid','Children\'s school and medical records','Messages and emails, with s.63 BSA certificates','Inventory of stridhan and household articles','A dated timeline of the marriage and separation','List of every case filed by either side, with numbers']],
 ['Income and assets affidavit (Rajnesh format)','ra',['Personal details, education and profession','All sources of income with proof','Movable and immovable assets','Liabilities and loans with EMIs','Dependants and their expenses','Monthly expenses of yourself','Details of other maintenance orders or cases','Signed, verified and sworn affidavit with documents']],
 ['After every order','ao',['Write down the next date and purpose','Download the order from eCourts within a few days','Apply for a certified copy if you may challenge it','Calculate the deadline to appeal or comply','Comply with every direction on time','Update your hearing log and payment log']]
];
