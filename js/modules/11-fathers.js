/* Module 11: fathers. Content only; helpers come from js/links.js. Lesson ids are saved in progress: never rename. */
MODS.push({id:'fathers', title:'Fathers and children: staying in your child\'s life', sum:'How a father earns the court\'s trust, builds a parenting plan judges adopt, makes every visit count, recognises and proves parental alienation, and uses the remedies the law gives to keep a real relationship with his children.', lessons:[

 {id:'goodwill', t:'The goodwill father: what judges actually notice', m:10, b:`
  <p class="lead">In a custody or visitation case the judge is not deciding who was the better spouse. The judge is deciding which arrangement is best for the child, and whether each parent can be trusted to put the child first. Every father can win that second question, whatever happened in the marriage. Most of it is won outside the courtroom, through habits the record later shows.</p>
  <h3>What judges look for in a father</h3>
  ${tbl(['The judge is asking','What shows it','What undermines it'],[
   ['Is he consistent?','Every visit attended, on time, for the full period. Every video call made. A log that shows it.','A missed visit you asked for. Arriving late. Cancelling at short notice.'],
   [`Does he know the child's life?`,`School name, class teacher, friends, doctor, allergies, favourite food, fears. PTM attendance, school messages, medical visits.`,`Not knowing the class or the doctor. Learning about the child only through the case.`],
   ['Does he support the child\'s bond with the mother?',`Speaking of her respectfully to the child. Encouraging the child to call her. Returning the child on time and calm.`,`Any negative word about her or her family in front of the child. Questioning the child about her.`],
   ['Does he keep the child out of the case?','Never discussing the case, money or allegations with the child. No messages through the child.','Telling the child "your mother won\'t let me see you." Asking the child to carry papers or messages.'],
   ['Does he provide?','Child maintenance paid on time, school fees and medical bills paid with receipts, even while the case runs.','Stopping payments because visits are denied.'],
   ['Is his home ready for the child?',`A space for the child, a plan for care during working hours, a school route, help from family if needed. Photos and a short note.`,`A vague "my mother will look after him."`],
   ['Is he calm under pressure?','Polite, brief written communication. Calm in court even when provoked.','Angry messages, shouting at handovers, social media posts.']])}
  <h3>Twelve habits that build goodwill</h3>
  <ol>
   <li><strong>Turn up, every time.</strong> Consistency is the single most persuasive fact in a father's case.</li>
   <li><strong>Pay for the child first, and prove it.</strong> Pay school fees directly to the school where you can, and keep receipts. Tell the court you are doing so.</li>
   <li><strong>Write, do not argue.</strong> Use email or one messaging thread for child matters. Short, polite, factual. Assume the judge will read every word, because one day the judge might.</li>
   <li><strong>Propose, do not demand.</strong> "I propose to collect Aarav at 10 am on Saturday and return him at 6 pm. Please let me know if another time suits better."</li>
   <li><strong>Offer flexibility.</strong> If she asks to swap a date for a genuine reason, agree and record it. You will need the same courtesy later, and the record shows who is reasonable.</li>
   <li><strong>Be involved at school.</strong> Write to the principal as the child's father and guardian, asking for progress reports and PTM notices. Attend. Keep the emails.</li>
   <li><strong>Know the doctor.</strong> Keep copies of vaccination and medical records. Attend appointments when you can.</li>
   <li><strong>Remember every date.</strong> Birthdays, festivals, exams, school functions. A card or a short call on the day matters more than a large gift.</li>
   <li><strong>Speak well of the mother to the child.</strong> "Mamma loves you very much, and so do I." Children who are allowed to love both parents do better, and judges know it.</li>
   <li><strong>Keep extended family in line.</strong> Your parents and siblings must follow the same rules: no comments about her, no questions to the child.</li>
   <li><strong>Learn.</strong> A short parenting course or counselling sessions, with a certificate or note, shows the court you take the role seriously.</li>
   <li><strong>Keep the long view.</strong> Children grow up and remember who kept turning up. Your behaviour now is what they will judge you by at 18.</li>
  </ol>
  ${note('Goodwill is evidence', `<p>Every habit above leaves a record: a visit log, payment receipts, school emails, polite messages. In a contested custody case, that record is your evidence. Start it on day one. See <a href="#m/fathers/paproof">Documenting your relationship</a>.</p>`)}`, k:['Judges ask whether you are consistent, involved, supportive of the mother\'s bond, and calm.','Turn up every time; pay for the child first and keep receipts.','Every good habit leaves a record that becomes your evidence.']},

 {id:'plan', t:'A parenting plan the court can adopt', m:10, b:`
  <p class="lead">Judges are busy. A father who hands up a clear, fair, child-focused parenting plan often finds that the court adopts much of it, because it saves the judge from designing one. A plan also shows that you have thought about the child's life, not just your own time.</p>
  <h3>Schedules by age</h3>
  ${tbl(['Child\'s age','What usually works','Notes'],[
   ['Under 3','Short, frequent contact: two or three visits a week of 2 to 3 hours, at or near the child\'s home; video calls on other days','Very young children need frequent contact more than long contact. Overnights are usually phased in later.'],
   ['3 to 6','Alternate weekends (a day, then overnight as the child settles), one weekday visit, fixed video calls','Build up gradually. Courts often start with day visits.'],
   ['7 to 12','Alternate weekends Friday evening to Sunday evening, one weekday dinner, half of the long holidays, alternate festivals and birthdays','School routine comes first. Offer to take the child to school on Mondays.'],
   ['13 and over','A framework with flexibility; the teenager\'s activities, exams and wishes count heavily','Courts listen closely to teenagers. Focus on the relationship, not the clock.']])}
  ${tpl('tpl-parenting-plan',`PROPOSED PARENTING PLAN
For: [Child's name], born [date], studying in [class], [school]

1. RESIDENCE
   The child will continue to reside with [the mother / the father] at
   [address], so that the child's schooling and routine are not disturbed.

2. REGULAR TIME WITH THE [FATHER]
   (a) Alternate weekends: from Saturday [10 am] to Sunday [6 pm],
       collection and return at [the child's home / an agreed place].
   (b) Every [Wednesday], [5 pm] to [8 pm].
   (c) Video calls every [Monday, Thursday] at [7:30 pm] for about 20 minutes.

3. HOLIDAYS AND SPECIAL DAYS
   (a) Summer vacation: [half], in [one / two] blocks, dates to be agreed by
       [1 April] each year.
   (b) Winter vacation and Diwali/[festival]: alternately each year.
   (c) Child's birthday: [3 hours] with the parent who does not have the
       child that day; alternate years for the full day.
   (d) Father's Day and the father's birthday with the father; Mother's Day
       and the mother's birthday with the mother.

4. SCHOOL AND HEALTH
   (a) Both parents may receive report cards, attend parent-teacher
       meetings and school events, and speak to teachers.
   (b) Both parents receive medical information and may attend
       appointments. Either parent may act in an emergency and will
       inform the other at once.

5. DECISIONS
   Major decisions (change of school, city, religion, non-emergency
   medical treatment, travel abroad, passport) will be taken jointly, or by
   the court if the parents disagree.

6. COMMUNICATION
   (a) The parents will communicate about the child only by [email / one
       messaging thread], politely and about the child only.
   (b) Neither parent will discuss the case with the child, speak badly of
       the other parent or their family, or use the child to carry messages.

7. CHANGES AND MISSED TIME
   (a) Swaps are by written agreement, at least [48 hours] in advance.
   (b) Time lost because of illness or a genuine emergency will be made up
       within [four weeks].

8. GRANDPARENTS
   The paternal grandparents may join the father's time.

9. REVIEW
   The plan will be reviewed after [six months] and as the child grows.`)}
  <h3>How to use it</h3>
  ${flow([
   ['Send it first','Email the plan to her, or through her lawyer, as a proposal. Ask for her comments within two weeks. This shows good faith before the court sees it.'],
   ['File it with your application','Attach it to your application for interim visitation or your custody petition as "the applicant\'s proposed parenting plan".'],
   ['Offer it at mediation','Mediators like concrete proposals. Agree on the parts you can, and leave only the disputed parts for the court.'],
   ['Ask for it to be made an order','Agreed terms are recorded as a consent order. Disputed terms are decided by the court. Either way, ask that the final schedule be written out in detail. Vague orders like "reasonable access" are impossible to enforce.']])}
  ${warn('Fair, not maximal', `<p>A plan that asks for 50% of the time for a two-year-old who has always lived with the mother will be read as a tactic. Ask for what is good for the child now, and for a review as the child grows. Courts trust fathers who build up gradually.</p>`)}`, k:['Hand the court a detailed plan; judges often adopt much of a clear, fair one.','Match the schedule to the child\'s age and build up gradually.','Always ask for a specific written schedule; "reasonable access" cannot be enforced.']},

 {id:'visits', t:'Making every visit count', m:9, b:`
  <p class="lead">Each visit is two things at once: time with your child, and a piece of evidence about the kind of father you are. Prepare for both.</p>
  <h3>Before, during and after</h3>
  ${tbl(['Stage','Do','Avoid'],[
   ['Before','Confirm the time in writing the day before. Plan an activity suited to the child\'s age. Arrive 10 minutes early.','Arriving late or without a plan. Bringing relatives the order does not cover.'],
   ['Handover','Greet the mother politely. Keep it short and cheerful. If there is tension, say nothing and leave with the child.','Discussing the case, money or the schedule at the handover. Arguments in front of the child.'],
   ['During','Ordinary, warm time: food, play, homework, a walk. Let the child talk. Listen.','Asking about the mother, her home or her family. Questioning the child about what they have been told. Photos posed as "evidence".'],
   ['If the child mentions the case','"That\'s grown-up stuff, and Mamma and Papa are sorting it out. You don\'t have to worry about it. I love you."','Correcting the child\'s account or explaining your side.'],
   ['Return','On time, fed, clean, with homework done. Say goodbye warmly: "See you on Wednesday!"','Returning late. Long, emotional goodbyes that make the child feel responsible for your sadness.'],
   ['After','Write a short log entry the same day: time, place, what you did, the child\'s mood, anything unusual.','Writing anything angry. Messaging her about the visit except for facts.']])}
  <h3>Supervised visits and court children's rooms</h3>
  <p>Many family courts start contact in a child-friendly room at the court, or with a counsellor present, especially after a long gap. Accept it. Supervised contact is not a finding against you. It is the bridge to unsupervised contact.</p>
  <ul>
   <li>Bring something to do together: a book, a puzzle, drawing materials, a simple game.</li>
   <li>Let the child warm up. If they hang back for the first twenty minutes, that is normal.</li>
   <li>Thank the supervisor or counsellor. Their report will reach the judge.</li>
   <li>After three or four good sessions, apply to move to visits outside the court, then to longer visits, then to overnights. Cite the counsellor's notes.</li>
  </ul>
  <h3>The first visit after a long gap</h3>
  <ul>
   <li>Expect shyness, silence or even hostility. Do not take it personally and do not press.</li>
   <li>Do not ask "Why didn't you call me?" or "Did you miss me?" Start fresh: "I'm so happy to see you."</li>
   <li>Keep it short and positive. A good one-hour visit is better than a strained four-hour one.</li>
   <li>Bring a small photo album of good times together. Let the child look at it if they want.</li>
  </ul>
  ${note('Gifts', `<p>Small, age-appropriate gifts on birthdays and festivals are fine. Large or frequent gifts, or gifts the mother cannot match, are read as "buying" the child and can harm you. Spend the money on school fees instead, and keep the receipt.</p>`)}`, k:['Every visit is time with your child and evidence of your parenting; prepare for both.','Never question the child about the mother or the case.','Accept supervised visits as a bridge, and build up step by step.']},

 {id:'alienation', t:'Recognising parental alienation', m:11, b:`
  <p class="lead">Parental alienation is when one parent, deliberately or not, turns a child against the other parent without good reason, so that the child resists or refuses contact. It is one of the most painful things a separated father can face. Indian courts have recognised it, but they are careful with the label. To succeed, you must show the behaviour and its effect on the child, not just use the word.</p>
  <h3>What Indian courts have said</h3>
  <ul>
   <li>In <strong>Vivek Singh v Romani Singh (2017)</strong> the Supreme Court discussed parental alienation and recognised that a child can be influenced against a parent by the parent with custody, while still deciding the case on the child's overall welfare.</li>
   <li>In <strong>Yashita Sahu v State of Rajasthan (2020)</strong> the Supreme Court stressed that a child has a right to the love and company of both parents, and that video contact can be ordered as part of visitation.</li>
   <li>The welfare of the child is the paramount consideration (${A('hmga','s.13 HMGA')}; ${A('gwa','s.17 GWA')}; <strong>Gaurav Nagpal v Sumedha Nagpal (2009)</strong>). A parent's willingness to support the child's relationship with the other parent is part of welfare.</li>
   <li>The Law Commission of India (Report No. 257, 2015) recommended shared parenting and recognised the harm of one parent excluding the other. It has not yet been enacted, but it is persuasive material.</li>
  </ul>
  <h3>Behaviours by the other parent that point to alienation</h3>
  ${tbl(['Behaviour','Examples'],[
   ['Blocking contact','Visits cancelled at the last minute, calls not answered, activities scheduled during your time, "the child is sick" without proof, moving without notice.'],
   ['Undermining you','Telling the child you do not love them, abandoned them, do not pay, are dangerous, or "left the family". Calling you by your first name or "that man" to the child.'],
   ['Erasing you','Removing your photos, changing the child\'s surname or school records without consent, introducing a new partner as "papa".'],
   ['Making the child choose','"If you go with him, you are betraying me." Rewarding the child for refusing visits. Visible distress when the child enjoys time with you.'],
   ['Using the child as a messenger or spy','Asking the child what happens at your house, sending messages and demands through the child.'],
   ['Cutting off your family','Grandparents and cousins suddenly excluded, with no reason given.']])}
  <h3>Signs in the child</h3>
  <ul>
   <li>Rejection of you that is sudden, total and out of proportion to anything that happened.</li>
   <li>Reasons that are trivial or absurd ("he made me eat vegetables"), or adult phrases and incidents the child could not know or remember ("he never paid for us", "he harassed Mamma for dowry").</li>
   <li>No mixed feelings at all: you are all bad, the other parent all good.</li>
   <li>Insisting the rejection is "my own decision" before anyone asks.</li>
   <li>Hostility that spreads to your parents, siblings and even your pets.</li>
   <li>Warmth when alone with you that switches to hostility at handover or in front of the mother.</li>
  </ul>
  ${warn('Not every refusal is alienation', `<p>Courts distinguish alienation from three other situations:</p><ul><li><strong>Justified estrangement:</strong> the child resists because of something you actually did, such as violence, frightening anger, or long absence. The answer is to repair, often with a counsellor, not to accuse.</li><li><strong>Loyalty conflict:</strong> normal for children of separated parents. The child is anxious about upsetting either parent. It improves when the conflict reduces.</li><li><strong>Age and stage:</strong> teenagers pull away from both parents. Ordinary resistance is not alienation.</li></ul><p>Be honest with yourself first. A judge who sees a father blaming everything on the mother, when the record shows his own part, will lose trust in the rest of his case.</p>`)}
  ${note('Use the facts, not the label', `<p>Words like "parental alienation syndrome" can make judges cautious, because the label is debated among professionals. Describe the specific conduct, the dates and the effect on the child, and ask for specific remedies. If you use the term, use it to describe the behaviour, and back it with the counsellor's or psychologist's observations.</p>`)}`, k:['The Supreme Court has recognised that a child can be turned against a parent (Vivek Singh, 2017).','Show specific conduct, dates and effects, not just the label.','Distinguish alienation from justified estrangement, loyalty conflict and normal adolescence.']},

 {id:'paproof', t:'Documenting your relationship and proving alienation', m:10, b:`
  <p class="lead">Alienation is proved through a pattern, and a pattern is proved through records kept consistently over months. Start now, even if contact is going well. The father who kept a calm, dated record is the father whose account the court believes.</p>
  <h3>The contact log</h3>
  <p>Keep one log, in a notebook or spreadsheet, written the same day. Facts only, no opinions or insults.</p>
  ${tbl(['Date','Scheduled contact','What happened','Child\'s mood and words','Proof'],[
   ['12 Jan, Sat','Visit 10 am to 6 pm (order dated 3 Dec)','Arrived 9:50. Mother said the child was at a birthday party. No prior message.','Not seen','WhatsApp sent 9:55 and her reply, screenshot 14'],
   ['15 Jan, Wed','Video call 7:30 pm','Call not answered; second attempt 7:40 not answered.','Not seen','Call log screenshot 15'],
   ['19 Jan, Sat','Visit','Child met me at gate, smiled, then looked back at the house and said "I don\'t want to come, Mamma will be sad."','Quiet in the car for 10 minutes, then cheerful. Asked to stay longer.','Log only'],
   ['26 Jan, Sat','Visit','Child said "You never paid for my school." (Fees paid by me, receipts on file.)','Repeated adult phrase','Fee receipts 3 to 7']])}
  <h3>What else to keep</h3>
  <ul>
   <li><strong>Every request and every refusal in writing.</strong> If she refuses by phone, send a polite message confirming: "As discussed on the phone, you said Aarav cannot come on Saturday. I would like to make up this time next Saturday."</li>
   <li><strong>Payments:</strong> receipts for child maintenance, school fees, medical bills.</li>
   <li><strong>School and medical records</strong> showing your involvement, and any change made without your knowledge.</li>
   <li><strong>Photos and videos</strong> of ordinary good times. They show the relationship, which matters when she says the child is afraid of you.</li>
   <li><strong>Counsellor and supervisor reports</strong> from the court's children's room or mediation centre. Ask that they be placed on record.</li>
   <li><strong>Messages from the child</strong> sent to you on their own, which show warmth.</li>
  </ul>
  <h3>Getting an independent view: often the turning point</h3>
  <p>A judge cannot easily tell alienation from genuine fear. An independent professional can. Ask the court to:</p>
  ${flow([
   ['Refer the child to the court counsellor','Most family courts have counsellors. Ask for sessions with the child alone, then with each parent.'],
   ['Appoint a child psychologist','Ask for an assessment by a child psychologist or psychiatrist from a government hospital or a panel named by the court, with a report on the child\'s wishes, the reasons for any refusal, and the effect of contact.'],
   ['Interact with the child in chambers','The judge speaks to the child alone. Ask that this happen after counselling, not before, if you believe the child has been coached.'],
   ['Share the costs','Offer to pay all or most of the expert\'s fees. It shows confidence and removes an objection.']])}
  ${tpl('tpl-counsellor',`APPLICATION FOR REFERENCE OF THE MINOR CHILD FOR COUNSELLING AND
ASSESSMENT BY A CHILD PSYCHOLOGIST

1. By order dated [date], this Court granted the applicant visitation with
   the minor [name], aged [__], on [schedule].
2. Since [date], the minor has shown sudden resistance to contact. On
   [dates] the minor repeated phrases about matters the minor could not know,
   such as [example]. A log with dates is annexed (Annexure A-1).
3. On [dates] the scheduled contact did not take place for the reasons
   recorded in the log. [Summarise.]
4. The applicant has continued to pay [child maintenance / school fees]
   (Annexure A-2) and has attended every scheduled visit.
5. It is in the minor's welfare that the reasons for the resistance be
   understood by an independent professional before any further order.

PRAYER
(a) Refer the minor to the Court Counsellor for sessions with the minor
    alone and with each parent, with a report to this Court;
(b) Direct an assessment of the minor by a child psychologist from
    [hospital or panel], the fees to be borne by the applicant;
(c) Meanwhile, direct that the existing visitation continue [at the
    Court's child-friendly room / in the counsellor's presence].`)}
  ${warn('Never do these', `<ul><li>Never question the child to "collect evidence", or record the child secretly. It harms the child, courts strongly disapprove, and it turns your case around.</li><li>Never coach the child about what to tell the judge or counsellor.</li><li>Never show the child court papers, messages or your log.</li><li>Never post about the child or the case on social media.</li></ul>`)}`, k:['Keep a dated, factual contact log; confirm every refusal in writing.','Ask for the court counsellor and a child psychologist; offer to pay.','Never question or secretly record the child.']},

 {id:'paremedy', t:'Court remedies for blocked contact and alienation', m:11, b:`
  <p class="lead">Courts have a range of remedies, from gentle to drastic. Use them in order: the court is far more willing to escalate when it can see you tried each earlier step and the obstruction continued.</p>
  ${tbl(['Step','What to ask for','When'],[
   ['1. A specific order','A detailed schedule with times, places and video calls, instead of "reasonable access". (See <a href="#m/fathers/plan">Parenting plan</a>.)','At once. Vague orders are the root of most enforcement problems.'],
   ['2. Compliance application','A direction to comply, with a warning, and make-up time for every missed visit.','After two or three documented breaches.'],
   ['3. Counselling and assessment','Reference to the court counsellor; a child psychologist\'s assessment; sessions for both parents.','When the child resists or seems influenced.'],
   ['4. Structured reunification','Contact in the court\'s children\'s room or with a counsellor, then outside, then longer, on a written timetable.','After a long gap or strong resistance.'],
   ['5. Costs','Costs for each breach, including your travel and leave.','For repeated, unexplained breach.'],
   ['6. Contempt','Civil contempt in the High Court for wilful breach of a clear order (<a href="#m/settle/contempt">Contempt</a>).','For a clear pattern of deliberate defiance, with proof. Within one year of the breach.'],
   ['7. Modify the arrangement','More time, overnight stays, holiday time, shared custody or joint decision-making; a direction that the child spend a block of time with you to rebuild the bond.','When obstruction persists despite earlier orders; custody orders can always be changed for the child\'s welfare.'],
   ['8. Change of custody','Transfer of residence to you, at least for a period.','Rare, and only where the alienation is serious and proved, and you can show the move is good for the child.']])}
  ${tpl('tpl-compliance',`APPLICATION FOR COMPLIANCE WITH THE VISITATION ORDER AND
COMPENSATORY VISITATION

1. By order dated [date], this Court granted the applicant visitation with
   the minor [name] on [schedule].
2. The respondent has not complied on the following dates: [list each date,
   what was scheduled, what happened, and the proof annexed].
3. On each date the applicant was present at the agreed place and time and
   informed the respondent in writing (Annexure A-[__]).
4. The breaches are causing the minor to lose contact with the applicant,
   contrary to the minor's welfare and right to the company of both parents
   (Yashita Sahu v State of Rajasthan, 2020).

PRAYER
(a) Direct the respondent to comply strictly with the order dated [date];
(b) Grant compensatory visitation of [__ days / weekends] for the visits lost;
(c) Direct that the handover take place at [neutral place / the Court's
    child-friendly room];
(d) Warn the respondent that further breach may lead to costs and
    modification of the arrangement;
(e) Award costs of this application.`)}
  <h3>Practical points</h3>
  <ul>
   <li><strong>Neutral handovers</strong> at a police station's front desk, a mall, the school gate or the court's children's room reduce conflict and prove attendance. Ask the court to name the place.</li>
   <li><strong>School pickups</strong> avoid handovers altogether: you collect from school on Friday and drop at school on Monday.</li>
   <li><strong>Video calls</strong> should be at a fixed time, for a fixed length, on a named app, with a rule for rescheduling. Ask that they be made part of the order.</li>
   <li><strong>Interim custody during school holidays</strong> is a good way to rebuild a bond. Courts are more willing to grant a week or two in holidays than to change school-term arrangements.</li>
  </ul>
  ${warn('Two lines never to cross', `<ul><li>Do not stop child maintenance because contact is denied. The two are separate obligations. Stopping payment turns you from the wronged parent into the defaulting one.</li><li>Do not take the child away from school or her home without an order, even for a day. Self-help can lead to a habeas corpus petition or a criminal case, and costs you the court's trust.</li></ul>`)}`, k:['Escalate in steps: specific order, compliance, counselling, structured contact, costs, contempt, modification.','Ask for make-up time for every missed visit.','Never stop maintenance and never take the child without an order.']},

 {id:'rights', t:'Your rights as a father, beyond visitation', m:9, b:`
  <p class="lead">Visitation is only part of fatherhood. As a father and guardian you have a say in your child's schooling, health, name, travel and future, and the law gives you ways to keep it.</p>
  ${tbl(['Area','Your position','What to do'],[
   ['Guardianship',`The father is a natural guardian of a Hindu minor (${A('hmga','s.6 HMGA')}); the mother is too (<strong>Gita Hariharan v RBI, 1999</strong>). Custody with the mother does not end your guardianship.`,'Write to institutions as "father and natural guardian". Ask the court to declare joint guardianship in the final order.'],
   ['School',`You may ask for report cards and PTM notices and to attend school events.`,'Write to the principal with a copy of the birth certificate. If the school refuses, ask the court for a direction to the school to share information with both parents.'],
   ['Change of school or city','A major change affecting the child should not be made unilaterally when a case is pending.','Ask for an order that no change of school or city be made without your consent or the court\'s permission.'],
   ['Medical','You can receive information and should be told of serious illness or surgery.','Ask for this to be written into the order. Keep vaccination records.'],
   ['Passport and travel abroad','Passport rules generally require consent of both parents or a court order for a minor\'s passport.','If you fear removal from India, apply for an order restraining travel abroad and for deposit of the passport in court. Give the passport office a copy of the order.'],
   ['Name and surname','Changing a child\'s name or surname in official records is a major decision.','Object in writing to the school and authorities, and apply to the court if a change is attempted.'],
   ['Religion','A major decision for both guardians.','Raise it in the parenting plan or ask the court to decide.'],
   ['Grandparents','Grandparents have no independent statutory right, but courts sometimes allow them limited contact in the child\'s interest.','Include them in your time, or ask for a specific provision.'],
   ['Child maintenance','A duty, not a bargaining chip.','Pay on time. Where possible, pay school fees directly to the school so the payment is visible and goes to the child.']])}
  ${note('Shared parenting', `<p>Courts increasingly order joint decision-making and shared time where both parents can cooperate. Your best argument for it is your record: consistent contact, polite communication, payments on time, and a parenting plan that respects the mother's role. Ask for it at the final stage, citing the Law Commission's Report No. 257 (2015) and the child's right to both parents (<strong>Yashita Sahu, 2020</strong>).</p>`)}`, k:['Custody with the mother does not end your guardianship.','Ask the court to order that no change of school, city, name or travel abroad happen without your consent or its permission.','Pay school fees directly to the school and keep the receipts.']},

 {id:'longgame', t:'The long game: staying steady for your child', m:7, b:`
  <p class="lead">Custody and visitation cases can run for years, and the hardest periods are often in the middle: after a strong start, when contact is blocked or the child turns away. Fathers who keep going, calmly and consistently, very often see the relationship return, sometimes years later, when the child is old enough to see for themselves.</p>
  <h3>When contact is lost for now</h3>
  <ul>
   <li><strong>Keep the door open.</strong> Send a short card or message on every birthday and festival, through the mother, the school or her lawyer if needed. Keep copies. Never complain or mention the case in them.</li>
   <li><strong>Keep paying.</strong> Every payment is a message to your future adult child that you never stopped caring.</li>
   <li><strong>Keep a journal or letters</strong> to your child, to give them one day if they want it: about your life, your love for them, ordinary news. Not about the case.</li>
   <li><strong>Keep the case alive.</strong> Apply again as the child grows older or circumstances change. A refusal at 8 can become an order at 11.</li>
  </ul>
  <h3>Looking after yourself</h3>
  <ul>
   <li>Use a counsellor, a support group or Tele-MANAS (14416) when the weight is too much. Fathers in long custody fights are at real risk of depression.</li>
   <li>Keep your job, health and finances steady. The court weighs your stability, and your child needs it.</li>
   <li>Introduce a new partner to your child only after the relationship is stable, slowly, and never as a replacement parent.</li>
  </ul>
  ${note('What children say later', `<p>Adults who grew up in high-conflict separations often say the same thing: what mattered was the parent who kept turning up, who never made them choose, and who never spoke badly of the other parent. That is something you can do, whatever the court decides.</p>`)}`, k:['Keep the door open with cards, messages and payments, even when contact is lost.','Apply again as the child grows; wishes and welfare change.','Look after your own health; your stability is part of your case.']},

 {id:'fsc', t:'Father scenarios: what to do when', m:12, b:'__SCEN:fathers__', k:['Respond to obstruction with calm, written proposals and the court record.','Protect the child from the conflict in every situation.','Escalate through the court, never through self-help.']}

], quiz:[
 {q:'What is the single most persuasive fact in a father\'s visitation case?', o:['How much he earns','Consistent attendance at every visit and call','The number of complaints he has filed against the mother'], a:1, w:'Consistency, proved by a log, is what judges trust most.'},
 {q:'The court has ordered "reasonable access". What should you ask for?', o:['Nothing; it is enough','A specific written schedule with times, places and video calls','Full custody immediately'], a:1, w:'Vague orders cannot be enforced; a detailed schedule can.'},
 {q:'Your child says "You never paid for my school," although you have receipts. What do you do?', o:['Show the child the receipts','Stay calm, reassure the child, and record the remark in your log','Phone the mother and confront her'], a:1, w:'Never involve the child in the dispute; record the adult phrase as part of the pattern.'},
 {q:'Which Supreme Court case discussed parental alienation?', o:['Vivek Singh v Romani Singh (2017)','Rajnesh v Neha (2020)','Amardeep Singh v Harveen Kaur (2017)'], a:0, w:'Vivek Singh v Romani Singh recognised that a child can be influenced against a parent.'},
 {q:'She has denied the last four visits. What should you NOT do?', o:['File a compliance application with your log','Stop paying child maintenance until she complies','Ask for compensatory visitation'], a:1, w:'Maintenance and contact are separate; stopping payment puts you in default.'},
 {q:'You suspect the child has been coached. What is the best application?', o:['Reference to the court counsellor and assessment by a child psychologist','Permission to record the child at home','An order that the child live with you from tomorrow'], a:0, w:'An independent professional view is often the turning point.'},
 {q:'Does custody with the mother end your guardianship?', o:['Yes','No; the father remains a natural guardian','Only for children under five'], a:1, w:'s.6 HMGA; custody and guardianship are different.'}
]});

/* Scenario cards for the 'fsc' lesson. SCEN is defined in 08-scenarios.js. */
SCEN.fathers = [
 {s:'She schedules classes, parties or trips during your visiting time',
  why:`Repeated clashes are a common, low-visibility way of reducing contact. Each one looks reasonable alone; the pattern is what matters.`,
  do:[`Be flexible the first time and offer an alternative in writing.`,`Log every clash with the message she sent and your reply.`,`Offer to take the child to the class or party yourself during your time.`,`After a pattern, ask the court to direct that activities be arranged outside your time or that you take the child to them.`],
  say:`"I'm happy for Aarav to go to the party. I'll drop him there at 4 and collect him at 6, and we'll carry on with our day."`,
  avoid:[`Insisting the child miss a friend's birthday to prove a point.`],
  see:'fathers/paremedy'},
 {s:'She does not answer the scheduled video calls',
  why:`Video calls are part of visitation and can be specifically ordered (Yashita Sahu, 2020).`,
  do:[`Call at the exact time, try again after ten minutes, and send a polite message.`,`Screenshot the call log each time.`,`Ask the court to fix the app, day, time and length, and a rule for missed calls.`],
  say:`"Tried calling at 7:30 and 7:40 as scheduled. Please let me know a time tonight or tomorrow that works for Aarav."`,
  file:`Compliance application with the call log.`,
  see:'fathers/paproof'},
 {s:'The child says "Mamma says you don\'t love us" or repeats allegations from the case',
  why:`Children repeating adult information is one of the clearest signs of being drawn into the conflict.`,
  do:[`Reassure, do not correct: "I love you very much, always. Grown-up problems are for grown-ups."`,`Change the subject gently to something you enjoy together.`,`Write the exact words in your log the same day.`,`If it recurs, apply for a counsellor's reference.`],
  avoid:[`Asking who told the child that.`,`Explaining your side or showing the child papers.`,`Recording the child.`],
  see:'fathers/paproof'},
 {s:'The school refuses to give you report cards or let you attend PTMs',
  why:`As a father and natural guardian you have a legitimate interest in your child's education. Schools sometimes act on the custodial parent's instruction.`,
  do:[`Write to the principal politely with the birth certificate and any court order.`,`Ask that information be shared with both parents.`,`If refused, apply for a court direction to the school.`],
  file:`Application for direction to the school to share academic information with both parents and permit PTM attendance.`,
  see:'fathers/rights'},
 {s:'She changed the child\'s school, or plans to, without telling you',
  why:`Changing school is a major decision, and doing it unilaterally during a case can affect your contact.`,
  do:[`Object in writing at once.`,`If the case is pending, apply for an order that no change be made without your consent or the court's permission.`,`If the change has happened, ask the court to adjust the schedule so your contact continues, and for the new school to share information with you.`],
  file:`Interim application under s.12 GWA or s.26 HMA.`,
  see:'fathers/rights'},
 {s:'The child cries or refuses at handover but is happy once with you',
  why:`Distress at handover is often caused by loyalty conflict: the child fears upsetting the parent being left. It is common and usually not about you.`,
  do:[`Keep handovers short and calm. Do not drag a resisting child; give the child a few minutes.`,`Ask for handovers at school or a neutral place.`,`Log the child's mood both at handover and later in the visit.`],
  say:`"It's alright, take your time. We'll get ice cream on the way, and you'll be back with Mamma at six."`,
  avoid:[`Arguing with the mother in front of the child.`],
  see:'fathers/visits'},
 {s:'She makes an abuse allegation to stop your visits',
  why:`Courts must take every allegation of harm to a child seriously, even if you believe it is false. How you react is critical.`,
  do:[`Get a criminal lawyer at once if a police complaint or POCSO allegation is made.`,`Cooperate fully with any inquiry.`,`Propose supervised contact in the meantime, so the relationship continues and you show you have nothing to hide.`,`Ask the court for an independent assessment.`],
  avoid:[`Contacting the child outside the court's arrangements.`,`Attacking the mother publicly.`],
  see:'scenarios/tactics'},
 {s:'Your parents are not allowed to see the grandchildren',
  why:`Grandparents have no independent statutory right, but courts sometimes provide for their contact in the child's interest.`,
  do:[`Include them in your own visiting time where the order allows.`,`Ask for a specific provision for grandparents in the parenting plan or order.`,`Keep them strictly to the rules: no comments about the mother, no questions to the child.`],
  see:'fathers/plan'},
 {s:'Your teenager says they do not want to visit',
  why:`Courts give weight to an older child's wishes, but also look at the reasons and whether the wish is the child's own.`,
  do:[`Listen to the reasons without arguing.`,`Offer flexible contact around their life: a meal, a sport, help with studies.`,`Keep in touch by message on their terms.`,`If you suspect influence, ask for counselling rather than a forced schedule.`],
  avoid:[`Forcing a fixed schedule on a teenager through the police.`],
  see:'fathers/alienation'},
 {s:'She wants to change the child\'s surname or introduce her new partner as "papa"',
  why:`A change of name or the erasing of a parent's role is a major decision affecting the child's identity.`,
  do:[`Object in writing to her, the school and any authority.`,`Apply to the court for an order that the child's name not be changed without its permission.`,`Ask for a provision in the order that each parent will be referred to by the child as the child's parent.`],
  file:`Interim application in the custody or HMA case.`,
  see:'fathers/rights'}
];
