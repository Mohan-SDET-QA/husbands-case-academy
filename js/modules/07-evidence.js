/* Module 7: evidence. Content only; helpers come from js/links.js. */
MODS.push({id:'evidence', title:'Evidence and cross-examination', sum:'The trial stage in depth: burden of proof, your chief affidavit, digital evidence, summoning witnesses, proving income, preparing and conducting cross-examination, surviving her lawyer\'s cross, and handling objections.', lessons:[
 {id:'burden', t:'What you must prove, and what she must prove', m:7, b:`
  <p class="lead">Before you collect a single document, know what the court needs to decide and who has to prove it. Most self-represented husbands lose evidence battles not because their evidence is weak, but because they prove things nobody has to decide and leave out the things the judge must decide.</p>
  <h3>The issues decide everything</h3>
  <p>After pleadings close, the court frames <strong>issues</strong> under ${A('cpc','Order XIV CPC')}: the precise questions the trial will answer. Typical issues in a husband's case:</p>
  <ul><li>Whether the respondent treated the petitioner with cruelty after the marriage. (OPP: onus on petitioner)</li><li>Whether the respondent has deserted the petitioner for a continuous period of two years before the petition. (OPP)</li><li>Whether the petitioner is entitled to maintenance, and if so, at what rate. (OPP)</li><li>Whether the petitioner is able to maintain herself. (OPR: onus on respondent)</li><li>Relief.</li></ul>
  <p>Every affidavit, every document and every question in cross-examination must connect to one of these issues. Write the issues at the top of your case file and tag each piece of evidence with the issue number it proves.</p>
  ${note('You can propose issues', `<p>On the date fixed for framing issues, hand up a short list of proposed issues drawn from your pleading. If an important issue is missing (for example, whether she can maintain herself, or whether she left without reasonable cause), ask the court to frame it. Issues can be added or amended later under Order XIV Rule 5 CPC, but it is far easier to get them right the first time.</p>`)}
  <h3>Who carries the burden</h3>
  <p>The basic rule (${A('bsa','s.104 BSA')}, old s.101 Evidence Act) is that whoever asserts a fact must prove it. If she alleges cruelty or dowry demands, she must prove them. If you allege desertion or that she earns, you must prove it.</p>
  ${tbl(['Proceeding','Standard of proof','What this means for you'],[
   ['Divorce, RCR, custody (civil)','Preponderance of probabilities: which version is more likely. <strong>N.G. Dastane v S. Dastane (1975)</strong> held that cruelty in matrimonial cases is judged on this civil standard.','You do not need to prove things beyond doubt. A consistent, documented version usually beats a vague one.'],
   ['Maintenance under s.144 BNSS, HMA s.24','Summary inquiry on affidavits and documents.','Your income affidavit and her income evidence matter more than oral testimony.'],
   ['DV Act case','Civil standard, though heard in a Magistrate\'s court.','Specific, dated replies to each allegation are essential.'],
   ['498A / s.85 BNS trial','Beyond reasonable doubt. The prosecution must prove guilt; you need not prove innocence.','Your job is usually to show doubts: delay, vagueness, contradictions, absence of independent witnesses.']])}
  ${warn('Presumptions that shift the burden', `<p>In a few situations the law presumes facts against the husband. If a wife dies of unnatural causes within seven years of marriage and there is evidence of cruelty or dowry harassment "soon before" her death, the court presumes dowry death (old s.113B Evidence Act, now in the BSA). These are serious criminal matters. If one applies, do not represent yourself: engage a criminal lawyer or ask the court for a legal aid lawyer.</p>`)}
  <h3>Pleadings fence in the evidence</h3>
  <p>A court generally will not act on evidence about a fact that was never pleaded. If your written statement does not say "she left on 3 March 2023 taking her jewellery", you cannot bring witnesses to prove it later without amending. Before trial, reread your pleading and her pleading side by side and list:</p>
  <ul><li><strong>Admitted facts</strong>: facts both sides accept (date of marriage, child's birth). These need no proof. Do not waste time on them.</li><li><strong>Disputed facts</strong>: the real battleground. Each needs evidence.</li><li><strong>Facts you forgot to plead</strong>: if they matter, apply for amendment under ${A('cpc','Order VI Rule 17 CPC')} before trial begins. After trial starts, amendment is allowed only if you could not have raised the point earlier despite due diligence.</li></ul>`, k:['Write the framed issues at the top of your file; tag every exhibit to an issue.','Whoever asserts a fact must prove it.','Civil cases are decided on probabilities; criminal cases need proof beyond reasonable doubt.','Evidence on facts not pleaded is usually ignored. Amend before trial if needed.']},

 {id:'chief', t:'Your chief affidavit and exhibits', m:10, b:`
  <p class="lead">In civil and family court cases your examination-in-chief is filed as an affidavit (${A('cpc','Order XVIII Rule 4 CPC')}). It is the one place where you tell your whole story in your own words, without interruption. Treat it as the most important document you will write in the case.</p>
  <h3>How family courts take evidence</h3>
  <ul><li>${A('fca','Section 14 Family Courts Act')} lets a family court receive any report, statement or document that helps it deal with the dispute effectively, even if it would not be strictly admissible under the BSA.</li><li>Section 15 FCA lets the court record only a memorandum of the substance of the evidence rather than every word.</li><li>Section 16 FCA allows evidence of a formal character to be given by affidavit.</li></ul>
  <p>This flexibility cuts both ways. Her evidence can also come in loosely. Your answer is to make your own evidence precise, dated and documented, so it stands out against vague allegations.</p>
  <h3>Structure of a strong affidavit</h3>
  ${flow([
   ['Cause title and heading','Same as the petition, then "Affidavit of evidence of [name], Respondent Witness No. 1 (RW-1), under Order XVIII Rule 4 CPC".'],
   ['Who you are','Age, education, occupation, address, and that you are the respondent and know the facts personally.'],
   ['Chronology','Numbered paragraphs in date order: marriage, where you lived, each disputed incident, the date she left, every attempt to bring her back, notices and complaints.'],
   ['Answer each allegation','For each allegation in her petition, a paragraph stating what actually happened, with the exhibit that supports it: "The allegation in para 7 of the petition that I demanded Rs 5 lakh in May 2022 is false. On that date I was in Pune for work, as shown by my office attendance record, Ex. RW-1/4."'],
   ['Exhibit list','A table at the end: exhibit number, description, original or copy, and where the original is.'],
   ['Verification','"Verified at [place] on [date] that the contents of paras 1 to 42 are true to my knowledge." Sign before an oath commissioner or notary, as your court requires.']])}
  ${tpl('tpl-chief',`IN THE COURT OF THE PRINCIPAL JUDGE, FAMILY COURT, [CITY]
[Petition] No. ____ of 20__
[Wife's name] ....... Petitioner
versus
[Your name] ......... Respondent

AFFIDAVIT OF EVIDENCE OF [YOUR NAME], RW-1
(Under Order XVIII Rule 4 CPC)

I, [name], aged __, son of [father's name], residing at [address], state on oath:

1. I am the respondent in this case and know the facts personally. I make this affidavit as my evidence in chief.
2. The petitioner and I were married on [date] at [place] according to Hindu rites. The wedding card and photographs are Ex. RW-1/1 (colly).
3. After the marriage we lived at [address] until [date].
4. [One paragraph for each event, in date order. Name the exhibit that proves it.]
...
__. The allegation in para __ of the petition that [quote it] is false because [specific facts], as shown by Ex. RW-1/__.
...
__. I rely on the documents listed below, which I produce in original or, where stated, as certified copies.

LIST OF EXHIBITS
RW-1/1  Wedding card and photographs  Original
RW-1/2  WhatsApp chat export with s.63 BSA certificate  Copy + certificate
...

DEPONENT

VERIFICATION
Verified at [place] on [date] that the contents of paras 1 to __ are true to my personal knowledge and nothing material has been concealed.

DEPONENT`)}
  <h3>Writing rules that judges notice</h3>
  <ul><li><strong>Facts, not adjectives.</strong> "She shouted at my mother" is weak. "On 14 August 2022 at about 9 pm, in the kitchen, she told my mother 'leave this house or I will file a case', in front of my sister Priya" is evidence.</li><li><strong>Personal knowledge only.</strong> What you saw, heard, did. What someone told you is hearsay. Either bring that person as a witness or say clearly who told you and when.</li><li><strong>Match your pleading.</strong> An affidavit that adds new stories not in your written statement will be attacked as an afterthought. One that contradicts your own pleading is worse.</li><li><strong>No abuse, no character attacks</strong> unrelated to an issue. They reduce your credibility and can be struck off.</li><li><strong>One fact per paragraph</strong>, so the court and her lawyer can refer to it by number.</li></ul>
  <h3>Exhibits: marking, originals and objections</h3>
  <ul><li>Documents are marked when you tender them in the witness box: RW-1/1, RW-1/2 and so on (some courts use Ex. R-1, R-2). Keep the same numbering in your affidavit.</li><li>Bring <strong>originals</strong> to court on the day of evidence, with two photocopy sets. The court compares and returns most originals, keeping copies on record.</li><li>A document you did not file with your written statement can be produced later only with the court's leave (Order VIII Rule 1A and Order VII Rule 14 CPC). File an application explaining why it was not produced earlier, before your evidence date.</li><li>If her lawyer objects to a document, ask that it be <strong>marked subject to objection</strong>. In <strong>Bipin Shantilal Panchal v State of Gujarat (2001)</strong> the Supreme Court said trial courts should normally do this and decide the objection at the final stage, so the trial is not held up.</li></ul>
  <h3>On the day: in the witness box</h3>
  ${flow([['Oath','You take oath or affirmation. Speak clearly.'],['Confirm the affidavit','"I am the deponent. This is my affidavit of evidence. It bears my signature. The contents are true. I rely on Ex. RW-1/1 to RW-1/18."'],['Tender documents','Hand originals to the court staff as each is marked.'],['Additional chief, if allowed','If something happened after the affidavit was filed (a new message, a missed visitation date), ask permission to give brief additional evidence on it.'],['Cross-examination begins','Covered in the lesson on surviving her lawyer\'s cross.']])}`, k:['Your chief affidavit is your whole case in your words: make it dated, specific and documented.','Answer every allegation in her petition by paragraph number.','Bring originals plus two copy sets on evidence day.','Ask for disputed documents to be marked subject to objection (Bipin Shantilal Panchal, 2001).']},

 {id:'digital', t:'WhatsApp, emails, call recordings and other digital evidence', m:10, b:`
  <p class="lead">Most matrimonial evidence today lives on phones. It is also the evidence most often rejected, because husbands produce screenshots without the certificate the law requires, or produce recordings nobody can authenticate.</p>
  <h3>The legal rules</h3>
  ${tbl(['Rule','What it means'],[
   [A('bsa','s.63 BSA')+' (old s.65B Evidence Act)','A printout, copy or extract of an electronic record is admissible only with a certificate in the form in the BSA Schedule. Part A is signed by the person in charge of the device; Part B by an expert. The certificate describes the device, how the copy was made and the hash value of the file.'],
   ['<strong>Anvar P.V. v P.K. Basheer (2014)</strong>','Electronic copies without a 65B certificate are not admissible as secondary evidence.'],
   ['<strong>Arjun Panditrao Khotkar v Kailash Gorantyal (2020)</strong>','The certificate is mandatory when you rely on a copy. It is not needed if you produce the original device itself in court and prove it. A certificate missed at first can be filed later, while the trial is still going, at the court\'s discretion.'],
   ['<strong>Vibhor Garg v Neha (2025)</strong>','Phone calls one spouse secretly recorded with the other are admissible in matrimonial proceedings, subject to relevance, identification of voices and accuracy of the recording.'],
   [A('fca','s.14 Family Courts Act'),'A family court can receive material that would not be strictly admissible. But do not rely on this to skip the certificate: the other side will attack weight and authenticity, and an appeal court may take a stricter view.']])}
  <h3>Preserving evidence the right way</h3>
  ${flow([
   ['Freeze the original','Keep the phone that holds the chats or recordings. Do not factory-reset, sell or exchange it. If you must change phones, keep the old one switched off in a safe place.'],
   ['Export, do not screenshot only','Use WhatsApp\'s "Export chat" with media for the full thread. Screenshots alone invite the argument that you cropped out context.'],
   ['Back up in two places','For example an encrypted external drive and a cloud account only you control. Note the date of each backup.'],
   ['Record file details','For each key file: file name, size, date created, and a hash value (SHA-256). Free tools generate this; a cyber expert will do it for the Part B certificate.'],
   ['Transcribe and translate','Typed transcript of each recording with timestamps (00:01:15) and speaker names. If not in the court language, add a translation and state who translated it.'],
   ['Select, do not dump','Pick the 10 to 30 messages and recordings that prove a specific issue. Bulky dumps annoy the court and hide your best material.']])}
  <h3>Kinds of digital evidence and how to get each</h3>
  ${tbl(['Evidence','How to obtain and prove it'],[
   ['WhatsApp / SMS / email you hold','Export, print relevant parts, file with s.63 certificate. Bring the phone on evidence day in case the court wants to see it.'],
   ['Call recordings you made','Audio file on pen drive plus transcript plus certificate. Be ready to identify both voices in the box.'],
   ['Call detail records (CDRs)','Only the telecom company has these. Apply to the court to summon the nodal officer with records and a s.63 certificate. Companies keep records for a limited period, so apply early.'],
   ['Her social media posts','Screenshot with URL and date visible, plus your certificate. Posts showing a job, business, travel or income are often decisive in maintenance cases. Posts can be deleted, so capture them as soon as you see them.'],
   ['Bank and UPI transfers','Certified bank statements (banks issue them under the Bankers\' Books Evidence Act). Highlight transfers to her account, rent, EMIs, school fees.'],
   ['CCTV footage','Ask the building or shop owner in writing to preserve it immediately. Most systems overwrite in 7 to 30 days. If they refuse, apply to court for a preservation direction.'],
   ['Photographs and videos','Keep originals with metadata (date, location). Prints alone lose that information.']])}
  ${warn('Stay legal', `<p>Recording a call you are part of is one thing. Hacking her phone or email, installing spyware or tracking apps, logging into her accounts, or recording her privately in a bedroom or bathroom are different: they can be offences under the Information Technology Act and the BNS, and evidence obtained that way can damage your credibility and your case. Use only what came to you lawfully.</p>`)}
  ${tpl('tpl-63',`CERTIFICATE UNDER SECTION 63(4)(c) OF THE BHARATIYA SAKSHYA ADHINIYAM, 2023
PART A (to be filled by the party)

I, [name], son of [father's name], aged __, residing at [address], state:

1. I produce the electronic record(s) described below:
   [e.g. WhatsApp chat export between my number +91XXXXXXXXXX and +91XXXXXXXXXX for the period 1.1.2022 to 31.12.2023, 1 PDF, 46 pages; audio file REC_20230305.m4a, 4 min 12 sec]
2. The record was produced from the following device: [make, model, IMEI / serial number], which was in my lawful control and regularly used by me during the relevant period.
3. During that period the device was operating properly. [If not, state any period when it was not and confirm this did not affect the record.]
4. The copy was made by [method, e.g. WhatsApp "Export chat" to email, then saved to pen drive; or direct USB transfer] on [date].
5. Hash value of each file (SHA-256): [value]

Signed: __________   Date: __________   Place: __________

[Part B is completed and signed by an expert. Use the exact Schedule format from the official BSA text on India Code.]`)}`, k:['Every electronic copy needs a s.63 BSA certificate (Anvar 2014; Arjun Panditrao 2020).','Keep the original device; export full chats, not just screenshots.','Spousal call recordings are admissible (Vibhor Garg, 2025), but you must identify the voices.','Apply early for CDRs and CCTV before they are deleted.','Never hack, spy or log into her accounts.']},

 {id:'witness', t:'Summoning witnesses and documents', m:8, b:`
  <p class="lead">Your own word is one version against hers. Independent witnesses and documents from neutral sources such as banks, employers and schools are what tip a balanced case.</p>
  <h3>The CPC steps (family court and civil cases)</h3>
  ${flow([
   ['File a list of witnesses','Under Order XVI Rule 1 CPC, file it within 15 days after issues are framed. It should name each witness and say briefly why you need them. A witness not on the list needs the court\'s permission later.'],
   ['Apply for summons','For each witness who will not come voluntarily, apply for summons and deposit their travel and daily expenses (Order XVI Rule 2). The court sets the amount.'],
   ['Bring willing witnesses yourself','Under Order XVI Rule 1A you can bring a witness without a summons, provided they are on your list.'],
   ['Summon documents','A summons can direct a person, such as her employer\'s HR head or a bank manager, only to produce documents (Order XVI Rule 6), without giving oral evidence.'],
   ['Discovery from her','Under '+A('cpc','Order XI CPC')+' you can apply to ask her written questions (interrogatories) on oath, and to make her disclose and produce documents in her control, such as salary slips, appointment letters and bank statements.'],
   ['Notice to admit or produce','Under Order XII you can serve notice asking her to admit documents or facts. Unreasonable refusal can be punished in costs.']])}
  <h3>In criminal cases (498A / s.85 BNS, DV appeals)</h3>
  <ul><li>You present defence evidence after the prosecution closes its evidence and after your statement as an accused is recorded.</li><li>To get a document or record produced, apply under ${A('bnss','s.94 BNSS')} (old s.91 CrPC).</li><li>You may give evidence yourself as a defence witness, but you cannot be forced to. Decide this with care, because you will then face cross-examination by the prosecutor.</li></ul>
  <h3>Choosing your witnesses</h3>
  ${tbl(['Good witness','Risky witness'],[
   ['A neighbour who saw her leave with packed bags on a particular date','Your mother, on events where she is an accused in the FIR. She will be treated as an interested witness, and her cross can open new allegations.'],
   ['The colleague who was with you on a date she says you assaulted her','A friend who "heard" things only from you. That is hearsay, of little value.'],
   ['The school principal or class teacher on who attends PTMs, for custody','Anyone you have not spoken to recently, who may surprise you in the box.'],
   ['A bank officer proving the transfers you made to her account','Anyone you would have to persuade to say something they are unsure about.']])}
  ${warn('Never tutor a witness', `<p>You may tell a witness what the case is about and what questions to expect. You must not tell them what to say. Tutored witnesses usually collapse in cross-examination, and inducing false evidence is an offence. Ask each witness: "Tell me only what you personally saw or heard, and the date."</p>`)}
  ${tpl('tpl-summons',`IN THE COURT OF ________________
[Case number]
[Parties]

APPLICATION UNDER ORDER XVI RULES 1 AND 2 READ WITH ORDER XVI RULE 6 CPC FOR SUMMONING WITNESSES AND DOCUMENTS

The respondent respectfully submits:

1. The issues in this case were framed on [date]. The respondent filed his list of witnesses on [date].
2. Issue No. __ concerns whether the petitioner is able to maintain herself. The petitioner has stated on affidavit that she is unemployed.
3. The respondent has reason to believe that the petitioner has been employed with [company name, address] since [month, year], as shown by [her LinkedIn profile / message dated ___].
4. The evidence of the HR Manager of [company], with the petitioner's appointment letter, salary slips from [date] to date and Form 16, is necessary for the just decision of Issue No. __.

PRAYER
(a) Summon the HR Manager / authorised officer of [company], [address], to appear on the next date with the documents listed above;
(b) Fix expenses, which the respondent undertakes to deposit;
(c) Pass any other order the court thinks fit.

[Place, date]                         RESPONDENT IN PERSON`)}`, k:['File your witness list within 15 days of issues being framed (Order XVI Rule 1).','Neutral sources such as banks, employers and schools outweigh family members.','Use Order XI interrogatories and discovery to make her disclose documents.','Prepare witnesses; never tell them what to say.']},

 {id:'income', t:'Proving her income and your real means', m:9, b:`
  <p class="lead">In maintenance cases, the amount turns almost entirely on two facts: what you really earn and what she really earns or can earn. Both are proved by documents, not speeches.</p>
  <h3>The Rajnesh v Neha framework</h3>
  <p>In <strong>Rajnesh v Neha (2020)</strong> the Supreme Court made it mandatory for <em>both</em> parties in every maintenance proceeding to file an affidavit disclosing assets and liabilities in a prescribed format. It also said:</p>
  <ul><li>Maintenance is normally payable from the date of application.</li><li>Where a wife claims under several laws (s.144 BNSS, DV Act, HMA s.24/25), the amount ordered in one proceeding must be considered and adjusted in the next. You must disclose earlier orders, and so must she.</li><li>Relevant factors include the parties' status, reasonable needs, the husband's income and liabilities, other dependants such as elderly parents, and the wife's own income or earning capacity.</li></ul>
  ${warn('Be honest about your own income', `<p>Courts see understated incomes every day. If your affidavit says Rs 25,000 a month but your bank statement shows Rs 80,000 in credits, or your lifestyle on social media does not match, the court may disbelieve everything else you say and can draw an adverse inference. A false affidavit can also lead to perjury proceedings. Disclose truthfully and fight on the deductions and liabilities you can genuinely prove.</p>`)}
  <h3>Proving your genuine liabilities</h3>
  <ul><li><strong>Statutory deductions:</strong> income tax, PF and professional tax from salary slips and Form 16. Ask for maintenance to be calculated on net income.</li><li><strong>Loans:</strong> home or vehicle loan statements showing EMIs. Courts give more weight to loans taken before the dispute than to new ones.</li><li><strong>Dependent parents:</strong> their age, lack of independent income (pension statements or an affidavit), medical bills. Rajnesh v Neha recognises these.</li><li><strong>Payments already made:</strong> rent, school fees, insurance premiums or money sent to her account since separation. Ask for these to be adjusted.</li><li><strong>Job loss or pay cut:</strong> termination letter, revised salary letter, and proof you are actively looking for work. Courts are sceptical of a resignation timed with the case.</li></ul>
  <h3>Proving her income or earning capacity</h3>
  ${tbl(['Fact to prove','Evidence that usually works'],[
   ['Her qualifications','Degree certificates exchanged at marriage, matrimonial profile (biodata, matrimony site screenshot), her own pleadings'],
   ['Past employment','Appointment and relieving letters, old salary slips, Form 16, EPFO passbook entries, LinkedIn history'],
   ['Present employment','Summons to employer\'s HR (see previous lesson), LinkedIn, office ID photos, posts about work, Order XI interrogatories asking her directly'],
   ['Business or freelance income','GST registration (public search), shop listings, Instagram business pages, payment QR codes, client reviews'],
   ['Assets and rental income','Property documents, rent agreements, her bank statements through discovery'],
   ['Support from her family','Usually not relevant: the law looks at her own means. Do not build your case on it.']])}
  ${note('What courts have said about earning capacity', `<p>Courts are divided on this, and the Supreme Court has warned against treating mere ability to work as a reason to deny maintenance. In <strong>Shailja v Khobbanna (2018)</strong> it said that being capable of earning is not the same as actually earning. Your strongest position is therefore to prove <em>actual</em> income, or a recent history of well-paid work given up without good reason, rather than to argue in general that "she is educated and can work".</p>`)}
  <h3>Cross-examination on income: sample questions</h3>
  ${tpl('tpl-incomecross',`[All questions short and leading. Have each document ready.]

1. You completed your MBA from [college] in [year]?
2. Before marriage you worked at [company] as [designation]?
3. Your salary there was about Rs ____ a month?   [Show old salary slip, Ex. RW-1/9]
4. You resigned on [date]?   [Show relieving letter]
5. Your LinkedIn profile today shows you as "[designation] at [company]"?   [Show printout with certificate]
6. That profile was updated in [month, year]?
7. You did not mention this employment in your affidavit dated [date]?
8. You have a savings account with [bank]?
9. You have not filed statements of that account in this court?
10. I suggest that you are presently employed and earning about Rs ____ a month.
11. I suggest that you have concealed your income from this court.`)}`, k:['Both sides must file a Rajnesh v Neha assets and liabilities affidavit.','Disclose your real income; fight on deductions and liabilities you can document.','Prove her actual income with documents from neutral sources.','Capable of earning is not the same as earning (Shailja v Khobbanna, 2018).']},

 {id:'prep', t:'Preparing for cross-examination: the contradiction chart', m:9, b:`
  <p class="lead">Experienced lawyers win cross-examinations at their desk, days before the hearing. The questions in court are only the delivery. The core of that preparation is a <strong>contradiction chart</strong>.</p>
  <h3>Step 1: collect every statement she has made</h3>
  <p>In a typical matrimonial dispute the wife makes the same allegations many times, in different documents, months apart. Each is a fixed record you can use. Get copies of all of them:</p>
  <ul><li>Police complaint and FIR</li><li>Her statement to police under s.180 BNSS (old s.161 CrPC), which is in the charge sheet you receive</li><li>Any statement to a magistrate under s.183 BNSS (old s.164 CrPC)</li><li>DV Act application and Domestic Incident Report</li><li>Maintenance petition and her income affidavit</li><li>Divorce or RCR petition, or her written statement to yours</li><li>Transfer petition affidavits</li><li>Letters, legal notices, emails and messages sent before the dispute escalated</li></ul>
  ${warn('Mediation is confidential', `<p>What either of you said in court-annexed mediation, or before a Lok Adalat or counsellor in confidential sessions, generally cannot be used as evidence. Do not build cross-examination on it. Use only pleadings, affidavits, police statements and your own records.</p>`)}
  <h3>Step 2: build the chart</h3>
  <p>One row for each allegation, one column for each document. Fill in exactly what each version says about that incident.</p>
  ${tbl(['Allegation','FIR (Jan 2023)','DV petition (Mar 2023)','Maintenance affidavit (Jun 2023)','What you can prove'],[
   ['Dowry demand','"Rs 10 lakh demanded at wedding"','"Rs 5 lakh and a car demanded after 6 months"','Not mentioned','Wedding expenses shared, bank record Ex. RW-1/6'],
   ['Assault on 14 Aug 2022','"Husband beat me, my mother-in-law held me"','"Husband slapped me"','Not mentioned','No medical record; you were in Pune, Ex. RW-1/4'],
   ['Date she left','"Thrown out on 3 March 2023"','"Thrown out in February 2023"','"Left due to cruelty on 5 March 2023"','Her message of 2 March: "I am going to my mother\'s place for a few days"'],
   ['Her income','"Housewife"','"No income"','"Unemployed since 2021"','LinkedIn shows job from 2022']])}
  <p>Three kinds of material jump out of a chart like this:</p>
  <ul><li><strong>Contradictions:</strong> two versions that cannot both be true (Rs 10 lakh at the wedding against Rs 5 lakh and a car six months later).</li><li><strong>Improvements:</strong> details that appear only in later documents, such as a new incident or a new accused relative. These suggest the story grew over time.</li><li><strong>Omissions:</strong> a serious allegation missing from a document where she would naturally have mentioned it.</li></ul>
  <h3>Step 3: pick your chapters</h3>
  <p>You will not have time, or the court's patience, for everything. Choose four to six "chapters", each proving one point that matters to an issue:</p>
  <ol><li>The date and manner of her leaving (desertion issue)</li><li>Shifting dowry allegations (cruelty / 498A)</li><li>The 14 August incident and your alibi</li><li>Her employment and income (maintenance)</li><li>Her refusal of your offers to resume cohabitation (RCR / desertion)</li></ol>
  <h3>Step 4: write the questions</h3>
  <p>For each chapter, write a numbered sequence of short leading questions on a separate sheet, with the page and paragraph of every document you will use noted in the margin. Put the documents in the order you will use them, flagged with tabs. The next lesson shows how to run the questions in court.</p>
  ${note('Know your theory of the case', `<p>Before writing a single question, finish this sentence in one line: "The truth is that ______." For example: "The truth is that she left voluntarily to live with her parents after a quarrel about moving to Pune, and the criminal complaint was filed only after I refused to transfer the flat to her name." Every chapter should support that sentence. If a chapter does not, drop it.</p>`)}`, k:['Collect every statement she has made: FIR, police statement, DV petition, affidavits.','Chart each allegation across documents and look for contradictions, improvements and omissions.','Do not use what was said in confidential mediation.','Choose four to six chapters, each tied to an issue and your one-line theory of the case.']},

 {id:'cross', t:'Cross-examining your wife and her witnesses', m:14, b:`
  <p class="lead">Cross-examination is where self-represented husbands most often win or lose. The goal is not to make her break down or confess. It is to put specific contradictions, admissions and your own version on the court record, so that you can rely on them in final arguments.</p>
  <h3>The three jobs of cross-examination</h3>
  <ol><li><strong>Get helpful facts admitted:</strong> she lived with you for three years, you paid the rent, she has a degree, she left on 2 March.</li><li><strong>Damage her credibility:</strong> show that her versions change, that she improves her story over time, that she has concealed income.</li><li><strong>Put your case to her:</strong> state your version through suggestions so that she has the chance to deny it.</li></ol>
  <h3>Rule 1: short, leading, one fact per question</h3>
  <p>In cross-examination you are allowed to ask leading questions, which suggest the answer (${A('bsa','s.146 BSA')}, old ss.141 to 143 Evidence Act). Use that right on almost every question.</p>
  ${tbl(['Weak question','Strong questions'],[
   ['"Why did you leave the house?"','"You left the house on 2 March 2023?" / "You took two suitcases with you?" / "Your brother came to pick you up in his car?"'],
   ['"Did my family harass you for dowry and when?"','"Your FIR says Rs 10 lakh was demanded at the wedding?" / "Your DV petition says Rs 5 lakh and a car, six months later?"'],
   ['"Isn\'t it true that you were happy and you left because of your mother and you are working now?"','Split into separate questions, one fact each.']])}
  <p>Avoid "why" and "how" questions. They hand the witness the floor to repeat her allegations at length, and the court will record everything she says.</p>
  <h3>Rule 2: confronting her with an earlier statement</h3>
  <p>When she says something in court that differs from an earlier written statement, you can contradict her with it under ${A('bsa','s.148 BSA')} (old s.145 Evidence Act). The law requires you to draw her attention to the part of the writing you will use before you use it to contradict her. Use three steps:</p>
  ${flow([
   ['Commit','Lock in today\'s version. "Today you have told the court that you left on 3 March because I threw you out?" "Yes."'],
   ['Credit','Build up the earlier document. "You filed a DV petition in this court in March 2023?" "You signed it?" "You read it before signing?" "What it says is true?"'],
   ['Confront','Show her the passage. "Please read para 9. It says you were thrown out in February 2023, doesn\'t it?" Then stop. Do not ask her to explain. Ask the court to record that the passage was shown to her and mark it.']])}
  <p>In civil cases, her earlier pleadings and affidavits in other proceedings can also be used as admissions. In a criminal trial, her police statement can be used only to contradict her, through the proviso to s.181 BNSS (old s.162 CrPC). The next lesson covers this.</p>
  <h3>Rule 3: always put your case</h3>
  <p>If you do not challenge a witness on a material point, the court may treat it as accepted. The Supreme Court has repeatedly said that a party who does not cross-examine a witness on a point cannot later attack it in arguments (for example <strong>Muddasani Venkata Narsaiah v Muddasani Sarojana, 2016</strong>). So at the end of each chapter, put your version as a <strong>suggestion</strong>:</p>
  ${tpl('tpl-suggest',`I suggest that you left the matrimonial home voluntarily on 2 March 2023 to stay with your parents.
I suggest that no one from my family asked you to leave.
I suggest that no dowry was demanded at any time by me or my family.
I suggest that on 14 August 2022 I was in Pune and not at home.
I suggest that you are employed with [company] and earning about Rs ____ a month.
I suggest that you filed the criminal complaint only after I refused to transfer the flat to your name.`)}
  <p>She will deny each one. That is expected. In Indian courts the record will usually read "It is wrong to suggest that...". The point is that your version has been put, so you can argue it later.</p>
  <h3>Rule 4: only ask what you already know</h3>
  <p>Never ask a question unless you know the answer, or any answer helps you. If you do not have a document or an earlier statement to fall back on, think carefully before asking. A surprise answer, recorded in her favour, can be worse than no question.</p>
  <h3>Rule 5: stop when you have the answer</h3>
  <p>Once she admits the contradiction or the fact, move on. The most common mistake is one question too many: "So you were lying?" That invites a speech and an explanation. Save the conclusion for final arguments.</p>
  <h3>Cross-examining her parents and relatives</h3>
  <ul><li><strong>Establish what they did not see.</strong> "You do not live in our flat?" "You were not present on 14 August 2022?" "What you know about that day, your daughter told you?" Their account of events they did not witness is hearsay.</li><li><strong>Show interest.</strong> "Your daughter is living with you since March 2023?" "You are supporting her case?" Courts weigh interested witnesses with caution, but do not reject them only for that reason.</li><li><strong>Test the money.</strong> If they claim to have paid dowry or gifts: "Where did the Rs 5 lakh come from?" "Do you have a bank withdrawal record?" "Who counted it?" "Who else was present?" "Did you mention it in the police complaint?"</li><li><strong>Keep it short.</strong> Fifteen focused questions are better than a hundred.</li></ul>
  ${tbl(['Avoid','Do instead'],[
   ['Arguing with the witness','Ask the next question. Argue in final arguments.'],
   ['Insults, personal or sexual questions','Questions tied to a specific allegation and issue. The court can disallow questions meant to insult or annoy.'],
   ['Reading out your own affidavit','Ask about her documents and her statements.'],
   ['Long speeches before a question','One line, one fact, then wait.'],
   ['Losing your temper when she cries or accuses','Pause. Say "I will move to the next question, Your Honour."'],
   ['Repeating the same question for a better answer','Ask the court to record the answer, then move on.']])}
  <h3>Making sure the record is right</h3>
  <p>The deposition is usually typed or written by court staff as the judge dictates. Listen to how each answer is recorded. If an important answer is recorded incorrectly or incompletely, politely say: "Your Honour, the witness said 'I left on 2 March', may that be recorded as said?" At the end, ask to see the deposition before it is signed.</p>`, k:['Three jobs: get admissions, damage credibility, put your case.','Short, leading, one-fact questions (s.146 BSA). Avoid "why".','Contradict with earlier statements in three steps: commit, credit, confront (s.148 BSA).','Put your version as suggestions, or it may be treated as accepted.','Ask only what you know; stop when you get the answer.']},

 {id:'crim', t:'Cross-examination in a 498A / s.85 BNS trial', m:10, b:`
  <p class="lead">A criminal trial is different from a family court case. The State prosecutes, not your wife; the standard is proof beyond reasonable doubt; and the stakes include conviction. The rules on using police statements are also stricter.</p>
  ${warn('Get a lawyer for the criminal trial if you possibly can', `<p>You have a right to defend yourself, but a criminal trial is where mistakes cost the most. If you cannot afford a lawyer, you have a right to a free legal aid lawyer: ask the trial court or the District Legal Services Authority. Even if you conduct the family court case yourself, consider legal aid for the criminal trial. Use this lesson to understand the trial and to work closely with your lawyer.</p>`)}
  <h3>The stages of a warrant-case trial before a Magistrate</h3>
  ${flow([
   ['Copies','You receive the charge sheet: FIR, statements of witnesses under s.180 BNSS (old 161 CrPC), seizure memos, medical papers. Read all of it and build your contradiction chart.'],
   ['Discharge','Before charges are framed you can argue for discharge if the material, taken at face value, discloses no offence against you.'],
   ['Charge','The court frames charges. You plead not guilty.'],
   ['Prosecution evidence','The complainant, her relatives, any independent witnesses and the investigating officer (IO) are examined by the prosecutor and cross-examined by you.'],
   ['Your statement as accused','The court puts every incriminating circumstance to you under s.351 BNSS (old s.313 CrPC). You answer in your own words; you are not on oath and cannot be cross-examined. Anything the court fails to put to you generally cannot be used against you.'],
   ['Defence evidence','You may examine defence witnesses and produce documents. You can testify yourself on oath, but you do not have to.'],
   ['Arguments and judgment','Written and oral arguments, then the judgment.']])}
  <h3>Using her police statement</h3>
  <p>Statements made to police during investigation cannot be used as substantive evidence. Under the proviso to s.181 BNSS (old s.162 CrPC), the accused may use them <strong>only to contradict</strong> the witness, in the manner provided by ${A('bsa','s.148 BSA')}. In practice:</p>
  <ul><li>Commit her to today's version. Then read out the specific part of the police statement that conflicts with it, and ask whether she told the police that.</li><li>If she denies it, the contradiction is proved later through the IO: "Did the complainant tell you [the passage]?" The IO confirms what was recorded.</li><li><strong>Omissions</strong>: a serious allegation made in court but missing from her police statement. Ask: "You did not tell the police that your brother-in-law slapped you?" Then confirm with the IO that it is not in her statement. Courts treat significant omissions as contradictions.</li></ul>
  <h3>Themes that matter in 498A cases</h3>
  ${tbl(['Theme','What to bring out in cross'],[
   ['Delay','Dates of the alleged incidents compared with the date of the complaint. Why no complaint, call to 112 or message to family at the time?'],
   ['General, omnibus allegations','In <strong>Kahkashan Kausar (2022)</strong> and <strong>Dara Lakshmi Narayana (2024)</strong> the Supreme Court warned against vague allegations against all relatives without specific acts. Ask for the date, place and words of each alleged act by each relative.'],
   ['No medical evidence','Was any doctor consulted? Any injury certificate? Any photograph?'],
   ['No independent witness','Neighbours, building staff, colleagues: did anyone else see or hear anything?'],
   ['Dowry money and articles','Source of money, withdrawal records, who handed it over, who was present, any list of articles. Was anything recovered by the police?'],
   ['Timing with civil disputes','Was the complaint filed after your divorce petition, legal notice or refusal of a demand?'],
   ['Prior conduct','Affectionate messages, trips, photos during the period of alleged cruelty. Use carefully: they show the relationship, but do not prove that nothing happened.']])}
  <h3>Cross-examining the investigating officer</h3>
  <ul><li>When did he receive the complaint, and when did he register the FIR?</li><li>Did he visit the matrimonial home? Prepare a site plan? Speak to neighbours?</li><li>Did he record any independent witness's statement?</li><li>Did he seize any dowry articles or documents? From where?</li><li>Did he issue you a notice to appear under s.35 BNSS (old 41A CrPC)? Did you appear and cooperate?</li><li>Did you give him documents or names of witnesses, and did he examine them? If not, why not?</li><li>Prove the contradictions and omissions in her police statement through him, one by one.</li></ul>
  ${note('Your attendance', `<p>An accused must attend each trial date unless exempted. If work or distance makes this hard, file an application for exemption from personal appearance with reasons, and attend without fail on dates for charge, your statement as accused, and judgment. Repeated absence can lead to warrants.</p>`)}`, k:['Strongly consider a lawyer or free legal aid for the criminal trial.','Police statements can be used only to contradict (proviso to s.181 BNSS with s.148 BSA).','Prove contradictions and omissions through the investigating officer.','Focus on delay, vague omnibus allegations, absence of medical evidence and independent witnesses.']},

 {id:'face', t:'Surviving her lawyer\'s cross-examination of you', m:9, b:`
  <p class="lead">Her lawyer has cross-examined hundreds of witnesses. Your aim is not to out-argue them. It is to give short, true, calm answers that keep your affidavit intact. Most husbands hurt their own case in the witness box by talking too much.</p>
  <h3>Ten rules for the witness box</h3>
  <ol>
   <li><strong>Listen to the whole question.</strong> Pause for two seconds before answering. It gives you time to think and makes you sound measured.</li>
   <li><strong>Answer only what was asked.</strong> "Did you go to Pune in August 2022?" "Yes." Not "Yes, because my company sent me, and she was anyway at her mother's place, and..."</li>
   <li><strong>Tell the truth, including the harmless truth.</strong> If you did shout during a quarrel, admitting it calmly is far better than denying it and being contradicted by a recording.</li>
   <li><strong>"I do not remember" is a proper answer</strong> if it is true. Do not guess dates or amounts. Do not overuse it either: forgetting everything looks evasive.</li>
   <li><strong>Ask for the question again</strong> if you do not understand it, or ask for it in your language.</li>
   <li><strong>Ask to see the document</strong> if a question is about a document: "May I see the message you are referring to?"</li>
   <li><strong>Split compound questions.</strong> "Is it correct that you never gave her money and your mother kept her jewellery?" Answer: "These are two questions. I gave her money every month by UPI. My mother never kept her jewellery."</li>
   <li><strong>Watch for absolutes.</strong> "You never once took her out?" Answer with the fact, not yes or no: "We went out regularly, for example to Goa in December 2021."</li>
   <li><strong>Deny suggestions clearly.</strong> To "I put it to you that you demanded dowry", say "That is wrong. No dowry was ever demanded." Do not argue further.</li>
   <li><strong>Stay polite and calm</strong>, even if the lawyer is sarcastic or loud. The judge is watching you, not the lawyer. If it crosses a line, turn to the judge: "Your Honour, may I request that the question be put respectfully?"</li>
  </ol>
  <h3>Traps lawyers commonly set</h3>
  ${tbl(['Trap','Example','Safe response'],[
   ['Getting you to inflate','"You earn very well, don\'t you? You have a big job?"','"My net salary is Rs ____ per month, as shown in my salary slips, Ex. RW-1/12."'],
   ['Making you look controlling','"You checked her phone regularly?"','Answer truthfully and briefly. If no: "No." If occasionally: say so, without justifying at length.'],
   ['Your family as the villain','"Your mother did not like her from the beginning?"','"That is not correct. My mother bought her a gold set on her first birthday after marriage, photo Ex. RW-1/3." Only if true.'],
   ['Partial quotes from your messages','"You wrote \'you will regret this\'?"','"May I see the full message?" Then: "The full message says \'you will regret leaving without talking to me\', after she blocked my number."'],
   ['Hypotheticals','"If she comes back, will you take her?"','Answer honestly and consistently with your pleadings. In RCR and desertion cases this answer matters a great deal; think about it before trial.'],
   ['Making you angry','Repeated accusations, raised voice, sarcasm','Same calm sentence every time: "That is wrong."']])}
  <h3>Before your evidence date</h3>
  <ul><li>Reread your affidavit, your pleading and every exhibit until you know them cold. Most damaging contradictions are between your own documents.</li><li>Ask a friend to cross-examine you for an hour using your wife's petition. Practise pausing and short answers.</li><li>List the five hardest questions you could be asked, and write your truthful answer to each.</li><li>Carry a clean copy of your affidavit and exhibit index, but do not read from notes while answering unless the court allows it.</li></ul>
  <h3>Re-examination and reading over</h3>
  <p>After cross-examination, the party who called the witness may re-examine to explain matters raised in cross. As a party in person, you can ask the court for a few minutes to clarify a point you could not explain in cross. Keep it to points actually raised. At the end, the deposition is read over to you before you sign. Check every answer. If something is wrong, say so before signing and ask for it to be corrected.</p>`, k:['Pause, answer only what is asked, and tell the truth, including the harmless truth.','Ask to see any document you are questioned about.','Split compound questions; answer absolutes with facts.','Deny suggestions with one calm sentence.','Read the deposition before signing and correct errors.']},

 {id:'objections', t:'Objections: making them and answering them', m:8, b:`
  <p class="lead">Objections protect the record. A good objection stops an improper question or an inadmissible document from going in, or at least makes sure your objection is noted for the appeal court. A bad one irritates the judge. Keep them few and precise.</p>
  <h3>How to object</h3>
  ${flow([['Stand and say it at once','"Objection, Your Honour." Before the witness answers, if possible.'],['Give the ground in one line','"Leading question in chief." / "This document was not filed with the pleadings." / "Hearsay." / "Beyond the pleadings."'],['Ask for it to be recorded','"May my objection be recorded?" Or, for a document: "May it be marked subject to objection?"'],['Accept the ruling','If the judge overrules you, say "Thank you, Your Honour" and continue. Raise it again in final arguments if it matters.']])}
  <h3>Common grounds</h3>
  ${tbl(['Ground','When to use it'],[
   ['Leading question in chief or re-examination','Her lawyer suggests answers to his own witness on a disputed point (s.146 BSA). Leading is allowed on undisputed or introductory matters.'],
   ['Beyond the pleadings','The witness describes an incident or allegation that was never pleaded.'],
   ['Hearsay','A witness narrates what someone else told them about an event they did not see.'],
   ['Document not filed or not disclosed','A new document is produced on the day without leave of court. Ask for time to respond if the court allows it.'],
   ['Photocopy or no s.63 certificate','A copy is tendered without proving the original, or an electronic printout without a certificate.'],
   ['Misquoting the record','The lawyer says "you admitted earlier that..." when you did not. Ask the court to check the deposition.'],
   ['Question meant to insult or annoy','Questions on character, sex life or family unrelated to any issue.'],
   ['Repetitive questions','The same question asked again after it has been answered and recorded.']])}
  ${note('Marital communications are not privileged here', `<p>The rule that communications between spouses are privileged (old s.122 Evidence Act, carried into the BSA) has an exception for cases between the spouses themselves and for prosecutions of one spouse for an offence against the other. So in your divorce, maintenance, DV or 498A case, neither of you can usually refuse to disclose messages between you on the ground of marital privilege.</p>`)}
  <h3>When her lawyer objects to you</h3>
  <ul><li><strong>Stop at once</strong> and let the judge rule. Do not argue with the lawyer directly.</li><li><strong>Explain relevance in one sentence</strong> if asked: "Your Honour, this goes to Issue 3, whether she is able to maintain herself."</li><li><strong>Rephrase</strong> if the objection is to form: break the question into a leading, one-fact version.</li><li><strong>Ask for your question to be recorded with the objection</strong> if it is disallowed and you think it matters, so it is on record for appeal.</li></ul>
  ${warn('Do not over-object', `<p>Objecting to every question makes you look obstructive and can make the judge less patient with your own cross-examination. Object when an answer or document would actually harm you and the ground is clear. Leave minor issues for final arguments.</p>`)}`, k:['Object at once, give the ground in one line, and ask for it to be recorded.','Disputed documents should be marked subject to objection.','Marital privilege does not apply in cases between the spouses.','When she objects to you: stop, explain relevance in one line, or rephrase.','Object rarely and precisely.']}
], quiz:[
 {q:'In a divorce case on grounds of cruelty, what standard of proof applies?', o:['Beyond reasonable doubt','Preponderance of probabilities','Only documentary proof counts'], a:1, w:'Dastane v Dastane (1975): matrimonial cruelty is judged on the civil standard of probabilities.'},
 {q:'Your written statement never mentioned that she took her jewellery when she left. What is the risk of raising it first in your chief affidavit?', o:['None, family courts accept anything','The court may ignore evidence on facts not pleaded; amend first','It automatically makes your case stronger'], a:1, w:'Evidence beyond the pleadings is usually ignored. Apply to amend under Order VI Rule 17 before trial.'},
 {q:'What must accompany a printout of WhatsApp chats?', o:['A notarised photo','A certificate under s.63 BSA','Nothing in family court'], a:1, w:'Copies of electronic records need a s.63 BSA certificate (old 65B), per Anvar (2014) and Arjun Panditrao (2020).'},
 {q:'Her lawyer objects to your bank statement. What should you ask the court?', o:['To reject the objection immediately','To mark it subject to objection and decide at the final stage','To adjourn the case'], a:1, w:'Bipin Shantilal Panchal (2001): objections to documents are normally decided at the final stage.'},
 {q:'Which is the best cross-examination question?', o:['"Why did you leave?"','"You left the house on 2 March 2023, correct?"','"Explain your behaviour."'], a:1, w:'Short, leading, one-fact questions keep control.'},
 {q:'What are the three steps for contradicting her with an earlier written statement?', o:['Ask, argue, accuse','Commit, credit, confront','Read, repeat, rest'], a:1, w:'Lock in today\'s version, establish the earlier document, then show her the conflicting passage (s.148 BSA).'},
 {q:'Why must you "put your case" through suggestions?', o:['It is a courtesy','If you do not challenge a material point, it may be treated as accepted','So she can apologise'], a:1, w:'Unchallenged testimony on a material point may be taken as admitted.'},
 {q:'In a 498A trial, how can her statement to police be used?', o:['As full proof of the facts','Only to contradict her, through the proviso to s.181 BNSS','It cannot be used at all'], a:1, w:'Police statements are not substantive evidence; the accused may use them only to contradict the witness.'},
 {q:'Her lawyer asks: "Is it correct that you never gave her money and your mother kept her jewellery?" You should…', o:['Answer "No" to the whole thing','Split it and answer each part with facts','Refuse to answer'], a:1, w:'Compound questions can trap you. Split them and answer each part.'},
 {q:'Can you refuse to produce messages between you and your wife in your divorce case on the ground of marital privilege?', o:['Yes, always','No, the privilege has an exception for cases between spouses','Only if they are on WhatsApp'], a:1, w:'Marital privilege does not apply in proceedings between the spouses.'}
]});
