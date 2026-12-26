/* Module 12: casefiles. Content only; helpers come from js/links.js. Lesson ids are saved in progress: never rename. */
const caseNote = note('About these case files', `<p>These are illustrative composites built from common patterns in Indian matrimonial litigation. They are not real cases, the names are invented, and timelines vary widely between courts. Use them to see how the steps in this course fit together, not as a prediction for your own case.</p>`);
const caseTimeline = rows => tbl(['When','What happened','What he did','Why it mattered'], rows);

MODS.push({id:'casefiles', title:'Case files: full cases, worked step by step', sum:'Five complete cases followed from the first notice to the end: every decision, every filing, what worked, what went wrong, and what you can copy. Read the one closest to your situation first.', lessons:[

 {id:'rahul', t:'Case file 1: five cases in two cities, settled in eighteen months', m:12, b:`
  ${caseNote}
  <h3>The facts</h3>
  <p><strong>Rahul</strong>, 34, a software engineer in Pune, married <strong>Neha</strong>, 31, a homemaker. No children. After two years of quarrels over living with his parents, Neha returned to her parents in Lucknow. Within four months she filed a DV case and a maintenance case in Lucknow, sent a legal notice demanding her jewellery, and a 498A complaint was registered at her local police station naming Rahul, his parents and his married sister.</p>
  <h3>The case, month by month</h3>
  ${caseTimeline([
   ['Month 1','Legal notice demanding jewellery and Rs 25 lakh','Replied within 15 days: denied cruelty and dowry, listed the jewellery that was with her, offered to return anything at his home in the presence of both families, with an inventory.','A calm reply on record, with an offer, later showed the court he was reasonable. See <a href="#m/drafting/notice">Replying to a legal notice</a>.'],
   ['Month 2','498A FIR; police notice under s.35 BNSS','Applied for anticipatory bail for himself and his parents through a lawyer. Attended the police station with a short written statement and copies of documents. His sister lived in another state and was named only generally.','No arrest. Bail conditions were attended faithfully.'],
   ['Month 3','DV and s.144 maintenance cases in Lucknow','Appeared through video for the first date after an exemption application. Filed replies and his <strong>Rajnesh affidavit</strong> on the second date, with salary slips, Form 16, home-loan statement and proof of his parents\' dependence.','Filing first, completely, set the tone. Her affidavit, filed two months later, showed a teaching job she had left only a month before the case.'],
   ['Month 5','Interim maintenance argued','Showed her recent employment and qualifications. Asked that DV and s.144 interim maintenance be one figure, with adjustment, under Rajnesh.','Interim maintenance was fixed at about half the amount claimed, in one case only, adjusted in the other.'],
   ['Month 6','Quashing petition for his sister','A lawyer filed a s.528 BNSS petition in the High Court for the sister, on the ground of omnibus allegations (<strong>Kahkashan Kausar, 2022</strong>).','The High Court stayed proceedings against her. The family pressure on Rahul fell immediately.'],
   ['Month 7','Neha filed a Supreme Court transfer petition to move any divorce case to Lucknow','Rahul had not filed for divorce, but she anticipated it. He replied briefly and said he was open to mediation.','The Supreme Court referred both sides to its mediation centre.'],
   ['Months 8 to 12','Supreme Court mediation, four sessions','Came with a one-page proposal covering every case: lump-sum alimony in three instalments, return of jewellery by inventory, withdrawal of DV and s.144, quashing of the 498A for all, mutual consent divorce.','A written, global proposal turned a vague conversation into a negotiation. He moved up in two steps and stopped at his walk-away figure.'],
   ['Month 12','Settlement signed','MoU recorded before the Supreme Court. First instalment on signing (15%).','Small first instalment: neither side bore all the risk.'],
   ['Months 13 to 18','Decree and quashing','The Supreme Court, with both sides\' consent, dissolved the marriage under Article 142 and quashed the 498A. Second instalment on the decree; final instalment on the withdrawal of the DV and s.144 cases.','Every case closed in one sequence. Total: 18 months.']])}
  <h3>What made the difference</h3>
  <ul>
   <li><strong>He treated all five cases as one dispute</strong>, with one master list and one consistent account.</li>
   <li><strong>He disclosed first and fully</strong>, which made her disclosure the issue.</li>
   <li><strong>He got his family out early</strong>, which removed the strongest emotional pressure.</li>
   <li><strong>He used her transfer petition</strong> to reach Supreme Court mediation, where a single order can end everything.</li>
   <li><strong>He paid in instalments tied to stages</strong>, with the largest at the end.</li>
  </ul>
  ${note('What you can copy', `<p><a href="#m/fast/collapse">Collapsing many cases</a> · <a href="#m/fast/exits">The fastest exits</a> · <a href="#m/settle/mou">Settlement MoU</a> · <a href="#m/evidence/income">Proving her income</a></p>`)}`, k:['Treat every case as one dispute with one consistent account.','Disclose first; get relatives out early; use the transfer petition to reach mediation.','Tie payments to stages, largest at the end.']},

 {id:'arjun', t:'Case file 2: a father shut out, and the way back', m:12, b:`
  ${caseNote}
  <h3>The facts</h3>
  <p><strong>Arjun</strong>, 38, a bank officer in Bengaluru, separated from <strong>Priya</strong> when their son <strong>Aarav</strong> was six. Priya moved with Aarav to her parents' flat in the same city. For the first two months Arjun saw Aarav on weekends. Then visits stopped: "Aarav is busy", "Aarav is unwell", and finally "Aarav doesn't want to see you."</p>
  <h3>The case, month by month</h3>
  ${caseTimeline([
   ['Month 1','Visits reduced','Started a contact log the same week. Moved all communication to email: short, polite proposals for each weekend.','The log became the core of his case.'],
   ['Month 3','Visits stopped','Sent one final written request proposing a schedule. No reply. Filed a guardianship and custody petition under '+A('gwa','GWA')+' in the family court, with an interim application for visitation and a detailed <a href="#m/fathers/plan">parenting plan</a>.','Asked for visitation, not custody. The judge saw a father wanting contact, not a fight.'],
   ['Month 4','First hearing; Priya said Aarav was afraid of him','Did not argue. Said he would accept any arrangement the court thought right, including supervised visits, and asked for the court counsellor.','The court ordered two-hour visits in the court\'s children\'s room on alternate Saturdays.'],
   ['Months 4 to 6','Six children\'s room visits','Came early with a puzzle, drawing books and an album of old photos. The first visit, Aarav hid behind the counsellor. By the third, he was laughing.','The counsellor\'s report described a warm, relaxed bond and a child who became anxious only when his mother arrived to collect him.'],
   ['Month 7','Application to extend','Cited the counsellor\'s report. Asked for day visits outside the court, then overnight, on a timetable.','Order: day visits for two months, then alternate weekends with an overnight stay.'],
   ['Months 8 to 10','Visits denied three times; Aarav repeated "Papa never paid for me"','Did not react in front of Aarav. Logged each instance. Continued paying school fees directly to the school.','Filed a <a href="#m/fathers/paremedy">compliance application</a> with the log and fee receipts, and asked for a child psychologist\'s assessment, offering to pay.'],
   ['Month 11','Psychologist\'s report','The report noted Aarav\'s warmth toward his father, adult phrases repeated about money, and anxiety about upsetting his mother. It recommended continued, regular contact and counselling for both parents.','The court ordered make-up weekends, handovers at school (Friday pickup, Monday drop), counselling for both parents, and a warning about further breach.'],
   ['Months 12 to 30','Steady contact','Never missed a weekend or a video call. Attended PTMs. Wrote to the school as natural guardian.','At the final hearing the court granted joint guardianship, alternate weekends, half of the long holidays and alternate festivals, with Aarav residing with his mother.']])}
  <h3>What made the difference</h3>
  <ul>
   <li><strong>He asked for contact, not victory.</strong> A father asking to see his son, and accepting supervision, is hard to refuse.</li>
   <li><strong>He let the professionals speak.</strong> The counsellor and psychologist said what he could not say without seeming to attack Priya.</li>
   <li><strong>He kept paying and kept turning up</strong>, even when visits were blocked.</li>
   <li><strong>He never involved Aarav.</strong> No questions, no corrections, no recordings.</li>
  </ul>
  ${warn('What he nearly did wrong', `<p>In month 3, Arjun was tempted to collect Aarav from school without telling Priya. A friend talked him out of it. That single act could have led to a police complaint, a habeas corpus petition, and a court that no longer trusted him.</p>`)}
  ${note('What you can copy', `<p><a href="#m/fathers/plan">Parenting plan</a> · <a href="#m/fathers/paproof">The contact log</a> · <a href="#m/fathers/paremedy">Remedies for blocked contact</a> · <a href="#m/fathers/visits">Making every visit count</a></p>`)}`, k:['Start the contact log on day one and move communication into writing.','Ask for contact and accept supervision; let counsellors and psychologists speak.','Keep paying and keep turning up, even when visits are blocked.']},

 {id:'vikram', t:'Case file 3: an inflated maintenance claim', m:10, b:`
  ${caseNote}
  <h3>The facts</h3>
  <p><strong>Vikram</strong>, 36, a sales manager in Delhi earning Rs 85,000 a month net, separated from <strong>Anjali</strong>, a graduate with a B.Ed. She filed a maintenance case under ${A('bnss','s.144 BNSS')} claiming Rs 60,000 a month for herself and their daughter, saying she had no income and Vikram earned Rs 2 lakh a month.</p>
  <h3>The case, month by month</h3>
  ${caseTimeline([
   ['Month 1','Notice of the maintenance case','Collected 12 months of salary slips, Form 16, three years of ITRs, bank statements, the home-loan EMI schedule, and proof that his widowed mother depended on him.','Real numbers, with documents, beat claims.'],
   ['Month 2','First appearance','Filed his reply and Rajnesh affidavit on the first effective date.','The court saw the actual figure at once.'],
   ['Month 3','Her affidavit: "no income, no qualifications"','He knew she had taught at a private school before marriage, and her LinkedIn profile, publicly visible, listed a current post as a tutor at a coaching centre.','He did not confront her. He preserved the public profile with date and URL.'],
   ['Month 4','Application for documents','Applied under '+A('bnss','s.94 BNSS')+' for summons to the coaching centre for her appointment and salary records, and for her bank statements for 12 months.','A specific, grounded request, not fishing. The court allowed it.'],
   ['Month 6','Records produced','The coaching centre confirmed employment at Rs 28,000 a month. Bank statements showed regular deposits.','Her credibility on income was gone. Vikram considered a false-evidence application, but chose to use the records in argument instead, and kept the option in reserve.'],
   ['Month 7','Interim maintenance decided','Argued: her income, his real net income after tax, PF, EMI and his mother\'s needs; the daughter\'s actual school fees and needs.','Interim maintenance: Rs 6,000 for Anjali and Rs 12,000 for the daughter, far below the claim. He paid the daughter\'s school fees directly to the school and asked for that to be adjusted.'],
   ['Months 8 to 14','Evidence and final order','Cross-examined her on the employment, using the produced records. Short and specific.','The final order kept the same figures. Two years later, when his salary dropped after a job change, he applied for a reduction under '+A('bnss','s.146 BNSS')+' with the new appointment letter.']])}
  <h3>What made the difference</h3>
  <ul>
   <li><strong>He disclosed honestly first</strong>, so the comparison was his documents against her claims.</li>
   <li><strong>He used the court's power to get her records from the source</strong>, not screenshots she could dispute.</li>
   <li><strong>He kept the false-evidence route in reserve</strong>, rather than turning the case into a fight about perjury.</li>
   <li><strong>He kept paying</strong>, which meant he could later ask for a change with clean hands.</li>
  </ul>
  ${note('What you can copy', `<p><a href="#m/evidence/income">Proving her income</a> · <a href="#m/roadmaps/maint">Maintenance roadmap</a> · <a href="#m/fast/leverage">Lawful pressure points</a></p>`)}`, k:['Disclose first, with documents.','Get her income records from the employer or bank through the court.','Keep paying, and apply to change the order when your circumstances genuinely change.']},

 {id:'sameer', t:'Case file 4: a stalled divorce case restarted', m:10, b:`
  ${caseNote}
  <h3>The facts</h3>
  <p><strong>Sameer</strong>, 41, filed for divorce on the ground of cruelty in a family court in Jaipur. Three years later the case was still at the written statement stage. His wife's lawyer had taken 14 adjournments: counsel busy, documents awaited, settlement talks, illness. Sameer had attended every date and said nothing.</p>
  <h3>The case, month by month</h3>
  ${caseTimeline([
   ['Month 1 (year 4)','He read the order sheets on eCourts','Made a date chart: 31 hearings, 14 adjournments sought by her side, 9 dates with the court on leave or the post vacant, 0 sought by him.','The chart turned a feeling into proof. See <a href="#m/fast/clock">Where the years go</a>.'],
   ['Month 1','Next hearing','For the first time, objected to the adjournment and asked that his readiness be recorded and that time be granted as a last opportunity with costs.','The order sheet read: "Last opportunity. Costs Rs 2,000."'],
   ['Month 2','Written statement still not filed','Filed an application to close her right to file the written statement, citing '+A('cpc','Order XVII Rule 1')+', '+A('cpc','s.35B CPC')+' and the date chart.','The written statement was filed the same day, with the costs paid.'],
   ['Month 3','Filed an expedite application','Cited '+A('hma','s.21B HMA')+' (six-month endeavour) and asked for a dated schedule: issues, his evidence, her evidence, arguments.','The court fixed a schedule over five months. See <a href="#m/fast/limits">Time limits</a>.'],
   ['Months 4 to 5','Her side missed the evidence date twice','Asked for last opportunity, then for her evidence to be closed.','Her evidence was completed on the next date.'],
   ['Month 6','The judge was transferred','Handed up a one-page note of the stage and the schedule.','The new judge adopted the schedule.'],
   ['Months 7 to 10','Arguments delayed again','Filed an Article 227 petition in the High Court for a time-bound direction, with the date chart.','The High Court directed disposal within four months.'],
   ['Month 12','Decree of divorce','Filed short written arguments with references to the evidence.','Total after he changed approach: 12 months, after three years of drift.']])}
  <h3>What made the difference</h3>
  <ul>
   <li><strong>He stopped being silent.</strong> Most of the three wasted years came from adjournments nobody objected to.</li>
   <li><strong>He climbed the ladder in order</strong>: objection, last opportunity, costs, closure, schedule, High Court.</li>
   <li><strong>He used the order sheets as evidence</strong>, which made the High Court petition straightforward.</li>
  </ul>
  ${note('What you can copy', `<p><a href="#m/fast/adjourn">Stopping adjournments</a> · <a href="#m/fast/limits">Time limits and the expedite application</a> · <a href="#m/fast/hc">High Court directions</a></p>`)}`, k:['Read the order sheets and make a date chart.','Object, ask for last opportunity with costs, then closure, then a dated schedule.','Go to the High Court with the chart when the trial court still cannot move.']},

 {id:'karthik', t:'Case file 5: the mistakes, and how he recovered', m:11, b:`
  ${caseNote}
  <h3>The facts</h3>
  <p><strong>Karthik</strong>, 33, a businessman in Chennai, was served with a divorce petition and a DV case. Angry and advised by friends, he made almost every common mistake in the first year. This case file shows what each mistake cost and how he recovered.</p>
  <h3>The mistakes, and their cost</h3>
  ${tbl(['Mistake','What happened','Cost'],[
   ['Posted about his wife on social media, calling the cases "fake"','Her lawyer filed screenshots in the DV case.','A protection order with stricter terms, and a judge who already distrusted him.'],
   ['Moved his business income into his brother\'s name','His bank statements showed the transfers starting a month after the petition.','The court drew an adverse inference and fixed interim maintenance on his past income, higher than his real current income.'],
   ['Stopped paying interim maintenance to "force her to settle"','She filed for recovery.','A recovery warrant, attachment of his account, and an application to strike off his defence in the divorce case.'],
   ['Missed two hearings in the divorce case','The court proceeded ex parte.','An ex parte divorce decree on her terms was close; he would have lost the right to contest.'],
   ['Sent her a message: "Withdraw the cases or you will regret it"','She filed a police complaint.','A new criminal case for criminal intimidation.']])}
  <h3>The recovery, month by month</h3>
  ${caseTimeline([
   ['Month 13','He found legal aid and this course','Stopped all posting and deleted nothing (deleting can look like hiding evidence). Wrote down every case and every date.','Stopping the damage came first.'],
   ['Month 13','The ex parte order','Applied immediately to set aside the ex parte order with an affidavit explaining his absence, and condonation for any delay (<a href="#m/interim/restore">Absence and ex parte orders</a>).','The court set it aside on payment of costs.'],
   ['Month 14','Arrears','Paid the full arrears with a loan from his father, and filed proof.','The strike-off application was withdrawn. The recovery warrant was recalled.'],
   ['Month 15','Income','Filed a fresh, honest Rajnesh affidavit and, through his lawyer, explained the transfers and reversed them.','The court later revised interim maintenance to reflect his actual income, but noted the earlier conduct.'],
   ['Month 16','The intimidation case','Obtained bail through a lawyer. Wrote nothing further to her. All communication through lawyers.','No new incidents. The case was later included in the settlement.'],
   ['Months 17 to 24','Mediation','Apologised in mediation for the posts and the message, without admitting the original allegations. Made a written, global proposal.','A settlement covering all cases, including quashing of the intimidation case. Mutual consent divorce.']])}
  <h3>What he learned</h3>
  <ul>
   <li><strong>Every "trick" created a new problem</strong> that took months and money to undo. See <a href="#m/fast/backfire">Tricks that backfire</a>.</li>
   <li><strong>Recovery is possible</strong> if you stop at once, comply fully, and show the court a changed approach.</li>
   <li><strong>An apology for your own conduct</strong>, without admitting false allegations, can unlock a settlement.</li>
  </ul>
  ${warn('If you have already made these mistakes', `<ol><li>Stop at once: no posts, no messages to her, no more transfers.</li><li>Comply: pay arrears, attend every date, file honest disclosures.</li><li>Undo what you can: set aside ex parte orders, reverse transfers, take bail.</li><li>Get legal aid or a lawyer for the criminal parts.</li><li>Show the change on the record, date after date.</li></ol>`)}`, k:['Posting, hiding income, stopping payment, missing dates and threats each create new cases.','Recover by stopping, complying fully and undoing what you can.','An apology for your own conduct can unlock settlement without admitting false allegations.']}

], quiz:[
 {q:'In Case file 1, what turned vague mediation talks into a real negotiation?', o:['Threatening a counter-case','A one-page written proposal covering every case','Refusing to attend'], a:1, w:'A written, global proposal gives the mediator something concrete to work with.'},
 {q:'In Case file 2, why did Arjun ask for visitation rather than custody at first?', o:['Because fathers cannot get custody','Because asking for contact, and accepting supervision, is hard to refuse and builds trust','Because it is cheaper'], a:1, w:'Ask for what is good for the child now, and build up.'},
 {q:'In Case file 3, how did Vikram prove his wife\'s income?', o:['By hiring a private detective','Through a court summons for records from her employer and bank','By recording her phone calls'], a:1, w:'Records from the source, obtained through the court, cannot easily be disputed.'},
 {q:'In Case file 4, what was the first thing Sameer did differently?', o:['Filed in the High Court','Objected to the adjournment and asked for last opportunity with costs','Changed his lawyer'], a:1, w:'Most delay comes from adjournments nobody objects to.'},
 {q:'In Case file 5, what was the first step in Karthik\'s recovery?', o:['Deleting his posts','Stopping all posting and contact, and listing every case and date','Filing a counter-case'], a:1, w:'Stop the damage first; deleting evidence can look like hiding it.'}
]});
