const STORAGE_KEYS = {
  theme: "joy_plan_theme_v1",
  starred: "joy_plan_starred_v1",
  hours: "joy_plan_hours_v1",
  tasks: "joy_plan_tasks_v1"
};

const siProgrammeList = {
  label: "SI programme list, 2027/28 (PDF)",
  url: "https://si.se/app/uploads/2026/11/tillganglighetsanpassad-eligible-master-programmes-sgp-2027_2028-3.pdf"
};
const swedishEnglish = {
  label: "Swedish admissions for Kenyan graduates",
  url: "https://www.universityadmissions.se/en/apply-to-masters/provide-application-documents-masters/country-instructions/kenya"
};
const helsinkiAwards = {
  label: "Helsinki tuition and scholarships",
  url: "https://www.helsinki.fi/en/admissions-and-education/apply-bachelors-and-masters-programmes/tuition-fees-and-scholarship-programme"
};
const helsinkiEnglish = {
  label: "Helsinki English evidence",
  url: "https://www.helsinki.fi/en/admissions-and-education/apply-bachelors-and-masters-programmes/apply-international-masters-programmes/proving-your-english-language-skills-international-masters-programmes"
};

const PROGRAMS = [
  {
    id: "ki-mph",
    country: "Sweden", flag: "🇸🇪", region: "Sweden",
    uni: "Karolinska Institutet · Stockholm",
    title: "Public Health Sciences · Health Promotion and Prevention",
    duration: "2 years",
    deadline: "2028 deadline pending. The 2027 round closes on 15 January 2027.",
    fundingPaths: ["full-stipend", "waiver"],
    englishDegree: true, englishText: "Documented Kenyan degree accepted",
    tuitionText: "SEK 360,000 for two years at the 2027 rate. SI and KI awards are competitive.",
    focusTag: "Prevention and programme evaluation",
    desc: "A starting point for Joy’s interest in designing and evaluating youth mental-health interventions. KI accepts a relevant social-science degree and assesses the supporting CV.",
    highlights: [
      "The 2027/28 Swedish Institute (SI) list includes this specific track, KI-D1008. Check the 2028/29 list before relying on the stipend.",
      "Rank KI first to compete for its university tuition scholarship. Prepare the programme’s CV form and evidence of relevant work or research."
    ],
    url: "https://education.ki.se/bachelors-masters-studies/programmes-and-courses/masters-programme-in-public-health-sciences",
    sources: [siProgrammeList, { label: "KI scholarship", url: "https://education.ki.se/bachelors-masters-studies/scholarships/the-ki-global-masters-scholarships-for-fee-paying-students" }, swedishEnglish]
  },
  {
    id: "su-mph",
    country: "Sweden", flag: "🇸🇪", region: "Sweden",
    uni: "Stockholm University",
    title: "Public Health Sciences · Societal and Individual Perspectives",
    duration: "2 years",
    deadline: "2028 deadline pending. Check the first international round.",
    fundingPaths: ["full-stipend", "waiver"],
    englishDegree: true, englishText: "Documented Kenyan degree accepted",
    tuitionText: "SI stipend route in 2027/28. Stockholm’s separate scholarship covers tuition.",
    focusTag: "Health equity and social conditions",
    desc: "Study how social conditions and individual experiences shape health across the life course. A psychology background can inform a research project on young people’s wellbeing.",
    highlights: [
      "The programme asks for a degree equivalent to 180 credits, English evidence and Stockholm’s own CV form.",
      "Course SU-71010 appears on the 2027/28 SI list. Stockholm gives first-choice applicants priority for its university award. Verify both calls for 2028."
    ],
    url: "https://www.su.se/english/education/course-catalogue/ph/phsan",
    sources: [siProgrammeList, { label: "Stockholm scholarships", url: "https://www.su.se/english/education/how-to-apply/costs-fees-and-scholarships/scholarships" }, swedishEnglish]
  },
  {
    id: "emjm-europubhealth",
    country: "European consortium", flag: "🇪🇺", region: "Wider Europe",
    uni: "Europubhealth+ university consortium",
    title: "Europubhealth+ · European Master in Public Health",
    duration: "2 years",
    deadline: "2028 dates pending. The 2027 scholarship deadline is 8 January 2027.",
    fundingPaths: ["full-stipend", "waiver"],
    englishDegree: false, englishText: "Dublin and Sheffield require test evidence for Joy",
    tuitionText: "€18,000 for two years at the published non-European rate. Erasmus Mundus awards cover participation costs and a living allowance.",
    focusTag: "Public health across countries",
    desc: "Open to graduates of any discipline. Joy can choose a first-year host and a second-year specialisation that fits her interests and language skills.",
    highlights: [
      "For Dublin or Sheffield under the 2027 rules, prepare an accepted test. IELTS Academic requires 6.5 overall and at least 6.0 in each component.",
      "The consortium lists awards of up to €1,400 per month and a separate partial fee waiver for some self-funded students. Check the 2028 funding call."
    ],
    url: "https://www.europubhealth.org/admission-requirements/",
    sources: [
      { label: "Application dates", url: "https://www.europubhealth.org/application-procedure/" },
      { label: "Scholarships and waivers", url: "https://www.europubhealth.org/funding-opportunities/" },
      { label: "Participation costs", url: "https://www.europubhealth.org/funding-opportunities/participation-costs/" }
    ]
  },
  {
    id: "ntnu-childhood",
    country: "Norway", flag: "🇳🇴", region: "Norway",
    uni: "NTNU · Trondheim",
    title: "Childhood Studies",
    duration: "2 years",
    deadline: "Check the non-EU application round in autumn 2027 and its deadline for financial evidence.",
    fundingPaths: ["low-tuition"],
    englishDegree: true, englishText: "English-taught Kenyan bachelor’s accepted",
    tuitionText: "NOK 27,375 per year in 2027/28. Living funds and first-week expenses are additional.",
    focusTag: "Children’s lives, rights and welfare",
    desc: "An interdisciplinary social-science programme for studying childhood and policy. Compare its research focus with Joy’s interest in interventions.",
    highlights: [
      "The usual academic minimum is a Norwegian C equivalent in a social-science degree. Applicants from other disciplines need at least 80 ECTS in social sciences.",
      "NTNU asks for proof of living funds at application. Living proof of NOK 170,368 plus the published tuition gives a planning figure of NOK 197,743 before travel. The two figures come from different cycles."
    ],
    url: "https://www.ntnu.edu/studies/mpchild/admission",
    sources: [
      { label: "NTNU tuition", url: "https://www.ntnu.edu/studies/tuition-fee" },
      { label: "Proof of funds", url: "https://www.ntnu.edu/studies/financingandscholarships/is_self_financing" },
      { label: "NTNU English evidence", url: "https://www.ntnu.edu/studies/langcourses/languagerequirements" }
    ]
  },
  {
    id: "ju-childhood",
    country: "Sweden", flag: "🇸🇪", region: "Sweden",
    uni: "Jönköping University",
    title: "Interventions in Childhood",
    duration: "1 year",
    deadline: "Confirmed central application window · 18 October 2027 to 17 January 2028.",
    fundingPaths: ["waiver"],
    englishDegree: true, englishText: "Documented Kenyan degree accepted",
    tuitionText: "SEK 120,000 total. A 10–30% award at the 2027/28 rate leaves SEK 84,000–108,000.",
    focusTag: "Child and family interventions",
    desc: "A close academic match for work with children and families. Check the 90 relevant credits and the independently written research requirement against Joy’s transcript.",
    highlights: [
      "Jönköping publishes the autumn 2028 central application dates. Its direct application route follows a different calendar.",
      "The university’s 2027/28 award requires first choice through central admissions or a direct application. The 2027/28 SI list excludes this course."
    ],
    url: "https://ju.se/en/education/our-programmes/masters-programmes/interventions-in-childhood-one-year-hac14",
    sources: [
      { label: "Jönköping tuition scholarships", url: "https://ju.se/en/education/how-to-apply/scholarships-and-funding/scholarships-from-jonkoping-university" },
      siProgrammeList, swedishEnglish
    ]
  },
  {
    id: "umea-mph",
    country: "Sweden", flag: "🇸🇪", region: "Sweden",
    uni: "Umeå University",
    title: "Public Health",
    duration: "2 years",
    deadline: "2028 deadline pending. The 2027 round closes on 15 January 2027.",
    fundingPaths: ["full-stipend", "waiver"],
    englishDegree: true, englishText: "Documented Kenyan degree accepted",
    tuitionText: "SEK 320,200 for two years at the 2027 rate. Competitive SI or university funding.",
    focusTag: "Global health and health systems",
    desc: "Relevant social or behavioural science degrees can qualify. The curriculum combines health promotion, global health and health-systems analysis.",
    highlights: [
      "UMU-M3000, the two-year programme, appears on SI’s 2027/28 list. Check the course code again for 2028/29.",
      "Umeå’s university scholarship requires first priority in the Swedish ranking."
    ],
    url: "https://www.umu.se/en/education/programmes/masters-programme-in-public-health/",
    sources: [siProgrammeList, { label: "Umeå scholarships", url: "https://www.umu.se/en/education/application-and-admission/scholarships/" }, swedishEnglish]
  },
  {
    id: "gu-mph",
    country: "Sweden", flag: "🇸🇪", region: "Sweden",
    uni: "University of Gothenburg",
    title: "Public Health Science",
    duration: "2 years",
    deadline: "2028 deadline pending. The 2027 round closes on 15 January 2027.",
    fundingPaths: ["full-stipend", "waiver"],
    englishDegree: true, englishText: "Documented Kenyan degree accepted",
    tuitionText: "SEK 324,000 for two years at the 2027 rate. Axel Adler and SI are separate awards.",
    focusTag: "Health promotion and public-health research",
    desc: "The published entry criteria include a social-science bachelor’s degree. Complete the department’s specific CV form for selection.",
    highlights: [
      "The 2027/28 SI list includes Public Health Science under code GU-03001. Confirm the new list when the target call opens.",
      "Rank Gothenburg first if applying for its Axel Adler tuition award. A lower-ranked choice cannot receive that award under the published rules."
    ],
    url: "https://www.gu.se/en/study-gothenburg/masters-programme-in-public-health-science-m2php",
    sources: [siProgrammeList, { label: "Axel Adler award", url: "https://www.gu.se/en/study-in-gothenburg/apply/scholarships-for-fee-paying-students/axel-adler-scholarship" }, swedishEnglish]
  },
  {
    id: "ucph-gh",
    country: "Denmark", flag: "🇩🇰", region: "Denmark",
    uni: "University of Copenhagen",
    title: "Global Health",
    duration: "2 years in the current catalogue",
    deadline: "2028 application dates pending. Check the non-EU round and the 2028 degree structure.",
    fundingPaths: ["full-stipend", "waiver"],
    englishDegree: false, englishText: "Check the English B evidence rules",
    tuitionText: "Danish Government awards can cover tuition and living costs. Programme participation is decided annually.",
    focusTag: "Global health systems and fieldwork",
    desc: "Psychology is a relevant background. Joy needs transcript and syllabus evidence of at least 5 ECTS each in qualitative and quantitative methods.",
    highlights: [
      "Qualified applicants receive automatic consideration where a scholarship is allocated. Confirm Global Health has funded places for Joy’s intake.",
      "The compulsory overseas component adds student-paid travel, insurance, food, vaccinations and lodging."
    ],
    url: "https://www.ku.dk/studies/masters/global-health",
    sources: [
      { label: "UCPH scholarships", url: "https://www.ku.dk/studies/admission/scholarships-for-full-degree-students" },
      { label: "UCPH English evidence", url: "https://www.ku.dk/studies/admission/masters/language-requirements" }
    ]
  },
  {
    id: "lmu-epi",
    country: "Germany", flag: "🇩🇪", region: "Wider Europe",
    uni: "LMU Munich",
    title: "Epidemiology",
    duration: "2 years",
    deadline: "LMU lists 1 February to 15 May annually. Verify the autumn 2028 application notice.",
    fundingPaths: ["low-tuition"],
    englishDegree: false, englishText: "GRE route from Kenya · no separate IELTS score",
    tuitionText: "No programme tuition at the published rate. Add the student-services fee and Munich living costs.",
    focusTag: "Epidemiology and biostatistics",
    desc: "An English-taught quantitative route that explicitly accepts psychology graduates. Compare its research methods focus with Joy’s interest in hands-on youth programmes.",
    highlights: [
      "LMU ordinarily requires a degree grade equivalent to 2.5 or better in Germany and good mathematics and statistics skills.",
      "Applicants living in Kenya need the GRE General Test, with at least one section at or above the 75th percentile. LMU assesses English through the test."
    ],
    url: "https://www.med.lmu.de/en/study/masters-of-science/epidemiology/how-to-apply/",
    sources: [{ label: "LMU programme and fees", url: "https://www.med.lmu.de/en/study/masters-of-science/epidemiology/our-programme/" }]
  },
  {
    id: "helsinki-social-psych",
    country: "Finland", flag: "🇫🇮", region: "Finland",
    uni: "University of Helsinki",
    title: "Contemporary Societies · Social Psychology",
    duration: "2 years",
    deadline: "2028 application dates pending. Check Helsinki’s international master’s round.",
    fundingPaths: ["waiver"],
    englishDegree: true, englishText: "English-taught Kenyan degree accepted",
    tuitionText: "€13,000 per year at the published rate. Most university waivers cover 50%.",
    focusTag: "Social psychology and research",
    desc: "A research track for studying how social relationships and institutions influence wellbeing. Check the amount of social psychology on Joy’s transcript.",
    highlights: [
      "The 2027 criteria require at least 35 relevant credits and 15 credits in empirical research methods.",
      "Helsinki’s awards are competitive. Some programmes offer only 50%, and renewal for the second year requires sufficient progress."
    ],
    url: "https://www.helsinki.fi/en/degree-programmes/contemporary-societies-masters-programme/admissions",
    sources: [{ label: "2027 course-credit requirements", url: "https://opintopolku.fi/konfo/en/hakukohde/1.2.246.562.20.00000000000000094042/valintaperuste" }, helsinkiAwards, helsinkiEnglish]
  },
  {
    id: "helsinki-changing-education",
    country: "Finland", flag: "🇫🇮", region: "Finland",
    uni: "University of Helsinki",
    title: "Changing Education",
    duration: "2 years",
    deadline: "2028 application dates pending. Check Helsinki’s international master’s round.",
    fundingPaths: ["waiver"],
    englishDegree: true, englishText: "English-taught Kenyan degree accepted",
    tuitionText: "€18,000 per year at the published rate. Check the waiver available for this programme.",
    focusTag: "Education and inequality",
    desc: "A route into research on learning and education. Joy should identify education-related coursework and gather its course descriptions.",
    highlights: [
      "The 2027 criteria require 10 credits in education or related subjects and 5 credits in research methods.",
      "Calculate the remaining tuition for each waiver level and add the first year’s living costs."
    ],
    url: "https://www.helsinki.fi/en/degree-programmes/changing-education-masters-programme",
    sources: [{ label: "2027 course-credit requirements", url: "https://opintopolku.fi/konfo/en/hakukohde/1.2.246.562.20.00000000000000094016/valintaperuste" }, helsinkiAwards, helsinkiEnglish]
  },
  {
    id: "turku-mpmh",
    country: "Finland", flag: "🇫🇮", region: "Finland",
    uni: "University of Turku",
    title: "Public Mental Health",
    duration: "2 years",
    deadline: "2028 dates pending. Check the programme’s Studyinfo entry.",
    fundingPaths: ["waiver"],
    englishDegree: true, englishText: "English-taught Kenyan degree accepted with evidence",
    tuitionText: "€12,000 a year at the published rate. Conditional discounts can reduce this to €10,000 then €6,000.",
    focusTag: "Child and youth mental-health prevention",
    desc: "A direct subject match for Joy. The programme studies mental health at population level, with research on prevention and digital interventions.",
    highlights: [
      "The first-year discount requires timely acceptance and payment. The second-year award requires an application and 55 credits, including the specified Finnish-language credits or accepted equivalent.",
      "At €10,000 discounted tuition plus €9,600 living funds, the first-year planning total is €19,600 before travel."
    ],
    url: "https://www.utu.fi/en/study-at-utu/masters-degree-programme-in-public-mental-health",
    sources: [
      { label: "Turku discount rules", url: "https://www.utu.fi/en/study-at-utu/scholarships-and-tuition-fees" },
      { label: "Turku English evidence", url: "https://www.utu.fi/en/study-at-utu/language-requirements-for-masters-degree-programmes" },
      { label: "Finnish living funds", url: "https://migri.fi/en/income-requirement-for-students" }
    ]
  },
  {
    id: "tampere-pgh",
    country: "Finland", flag: "🇫🇮", region: "Finland",
    uni: "Tampere University",
    title: "Public and Global Health",
    duration: "2 years",
    deadline: "2028 dates pending. For 2027 entry, applications run from 14 December 2026 to 7 January 2027.",
    fundingPaths: ["waiver"],
    englishDegree: true, englishText: "English-taught Kenyan degree accepted with evidence",
    tuitionText: "€12,000 per year in the 2027 catalogue. Check the new scholarship call and plan for any remaining fees.",
    focusTag: "Health policy and population health",
    desc: "Study health systems, research and responses to public-health challenges, with scope for an internship. Check the degree-specific eligibility criteria on Studyinfo.",
    highlights: [
      "The programme uses a separate application round. Set a reminder before December in the year of application.",
      "Document the degree’s language of instruction on the transcript, certificate or a statement from UoN. Check the target-year exemption conditions."
    ],
    url: "https://www.tuni.fi/en/tau/masters-programmes/public-and-global-health",
    sources: [
      { label: "Tampere admissions and scholarships", url: "https://www.tuni.fi/en/tau/masters-programmes/applying" },
      { label: "Tampere English evidence", url: "https://www.tuni.fi/en/tau/masters-programmes/language-requirements" },
      { label: "Tampere accepted countries", url: "https://masterschool.28digital.eu/admissions/university-specific-language-tests-and-exemptions" }
    ]
  },
  {
    id: "jyu-psyact",
    country: "Finland", flag: "🇫🇮", region: "Finland",
    uni: "University of Jyväskylä",
    title: "Psychology of Physical Activity, Health and Wellbeing",
    duration: "2 years",
    deadline: "2028 round pending. The 2027 programme uses a January application.",
    fundingPaths: ["waiver"],
    englishDegree: true, englishText: "English-taught Kenyan degree accepted with evidence",
    tuitionText: "€10,000 per year in the 2027 call. Discounts could leave €8,500 in the first year and €7,000 in the second.",
    focusTag: "Exercise psychology and wellbeing",
    desc: "Study the psychology of physical activity and its relationship with wellbeing. The published admissions criteria include psychology as a relevant field.",
    highlights: [
      "For 2027 entry the first-year discount requires accepting within 14 days and paying by the deadline.",
      "The €3,000 second-year award requires at least 55 ECTS in the first academic year."
    ],
    url: "https://www.jyu.fi/en/study-with-us/masters-degree-programmes/masters-degree-programme-in-psychology-of-physical-activity-health-and-well-being",
    sources: [
      { label: "2027 entry and fees", url: "https://www.jyu.fi/en/study-with-us/psychology-of-physical-activity-health-and-wellbeing-master-of-sport-sciences-2-yrs-autumn-2027" },
      { label: "Jyväskylä English evidence", url: "https://www.jyu.fi/en/masters-applicants-how-to-prove-your-english-skills-1" }
    ]
  },
  {
    id: "tlu-sema",
    country: "Estonia", flag: "🇪🇪", region: "Estonia",
    uni: "Tallinn University",
    title: "Social Entrepreneurship",
    duration: "2 years",
    deadline: "2028 dates pending. The 2027/28 school waiver deadline is 1 February 2027.",
    fundingPaths: ["waiver"],
    englishDegree: false, englishText: "English test evidence required for a UoN degree",
    tuitionText: "€2,500 per semester (€5,000 per year) at the published rate. Two first-year awards are shared across the school.",
    focusTag: "Designing a social enterprise",
    desc: "An option for building a youth or community wellbeing venture. Compare its business and project curriculum with a research-oriented public health degree.",
    highlights: [
      "The published school awards cover one academic year. A new ranking determines second-year awards.",
      "Tallinn normally requests first-semester tuition before the final admission letter. Budget separately for living costs and the study visa appointment."
    ],
    url: "https://www.tlu.ee/en/yti/social-entrepreneurship",
    sources: [
      { label: "Tallinn English evidence", url: "https://www.tlu.ee/en/proof-english-proficiency" },
      { label: "Admission and fee timing", url: "https://www.tlu.ee/en/faq" }
    ]
  },
  {
    id: "emjm-spot",
    country: "European consortium", flag: "🇪🇺", region: "Wider Europe",
    uni: "SPOT university consortium",
    title: "Social Psychology of Transformation",
    duration: "2 years",
    deadline: "2028 dates pending. The 2027 scholarship round closes on 31 January 2027.",
    fundingPaths: ["full-stipend"],
    englishDegree: true, englishText: "University letter confirming the whole degree was in English",
    tuitionText: "The 2027/28 competitive Erasmus Mundus award covers participation fees and pays up to €1,400 per month.",
    focusTag: "Social psychology and social change",
    desc: "A psychology-specific option for studying social change across countries. Check the degree title and psychology credits before ordering credential recognition.",
    highlights: [
      "The published call requires a recognised psychology bachelor’s degree, at least 100 ECTS in psychology and a recognition certificate.",
      "SPOT accepts C1 English test evidence or an official letter confirming the entire degree was taught in English. Verify the 2028 scholarship call."
    ],
    url: "https://spot-psychology.eu/apply",
    sources: [{ label: "SPOT admissions FAQ", url: "https://spot-psychology.eu/spot/applications/faq" }, { label: "SPOT scholarships", url: "https://spot-psychology.eu/spot/finance/scholarships" }]
  }
];

const COUNTRIES = [
  {
    id: "sweden",
    name: "🇸🇪 Sweden",
    sub: "Scholarship ranking and living funds",
    headline: "Sweden · Budget for the award you receive",
    summary: "A Swedish Institute (SI) scholarship can cover tuition and living costs. A university tuition award leaves rent and daily expenses to you. Several universities require first place in your ranking for their own award.",
    metrics: [
      { group: "fees", label: "SI award · 2027/28 call", value: "Tuition + SEK 12,000/month", note: "Kenyan recipients may also qualify for a one-time SEK 15,000 travel grant. Check the 2028/29 programme list when published." },
      { group: "funds", label: "Living funds · 2026 rate", value: "SEK 10,656/month", note: "Use the rate for the permit application year and the number of months requested. A qualifying scholarship can document support." },
      { group: "work", label: "Student work", value: "15 hours/week in term", note: "General limit for new master’s permits from 11 June 2026. Summer months and certain academic work have exceptions." },
      { group: "stay", label: "After graduation", value: "Up to 1 year", note: "Eligible graduates can apply for a separate permit to seek work or explore starting a business." }
    ],
    tip: "Rank the course you would take if it were your only Swedish offer. An offer removes lower-ranked choices. Check the first-choice rule for your preferred university award before submitting.",
    sources: [
      { label: "SI scholarship terms", url: "https://si.se/en/apply/scholarships/swedish-institute-scholarships-for-global-professionals/" },
      { label: "Ranking your choices", url: "https://www.universityadmissions.se/en/apply-to-masters/rank-your-selections-masters/" },
      { label: "Study permit and work rules", url: "https://www.migrationsverket.se/en/you-want-to-apply/study/higher-education.html" },
      { label: "Graduate permit", url: "https://www.migrationsverket.se/en/you-want-to-extend/study/look-for-work-after-completing-your-studies-in-sweden.html" }
    ]
  },
  {
    id: "norway",
    name: "🇳🇴 Norway",
    sub: "NTNU fees and access to living funds",
    headline: "Norway · Financing Childhood Studies at NTNU",
    summary: "NTNU asks for evidence of living funds with the admission application. After admission, self-funded students using the university deposit transfer their living funds and pay tuition separately.",
    metrics: [
      { group: "fees", label: "Childhood Studies tuition", value: "NOK 27,375/year", note: "Published fee for 2027/28. Check the fee for your entering class and any semester charges." },
      { group: "funds", label: "Living funds · 2026/27", value: "NOK 170,368", note: "NTNU explains how to document personal funds, sponsorship or approved funding with the application." },
      { group: "funds", label: "First-year planning example", value: "NOK 197,743", note: "The two published figures combined, about €16,800 at an illustrative NOK 11.8 to €1, before fees, travel or arrival costs. Check the 2028 rates." },
      { group: "work", label: "Student work", value: "20 hours/week in term", note: "A qualifying study permit allows full-time work in the holidays." }
    ],
    tip: "Keep cash for the first weeks outside the deposit. In Trondheim, initial access is through a limited cash card. Request the balance once you have a Norwegian bank account.",
    sources: [
      { label: "NTNU tuition", url: "https://www.ntnu.edu/studies/tuition-fee" },
      { label: "NTNU financial evidence", url: "https://www.ntnu.edu/studies/financingandscholarships/is_self_financing" },
      { label: "Accessing the deposit", url: "https://i.ntnu.no/wiki/-/wiki/English/Deposit%20account%20for%20international%20students" },
      { label: "Norwegian study permit", url: "https://www.udi.no/en/want-to-apply/studies/studietillatelse/?c=ken" }
    ]
  },
  {
    id: "estonia",
    name: "🇪🇪 Estonia",
    sub: "Tallinn fees and the D-visa appointment",
    headline: "Estonia · Tuition, living costs and the trip to Cairo",
    summary: "Tallinn University’s Social Entrepreneurship MA charges €2,500 per semester at published rates. The school’s competitive fee awards cover one academic year, with a new ranking for the following year.",
    metrics: [
      { group: "fees", label: "Tuition before discounts", value: "€5,000/year", note: "Non-EU students normally pay first-semester tuition before the final admission letter is issued." },
      { group: "funds", label: "Rent and food estimate", value: "€550–€750/month", note: "The university estimates about €250 for a shared dorm place and €300–€500 for food. Add deposits, transport and personal costs." },
      { group: "funds", label: "Study D-visa funds", value: "€880/month", note: "2026 benchmark for the requested visa period. Show the amount, regularity and sources of income for the previous three months." },
      { group: "work", label: "Student work", value: "Alongside full-time study", note: "There is no fixed hourly ceiling if work allows you to meet the full-time study requirements." }
    ],
    tip: "Cairo is currently the Estonian mission in Africa handling D visas. Budget for an in-person appointment there and check the consular route again before travel. A two-year degree also requires a study residence permit.",
    sources: [
      { label: "Tallinn tuition and awards", url: "https://www.tlu.ee/en/yti/social-entrepreneurship" },
      { label: "Fee payment timing", url: "https://www.tlu.ee/en/faq" },
      { label: "Tallinn living costs", url: "https://www.tlu.ee/node/104735" },
      { label: "D-visa evidence", url: "https://vm.ee/en/consular-visa-and-travel-information/visa-information/application-long-stay-d-visa" },
      { label: "Cairo appointments", url: "https://cairo.mfa.ee/when-will-the-decision-about-the-visa-be-made/" },
      { label: "Study residence permit", url: "https://www.tlu.ee/node/10494" },
      { label: "Student work rules", url: "https://www.studyinestonia.ee/working" }
    ]
  },
  {
    id: "denmark",
    name: "🇩🇰 Denmark",
    sub: "Copenhagen funding and permit rules",
    headline: "Denmark · Check the Global Health funding call",
    summary: "The University of Copenhagen considers eligible applicants for government funding automatically. The university selects the participating programmes each year. Verify that Global Health is included for 2028.",
    metrics: [
      { group: "fees", label: "Scholarship", value: "Annual programme selection", note: "Use the published award terms and your offer to budget the remaining tuition, living costs and overseas course expenses." },
      { group: "funds", label: "Living funds · 2026 rate", value: "DKK 7,426/month", note: "Up to 12 months of evidence. SIRI also accepts paid first-semester tuition as proof of financial self-support for fee-paying students." },
      { group: "work", label: "Student work", value: "90 hours/calendar month", note: "For the state-approved route, September to May. Full-time work is allowed in June, July and August." },
      { group: "stay", label: "After graduation", value: "Up to 1 year", note: "Ordinary master’s study-permit applications filed from 1 October 2026 follow the new job-seeking rule." }
    ],
    tip: "Copenhagen requires international applicants to document at least 5 ECTS each in qualitative and quantitative methods. Include the compulsory overseas component in your travel budget.",
    sources: [
      { label: "Global Health admissions", url: "https://www.ku.dk/studies/masters/global-health" },
      { label: "Copenhagen scholarships", url: "https://www.ku.dk/studies/admission/scholarships-for-full-degree-students" },
      { label: "Student funds and work", url: "https://www.nyidanmark.dk/en-GB/You-want-to-apply/Study/Higher-education/" },
      { label: "October 2026 permit change", url: "https://www.nyidanmark.dk/en-GB/News-Front-Page/2026/09/SIRI---Nye-regler-for-studerende" }
    ]
  },
  {
    id: "finland",
    name: "🇫🇮 Finland",
    sub: "First-year funds after a tuition discount",
    headline: "Finland · Add unpaid tuition to the living-funds requirement",
    summary: "For a first study permit, Migri asks for money for living expenses plus any unpaid first-year tuition. Expected earnings from finding work in Finland cannot be used for this initial proof.",
    metrics: [
      { group: "funds", label: "First-year living funds", value: "€9,600", note: "Current benchmark of €800 per month for a standard year. Check Migri’s rate when you apply." },
      { group: "fees", label: "Example with Turku tuition", value: "€19,600 for year one", note: "€9,600 for living costs plus €10,000 tuition if the early-payment discount applies. Add travel and insurance." },
      { group: "work", label: "Student work", value: "30 hours/week on average", note: "The average is calculated across the year. Work included in your degree has separate rules." },
      { group: "stay", label: "After graduation", value: "Up to 2 years", note: "Eligible graduates may apply for a residence permit to seek work or start a business." }
    ],
    tip: "Compare the full tuition invoice with the award letter before accepting. For year two, check any credit, language-study and scholarship application requirements.",
    sources: [
      { label: "Migri financial evidence", url: "https://migri.fi/en/income-requirement-for-students" },
      { label: "Turku discounts", url: "https://www.utu.fi/en/study-at-utu/scholarships-and-tuition-fees" },
      { label: "Student work", url: "https://migri.fi/en/working-and-internships-during-studies" },
      { label: "Graduate permit", url: "https://migri.fi/en/residence-permit-to-look-for-work" }
    ]
  },
  {
    id: "germany",
    name: "🇩🇪 Germany",
    sub: "LMU Epidemiology and study funds",
    headline: "Germany · Price the specific degree",
    summary: "LMU Munich’s English-taught MSc Epidemiology accepts psychology graduates and charges a student-services fee. Other public health degrees can charge tuition. Hamburg’s MPH, for example, lists €7,200 for the programme.",
    metrics: [
      { group: "fees", label: "LMU programme tuition", value: "€0", note: "Budget separately for the student-services fee and Munich housing. Applicants in Kenya should also allow for the GRE." },
      { group: "funds", label: "Proof of living funds", value: "€11,904/year", note: "2026 benchmark. A blocked account is one accepted route, with €992 released monthly at this rate." },
      { group: "work", label: "Student work", value: "140 full or 280 half days", note: "Annual work allowance for international students. The federal portal also describes a 20-hour weekly option." },
      { group: "stay", label: "After graduation", value: "Up to 18 months", note: "Eligible graduates may apply for a residence permit to look for qualified employment." }
    ],
    tip: "For LMU, check the German grade equivalent and the GRE requirement before booking the exam. For other degrees, check teaching language and the non-EU tuition invoice individually.",
    sources: [
      { label: "LMU fees", url: "https://www.med.lmu.de/en/study/masters-of-science/epidemiology/our-programme/" },
      { label: "LMU admissions", url: "https://www.med.lmu.de/en/study/masters-of-science/epidemiology/how-to-apply/" },
      { label: "Hamburg MPH fees", url: "https://www.haw-hamburg.de/en/master-public-health/" },
      { label: "German student visa", url: "https://www.make-it-in-germany.com/en/visa-recognition/visa-types/studying" }
    ]
  }
];

const HOURS_TARGET = 3000;
const HOURS_LOG_KEY = "joy_plan_hours_v2";

// These exact presets identify untouched examples from the earlier tracker.
const LEGACY_HOUR_EXAMPLES = [
  ["Org 1: Youth Mental Health / Public Health NGO", 18, 52, true, true],
  ["Org 2: UoN Counseling Practicum / Clinic Attachment", 35, 16, true, false],
  ["Org 3: Post-Exam Public Health / Counseling Role (2027–28)", 40, 38, true, true]
];

function loadHourEntries() {
  let rows = [];
  let legacy = false;
  try {
    const saved = localStorage.getItem(HOURS_LOG_KEY);
    legacy = saved === null;
    const parsed = JSON.parse(saved ?? localStorage.getItem(STORAGE_KEYS.hours) ?? "[]");
    if (Array.isArray(parsed)) rows = parsed;
  } catch {
    // An unreadable or unavailable local log can still be started in this tab.
  }

  return LEGACY_HOUR_EXAMPLES.map(([name, rate, weeks, stamped, leadership], idx) => {
    let entry = rows[idx] || {};
    const untouched = entry.name === name && Number(entry.hrsPerWeek) === rate &&
      Number(entry.weeks) === weeks && entry.stamped === stamped && entry.leadership === leadership;
    if (legacy && untouched) entry = {};

    return {
      name: String(entry.name ?? ""),
      hrsPerWeek: String(entry.hrsPerWeek ?? ""),
      weeks: String(entry.weeks ?? ""),
      period: String(entry.period ?? ""),
      referee: String(entry.referee ?? ""),
      leadership: entry.leadership === true,
      stamped: entry.stamped === true,
      documented: !legacy && entry.documented === true,
      needsReview: legacy ? Object.keys(entry).length > 0 : entry.needsReview === true
    };
  });
}

const ROADMAP_PHASES = [
  {
    phase: "December 2026 – May 2027",
    title: "Build your academic and work record",
    tasks: [
      { id: "t1", text: "Prioritise your final-year grades in research methods, statistics and health psychology." },
      { id: "map-course-credits", text: "List your course credits, keep the syllabi and save your independent research project. Map qualitative and quantitative methods separately for Copenhagen and the relevant psychology or education credits for Helsinki." },
      { id: "verify-work-history", text: "Record each role’s dates, actual hours, duties and supervisor. Keep examples of leadership and check which roles the Swedish Institute accepts as work experience." }
    ],
    sources: [
      { label: "Copenhagen admissions", url: "https://www.ku.dk/studies/masters/global-health" },
      { label: "SI work requirements", url: "https://si.se/en/apply/scholarships/swedish-institute-scholarships-for-global-professionals/" }
    ]
  },
  {
    phase: "June – September 2027",
    title: "Check the award date and English evidence",
    tasks: [
      { id: "irish-invitation", text: "Ireland Fellows has announced a June–July 2027 reopening. For Kenya, check your partner-organisation invitation and whether you will already hold the degree certificate and final transcripts required by the previous call. A September award would miss that window under the same rules." },
      { id: "t6", text: "Collect your official University of Nairobi degree certificate and final transcripts once issued. Ask the registrar for a letter confirming the language of instruction and record your degree completion date." },
      { id: "select-language-proof", text: "Check English evidence for each programme. For the Europubhealth+ Dublin or Sheffield pathway, the 2027 IELTS benchmark was 6.5 overall with 6.0 in each component. Verify the 2028 pathway before booking a test." },
      { id: "compare-first-year-cash", text: "Calculate cash due before travel for each shortlisted course, including tuition, permit funds, a housing deposit and travel. Build the first estimate using zero student-job income." }
    ],
    sources: [
      { label: "Irish intake announcement", url: "https://api.ireland.ie/en/ireland-fellows-programme/applying-for-the-ireland-fellows-programme/" },
      { label: "Ireland Fellows eligibility", url: "https://api.ireland.ie/en/ireland-fellows-programme/applying-for-the-ireland-fellows-programme/ireland-fellows-africa/" },
      { label: "Europubhealth+ pathways", url: "https://www.europubhealth.org/admission-requirements/" }
    ]
  },
  {
    phase: "October – December 2027",
    title: "Find the 2028 calls and set your deadlines",
    tasks: [
      { id: "confirm-autumn-calls", text: "Check Erasmus Mundus and Belgian scholarship lists for named, funded 2028 programmes. Check the Commonwealth Master’s call and Kenyan nomination rules if you are considering the UK. Record deadline, eligibility and evidence for each course you keep." },
      { id: "verify-ntnu-cycle", text: "Check NTNU Childhood Studies as soon as the new admissions cycle appears. Its published non-EU timetable uses 1 December for applications and supporting documents, including proof of living funds. Verify the year and tuition before submitting." },
      { id: "choose-sweden-ranking", text: "Jönköping’s published central application opens 18 October 2027. For your Swedish choices, match programme codes to the 2028/29 SI list when released and check which university waiver requires first preference." },
      { id: "december-finland-check", text: "Check Finnish admissions in December. Tampere’s preceding Public and Global Health window was scheduled for 14 December 2026 to 7 January 2027. Record the actual closing date for 2028 entry." }
    ],
    sources: [
      { label: "NTNU non-EU admissions", url: "https://www.ntnu.edu/studies/mpchild/admission" },
      { label: "Jönköping 2028 dates", url: "https://ju.se/en/education/our-programmes/masters-programmes/interventions-in-childhood-one-year-hac14" },
      { label: "Tampere programme", url: "https://www.tuni.fi/en/tau/masters-programmes/public-and-global-health" },
      { label: "Belgian eligible programmes", url: "https://www.vliruos.be/get-funded/study-scholarships" },
      { label: "Commonwealth Master’s", url: "https://cscuk.fcdo.gov.uk/scholarships/commonwealth-masters-scholarships/" }
    ]
  },
  {
    phase: "January – March 2028",
    title: "Submit applications and scholarship evidence",
    tasks: [
      { id: "ju-confirmed-close", text: "If you choose Jönköping’s Interventions in Childhood, its Universityadmissions.se application closes 17 January 2028. Confirm the deadlines for every other Swedish course, payment and supporting document in the portal." },
      { id: "submit-active-programmes", text: "Use each programme’s published deadline for Denmark, Finland and Erasmus Mundus. Submit the admission documents and, where required, a separate scholarship application. Keep the submission receipts." },
      { id: "submit-scholarship-evidence", text: "When the 2028/29 SI call is published, confirm Kenya’s hours cut-off, programme eligibility and the templates for work and leadership. Prepare university scholarship forms for any ranking and deadlines that apply." },
      { id: "check-secondary-options", text: "If still shortlisted, verify Tallinn Social Entrepreneurship’s 2028 fee-waiver terms and LMU Epidemiology’s GRE and application dates. Both have costs to plan for before an offer." }
    ],
    sources: [
      { label: "Jönköping 2028 dates", url: "https://ju.se/en/education/our-programmes/masters-programmes/interventions-in-childhood-one-year-hac14" },
      { label: "Swedish admissions calendar", url: "https://www.universityadmissions.se/en/key-dates-and-deadlines/" },
      { label: "SI scholarship call", url: "https://si.se/en/apply/scholarships/swedish-institute-scholarships-for-global-professionals/" },
      { label: "Tallinn award conditions", url: "https://www.tlu.ee/en/yti/social-entrepreneurship" },
      { label: "LMU admission process", url: "https://www.med.lmu.de/en/study/masters-of-science/epidemiology/how-to-apply/" }
    ]
  },
  {
    phase: "When offers arrive · spring and summer 2028",
    title: "Choose an affordable offer and arrange the move",
    tasks: [
      { id: "compare-written-offers", text: "Compare the written awards, tuition for both years, scholarship renewal terms, local rent and the cash available on arrival. Accept by the deadline on the chosen offer." },
      { id: "book-permit-route", text: "Check the permit authority’s current funds requirement and appointment location for Kenyan applicants. For Estonia, budget for Cairo unless a new D-visa processing location is published." },
      { id: "arrange-arrival", text: "Arrange housing, insurance and the first weeks’ spending money. If you use NTNU’s deposit account, allow for the time needed to open your own Norwegian account." }
    ],
    sources: [
      { label: "Estonian D-visa appointments", url: "https://cairo.mfa.ee/when-will-the-decision-about-the-visa-be-made/" },
      { label: "NTNU deposit access", url: "https://i.ntnu.no/wiki/-/wiki/English/Deposit%20account%20for%20international%20students" }
    ]
  }
];

// State
let starredIds = loadShortlist();
let activeCountryId = "sweden";
let orgsState = loadHourEntries();
let completedTasks = readSavedJSON(STORAGE_KEYS.tasks, {});
if (!completedTasks || typeof completedTasks !== "object" || Array.isArray(completedTasks)) completedTasks = {};

function readPreference(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    document.getElementById("storageNotice").hidden = false;
    return null;
  }
}

function savePreference(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    document.getElementById("storageNotice").hidden = false;
  }
}

function readSavedJSON(key, fallback) {
  try {
    return JSON.parse(readPreference(key) ?? "null") ?? fallback;
  } catch {
    return fallback;
  }
}

function initTheme() {
  const saved = readPreference(STORAGE_KEYS.theme);
  if (saved === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
  }
  updateThemeBtnLabel();
}

function updateThemeBtnLabel() {
  const btn = document.getElementById("themeToggle");
  if (!btn) return;
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  btn.textContent = isDark ? "Use light theme" : "Use dark theme";
}

function loadShortlist() {
  const saved = readSavedJSON(STORAGE_KEYS.starred, []);
  if (!Array.isArray(saved)) return [];
  // Old cards combined courses with different entry and funding requirements.
  const splitCards = {
    "umea-gu-mph": ["umea-mph", "gu-mph"],
    "helsinki-cos": ["helsinki-social-psych", "helsinki-changing-education"],
    "emjm-spot-euro": ["emjm-europubhealth", "emjm-spot"]
  };
  return [...new Set(saved.filter(id => typeof id === "string").flatMap(id => Object.hasOwn(splitCards, id) ? splitCards[id] : [id]))];
}

function sourceLinks(sources) {
  return sources.map(source => `<a href="${source.url}" target="_blank" rel="noopener noreferrer">${source.label}</a>`).join(" · ");
}

function normaliseSearch(text) {
  return text.normalize("NFD").replace(/\p{M}/gu, "").toLocaleLowerCase();
}

function setProgrammeDetails(id, open) {
  const card = document.getElementById(`card-${id}`);
  if (!card) return;
  const details = document.getElementById(`details-${id}`);
  details.classList.toggle("open", open);
  const button = card.querySelector("[data-toggle]");
  button.setAttribute("aria-expanded", String(open));
  button.querySelector(".detail-action").textContent = open ? "Hide details" : "View details";
}

function resetExplorer(savedOnly = false) {
  document.getElementById("explorerFilters").reset();
  document.getElementById("savedFilter").checked = savedOnly;
  renderPrograms();
}

function showShortlist() {
  resetExplorer(true);
}

function showProgramme(id) {
  if (!PROGRAMS.some(programme => programme.id === id)) return;
  resetExplorer();
  setProgrammeDetails(id, true);
}

function renderPrograms() {
  const grid = document.getElementById("programsGrid");
  if (!grid.children.length) {
    grid.innerHTML = PROGRAMS.map(p => `
      <article class="program-card" id="card-${p.id}" aria-labelledby="title-${p.id}" tabindex="-1">
        <div class="card-top">
          <span class="programme-meta">${p.country} <span aria-hidden="true">·</span> ${p.duration}</span>
          <button class="star-btn" type="button" data-star="${p.id}" aria-label="Save programme" aria-describedby="title-${p.id}">
            <span class="save-symbol" aria-hidden="true">☆</span><span class="save-label">Save</span>
          </button>
        </div>
        <div class="card-intro">
          <p class="program-uni">${p.uni}</p>
          <h3 class="program-title" id="title-${p.id}">${p.title}</h3>
          <p class="programme-focus">${p.focusTag}</p>
        </div>
        <div class="card-fees">
          <h4>Fees and funding</h4>
          <p>${p.tuitionText}</p>
        </div>
        <div class="card-actions">
          <button class="btn-secondary details-button" type="button" data-toggle="${p.id}" aria-controls="details-${p.id}" aria-expanded="false">
            <span class="detail-action">View details</span><span class="details-chevron" aria-hidden="true"></span>
          </button>
          <a class="btn-link" href="${p.url}" target="_blank" rel="noopener noreferrer">Programme site <span aria-hidden="true">↗</span></a>
        </div>
        <div class="card-details" id="details-${p.id}">
          <p class="program-desc">${p.desc}</p>
          <dl class="programme-evidence">
            <dt>Application timing</dt><dd>${p.deadline}</dd>
            <dt>English evidence</dt><dd>${p.englishText}</dd>
          </dl>
          <ul>${p.highlights.map(h => `<li>${h}</li>`).join("")}</ul>
          <p class="source-links">${sourceLinks(p.sources)}</p>
        </div>
      </article>`).join("");
  }

  const terms = normaliseSearch(document.getElementById("programSearch").value.trim()).split(/\s+/).filter(Boolean);
  const country = document.getElementById("regionFilter").value;
  const funding = document.getElementById("fundingFilter").value;
  const englishDegreeOnly = document.getElementById("englishFilter").checked;
  const savedOnly = document.getElementById("savedFilter").checked;
  const hasFilters = Boolean(terms.length || country || funding || englishDegreeOnly);
  let visibleCount = 0;
  let savedCount = 0;
  for (const p of PROGRAMS) {
    const card = document.getElementById(`card-${p.id}`);
    const star = card.querySelector("[data-star]");
    const isSaved = starredIds.includes(p.id);
    const searchable = normaliseSearch([p.country, p.region, p.uni, p.title, p.focusTag, p.desc, p.tuitionText, p.deadline, p.englishText, ...p.highlights, ...p.sources.map(s => s.label)].join(" "));
    card.hidden = (savedOnly && !isSaved) || (country && country !== p.country)
      || (funding && !p.fundingPaths.includes(funding)) || (englishDegreeOnly && !p.englishDegree)
      || !terms.every(term => searchable.includes(term));
    card.classList.toggle("starred", isSaved);
    star.setAttribute("aria-pressed", String(isSaved));
    star.querySelector(".save-symbol").textContent = isSaved ? "★" : "☆";
    star.querySelector(".save-label").textContent = isSaved ? "Saved" : "Save";
    if (isSaved) savedCount++;
    if (!card.hidden) visibleCount++;
  }

  document.querySelectorAll("[data-shortlist-count]").forEach(el => { el.textContent = savedCount; });
  const total = savedOnly ? savedCount : PROGRAMS.length;
  const shown = visibleCount === total ? String(total) : `${visibleCount} of ${total}`;
  const label = savedOnly ? "saved programme" : "programme";
  document.getElementById("resultsCount").textContent = `${shown} ${label}${total === 1 ? "" : "s"}`;
  document.getElementById("clearFilters").hidden = !hasFilters;
  document.getElementById("emptyResults").hidden = visibleCount > 0;

  const emptyShortlist = savedOnly && !savedCount;
  document.getElementById("emptyTitle").textContent = emptyShortlist ? "Your shortlist is empty" : "No programmes match";
  document.getElementById("emptyMessage").textContent = emptyShortlist
    ? "Choose Save on a programme to keep it here."
    : "Try a broader search or clear the filters to see more programmes.";
  document.getElementById("emptyReset").textContent = emptyShortlist ? "Browse all programmes" : "Clear filters";
  const hasRetired = starredIds.some(id => !PROGRAMS.some(p => p.id === id));
  document.getElementById("retiredShortlist").hidden = !savedOnly || !hasRetired;
}

function countryMetric(metric) {
  return `<div class="metric-box">
    <span class="label">${metric.label}</span><strong class="value">${metric.value}</strong><span class="note">${metric.note}</span>
  </div>`;
}

function countryName(country) {
  return country.name.slice(country.name.indexOf(" ") + 1);
}

function renderSimulator() {
  const primary = document.getElementById("primaryCountry");
  const secondary = document.getElementById("secondaryCountry");
  const panels = document.getElementById("simPanel");
  const comparison = document.getElementById("countryComparison");
  if (!primary.options.length) {
    const options = COUNTRIES.map(c => `<option value="${c.id}">${countryName(c)}</option>`).join("");
    primary.innerHTML = options;
    secondary.innerHTML = '<option value="">Choose another country</option>' + options;
    panels.innerHTML = COUNTRIES.map(c => `
      <section class="sim-panel" id="country-${c.id}" aria-labelledby="heading-${c.id}">
        <h3 id="heading-${c.id}">${c.headline}</h3>
        <p class="country-summary">${c.summary}</p>
        <div class="sim-metrics num">${c.metrics.map(countryMetric).join("")}</div>
        <p class="callout-box">${c.tip}</p>
        <p class="source-links">${sourceLinks(c.sources)}</p>
      </section>`).join("");
  }
  primary.value = activeCountryId;
  if (secondary.value === activeCountryId) secondary.value = "";
  for (const option of secondary.options) option.disabled = option.value === activeCountryId;
  const second = COUNTRIES.find(c => c.id === secondary.value);
  comparison.hidden = !second;
  for (const panel of panels.children) {
    panel.hidden = Boolean(second) || panel.id !== `country-${activeCountryId}`;
  }
  if (!second) return;

  const pair = [COUNTRIES.find(c => c.id === activeCountryId), second];
  const groups = { fees: "Tuition and funding", funds: "Living funds and costs", work: "Student work", stay: "After graduation" };
  comparison.innerHTML = `
    <table class="country-matrix">
      <caption>Country comparison</caption>
      <thead><tr><th scope="col" class="metric-column">Budget and rules</th>${pair.map(c => `<th scope="col">${countryName(c)}</th>`).join("")}</tr></thead>
      <tbody>${Object.entries(groups).map(([group, label]) => `
        <tr><th scope="row">${label}</th>${pair.map(c => {
          const metrics = c.metrics.filter(m => m.group === group);
          return `<td>${metrics.length ? metrics.map(countryMetric).join("") : "No figure listed in the guide."}</td>`;
        }).join("")}</tr>`).join("")}
        <tr><th scope="row">Planning notes</th>${pair.map(c => `<td><p>${c.summary}</p><p>${c.tip}</p></td>`).join("")}</tr>
        <tr><th scope="row">Official sources</th>${pair.map(c => `<td class="source-links">${sourceLinks(c.sources)}</td>`).join("")}</tr>
      </tbody>
    </table>`;
}

function hoursForEntry(entry) {
  const rate = Number(entry.hrsPerWeek);
  const weeks = Number(entry.weeks);
  const hours = rate * weeks;
  if (rate < 0 || rate > 168 || weeks < 0 || !Number.isFinite(hours) || hours > Number.MAX_SAFE_INTEGER) {
    return null;
  }
  return hours;
}

function formatHours(hours) {
  // Truncate the displayed fraction so 2,999.999 cannot appear to meet 3,000.
  if (hours > 0 && hours < 0.01) return "<0.01";
  const amount = Math.trunc(hours * 100) / 100;
  return amount.toLocaleString(undefined, { maximumFractionDigits: 2 });
}

function renderHoursCalc() {
  const container = document.getElementById("orgRows");
  const template = document.getElementById("experienceRow");
  const rows = orgsState.map((entry, idx) => {
    const row = template.content.firstElementChild.cloneNode(true);
    row.dataset.orgIdx = idx;
    row.open = entry.needsReview || (idx === 0 && !orgsState.some(e => e.name));
    row.querySelector("[data-import-note]").hidden = !entry.needsReview;
    row.querySelectorAll("[data-field]").forEach((input) => {
      const value = entry[input.dataset.field];
      if (input.type === "checkbox") input.checked = value;
      else input.value = value;
    });
    return row;
  });
  container.replaceChildren(...rows);
  updateHoursSummary();
}

function updateHoursSummary() {
  let documented = 0;
  let pending = 0;
  const rows = document.getElementById("orgRows").children;
  orgsState.forEach((entry, idx) => {
    const hours = hoursForEntry(entry);
    const row = rows[idx];
    const confirm = row.querySelector('[data-field="documented"]');
    confirm.disabled = !entry.name.trim() || !hours;
    row.querySelector("[data-employer-label]").textContent = entry.name.trim() || `Employer ${idx + 1}`;
    const summary = row.querySelector("[data-row-hours]");
    summary.textContent = hours === null ? "Check hours and weeks" : "No hours entered";
    if (hours > 0) {
      summary.textContent = `${formatHours(hours)} hours · ${entry.documented && !confirm.disabled ? "documented" : "unconfirmed"}`;
    }
    if (hours === null) return;
    if (entry.documented && !confirm.disabled) documented += hours;
    else pending += hours;
  });
  const remaining = Math.max(0, HOURS_TARGET - documented);
  document.getElementById("totalHoursText").textContent = `${formatHours(documented)} documented hours`;
  const meter = document.getElementById("hoursMeter");
  meter.setAttribute("aria-valuenow", Math.min(HOURS_TARGET, documented));
  meter.setAttribute("aria-valuetext", `${formatHours(documented)} of 3,000 hours documented`);
  document.getElementById("hoursMeterFill").style.width = `${Math.min(100, documented / HOURS_TARGET * 100)}%`;
  const progress = remaining > 0 ? `${formatHours(remaining)} hours to the SI benchmark.` : "SI hours benchmark reached.";
  const pendingText = pending > 0 ? ` ${formatHours(pending)} hours await confirmation.` : "";
  document.getElementById("hoursSummary").textContent = progress + pendingText;
}

function renderRoadmap() {
  const list = document.getElementById("roadmapList");
  const firstRender = !list.children.length;
  if (firstRender) {
    list.innerHTML = ROADMAP_PHASES.map(phase => `
      <details class="phase-card" data-print-open>
        <summary>
          <span class="phase-heading"><span class="phase-date">${phase.phase}</span><strong>${phase.title}</strong></span>
          <span class="phase-count num"></span>
        </summary>
        <div class="phase-body">
          ${phase.tasks.map(task => `<label class="task-item">
            <input type="checkbox" data-task="${task.id}"><span>${task.text}</span>
          </label>`).join("")}
          <p class="source-links">${sourceLinks(phase.sources)}</p>
        </div>
      </details>`).join("");
  }

  let doneCount = 0;
  let taskCount = 0;
  let firstIncomplete;
  for (const phase of list.children) {
    const boxes = phase.querySelectorAll("[data-task]");
    let done = 0;
    for (const box of boxes) {
      box.checked = Boolean(completedTasks[box.dataset.task]);
      box.closest("label").classList.toggle("done", box.checked);
      if (box.checked) done++;
    }
    phase.querySelector(".phase-count").textContent = `${done}/${boxes.length}`;
    phase.classList.toggle("phase-done", done === boxes.length);
    if (!firstIncomplete && done < boxes.length) firstIncomplete = phase;
    doneCount += done;
    taskCount += boxes.length;
  }
  if (firstRender && firstIncomplete) firstIncomplete.open = true;
  document.getElementById("roadmapStatus").textContent = `${doneCount} of ${taskCount} milestones completed`;
  const progress = document.getElementById("roadmapProgress");
  progress.max = taskCount;
  progress.value = doneCount;
  document.getElementById("resumeChecklist").disabled = !firstIncomplete;
  document.getElementById("resetChecklist").disabled = doneCount === 0;
}

function attachGuideNavigation() {
  const menu = document.getElementById("guideTools");
  document.addEventListener("click", event => {
    if (!menu.contains(event.target)) menu.open = false;
  });
  menu.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      menu.open = false;
      menu.querySelector("summary").focus();
    }
  });
  menu.addEventListener("focusout", event => {
    if (event.relatedTarget && !menu.contains(event.relatedTarget)) menu.open = false;
  });

  document.getElementById("navShortlist").addEventListener("click", () => showShortlist());
  document.querySelector(".primary-action").addEventListener("click", () => resetExplorer());
  document.querySelectorAll("[data-open-programme]").forEach(link => {
    link.addEventListener("click", () => showProgramme(link.dataset.openProgramme));
  });

  // Reveal a linked course even when the previous view had an active filter.
  function revealLinkedProgramme() {
    const match = location.hash.match(/^#(?:card|details)-([a-z0-9-]+)$/);
    if (!match) return;
    const card = document.getElementById("card-" + match[1]);
    if (!card) return;
    showProgramme(match[1]);
    card.scrollIntoView({ block: "start", behavior: "instant" });
  }
  window.addEventListener("hashchange", revealLinkedProgramme);
  revealLinkedProgramme();

  const navLinks = [...document.querySelectorAll(".nav-links a")];
  const sections = navLinks.map(link => document.getElementById(link.hash.slice(1)));
  const header = document.querySelector(".topbar");
  let updatePending = false;
  function updateActiveSection() {
    updatePending = false;
    const threshold = header.getBoundingClientRect().height + 28;
    let activeIndex = 0;
    sections.forEach((section, index) => {
      if (section.getBoundingClientRect().top <= threshold) activeIndex = index;
    });
    navLinks.forEach((link, index) => {
      if (index === activeIndex) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }
  function scheduleUpdate() {
    if (!updatePending) {
      updatePending = true;
      requestAnimationFrame(updateActiveSection);
    }
  }
  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate);
  new ResizeObserver(scheduleUpdate).observe(document.querySelector("main"));
  updateActiveSection();
}

function attachEvents() {
  // Theme toggle
  document.getElementById("themeToggle")?.addEventListener("click", () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    if (isDark) {
      document.documentElement.removeAttribute("data-theme");
      savePreference(STORAGE_KEYS.theme, "light");
    } else {
      document.documentElement.setAttribute("data-theme", "dark");
      savePreference(STORAGE_KEYS.theme, "dark");
    }
    updateThemeBtnLabel();
  });

  // Share / Copy URL
  document.getElementById("shareBtn")?.addEventListener("click", async () => {
    const shareData = {
      title: "Joy’s Study Guide · Autumn 2028",
      text: "Tailored Master's roadmap for Public Health & Youth/Wellbeing Interventions across the Nordics, Estonia & Europe.",
      url: window.location.href
    };
    if (navigator.share && window.location.protocol.startsWith("http")) {
      try {
        await navigator.share(shareData);
        return;
      } catch (error) {
        if (error.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(window.location.href);
      const button = document.getElementById("shareBtn");
      button.textContent = "Link copied";
      setTimeout(() => { button.textContent = "Share guide"; }, 1800);
    } catch {
      window.prompt("Copy the guide link", window.location.href);
    }
  });

  document.getElementById("printBtn").addEventListener("click", () => window.print());
  const scholarshipNotes = document.getElementById("scholarshipNotes");
  document.querySelectorAll("[data-open-scholarship-notes]").forEach(link => {
    link.addEventListener("click", () => { scholarshipNotes.open = true; });
  });
  if (location.hash === "#scholarshipNotes") scholarshipNotes.open = true;
  if (location.hash.startsWith("#card-")) showProgramme(location.hash.slice(6));
  let notesWereOpen;
  window.addEventListener("beforeprint", () => {
    notesWereOpen = scholarshipNotes.open;
    scholarshipNotes.open = true;
  });
  window.addEventListener("afterprint", () => { scholarshipNotes.open = notesWereOpen; });

  const filters = document.getElementById("explorerFilters");
  filters.addEventListener("submit", event => event.preventDefault());
  filters.addEventListener("input", renderPrograms);

  document.getElementById("clearFilters").addEventListener("click", () => {
    resetExplorer(document.getElementById("savedFilter").checked);
    document.getElementById("programSearch").focus();
  });
  document.getElementById("emptyReset").addEventListener("click", () => {
    const keepShortlist = document.getElementById("savedFilter").checked && PROGRAMS.some(p => starredIds.includes(p.id));
    resetExplorer(keepShortlist);
    document.getElementById("programSearch").focus();
  });

  document.getElementById("programsGrid").addEventListener("click", event => {
    const star = event.target.closest("[data-star]");
    if (star) {
      const id = star.dataset.star;
      if (starredIds.includes(id)) {
        starredIds = starredIds.filter(saved => saved !== id);
      } else {
        starredIds.push(id);
      }
      savePreference(STORAGE_KEYS.starred, JSON.stringify(starredIds));
      renderPrograms();
      if (star.closest("article").hidden) {
        const next = document.querySelector(".program-card:not([hidden]) [data-star]");
        (next || document.getElementById("emptyReset")).focus();
      }
      return;
    }
    const toggle = event.target.closest("[data-toggle]");
    if (toggle) setProgrammeDetails(toggle.dataset.toggle, toggle.getAttribute("aria-expanded") === "false");
  });

  document.getElementById("primaryCountry").addEventListener("change", event => {
    activeCountryId = event.target.value;
    renderSimulator();
  });
  document.getElementById("secondaryCountry").addEventListener("change", renderSimulator);

  // Include collapsed employer records and all timeline phases in the complete guide.
  let collapsedForPrint = [];
  window.addEventListener("beforeprint", () => {
    collapsedForPrint = [...document.querySelectorAll("details[data-print-open]:not([open])")];
    collapsedForPrint.forEach(item => { item.open = true; });
  });
  window.addEventListener("afterprint", () => {
    collapsedForPrint.forEach(item => { item.open = false; });
    collapsedForPrint = [];
  });

  // Hours calculator inputs
  document.getElementById("orgRows").addEventListener("input", (event) => {
    const input = event.target;
    const field = input.dataset.field;
    if (!field) return;
    const row = input.closest("[data-org-idx]");
    const entry = orgsState[Number(row.dataset.orgIdx)];
    entry[field] = input.type === "checkbox" ? input.checked : input.value;
    if (["name", "hrsPerWeek", "weeks"].includes(field)) {
      entry.documented = false;
      row.querySelector('[data-field="documented"]').checked = false;
    }
    if (field === "documented" && entry.documented) {
      entry.needsReview = false;
      row.querySelector("[data-import-note]").hidden = true;
    }
    updateHoursSummary();
    try {
      localStorage.setItem(HOURS_LOG_KEY, JSON.stringify(orgsState));
    } catch {
      document.getElementById("hoursSaveNote").hidden = false;
    }
  });

  // Roadmap checkboxes
  document.getElementById("roadmapList")?.addEventListener("change", (e) => {
    const taskId = e.target.dataset.task;
    if (!taskId) return;
    completedTasks[taskId] = e.target.checked;
    savePreference(STORAGE_KEYS.tasks, JSON.stringify(completedTasks));
    renderRoadmap();
  });

  document.getElementById("resumeChecklist").addEventListener("click", () => {
    const next = document.querySelector("#roadmapList [data-task]:not(:checked)");
    if (next) {
      next.closest("details").open = true;
      next.focus({ preventScroll: true });
      next.scrollIntoView({ block: "center" });
    }
  });
  const reset = document.getElementById("resetChecklist");
  const prompt = document.getElementById("resetPrompt");
  reset.addEventListener("click", () => {
    prompt.hidden = false;
    reset.hidden = true;
    document.getElementById("keepChecklist").focus();
  });
  document.getElementById("keepChecklist").addEventListener("click", () => {
    prompt.hidden = true;
    reset.hidden = false;
    reset.focus();
  });
  document.getElementById("clearChecklist").addEventListener("click", () => {
    completedTasks = {};
    savePreference(STORAGE_KEYS.tasks, JSON.stringify(completedTasks));
    prompt.hidden = true;
    reset.hidden = false;
    renderRoadmap();
    const firstPhase = document.querySelector("#roadmapList details");
    firstPhase.open = true;
    firstPhase.querySelector("summary").focus();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  renderPrograms();
  renderSimulator();
  renderHoursCalc();
  renderRoadmap();
  attachEvents();
  attachGuideNavigation();
});
