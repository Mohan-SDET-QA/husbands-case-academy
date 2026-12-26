/* Module 6: drafting. Content only; helpers come from js/links.js. Lesson ids are saved in progress: never rename. */
MODS.push({id:'drafting', title:'Drafting toolkit', sum:'Ready-to-adapt formats for every document a husband files, with drafting notes on what makes each one work: notices, replies, petitions, applications, appeals and arguments.', lessons:[

 {id:'rules', t:'Rules every filing must follow', m:9, b:`
  <p class="lead">Registries return badly formatted filings, and judges skim long, disorganised ones. Clean drafting makes you look credible before you say a word.</p>
  <h3>Format</h3>
  <ul><li><strong>Paper:</strong> A4 or legal size as your court requires, printed on one side, with a left margin for binding, 1.5 or double line spacing, and readable font (12 to 14 point).</li><li><strong>Index</strong> on top, then the document, then annexures, all <strong>page-numbered</strong> continuously.</li><li><strong>Cause title</strong> on every document: court, case type and number, parties and their status (petitioner, respondent, applicant).</li><li><strong>Numbered paragraphs</strong>, one fact per paragraph, with dates.</li><li><strong>Annexures</strong> marked (Annexure R-1, R-2 or Document 1, 2) and referred to in the text where relied on.</li><li><strong>Language:</strong> English or the court language. Documents in another language need a translation, with a note of who translated it.</li></ul>
  <h3>Verification and affidavit</h3>
  <ul><li>Pleadings (petition, written statement) end with a <strong>verification</strong> stating which paragraphs are true to your knowledge and which are based on information or belief (${A('cpc','Order VI Rule 15 CPC')}), and an affidavit in support.</li><li>Applications are supported by an <strong>affidavit</strong>, sworn before an oath commissioner or notary as your court requires.</li><li>Sign every page if your court requires it, and the last page in any case.</li></ul>
  <h3>Filing</h3>
  ${flow([['Copies','One for the court, one for each opposite party, one for yourself.'],['Court fee and process fee','Check your State\'s court fee schedule; family court fees are usually small and fixed.'],['File in the registry or e-file','Many courts accept e-filing through the eCourts e-filing portal. Keep the acknowledgement.'],['Cure defects','The registry may list "objections" (defects). Cure them within the time given and refile.'],['Serve and prove service','Give a copy to the other side or their lawyer and get an endorsement, or send by registered post or email and keep proof.']])}
  ${note('Writing style that works', `<ul><li>Short sentences. One idea per sentence.</li><li>Dates in one format throughout (12.05.2021 or 12 May 2021).</li><li>Refer to people consistently: "the petitioner", "the respondent", "the respondent's mother".</li><li>Facts, not adjectives. "She left on 2 March 2023 with her brother" beats "she abandoned the matrimonial home in a highly callous manner".</li><li>No abuse, no sarcasm, no capital letters for emphasis.</li></ul>`)}
  ${warn('Never', `<p>State something you cannot prove, or deny something you know is true. A false affidavit or verification can lead to prosecution for false evidence, and destroys your credibility in every case.</p>`)}`, k:['Index, page numbers and numbered paragraphs on every filing.','Verification must separate knowledge from belief.','Cure registry objections quickly.','Facts and dates, not adjectives. Never swear to anything false.']},

 {id:'notice', t:'Replying to her legal notice, and inviting her back', m:7, b:`
  <p class="lead">Disputes often begin with a lawyer's notice from her side alleging cruelty, dowry demands or abandonment. Your reply, or your silence, can later be shown in court. A calm, factual reply is almost always better than silence or an angry one.</p>
  <h3>Drafting notes</h3>
  <ul><li>Reply within the time stated, or within two to three weeks.</li><li>Deny the allegations specifically, but briefly. Save the detail for court.</li><li>State the key facts that help you: when and how she left, your attempts to bring her back.</li><li>If true, say you are willing to resume married life or to resolve matters through mediation.</li><li>Send by registered post or speed post with acknowledgement, and by email. Keep proof.</li></ul>
  ${tpl('t-noticereply', `REPLY TO LEGAL NOTICE

Date:
To,
[Her advocate's name and address]
(Counsel for [wife's name])

Subject: Reply to your notice dated [date] issued on behalf of [wife's name]

Sir / Madam,

1. I have received your notice dated [date] on [date].
2. The allegations in paras [__] of the notice are false and are denied. In particular, I deny that I or any member of my family demanded dowry or treated your client with cruelty at any time.
3. The true facts are briefly these. Your client left the matrimonial home at [address] on her own on [date] with her brother, after informing me by message that she was going to her parents' house for a few days. I asked her to return on [dates], by [phone / message / visit]. She has not returned.
4. I remain willing to [resume married life / resolve all differences through mediation before the court or a mediation centre].
5. All of your client's articles are safe and I am willing to return them against an itemised receipt on a mutually convenient date, in the presence of a mediator.
6. This reply is without prejudice to my rights and remedies, which I reserve.

[Your name]
[Address, phone, email]`)}
  ${tpl('t-inviteback', `Date:
To,
[Wife's name and present address]

Dear [name],

You left our home at [address] on [date]. I have asked you to come back on [dates]. I am writing again to request you to return and resume our married life. If there are concerns you wish to discuss, I am willing to meet with you, with family elders, or with a counsellor of your choice, at a time and place convenient to you.

Please let me know when you will return, or when we can meet. I would be grateful for a reply by [date].

[Your name]`)}
  ${warn('Mean what you write', `<p>An invitation to return is evidence only if it is genuine. Do not send one while simultaneously filing a petition alleging she is cruel and you cannot live with her. Courts notice the contradiction.</p>`)}`, k:['Reply to her notice calmly and within time; silence can be used against you.','Deny briefly; state the key facts; offer mediation.','Send by registered post and email and keep proof.','Invitations to return must be genuine.']},

 {id:'memo', t:'Memo of appearance', m:3, b:`
  <p class="lead">On your first date, file a memo of appearance so the court records that you are appearing in person and where to send notices. Update it if your address changes.</p>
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
                                             Respondent in person`)}
  ${note('If you later engage a lawyer', `<p>The lawyer files a vakalatnama signed by you. In family courts, a lawyer appears with the court's permission (FCA s.13). You can return to appearing in person later by filing a fresh memo and a no-objection from the lawyer.</p>`)}`, k:['File it on your first date.','Keep the address for service current.']},

 {id:'counter', t:'Written statement (counter)', m:9, b:`
  <p class="lead">The written statement is your answer to her petition. It fixes your defence for the rest of the case: facts you do not plead now are hard to prove later. Read the lesson on <a href="#m/roadmaps/defend">defending a petition</a> before drafting.</p>
  <h3>Drafting notes</h3>
  <ul><li><strong>Go paragraph by paragraph.</strong> For each: admitted, denied, or not known. If denied, give your version and the document.</li><li><strong>"Not known"</strong> is for facts you genuinely do not know (her medical treatment at her parents' home). Add "the petitioner is put to strict proof".</li><li><strong>Additional facts</strong>: your own short, dated account of matters her petition omits.</li><li><strong>Documents</strong>: file the documents you rely on with a list. Documents not filed now need leave later.</li><li><strong>Counter-claim</strong>: if you want divorce or custody, include it, or file your own petition.</li></ul>
  ${tpl('t-ws', `IN THE COURT OF ...  [cause title as above]

WRITTEN STATEMENT ON BEHALF OF THE RESPONDENT

PRELIMINARY OBJECTIONS
1. This Hon'ble Court lacks territorial jurisdiction because ... [s.19 HMA]
2. The petition is barred by ... [s.14 HMA / s.23 HMA] / discloses no cause of action because ...
3. The petitioner has not disclosed the following proceedings between the parties: ...

PARA-WISE REPLY
4. Para 1 of the petition is admitted.
5. Para 2 is denied. It is false that ... The true facts are that on [date] ... (Document 3).
6. Para 3: the respondent has no knowledge of ... and puts the petitioner to strict proof.
...
ADDITIONAL FACTS
__. [Your short dated account of material facts not covered above.]

[COUNTER-CLAIM, if any: grounds and relief sought]

PRAYER
It is therefore prayed that this Hon'ble Court may be pleased to dismiss the petition with costs [and grant the counter-claim for ...] and pass such other orders as it deems fit.

Respondent in person

VERIFICATION
I, [name], the respondent, verify that the contents of paras __ to __ are true to my knowledge and paras __ to __ are true on information received and believed to be true. Verified at [place] on [date].
                                             [Signature]`)}
  ${tbl(['Instead of','Write'],[
   ['"All allegations are false and frivolous."','"Para 7 is denied. No demand for money was made on 14 June 2021 or at any time. On that date the respondent was in Pune (Document 4)."'],
   ['"The petitioner is a greedy woman."','"The petitioner demanded that the flat at [address] be transferred to her name (message dated 3 January 2023, Document 9)."'],
   ['"She left without any reason."','"The petitioner left on 2 March 2023 with her brother after messaging \'I am going to my mother\'s place for a few days\' (Document 7)."']])}`, k:['Objections first, then a para-wise reply, then additional facts.','Answer every paragraph specifically, with documents.','Facts, not insults.']},

 {id:'petition', t:'Petition for divorce', m:6, b:`
  <p class="lead">Your petition must set out every fact you will rely on. Read the lesson on <a href="#m/roadmaps/file">filing your own divorce</a> first. Family court rules in each State prescribe some details; check your court's format.</p>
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
5-__. GROUNDS: [Specific dated incidents of cruelty / facts of desertion, one per paragraph, each with the document or witness.]
__. Other proceedings between the parties: [list each with court and number, or state none].
__. There is no collusion, and the petition is not presented in collusion with the respondent.
__. There is no unnecessary or improper delay in filing.
__. Jurisdiction: this Court has jurisdiction under s.19 HMA because ...
__. Court fee of Rs __ is paid.

PRAYER
(a) Dissolve the marriage by a decree of divorce;
(b) [Custody / visitation of the child: specific schedule];
(c) Costs and such other orders as deemed fit.

Petitioner in person
[Verification as in the written statement]`)}`, k:['State all other pending cases.','Include the no-collusion and no-delay statements.','One dated incident per paragraph, each with its proof.']},

 {id:'mutualpet', t:'Joint petition for mutual consent divorce (first motion)', m:5, b:`
  <p class="lead">A joint petition under ${A('hma','s.13B HMA')}, signed by both of you, with separate affidavits. Attach the settlement terms or incorporate them. See the <a href="#m/roadmaps/mutual">mutual consent lesson</a>.</p>
  ${tpl('t-13b', `IN THE COURT OF THE PRINCIPAL JUDGE, FAMILY COURT, [CITY]

H.M.O.P. No. ____ of 20__

1. [Husband's name], son of ..., aged __, residing at ...
2. [Wife's name], daughter of ..., aged __, residing at ...
                                                       ..... Petitioners

JOINT PETITION UNDER SECTION 13B(1) OF THE HINDU MARRIAGE ACT, 1955 FOR DISSOLUTION OF MARRIAGE BY MUTUAL CONSENT

1. The petitioners were married on [date] at [place] according to Hindu rites.
2. The parties last resided together at [address]. This Court has jurisdiction under s.19 HMA.
3. Children: [details and agreed custody].
4. Due to differences, the parties have been living separately since [date], i.e. for more than one year, and have not been able to live together.
5. The parties have mutually agreed that the marriage should be dissolved. Their consent has not been obtained by force, fraud or undue influence.
6. The parties have settled all claims, including permanent alimony, stridhan, custody and visitation, and other proceedings, on the terms of the settlement dated [date] annexed as Annexure A.
7. There is no collusion between the parties. The petition is not presented with unnecessary delay.
8. Other proceedings between the parties: [list, and state how each will be withdrawn or quashed].

PRAYER
Dissolve the marriage by a decree of divorce by mutual consent after the period prescribed by law [and waive the statutory period of six months for the reasons in the accompanying application].

Petitioner 1                                  Petitioner 2
[Verification and separate affidavits of each petitioner]`)}`, k:['Both sign; each files a separate affidavit.','State the date of separation and that all claims are settled.','List every other case and how it will end.']},

 {id:'reply144', t:'Reply to a maintenance petition (s.144 BNSS / s.24 HMA)', m:6, b:`
  <p class="lead">Your reply to a maintenance petition, together with your Rajnesh assets and liabilities affidavit, decides the amount. See the <a href="#m/roadmaps/maint">maintenance lesson</a>.</p>
  ${tpl('t-r144', `IN THE COURT OF ...  [cause title]
M.C. No. ____ of 20__

REPLY ON BEHALF OF THE RESPONDENT TO THE PETITION UNDER SECTION 144 BNSS

PRELIMINARY SUBMISSIONS
1. The petitioner is not entitled to maintenance because [she has sufficient income of about Rs __ per month from employment with __ / she has refused without sufficient reason to live with the respondent despite requests dated __ / the parties are living apart by mutual consent under the agreement dated __].
2. The petitioner has filed other proceedings claiming maintenance: [list with orders]. Any amount must be adjusted as directed in Rajnesh v Neha (2020).

PARA-WISE REPLY
3. Para __ is denied. The respondent's net monthly income is Rs __, not Rs __ as alleged (salary slips, Annexure R-2).
4. Para __: the petitioner's claimed monthly expenses of Rs __ are exaggerated. [Specific points.]
...
RESPONDENT'S LIABILITIES
__. Home loan EMI Rs __ (Annexure R-5); dependent father aged __, medical expenses Rs __ per month (Annexure R-6); [others].

PAYMENTS ALREADY MADE
__. Since [date] the respondent has paid [school fees / rent / Rs __ per month by bank transfer] (Annexure R-7), which may be adjusted.

PRAYER
Dismiss the petition, or in the alternative fix a reasonable amount taking into account the respondent's genuine income and liabilities, the petitioner's own income, and amounts ordered in other proceedings.

Respondent in person
[Verification; Rajnesh affidavit of assets and liabilities filed separately]`)}`, k:['File the reply with your Rajnesh affidavit.','Raise s.144(4) grounds and her income with documents.','Ask for adjustment of other orders and payments already made.']},

 {id:'dvreply', t:'Reply to a DV Act application', m:5, b:`
  <p class="lead">A reply to an application under s.12 of the ${A('dv','DV Act')}. Answer each allegation specifically, deal with each relief claimed, and attach your income affidavit if money is claimed. See the <a href="#m/roadmaps/dv">DV lesson</a>.</p>
  ${tpl('t-dvr', `IN THE COURT OF THE [JUDICIAL / METROPOLITAN] MAGISTRATE, [CITY]
Case No. ____ of 20__

REPLY ON BEHALF OF RESPONDENT NO. 1 TO THE APPLICATION UNDER SECTION 12 OF THE PROTECTION OF WOMEN FROM DOMESTIC VIOLENCE ACT, 2005

PRELIMINARY SUBMISSIONS
1. The application is a counterblast to the respondent's [divorce petition / legal notice] dated __, filed __ days earlier.
2. Respondents 2 to __ [parents / sister] have never lived with the applicant at [address] / no specific act is alleged against them. Their names should be deleted.
3. The applicant has suppressed [other proceedings / her income].

PARA-WISE REPLY
4. Para __ is denied. [Specific facts and documents.]
...
REPLY TO RELIEFS CLAIMED
__. Protection order (s.18): not required; the respondent has not contacted the applicant since __ except about the child.
__. Residence order (s.19): the house at __ is owned by the respondent's father (Annexure R-3). The respondent offers [rent of Rs __ / alternative accommodation].
__. Monetary relief (s.20): see the respondent's affidavit of assets and liabilities. Maintenance of Rs __ is already ordered in M.C. No. __; it must be adjusted.
__. Custody (s.21): the respondent seeks visitation as follows: ...

PRAYER
Dismiss the application [and grant visitation as above].

Respondent No. 1 in person
[Verification]`)}`, k:['Answer each allegation and each relief separately.','Seek deletion of relatives with no specific allegations.','Offer practical alternatives on residence where appropriate.']},

 {id:'gwa', t:'Custody petition under the Guardians and Wards Act', m:5, b:`
  <p class="lead">A petition under ${A('gwa','s.25 GWA')} (custody) or s.7 (appointment as guardian), filed in the family court where the child ordinarily resides. File an interim application for visitation with it. See the <a href="#m/roadmaps/custody">custody lesson</a>.</p>
  ${tpl('t-gwa', `IN THE COURT OF THE PRINCIPAL JUDGE, FAMILY COURT, [CITY]
G.W.O.P. No. ____ of 20__

[Your name] ..... Petitioner
Versus
[Wife's name] ..... Respondent

PETITION UNDER SECTIONS 7 AND 25 OF THE GUARDIANS AND WARDS ACT, 1890 [read with s.6 of the Hindu Minority and Guardianship Act, 1956]

1. The minor child: [name], born [date], presently residing with the respondent at [address], studying in [class, school].
2. The petitioner is the father and natural guardian of the minor.
3. Since [date] the respondent has not permitted the petitioner to meet the child despite requests on [dates] (Annexures P-2 to P-4).
4. The petitioner has been closely involved in the child's upbringing: [school, medical, daily care, with documents].
5. The petitioner's circumstances: [home, work schedule, family support, school arrangements].
6. The welfare of the child requires [custody with the petitioner / shared custody / regular and substantial contact with the petitioner] because [reasons focused on the child].
7. Jurisdiction: the minor ordinarily resides at [place], within this Court's jurisdiction (s.9 GWA).
8. Other proceedings: [list].

PRAYER
(a) [Grant custody of the minor to the petitioner / appoint the petitioner as guardian / grant shared custody];
(b) In the alternative, grant the petitioner visitation as follows: [detailed schedule];
(c) Restrain the respondent from removing the minor from the jurisdiction of this Court without its permission;
(d) Costs and other orders.

Petitioner in person
[Verification]`)}`, k:['File where the child ordinarily resides.','Focus every paragraph on the child\'s welfare.','Always include an alternative prayer for a detailed visitation schedule.']},

 {id:'ia', t:'Interim application and affidavit', m:4, b:`
  <p class="lead">The general format for any interim application. See the <a href="#m/interim/ia">lesson on interim applications</a> for how to argue it.</p>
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
Solemnly affirmed at [place] on [date].            Deponent`)}`, k:['Every IA needs a supporting affidavit.','State the stage of the main case.','Write the exact order you want in the prayer.']},

 {id:'condone', t:'Application for condonation of delay', m:4, b:`
  <p class="lead">When you file an appeal or application after the time limit, file this with it under ${A('lim','s.5 Limitation Act')}. Explain every day of delay.</p>
  ${tpl('t-condone', `IN THE COURT OF ...  [cause title]

APPLICATION UNDER SECTION 5 OF THE LIMITATION ACT, 1963 FOR CONDONATION OF DELAY OF __ DAYS IN FILING [THE APPEAL / APPLICATION]

1. The order under challenge was passed on [date]. The applicant applied for a certified copy on [date] and received it on [date]. The time spent obtaining it is excluded under s.12 of the Limitation Act.
2. The last date for filing was [date]. The [appeal] is filed on [date], with a delay of __ days.
3. The delay was caused as follows:
   (a) [date] to [date]: [reason, e.g. the applicant was hospitalised; discharge summary, Annexure A-1].
   (b) [date] to [date]: [reason, with proof].
4. The delay is neither intentional nor due to negligence. The applicant acted promptly once [the obstacle] ended.
5. The applicant has a good case on merits, as set out in the [appeal]. Refusing condonation would shut out a decision on merits.

PRAYER
Condone the delay of __ days in filing the [appeal] and hear it on merits.

Applicant in person
[Affidavit]`)}`, k:['Account for every day of delay with proof.','Note the time taken to get a certified copy; it is excluded.']},

 {id:'appeal', t:'Memo of appeal', m:5, b:`
  <p class="lead">An appeal against a family court judgment or order goes to the High Court (${A('fca','FCA s.19')}). The memo sets out the grounds of challenge. High Court appeals are technical: consider a lawyer or the High Court Legal Services Committee.</p>
  ${tpl('t-appeal', `IN THE HIGH COURT OF [STATE] AT [CITY]
[Family Court Appeal / Matrimonial Appeal] No. ____ of 20__

[Your name] ..... Appellant (Respondent in the Family Court)
Versus
[Wife's name] ..... Respondent (Petitioner in the Family Court)

APPEAL UNDER SECTION 19 OF THE FAMILY COURTS ACT, 1984 AGAINST THE JUDGMENT AND DECREE DATED [date] IN [case number] PASSED BY [court]

1. Brief facts: [half a page].
2. The impugned judgment [granted divorce on the ground of cruelty / fixed maintenance at Rs __].

GROUNDS
A. The Family Court failed to consider the appellant's evidence, in particular Ex. R-4 and R-7, which show ...
B. The Family Court relied on allegations that were not pleaded in the petition.
C. The finding that ... is contrary to the admission of PW-1 in cross-examination at page __.
D. The Family Court failed to adjust the maintenance already ordered in M.C. No. __ as required by Rajnesh v Neha (2020).
E. [Other grounds, each a separate lettered paragraph.]

PRAYER
Set aside the judgment and decree dated [date] and [dismiss the petition / reduce the maintenance to Rs __ / grant other relief].

Appellant in person
[Attach: certified copy of the judgment and decree; application for condonation of delay if late; application for stay if needed]`)}
  ${note('Writing grounds', `<p>Each ground should identify a specific error: evidence ignored, law misapplied, a finding contrary to the record, or a procedural failure. Refer to exhibit numbers and deposition pages. "The judgment is against the weight of evidence" alone is not enough.</p>`)}`, k:['Each ground must point to a specific error with record references.','Attach the certified copy; file stay and delay applications if needed.','Consider legal aid for High Court appeals.']},

 {id:'abail', t:'Anticipatory bail application (outline)', m:5, b:`
  <p class="lead">An application under ${A('bnss','s.482 BNSS')} (old s.438 CrPC) to the Sessions Court or High Court. Have a criminal lawyer file it if at all possible; this outline helps you understand it and give your lawyer the right material.</p>
  ${tpl('t-abail', `IN THE COURT OF THE SESSIONS JUDGE, [DISTRICT]
Criminal Misc. Petition No. ____ of 20__

[Your name] ..... Applicant
Versus
State of [State] (through [police station]) ..... Respondent

APPLICATION UNDER SECTION 482 OF THE BHARATIYA NAGARIK SURAKSHA SANHITA, 2023 FOR ANTICIPATORY BAIL

FIR No. __ dated __, Police Station __, under sections __ of the BNS.

1. The applicant is the husband of the complainant. The parties married on __ and have lived separately since __.
2. The FIR was registered on __, [__ months] after the complainant left the matrimonial home, and [__ days] after the applicant filed for divorce on __. It is a counterblast.
3. The allegations are general and omnibus, without specific dates or acts (see Kahkashan Kausar v State of Bihar (2022)).
4. The offences are punishable with imprisonment up to [three] years. The applicant has received / is ready to comply with a notice under s.35(3) BNSS (Arnesh Kumar v State of Bihar (2014)).
5. The applicant is [employed at __ / resides permanently at __], has no criminal record, and will not flee.
6. The applicant will join investigation, cooperate fully, and abide by any condition imposed.

PRAYER
Direct that in the event of arrest the applicant be released on bail on such terms as the Court thinks fit.

Applicant
Through counsel / in person
[Annexures: FIR, divorce petition, messages showing context, proof of address and employment]`)}`, k:['Use a criminal lawyer for anticipatory bail if you possibly can.','Highlight delay, timing, vagueness and your roots in the community.','Undertake to join investigation and comply with conditions.']},

 {id:'policecomp', t:'Complaint to police or the Superintendent of Police', m:4, b:`
  <p class="lead">Use this when she or her family threatens you, takes your property, or commits another offence against you, and to escalate to the SP if the police station refuses to act (${A('bnss','s.173(4) BNSS')}).</p>
  ${tpl('t-pc', `To,
The Station House Officer / Superintendent of Police
[Police station / district]

Date:

Subject: Complaint regarding [criminal intimidation / theft of my belongings / ...] by [name(s)] on [date]

Sir / Madam,

1. I am [name], residing at [address]. My wife [name] and I have been living separately since [date]. Matrimonial proceedings are pending between us in [court].
2. On [date] at about [time], at [place], [name] [specific act: what was said or done, in exact words where possible].
3. [Witnesses present: names and contact details.]
4. [Evidence: messages, call recordings, CCTV, photographs; copies attached.]
5. These acts amount to offences under [e.g. s.351 BNS (criminal intimidation)].
6. I request you to register an FIR and take action in accordance with law.

[For SP: I submitted a complaint at [police station] on [date] (copy attached, receipt no. __). No FIR has been registered.]

Yours faithfully,
[Name, address, phone, email]
Enclosures: [list]`)}
  ${warn('Keep it factual', `<p>A complaint full of exaggerations or general allegations about her character will not be acted on and may be used against you. State specific acts, dates and evidence. Do not file complaints as a tit-for-tat.</p>`)}`, k:['State specific acts, dates, words and evidence.','Get a receipt; escalate to the SP under s.173(4) BNSS if refused.','Then the Magistrate under s.175(3) BNSS.']},

 {id:'args', t:'Written arguments and list of documents', m:7, b:`
  <p class="lead">Written arguments connect the evidence to the issues. Judges often write judgments with written arguments open beside them, so a clear, referenced document directly shapes the result.</p>
  <h3>How to write them</h3>
  <ul><li><strong>Issue by issue</strong>, in the order the court framed them.</li><li>For each issue: who has the burden, what her evidence says, why it is unreliable (contradictions, omissions, admissions), and what your evidence proves.</li><li><strong>Every point with a reference</strong>: exhibit number, deposition page and line.</li><li><strong>Judgments</strong>: few and relevant. Name, year, citation, and the one proposition you rely on. Attach copies of the relevant pages.</li><li><strong>Length</strong>: aim for 5 to 15 pages. Longer is rarely better.</li></ul>
  ${tpl('t-arg', `WRITTEN ARGUMENTS ON BEHALF OF THE RESPONDENT

1. Brief facts (half a page, dated).
2. Issues framed by the Court: [copy them].
3. Issue-wise submissions:
   Issue 1: Whether the respondent treated the petitioner with cruelty. (Onus: petitioner)
   (a) The petition alleges a dowry demand in June 2021 (para 7). PW-1 in cross-examination (page 12) admitted that she did not mention this in her FIR of February 2023 (Ex. R-5).
   (b) Her DV petition (Ex. R-6, para 4) gives a different amount and date.
   (c) The respondent was in Pune on the alleged date (Ex. R-3, attendance record).
   (d) No medical record, complaint or independent witness supports the allegation.
   Conclusion: Issue 1 should be answered in the negative.
   Issue 2: ...
4. Judgments relied on: [name, year, citation, the one sentence that helps].
5. Relief sought.

Respondent in person`)}
  ${tpl('t-docs', `LIST OF DOCUMENTS FILED BY THE RESPONDENT

S.No. | Date       | Description                              | Original / copy | Pages
1     | 12.05.2021 | Marriage invitation                      | Copy            | 1-2
2     | 2023-24    | Income tax return                        | Copy            | 3-8
3     | 01.03.2024 | Chat messages with s.63 BSA certificate  | Printout        | 9-30`)}`, k:['Argue issue by issue with exhibit and deposition page references.','Show contradictions, omissions and admissions.','Few, relevant judgments with the exact proposition.']}
], quiz:[
 {q:'What must every verification clause separate?', o:['Facts and law','Statements true to your knowledge and those on information or belief','Old and new section numbers'], a:1, w:'The verification states which paragraphs are from personal knowledge and which are on information or belief.'},
 {q:'In a written statement, an allegation you don\'t specifically deny may be…', o:['Ignored','Taken as admitted','Sent to mediation'], a:1, w:'Order VIII CPC: allegations not specifically denied may be treated as admitted.'},
 {q:'Her lawyer sends you a legal notice alleging cruelty. What is usually best?', o:['Ignore it','A calm, factual reply within time, offering mediation','An angry reply listing her faults'], a:1, w:'Your reply or silence can be shown in court later.'},
 {q:'A good ground of appeal…', o:['Says the judgment is unfair','Points to a specific error with exhibit and page references','Repeats the whole case'], a:1, w:'Grounds must identify specific errors in the judgment.'},
 {q:'What must a condonation of delay application do?', o:['Apologise','Explain every day of delay with proof','Attach character certificates'], a:1, w:'Unexplained gaps are what courts refuse.'}
]});
