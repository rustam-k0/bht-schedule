import fs from 'node:fs'

const schedule=JSON.parse(fs.readFileSync(new URL('../public/data/schedule.json',import.meta.url),'utf8'))

const source=(file,scope,updatedAt=null)=>({file,scope,...(updatedAt?{updatedAt}:{})})
const emailImport=JSON.parse(fs.readFileSync(new URL('../../plan/source-extracts/email-import-2026-10-08.json',import.meta.url),'utf8'))
const emailEvidence=JSON.parse(fs.readFileSync(new URL(`../${emailImport.sourceFile}`,import.meta.url),'utf8'))
const mailSources=uids=>uids.map(uid=>{
 const message=emailEvidence.messages.find(message=>message.uid===uid)
 if(!message)throw new Error(`Missing email source for UID ${uid}`)
 return source(emailImport.sourceFile,`INBOX UIDVALIDITY ${message.uidValidity}, UID ${uid}; ${message.date}; ${message.subject}`,emailImport.reviewDate)
})

const enrichment={
 'Software Engineering II':{
  1:{
   scope:'Track-1 Moodle assignments A15 and C1/C2; WiSe 2026/27',
   deadlines:[
    {date:'2026-10-23',label:'A15 setup — due at 23:59 (Europe/Berlin)',mandatory:true},
    {date:'2026-11-27',label:'C1/C2 database design and build — due at 23:00 (Europe/Berlin)',mandatory:true},
   ],
   keyFacts:[
    'A15 opened on 2026-10-07. A1–A5 cover laptop, terminal, Java, Git and VS Code setup; 3 points each, 15 total.',
    'Skip Python parts for this course.',
    'Show each validation in the exercise class and record acceptance in the completion list. Moodle or email submissions are not accepted.',
    'C1 covers building databases with Docker; C2 concerns the FREERIDER_DB reservation database. The supplied db-build branch has only a demo_DB example and its C2 instructions say “to follow”.',
   ],
   sources:[
    source('../../swe_2/01-intro/seminars/homework-1-a15/technical/a15-setup.png','Moodle Aufgabe A15: opening, deadline, points, Java-only scope and acceptance rules'),
    source('../../swe_2/01-intro/seminars/homework-1-a15/technical/README.md','Assignment overview A1–A5; repository revision 6804b02f2626c39ab0e87514219bb6c4b77a299a','2026-10-07'),
    source('../../swe_2/03-database-design/source-extracts/c1-c2/technical/c1-c2-database-design-assignment-page.png','Moodle C1/C2 assignment: scope, opening 2026-11-13, deadline 2026-11-27 at 23:00, Zug 1','2026-11-13'),
    source('../../swe_2/03-database-design/source-extracts/c1-c2/technical/source-c2-placeholder.md','db-build branch, commit 1005c5db: FREERIDER_DB task description to follow','2026-11-13'),
   ],
  },
 },
 'Grundlagen der Theoretischen Informatik':{
  shared:{
   scope:'Course and assessment rules from Prof. Dr. Sören Werth shared by both tracks',
   actualAssessment:{
    components:[{label:'Written exam',percent:90},{label:'Practice',percent:10}],
    passConditions:['At least 5 practice points are required to take the exam.'],
    exam:{durationMinutes:90,format:'Written exam in the first exam period',materialsAllowed:false},
    secondExamPeriod:{durationMinutes:'20–25',format:'Oral exam',materialsAllowed:false,requirement:'At least 5 practice points'},
   },
   workloadRules:[
    'Complete required practice tasks and submit them in Moodle.',
    'The usual deadline is one week. One extra week covers illness or disability accommodations: two weeks at most.',
    'Deadlines cannot be extended. Results from earlier terms do not count.',
    'Spend at least 15 minutes on each task before practice. Use the sheets as practice exams.',
   ],
   keyFacts:[
    'Topics: finite automata, regular expressions and languages, pushdown automata, grammars, context-free languages, Turing machines and undecidability.',
    'Practice starts at 08:15.',
    'Groups may merge if attendance repeatedly falls to 5 people or fewer.',
    'Know at least the definitions for the second exam period. Register through the Moodle poll.',
   ],
   sources:[source('../../TI/source-extracts/organization-pages/organization.txt','Organization and assessment rules for GTI track 2','2026-10-01')],
  },
 },
 'Mediendesign Grundlagen':{
  1:{
   scope:'Zahn, Zug 1 seminar and supplied Zug 1 second-parallel-group exercise Moodle exports; WiSe 2026/27, reviewed 2026-11-06',
   actualAssessment:{
    components:[{label:'Presentation',percent:30},{label:'Active seminar participation',percent:20},{label:'Exercises',percent:20},{label:'Semester project and final presentation',percent:30}],
    passConditions:['Submit exercises punctually and successfully; attend project discussions and the final presentation.'],
   },
   deadlines:[
    {date:'2026-10-12',label:'U01 individual research PDF — written deadline 23:00; submitted 2026-10-13 19:29, marked late and not graded in the snapshot',mandatory:true},
    {date:'2026-10-20',label:'Topic selection and participation team photos by 20:00; separate group-formation page states 16 October 16:00 (conflicting source)',mandatory:true},
    {date:'2026-11-16',label:'Mobile Interfaces PDF: newer upload activity says Monday 22:00; older group page says 19:00 (conflict); 19:00 meets both',mandatory:true},
    {date:'2026-11-17',label:'Mobile Interfaces presentation; newer course overview says 6–7 minutes each, older activity eight (conflict); three-person team',mandatory:true},
    {date:'2026-11-09',label:'U04A paper prototype PDF — planned in digital-layout lecture p. 28; time unspecified',mandatory:true},
    {date:'2026-11-16',label:'U04B Figma wireframes PDF — planned in digital-layout lecture p. 28; time unspecified',mandatory:true},
    {date:'2026-11-06',label:'U02/U03 revisions by 18:00 — student-reconstructed 27 October oral feedback; Moodle deadline not independently verified',mandatory:true},
    {date:'2026-12-15',label:'Intermediate project submission; provisional plan, no in-person class; time unspecified',mandatory:true},
    {date:'2027-02-02',label:'Final presentation; attendance required',mandatory:true},
    {date:null,label:'Figma proof: relative countdown only. Original U02/U03 snapshots show no exact dates; later oral reconstruction reports a revision deadline separately',mandatory:true},
   ],
   workloadRules:[
    'Develop a BHT campus-app design with Location Based Services and a clickable Figma prototype.',
    'User-reported lesson guidance (2026-10-20): attend seminars, participate, demonstrate teamwork and progress; use one project name and consistent template, navigation and visual structure across exercises, updating earlier exercises when the template changes.',
    'Prepare earlier and late exercises for assessment; the lesson notes do not confirm late acceptance, waived penalties or changed written deadlines.',
    'U01 is individual work: compare three applications, with 3–4 informative screenshots each, positive/negative analysis and a conclusion.',
    'From U02 onward work in a three-person team. U02 covers the idea, three personas, functions and USP; U03 covers information architecture and a digital navigation tree.',
    'Create a Figma Education account in October and upload screenshot proof. Follow the assignment-specific PDF cover, footer and filename rules.',
    'U04A: at least eight hand-drawn essential screens excluding login/register; photograph/scan, assemble and test a working paper prototype before transferring to Figma in U04B. PDF: cover, short concept, structure tree, two or more sheets of four equal-size sketches without phone frames, closing, and full team/course footer on every slide.',
    'General introduction guidance says submissions are usually Monday 22:00; explicit activity instructions take precedence.',
   ],
   keyFacts:[
    'Seminar: Tuesday 14:15–15:45, B 412. Supplied exercise source: Zug 1, second parallel group, Tuesday 17:30–19:00, B 420; this does not establish a new personal group selection.',
    'Moodle confirms Mobile Interfaces assigned to the personal team for 2026-11-17. Topic-selection submission: 2026-10-14 23:26; participation submission: 2026-10-17 11:20; both ungraded in the snapshots.',
    'U02, U03 and Figma proof show no submission in the 2026-10-20 snapshots. This is source evidence only; browser edits and deletions remain authoritative.',
    'Provisional teaching plan: 2026-10-20 ideas/U02; 2026-10-27 information structure/U03. These teaching dates do not establish submission deadlines.',
    'Source conflicts: group formation says Thursday 16.10.26 (weekday mismatch); introduction p. 14 duplicates Responsive Design and the 12 January presentation date; Moodle specifies Medienfassaden and 26 January instead. The provisional plan contains impossible 31.11.26; no replacement inferred.',
    '6 November import: newer U02/U03 Google Slides are in the shared media_design Drive folder; current project index records links and unresolved differences from earlier local design tokens and Figma screenshot. Paper drawings/testing and Figma click interactions are not verified.',
    'Newer presentation upload activity says Monday 22:00 versus older 19:00; newer course overview says 6–7 minutes each versus older eight. U04A filename example says SoSe26, current-term lecture says WiSe26. Keep conflicts explicit.',
    'Historical student examples are inspiration only and do not establish current assessment rules or track membership.',
    'The user confirmed the group name as chai (lowercase) on 2026-10-20, formed from the first syllables of the three first names. Use chai for revised group work. User-supplied U02/U03 decks name BHT Together as the app and retain the earlier group label KiezLink. The concept connects BHT students and staff through small meetings on campus and in Wedding, with optional location access and no live people map. U03 uses four main areas: find meetings, create meetings, my meetings, and places/access. These student files do not confirm submission, grading or approved group allocation.',
    'User-reported lesson guidance (2026-10-20): prioritize active project work through December; less teacher contact is expected in January, without canceling confirmed presentations. Exercise discussions are approximately fortnightly, about 20 minutes per team; no recurring schedule is confirmed.',
    'At the lesson, group allocation was pending, with an update expected on the evening of 20 October or morning of 21 October. The team prefers the earliest exercise group after the seminar; this is not a confirmed allocation.',
   ],
   sources:[
    source('../../media_design/05-digital-layout/seminars/u04a/u04a-paper-prototype-assignment.pdf','pp. 1–3: eight paper screens excluding login/register, test before Figma, documentation, conflicting SoSe26 filename, no submission or grade; countdown only','2026-11-06'),
    source('../../media_design/05-digital-layout/lectures/sketches-wireframes.pdf','pp. 26–28: U02/U03 revision option after feedback, V2 filenames; U04A planned 9 November, U04B 16 November, no time specified','2026-11-06'),
    source('../../media_design/01-mobile-interfaces/seminars/presentation-upload-2026-11-06.pdf','pp. 1–2: Monday 22:00 PDF upload, required fields and MD_WS2627_01_Mobile_Interfaces.pdf naming; no submission or grade','2026-11-06'),
    source('../../media_design/00-course/moodle-course-overview-2026-11-06.pdf','pp. 1–4: 6–7 minutes each, Mobile Interfaces team and 17 November date, Monday 22:00 upload','2026-11-06'),
    source('../../media_design/source-extracts/import-2026-11-06/feedback-2026-10-27.json','Student reconstruction of oral feedback, not verified original audio or written rules: U02/U03 extension reported as 6 November 18:00','2026-11-06'),
    source('../../media_design/03-idea-concept/seminars/u02/sources/bht-together-concept.pptx','Student-authored U02, slides 1–11: app and group names, idea, personas, functions and USP; import does not establish submission or approval','2026-10-20'),
    source('../../media_design/04-information-architecture/seminars/u03/sources/bht-together-information-architecture.pptx','Student-authored U03, slides 1–4: concept and four-area information architecture; import does not establish submission or approval','2026-10-20'),
    source('../../media_design/00-course/course-expectations-and-organization-notes.md','User-supplied 2026-10-20 lesson notes: oral expectations, consistent formatting, retrospective revisions, late-work advice, approximate feedback cadence, pending group allocation and user-confirmed group name chai; no change to written assessment weights or deadlines','2026-10-20'),
    source('../../media_design/00-course/introduction.pdf','Zahn Zug 1: pp. 4, 6, 9–18; assessment, project, provisional plan and conflicting dates','2026-10-20'),
    source('../../media_design/00-course/exercise-welcome.pdf','p. 1: Zug 1 second parallel group, rooms, times and communication','2026-10-20'),
    source('../../media_design/00-course/presentation-groups.pdf','p. 1: group deadline and advance presentation-PDF upload by Monday 19:00','2026-10-20'),
    source('../../media_design/01-mobile-interfaces/seminars/topic-selection-moodle.pdf','pp. 1–2: eight minutes each, personal topic allocation, presentation days and submission confirmation','2026-10-20'),
    source('../../media_design/00-course/project-groups.pdf','p. 1: individual U01, team work from U02, contradictory weekday/date','2026-10-20'),
    source('../../media_design/00-course/participation-confirmation.pdf','p. 1: 20 October 20:00 deadline and personal submission snapshot','2026-10-20'),
    source('../../media_design/00-course/figma-education.pdf','pp. 1–2: account and screenshot-proof instructions; relative countdown only','2026-10-20'),
    source('../../media_design/02-research-analysis/seminars/u01/u01-research-analysis-assignment.pdf','pp. 1–2: research requirements, explicit deadline, late ungraded submission','2026-10-20'),
    source('../../media_design/03-idea-concept/seminars/u02/u02-app-concept-personas-assignment.pdf','pp. 1–3: team concept, three personas and relative countdown; no submission','2026-10-20'),
    source('../../media_design/04-information-architecture/seminars/u03/u03-information-architecture-assignment.pdf','pp. 1–2: information architecture requirements, relative countdown; no submission','2026-10-20'),
   ],
  },
  2:{
   scope:'Track 2 lecture; practice rules are part of the overall assessment',
   actualAssessment:{
    components:[
     {label:'Talk and PDF',percent:30},
     {label:'Attendance + participation',percent:20},
     {label:'Project + presentation',percent:50},
    ],
    passConditions:[
     'Submit and pass every exercise on time.',
     'Tasks cannot be skipped or submitted later.',
     'Pass every exercise to qualify for the final presentation.',
    ],
   },
   deadlines:[
    {date:'2027-02-01',label:'Final presentation',mandatory:true},
    {date:null,label:'Upload the talk PDF by 19:00 on the Sunday before your presentation',mandatory:true},
   ],
   coursePlan:[
    ['2026-10-05','Introduction and overview'],['2026-10-12','Analysis and ideas'],['2026-10-19','Information architecture'],
    ['2026-10-26','Digital mockup'],['2026-11-02','Presentations'],['2026-11-09','Brand design'],
    ['2026-11-16','Typography'],['2026-11-23','Presentations'],['2026-11-30','Icons and buttons'],
    ['2026-12-07','Color'],['2026-12-14','Presentations'],['2026-12-21','Design Patterns'],
    ['2026-12-28','No class'],['2027-01-04','No class'],['2027-01-11','Prototyping'],
    ['2027-01-18','Presentations'],['2027-01-25','Presentation skills'],['2027-02-01','Required final presentation'],
   ].map(([date,topic])=>({date,topic})),
   keyFacts:[
    'Lecture teacher: Dipl.-Des. Cornelia Schiffers.',
    'The course covers UX/UI, digital interfaces and prototyping. Practice work mainly uses Figma.',
    'The grade includes the final project, talk, attendance and participation.',
   ],
   sources:[source('../not-selected/media-design/track-2-schiffers/source-extracts/course-plan.txt','Moodle course plan and assessment rules for track 2','2026-04-03')],
  },
 },
 'Web Engineering II':{
  1:{
   scope:'Rules from Prof. Dr. Jens von Pilgrim for track 1',
   actualAssessment:{
    components:[{label:'Exam',percent:80},{label:'Practice',percent:20}],
    passConditions:[
     'Pass the exam and practice separately with a grade of 4.0 or better.',
     'Submit and pass at least 9 of the 11 graded sheets.',
     'The practice grade is the average of the best 10 solutions.',
    ],
    exam:{durationMinutes:60,format:'In person, using Moodle on exam laptops',materialsAllowed:false,periods:2},
    attemptStartsWhen:'The attempt starts with the first submission of a graded sheet (01–11).',
   },
   workloadRules:[
    'Sheets usually appear on Wednesday, are discussed the next week and are due Thursday at 23:59.',
    'Submit your own solution. Group solutions are not allowed.',
    'Use VS Code, a private GitLab fork, regular meaningful commits, TypeScript, builds and tests.',
    'Statement coverage usually must exceed 80%. Check the exact threshold in the task.',
    'Late work is usually not accepted. Discuss exceptions with the teacher if you have a valid reason.',
   ],
   oralChecks:[
    'The teacher may ask you to explain any submission in an oral review.',
    'Explain your solution and reproduce simple parts of the code.',
    'Two missed or failed oral reviews result in a final grade of 5.0.',
   ],
   aiPolicy:[
    'Only GitHub Copilot Chat in VS Code is allowed.',
    'Automatic AI code completion is not allowed.',
    'Export the chat history and include it with your submission.',
    'Understand, explain and reproduce all generated code.',
   ],
   submission:['npm run abgabe creates the ZIP for Moodle.','npm run build must finish without errors.','npm test must pass with the required coverage.'],
   sources:[source('../../web_2/source-extracts/assessment-rules/assessment-rules.txt','Assessment and submission rules for Web Engineering II track 1','2026-09-16')],
  },
  2:{
   scope:'Practice rules from Prof. Dr. Sebastian von Klinski for track 2; the document does not specify the exam weight in the module grade',
   exerciseAssessment:{
    assignments:2,
    milestonesPerAssignment:3,
    learningChecksPerAssignment:'1–2',
    points:'Up to 60 points for a passed assignment and 20 points for each of two learning checks; 100 points maximum.',
    finalMilestone:'Up to 80 points for functional requirements and 20 for other requirements, before bonus points and penalties.',
    passConditions:[
     'Pass all three milestones for each assignment.',
     'Pass at least one learning check per assignment.',
     'If the app does not start or meets almost none of the requirements, the milestone or practice course is not passed.',
    ],
   },
   workloadRules:[
    'Assignment 1: REST server. Assignment 2: React frontend.',
    'Submit each milestone in Moodle as a runnable ZIP. The project must work after npm install.',
    'Late work is accepted for up to 7 days, with a penalty of 1 point per day. After that it does not count.',
    'All work is individual. Copying code or being unable to explain your code counts as plagiarism.',
   ],
   scheduleNote:'The plan comes from the supplied screenshot. Years 2026/27 follow the project term. Submission dates are in brackets; row dates mark teaching weeks. Submission and exam times are missing. Confirm final deadlines in Moodle.',
   deadlines:[
    {date:'2026-10-05',label:'Assignment 1 starts: milestone 1, REST server, Public User'},
    {date:'2026-10-28',label:'Assignment 1, milestone 1 due (week of 26 Oct)'},
    {date:'2026-11-02',label:'Assignment 1 learning checks start; individual dates are set separately'},
    {date:'2026-11-11',label:'Assignment 1, milestone 2 due: authentication (week of 9 Nov)'},
    {date:'2026-11-25',label:'Assignment 1, milestone 3 due: all features (week of 23 Nov)'},
    {date:'2026-11-30',label:'Midterm exam: planned date, time unknown; no lecture'},
    {date:'2026-12-16',label:'Assignment 2, milestone 1 due: React and authentication (week of 14 Dec)'},
    {date:'2026-12-21',label:'Assignment 2 learning checks start; individual dates are set separately'},
    {date:'2027-01-06',label:'Assignment 2, milestone 2 due: user management (week of 4 Jan)'},
    {date:'2027-01-20',label:'Assignment 2, milestone 3 due: all features (week of 18 Jan)'},
    {date:'2027-01-25',label:'Final exam: planned date, time unknown'},
    {date:'2027-02-01',label:'End of term in the course plan'},
   ],
   techStack:['React SPA','Redux','Node.js REST server','MongoDB','Mongoose','TypeScript','ESLint'],
   submission:[
    'Submit a ZIP of source code without node_modules.',
    'List all dependencies in package.json.',
    'The project must run with npm install and npm start. Do not use nodemon in the start script.',
    'Include a PDF describing any extra features with the final submission.',
   ],
   oralChecks:[
    'If automatic checks fail, the teacher may arrange an in-person review within 1–2 weeks.',
    'Demonstrate the program and explain all code. Later fixes are usually not accepted.',
    'The learning check takes place during practice, lasts about 60 minutes and requires changes to your own project.',
    'Missing or failing the second learning check means failing the practice course and module.',
   ],
   aiPolicy:[
    'Mark code from the internet or an LLM with a comment and its source.',
    'Code you cannot fully explain counts as plagiarism.',
    'AI tools and search engines are not allowed during learning checks. Disable built-in AI extensions.',
    'Only Moodle materials are allowed during learning checks.',
   ],
   keyFacts:[
    'Use the MERN stack. Angular and Vue are not allowed.',
    'TypeScript is required. At least 50% of variables and functions must have explicit types.',
    'At the final milestone, ESLint must report 0 errors and no more than 15 warnings.',
   ],
   sources:[source('../not-selected/web-engineering-2/track-2-von-klinski/source-extracts/assessment-rules-v17/assessment-rules-v17.txt','Project assessment rules for Web Engineering II track 2','2026-09-08'),source('../not-selected/web-engineering-2/track-2-von-klinski/01-lectures/course-schedule.png','Teaching weeks, milestones, learning checks and exams for Web Engineering II track 2')],
  },
 },
}

// Course materials and baseline teacher rules are shared across GTI groups.
const theoreticalDetails=enrichment['Grundlagen der Theoretischen Informatik']
for(const zug of [1,2])theoreticalDetails[zug]=structuredClone(theoreticalDetails.shared)

for(const update of emailImport.updates.filter(update=>update.zug!==null)){
 const tracks=enrichment[update.subject]??={}
 const detail=tracks[update.zug]??={scope:`Email course details for track ${update.zug}; ${emailImport.term}`}
 for(const field of ['deadlines','keyFacts','workloadRules']){
  if(update[field])detail[field]=[...(detail[field]||[]),...update[field]]
 }
 detail.sources=[...(detail.sources||[]),...mailSources(update.uids)]
}

function streamCourses(module,zug){
 return module.courses.flatMap(course=>course.groups.filter(group=>group.zugs.includes(zug)).map(group=>({
  courseId:course.courseId,
  type:course.type,
  parallelGroup:group.parallelGroup,
  teacher:group.teacher,
  registrationPeriod:group.registrationPeriod,
  meetings:group.meetings.map(({weekday,start,end,room,dateStart,dateEnd})=>({weekday,start,end,room,dateStart,dateEnd})),
 })))
}

const subjects=schedule.modules.map(module=>{
 const zugs=[...new Set(module.courses.flatMap(course=>course.groups.flatMap(group=>group.zugs)))].sort()
 const streams=zugs.map(zug=>{
  const courses=streamCourses(module,zug)
  return {
   zug,
   teachers:[...new Set(courses.map(course=>course.teacher))],
   courses,
   detailStatus:enrichment[module.name]?.[zug]?'enriched':'schedule_and_module_handbook_only',
   details:enrichment[module.name]?.[zug]??null,
  }
 })
 const base={
  moduleId:module.moduleId,
  modulNumber:module.modulNumber,
  name:module.name,
  semester:module.semester,
  credits:module.credits,
  status:module.status,
  workload:module.workload,
  teachingForm:module.teachingForm,
  assessmentBaseline:module.assessment,
  streams,
  sources:[module.source],
 }
 if(module.name==='Software Engineering II'){
  base.unassignedDetails={
   scope:'User-reported assessment for WiSe 2026/27; track not specified.',
   keyFacts:[
    'Activity contributes 60% and the exam 40% to the final grade.',
    'The final grade is calculated even if the exam is not passed; this does not establish automatic passing of the module.',
   ],
   deadlines:[],
   sources:[source('../../swe_2/unassigned/source-extracts/assessment-2026-10-09.txt','User message: 60/40 activity and exam; final grade calculated even when the exam is not passed; track unknown','2026-10-09')],
  }
 }
 if(module.name==='Programmierung II'){
  base.unassignedDetails={
   scope:'p2-wise26 Moodle group planning; WiSe 2026/27. Track not identified in the source; these rules are not assigned to either stream.',
   deadlines:[{date:'2026-10-09',label:'Register the two-person group by 23:55; timezone not stated in the source',mandatory:true}],
   keyFacts:[
    'Groups must contain two people; individual work is not accepted.',
    'Only students listed by name in the group planning activity may attend the defense.',
    'Students without a teammate may enter their name so another person can join.',
    'The activity shows opening on 2026-10-07 at 15:24 and closing on 2026-10-10 at 15:24. The written registration deadline is earlier: 2026-10-09 at 23:55.',
    'Original screenshot and organization PDF were unavailable at the supplied filesystem paths. Screenshot facts were transcribed from the visible conversation attachment; the PDF has not been imported.',
   ],
   sources:[source('../../prog_2/unassigned/source-extracts/group-planning-2026-10-07.txt','Manual transcription of visible screenshot: p2-wise26 / Organisatorisches / Planung der Gruppen; track unknown','2026-10-07')],
  }
 }
 if(module.name==='Projekt'){
  base.projectGroups={
   offered:['Dialekt','DienstWeb','Lernplattform','P4','P5','P6','P7','P8','P9','P10','P11','P12','P13'],
   signupSnapshot:{studentsTotal:75,assigned:8,unassigned:67,countsByProject:{Dialekt:2,DienstWeb:6}},
   examiners:[...new Set(module.examSlots.map(slot=>slot.examiner))],
   privacyNote:'Student names, emails and IDs are excluded.',
   sources:[source('../not-selected/project/groups.xlsx','Project choices and group totals as of 4 Oct 2026')],
  }
 }
 return base
})

for(const update of emailImport.updates.filter(update=>update.zug===null)){
 const subject=subjects.find(subject=>subject.name===update.subject)
 if(!subject)throw new Error(`Unknown subject: ${update.subject}`)
 const details=subject.unassignedDetails??={scope:update.scope||'Email facts with track not established',keyFacts:[],deadlines:[],sources:[]}
 for(const field of ['deadlines','keyFacts','workloadRules']){
  if(update[field])details[field]=[...(details[field]||[]),...update[field]]
 }
 details.sources.push(...mailSources(update.uids))
}

const database={
 schemaVersion:1,
 term:schedule.term,
 generatedAt:new Date().toISOString(),
 description:'Subject and track details for Medieninformatik B.Sc., winter term 2026/27. Teacher rules take priority over handbook rules only for the stated track.',
 coverage:{subjects:subjects.length,streams:subjects.reduce((n,s)=>n+s.streams.length,0),enrichedStreams:subjects.flatMap(s=>s.streams).filter(s=>s.detailStatus==='enriched').length},
 subjects,
}

fs.writeFileSync(new URL('../public/data/course-database.json',import.meta.url),JSON.stringify(database,null,2)+'\n')
const tasks=emailImport.tasks.map(({subjectName,uids,...task})=>{
 const subject=subjects.find(subject=>subject.name===subjectName)
 if(!subject)throw new Error(`Unknown homework subject: ${subjectName}`)
 return {...task,subject:subject.moduleId,sources:mailSources(uids)}
})
tasks.push({
 id:'se2-c1-c2-2026-11-27',track:'1',title:'C1/C2: Design and build the database',
 type:'задачи',date:'2026-11-27',time:'23:00',priority:'средний',submitted:false,
 notes:'C1: Docker and database practice. C2: FREERIDER_DB for vehicle reservations; detailed C2 brief is not yet present in the supplied db-build branch. Submission status is unconfirmed.',
 url:null,subject:subjects.find(subject=>subject.name==='Software Engineering II').moduleId,
 sources:[source('../../swe_2/03-database-design/source-extracts/c1-c2/technical/c1-c2-database-design-assignment-page.png','Moodle C1/C2 assignment, opened 2026-11-13 and due 2026-11-27 at 23:00','2026-11-13')],
})
fs.writeFileSync(new URL('../public/data/homework.json',import.meta.url),JSON.stringify({schemaVersion:1,term:schedule.term,generatedAt:database.generatedAt,tasks},null,2)+'\n')
const planning=structuredClone(emailImport.personalPlanning)
for(const record of [planning.recognition,...planning.events,planning.mobility]){
 record.sources=[...(record.sources||[]),...mailSources(record.uids)]
 delete record.uids
}
fs.writeFileSync(new URL('../public/data/personal-planning.json',import.meta.url),JSON.stringify({schemaVersion:1,term:schedule.term,generatedAt:database.generatedAt,...planning},null,2)+'\n')
console.log(`Created course-database.json: ${database.coverage.subjects} subjects, ${database.coverage.streams} streams, ${database.coverage.enrichedStreams} enriched streams`)
