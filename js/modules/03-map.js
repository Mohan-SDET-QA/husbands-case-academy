/* Module 3: map. Content only; helpers come from js/links.js. */
MODS.push({id:'map', title:'The master map', sum:'Every case that can run between a husband and wife, which law and court it uses, and what to do in the first 72 hours.', lessons:[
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
 {id:'interplay', t:'How your cases affect each other', m:9, b:`
  <p class="lead">Your cases are heard by different courts, but they are not separate. What you say in one is read in another; an order in one changes the amount in another; an outcome in one can become a ground in another. Husbands who see the whole board make far fewer mistakes.</p>
  ${tbl(['Connection','What it means for you'],[
   ['Your pleadings and affidavits travel','Your reply in the DV case, your maintenance affidavit and your written statement in the divorce will all be compared. One contradiction can damage your credibility in every case. Use one master chronology.'],
   ['Her pleadings travel too','Her versions across the FIR, police statement, DV petition, maintenance petition and divorce petition are your best material for cross-examination (see the <a href="#m/evidence/prep">contradiction chart</a>).'],
   ['Maintenance overlaps','Amounts ordered in one case must be considered and adjusted in the others (<strong>Rajnesh v Neha, 2020</strong>). Always disclose and ask for adjustment.'],
   ['Criminal outcome and divorce','An acquittal in a 498A case, especially one finding the complaint false, can support your divorce on cruelty grounds. Add it by amendment when it happens.'],
   ['Civil cases are not automatically stayed by criminal cases','A pending criminal case does not usually stop the family court from proceeding. Do not wait for the criminal case to end before preparing your divorce evidence.'],
   ['DV and divorce','Interim residence or maintenance orders in a DV case affect what you can offer in the divorce settlement, and vice versa.'],
   ['Custody and conduct','Your conduct in every case, including payment of maintenance and compliance with orders, is relevant when the court decides what is best for your child.'],
   ['Settlement must be global','Each case ends differently (withdrawal, consent decree, quashing). A settlement must end all of them, in sequence.']])}
  <h3>Sequencing: what to do first</h3>
  ${flow([['Criminal exposure','Anticipatory bail and compliance with police notices come first. Liberty matters most.'],['Money orders','File your income affidavit and get interim maintenance fixed on correct figures. These orders last.'],['Children','Apply for interim visitation early.'],['Your own case','Decide whether to file for divorce, RCR or custody, and when.'],['Settlement','Explore it in parallel, through mediation, once your position is protected.']])}`, k:['What you say in one case is read in all of them: keep one chronology.','Ask for maintenance adjustment across cases.','A criminal case does not usually stop the family court.','Handle liberty first, then money orders, then children.']},
 {id:'family', t:'Your parents and relatives: their exposure and their rights', m:7, b:`
  <p class="lead">Matrimonial disputes rarely stay between two people. Your parents and siblings are often named in the FIR or DV case, may own the house she wants to live in, and may depend on you financially. Protecting them is part of running your case.</p>
  ${tbl(['Situation','What to do'],[
   ['Named in an FIR','Anticipatory bail for each at-risk relative, especially the elderly or those living in other cities. Collect proof of where each lived. Vague allegations against them can be quashed.'],
   ['Named as respondents in a DV case','Female relatives can be respondents (Hiral Harsora, 2016). Ask for deletion where no specific act is alleged; show where they live.'],
   ['She seeks residence in their house','The DV Act can give her a right of residence in a shared household, even one owned by your parents (Satish Chander Ahuja, 2020). Courts balance her right with the owners\' needs. Offer alternatives such as rent.'],
   ['They depend on you','Your parents\' dependence is a genuine liability for maintenance purposes. Prove their age, lack of income and medical costs.'],
   ['They want to "talk to her family"','Discourage it. Confrontations lead to new complaints. Let communication go through the court or mediator.'],
   ['They want to testify','They can be witnesses, but courts treat close relatives as interested witnesses. Use them for facts they personally saw; prefer independent witnesses where possible.']])}
  ${warn('Protect your elderly parents', `<p>Do not let elderly parents attend police stations or courts alone. Keep them informed but calm. A frightened parent who signs a statement at a police station, or says something angry to your wife, can create a new case.</p>`)}`, k:['Get anticipatory bail for at-risk relatives early.','Seek deletion of relatives with no specific allegations.','Prove dependent parents as a genuine liability.','Keep relatives out of direct confrontation.']},
 {id:'first72', t:'The first 72 hours after a notice', m:5, b:`
  <p class="lead">Whether it is a summons, a DV notice or a police call, the first three days decide how calm the next three years are.</p>
  ${flow([['Read every page and note the next date','Find the case number, court, stage, and date of appearance. Missing that date is the worst first mistake.'],['Identify the law','Is it civil (HMA, GWA), quasi-criminal (DV Act, s.144 BNSS) or criminal (BNS 85)? Use the map above.'],['If it is criminal, act today','Consult a lawyer about anticipatory bail and keep a s.35(3) BNSS notice reply ready (<a href="#m/roadmaps/crim">criminal case roadmap</a>).'],['Search eCourts','Look for other cases filed against you or your family using your name and her name.'],['Collect your documents','Salary slips, ITRs, bank statements, rent agreement, marriage proof, messages — see <a href="#checklists">Checklists</a>.'],['Write a dated timeline','Marriage, each event, separation date, money paid, gifts given. You will use it in every pleading.'],['Don\'t contact her about the case','Let communication go through the court, counsellor or mediator.']])}`, k:['Never miss the first date.','Criminal notices need action the same day.','A dated timeline is your most useful document.']}
], quiz:[
 {q:'Which maintenance route is decided inside the divorce case itself?', o:['s.144 BNSS','s.24 HMA','s.18 HAMA'], a:1, w:'s.24 HMA interim maintenance is an application inside the main HMA case.'},
 {q:'A wife files a cruelty FIR. Which section applies after 1 July 2024?', o:['s.498A IPC','s.85 BNS','s.13 HMA'], a:1, w:'s.85 BNS replaced s.498A IPC.'},
 {q:'What is the first thing to do with a summons?', o:['Ignore it until the police call','Note the date of appearance and the court','Call your wife to discuss it'], a:1, w:'Missing the first date risks an ex parte order.'},
 {q:'Why must you keep one master chronology for all your cases?', o:['Courts require it','Your filings in one case are compared with those in others','It saves paper'], a:1, w:'A contradiction between your own filings damages your credibility everywhere.'},
 {q:'Your elderly parents are named in an FIR. What comes first?', o:['Sending them to the police station to explain','Anticipatory bail and proof of where they lived','Nothing'], a:1, w:'Protect liberty first; vague allegations against relatives can later be quashed.'}
]});
