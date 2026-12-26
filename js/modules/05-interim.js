/* Module 5: interim. Content only; helpers come from js/links.js. Lesson ids are saved in progress: never rename. */
MODS.push({id:'interim', title:'Interim applications', sum:'The applications that shape your life while the main case runs: how to file and argue them, interim maintenance, visitation, injunctions, stays, exemption from appearance, rejection at the threshold, restoration and amendment.', lessons:[

 {id:'ia', t:'How interim applications work', m:10, b:`
  <p class="lead">An interim application (IA) asks the court for an order before the final decision. A main case can take years; interim orders on maintenance, visitation, residence or travel decide what your life looks like in the meantime, and often shape the final result. Learning to file and argue a tight IA is one of the most valuable skills in this course.</p>
  <h3>Anatomy of an IA</h3>
  ${flow([
   ['Heading','Court, case number, parties, then "Application under [provision] read with Section 151 CPC for [relief]". Section 151 is the court\'s inherent power, added as a fallback.'],
   ['Short facts','Only the facts needed for this application, in numbered paragraphs. Refer to the main pleading for background rather than repeating it.'],
   ['Grounds','Why the law gives you this relief now, linked to the test the court must apply (for example, the three tests for an injunction).'],
   ['Prayer','Exactly what order you want, in words the judge can copy into the order: "Direct the respondent to permit the petitioner to meet the minor child every alternate Saturday from 10 am to 6 pm at..."'],
   ['Verification and affidavit','An affidavit swearing to the facts, and copies of documents relied on, each marked.'],
   ['Index and service','An index, page numbers, and proof that a copy was served on the other side.']])}
  <p>See the <a href="#m/drafting/ia">IA and affidavit template</a>.</p>
  <h3>Affidavits: the rules</h3>
  <ul><li>Affidavits must be confined to facts you can prove from your own knowledge, except in interim applications, where statements of belief are allowed if the grounds are stated (${A('cpc','Order XIX Rule 3 CPC')}).</li><li>Say which paragraphs are from your knowledge and which are based on documents or information, and name the source.</li><li>A false affidavit is a serious matter. The court can initiate proceedings for false evidence.</li></ul>
  <h3>Getting it heard</h3>
  ${tbl(['Situation','What to do'],[
   ['Ordinary IA','File in the registry; it is listed with the main case on the next date. Serve a copy in advance.'],
   ['Urgent IA (child about to be taken abroad, property about to be sold)','File with an urgency note stating why it cannot wait. Ask the registry for listing, or mention it before the judge at the start of the day.'],
   ['Ex parte relief (without hearing the other side)','Only for genuine urgency. Under '+A('cpc','Order XXXIX Rule 3')+' the court must record reasons, and you must deliver copies to the other side immediately after the order.'],
   ['The other side files an IA','Ask for a copy, and time to file a reply. File a reply affidavit, para by para, with documents.']])}
  <h3>Arguing an IA in five minutes</h3>
  <ol><li>State what you want in one sentence.</li><li>The two or three key facts, with page numbers.</li><li>The legal test, and how each part is met.</li><li>Why it is urgent or why the balance favours you.</li><li>The exact order you want.</li></ol>
  ${tpl('tpl-iaargue',`"Your Honour, this is my application for interim visitation, at page 42.

I have not seen my daughter, aged 6, since 3 March 2023. My three written requests at pages 47 to 49 were refused.

I am her father and natural guardian. The welfare of the child includes a relationship with both parents. I have been involved in her schooling, as shown by the PTM records at page 51.

I request that the court permit me to meet her every alternate Saturday from 10 am to 6 pm, collecting her from and returning her to the respondent's residence, and video calls on Wednesdays and Sundays from 7 to 7:30 pm."`)}
  ${warn('Common mistakes', `<ul><li>Filing one application asking for ten things. Split them; courts decide focused applications faster.</li><li>Asking for something the court cannot give in that case.</li><li>No prayer, or a vague prayer ("pass suitable orders"). Write the exact order.</li><li>Not serving a copy. The hearing gets adjourned.</li></ul>`)}`, k:['Interim orders can decide practical life for years.','Every IA needs facts, grounds, an exact prayer, an affidavit and proof of service.','Cite the specific provision plus s.151 CPC.','Argue in five minutes: what you want, key facts, the test, urgency, the exact order.']},

 {id:'s24', t:'Interim maintenance and litigation expenses (s.24 HMA)', m:9, b:`
  <p class="lead">In almost every divorce or RCR case, the wife files an application under ${A('hma','s.24 HMA')} for monthly maintenance and litigation expenses while the case runs. It is often heard before anything else and its outcome can last for years. Treat it as a separate small case.</p>
  <h3>The law</h3>
  <ul><li>Either spouse with no independent income sufficient for support and the necessary expenses of the proceeding can claim from the other.</li><li>The court considers both parties' incomes. An application is meant to be decided within 60 days of service of notice.</li><li><strong>Rajnesh v Neha (2020)</strong> applies: both must file the assets and liabilities affidavit; maintenance is normally from the date of application; amounts in other proceedings must be adjusted.</li><li>Litigation expenses are usually a lump sum per stage, or a fixed amount per hearing for travel.</li></ul>
  <h3>Your reply</h3>
  ${flow([
   ['Reply affidavit','Para by para: her stated needs, her stated income, her claims about your income.'],
   ['Rajnesh affidavit','Your disclosure in the prescribed format, with salary slips, Form 16, ITRs and bank statements.'],
   ['Her income','Evidence of her qualifications, employment, assets.'],
   ['Overlap','Copies of any s.144 BNSS or DV Act maintenance orders, with a request for adjustment.'],
   ['A proposal','Courts appreciate a reasonable figure from you, with reasons. Proposing nothing leaves the court to accept her figure.']])}
  ${note('Litigation expenses', `<p>If she lives in another city, expect an order for travel expenses per hearing. You can ask that it be paid only for dates she actually attends, and that it be adjusted if hearings are by video conference.</p>`)}
  ${warn('Non-payment', `<p>Unpaid interim maintenance is recovered like a decree, through attachment of your salary or accounts. Some courts have refused to hear a husband's case, or struck off his defence, until arrears are paid. If you cannot pay, apply for modification with proof; do not stop paying.</p>`)}
  <p>A husband with no or low income can also claim under s.24 against an earning wife, with the same evidence.</p>`, k:['s.24 HMA covers monthly maintenance and litigation expenses during the case.','File your Rajnesh affidavit and a reasoned proposal.','Seek adjustment of other maintenance orders.','Never stop paying; apply to modify instead.']},

 {id:'access', t:'Interim custody and visitation applications', m:8, b:`
  <p class="lead">An interim visitation order is often the single most important order a separated father can get. Without it, months pass without contact and the child grows distant, which then affects the final custody decision.</p>
  <h3>Where to file</h3>
  <ul><li>In a pending HMA case: ${A('hma','s.26 HMA')}.</li><li>In a guardianship case: ${A('gwa','s.12 GWA')} (interim orders for custody and protection of the minor).</li><li>In a DV case: ${A('dv','s.21 DV Act')}.</li></ul>
  <h3>What to ask for</h3>
  ${tbl(['Element','Example wording'],[
   ['Regular visits','Every alternate Saturday 10 am to 6 pm; overnight from Saturday 10 am to Sunday 6 pm once the child is comfortable.'],
   ['Weekday contact','Video calls every Wednesday and Sunday, 7 to 7:30 pm.'],
   ['Holidays','Half of the summer and winter holidays, alternating years for the first half.'],
   ['Special days','Birthdays shared by time; festivals alternated each year; the father\'s birthday and Father\'s Day with the father.'],
   ['Handover','Collection from and return to her residence, or a neutral place such as the court\'s child-friendly centre.'],
   ['Information','Copies of report cards and medical records; permission to attend PTMs and school events.'],
   ['Travel','Neither parent to take the child outside the city or country without written consent or court permission.']])}
  ${flow([['Show your requests','Copies of your written requests and her refusals.'],['Show involvement','School and medical records, photos, messages with teachers.'],['Show readiness','Where you live, where the child will be, who else is there.'],['Start small if needed','If the child is very young or has not seen you for a long time, propose supervised or shorter visits that build up.']])}
  ${warn('After you get the order', `<ul><li>Attend every visit on time. Missed visits are used against you.</li><li>Keep a log of every visit, delay and denial.</li><li>Never discuss the case with the child.</li></ul>`)}`, k:['Apply for interim visitation early; delay weakens your bond and your case.','Ask for a specific, detailed schedule including video calls and holidays.','Attend every visit and keep a log.']},

 {id:'inj', t:'Injunctions (Order XXXIX CPC)', m:8, b:`
  <p class="lead">An injunction is an order restraining a person from doing something, or directing them to do something. In matrimonial cases husbands use them to stop a child being taken abroad, to protect property, and to stop harassment or defamatory publicity.</p>
  <h3>The three tests</h3>
  <p>Under ${A('cpc','Order XXXIX Rules 1 and 2 CPC')} you must show all three (<strong>Dalpat Kumar v Prahlad Singh, 1992</strong>):</p>
  <ul><li><strong>Prima facie case</strong>: a serious question to be tried, not proof of your whole case.</li><li><strong>Balance of convenience</strong>: refusing the order would cause you more harm than granting it would cause her.</li><li><strong>Irreparable injury</strong>: harm that cannot be adequately made good by money later.</li></ul>
  <h3>Common applications by husbands</h3>
  ${tbl(['Relief sought','What you need to show'],[
   ['Restrain removal of the child from the jurisdiction or from India; deposit of the child\'s passport','Specific evidence of a plan to leave (tickets, visa application, messages), and that removal would defeat the custody case.'],
   ['Restrain sale or transfer of jointly owned property','Your share or interest in the property, and evidence of a planned sale.'],
   ['Restrain defamatory publications or posts','The posts, why they are false and damaging, and that matrimonial proceedings are meant to be private (HMA s.22).'],
   ['Restrain her from entering your separate house','Only where the DV Act does not give her a residence right there. Take advice: the DV Act can override this.']])}
  <h3>Ex parte and ad interim injunctions</h3>
  <p>In urgent cases the court can grant an injunction before hearing the other side (Order XXXIX Rule 3), but must record reasons. You must then immediately send her a copy of the application, affidavit and documents. Ad interim orders are temporary, until the next date.</p>
  ${warn('If an injunction is against you', `<p>Disobeying an injunction can lead to attachment of property and civil imprisonment of up to three months (Order XXXIX Rule 2A). Comply, and apply to vacate or modify it, or appeal.</p>`)}
  <p>An appeal lies against an order granting or refusing an injunction (Order XLIII Rule 1(r) CPC).</p>`, k:['Prima facie case, balance of convenience, irreparable injury.','Useful against child removal, property sale and defamatory publicity.','Disobeying an injunction can mean attachment and civil prison.']},

 {id:'stay', t:'Stay applications', m:7, b:`
  <p class="lead">A stay pauses a case or an order. Stays are often needed when two cases overlap, when you challenge an order in a higher court, or when a transfer petition is pending.</p>
  ${tbl(['Situation','Stay you can ask for','Where'],[
   ['Two cases between you raise the same matter, one filed earlier','Stay of the later case ('+A('cpc','s.10 CPC')+')','The court hearing the later case'],
   ['You have appealed or filed revision against an order','Stay of the order pending appeal (Order XLI Rule 5 CPC for civil appeals)','The appeal or revision court'],
   ['A transfer petition is pending','Stay of the case sought to be transferred','The court hearing the transfer petition'],
   ['Quashing petition pending','Stay of arrest or of trial','The High Court'],
   ['Maintenance order challenged','Stay, usually conditional on paying part of the amount','The revision or appeal court']])}
  <h3>What makes a stay application succeed</h3>
  <ul><li>A genuine, arguable challenge, not a delaying tactic.</li><li>Harm you will suffer if the order is enforced before the challenge is decided.</li><li>An offer of conditions: depositing part of the money, continuing interim maintenance, undertakings.</li></ul>
  ${warn('Filing is not a stay', `<p>Filing an appeal or revision does not by itself stop an order operating. Until a stay is granted, comply with the order.</p>`)}`, k:['A stay must be asked for; filing an appeal does not stay an order.','s.10 CPC stays a later case on the same matter.','Offer conditions such as part-deposit to improve your chances.']},

 {id:'exempt', t:'Exemption from personal appearance and video hearings', m:7, b:`
  <p class="lead">Multiple cases in different cities can make it impossible to attend every date. The law allows exemption from personal appearance and appearance by video conference in many situations, if you ask properly.</p>
  <h3>Criminal cases</h3>
  <ul><li>At the summons stage, the Magistrate can dispense with your personal attendance and allow you to appear through a lawyer (${A('bnss','s.228 BNSS')}, old s.205 CrPC).</li><li>During the trial, the court can proceed in your absence on dates when your presence is not necessary, if a lawyer represents you (${A('bnss','s.355 BNSS')}, old s.317 CrPC).</li><li>BNSS also allows many proceedings to be held electronically.</li><li>You must still attend on key dates: charge, your statement as accused, and judgment, unless the court allows otherwise.</li></ul>
  <h3>Family court cases</h3>
  <ul><li>Personal presence is usually required for counselling, mediation and your own evidence.</li><li>For routine dates, ask the court to permit appearance by video conference, which many family courts now allow.</li><li>Lawyers appear in family courts only with the court's permission (${A('fca','FCA s.13')}), though courts usually allow it.</li></ul>
  ${tpl('tpl-exempt',`APPLICATION FOR EXEMPTION FROM PERSONAL APPEARANCE FOR TODAY'S DATE

1. The applicant is the [respondent / accused] in this case and has appeared on all previous dates, namely [dates].
2. Today the applicant is unable to appear because [reason, e.g. he is required to appear in Case No. ___ before the Family Court, Pune, on the same date / he is unwell, medical certificate attached].
3. Today's date is fixed for [purpose]. The applicant's personal presence is not necessary for this purpose. [His lawyer / authorised representative] is present.
4. The applicant undertakes to appear on the next date and whenever directed.

PRAYER: Exempt the applicant from personal appearance for today.`)}
  ${warn('Do not overuse exemption', `<p>Repeated exemptions, especially without proof, irritate courts and can lead to warrants in criminal cases. Attend whenever you can, and keep proof of every reason you give.</p>`)}`, k:['Criminal courts can exempt personal appearance (s.228 and s.355 BNSS).','Ask for video appearance on routine family court dates.','Attend in person for key dates and your own evidence.']},

 {id:'o711', t:'Rejecting a petition at the threshold (Order VII Rule 11)', m:7, b:`
  <p class="lead">Some petitions should never go to trial. Under ${A('cpc','Order VII Rule 11 CPC')} the court must reject a plaint or petition that, on its own face, has a fatal defect. It is a powerful tool, but only for clear legal bars, not disputed facts.</p>
  <h3>The grounds</h3>
  <ul><li>It does not disclose a cause of action.</li><li>It is undervalued or insufficiently stamped and not corrected within the time given.</li><li>It appears from the statements in the petition itself to be barred by law.</li><li>It is not filed in duplicate, or a mandatory requirement is not complied with.</li></ul>
  <h3>The rule the court applies</h3>
  <p>The court looks only at the petition and the documents filed with it, assuming them to be true; your defence is not considered (<strong>Saleem Bhai v State of Maharashtra, 2003</strong>). But the court reads the petition meaningfully, not formally: clever drafting that creates an illusion of a cause of action can still be rejected (<strong>Dahiben v Arvindbhai Kalyanji Bhanusali, 2020</strong>).</p>
  ${tbl(['Matrimonial example','Why it may be rejected'],[
   ['Divorce petition filed within one year of marriage with no leave','Barred by HMA s.14.'],
   ['Desertion petition where the petition itself shows less than two years of separation','No cause of action on that ground.'],
   ['Mutual consent petition where the petition shows less than one year of separate living','Barred by s.13B(1).'],
   ['A second petition on the same facts already decided','Barred by res judicata (if apparent from the petition).']])}
  <h3>Return of the plaint for wrong jurisdiction</h3>
  <p>If the court lacks territorial jurisdiction, the usual remedy is return of the petition to be filed in the right court (Order VII Rule 10), not rejection.</p>
  ${note('Strategy', `<p>File an Order VII Rule 11 application only when the bar is clear from her petition itself. A weak application wastes months and costs. If the point depends on facts you will have to prove, raise it as a preliminary objection in your written statement instead.</p>`)}`, k:['Judged on the petition and its documents alone.','Use it for clear legal bars, like the one-year rule, not disputed facts.','Wrong territorial jurisdiction usually leads to return, not rejection.']},

 {id:'restore', t:'Absence, ex parte orders and condonation of delay', m:9, b:`
  <p class="lead">Missing a date can lead to your case being dismissed, or to an order or decree passed without you. Most of these can be undone if you act quickly and explain honestly with proof.</p>
  ${tbl(['Situation','Remedy','Time limit'],[
   ['Your petition dismissed because you were absent','Restoration under '+A('cpc','Order IX Rule 9 CPC'),'30 days from dismissal ('+A('lim','Limitation Act')+' Art. 122)'],
   ['Case proceeding ex parte against you, decree not yet passed','Application to set aside the ex parte proceeding and join (Order IX Rule 7), showing good cause','As soon as possible; you join from the stage the case has reached'],
   ['Decree passed ex parte against you','Set aside under '+A('cpc','Order IX Rule 13 CPC')+': you were not duly served, or sufficient cause prevented you from appearing','30 days from the decree, or from when you knew of it if summons was not duly served (Art. 123)'],
   ['Order passed in your absence in a criminal or s.144 BNSS case','Application to recall or set aside the order, explaining your absence','As soon as possible; an ex parte s.144 order can be set aside for good cause on an application made within three months'],
   ['You missed a deadline to appeal or apply','Condonation of delay under '+A('lim','s.5 Limitation Act'),'Filed with the late appeal or application']])}
  <h3>Order IX Rule 13 in detail</h3>
  <ul><li>Get the full file: the summons, the process server's report, any newspaper publication, the order sheet.</li><li>Look for defects in service: wrong address, someone else signed, "refused" endorsed without witnesses, substituted service without proper attempts.</li><li>A decree will not be set aside merely for an irregularity in service if you had notice of the date and enough time to appear.</li><li>You can also file a regular appeal against the ex parte decree on its merits. Choose the right route, or both, with advice.</li></ul>
  <h3>Writing a delay explanation that works</h3>
  ${flow([['Start date','The date the time limit began (the order, or when you learned of it).'],['Each period','Each stretch of time and what you were doing: "16 to 30 June: hospitalised (discharge summary, Annexure 2)."'],['No gaps','Account for every day. Unexplained gaps are what courts refuse.'],['Good faith','Show you acted promptly once the obstacle ended.']])}
  ${note('How courts approach delay', `<p>Courts generally take a liberal view of short, honest, documented delay, especially where refusing would shut out a decision on merits. Long, unexplained delay or a pattern of negligence is usually fatal. The time taken to obtain a certified copy of the order is excluded when counting (s.12 Limitation Act).</p>`)}`, k:['Restoration and ex parte set-aside: 30 days.','Check service defects carefully for Order IX Rule 13.','Explain every day of delay with proof.','Time taken to get a certified copy is excluded.']},

 {id:'amend', t:'Amending your pleadings', m:6, b:`
  <p class="lead">New facts come up as a case goes on: a fresh incident, a document you found, a criminal case that ended in acquittal. Under ${A('cpc','Order VI Rule 17 CPC')} you can ask to amend your petition or written statement to include them.</p>
  <h3>The test</h3>
  <ul><li>The amendment must be necessary to decide the real questions in controversy.</li><li>Before trial begins, courts allow amendments liberally.</li><li>After trial begins, you must show that despite due diligence you could not have raised the matter earlier (proviso to Order VI Rule 17).</li><li>Courts are reluctant to allow amendments that change the nature of the case entirely, or that would take away a right the other side has acquired, such as a defence of limitation (<strong>Revajeetu Builders v Narayanaswamy, 2009</strong>).</li></ul>
  ${tbl(['Good reason to amend','Example'],[
   ['Subsequent event','After you filed for divorce, she filed a false complaint that ended in acquittal; you add it as further mental cruelty.'],
   ['Clarification','You add specific dates and details to an allegation pleaded in general terms.'],
   ['Additional relief','You add a prayer for custody or visitation.']])}
  ${flow([['Application','Explain what you want to add and why it was not included earlier.'],['Attach the amended pleading','Show the changes clearly, for example underlined additions.'],['Hearing','The other side can oppose; the court may allow it with costs.'],['Consequential reply','If allowed, the other side gets to file a reply to the amended pleading.']])}`, k:['Amend early; after trial starts you must show due diligence.','Subsequent events, like an acquittal, are good reasons to amend.','Attach the amended pleading with changes marked.']}
], quiz:[
 {q:'What three things must you show for an injunction?', o:['Income, assets, liabilities','Prima facie case, balance of convenience, irreparable injury','Notice, service, appearance'], a:1, w:'Order XXXIX CPC injunctions need all three (Dalpat Kumar, 1992).'},
 {q:'What is the most important filing in reply to a s.24 HMA application?', o:['A letter to the judge','Your Rajnesh assets and liabilities affidavit with documents','Nothing; the court decides anyway'], a:1, w:'Both parties must file the disclosure affidavit; the court decides on it.'},
 {q:'You want visitation. Which is the better prayer?', o:['"Pass suitable orders"','"Permit visits every alternate Saturday 10 am to 6 pm and video calls Wednesday and Sunday 7 to 7:30 pm"','"Give me my child"'], a:1, w:'Ask for the exact order you want.'},
 {q:'You have appealed against a maintenance order. Must you keep paying?', o:['No, the appeal stays it automatically','Yes, until a stay is granted','Only half'], a:1, w:'Filing an appeal does not stay an order.'},
 {q:'A divorce decree was passed ex parte because you were never served. Which remedy?', o:['Order IX Rule 13 CPC','Order VII Rule 11 CPC','s.144 BNSS'], a:0, w:'Order IX Rule 13 sets aside ex parte decrees.'},
 {q:'Order VII Rule 11 rejection is decided by looking at…', o:['Your written statement','The petition and its documents only','Witness evidence'], a:1, w:'Only the petition and its documents are considered (Saleem Bhai, 2003).'},
 {q:'Which provision lets a criminal court proceed in your absence during trial when your presence is not needed?', o:['s.355 BNSS','s.144 BNSS','s.13B HMA'], a:0, w:'s.355 BNSS (old s.317 CrPC).'},
 {q:'Trial has started. When can you amend your pleading?', o:['Never','If you show you could not have raised it earlier despite due diligence','Whenever you like'], a:1, w:'Proviso to Order VI Rule 17 CPC.'}
]});
