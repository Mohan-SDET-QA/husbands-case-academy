/* Module 9: settle. Content only; helpers come from js/links.js. Lesson ids are saved in progress: never rename. */
MODS.push({id:'settle', title:'Settlement, appeals and contempt', sum:'How to negotiate a settlement that ends every case, the MoU clauses that protect you, how each case is withdrawn or quashed, then appeals, revision, review and contempt.', lessons:[

 {id:'mediation', t:'Mediation, Lok Adalat and how to negotiate', m:11, b:`
  <p class="lead">Most matrimonial disputes end in settlement, not judgment. Family courts must try to settle disputes first (${A('fca','FCA s.9')}; ${A('hma','HMA s.23(2)')}). A good settlement ends every case at once, in months rather than years. A bad one, signed in a hurry, can cost you more than losing at trial.</p>
  <h3>The forums</h3>
  ${tbl(['Forum','How it works','Points to note'],[
   ['Court counsellor','Family courts refer parties to counsellors, especially at the start.','Focused on reconciliation; may also explore settlement.'],
   ['Court-annexed mediation centre','A trained mediator meets both sides, together and separately, over several sessions.','Free, confidential and voluntary. Statements made there cannot be used as evidence. A settlement is written up and placed before the court.'],
   ['Supreme Court and High Court mediation centres','Transfer petitions and appeals are often referred.','Many global settlements are reached here; the Supreme Court can then grant divorce directly.'],
   ['Lok Adalat','Settlement camps under the '+A('lsa','Legal Services Authorities Act')+'.','The award is final, binding and not appealable (s.21). Check every term before agreeing.'],
   ['Private mediation','Under the '+A('med','Mediation Act, 2023')+' framework.','Useful before cases are filed.']])}
  <h3>Preparing for mediation</h3>
  ${flow([
   ['Know your numbers','Your net income, assets, liabilities, and what you can genuinely afford as a lump sum and over time.'],
   ['Know your alternative','Estimate what a court is likely to order (maintenance, alimony range) and what years of litigation will cost you in money, leave and stress. This is your walk-away point.'],
   ['List everything to be settled','Every case by number; alimony; children; stridhan and articles; the house and loans; joint accounts, insurance, investments; future claims.'],
   ['Decide your priorities','What matters most to you: time with children, closing the criminal case, keeping the house, a final lump sum? Be ready to give on what matters less.'],
   ['Prepare a written proposal','A one-page offer covering every item. Written offers are taken more seriously and show the court your willingness.']])}
  <h3>In the room</h3>
  <ul>
   <li>Be calm and respectful. The mediator's view of you reaches the court informally through the process.</li>
   <li>Speak about the future, not the past. Arguing over who was right rarely moves anyone.</li>
   <li>Make offers in steps. Do not start with your best figure.</li>
   <li>Ask the mediator to put your proposals to her separately if direct talks become heated.</li>
   <li>Never agree on the spot to anything you have not thought through. Ask for the draft and time to consider.</li>
  </ul>
  ${warn('Global settlement only', `<p>Never settle one case while others continue. If you pay alimony in the divorce case but the 498A case, DV case and maintenance case continue, you have paid for nothing. Every settlement should end every proceeding between you and your families, in a defined sequence.</p>`)}`, k:['Mediation is free and confidential; Lok Adalat awards cannot be appealed.','Know your numbers and your walk-away point before you go in.','Make written, stepped offers; never agree on the spot.','Settle all cases together, never one at a time.']},

 {id:'mou', t:'A settlement MoU that protects you', m:10, b:`
  <p class="lead">The settlement agreement (MoU) is the most important document in a settled case. Courts enforce it, and gaps in it become new disputes. Use this checklist and the sample clauses.</p>
  <h3>Every MoU should cover</h3>
  <ul class="cl" data-list="mou">${['Full and final settlement of all claims: maintenance, alimony, stridhan, and all future claims','Divorce by mutual consent: dates for first and second motion and a request for waiver','Withdrawal of all civil cases and the DV case; her cooperation with quashing of criminal cases, including an affidavit and personal appearance','Exact amount, mode (bank transfer or demand draft) and schedule, linked to stages','Return of stridhan and articles with an inventory and signed receipt','Custody and a detailed visitation schedule, including holidays and video calls','Children\'s education, medical expenses and maintenance terms, if any','No future cases on the same facts; no defamatory posts or statements','Neither party admits any allegation made in any proceeding','What happens if either side backs out'].map((x, i) => `<li><label><input type="checkbox" data-ck="mou-${i}"><span>${x}</span></label></li>`).join('')}</ul>
  <h3>Sample clauses</h3>
  ${tpl('t-mouclauses', `1. FULL AND FINAL SETTLEMENT
The second party agrees to accept a total sum of Rs ______ (Rupees ______ only) from the first party in full and final settlement of all her claims, past, present and future, including maintenance, interim maintenance, permanent alimony, stridhan and any other monetary claim against the first party and his family members.

2. PAYMENT SCHEDULE
(a) Rs ______ by demand draft at the time of recording of statements in the first motion under s.13B(1) HMA;
(b) Rs ______ by demand draft at the time of recording of statements in the second motion under s.13B(2) HMA;
(c) Rs ______ by demand draft after the High Court quashes FIR No. __ / Criminal Case No. __.

3. PROCEEDINGS
Within __ days of the first motion: the second party will withdraw M.C. No. __ (s.144 BNSS) and DV Case No. __ unconditionally. The first party will withdraw H.M.O.P. No. __.
Within __ days of the decree: the parties will jointly file a petition before the High Court for quashing of FIR No. __. The second party will file an affidavit of no objection and appear in person or by video conference as required.

4. STRIDHAN AND ARTICLES
All articles listed in Annexure A have been / will be returned to the second party on [date] against her signature on the list. She will have no further claim to any article.

5. CHILDREN
[Custody, visitation schedule, education and medical costs, travel, information sharing.]

6. NO ADMISSION
Nothing in this agreement is an admission by either party of any allegation made in any proceeding.

7. NO FURTHER PROCEEDINGS
Neither party will initiate any further civil or criminal proceeding against the other or their family members arising out of the marriage, and neither will make or publish any defamatory statement about the other.

8. BREACH
If the second party withdraws consent before the decree, she will refund all amounts received under this agreement within 30 days. The parties undertake to the Court to abide by this agreement.`)}
  ${warn('Timing protects you', `<ul><li>Pay the largest instalment only at the second motion and after criminal quashing, or as close as possible.</li><li>Pay by demand draft handed over in court, recorded in the order sheet. Never cash.</li><li>Get the MoU signed before the mediator and placed before the court, so undertakings are given to the court.</li></ul>`)}
  ${note('Children are not bargaining chips', `<p>Courts can revisit custody and child support at any time in the child's interest, whatever the MoU says. Agree terms that will genuinely work for the child, not terms that trade time with the child for money.</p>`)}`, k:['One MoU should end every case, in a defined order.','Tie each payment to a stage; keep the last for quashing.','Include no-admission, no-further-cases and refund-on-breach clauses.']},

 {id:'withdraw', t:'Ending each kind of case', m:7, b:`
  <p class="lead">Each case ends differently. Getting the mechanics wrong can leave a case alive after you have paid.</p>
  ${tbl(['Case','How it ends on settlement','Notes'],[
   ['Divorce, RCR, custody (civil)','Withdrawal under Order XXIII Rule 1 CPC, or conversion to mutual consent','Withdrawal without the court\'s permission to refile bars a fresh case on the same cause.'],
   ['Mutual consent divorce','Decree at second motion','Certified copy of the decree; check the appeal period before remarriage.'],
   ['s.144 BNSS maintenance','Withdrawal by her, or a consent order recording full and final settlement','Children\'s maintenance can be reopened in the child\'s interest.'],
   ['DV Act case','Withdrawal by her, or a consent order','Ask that protection orders be vacated, not merely the case closed.'],
   ['s.85 BNS (498A) and other non-compoundable offences','Quashing by the High Court under '+A('bnss','s.528 BNSS'),'She cannot simply withdraw it. Needs her affidavit and presence (B.S. Joshi, 2003; Gian Singh, 2012).'],
   ['Compoundable offences (e.g. some hurt or intimidation offences)','Compounding before the trial court under s.359 BNSS (old s.320 CrPC)','Check the compounding table for each offence.'],
   ['Your complaints against her','Withdrawal or quashing as above','Include them in the global settlement too.']])}
  ${flow([['Make a list','Every case, by court and number, on both sides.'],['Sequence','Who files what, where, by when, written into the MoU.'],['Confirm closure','Get the order closing each case. Check eCourts until each shows "disposed".'],['Keep everything','Certified copies of all closing orders, permanently.']])}`, k:['A 498A / s.85 BNS case needs High Court quashing; it cannot be withdrawn.','Confirm every case shows "disposed" and keep certified copies.','Ask for protection orders to be vacated when a DV case ends.']},

 {id:'appeal', t:'Appeals, revision and review', m:10, b:`
  <p class="lead">If you lose, the time to act is short. Most remedies against family court orders must be filed within 30 days, and the clock starts on the date of the order.</p>
  ${tbl(['Order','Remedy','Where','Time'],[
   ['Family court final judgment or order','Appeal under '+A('fca','s.19 FCA'),'High Court (Division Bench)','30 days under s.19(3) FCA. s.28 HMA gives 90 days; High Courts differ. File within 30 days to be safe.'],
   ['Family court s.144 BNSS order','Revision under '+A('fca','s.19(4) FCA'),'High Court','Check your High Court\'s rules; act within 90 days'],
   ['Magistrate s.144 BNSS order','Revision under '+A('bnss','s.438 BNSS'),'Sessions Court or High Court','90 days ('+A('lim','Limitation Act')+' Art. 131)'],
   ['DV Act order','Appeal under '+A('dv','s.29 DV Act'),'Sessions Court','30 days from service of the order'],
   ['Interlocutory family court order (not appealable)','Petition under Article 227 of the Constitution','High Court','Promptly; no fixed limit, but delay is held against you'],
   ['Error apparent on the face of the record','Review under '+A('cpc','Order XLVII CPC'),'Same court','30 days (Art. 124)'],
   ['Criminal conviction','Appeal','Sessions Court or High Court','Short limits; get a lawyer at once'],
   ['High Court judgment','Special leave petition, Article 136','Supreme Court','90 days']])}
  <h3>Choosing the right remedy</h3>
  <ul><li><strong>Appeal</strong>: the higher court re-examines facts and law. Available against final judgments and some orders.</li><li><strong>Revision</strong>: narrower. The court checks for illegality, impropriety or jurisdictional error; it does not usually reweigh evidence.</li><li><strong>Review</strong>: the same court corrects an error apparent on the record or considers new evidence that could not be produced earlier despite due diligence. Not a rehearing.</li><li><strong>Article 227</strong>: the High Court's supervisory power, used sparingly for orders that are perverse or without jurisdiction.</li></ul>
  ${flow([['Day 1','Apply for a certified copy of the judgment and decree. Time spent getting it is excluded (s.12 Limitation Act).'],['Week 1','Read the judgment closely. List each finding against you and the record that contradicts it.'],['Decide','Is there a specific error, or do you simply disagree? Appeals succeed on errors.'],['File','Memo of appeal with grounds, the certified copy, court fee, and applications for stay and condonation if needed (<a href="#m/drafting/appeal">template</a>).'],['Comply meanwhile','Until a stay is granted, obey the order.']])}
  ${note('Remarriage', `<p>Under ${A('hma','s.15 HMA')} you may remarry only after the appeal period has expired with no appeal filed, or the appeal has been dismissed.</p>`)}`, k:['Family court appeals: file within 30 days to be safe.','Apply for the certified copy on the day of the order.','Appeals succeed on specific errors, not disagreement.','Comply with the order until a stay is granted.']},

 {id:'contempt', t:'Contempt of court', m:7, b:`
  <p class="lead">Wilful disobedience of a court order, or breach of an undertaking given to a court, is civil contempt under the ${A('coc','Contempt of Courts Act, 1971')}. It is a strong remedy, used by the High Court, for deliberate defiance, not for honest disagreement or genuine inability.</p>
  <h3>When you can use it</h3>
  <ul><li>Visitation orders deliberately and repeatedly denied.</li><li>An undertaking to the court broken: for example, consent withdrawn after taking money under a court-recorded MoU, or articles not returned as undertaken.</li><li>An injunction disobeyed.</li></ul>
  ${flow([['Build the record','The order, proof she knew of it, and proof of each breach (your log, messages, photos).'],['Notice','Send a written notice citing the order and asking for compliance by a date.'],['Petition','A civil contempt petition in the High Court, with the order, proof of breach and your notice.'],['Hearing','The court issues notice. Often the other side complies or apologises; the court may close the matter or punish.']])}
  <ul><li><strong>Time limit</strong>: within one year of the contempt (s.20).</li><li><strong>Punishment</strong>: up to six months' simple imprisonment, fine up to Rs 2,000, or both (s.12). An apology may be accepted.</li><li>For lower court orders, an execution or compliance application in that court is often quicker.</li></ul>
  ${warn('It works against you too', `<p>Defaulting on maintenance, breaking a protection order, or breaching your own undertaking in an MoU can bring contempt proceedings, or criminal action, against you. Comply with every order and undertaking, and apply to change it if you cannot.</p>`)}`, k:['Only wilful disobedience or breach of an undertaking is contempt.','File within one year.','Try execution or a compliance application in the lower court first.','The same rules apply to orders against you.']}
], quiz:[
 {q:'Within how many days should you appeal a family court divorce judgment to be safe?', o:['30 days','90 days','1 year'], a:0, w:'s.19(3) FCA gives 30 days; s.28 HMA says 90, but High Courts differ; 30 is the safe course.'},
 {q:'Can you appeal a Lok Adalat award?', o:['Yes, to the High Court','No, it is final','Only within 30 days'], a:1, w:'Lok Adalat awards are final and binding.'},
 {q:'You settle and pay alimony in the divorce case, but the DV and 498A cases continue. What went wrong?', o:['Nothing','The settlement was not global','You paid by bank transfer'], a:1, w:'Every settlement should end every case between you.'},
 {q:'How does a settled s.85 BNS (498A) case end?', o:['She withdraws it at the police station','The High Court quashes it under s.528 BNSS','It lapses after divorce'], a:1, w:'It is non-compoundable; quashing is needed.'},
 {q:'When should the largest settlement instalment be paid?', o:['On signing the MoU','At the second motion and after quashing','Before mediation starts'], a:1, w:'Tie payments to stages so the settlement survives withdrawal of consent.'},
 {q:'When can you remarry after a divorce decree?', o:['Immediately','After the appeal period expires with no appeal, or the appeal is dismissed','After 5 years'], a:1, w:'s.15 HMA.'}
]});
