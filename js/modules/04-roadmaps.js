/* Module 4: roadmaps. Content only; helpers come from js/links.js. Lesson ids are saved in progress: never rename. */
MODS.push({id:'roadmaps', title:'Case roadmaps', sum:'Stage-by-stage paths for every case a husband faces or files: divorce, mutual consent, RCR, maintenance, DV, criminal cases, custody, stridhan, transfer, quashing, enforcement, NRI cases and other personal laws.', lessons:[

 {id:'defend', t:'4.1 Defending a divorce, RCR or judicial separation petition', m:14, b:`
  <p class="lead">If your wife files for divorce, restitution of conjugal rights (RCR) or judicial separation, you are the respondent. The case will run for two to five years in most family courts. What you file in the first 90 days, above all your written statement, decides how much of that time you spend on the back foot.</p>
  <h3>The stages, start to finish</h3>
  ${flow([
   ['Summons','The court sends notice with a copy of the petition. Check the date, the court number and what is claimed. If no copy is attached, collect it on the first date.'],
   ['First date: appearance','Appear in person. File a memo of appearance with your address for service, phone and email. Ask for a complete copy of the petition and every document.'],
   ['Counselling and mediation','Family courts must first try to settle the dispute ('+A('fca','FCA s.9')+'; '+A('hma','HMA s.23(2)')+'). You will be sent to the court counsellor or mediation centre. Attend every session. Nothing said there can be used in evidence.'],
   ['Written statement','Your full reply to the petition, para by para, with preliminary objections. Due within 30 days of service; courts usually extend this up to 90 days on a written application ('+A('cpc','Order VIII Rule 1 CPC')+'). File it as early as you can.'],
   ['Interim applications','She will usually file for interim maintenance and litigation expenses under '+A('hma','s.24 HMA')+', and possibly interim custody. Reply to each with your Rajnesh income affidavit (see the maintenance lesson).'],
   ['Admission and denial of documents','Each side states which of the other side\'s documents it admits. Admit what is genuine; it saves time.'],
   ['Framing of issues','The court frames the questions to be decided. Hand up your proposed issues.'],
   ['Petitioner\'s evidence','Her affidavit of evidence and her witnesses, each cross-examined by you.'],
   ['Your evidence','Your affidavit, your witnesses, cross-examined by her lawyer.'],
   ['Final arguments','Written and oral, issue by issue.'],
   ['Judgment and decree','If against you, appeal within the time limit (FCA s.19: 30 days; see the limitation chart).']])}
  <h3>Your first decision: what do you want?</h3>
  ${tbl(['Option','When it makes sense','What you file'],[
   ['Contest and keep the marriage','You genuinely want to stay married and her allegations are false.','Written statement denying the grounds. Consider an RCR petition or counter-claim for RCR.'],
   ['Contest the allegations but also seek divorce','The marriage is over, but you do not want a decree that brands you cruel. You have your own grounds.','Written statement denying her grounds, plus a counter-claim for divorce on your grounds ('+A('hma','HMA s.23A')+' lets a respondent seek relief in the same petition).'],
   ['Consent on terms','Both of you want out and you can agree on money, children and the other cases.','Move to mutual consent under s.13B: convert by a joint petition or settle in mediation.'],
   ['Let it go ex parte','Almost never. A decree on cruelty passed without your reply will stand unchallenged, and an ex parte decree can affect maintenance, custody and the criminal case.','Nothing. Avoid this.']])}
  <h3>Writing the written statement</h3>
  <p><strong>Structure:</strong> preliminary objections; para-by-para reply; additional facts ("brief facts of the respondent"); prayer; verification. Rules under ${A('cpc','Order VIII Rules 3 to 5 CPC')}: every allegation must be specifically denied. A general denial ("all allegations are false") is not enough, and an allegation not denied can be taken as admitted.</p>
  ${tbl(['Her paragraph says','Weak reply','Strong reply'],[
   ['"The respondent and his mother demanded Rs 5 lakh in June 2021 and beat her when it was not paid."','"Denied. All allegations are false."','"Para 6 is denied. No demand of money was made by the respondent or his mother at any time, in June 2021 or otherwise. On 5 to 18 June 2021 the respondent was at his office in Pune (attendance record, Document 4). The petitioner did not make any complaint, visit a doctor or tell anyone of such an incident until her complaint of 2 February 2023, filed 20 months later."'],
   ['"She was thrown out of the matrimonial home on 3 March 2023."','"Wrong."','"Para 9 is denied. The petitioner left the matrimonial home on her own on 2 March 2023 with her brother, after messaging the respondent \'I am going to my mother\'s place for a few days\' (Document 7). The respondent asked her to return on 10 March, 2 April and 15 May 2023 (Documents 8 to 10)."']])}
  <h3>Preliminary objections to check</h3>
  <ul>
   <li><strong>Jurisdiction</strong> (${A('hma','s.19 HMA')}): the petition must be filed where the marriage took place, where you live, where you last lived together, or where she lives at the time of filing. Check which one she has used.</li>
   <li><strong>One-year bar</strong> (${A('hma','s.14 HMA')}): no divorce petition within one year of marriage without the court's leave.</li>
   <li><strong>Statutory bars</strong> (${A('hma','s.23(1) HMA')}): the petitioner cannot take advantage of her own wrong; cruelty that was condoned cannot found a divorce (for example, if she resumed living with you after the alleged incident); there must be no collusion and no unnecessary delay.</li>
   <li><strong>Res judicata or pending case</strong>: if the same issue was decided, or is pending, in another case between you.</li>
  </ul>
  <h3>Judicial separation instead of divorce</h3>
  <p>Under ${A('hma','s.10 HMA')} either spouse can ask for judicial separation on the same grounds as divorce. The marriage continues but you are no longer obliged to live together. Under s.13A, even in a divorce case on certain grounds, the court may grant judicial separation instead if that is just. If cohabitation does not resume for one year after a judicial separation decree, either spouse can seek divorce (s.13(1A)).</p>
  ${warn('Common mistakes', `<ul><li>Writing the written statement as an emotional letter to the judge. Keep it to facts, dates and documents.</li><li>Making counter-allegations you cannot prove (affairs, mental illness). Unproven allegations of this kind can themselves be held to be cruelty (<strong>V. Bhagat v D. Bhagat, 1994</strong>).</li><li>Contradicting what you said in your reply in the maintenance, DV or criminal case. Keep one master chronology and use it everywhere.</li><li>Missing the s.24 reply. Interim maintenance is then fixed on her figures.</li></ul>`)}`, k:['Your written statement fixes your defence: deny each allegation specifically, with dates and documents.','Decide early: contest, counter-claim, or settle.','Check jurisdiction, the one-year bar and the s.23 bars for preliminary objections.','Unproven counter-allegations can be held to be cruelty against you.']},

 {id:'file', t:'4.2 Filing your own contested divorce', m:14, b:`
  <p class="lead">A husband can file for divorce under ${A('hma','s.13 HMA')} on the same grounds as a wife. Most husbands rely on mental cruelty, desertion, or both. A petition succeeds when each ground is built on dated facts that can be proved, not on a general story of unhappiness.</p>
  <h3>The grounds</h3>
  ${tbl(['Ground','What you must prove','Typical evidence'],[
   ['Cruelty (s.13(1)(ia))','Conduct of a kind that makes it reasonable to conclude you cannot be expected to live with her. Mental cruelty is enough.','Messages and recordings, false complaints and their outcome, witnesses to incidents, medical records of your own stress or injuries.'],
   ['Desertion (s.13(1)(ib))','She left without reasonable cause and without your consent, intending to end cohabitation, for a continuous period of <strong>at least 2 years</strong> before filing.','Her message or statement when leaving, your attempts to bring her back, her refusals, the absence of any reason.'],
   ['Adultery (s.13(1)(i))','Voluntary sexual relations with another person after marriage. No longer a crime, but still a ground.','Usually circumstantial: hotel records, messages, photos. Hard to prove; plead only with strong evidence.'],
   ['Conversion (s.13(1)(ii))','She has ceased to be a Hindu by converting to another religion.','Conversion certificate, her own statements.'],
   ['Mental disorder (s.13(1)(iii))','Incurable unsoundness of mind, or a mental disorder of such a kind and extent that you cannot reasonably be expected to live with her.','Medical records and expert evidence. Courts are strict: a diagnosis alone is not enough.'],
   ['Renunciation, presumed death (s.13(1)(vi), (vii))','Entered a religious order, or not heard of for 7 years.','Rarely used.'],
   ['Non-resumption (s.13(1A))','No resumption of cohabitation for 1 year after a decree of judicial separation, or no restitution for 1 year after an RCR decree.','The earlier decree and the fact of non-resumption. Either spouse can use this ground.']])}
  <h3>What courts have accepted as mental cruelty</h3>
  <p>There is no closed list. In <strong>Samar Ghosh v Jaya Ghosh (2007)</strong> the Supreme Court gave illustrations, including sustained abusive and humiliating treatment, unilateral refusal of marital relations for a long period without reason, and conduct that makes married life impossible. Later cases that husbands rely on:</p>
  <ul>
   <li><strong>False criminal complaints</strong> against the husband and his family, especially those ending in acquittal: <strong>K. Srinivas Rao v D.A. Deepa (2013)</strong>; <strong>Rani Narasimha Sastry v Rani Suneela Rani (2019)</strong>.</li>
   <li><strong>Defamatory complaints to the husband's employer</strong> or others, damaging his reputation: <strong>Joydeep Majumdar v Bharti Jaiswal Majumdar (2021)</strong>.</li>
   <li><strong>Long separation with repeated litigation</strong>: <strong>Naveen Kohli v Neelu Kohli (2006)</strong>.</li>
   <li><strong>Baseless allegations of adultery or mental illness</strong> made in pleadings: <strong>V. Bhagat v D. Bhagat (1994)</strong>.</li>
  </ul>
  ${note('Read before you quote', `<p>Read each judgment in full on the ${A('sci','Supreme Court website')} or eCourts before relying on it. Courts decide cruelty on the whole facts of each marriage; a citation helps only if your facts are similar. Trivial irritations and ordinary wear and tear of married life are not cruelty.</p>`)}
  <h3>Before you file: a checklist</h3>
  <ul>
   <li>At least one year since marriage (${A('hma','s.14')}), or a strong case for leave.</li>
   <li>For desertion, two full years since she left.</li>
   <li>A dated chronology of every incident you will rely on, with the evidence for each.</li>
   <li>The right court (${A('hma','s.19')}): usually where you last lived together or where she now lives. Filing where she lives can reduce the chance of a transfer petition.</li>
   <li>Your plan for her likely response: s.24 maintenance claim, DV case, criminal complaint. A divorce petition often triggers these. Prepare your income affidavit and documents in advance.</li>
   <li>No conduct of yours that could be called condonation (resuming cohabitation after the incidents you rely on) without explaining it.</li>
  </ul>
  <h3>The petition</h3>
  ${flow([['Cause title and parties','Names, ages, addresses, religion.'],['Marriage details','Date, place, ceremony, registration, children with dates of birth.'],['Residence history','Where you lived together and until when. This fixes jurisdiction.'],['Facts constituting each ground','Numbered paragraphs, in date order, each with what happened, when, where, who saw it, and the document that proves it.'],['Statutory statements','That there is no collusion, that the petition is not presented with unnecessary delay, and details of any other proceedings between you (HMA s.20 and family court rules).'],['Relief','Divorce, and any connected relief: custody or visitation (s.26), return of your property (s.27), costs.'],['Verification and affidavit','Signed and verified. Attach copies of documents with an index.']])}
  <p>See the <a href="#m/drafting/petition">petition template</a>. File with the court fee, process fee and copies for service.</p>
  <h3>After filing</h3>
  <p>The stages are the same as in the previous lesson, with you as petitioner: service, counselling, her written statement, issues, your evidence first, then hers, arguments, judgment. Because you lead evidence first, your affidavit and documents must be ready by the time issues are framed.</p>
  ${warn('Mistakes that sink husbands\' petitions', `<ul><li>Pleading cruelty in general words ("she always fought with my parents") without dates and incidents.</li><li>Relying on incidents you later forgave by living together, without explaining why the conduct continued.</li><li>Filing for desertion before two years are complete.</li><li>Making allegations you cannot prove. They do not help and can be turned against you as cruelty.</li></ul>`)}`, k:['Build each ground on dated facts you can prove.','False criminal complaints and defamatory complaints to employers have been held to be mental cruelty.','Desertion needs two full years; no divorce petition in the first year of marriage without leave.','Expect a maintenance claim, DV case or complaint in response, and prepare for it.']},

 {id:'mutual', t:'4.3 Divorce by mutual consent', m:10, b:`
  <p class="lead">Mutual consent under ${A('hma','s.13B HMA')} is the fastest and cheapest way out: often six months to a year, compared with several years for a contested case. Its weak point is that either spouse can withdraw consent until the decree, so the settlement must be built to survive that.</p>
  <h3>Conditions</h3>
  <ul><li>You have lived separately for at least <strong>one year</strong> before filing. "Separately" means not living as husband and wife; it can be under the same roof in exceptional cases.</li><li>You have not been able to live together.</li><li>You have both agreed freely that the marriage should be dissolved.</li></ul>
  <h3>The steps</h3>
  ${flow([
   ['Settle every issue in writing','Alimony, stridhan and articles, custody and visitation, the house, loans, and withdrawal or quashing of every other case. Usually done in court mediation, which produces a signed settlement (MoU). Use the <a href="#m/settle/mou">MoU checklist</a>.'],
   ['First motion','A joint petition with both your affidavits, filed in the family court where you last lived together, where she lives, or where the marriage took place. Both of you appear and the court records your statements.'],
   ['Cooling-off period','The second motion is moved not earlier than six months and not later than 18 months after the first motion.'],
   ['Waiver, if justified','In <strong>Amardeep Singh v Harveen Kaur (2017)</strong> the Supreme Court held the six-month wait is not mandatory. The court can waive it where: the six months plus the one year of separation have already passed before the first motion; mediation has failed; the parties have genuinely settled all differences, including alimony and custody; and waiting would only prolong the agony. The waiver application can be filed a week after the first motion.'],
   ['Second motion and decree','Both appear (or by video conference where allowed) and confirm consent. The court passes the decree. Get a certified copy.'],
   ['Wind up the other cases','Withdraw the DV and maintenance cases and file the joint quashing petition for any criminal case, as the MoU provides.']])}
  ${warn('If she withdraws consent', `<p>Consent must continue until the decree (<strong>Hitesh Bhatnagar v Deepa Bhatnagar, 2011</strong>). If she withdraws after the first motion, the court cannot grant divorce under s.13B. If she took money or other benefits under an MoU recorded by the court, you can ask the court to enforce her undertaking or order a refund. Courts have also treated a breach of an undertaking given to the court as contempt.</p>`)}
  <h3>Making the settlement survive</h3>
  ${tbl(['Stage','Typical payment or action'],[
   ['Signing the MoU','No payment, or a small part, by bank transfer.'],
   ['First motion','A share of the alimony, often 30 to 50 percent, by demand draft handed over in court and recorded in the order.'],
   ['Return of stridhan and articles','Against a signed itemised receipt, ideally before the mediator or court.'],
   ['Second motion and decree','The balance, by demand draft handed over in court.'],
   ['Quashing of criminal case','If the High Court quashing comes after the decree, keep a final instalment for that stage, or have her affidavit of no objection filed before the decree.']])}
  <ul><li>State that the amount is in full and final settlement of all claims, past and future, including maintenance, alimony and stridhan, for her and (separately) for the children if agreed.</li><li>List every pending case by number and say exactly who files what, where and by when.</li><li>Say that neither party admits any allegation made in any proceeding.</li><li>For children: a detailed visitation schedule, school and medical decisions, travel abroad, and contact on birthdays and festivals.</li></ul>
  <p>Only the Supreme Court, under Article 142, can dissolve a marriage on irretrievable breakdown without both consents (<strong>Shilpa Sailesh v Varun Sreenivasan, 2023</strong>). The Supreme Court also often grants divorce by consent directly when a transfer petition is settled in its mediation centre.</p>`, k:['One year of separate living is the entry condition.','The six-month wait can be waived (Amardeep Singh, 2017).','Consent can be withdrawn until the decree; tie every payment to a stage.','The MoU must list and end every case between you.']},

 {id:'rcr', t:'4.4 Restitution of conjugal rights (RCR)', m:8, b:`
  <p class="lead">An RCR petition under ${A('hma','s.9 HMA')} asks the court to direct a spouse who has withdrawn from your company without reasonable excuse to return. Husbands file it, and face it, more often than they realise. Used honestly, it can be valuable. Used as a tactic, courts see through it.</p>
  <h3>The law in brief</h3>
  <ul><li>The petitioner must show that the other spouse has withdrawn from his or her society.</li><li>The burden then shifts: the spouse who withdrew must prove a <strong>reasonable excuse</strong> (Explanation to s.9). Cruelty or conduct that would justify separation is a reasonable excuse.</li><li>The Supreme Court upheld s.9 as constitutional in <strong>Saroj Rani v Sudarshan Kumar Chadha (1984)</strong>.</li><li>A decree cannot be enforced by physically bringing anyone back. Wilful disobedience can lead to attachment of property (${A('cpc','Order XXI Rule 32 CPC')}).</li><li>If there is no restitution for one year after the decree, either spouse can seek divorce (${A('hma','s.13(1A)(ii)')}).</li></ul>
  <h3>When filing RCR makes sense for a husband</h3>
  ${tbl(['Purpose','Why it helps'],[
   ['You genuinely want her back','It formally records your willingness and gives the court a chance to bring you together through counselling.'],
   ['She left and claims maintenance','Under s.144(4) BNSS a wife who refuses to live with her husband without sufficient reason is not entitled to maintenance. A genuine RCR petition, and her response to it, is evidence on this point.'],
   ['Building a desertion or s.13(1A) case','If she refuses to return without a reasonable excuse, that supports desertion; if a decree is passed and she does not return for a year, you get a clear ground for divorce.']])}
  ${warn('Do not file it as a tactic', `<p>Courts look at your conduct. Filing RCR while sending hostile messages, refusing her entry, or simultaneously pleading that she is cruel and you cannot live with her, makes the petition look like a device to defeat maintenance. That damages your credibility in every case. If you file RCR, mean it, and be ready to take her back if she agrees.</p>`)}
  <h3>If she files RCR against you</h3>
  <ul><li>Decide honestly whether you want her back. If you do, say so and attend counselling.</li><li>If you do not, plead your reasonable excuse with dated facts (her cruelty, threats, false complaints) and prove it with evidence, as in a cruelty case.</li><li>Consider whether a decree against you, followed by a year without cohabitation, would give either of you a route to divorce under s.13(1A). Take advice before relying on this.</li></ul>
  <h3>Steps</h3>
  ${flow([['Send a written invitation first','A polite message or letter asking her to return, naming a date, offering to discuss concerns. Keep proof.'],['File the petition','Facts of marriage, cohabitation, date and circumstances of withdrawal, your efforts, absence of reasonable excuse. Family court where you last lived together or where she lives.'],['Counselling','Attend in good faith.'],['Evidence and decree','As in a contested case. The burden of reasonable excuse is on her.']])}`, k:['RCR asks a spouse who left without reasonable excuse to return; the burden of excuse is on the one who left.','No restitution for one year after a decree is a ground for divorce for either spouse.','A genuine RCR petition can help on maintenance and desertion; a tactical one damages your credibility.']},

 {id:'maint', t:'4.5 Maintenance claims against you', m:15, b:`
  <p class="lead">Maintenance is where most husbands lose money unnecessarily: by hiding income and being caught, by paying late, by not filing the disclosure affidavit, or by paying the same claim twice in different courts. It is also the case where careful documents make the biggest difference.</p>
  <h3>The routes she can use</h3>
  ${tbl(['Route','Court','Key points'],[
   [A('bnss','s.144 BNSS')+' (old s.125 CrPC)','Family Court, or Magistrate where there is none','Summary and quick. Wife, minor children, adult children unable to maintain themselves, and parents can claim. Not available to a wife living in adultery, refusing without sufficient reason to live with you, or living apart by mutual consent ('+A('bnss','s.144(4)')+'). Interim maintenance pending the case.'],
   [A('hma','s.24 HMA'),'Family Court, inside a pending HMA case','Interim maintenance and litigation expenses while the case runs. Either spouse can claim.'],
   [A('hma','s.25 HMA'),'Family Court','Permanent alimony at or after the decree: a lump sum or monthly payment. Can be varied if circumstances change.'],
   [A('hama','s.18 and s.20 HAMA'),'Family Court / civil court','A Hindu wife\'s right to live separately with maintenance in listed situations; children\'s and aged parents\' right to maintenance.'],
   [A('dv','s.20 DV Act'),'Magistrate','Monetary relief in a DV case: maintenance, medical costs, loss of earnings, rent.']])}
  <h3>How a s.144 BNSS case runs</h3>
  ${flow([
   ['Notice','Usually with a claim for both interim and final maintenance. Courts can proceed ex parte if you wilfully avoid service.'],
   ['Your reply and Rajnesh affidavit','Reply para by para; attach the assets and liabilities affidavit with documents. This is the most important filing.'],
   ['Interim maintenance','Decided on affidavits, often within a few hearings. The law asks courts to decide it within 60 days of notice. The figure often lasts for years.'],
   ['Evidence','Summary: affidavits and cross-examination, often brief.'],
   ['Final order','Monthly amount from the date of application (normally), for wife and children separately.'],
   ['Change, enforcement, appeal','Alteration for changed circumstances (s.146 BNSS); recovery of arrears (s.144(3)); revision to the Sessions Court or High Court.']])}
  <h3>Rajnesh v Neha (Supreme Court, 2020)</h3>
  <p>This judgment governs every maintenance case today:</p>
  <ul><li><strong>Both spouses</strong> must file an affidavit of disclosure of assets and liabilities in the prescribed format. False statements can lead to perjury proceedings.</li><li>Maintenance is normally payable <strong>from the date of application</strong>.</li><li>Where she has several cases, amounts awarded in one must be <strong>taken into account and adjusted</strong> in the others; each party must disclose earlier proceedings and orders.</li><li>Factors include the status of the parties, reasonable needs of the wife and children, the husband's income and liabilities, his other dependants, and the wife's own income or earning capacity.</li></ul>
  <h3>How much? There is no formula</h3>
  <p>Courts decide on the facts. Some judgments have treated about <strong>25 percent of the husband's net salary</strong> as a reasonable benchmark for a wife (<strong>Kalyan Dey Chowdhury v Rita Dey Chowdhury, 2017</strong>), with more where children are also to be maintained. Treat this as a reference point, not a rule. Your job is to show the court your genuine net income and genuine liabilities, and her genuine income and needs.</p>
  ${tbl(['Factor','What to show'],[
   ['Your net income','Salary slips, Form 16, ITRs for 3 years, bank statements. Net of tax, PF and professional tax.'],
   ['Your liabilities','Loan EMIs (especially those taken before the dispute), rent, insurance, dependent parents with their age and medical costs, other children.'],
   ['Her income','Employment, business, rent, interest, with documents (see the lesson on proving her income).'],
   ['Her and the children\'s needs','School fees, rent, medical costs. Ask her to prove claimed expenses. Inflated monthly budgets are common.'],
   ['Payments you already make','School fees paid directly, insurance premiums, EMIs on a flat she lives in. Ask for adjustment.']])}
  ${note('Your defences', `<ul><li><strong>She has sufficient means</strong>: proved actual earnings, not just qualifications. Courts distinguish capacity from actual earnings (<strong>Shailja v Khobbanna, 2018</strong>).</li><li><strong>She refuses to live with you without sufficient reason</strong> (s.144(4)): you need proof that she left voluntarily and that your offers to take her back were genuine.</li><li><strong>Living apart by mutual consent</strong>, for example under a separation agreement.</li><li><strong>Adultery</strong>: only "living in adultery", meaning a continuing relationship, not a single lapse. Needs strong proof.</li><li><strong>Overlap</strong>: amounts ordered in other proceedings must be adjusted.</li></ul>`)}
  ${warn('What hurts husbands', `<ul><li>Resigning or claiming to be unemployed. Courts expect an able-bodied husband to earn (<strong>Shamima Farooqui v Shahid Khan, 2015</strong>; <strong>Anju Garg v Deepak Kumar Garg, 2022</strong>).</li><li>Late payment. Under ${A('bnss','s.144(3) BNSS')} a warrant can issue to recover arrears, and you can be sentenced to imprisonment for up to one month for each month unpaid. Arrears must be claimed within one year of falling due.</li><li>Non-payment of interim maintenance in an HMA case. Some courts have struck off the defence of husbands who did not pay.</li><li>Cash payments without receipts.</li></ul>`)}
  <h3>Children</h3>
  <p>Children's maintenance is separate from the wife's and continues after divorce. Minor children can claim under s.144 BNSS, and unmarried daughters until marriage under ${A('hama','s.20 HAMA')}. Paying school fees directly to the school, with receipts, is often better than paying an equivalent amount to her: ask the court to permit it.</p>
  <h3>Changing the amount</h3>
  <p>If your income falls, your liabilities rise, or her income rises, apply to change the amount: ${A('bnss','s.146 BNSS')} (old s.127 CrPC) for s.144 orders; ${A('hma','s.25(2) HMA')} for permanent alimony; s.25(2) DV Act for DV orders. Keep paying the existing order until it is changed.</p>`, k:['File an honest Rajnesh affidavit with documents before the first hearing.','Show net income and genuine liabilities; prove her actual income.','Ask for adjustment across overlapping cases.','Pay by bank transfer, on time; apply to modify instead of defaulting.','Arrears under s.144 BNSS must be claimed within one year of falling due.']},

 {id:'dv', t:'4.6 A domestic violence case against you', m:13, b:`
  <p class="lead">A case under the ${A('dv','Protection of Women from Domestic Violence Act, 2005')} is heard by a Magistrate but seeks civil reliefs: protection, residence, money, custody and compensation. It does not lead to a conviction. It becomes criminal only if you breach an order made in it, which is why you must follow every order to the letter.</p>
  <h3>Key concepts</h3>
  ${tbl(['Term','What it means for you'],[
   ['Aggrieved person','A woman in a domestic relationship with you who alleges domestic violence.'],
   ['Domestic relationship','Living, or having at any time lived, together in a shared household, as spouses or family. A past relationship counts; she can file after separation.'],
   ['Domestic violence (s.3)','Physical, sexual, verbal and emotional, and economic abuse. Economic abuse includes depriving her of resources she is entitled to, or disposing of assets.'],
   ['Respondent','You, and your relatives, including female relatives (<strong>Hiral P. Harsora, 2016</strong>).'],
   ['Shared household (s.2(s))','Where she lives or lived in a domestic relationship. Can include your parents\' house where she lived as part of the family (<strong>Satish Chander Ahuja v Sneha Ahuja, 2020</strong>).'],
   ['Domestic Incident Report','A report by the Protection Officer. Not mandatory before the Magistrate acts (<strong>Prabha Tyagi v Kamlesh Devi, 2022</strong>).']])}
  <h3>The reliefs she can seek</h3>
  ${tbl(['Section','Relief'],[
   [A('dv','s.18'),'Protection order: stop violence, contact, entering her workplace, alienating assets.'],
   [A('dv','s.19'),'Residence order: not to dispossess her from the shared household, to stay away, or to provide alternative accommodation or rent. The court can also direct return of her stridhan (s.19(8)).'],
   [A('dv','s.20'),'Monetary relief: maintenance, medical expenses, loss of earnings, damage to property.'],
   [A('dv','s.21'),'Temporary custody of children, with visitation for you.'],
   [A('dv','s.22'),'Compensation, including for mental distress.'],
   [A('dv','s.23'),'Interim and ex parte orders on her affidavit while the case runs.']])}
  <h3>How the case runs</h3>
  ${flow([
   ['Notice','The first hearing is meant to be within days of filing (s.12(4)), so you may get short notice. Appear and ask for copies.'],
   ['Interim relief hearing','She will often seek interim maintenance and a protection or residence order at once. Oppose with facts and documents; offer reasonable interim arrangements where they help you (for example, rent instead of a residence order in your parents\' house).'],
   ['Your reply','Para by para, with documents, and your Rajnesh income affidavit if money is claimed. Disclose other maintenance orders.'],
   ['Counselling','The Magistrate can refer you to counselling (s.14).'],
   ['Evidence','Usually affidavits and cross-examination. The proceedings can be held in camera (s.16).'],
   ['Final order','The law aims for disposal within 60 days of the first hearing (s.12(5)), but cases often take longer.'],
   ['Appeal, change','Appeal to the Sessions Court within 30 days of the order being served ('+A('dv','s.29')+'). Change or revoke an order for changed circumstances (s.25(2)).']])}
  <h3>Defending it</h3>
  <ul>
   <li><strong>Specific denials</strong> with dates, places and documents, as in a written statement.</li>
   <li><strong>Timing</strong>: if the DV case followed your divorce petition, a legal notice, or your refusal of a demand, show the sequence.</li>
   <li><strong>Relatives</strong>: show where each named relative lived and that no specific act is alleged against them. Ask for their names to be deleted if the allegations are general.</li>
   <li><strong>Residence</strong>: show who owns the house, who lives there, and whether elderly parents would be affected. In <strong>S. Vanitha v Deputy Commissioner (2020)</strong> the Supreme Court held that eviction proceedings under the senior citizens' law cannot be used to defeat a woman's DV Act residence claim, so expect the court to balance both.</li>
   <li><strong>Money</strong>: same as any maintenance case. Ask for adjustment against other orders.</li>
  </ul>
  ${warn('Breach is a crime', `<p>Breach of a protection order or interim protection order is an offence under ${A('dv','s.31')}, punishable with up to one year's imprisonment, fine or both, and it is cognisable and non-bailable. Read every order. If contact is restricted, do not message her, even about the children, except in the way the order allows. Ask the court to specify a channel for child-related communication.</p>`)}`, k:['DV reliefs are civil, but breaching an order is a cognisable offence (s.31).','Shared household can include your parents\' house (Satish Chander Ahuja, 2020).','Answer every paragraph, attach your income affidavit, disclose other maintenance orders.','Appeal to Sessions within 30 days (s.29); seek changes under s.25(2).']},

 {id:'crim', t:'4.7 A cruelty or dowry criminal case', m:16, b:`
  <p class="lead">A complaint under ${A('bns','s.85 BNS')} (old s.498A IPC) is the most frightening case a husband faces, because it can mean arrest and involves your parents and relatives. The law has real protections against misuse. Use them early, and get a criminal lawyer or legal aid lawyer for this case even if you handle the family court cases yourself.</p>
  <h3>The offences</h3>
  ${tbl(['Offence','Law','Punishment and nature'],[
   ['Cruelty to a wife by husband or relatives','s.85 BNS (old 498A IPC); cruelty defined in s.86','Up to 3 years and fine. Cognisable, non-bailable, non-compoundable.'],
   ['Dowry death','s.80 BNS (old 304B IPC)','Minimum 7 years, up to life. Presumption against the husband applies. Never represent yourself.'],
   ['Giving or taking dowry; demanding dowry','Dowry Prohibition Act ss.3 and 4','Separate offences with their own punishments. Dowry received by anyone other than the woman must be transferred to her (s.6).'],
   ['Criminal breach of trust over stridhan','s.316 BNS (old 406 IPC)','Often added to 498A complaints.'],
   ['Criminal intimidation, hurt, insult','s.351, s.115, s.352 BNS','Often added for specific incidents.']])}
  <h3>The stages</h3>
  ${flow([
   ['Complaint and preliminary enquiry','The complaint may first go to a women\'s cell for counselling. For offences punishable with three to seven years, police may hold a preliminary enquiry of up to 14 days, with a senior officer\'s permission, before registering an FIR ('+A('bnss','s.173(3) BNSS')+'; see also <strong>Lalita Kumari, 2013</strong>). Give a calm written statement with documents.'],
   ['FIR','Get a copy from the State police website or the station. Read exactly what is alleged against whom.'],
   ['Anticipatory bail','Apply to the Sessions Court, then the High Court if refused, under '+A('bnss','s.482 BNSS')+' (old s.438 CrPC), for you and each named relative who is at risk. Courts usually impose conditions like joining investigation and not contacting witnesses. Anticipatory bail need not be limited in time (<strong>Sushila Aggarwal v State, 2020</strong>).'],
   ['Notice instead of arrest','For offences up to seven years, police must ordinarily issue a notice to appear under '+A('bnss','s.35(3) BNSS')+' (old 41A CrPC) instead of arresting, and must record reasons if they arrest (<strong>Arnesh Kumar v State of Bihar, 2014</strong>). Comply with every notice.'],
   ['Investigation','Give your statement and documents in writing and get a receipt. Ask the investigating officer to examine your witnesses and documents.'],
   ['Charge sheet or closure','Police file a final report: a charge sheet (old s.173 CrPC) or a closure report. If closed, she can file a protest petition.'],
   ['Cognisance and summons','The Magistrate takes cognisance and summons the accused. Appear with surety and apply for bail ('+A('bnss','s.480 BNSS')+'). If you have anticipatory bail, it usually protects you here.'],
   ['Copies','You are entitled to copies of the police report and documents. Read every statement and build your contradiction chart.'],
   ['Discharge','Before charges are framed, argue for discharge if the material, taken at face value, does not make out the offence against you or a relative.'],
   ['Charge and trial','Prosecution witnesses, your statement as accused, defence evidence, arguments, judgment. See the <a href="#m/evidence/crim">lesson on 498A trials</a>.'],
   ['In parallel: quashing','A High Court petition under '+A('bnss','s.528 BNSS')+' can be filed at any stage. See the <a href="#m/roadmaps/quash">quashing lesson</a>.']])}
  ${tbl(['Protection','What it gives you'],[
   ['Arnesh Kumar (2014) and s.35 BNSS','No routine arrest for offences up to seven years; police must justify arrest.'],
   ['Preliminary enquiry (s.173(3) BNSS)','A chance to show the complaint is false before an FIR.'],
   ['Kahkashan Kausar (2022), Dara Lakshmi Narayana (2024)','General, omnibus allegations against relatives without specific acts are a ground for quashing.'],
   ['Preeti Gupta v State of Jharkhand (2010), Geeta Mehrotra (2012)','Courts warned against implicating distant relatives and relatives living elsewhere.'],
   ['Right to legal aid','A free lawyer through the court or the District Legal Services Authority if you cannot afford one.']])}
  ${warn('Do not', `<ul><li>Ignore a police notice or switch off your phone.</li><li>Contact her, witnesses or her family about the case. It can cancel your bail.</li><li>Travel abroad without checking your bail conditions and the court's permission.</li><li>Delete messages or social media. Preserve everything.</li><li>Sign any statement or "compromise" at the police station without reading it.</li></ul>`)}`, k:['Get a criminal lawyer or free legal aid for this case.','Apply early for anticipatory bail for yourself and at-risk relatives.','Comply with every s.35(3) BNSS notice; Arnesh Kumar protects you from routine arrest.','Vague allegations against relatives can be quashed.','Build your contradiction chart from the charge sheet statements.']},

 {id:'custody', t:'4.8 Custody and visitation of your children', m:14, b:`
  <p class="lead">The only test in a custody case is the <strong>welfare of the child</strong>. Neither parent has an absolute right. Fathers win custody less often than mothers, especially of young children, but they almost always get meaningful visitation if they apply early, show up consistently, and keep the child out of the conflict.</p>
  <h3>The law</h3>
  ${tbl(['Law','What it says'],[
   [A('hmga','s.6 HMGA'),'The father is the natural guardian of a Hindu minor, and after him the mother. But custody of a child under five is ordinarily with the mother. The Supreme Court has held the mother can act as natural guardian too (<strong>Gita Hariharan v RBI, 1999</strong>).'],
   [A('hmga','s.13 HMGA'),'The welfare of the minor is the paramount consideration.'],
   [A('gwa','GWA ss.7, 9, 17, 25'),'The family court where the child ordinarily resides can appoint a guardian or order the child\'s return. It considers welfare, age, sex, the wishes of a child old enough to form a preference, and the character of the parents.'],
   [A('hma','s.26 HMA'),'Custody, maintenance and education orders within a divorce or other HMA case, both during and after it.'],
   [A('dv','s.21 DV Act'),'Temporary custody and visitation in a DV case.']])}
  <h3>Kinds of orders</h3>
  ${tbl(['Order','Meaning'],[
   ['Physical custody','Where the child lives day to day.'],
   ['Legal custody or guardianship','Who takes major decisions: school, medical treatment, religion, travel.'],
   ['Joint or shared custody','Both parents share time or decisions. Courts grant it more often now where parents can cooperate.'],
   ['Visitation (access)','Time with the non-custodial parent: weekends, overnight stays, holidays, video calls.'],
   ['Interim custody or visitation','Arrangements while the case runs. These often shape the final outcome, so apply early.']])}
  <h3>Steps</h3>
  ${flow([
   ['Ask in writing first','A polite, child-focused message proposing specific contact. Keep proof of the request and any refusal.'],
   ['File the right case','If an HMA case is pending, apply under s.26 in it. Otherwise file a guardianship petition under GWA in the family court where the child ordinarily resides (s.9 GWA).'],
   ['Apply for interim visitation at once','Propose a concrete schedule: alternate weekends, one weekday evening, video calls on fixed days, half of the summer and winter holidays, birthdays and festivals alternately.'],
   ['Show your role and your plan','School records showing your involvement, PTM attendance, medical visits, photos. A plan: your home, the child\'s room, school, who looks after the child while you work.'],
   ['Counsellor and judge\'s interaction','Courts use counsellors and often speak to the child alone. Do not coach.'],
   ['Evidence and final order','Final custody, visitation and guardianship orders.'],
   ['Modification','Custody orders can be changed if circumstances change, because welfare can change.']])}
  ${note('What courts weigh', `<ul><li>Who has been the primary caregiver, and the stability of the child's routine and schooling.</li><li>The child's age and, from about 9 to 10 years, the child's wishes, weighed with care.</li><li>Each parent's ability to support the child's relationship with the other parent. Alienating a child from a parent counts against the alienating parent.</li><li>Health, safety and any risk of harm.</li><li>Keeping siblings together.</li></ul><p>Cases often cited: <strong>Vivek Singh v Romani Singh (2017)</strong> on the child's bond with both parents; <strong>Yashita Sahu v State of Rajasthan (2020)</strong> on visitation and video contact for the non-custodial parent.</p>`)}
  <h3>Relocation and children taken abroad</h3>
  <ul><li>If you fear she will take the child to another city or abroad, apply at once for an order restraining removal and for deposit of the child's passport.</li><li>India is not a party to the Hague Convention on international child abduction. Courts here decide on the child's welfare, not automatic return (<strong>Nithya Anand Raghavan v State, 2017</strong>).</li><li>Where a child is wrongfully removed, a habeas corpus petition in the High Court is possible in exceptional cases.</li></ul>
  ${warn('Things that lose custody cases', `<ul><li>Taking the child away from school or her home without an order.</li><li>Speaking badly of the mother to the child, or using the child as a messenger.</li><li>Missing visitation dates you asked for.</li><li>Stopping child maintenance because visits are denied. Enforce visitation through the court instead.</li></ul>`)}
  <p>If a visitation order is not followed, file an application for compliance with your log of visits and denials. Repeated wilful breach can be raised as contempt or as a reason to modify custody.</p>`, k:['Welfare of the child is the only test.','Apply early for a specific interim visitation schedule, including video calls.','Show your involvement and a concrete parenting plan.','Keep a visit log; never involve the child in the dispute.','Act at once if you fear relocation abroad.']},

 {id:'stridhan', t:'4.9 Stridhan, dowry articles and household property', m:9, b:`
  <p class="lead">Stridhan is the wife's absolute property. Disputes over jewellery and articles are one of the most common triggers for a criminal case, and one of the easiest to defuse if handled carefully and in writing.</p>
  <h3>What is and is not stridhan</h3>
  ${tbl(['Usually her stridhan','Usually not her stridhan'],[
   ['Jewellery and gifts given to her by her family, your family or friends, before, at or after marriage','Gifts given specifically to you or your parents'],
   ['Her own earnings and things bought with them','Property you bought with your own money, in your name'],
   ['Gifts given to her at her wedding, even if kept by your mother','Household items bought by you for joint use (these may be joint property)']])}
  <p>In <strong>Pratibha Rani v Suraj Kumar (1985)</strong> the Supreme Court held that stridhan remains the wife's absolute property, and the husband or his family holding it do so as trustees. Refusing to return it can amount to criminal breach of trust under ${A('bns','s.316 BNS')} (old s.406 IPC). Under the ${A('dpa','Dowry Prohibition Act')} (s.6), any dowry received by a person other than the woman must be transferred to her.</p>
  <h3>The legal routes</h3>
  <ul><li>${A('hma','s.27 HMA')}: in a divorce case, the court can order division of property presented at or about the time of marriage that belongs jointly to both.</li><li>${A('dv','s.19(8) DV Act')}: return of stridhan or valuables in a DV case.</li><li>A civil suit for recovery, or a criminal complaint under s.316 BNS.</li></ul>
  <h3>Returning stridhan safely</h3>
  ${flow([
   ['Make a written inventory','Every item: description, weight for jewellery, where it is (your house, a locker, with your mother), and who gave it. Photograph each item.'],
   ['Check the locker','If jewellery is in a bank locker, note whose name the locker is in and who has keys. Get the bank\'s locker access log if needed.'],
   ['Offer return in writing','A registered letter or email offering to return all her articles on a specific date, before the mediator, counsellor or police, or through the court. Keep proof.'],
   ['Return with an itemised receipt','Hand over against a receipt listing each item, signed by her or her authorised representative, ideally witnessed by the mediator or recorded in a court order. Video the handover.'],
   ['File the receipt in court','In every pending case, so the same items cannot be claimed again.']])}
  ${note('If she claims items you never had', `<p>Inflated lists are common: gold that was never given, cash that was never received. Do not sign or accept a list you dispute. Reply in writing setting out what you do hold, offer to return that, and deny the rest. Ask her to prove the disputed items: purchase bills, photos of the wedding showing the jewellery, bank withdrawals for cash.</p>`)}
  ${warn('Do not', `<ul><li>Hold back her jewellery as a bargaining chip. It strengthens a criminal case against you and your family.</li><li>Return items without a receipt, or in cash equivalent without a written agreement.</li><li>Let your mother keep items "for safety" once a dispute has started.</li></ul>`)}`, k:['Stridhan is her absolute property; holding it can be criminal breach of trust.','Make a dated, photographed inventory and offer return in writing.','Return only against an itemised signed receipt, and file it in every case.','Dispute inflated lists in writing and ask her to prove them.']},

 {id:'transfer', t:'4.10 Transfer petitions', m:9, b:`
  <p class="lead">Wives often ask to move the husband's case to the city where they now live, and the Supreme Court and High Courts often allow it, especially where she has young children or limited means. A well-prepared reply can defeat or soften a transfer.</p>
  <h3>Which court decides</h3>
  ${tbl(['Case type','Within the State','Between States'],[
   ['Civil (HMA, GWA)',A('cpc','s.24 CPC')+': High Court or District Judge',A('cpc','s.25 CPC')+': Supreme Court'],
   ['Criminal (s.85 BNS, DV)',A('bnss','s.447 BNSS')+' (old 407 CrPC): High Court',A('bnss','s.446 BNSS')+' (old 406 CrPC): Supreme Court']])}
  <h3>What courts weigh</h3>
  <ul><li>The wife's convenience is given significant weight, particularly where she has young children, no income, safety concerns, or would need to travel alone over long distances.</li><li>The husband's hardship also counts: dependent parents, health, a child living with him, job constraints.</li><li>Whether the husband offers to bear her travel and stay costs for each hearing.</li><li>Whether hearings can be held by video conference. In <strong>Santhini v Vijaya Venketesh (2018)</strong> the Supreme Court said video hearings can be used once settlement efforts fail, at the court's discretion.</li></ul>
  <h3>If she files a transfer petition</h3>
  ${flow([
   ['Note the stay','The court may stay your case while the transfer petition is pending. Track the transfer petition closely.'],
   ['File a counter affidavit','Show your hardship with documents, and that the case was filed where you last lived together.'],
   ['Offer alternatives','Travel and stay costs for her and a companion for each date, by bank transfer in advance; video appearance for routine dates; scheduling hearings to minimise her travel.'],
   ['Use mediation','The Supreme Court often refers transfer petitions to its mediation centre. Many matrimonial disputes settle there, sometimes with a consent divorce granted by the Supreme Court itself.']])}
  <h3>If you want to transfer her case</h3>
  <p>Husbands' transfer petitions succeed less often. You need strong reasons: your health, sole care of a child, a threat to your safety, or multiple cases in different places that should be heard together. Consolidating all cases between you in one court is a recognised ground.</p>`, k:['Civil transfers: s.24 / s.25 CPC. Criminal: s.446 / s.447 BNSS.','Offering travel costs and video appearance often defeats or softens a transfer.','The Supreme Court often refers transfer petitions to mediation.']},

 {id:'quash', t:'4.11 Quashing a criminal case', m:9, b:`
  <p class="lead">The High Court can quash an FIR or criminal proceedings under ${A('bnss','s.528 BNSS')} (old s.482 CrPC) to prevent abuse of process or to secure the ends of justice. It is a powerful remedy, but specialist work: use a lawyer.</p>
  <h3>Grounds</h3>
  <ul>
   <li><strong>No offence disclosed</strong>: the FIR or complaint, taken at face value, does not make out the offence. <strong>State of Haryana v Bhajan Lal (1992)</strong> lists categories, including where allegations are absurd or inherently improbable, and where the proceeding is manifestly attended with malice.</li>
   <li><strong>Vague, omnibus allegations against relatives</strong> without specific acts, dates or places (<strong>Kahkashan Kausar, 2022</strong>; <strong>Dara Lakshmi Narayana, 2024</strong>; <strong>Geeta Mehrotra, 2012</strong>; <strong>Preeti Gupta, 2010</strong>).</li>
   <li><strong>Counterblast</strong>: the complaint followed your divorce petition, legal notice or other step, and its timing and content show it was retaliatory.</li>
   <li><strong>Settlement</strong>: the High Court can quash even non-compoundable matrimonial offences where the parties have genuinely settled (<strong>B.S. Joshi v State of Haryana, 2003</strong>; <strong>Gian Singh v State of Punjab, 2012</strong>; <strong>Parbatbhai Aahir v State of Gujarat, 2017</strong>).</li>
  </ul>
  <h3>What the High Court will not do</h3>
  <p>It will not weigh evidence or decide disputed facts. If the allegations are specific and, if true, make out the offence, the court will usually leave you to the trial, where you can seek discharge or acquittal.</p>
  <h3>Steps</h3>
  ${flow([
   ['Collect the record','FIR, complaint, charge sheet and statements if filed, your documents showing the timing and context.'],
   ['Petition','A lawyer drafts the petition with grounds and annexures, and usually an application for interim protection: stay of arrest or of trial proceedings.'],
   ['Notice and hearing','The State and the complainant are heard. Hearings may take months; interim protection matters.'],
   ['Settlement route','A joint petition, or her affidavit of no objection, with both parties appearing in person or by video conference so the court is satisfied the settlement is genuine.']])}
  ${note('Settlement drafting', `<p>When you settle, the MoU should say she will cooperate with the quashing petition, sign and file an affidavit of no objection, and appear before the High Court when required. Keep the final payment until quashing is ordered.</p>`)}`, k:['s.528 BNSS is the quashing power.','Vague allegations against relatives and retaliatory complaints are strong grounds.','The High Court will not decide disputed facts.','Settlement can lead to quashing even for s.85 BNS.']},

 {id:'exec', t:'4.12 Execution, arrears and enforcing orders', m:8, b:`
  <p class="lead">An order is only as good as its enforcement. This works both ways: orders against you will be enforced strictly, and orders in your favour, such as visitation, return of your property or costs, can be enforced too.</p>
  <h3>Orders against you</h3>
  ${tbl(['Order','How it is enforced','What to do'],[
   ['s.144 BNSS maintenance','Warrant to levy the amount as a fine, attachment, and imprisonment of up to one month for each month unpaid ('+A('bnss','s.144(3)')+'). Arrears must be claimed within one year of falling due.','Pay on time; if you cannot, pay what you can and apply to modify. Appear on every date in a recovery case.'],
   ['HMA s.24 / s.25 maintenance','Execution as a decree: attachment of salary, bank accounts, property ('+A('cpc','Order XXI CPC')+').','Same. Courts may also refuse to hear your case further until you pay.'],
   ['DV Act monetary relief','The Magistrate can direct your employer or debtor to pay her directly (s.20(6)); breach of a protection order is an offence.','Comply; appeal or seek modification if the order is unjust.'],
   ['Custody and visitation','Execution, contempt, modification of custody.','Comply exactly.']])}
  <h3>Orders in your favour</h3>
  ${flow([['Certified copy','Apply for a certified copy of the order or decree.'],['Demand compliance','Write to her or her lawyer citing the order and asking for compliance by a date.'],['File execution','An execution petition in the court that passed the decree, under Order XXI CPC, with the certified copy, details of non-compliance and the relief sought (attachment, delivery of articles, costs).'],['Contempt, if wilful','For wilful disobedience, a civil contempt petition (see <a href="#m/settle/contempt">contempt</a>).']])}
  <ul><li>Time limit to execute most decrees: 12 years (Limitation Act, Article 136). Act much sooner in practice.</li><li>Visitation orders are best enforced by an application in the same court with your log of visits and denials.</li><li>Costs awarded to you can be recovered like any money decree.</li></ul>`, k:['Maintenance arrears lead to warrants, attachment and imprisonment; never default silently.','Orders in your favour can be executed under Order XXI CPC.','Keep certified copies and a log of every breach.']},

 {id:'nri', t:'4.13 When you or she live abroad', m:10, b:`
  <p class="lead">Many matrimonial disputes involve a husband working abroad or a wife who has moved overseas. Cross-border cases bring extra risks: passports, look out circulars, foreign divorce decrees that may not be valid in India, and children taken across borders.</p>
  <h3>If you live abroad and cases are filed in India</h3>
  <ul>
   <li><strong>Do not ignore summons.</strong> Courts can proceed ex parte in civil cases, and in criminal cases can issue warrants and declare you a proclaimed offender.</li>
   <li><strong>Appear through a lawyer or authorised representative</strong> where the law allows, and ask for exemption from personal appearance and for video conference appearance. Family courts increasingly allow this. A power of attorney holder can file documents and manage the case, but cannot give evidence of facts only you know.</li>
   <li><strong>Evidence from abroad</strong>: ask to give evidence by video conference, or for a commission to record evidence (${A('cpc','Order XXVI CPC')}).</li>
   <li><strong>Criminal case</strong>: get anticipatory bail before travelling to India, and check its conditions. A look out circular can be opened against an accused; if one is issued, a lawyer can apply to the court or the issuing authority.</li>
   <li><strong>Passport</strong>: the passport authority can refuse or impound a passport where criminal proceedings are pending in India (Passports Act s.10(3)(e)). Permission of the court where the case is pending is usually needed for issue or renewal.</li>
  </ul>
  <h3>Foreign divorce decrees</h3>
  <p>A divorce obtained abroad is not automatically valid in India. In <strong>Y. Narasimha Rao v Y. Venkata Lakshmi (1991)</strong> the Supreme Court held that a foreign matrimonial decree is generally recognised only if it was granted on a ground available under the law under which you married (for Hindus, the HMA), by a court whose jurisdiction the wife voluntarily and effectively accepted, or with her consent. A decree obtained abroad on grounds like "irretrievable breakdown", without her participation, may not be recognised.</p>
  ${warn('Remarrying on a foreign decree', `<p>If a foreign decree is not recognised in India, a second marriage can expose you to a bigamy complaint and leave her claims in India intact. Take advice before relying on a foreign divorce, or obtain a divorce in India.</p>`)}
  <h3>If she is abroad</h3>
  <ul><li>Service of summons abroad takes time; use her email and messaging channels where the court permits, and keep proof.</li><li>Ask the court to allow her appearance by video conference rather than adjourning repeatedly.</li><li>If she has taken the children abroad, act fast: see the custody lesson. India is not a Hague Convention party, so outcomes turn on welfare and on the foreign court's approach.</li></ul>`, k:['Never ignore Indian summons while abroad; ask for video appearance and exemption.','Get anticipatory bail before travelling to India in a criminal case.','A pending criminal case can affect your passport.','A foreign divorce may not be recognised in India (Narasimha Rao, 1991).']},

 {id:'laws', t:'4.14 Which law applies: Hindu, Special Marriage, Muslim, Christian, Parsi', m:9, b:`
  <p class="lead">This course is written mainly around the Hindu Marriage Act, which covers Hindus, Buddhists, Jains and Sikhs. If you married under the Special Marriage Act, or you are Muslim, Christian or Parsi, the divorce law is different. Many other laws apply to everyone.</p>
  <h3>Laws that apply regardless of religion</h3>
  <ul><li>Maintenance under ${A('bnss','s.144 BNSS')}.</li><li>The ${A('dv','DV Act')}.</li><li>Criminal law: ${A('bns','s.85 BNS')}, dowry law.</li><li>Guardianship of children under the ${A('gwa','Guardians and Wards Act')}.</li><li>The ${A('fca','Family Courts Act')}, ${A('cpc','CPC')}, ${A('bsa','BSA')} and Limitation Act.</li></ul>
  <h3>Divorce and related laws by personal law</h3>
  ${tbl(['Who','Law','Key points'],[
   ['Hindus, Buddhists, Jains, Sikhs',A('hma','Hindu Marriage Act, 1955'),'Covered throughout this course. Mutual consent after 1 year of separation (s.13B).'],
   ['Inter-faith couples, or anyone who married or registered under it',A('sma','Special Marriage Act, 1954'),'Divorce grounds in s.27 (similar to HMA); mutual consent under s.28 after 1 year of separation; no petition within 1 year of marriage (s.29).'],
   ['Muslims','Dissolution of Muslim Marriages Act, 1939; Muslim personal law; Muslim Women (Protection of Rights on Marriage) Act, 2019','A wife can seek dissolution on grounds in the 1939 Act. Triple talaq (talaq-e-biddat) is void (<strong>Shayara Bano v Union of India, 2017</strong>) and a criminal offence under the 2019 Act. Other forms of talaq and khula follow personal law. A divorced Muslim woman can still claim maintenance under s.144 BNSS (<strong>Mohd. Abdul Samad v State of Telangana, 2024</strong>).'],
   ['Christians','Indian Divorce Act, 1869','Grounds in s.10; mutual consent under s.10A after 2 years of separation.'],
   ['Parsis','Parsi Marriage and Divorce Act, 1936','Heard by special Parsi Matrimonial Courts; mutual consent available.']])}
  ${note('What carries over', `<p>The skills in this course, from written statements and income affidavits to evidence and cross-examination, apply in every family court. What changes is the specific ground for divorce and some time limits. If you are not under the HMA, check your Act on ${A('ic','India Code')} and adapt the roadmap.</p>`)}`, k:['Maintenance, DV, criminal and guardianship laws apply to everyone.','Divorce grounds and waiting periods differ by personal law.','Triple talaq is void and an offence; divorced Muslim women can claim under s.144 BNSS.']}
], quiz:[
 {q:'Her divorce petition says "the respondent and his mother demanded Rs 5 lakh". Your written statement says only "all allegations are false". What is the risk?', o:['None','A general denial may be treated as an admission; deny specifically with your version','The court will dismiss her petition'], a:1, w:'Order VIII CPC requires specific denial of each allegation.'},
 {q:'How long must you live separately before filing for mutual consent divorce under the HMA?', o:['6 months','1 year','2 years'], a:1, w:'s.13B HMA requires at least one year of separate living.'},
 {q:'In an RCR case, who must prove a reasonable excuse for living apart?', o:['The petitioner','The spouse who withdrew','Nobody'], a:1, w:'The Explanation to s.9 HMA puts the burden on the spouse who withdrew.'},
 {q:'Under Rajnesh v Neha, from when is maintenance normally payable?', o:['From the date of the order','From the date of application','From the date of marriage'], a:1, w:'The Supreme Court held maintenance is normally payable from the date of application.'},
 {q:'What happens if you breach a DV Act protection order?', o:['Nothing, it is a civil case','It is a cognisable offence under s.31 DV Act','The case is dismissed'], a:1, w:'Breach of a protection order is punishable with up to one year.'},
 {q:'Police call you about a s.85 BNS complaint. What protection applies first?', o:['Arrest is mandatory','A s.35(3) BNSS notice of appearance is normally issued instead of arrest','You must go abroad'], a:1, w:'Arnesh Kumar and s.35(3) BNSS: for offences up to 7 years, police normally issue a notice instead of arresting.'},
 {q:'What is the only test in a custody case?', o:['The father\'s income','The welfare of the child','Which parent filed first'], a:1, w:'Welfare of the child is paramount under HMGA s.13 and GWA s.17.'},
 {q:'How should stridhan be returned?', o:['Leave it at her parents\' door','Against an itemised signed receipt, ideally before a mediator or court','Sell it and pay her the value'], a:1, w:'A signed itemised receipt filed in court prevents repeat claims.'},
 {q:'She files a transfer petition in the Supreme Court. What often persuades the court not to transfer?', o:['Saying you are busy','Offering travel and stay costs and video appearance','Refusing to reply'], a:1, w:'Courts weigh the wife\'s hardship; meeting it with costs and video appearance helps.'},
 {q:'You obtained a divorce abroad on "irretrievable breakdown" without your wife participating. Is it automatically valid in India?', o:['Yes','Not necessarily (Y. Narasimha Rao, 1991)','Only if registered at the embassy'], a:1, w:'Foreign decrees are generally recognised only on grounds available under the marriage law and with proper submission to jurisdiction or consent.'}
]});
