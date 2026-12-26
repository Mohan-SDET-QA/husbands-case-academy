/* Shared course data: the module list (filled by js/modules/*.js), scenarios, glossary and checklists. */
const MODS = [];

const GLOSS = [
 ['Adjournment','Postponing a hearing to another date.'],['Affidavit','A written statement of facts sworn on oath before a notary or oath commissioner.'],['Amicus curiae','A lawyer appointed by the court to assist it.'],['Anticipatory bail','Bail granted before arrest, under s.482 BNSS (old 438 CrPC).'],['Caveat','A notice asking the court to hear you before passing an order in a case filed against you (s.148A CPC).'],['Cause list','Daily list of cases to be heard in each court.'],['Certified copy','An officially attested copy of an order or document, issued by the copying section.'],['Chargesheet','Police report filed after investigation stating offences against the accused.'],['Chief examination','Your own evidence, usually filed as an affidavit in civil cases.'],['CNR','Case Number Record — a unique 16-character ID for every case on eCourts.'],['Cognizable offence','An offence where police can register an FIR and investigate without a Magistrate\'s order.'],['Compoundable','An offence the parties can settle privately with court permission.'],['Condonation of delay','The court excusing a late filing for sufficient cause (s.5 Limitation Act).'],['Contempt','Wilful disobedience of a court order.'],['Counter / written statement','The respondent\'s reply to a petition.'],['Cross-examination','Questioning the other side\'s witness.'],['Decree','The formal final decision in a civil case.'],['Deponent','The person who swears an affidavit.'],['Discharge','Release of an accused before trial because the chargesheet shows no case.'],['Ex parte','A hearing or order without one party being present.'],['Execution petition','A petition to enforce a decree or order.'],['Exhibit','A document formally marked and admitted in evidence (e.g. Ex. R-1).'],['FIR','First Information Report — the police record of a complaint of a cognizable offence.'],['Interim / interlocutory order','A temporary order made while the main case continues.'],['Issues','The questions of fact and law the court frames for decision.'],['Judicial separation','A decree that spouses need not live together, without ending the marriage (s.10 HMA).'],['Jurisdiction','A court\'s power to hear a case — by place, subject and value.'],['Lok Adalat','A settlement forum whose awards are final and not appealable.'],['Memo of appearance','A note to the court that you appear in person, with your address for service.'],['Next date','The date fixed for the next hearing, noted on the order sheet.'],['Non-bailable','An offence where bail is at the court\'s discretion, not a right.'],['Order sheet','The running record of each hearing, kept in the court file.'],['Para-wise reply','Answering each numbered paragraph of the other side\'s pleading.'],['Party-in-person','A litigant who argues his own case without a lawyer.'],['Pleadings','The petition and written statement that set out each side\'s case.'],['Prayer','The relief you ask the court to grant, at the end of a pleading.'],['Process fee','The fee paid for the court to serve notices.'],['Quashing','A High Court order ending a criminal case at the threshold (s.528 BNSS).'],['RCR','Restitution of conjugal rights — a petition asking that the other spouse return to cohabitation (s.9 HMA).'],['Rejoinder','A reply to the other side\'s reply.'],['Revision','A higher court checking a lower court\'s order for legality, without a full appeal.'],['Service','Formal delivery of a notice or summons to a party.'],['Shared household','The home a woman lived in during a domestic relationship (s.2(s) DV Act).'],['SLP','Special Leave Petition — a request to the Supreme Court under Article 136.'],['Stridhan','Property given to a woman that belongs to her absolutely.'],['Summons','A court order requiring a person to appear.'],['Surety','A person who guarantees that an accused will appear in court.'],['Vakalatnama','The document authorising a lawyer to act for you — not needed when you appear in person.'],['Verification','The closing statement in a pleading confirming which facts are true to knowledge and which on belief.']
];

const CHECKS = [
 ['Hearing day','hd',['Checked the cause list and item number the night before','Complete file with index and all orders','Two extra copies of anything to be filed','Proof of service of documents on the other side','ID proof, pen, notebook','Money for court fee and copies','Notes: what today\'s date is for and three points to make','Phone silent on entering court']],
 ['Documents to collect','dc',['Marriage certificate, invitation, photos','Your salary slips, Form 16, ITRs for 3 years','Bank statements for 12–24 months','Proof of rent, EMIs, insurance, parents\' medical costs','Proof of maintenance or money already paid','Children\'s school and medical records','Messages and emails, with s.63 BSA certificates','Inventory of stridhan and household articles','A dated timeline of the marriage and separation','List of every case filed by either side, with numbers']],
 ['Income and assets affidavit (Rajnesh format)','ra',['Personal details, education and profession','All sources of income with proof','Movable and immovable assets','Liabilities and loans with EMIs','Dependants and their expenses','Monthly expenses of yourself','Details of other maintenance orders or cases','Signed, verified and sworn affidavit with documents']],
 ['After every order','ao',['Write down the next date and purpose','Download the order from eCourts within a few days','Apply for a certified copy if you may challenge it','Calculate the deadline to appeal or comply','Comply with every direction on time','Update your hearing log and payment log']]
];

/* More glossary terms, then keep the list alphabetical. */
GLOSS.push(
 ['Parental alienation','A child\'s unjustified rejection of one parent, caused by the other parent\'s conduct. Courts look at specific behaviour and its effect, not the label.'],
 ['Parenting plan','A detailed written schedule and set of rules for each parent\'s time, decisions and communication about the child.'],
 ['Compensatory visitation','Extra time ordered to make up for visits that were wrongly denied.'],
 ['Supervised visitation','Contact in the presence of a counsellor or in a court\'s children\'s room, often as a first step after a long gap.'],
 ['Joint guardianship','An order that both parents share major decisions about the child, whoever the child lives with.'],
 ['Closing a right','An order that a party has lost the chance to take a step (filing a written statement, leading evidence, cross-examining) after repeated failure.'],
 ['Costs for delay','Money a court orders a party to pay for causing an adjournment (Order XVII Rule 1 and s.35B CPC). Under s.35B, payment is a condition for that party to proceed.'],
 ['Last opportunity','An order granting time "as a last opportunity"; further time after it is much harder to obtain.'],
 ['Time-bound direction','A High Court order directing a lower court to decide a case or application within a fixed period.'],
 ['Waiver of the cooling-off period','An order dispensing with the six-month wait between the first and second motions in a mutual consent divorce (Amardeep Singh v Harveen Kaur, 2017).'],
 ['Ad interim order','A temporary order made until the next date, often before the other side is heard.'],
 ['Admission and denial','The stage where each side states which of the other\'s documents it accepts as genuine.'],
 ['Alimony (permanent)','Maintenance ordered at or after a divorce decree, as a lump sum or periodic payment (s.25 HMA).'],
 ['Arrears','Unpaid maintenance. Under s.144 BNSS, arrears must be claimed within one year of falling due.'],
 ['Article 227','The High Court\'s power to supervise lower courts, used to challenge some interim orders.'],
 ['Bailable / non-bailable','For a bailable offence bail is a right; for a non-bailable offence it is at the court\'s discretion. s.85 BNS is non-bailable.'],
 ['Balance of convenience','For an injunction: whether refusing the order would harm you more than granting it would harm the other side.'],
 ['Charge','The formal accusation framed by a criminal court before trial; the accused pleads guilty or not guilty to it.'],
 ['Closure report','A police final report saying no offence is made out. The complainant can file a protest petition against it.'],
 ['Cognisance','The court formally taking notice of an offence so that criminal proceedings can begin.'],
 ['Commission (for evidence)','An order appointing someone to record evidence outside court, for example of a witness abroad (Order XXVI CPC).'],
 ['Cooling-off period','The six-month wait between the first and second motion in mutual consent divorce (s.13B(2) HMA), which can be waived.'],
 ['Counselling','Sessions with a family court counsellor, usually at the start of a case, to explore reconciliation or settlement.'],
 ['Counter-claim','A claim by the respondent for his own relief within the same case, such as divorce on his grounds.'],
 ['Deposition','The written record of a witness\'s evidence in court, read over and signed by the witness.'],
 ['Desertion','Leaving a spouse without reasonable cause or consent, intending to end cohabitation. A divorce ground after two years.'],
 ['Discovery','A procedure to make the other side disclose and produce documents in their possession (Order XI CPC).'],
 ['Dismissed for default','A case dismissed because the party who filed it did not appear. It can be restored (Order IX Rule 9 CPC).'],
 ['Domestic Incident Report (DIR)','A report by a Protection Officer about alleged domestic violence.'],
 ['Exemption from personal appearance','Permission not to attend court on a particular date, usually with a lawyer or representative present.'],
 ['Habeas corpus','A writ asking a court to direct that a person held, including a child, be produced before it.'],
 ['Hearsay','Evidence of what someone else said about events the witness did not see. Usually of little weight.'],
 ['Hostile witness','A witness who turns against the party who called them. The court can permit that party to cross-examine them.'],
 ['In camera','Proceedings held privately, not in open court (s.11 FCA, s.16 DV Act).'],
 ['Interrogatories','Written questions to the other side, answered on affidavit (Order XI CPC).'],
 ['Leading question','A question that suggests its answer. Allowed in cross-examination, not usually in chief (s.146 BSA).'],
 ['Legal aid','Free legal services through Legal Services Authorities for eligible persons.'],
 ['Look out circular (LOC)','An alert at airports and borders that can stop an accused person from leaving India.'],
 ['Mediation','A confidential process in which a neutral mediator helps the parties reach a settlement.'],
 ['Mentioning','Briefly raising an urgent matter before the judge to ask for urgent listing or a direction.'],
 ['MoU (settlement agreement)','The written terms of a settlement, usually signed in mediation and placed before the court.'],
 ['Natural guardian','The legal guardian of a minor by law. Under s.6 HMGA, the father, and after him the mother.'],
 ['Notice to appear (s.35(3) BNSS)','A police notice to appear for questioning instead of arrest (old s.41A CrPC).'],
 ['Omnibus allegations','General allegations against several people without specific acts, dates or places. A ground for quashing.'],
 ['Passed over','A case set aside to be called again later the same day.'],
 ['Prima facie','On first view; enough to show a serious question to be tried.'],
 ['Protection Officer','An officer under the DV Act who assists the court and the aggrieved person and prepares reports.'],
 ['Protection order','An order under s.18 DV Act restraining acts of domestic violence. Breach is an offence (s.31).'],
 ['Res judicata','The rule that a matter finally decided between the same parties cannot be reopened in a new case.'],
 ['Restoration','Reviving a case dismissed for default.'],
 ['Review','Asking the same court to correct an error apparent on the record (Order XLVII CPC).'],
 ['Rajnesh affidavit','The affidavit of assets and liabilities both spouses must file in maintenance cases (Rajnesh v Neha, 2020).'],
 ['Stay','An order pausing a case or the operation of an order.'],
 ['Substituted service','Service by newspaper publication or other means when ordinary service fails (Order V Rule 20 CPC).'],
 ['Suggestion','In cross-examination, putting your version to a witness: "I suggest that...". Recorded as "It is wrong to suggest that...".'],
 ['Transfer petition','An application to move a case to another court (s.24/25 CPC; s.446/447 BNSS).'],
 ['Undertaking','A promise made to the court. Breaking it can be contempt.'],
 ['Visitation (access)','Time a non-custodial parent spends with the child under a court order or agreement.'],
 ['Warrant','A court order directing police to arrest a person or recover an amount.'],
 ['Withdrawal','Ending a case at the request of the party who filed it (Order XXIII CPC for civil cases).'],
 ['Zero FIR','An FIR registered at any police station regardless of where the offence occurred, later transferred.']
);
GLOSS.sort((a, b) => a[0].localeCompare(b[0]));

/* More checklists. */
CHECKS.push(
 ['Father\'s weekly routine','fa',['Attended every scheduled visit and call, on time','Wrote the contact log entry the same day','Confirmed any refusal or change in writing','Paid child maintenance or school fees and saved the receipt','Checked school messages and upcoming events','Spoke of the mother respectfully in front of the child','Did not discuss the case with the child','Kept extended family to the same rules']],
 ['Before every hearing: keep the case moving','sp',['Read the last order sheet on eCourts and noted the stage','Wrote down the one step that must happen today','Filed any step that is yours before the date','Prepared a one-line objection to any adjournment she may seek','Brought the date chart of earlier adjournments','Ready to ask for last opportunity, costs, or closure of her right','Ready to ask for a short next date','After the hearing: checked the order sheet records who was ready']],
 ['First 30 days as respondent','fr',['Noted the first date, court and case number in your calendar','Appeared and filed a memo of appearance','Collected full copies of the petition and every document','Searched eCourts for any other case against you or your family','Started a master chronology with dates and documents','Collected salary slips, Form 16, ITRs and 12 months of bank statements','Prepared the Rajnesh assets and liabilities affidavit','Diarised the written statement deadline','Consulted a lawyer or DLSA if a criminal case is possible','Stopped all contact with her except about the children, in writing']],
 ['Police notice or station visit','pv',['Read the FIR or complaint fully','Consulted a lawyer about anticipatory bail','Carried ID and copies (not originals) of key documents','Prepared a short written statement','Informed a family member where you are going','Got a stamped receipt for documents handed over','Noted officer\'s name and times','Did not sign anything you had not read']],
 ['Before your evidence date','ev',['Chief affidavit filed and served','Exhibit list matches the affidavit numbering','Originals and two copy sets ready','s.63 BSA certificates for every electronic record','Reread your pleading, affidavit and every exhibit','Listed the five hardest questions and your truthful answers','Practised being cross-examined for an hour','Witnesses informed of the date; summons served where needed']],
 ['Before cross-examining her','cx',['Collected every statement she has made in every case','Contradiction chart complete','Four to six chapters chosen, each tied to an issue','Questions written: short, leading, one fact each','Documents tabbed in the order you will use them','Suggestions written for the end of each chapter','One-line theory of your case written at the top']],
 ['Visitation day','vd',['Arrived on time at the agreed place','Messaged before and after to record attendance','Did not discuss the case with the child','Returned the child on time','Logged the visit, any delay or denial, with proof']],
 ['Before signing a settlement','ss',['Every pending case listed by number with how it ends','Payments tied to stages, largest at second motion or after quashing','Payment mode: demand draft or bank transfer only','Stridhan inventory and receipt clause','Detailed visitation schedule','No-admission and no-further-cases clauses','Refund clause if consent is withdrawn','Taken the draft home and read it fully before signing']],
 ['After losing an order','al',['Applied for a certified copy the same day','Calculated the deadline for appeal or revision','Complied with the order meanwhile','Listed each finding and the record that contradicts it','Decided on remedy: appeal, revision, review or Article 227','Prepared stay and condonation applications if needed']]
);
