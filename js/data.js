/* Tool data: deadline events, "What just happened?" situations and the Bare Acts library. */
const EVENTS = [
 ['Family court judgment — appeal to High Court (s.19(3) FCA)',30,'d'],
 ['DV Act order — appeal to Sessions (s.29 DV Act)',30,'d'],
 ['Ex parte decree — set aside (O.IX R.13 CPC)',30,'d'],
 ['Dismissal for default — restoration (O.IX R.9 CPC)',30,'d'],
 ['Order with error on record — review (O.XLVII CPC)',30,'d'],
 ['Service of petition — written statement (O.VIII R.1 CPC)',30,'d'],
 ['Service of petition — outer limit for written statement with leave',90,'d'],
 ['Maintenance order — criminal revision (s.438 BNSS)',90,'d'],
 ['High Court judgment — SLP to Supreme Court',90,'d'],
 ['Mutual consent first motion — earliest second motion',6,'m'],
 ['Mutual consent first motion — last date for second motion',18,'m'],
 ['Contempt (disobedience) — last date to file',12,'m'],
 ['Maintenance instalment due — last date to claim arrears',12,'m']
];

const SIT = [
 ['I received a divorce, RCR or judicial separation petition','roadmaps/defend'],
 ['I received a maintenance application (s.144 BNSS / s.125 CrPC / s.24 HMA)','roadmaps/maint'],
 ['I received a DV Act notice','roadmaps/dv'],
 ['Police called me / a 498A or s.85 BNS complaint was filed','roadmaps/crim'],
 ['I want to file for divorce myself','roadmaps/file'],
 ['We are discussing mutual consent','roadmaps/mutual'],
 ['I can\'t see my children','roadmaps/custody'],
 ['She asked to transfer the case to her city','roadmaps/transfer'],
 ['A decree was passed without me','interim/restore'],
 ['I lost and want to appeal','settle/appeal']
];

const ACTS = [
 ['Hindu Marriage Act, 1955','Divorce, RCR, judicial separation, nullity, maintenance, custody','hma','Family','In force'],
 ['Hindu Adoptions and Maintenance Act, 1956','Maintenance of a Hindu wife (s.18)','hama','Family','In force'],
 ['Hindu Minority and Guardianship Act, 1956','Natural guardian, welfare of the child','hmga','Family','In force'],
 ['Special Marriage Act, 1954','Civil and inter-faith marriages and divorce','sma','Family','In force'],
 ['Protection of Women from Domestic Violence Act, 2005','DV reliefs: protection, residence, money, custody','dv','Family','In force'],
 ['Guardians and Wards Act, 1890','Custody and guardianship','gwa','Family','In force'],
 ['Dowry Prohibition Act, 1961','Dowry offences','dpa','Criminal','In force'],
 ['Family Courts Act, 1984','Family court jurisdiction, evidence, appeals','fca','Procedure','In force'],
 ['Code of Civil Procedure, 1908','Civil procedure, IAs, execution, transfer','cpc','Procedure','In force'],
 ['Limitation Act, 1963','Time limits and condonation of delay','lim','Procedure','In force'],
 ['Mediation Act, 2023','Statutory mediation framework','med','Procedure','In force'],
 ['Contempt of Courts Act, 1971','Disobedience of orders','coc','Procedure','In force'],
 ['Advocates Act, 1961','s.32 leave for a non-advocate','adv','Procedure','In force'],
 ['Legal Services Authorities Act, 1987','Free legal aid, Lok Adalat','lsa','Procedure','In force'],
 ['Bharatiya Nagarik Suraksha Sanhita, 2023','Maintenance, arrest, bail, quashing, transfer — from 1 Jul 2024','bnss','Criminal','New law'],
 ['Code of Criminal Procedure, 1973','Same, for cases before 1 Jul 2024','crpc','Criminal','Old law'],
 ['Bharatiya Nyaya Sanhita, 2023','Cruelty (s.85–86), dowry death, breach of trust','bns','Criminal','New law'],
 ['Indian Penal Code, 1860','Same, for offences before 1 Jul 2024','ipc','Criminal','Old law'],
 ['Bharatiya Sakshya Adhiniyam, 2023','Evidence, s.63 electronic-evidence certificate','bsa','Evidence','New law'],
 ['Indian Evidence Act, 1872','Same, for older cases (s.65B)','iea','Evidence','Old law'],
 ['Constitution of India','Articles 21, 39A, 136, 142, 227','coi','Procedure','In force']
];
