/* Module 2: court. Content only; helpers come from js/links.js. */
MODS.push({id:'court', title:'How the court system works', sum:'Which court hears what, who is who in the courtroom, how to read a cause list, and the stages every case passes through.', lessons:[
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
 {id:'service', t:'Summons, notices and service: why they matter', m:7, b:`
  <p class="lead">Most ex parte orders against husbands come from problems with service: a notice sent to an old address, a summons a relative received and did not pass on, or a husband who avoided service hoping the case would stall. Understanding service protects you, and lets you challenge orders when service was defective.</p>
  <h3>How service is done</h3>
  ${tbl(['Method','How it works'],[
   ['Personal service','A process server delivers the summons to you and takes your signature on a copy.'],
   ['Adult family member','If you are not found, it can be given to an adult member of your family living with you.'],
   ['Affixing','If you refuse or cannot be found after reasonable attempts, the summons can be fixed on your door, with a report.'],
   ['Registered post, courier, email','Courts increasingly send notices by post, courier and email, especially to the address and email you have given.'],
   ['Substituted service','If ordinary service fails, the court can order service by newspaper publication or other means (Order V Rule 20 CPC).']])}
  <h3>Your address for service</h3>
  <ul><li>Once you appear, notices are sent to the address in your memo of appearance. Notices sent there are treated as served.</li><li>Update it in writing in every case if you move.</li><li>Give a working email and phone number.</li></ul>
  ${warn('Avoiding service does not help', `<p>Refusing a summons, or hiding, does not stop the case. The court can treat service as complete, proceed ex parte, and pass orders you will then have to work hard to undo. In criminal cases it can lead to warrants. Accept every notice and act on it.</p>`)}
  ${note('When service was defective', `<p>If an order was passed against you without proper service, get the process server's report from the court file. Look for a wrong address, a signature that is not yours or a family member's, "refused" without witnesses, or newspaper publication without real attempts first. These are the grounds for setting the order aside (see <a href="#m/interim/restore">ex parte orders</a>).</p>`)}`, k:['Accept every notice; avoiding service leads to ex parte orders.','Keep your address for service current in every case.','Defective service is a ground to set aside an ex parte order.']},
 {id:'timeline', t:'How long cases take, and how to keep them moving', m:7, b:`
  <p class="lead">Knowing realistic timelines helps you plan your work, money and expectations, and judge whether a settlement offer is worth taking. These are typical ranges in busy district courts; your court may be faster or slower.</p>
  ${tbl(['Case','Typical duration','What drives it'],[
   ['Mutual consent divorce','6 to 18 months; less with waiver','The cooling-off period and getting both parties to court.'],
   ['Contested divorce','2 to 5 years in the family court, more with appeals','Counselling, number of witnesses, adjournments.'],
   ['s.144 BNSS maintenance','Interim order in months; final order in 1 to 3 years','Court workload; disputes about income.'],
   ['DV Act case','Interim orders in weeks to months; final order in 1 to 3 years','Interim applications, evidence.'],
   ['Custody / guardianship','1 to 3 years; interim visitation much sooner','Counselling, child interactions, evidence.'],
   ['498A / s.85 BNS case','Investigation months; trial 3 to 7 years or more','Witness availability, court workload.'],
   ['High Court quashing petition','Months to several years','Listing delays; interim protection matters most.'],
   ['Supreme Court transfer petition','Months to a year or more; often settled in mediation','Listing; mediation.']])}
  <h3>Keeping your case moving</h3>
  <ul><li><strong>Be ready on every date</strong>. Never be the cause of an adjournment.</li><li><strong>Object to her adjournments</strong> and ask for costs or a "last opportunity" order when they become repetitive.</li><li><strong>Ask for early hearing</strong> of urgent applications (visitation, interim maintenance) by an application giving reasons.</li><li><strong>Use mediation</strong>: it can resolve everything at once.</li><li><strong>Higher courts can set time limits</strong>: where a case is pending for many years, a High Court can be asked to direct time-bound disposal. Use this sparingly and with advice.</li></ul>`, k:['Contested cases usually take years; plan for it.','Never be the cause of an adjournment; object to hers.','Ask for early hearing only where there is real urgency.']},
 {id:'stages', t:'The stages of a case', m:5, b:`
  <p>Almost every civil matrimonial case moves through the same stages. Knowing the stage tells you what you must do on the next date.</p>
  ${flow([['Filing and registration','The petition is checked for defects and given a number.'],['Notice / summons','The court sends notice to the other side.'],['Appearance','You file a memo of appearance.'],['Counselling / mediation','Family courts refer most cases first (FCA s.9; HMA s.23(2)).'],['Written statement (counter)','Your para-wise reply, normally within 30 days of service.'],['Interim applications','Maintenance, custody, injunctions — decided along the way.'],['Framing of issues','The court lists the questions to be decided.'],['Evidence','Chief affidavits, cross-examination, documents marked as exhibits.'],['Arguments','Oral and written.'],['Judgment and decree','The final decision; certified copy; appeal window starts.']])}`, k:['Every listing has a stage — prepare for that stage only.','Mediation comes early in family courts.','The appeal clock starts from judgment.']}
], quiz:[
 {q:'Where does an appeal from a family court judgment go?', o:['District Court','Sessions Court','High Court'], a:2, w:'s.19 Family Courts Act: appeals lie to the High Court.'},
 {q:'Who hears a DV Act application?', o:['Family Court only','Judicial Magistrate','High Court'], a:1, w:'DV Act applications go to the Magistrate (s.12 DV Act).'},
 {q:'What should you check the night before every hearing?', o:['The cause list for your item number and stage','Your wife\'s social media','Nothing — the clerk will call you'], a:0, w:'The cause list tells you whether you are listed and for what.'},
 {q:'You avoid accepting a summons. What usually happens?', o:['The case stalls','The court treats service as complete and may proceed ex parte','The case is dismissed'], a:1, w:'Avoiding service does not stop a case; it leads to orders without you.'},
 {q:'Does a pending 498A case stop the family court from deciding the divorce?', o:['Yes, always','No, not usually','Only if the wife asks'], a:1, w:'Civil and criminal cases usually proceed in parallel.'}
]});
