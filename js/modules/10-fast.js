/* Module 10: fast. Content only; helpers come from js/links.js. Lesson ids are saved in progress: never rename. */
MODS.push({id:'fast', title:'Speed and leverage: ending cases faster', sum:'The legal shortcuts that cut years off a matrimonial case: statutory time limits, stopping adjournments, collapsing many cases into one, the fastest exits, the lawful pressure points that bring the other side to settle, and the "tricks" that backfire.', lessons:[

 {id:'clock', t:'Where the years go, and which ones you control', m:8, b:`
  <p class="lead">A contested matrimonial case rarely takes five years because the law is slow. It takes five years because most hearings move nothing. Each hearing produces a two-to-six-week gap, so the real question is <em>how many hearings pass without a step taken</em>. Most of the delay can be removed by a party who is prepared, persistent and on the record.</p>
  <h3>The time sinks, and the lever for each</h3>
  ${tbl(['Where time is lost','Typical cost','Your lever'],[
   ['Notice not served on her','2 to 8 months','Give every address, email and phone number; ask for service by email, WhatsApp, speed post and dasti (you deliver it yourself); ask for deemed service once refusal or evasion is reported. See <a href="#m/court/service">Service</a>.'],
   ['Her written statement or reply not filed','3 to 12 months','Object every time; ask for a "last opportunity with costs", then for her right to file to be closed (<a href="#m/fast/adjourn">Stopping adjournments</a>).'],
   ['Interim applications swallow the main case','6 to 24 months','Ask for interim applications to be heard on fixed dates <em>alongside</em> the main case, never instead of it. File your own replies at once.'],
   ['Rajnesh affidavit not filed by her','2 to 6 months','File yours first, then apply for a direction that hers be filed within a fixed time, failing which an adverse inference.'],
   ['Evidence drags: witnesses absent, cross split over many dates','6 to 24 months','Ask for evidence on consecutive dates; finish your own evidence in one sitting; ask for her evidence to be closed after repeated absence.'],
   ['Several cases in several courts','Multiplies everything','Consolidate where you can, use video appearance, and settle globally (<a href="#m/fast/collapse">Collapsing many cases</a>).'],
   ['Judge transferred, or post vacant','1 to 6 months','Nothing to file; keep your file ready and make a short written note of the stage so the new judge picks it up quickly.'],
   ['Your own adjournments','Every one costs you credibility','Never seek one unless there is a genuine emergency, and file proof when you do.']])}
  <h3>The one-step-per-hearing rule</h3>
  <p>Before every date, write one line: <em>"Today the case must move from ___ to ___."</em> If it does not move, make sure the order sheet records why and who caused it. Six months of order sheets that say "Respondent ready; petitioner sought time" is your strongest material for costs, closing her rights, an expedite application in the trial court, and a time-bound direction from the High Court.</p>
  ${flow([
   ['Know the stage','Read the last order sheet on eCourts. Is it service, pleadings, interim application, issues, evidence, or arguments?'],
   ['Know the next step','What must happen next, and who must do it?'],
   ['Be ready for it','If it is your step, file before the date. If it is hers, bring a one-paragraph oral objection and, if needed, a written application.'],
   ['Get it recorded','Ask politely: "Kindly record that the respondent is ready." This one sentence builds the record that later gets you costs and time limits.'],
   ['Ask for a short date','"Kindly give a short date, two weeks, as the matter is pending since ___." Judges often grant it to a party who is visibly ready.']])}
  ${note('Hearings, not years', `<p>Count hearings, not years. If your case has had 30 hearings and is still at pleadings, the problem is adjournments, and that problem has legal remedies. If it has had 8 hearings in 3 years, the problem is the court's diary, and the remedy is a time-bound direction.</p>`)}`, k:['Delay comes from hearings that move nothing, not from the law itself.','Fix one step per hearing and get the order sheet to record who is ready.','A record of her adjournments is what wins costs and time-bound directions.']},

 {id:'limits', t:'Time limits the law already sets: use them', m:9, b:`
  <p class="lead">Several statutes set time limits for deciding matrimonial matters. They are "directory" (courts are not punished for missing them), but courts take them seriously when a party cites them with dates. An application that says "The Act requires this within sixty days; it has been fourteen months" is hard to ignore, and is the foundation for a High Court direction.</p>
  ${tbl(['Matter','Time limit the law sets','Where it is'],[
   ['Divorce or other HMA petition: the trial','Trial to continue day to day as far as practicable; an endeavour to conclude within <strong>six months</strong> from service of notice on the respondent',A('hma','s.21B(1) and (2) HMA')],
   ['HMA appeal','Endeavour to conclude within <strong>three months</strong> from service of notice of appeal',A('hma','s.21B(3) HMA')],
   ['Interim maintenance and litigation costs in an HMA case','To be disposed of, as far as possible, within <strong>sixty days</strong> from service of notice',A('hma','s.24 HMA, proviso')],
   ['Interim maintenance in a maintenance case','As far as possible within <strong>sixty days</strong> from service of notice',A('bnss','s.144 BNSS')+' (old s.125 CrPC)'],
   ['Domestic violence application','First hearing ordinarily within three days of receipt; endeavour to dispose of within <strong>sixty days</strong> of the first hearing',A('dv','s.12(4) and (5) DV Act')],
   ['Your written statement in a civil or family case','30 days from service, extendable up to 90 days (directory in ordinary cases, but repeated failure can lead to closure)',A('cpc','Order VIII Rule 1 CPC')],
   ['Adjournments to one party in a civil or family case','Not more than <strong>three</strong> adjournments to a party during the hearing of the suit, with costs',A('cpc','Order XVII Rule 1 CPC, proviso')],
   ['Criminal trial','Once witness examination starts, it should continue day to day; adjournments only for recorded reasons, with costs possible',A('bnss','s.346 BNSS')+' (old s.309 CrPC)'],
   ['Rajnesh affidavit of assets and liabilities','The respondent is to file within the time the court fixes (the judgment suggests about four weeks), and courts may draw adverse inferences or take further steps on non-filing','<strong>Rajnesh v Neha (2020)</strong>']])}
  ${warn('These limits work both ways', `<p>If you are the one delaying (for example, not filing your reply or your Rajnesh affidavit), the same limits will be quoted against you. Be early with your own steps before quoting a time limit against her.</p>`)}
  <h3>How to use them: the expedite application</h3>
  <p>File it in the trial court first. A High Court will usually ask whether you tried the trial court.</p>
  ${tpl('tpl-expedite',`IN THE COURT OF THE [PRINCIPAL JUDGE, FAMILY COURT], [CITY]
[Case type and number] of [year]
[Petitioner name] ... Petitioner
                versus
[Respondent name] ... Respondent

APPLICATION FOR EXPEDITIOUS DISPOSAL AND A FIXED SCHEDULE

1. The petition was filed on [date]. Notice was served on [date].
2. Section 21B of the Hindu Marriage Act, 1955 requires the trial to proceed
   day to day as far as practicable and an endeavour to conclude it within
   six months of service. [For interim maintenance: the proviso to section 24
   requires disposal within sixty days of service.] [__] months have passed.
3. The matter has been listed [__] times. On [__] of those dates the
   [petitioner/respondent] sought time. The applicant has been ready on every
   date, as the order sheets of [dates] record.
4. The present stage is [stage]. The steps remaining are: [list].
5. The delay causes serious prejudice to the applicant: [one or two lines,
   e.g. interim maintenance continues without adjudication; access to the child
   is suspended; travel of [__] km for each date; leave from employment].

PRAYER
(a) Fix a time-bound schedule for the remaining steps, with dates for
    [filing of reply / framing of issues / evidence of each side / arguments];
(b) Direct that no further adjournment be granted except on payment of costs
    under Order XVII Rule 1 and section 35B of the Code of Civil Procedure;
(c) List the evidence on consecutive dates;
(d) Pass any other order this Court thinks fit.

[Place, date]                                     [Name], Applicant in person
[Verification]`)}
  ${note('A schedule, not a speech', `<p>The most useful prayer is (a): a dated schedule. Once a judge has written down "WS by 10 Feb, issues 24 Feb, PW evidence 10 and 11 March", every missed date becomes a breach of a court timetable, not just a request for time.</p>`)}`, k:['HMA trials: endeavour to finish within six months of service (s.21B); appeals within three months.','Interim maintenance under s.24 HMA and s.144 BNSS: within sixty days; DV cases: sixty days from the first hearing.','Cite the limit with your dates in an expedite application, and ask for a dated schedule.']},

 {id:'adjourn', t:'Stopping adjournments and closing her rights', m:10, b:`
  <p class="lead">The civil procedure rules allow the court to refuse adjournments, impose costs, and close a party's right to take a step she keeps postponing. Family courts follow civil procedure for these purposes (${A('fca','s.10 FCA')}). Most self-represented husbands never ask, so the other side never pays a price for delay.</p>
  <h3>The ladder: ask for each step in order</h3>
  ${flow([
   ['1. Object and get it recorded','"Respondent is present and ready. I oppose the adjournment. Kindly record my objection." Never stay silent. Silence reads as consent.'],
   ['2. Last opportunity','"If time is granted, kindly mark it as the last opportunity." Once the order sheet says "last opportunity", the next request is much harder to grant.'],
   ['3. Costs','"Kindly grant it only on costs." Order XVII Rule 1(2) allows costs for each adjournment. Section 35B CPC goes further: payment of the costs is a condition for the defaulting party to proceed further. Ask that the costs be paid to you before the next step.'],
   ['4. Close the right','After a last opportunity has passed: "Her right to file the written statement / lead evidence / cross-examine stands forfeited. Kindly close it and proceed."'],
   ['5. Dismissal or ex parte','If she is the petitioner and does not appear: ask that her petition be dismissed for default (Order IX Rule 8 CPC). If she is the respondent and does not appear: ask that she be set ex parte and the case proceed. See <a href="#m/interim/restore">Absence and ex parte orders</a> for the risks of restoration.']])}
  <h3>What to say: short scripts</h3>
  ${tbl(['Her side says','You say'],[
   ['"Counsel is busy in another court."','"Your Honour, this is the [fourth] adjournment on this ground. I am present from [city]. I request a passover to later today, or the last opportunity with costs."'],
   ['"Settlement talks are going on."','"There are no talks at present. The last communication was on [date]. I am open to mediation, but I request that the case proceed in parallel and not be adjourned on this ground."'],
   ['"The petitioner is unwell."','"I have no objection to genuine illness, but I request a medical certificate on record by the next date and that the next date be short."'],
   ['"Documents are being collected."','"The pleading was due on [date]. I request the last opportunity with costs and that the right be closed if not filed."'],
   ['"We want to file an application first."','"An application can be filed without adjourning the stage fixed for today. I request that today\'s stage proceed."']])}
  <h3>Costs: realistic expectations</h3>
  <ul>
   <li>Adjournment costs in family courts are usually modest: a few hundred to a few thousand rupees. The money is not the point. A costs order is a record of fault, and it makes the next adjournment visibly expensive.</li>
   <li>Compensatory costs for false or vexatious claims under <strong>s.35A CPC</strong> are capped at a small amount. Ask for them at the end of the case, with a list of the false claims and how they were disproved.</li>
   <li>Ask for actual costs in your final arguments: travel, lost leave, document costs. Keep receipts in your case file from day one.</li>
   <li>The Supreme Court has repeatedly told trial courts to grant adjournments sparingly and impose real costs (for example, <strong>Salem Advocate Bar Association v Union of India (2005)</strong>). Quote it when costs are refused.</li>
  </ul>
  ${tpl('tpl-closeright',`APPLICATION TO CLOSE THE [PETITIONER'S/RESPONDENT'S] RIGHT TO
[FILE WRITTEN STATEMENT / LEAD EVIDENCE / CROSS-EXAMINE]

1. On [date] this Court granted the [opposite party] time to [step].
2. Further time was granted on [dates]. On [date] the Court recorded it as
   the last opportunity [with costs of Rs __, which remain unpaid].
3. The step has still not been taken. The applicant has been present and
   ready on every date.
4. Under Order XVII Rule 1 CPC no party is to receive more than three
   adjournments during the hearing, and under section 35B CPC payment of
   costs for delay is a condition for further prosecution or defence.

PRAYER: Close the [opposite party's] right to [step] and proceed to the
next stage; award costs for the adjourned dates.`)}
  ${warn('Do not overplay it', `<p>Courts protect genuine hardship, especially for a wife with young children or without means. Ask for "last opportunity" and costs early, but ask for closure only after a recorded last opportunity has passed. A judge who thinks you are being harsh will reopen the right on her application, and you will have lost goodwill.</p>`)}`, k:['Always object and get your readiness recorded; silence reads as consent.','Ask for last opportunity, then costs, then closure of the right, in that order.','Order XVII Rule 1 CPC limits a party to three adjournments; s.35B makes costs a condition to proceed.']},

 {id:'collapse', t:'Collapsing many cases into fewer', m:10, b:`
  <p class="lead">A husband facing divorce, maintenance, DV and criminal cases in different courts can attend 80 to 150 hearings in a few years. Fewer cases, fewer courts and fewer appearances is the single biggest time saving available to you. Here are the lawful ways to get there.</p>
  ${tbl(['Move','What it achieves','How'],[
   ['Counter-claim instead of a new case','Your divorce claim is heard in her petition: one trial, one set of evidence',A('hma','s.23A HMA')+': in her petition for divorce, judicial separation or restitution, you can seek relief on your own grounds in your written statement.'],
   ['Convert a contested divorce to mutual consent','Saves the whole trial','Once you agree terms, file a joint application in the pending case. Most family courts allow conversion to a s.13B petition. The one-year separation can include the time you have lived apart during the case.'],
   ['One maintenance figure, not three','Stops duplicate claims under s.24 HMA, s.144 BNSS and s.20 DV Act','Disclose every other proceeding and ask each court to adjust or set off what is already ordered (<strong>Rajnesh v Neha (2020)</strong>). She must disclose earlier claims too. Insist on it.'],
   ['DV reliefs inside the divorce case','One court instead of two',A('dv','s.26 DV Act')+' lets DV reliefs be sought in any pending civil or family court proceeding. You cannot force her to do so, but you can propose it at mediation or ask the court to hear connected applications together. Some High Courts have transferred DV cases to the family court on application; ask a lawyer whether yours does.'],
   ['Transfer to one place','All cases in one city','Civil and family cases: '+A('cpc','s.24 CPC')+' (High Court or district court within a State), '+A('cpc','s.25 CPC')+' (Supreme Court, between States). Criminal: '+A('bnss','ss.446 to 448 BNSS')+'. Courts weigh the wife\'s convenience heavily, so propose your city only if you have a strong reason, or offer to travel to hers in exchange for having every case there.'],
   ['Video appearance','Fewer journeys for routine dates','Apply for exemption and video appearance for formal dates (<a href="#m/interim/exempt">Exemption and video hearings</a>). Reserve personal attendance for evidence and arguments.'],
   ['Drop the relatives from the criminal case','Fewer accused, fewer bail and attendance problems, a shorter trial','A quashing petition for parents and siblings named with only general, omnibus allegations (<strong>Kahkashan Kausar v State of Bihar (2022)</strong>; <strong>Preeti Gupta v State of Jharkhand (2010)</strong>). Courts are much more willing to quash for distant relatives than for the husband.'],
   ['Mediation that covers everything','Every case closes on one date','Ask the mediator to put every case number on the table. A Supreme Court transfer petition is often referred to Supreme Court mediation, where a settlement can end every case at once (see <a href="#m/fast/exits">The fastest exits</a>).']])}
  ${note('Turn her transfer petition into an opportunity', `<p>If she files a transfer petition in the Supreme Court, you will often be sent to its mediation centre. A settlement there can be recorded, the marriage dissolved under Article 142, and the criminal and other cases quashed in one order. Many husbands treat the transfer petition only as a threat. It is also the fastest route to a complete end.</p>`)}
  <h3>Your master list</h3>
  <p>Keep one table with every case: court, number, stage, next date, the next step and who owes it. The <a href="#case">case tracker</a> does this. Bring a printed copy to every court. Judges respond well to a party who can say in one sentence where every connected case stands.</p>`, k:['Counter-claim under s.23A HMA instead of filing a second case.','Convert a contested divorce to mutual consent once terms are agreed.','Get relatives out of the criminal case early; use video for formal dates; settle all cases together.']},

 {id:'exits', t:'The fastest exits, with realistic timelines', m:10, b:`
  <p class="lead">Every matrimonial dispute ends one of four ways: a judgment after trial, withdrawal, rejection or quashing at an early stage, or settlement. The first takes years; the others can take weeks to months. Know each exit, what it needs, and how long it really takes.</p>
  ${tbl(['Exit','What it needs','Realistic time'],[
   ['Mutual consent divorce with the six-month wait waived','Separated at least 18 months before the first motion counts the one-year statutory period plus six months; all issues settled (alimony, children, property, every case); mediation attempts over. <strong>Amardeep Singh v Harveen Kaur (2017)</strong>: the wait under '+A('hma','s.13B(2)')+' is not mandatory and the family court can waive it. The waiver application can be filed after the first motion.','Weeks to 2 months'],
   ['Mutual consent divorce without waiver','One year of separation; first motion; six months; second motion within 18 months of the first','7 to 9 months'],
   ['Article 142 divorce in the Supreme Court','A proceeding already before the Supreme Court (often a transfer petition or appeal). The Court can dissolve a marriage for irretrievable breakdown and quash connected cases (<strong>Shilpa Sailesh v Varun Sreenivasan (2023)</strong>). In practice it is used mostly when both sides agree.','On the day of settlement, once the matter is listed'],
   ['Quashing the criminal case on settlement','A settlement and her affidavit of no objection. The High Court can quash even non-compoundable matrimonial offences such as s.85 BNS (498A IPC) on settlement (<strong>B.S. Joshi v State of Haryana (2003)</strong>; <strong>Gian Singh v State of Punjab (2012)</strong>) under '+A('bnss','s.528 BNSS')+'.','2 to 6 months after filing'],
   ['Quashing on merits','The FIR or charge sheet, read as it stands, does not make out an offence against you; or the allegations are vague and omnibus. Strongest for relatives.','6 months to 2 years'],
   ['Rejection at the threshold','A legal bar clear from her petition alone: no jurisdiction, time-barred, no cause of action (<a href="#m/interim/o711">Order VII Rule 11 CPC</a>).','A few months'],
   ['Lok Adalat','Both sides agree. The award is final and cannot be appealed.','One sitting'],
   ['Withdrawal by her','Usually only after settlement. Tie each withdrawal to a payment instalment (<a href="#m/settle/mou">MoU</a>).','One or two dates'],
   ['Judgment after trial','Pleadings, issues, evidence of both sides, arguments','2 to 5 years in most courts']])}
  <h3>The fast-settlement sequence that works most often</h3>
  ${flow([
   ['Agree every term in writing','Alimony figure and instalments, custody and access, stridhan and articles, every case number, who withdraws what and when.'],
   ['File the first motion with a waiver application','Attach the MoU. Show the separation period and the failed mediation. Ask for the second motion to be heard early.'],
   ['First instalment on the first motion','A small part, so neither side bears all the risk.'],
   ['Quashing petition filed together','Her affidavit supporting quashing is filed in the High Court. The High Court often lists settled matrimonial quashings quickly.'],
   ['Main instalment on the decree and the quashing','The largest payment only when the divorce decree is passed and the criminal case is quashed. DV and maintenance cases withdrawn the same day.']])}
  ${warn('Waiver is discretion, not a right', `<p>The family court will refuse the waiver if any issue is still open, if the separation period is not met, or if it suspects either side is being pressured. File the waiver application with the MoU attached, show that every case is covered, and be ready to explain why waiting serves no purpose.</p>`)}`, k:['Mutual consent with a waiver of the six-month wait can end a marriage in weeks (Amardeep Singh, 2017).','The High Court can quash a settled 498A case under s.528 BNSS.','Tie the largest payment to the decree and the quashing, not to signing.']},

 {id:'leverage', t:'Lawful pressure points that bring the other side to settle', m:13, b:`
  <p class="lead">Settlement happens when continuing the case looks worse to both sides than ending it. You cannot threaten, and you must not file false cases. But there are lawful, legitimate steps that change the other side's calculation, because they expose weak claims or make delay costly. Use them because they are true and useful to your case, not as bluffs.</p>
  ${tbl(['Lever','Why it moves the other side','When it works','Risk'],[
   ['Full, early Rajnesh disclosure from you, and a demand for hers','Her maintenance claim depends on showing she has no income. A sworn disclosure with documents is often the moment an inflated claim falls.','Always. Do it first and do it completely.','None, if yours is honest.'],
   ['Summons for her income documents','Bank statements, employer records, ITRs and property records produced by the institution itself, not by her','When you have specific grounds: a past employer, a professional degree, deposits in her account. Civil: '+A('cpc','Order XVI and Order XI CPC')+'. Maintenance and criminal: '+A('bnss','s.94 BNSS')+' (old s.91 CrPC).','A fishing request with no basis will be refused.'],
   ['Application for prosecution for false evidence','A sworn false statement on affidavit is an offence ('+A('bns','s.229 BNS')+', old s.193 IPC). The court can direct a complaint under '+A('bnss','s.379 BNSS')+' (old s.340 CrPC).','Only with documentary proof of a specific, material falsehood: for example, she swore she has no income and you have her payslips. Courts reserve it for clear cases.','Filed without hard proof, it looks vindictive and fails.'],
   ['Prompt custody or access application','Children make the longest cases. A clear, child-focused access order early often makes both sides more practical.','When access has been denied. File within weeks, not months.','None, if it is child-focused and not used to punish.'],
   ['Contempt or execution for breach of orders','Shows that orders in your favour will be enforced','After repeated, documented breach of an access order or undertaking (<a href="#m/settle/contempt">Contempt</a>).','For a single, minor breach it looks petty.'],
   ['Quashing petition for your family','Puts the criminal case before the High Court early; the High Court often refers matters to mediation','When the allegations against relatives are vague or omnibus.','Costs a lawyer. Do not draft High Court criminal petitions alone.'],
   ['Discharge application in the criminal case','A real chance that some or all accused are discharged before trial','At the charge stage, when the charge sheet does not support the offence.','Needs a lawyer.'],
   ['Your own divorce ground built on her conduct','False criminal complaints and public humiliation can be mental cruelty (<strong>K. Srinivas Rao v D.A. Deepa (2013)</strong>). After an acquittal or quashing, it is a strong divorce ground.','Once the complaint is shown to be false or is closed.','Only when the facts genuinely support it.'],
   ['Defamation complaint for public false allegations','Public, specific, false posts or messages to your employer or community','When posts are public, specific and false, and you have preserved them ('+A('bns','s.356 BNS')+').','Turns down the temperature only if it is plainly justified; otherwise it inflames.'],
   ['Restitution of conjugal rights (s.9 HMA)','Puts on record that you were willing to live together; relevant to whether she left "without sufficient reason" in maintenance','Only if you genuinely want her back and would accept her return.','If you file it as a tactic and then refuse her return, it backfires badly.'],
   ['A written, reasonable settlement offer','Shows the court and the mediator that you want to end it on fair terms','Early, once you know your numbers (<a href="#m/settle/mediation">Mediation</a>).','Do not open at your best figure.'],
   ['Steady, visible readiness','A husband who is ready on every date and never misses a payment shows that delay will not wear him down','Always.','None.']])}
  ${note('Malicious prosecution comes later', `<p>If a criminal case ends in a clear acquittal and was brought without reasonable cause and with malice, a civil suit for damages for malicious prosecution is possible. It is slow, and it is a remedy after the fact, not leverage during the case. Do not mention it as a threat.</p>`)}
  ${warn('Leverage is not threats', `<p>Never say or write "withdraw the case or I will file X." That can be read as criminal intimidation (${A('bns','s.351 BNS')}) or witness intimidation, and can cost you anticipatory bail. File what is justified, when it is justified, and let the filing speak. Make settlement offers through the mediator or in a polite written proposal.</p>`)}`, k:['Leverage comes from exposing weak claims: full disclosure, income summons, and proof of false statements.','Use only steps you would take anyway on the merits; never as bluffs or threats.','False-evidence prosecution needs hard documentary proof of a specific lie.']},

 {id:'backfire', t:'Tricks that backfire, and what to do instead', m:9, b:`
  <p class="lead">Husbands share "loopholes" with each other in waiting rooms and online groups. Most of them make the case longer and more expensive, and some create new criminal cases. This is what courts actually do when they see them.</p>
  ${tbl(['The "trick"','What actually happens','The lawful alternative'],[
   ['Quit your job or show a lower salary','Courts impute income based on your qualifications and past earnings. An able-bodied husband is expected to earn (<strong>Shamima Farooqui v Shahid Khan (2015)</strong>). Concealment invites an adverse inference and a higher order.','Disclose truthfully, prove real liabilities (EMIs, dependent parents), and apply to change the amount if your income genuinely falls.'],
   ['Move assets or salary into a parent\'s name','Courts look at the pattern and timing. A transfer after the dispute began looks like concealment, and a sham transfer can be set aside.','Keep assets where they are. Document loans and liabilities that existed before the dispute.'],
   ['Stop paying maintenance to force a settlement','Recovery warrants, attachment, and imprisonment of up to one month for each month unpaid ('+A('bnss','s.144(3) BNSS')+'). Some courts strike off the defence of a party who does not pay interim maintenance.','Pay, keep proof, and challenge the order by revision or appeal, or apply for a reduction.'],
   ['Avoid service or refuse summons','Deemed service is recorded and the case proceeds ex parte without you. In criminal cases, warrants follow.','Accept service, appear, and ask for time properly if you need it.'],
   ['Skip hearings so the case drags','Ex parte orders against you; non-bailable warrants in criminal cases; bail can be cancelled.','Seek exemption and video appearance in advance.'],
   ['File a counter criminal case on invented facts','A false complaint is itself an offence ('+A('bns','s.248 BNS')+', old s.211 IPC). It destroys your credibility in every other case.','File only on true, provable facts, with evidence attached.'],
   ['Pressure her or her family to withdraw','Criminal intimidation, witness tampering, cancellation of your bail, and a protection order against you.','All contact about the case through lawyers, the mediator or the court.'],
   ['Secretly record her in private, or read her email and phone','Possible offences under the IT Act and privacy law, and the material may be excluded or turn the court against you.','Preserve what you lawfully receive: messages sent to you, calls you are part of (check local law), public posts.'],
   ['Leave India to escape the cases','Look-out circulars, passport impounding, and ex parte decrees. Getting back in becomes a criminal problem.','Seek permission to travel; offer undertakings to return; ask for video appearance.'],
   ['Post your side on social media','Contempt risk, defamation, and material for her case. Judges notice.','Say nothing publicly while cases are pending.']])}
  ${note('The real shortcut', `<p>Being honest, early, ready and calm on every date is the closest thing to a loophole that exists. It is what makes judges grant your costs, close her rights, waive waiting periods, and quash cases on settlement.</p>`)}`, k:['Hiding income or quitting work leads to imputed income and higher orders.','Not paying maintenance means warrants and up to a month in jail per month unpaid.','Never threaten, retaliate with false cases, or evade the court.']},

 {id:'speed', t:'Speed scenarios: what to do when the case stalls', m:12, b:'__SCEN:speed__', k:['Every stall has a specific application or request.','Build the record first, then ask the trial court, then the High Court.','Use statutory time limits and the order sheet as your evidence.']},

 {id:'hc', t:'Getting a time-bound direction from the High Court', m:8, b:`
  <p class="lead">When the trial court cannot move your case despite your efforts, the High Court can direct it to decide within a fixed period. These directions are routine for long-pending matters. Trial courts treat them as priorities, because they must report compliance.</p>
  <h3>When it is worth filing</h3>
  <ul>
   <li>The case has been pending well beyond the statutory period (for example, an interim maintenance application pending for a year against a sixty-day limit, or a divorce petition pending for three years against a six-month endeavour).</li>
   <li>You filed an expedite application in the trial court and the delay continued.</li>
   <li>The order sheets show that you were ready and the delay was caused by the other side or by the court's diary, not by you.</li>
  </ul>
  ${flow([
   ['Collect the record','Certified copies of the petition, the expedite application and every order sheet. A one-page date chart: date, what happened, who sought time.'],
   ['Choose the petition','A petition under Article 227 of the Constitution (supervisory jurisdiction over subordinate courts), or under '+A('bnss','s.528 BNSS')+' for a criminal or maintenance matter in a Magistrate\'s court. Many High Courts list such petitions in a "directions" category.'],
   ['Ask for one thing','A direction to decide the case or application within a fixed time, for example three or six months, without unnecessary adjournments. Do not argue the merits.'],
   ['Notice and listing','Such petitions are often disposed of at the first or second hearing, sometimes without notice to the other side.'],
   ['Give the order to the trial court','File a copy with a memo at the next date and ask for a schedule that fits the deadline.']])}
  ${tpl('tpl-hc227',`IN THE HIGH COURT OF [STATE] AT [SEAT]
PETITION UNDER ARTICLE 227 OF THE CONSTITUTION OF INDIA
[Your name] ... Petitioner
             versus
[Her name] ... Respondent

1. The petitioner is the [respondent] in [case type and number] pending
   before the [court], filed on [date] and served on [date].
2. Section [21B / 24 proviso] of the Hindu Marriage Act, 1955 [or section
   144 BNSS / section 12(5) DV Act] contemplates disposal within [period].
   The matter has been pending for [__] months over [__] hearings.
3. The petitioner has been ready on every date. Of the [__] adjournments,
   [__] were at the instance of the respondent (Annexure P-3, date chart).
4. The petitioner applied for expeditious disposal on [date] (Annexure P-4).
   The delay has continued.
5. The petitioner does not seek any finding on the merits.

PRAYER: Direct the [court] to decide [case/application] within [three/six]
months from receipt of a copy of this order, without granting unnecessary
adjournments to either party.`)}
  ${note('Use a lawyer for the filing if you can', `<p>High Court filing formats, court fees and listing practice differ in each State. A lawyer, or the High Court Legal Services Committee, can file a simple directions petition at low cost. The record you have built (order sheets and a date chart) is what makes it succeed.</p>`)}`, k:['High Courts routinely direct trial courts to decide long-pending matters within a fixed time.','Try an expedite application in the trial court first, and build the date chart.','Ask only for a time limit, not for anything on the merits.']}

], quiz:[
 {q:'Within what period does s.21B HMA ask courts to endeavour to conclude a divorce trial?', o:['Six months from service of notice','Two years from filing','No time limit exists'], a:0, w:'s.21B(2) HMA: an endeavour to conclude within six months of service on the respondent; appeals within three months.'},
 {q:'Her lawyer seeks a fourth adjournment to file the written statement. What do you ask for first?', o:['Nothing; adjournments are routine','That your objection be recorded and time be granted only as a last opportunity with costs','That her petition be dismissed immediately'], a:1, w:'Climb the ladder: object, last opportunity, costs, then closure of the right.'},
 {q:'Which provision makes payment of delay costs a condition for the defaulting party to proceed?', o:['s.35B CPC','s.13B HMA','s.21 Legal Services Authorities Act'], a:0, w:'s.35B CPC: costs for causing delay must be paid before further prosecution or defence.'},
 {q:'You have been separated for two years and have settled every issue. What can shorten the mutual consent process?', o:['Nothing; the six-month wait is mandatory','A waiver of the six-month wait under Amardeep Singh v Harveen Kaur (2017)','Filing a new contested petition'], a:1, w:'The s.13B(2) waiting period is directory and can be waived when the conditions are met.'},
 {q:'Your income has genuinely fallen. What should you do about the maintenance order?', o:['Stop paying until she agrees to settle','Apply to change the amount, and keep paying meanwhile','Transfer your salary account to your father'], a:1, w:'Non-payment leads to warrants and jail; apply under s.146 BNSS or the relevant provision for a change.'},
 {q:'When should you apply for prosecution for false evidence on her affidavit?', o:['In every case, to pressure her','Only with documentary proof of a specific, material falsehood','Never; it is not allowed'], a:1, w:'s.379 BNSS applications succeed only on clear proof; without it they look vindictive.'},
 {q:'What is the most useful prayer in an application for expeditious disposal?', o:['A long account of her conduct','A dated schedule for the remaining steps','A request to transfer the judge'], a:1, w:'A written schedule turns every missed date into a breach of a court timetable.'}
]});

/* Scenario cards for the 'speed' lesson. SCEN is defined in 08-scenarios.js. */
SCEN.speed = [
 {s:'Her side has taken four adjournments to file the written statement or reply',
  why:`Order XVII Rule 1 CPC limits a party to three adjournments during the hearing, and Order VIII Rule 1 sets 30 days, extendable up to 90, for the written statement. Family courts usually allow some latitude, but not indefinitely.`,
  do:[`Object on the record and ask that your readiness be recorded.`,`Ask for "last opportunity with costs" this time.`,`On the next default, file an application to close her right to file.`],
  say:`"Your Honour, this is the fourth adjournment for the same step. I request the last opportunity with costs, and that the right stand closed if not filed by the next date."`,
  file:`Application to close the right (template in <a href="#m/fast/adjourn">Stopping adjournments</a>).`,
  avoid:[`Asking for closure before a last opportunity is recorded; it will be reopened on her application.`],
  see:'fast/adjourn'},
 {s:'Her interim maintenance application has been pending for months and you are paying nothing or an ad hoc amount',
  why:`An undecided interim application hurts both sides: she has no certainty, and arrears build up against you if the order is backdated. Both s.24 HMA and s.144 BNSS set sixty days for disposal.`,
  do:[`File your reply and Rajnesh affidavit if you have not done so.`,`Ask for the application to be argued on a fixed date.`,`If it keeps moving, file an expedite application citing the sixty-day limit.`],
  say:`"The interim application has been pending since [date]. My reply and affidavit are on record. I request a date for arguments within two weeks."`,
  file:`Expedite application citing the proviso to s.24 HMA or s.144 BNSS.`,
  avoid:[`Delaying it hoping she will give up. Interim maintenance is usually awarded from the date of the application, so the arrears simply grow.`],
  see:'fast/limits'},
 {s:'She has not filed her Rajnesh assets and liabilities affidavit',
  why:`Rajnesh v Neha (2020) requires both sides to file. Her disclosure is your best material on her income.`,
  do:[`File yours first, complete and with documents.`,`Apply for a direction that she file hers within a fixed time, failing which an adverse inference.`,`Ask that the interim application not be decided until she files.`],
  say:`"My affidavit is on record since [date]. Under Rajnesh v Neha the petitioner must also file. I request a direction to file within two weeks, failing which an adverse inference."`,
  file:`Application for direction to file the affidavit of disclosure.`,
  see:'evidence/income'},
 {s:'Her lawyer keeps saying "settlement talks are going on" to get dates',
  why:`Courts adjourn readily for settlement because it is encouraged. If no real talks are happening, this ground just burns months.`,
  do:[`Tell the court the true position with dates.`,`Offer mediation in parallel, but ask that the case proceed.`,`Ask for a referral to the mediation centre with a deadline for its report.`],
  say:`"There have been no talks since [date]. I am willing to mediate, but I request that the matter proceed in parallel, with the mediation report due by [date]."`,
  avoid:[`Saying you refuse to settle. Courts dislike refusal; propose parallel tracks.`],
  see:'fast/adjourn'},
 {s:'Your divorce or her petition has been pending for three years and is still at pleadings or issues',
  why:`s.21B HMA envisages trial day to day and an endeavour to conclude within six months of service. A three-year delay at the pleadings stage is exactly what expedite applications and High Court directions exist for.`,
  do:[`Make a date chart from the order sheets: date, what happened, who sought time.`,`File an expedite application asking for a dated schedule.`,`If nothing changes within two or three months, file an Article 227 petition for a time-bound direction.`],
  file:`Expedite application, then an Article 227 petition (templates in <a href="#m/fast/limits">Time limits</a> and <a href="#m/fast/hc">High Court directions</a>).`,
  time:`No fixed limit, but file the expedite application now.`,
  see:'fast/hc'},
 {s:'Her witnesses keep not turning up for cross-examination',
  why:`A party who cannot produce her witnesses cannot hold the case hostage. After repeated absence, the court can close her evidence.`,
  do:[`Object on each date and ask for "last opportunity".`,`Ask that her evidence be closed after a recorded last opportunity.`,`If a witness has filed a chief affidavit but will not face cross, ask that the affidavit be disregarded.`],
  say:`"PW-2 has been absent on [three] dates. I request the last opportunity, failing which her evidence be closed and the affidavit of PW-2 be disregarded as untested."`,
  see:'fast/adjourn'},
 {s:'You have cases in three different cities and are travelling every week',
  why:`Each case moves at its own pace, so travel compounds. Video appearance and consolidation are the most practical relief.`,
  do:[`Apply in every court for exemption from personal appearance and video appearance on formal dates.`,`Ask each court to coordinate dates where possible; show the other cases' next dates.`,`Consider a transfer petition, or offering to travel to her city if all cases are brought there.`],
  file:`Exemption application; transfer petition under s.24 or s.25 CPC or ss.446 to 448 BNSS.`,
  see:'fast/collapse'},
 {s:'You have both been separated for over 18 months and want out quickly',
  why:`The six-month wait between the first and second motion can be waived (Amardeep Singh v Harveen Kaur, 2017) when separation, failed mediation and a complete settlement are shown.`,
  do:[`Settle every issue in a written MoU covering every pending case.`,`File the s.13B first motion with a waiver application.`,`File the quashing petition for any criminal case at the same time.`],
  file:`First motion under s.13B HMA with an application to waive the six-month period; quashing petition under s.528 BNSS.`,
  time:`The second motion must be within 18 months of the first motion.`,
  avoid:[`Paying the main amount at the first motion; tie it to the decree and the quashing.`],
  see:'fast/exits'},
 {s:'The criminal case against you and your parents has been stuck for years before charges',
  why:`Criminal cases often wait years before charges are framed. Parents and distant relatives with only general allegations are prime candidates for quashing or discharge.`,
  do:[`Consult a criminal lawyer on a quashing petition for your relatives on the ground of omnibus allegations.`,`At the charge stage, file a discharge application for anyone the charge sheet does not implicate.`,`Seek exemption from personal appearance for elderly parents.`],
  file:`Quashing petition under s.528 BNSS; discharge application at the charge stage; exemption application.`,
  avoid:[`Drafting the High Court quashing petition yourself; use a lawyer or legal aid.`],
  see:'fast/collapse'},
 {s:'The judge has been transferred and the new judge is starting from scratch',
  why:`A new judge must get to know the file. A short, neutral written note of the stage saves weeks.`,
  do:[`At the first date before the new judge, hand up a one-page note: parties, cases, stage, pending applications, next step.`,`Keep it neutral; no arguments on merits.`,`Ask for a short date to continue from the same stage.`],
  say:`"Your Honour, I have prepared a one-page note of the stage for your convenience. The matter is at [stage]; the next step is [step]."`,
  see:'routine/records'}
];
