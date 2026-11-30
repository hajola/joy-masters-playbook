const STORAGE_KEYS = {
  theme: "joy_plan_theme_v1",
  starred: "joy_plan_starred_v1",
  hours: "joy_plan_hours_v1",
  tasks: "joy_plan_tasks_v1"
};

const PROGRAMS = [
  {
    id: "ki-mph",
    country: "Sweden",
    flag: "🇸🇪",
    region: "Sweden",
    uni: "Karolinska Institutet (Stockholm)",
    title: "MSc in Public Health Sciences — Health Promotion & Prevention",
    duration: "2 years (120 ECTS)",
    deadline: "Jan 15, 2028 (SI: Feb 2028)",
    fundingType: "full-stipend",
    waiverAvailable: true,
    lowTuition: false,
    ieltsWaived: true,
    tuitionText: "100% SI Stipend OR KI 100% Tuition Waiver",
    focusTag: "Health Promotion & Youth Prevention",
    desc: "World top-10 public health university. The Health Promotion & Prevention track trains you to design, implement, and evaluate population and youth mental health interventions.",
    highlights: [
      "Eligible for the fully funded Swedish Institute (SI) Scholarship (100% tuition + SEK 12,000/mo + SEK 15,000 travel).",
      "Also offers KI Global Master's Scholarships (100% tuition waiver on academic merit).",
      "Completed UoN Bachelor's degree automatically waives IELTS/TOEFL on Universityadmissions.se.",
      "Unlimited legal student work hours in Stockholm + 1-year post-study job-seeking permit."
    ],
    url: "https://education.ki.se/programme/4ph17-masters-programme-in-public-health-sciences"
  },
  {
    id: "ju-childhood",
    country: "Sweden",
    flag: "🇸🇪",
    region: "Sweden",
    uni: "Jönköping University",
    title: "MSc in Interventions in Childhood",
    duration: "1 year (60 ECTS)",
    deadline: "Jan 15, 2028 (SI: Feb 2028)",
    fundingType: "full-stipend",
    waiverAvailable: true,
    lowTuition: false,
    ieltsWaived: true,
    tuitionText: "SI Stipend Eligible + JU Merit Waivers",
    focusTag: "Child, Youth & Family Interventions",
    desc: "Hosted by the renowned CHILD research group—explicitly built for psychology, counseling, and social welfare graduates working with children and youth needing everyday psychosocial support.",
    highlights: [
      "Routinely included on the Swedish Institute (SI) full-scholarship eligible list.",
      "1-year (60 ECTS) format means only 10 months of living-cost bank proof if using a Jönköping tuition waiver instead of SI.",
      "IELTS/TOEFL waived with completed Kenyan Bachelor's certificate."
    ],
    url: "https://ju.se/en/study-at-ju/our-programmes/master-programmes/interventions-in-childhood.html"
  },
  {
    id: "su-mph",
    country: "Sweden",
    flag: "🇸🇪",
    region: "Sweden",
    uni: "Stockholm University",
    title: "MSc in Public Health Sciences: Societal & Individual Perspectives",
    duration: "2 years (120 ECTS)",
    deadline: "Jan 15, 2028 (SI: Feb 2028)",
    fundingType: "full-stipend",
    waiverAvailable: true,
    lowTuition: false,
    ieltsWaived: true,
    tuitionText: "100% SI Stipend + SU Tuition Waivers",
    focusTag: "Youth Life-Course & Health Equity",
    desc: "Led by Stockholm's renowned CHESS health-equity environment, examining how psychological and social conditions from childhood through young adulthood shape mental and physical health.",
    highlights: [
      "Eligible for both the full SI Scholarship and Stockholm University's 100% merit tuition waiver.",
      "Based in Stockholm—Sweden's strongest English-speaking part-time job market.",
      "One SEK 900 fee on Universityadmissions.se covers up to 4 ranked Swedish choices."
    ],
    url: "https://www.su.se/english/search-courses-and-programmes/spfol-1.411555"
  },
  {
    id: "umea-gu-mph",
    country: "Sweden",
    flag: "🇸🇪",
    region: "Sweden",
    uni: "Umeå University / Univ. of Gothenburg",
    title: "MSc in Public Health (Umeå) / Public Health Science (Gothenburg)",
    duration: "2 years (120 ECTS)",
    deadline: "Jan 15, 2028 (SI: Feb 2028)",
    fundingType: "full-stipend",
    waiverAvailable: true,
    lowTuition: false,
    ieltsWaived: true,
    tuitionText: "SI Stipend + Axel Adler / Umeå Waivers",
    focusTag: "Global Mental Health & Health Equality",
    desc: "Use your 4th Swedish application slot on either Umeå (a major hub for global mental health & youth epidemiology with high SI placement) or Gothenburg (big-city job market + Axel Adler 100% tuition waivers).",
    highlights: [
      "Both programs are taught 100% in English (unlike Uppsala's MPH, which requires Swedish).",
      "Strong African research partnerships and welcoming international student cohorts.",
      "IELTS/TOEFL waived with completed UoN degree."
    ],
    url: "https://www.universityadmissions.se"
  },
  {
    id: "ntnu-childhood",
    country: "Norway",
    flag: "🇳🇴",
    region: "Norway",
    uni: "NTNU (Trondheim)",
    title: "MPhil in Childhood Studies",
    duration: "2 years (120 ECTS)",
    deadline: "Dec 1, 2027",
    fundingType: "low-tuition",
    waiverAvailable: false,
    lowTuition: true,
    ieltsWaived: false,
    tuitionText: "~€2,300 / yr (NOK 26,445–27,375)",
    focusTag: "Hidden Low-Tuition Youth Gem",
    desc: "While most Norwegian degrees charge non-EU students €16k–€25k/yr, NTNU places Childhood Studies in a special low-fee category (~€2,300/yr)—cheaper than Estonia—focusing on children's and youth wellbeing, rights, and welfare.",
    highlights: [
      "Ultra-low annual tuition (~NOK 26,445–27,375 / ~€2,300 per year).",
      "Non-EU admits transfer ~NOK 170,368 (~€14,500) living deposit to NTNU for the visa, which is refunded straight into your own Norwegian bank account upon arrival.",
      "Legal right to work 20 hrs/week during term (full-time in holidays) at Norwegian wages (~€17–€20/hr).",
      "Early deadline: apply between Oct and Dec 1, 2027!"
    ],
    url: "https://www.ntnu.edu/studies/mpchild"
  },
  {
    id: "ucph-gh",
    country: "Denmark",
    flag: "🇩🇰",
    region: "Denmark",
    uni: "University of Copenhagen (UCPH)",
    title: "MSc in Global Health",
    duration: "2 years (120 ECTS)",
    deadline: "Jan 15, 2028",
    fundingType: "waiver",
    waiverAvailable: true,
    lowTuition: false,
    ieltsWaived: false,
    tuitionText: "Danish Gov Tuition Waiver + Stipend",
    focusTag: "Global Mental Health & Systems",
    desc: "Flagship interdisciplinary program in Denmark's capital covering global mental health, disease prevention, and health equity, backed by a booming English-friendly student job market.",
    highlights: [
      "Automatic consideration (no extra application) for Danish Government Scholarships covering 100% tuition and, for top admits, a monthly living stipend.",
      "Work up to 20 hrs/week (full-time June–Aug) in Copenhagen at ~€18–€22/hr.",
      "Includes a 3-year post-study job-seeking visa in Denmark after graduation."
    ],
    url: "https://studies.ku.dk/masters/global-health/"
  },
  {
    id: "ruc-social",
    country: "Denmark",
    flag: "🇩🇰",
    region: "Denmark",
    uni: "Roskilde University (Greater Copenhagen)",
    title: "MA in Social Entrepreneurship and Management",
    duration: "2 years (120 ECTS)",
    deadline: "Jan 15, 2028",
    fundingType: "full-stipend",
    waiverAvailable: true,
    lowTuition: false,
    ieltsWaived: false,
    tuitionText: "State Waiver + DKK 7,800/mo (~€1,045)",
    focusTag: "Youth Welfare & Social Innovation",
    desc: "Project-driven Master's 25 minutes from central Copenhagen where you can center your coursework and thesis on youth mental health services, social inclusion, and welfare innovation.",
    highlights: [
      "Roskilde's Danish State Scholarship awards a 100% tuition waiver PLUS ~DKK 7,800/month (~€1,045/mo) living stipend for up to 22 months.",
      "Requires uploading a dedicated scholarship motivation letter & CV inside the admission portal.",
      "Grants access to Copenhagen's English-speaking job market + 3-year post-study visa."
    ],
    url: "https://ruc.dk/en/master/social-entrepreneurship-and-management"
  },
  {
    id: "helsinki-cos",
    country: "Finland",
    flag: "🇫🇮",
    region: "Finland",
    uni: "University of Helsinki",
    title: "MSocSc in Contemporary Societies (Social Psychology) / Changing Education",
    duration: "2 years (120 ECTS)",
    deadline: "Mid-Jan 2028",
    fundingType: "waiver",
    waiverAvailable: true,
    lowTuition: false,
    ieltsWaived: true,
    tuitionText: "50% & 100% Merit Tuition Waivers",
    focusTag: "Social Psychology & Youth Education",
    desc: "Finland's #1 university—and one of the few Finnish institutions still offering 100% first-year tuition waivers—located in the only Finnish city with a sizeable English-speaking student job pool.",
    highlights: [
      "Still offers 100% (and 50%) tuition waivers applied for directly on Studyinfo.fi.",
      "Kenyan Bachelor's degree + UoN Medium of Instruction (MOI) letter waives IELTS/TOEFL.",
      "Work up to 30 hrs/week + 2-year post-study residence permit in Finland."
    ],
    url: "https://www.helsinki.fi/en/degree-programmes"
  },
  {
    id: "turku-mpmh",
    country: "Finland",
    flag: "🇫🇮",
    region: "Finland",
    uni: "University of Turku",
    title: "MSc in Public Mental Health (MPMH)",
    duration: "2 years (120 ECTS)",
    deadline: "Jan 2028 (Studyinfo.fi)",
    fundingType: "waiver",
    waiverAvailable: false,
    lowTuition: false,
    ieltsWaived: true,
    tuitionText: "€10k Yr 1 (Early Bird) / €6k Yr 2",
    focusTag: "10/10 Youth Mental Health Curriculum",
    desc: "Hosted by the INVEST Research Flagship—arguably the closest curriculum match in Northern Europe, focusing specifically on preventive & digital mental health interventions for children, adolescents, and families.",
    highlights: [
      "Unmatched specialization in child/youth preventive mental health & epidemiology.",
      "Caveat: Turku dropped 100% Year-1 waivers (€12k base fee minus €2k Early Bird = €10k Yr 1; 50% waiver in Yr 2 = €6k), so keep as an option if co-funded or externally sponsored."
    ],
    url: "https://www.utu.fi/en/study-at-utu/masters-degree-programme-in-public-mental-health"
  },
  {
    id: "tlu-wellbeing",
    country: "Estonia",
    flag: "🇪🇪",
    region: "Estonia",
    uni: "Tallinn University (TLU)",
    title: "MA in Well-Being and Health Behaviour",
    duration: "2 years (120 ECTS)",
    deadline: "March 1, 2028",
    fundingType: "low-tuition",
    waiverAvailable: false,
    lowTuition: true,
    ieltsWaived: false,
    tuitionText: "€3,000 / year (€1,500 / semester)",
    focusTag: "Best Self-Fund + Unlimited Work Anchor",
    desc: "Led by Personality Psychology Assoc. Prof. Aleksander Pulver. Teaches scientific measurement of wellbeing, disease prevention, and health-behavior interventions across schools, communities, and workplaces.",
    highlights: [
      "Low tuition (€1,500/semester) + campus dorms at €185–€260/month (dormitorium.ee).",
      "Zero weekly cap on working hours in Tallinn's English-speaking tech/fintech operations hub (Wise, Bolt, Veriff, support/KYC).",
      "New Embassy of Estonia in Nairobi (Westlands) streamlines consular support; requires IELTS ≥6.0/6.5."
    ],
    url: "https://www.tlu.ee/en/lti/admissions/well-being-and-health-behaviour"
  },
  {
    id: "tlu-sema",
    country: "Estonia",
    flag: "🇪🇪",
    region: "Estonia",
    uni: "Tallinn University (TLU)",
    title: "MA in Social Entrepreneurship",
    duration: "2 years (120 ECTS)",
    deadline: "Feb 1, 2028 (100% Waiver) / Mar 1",
    fundingType: "waiver",
    waiverAvailable: true,
    lowTuition: true,
    ieltsWaived: false,
    tuitionText: "100% Waiver (Top 2 Feb 1) or €4,600/yr",
    focusTag: "Build a Youth Mental Health Venture",
    desc: "Practical, incubator-style Master's where you develop a real-world youth mental health or community wellbeing enterprise throughout your studies.",
    highlights: [
      "Apply by February 1, 2028 to compete for SOGOLAS's two 100% tuition fee waivers.",
      "Same Tallinn perks: €185–€260/mo dorms, unlimited student work hours, and 9-month post-study stay."
    ],
    url: "https://www.tlu.ee/en/yti/admissions/social-entrepreneurship"
  },
  {
    id: "emjm-flourish",
    country: "EU Consortium",
    flag: "🇪🇺",
    region: "Wider Europe",
    uni: "Erasmus Mundus (Malta, Crete, Lisbon, Romania)",
    title: "EMJM FLOURISH — Resilience in Educational Contexts",
    duration: "2 years (120 ECTS)",
    deadline: "Dec 2027 (Check Oct opening)",
    fundingType: "full-stipend",
    waiverAvailable: true,
    lowTuition: false,
    ieltsWaived: false,
    tuitionText: "€1,400/mo Stipend + 100% Tuition",
    focusTag: "100% Youth Mental Health & Resilience",
    desc: "A dream Erasmus Mundus degree dedicated entirely to child and youth mental health, socio-emotional wellbeing, school psychology climates, and resilience interventions for vulnerable youth.",
    highlights: [
      "Full EU scholarship: €1,400/month living stipend for 24 months, 100% tuition coverage, visa & travel.",
      "Explicitly favors psychology/counseling graduates with practical experience supporting youth.",
      "Verify active EU scholarship call when applications open in October 2027."
    ],
    url: "https://flourishproject.mt/"
  },
  {
    id: "emjm-spot-euro",
    country: "EU Consortium",
    flag: "🇪🇺",
    region: "Wider Europe",
    uni: "Erasmus Mundus: Europubhealth+ & SPOT (incl. Tallinn)",
    title: "Europubhealth+ (Public Health) & SPOT (Social Psychology)",
    duration: "2 years (120 ECTS)",
    deadline: "Early–Late Jan 2028",
    fundingType: "full-stipend",
    waiverAvailable: true,
    lowTuition: false,
    ieltsWaived: true,
    tuitionText: "€1,400/mo Stipend + 100% Tuition",
    focusTag: "Flagship EU Full-Ride Consortia",
    desc: "Two powerhouse Erasmus Mundus options: Europubhealth+ (Europe's premier public health consortium) and SPOT (Social Psychology of Transformation, which includes Tallinn University & Berlin).",
    highlights: [
      "€1,400/month stipend + full tuition + insurance.",
      "SPOT accepts a UoN Medium of Instruction (MOI) letter for C1 English, and requires ≥100 ECTS in psychology + a uni-assist / ZAB evaluation (order in Oct 2027)."
    ],
    url: "https://www.europubhealth.org/"
  },
  {
    id: "ireland-fellows",
    country: "Ireland",
    flag: "🇮🇪",
    region: "Wider Europe",
    uni: "Trinity College Dublin / UCD / Univ. of Galway",
    title: "Ireland Fellows Programme – Africa (MPH / Health Promotion)",
    duration: "1 year (Full-time)",
    deadline: "Stage 1: June – July 2027!",
    fundingType: "full-stipend",
    waiverAvailable: true,
    lowTuition: false,
    ieltsWaived: false,
    tuitionText: "100% Tuition + Flights + Stipend + Housing",
    focusTag: "Earliest Full-Ride Window (Summer '27)",
    desc: "Official Irish Aid fellowship open to Kenyan early-career professionals covering 1-year Master's in Public Health, Global Health, or Health Promotion in an English-speaking EU country.",
    highlights: [
      "EARLIEST DEADLINE: Stage 1 opens June–July 2027 for September 2028 entry!",
      "Covers 100% fees, flights, accommodation, monthly living allowance, and insurance.",
      "Leverages your 2–3 years of cumulative work/NGO experience."
    ],
    url: "https://www.ireland.ie/en/irish-aid/fellowships/ireland-fellows-programme-africa/"
  },
  {
    id: "uk-chevening",
    country: "United Kingdom",
    flag: "🇬🇧",
    region: "Wider Europe",
    uni: "King's College London / UCL / LSHTM",
    title: "Chevening Scholarship — Global or Child & Adolescent Mental Health",
    duration: "1 year (Full-time)",
    deadline: "Aug – Nov 2027",
    fundingType: "full-stipend",
    waiverAvailable: true,
    lowTuition: false,
    ieltsWaived: true,
    tuitionText: "100% Tuition + ~£1,370–£1,690/mo + Flights",
    focusTag: "Unlocked by Your 3,000 Hours!",
    desc: "Because you will have 3,000+ work/NGO/internship hours for Sweden's SI, you automatically beat Chevening's 2,800-hour threshold—unlocking world-#1 youth mental health degrees in London.",
    highlights: [
      "Chevening uses the exact same counting philosophy (full-time, part-time, voluntary/NGO, and internships count toward 2,800 hours).",
      "Fully covers tuition, flights, visa, and a generous London/UK monthly stipend."
    ],
    url: "https://www.chevening.org/scholarship/kenya/"
  },
  {
    id: "de-be-public",
    country: "Germany & Belgium",
    flag: "🇩🇪",
    region: "Wider Europe",
    uni: "Bielefeld / Charité Berlin (DE) & Ghent / KU Leuven (BE)",
    title: "€0-Tuition German Public MPHs & Belgium VLIR-UOS Full Scholarships",
    duration: "2 years (120 ECTS)",
    deadline: "Aug 2027 – Mar 2028",
    fundingType: "low-tuition",
    waiverAvailable: true,
    lowTuition: true,
    ieltsWaived: false,
    tuitionText: "€0 Tuition (Germany) / Full VLIR-UOS (Belgium)",
    focusTag: "Zero-Tuition + Full Scholarship Pair",
    desc: "In Germany, public MPH/International Health degrees outside Baden-Württemberg charge €0 tuition (~€300 semester ticket). In Belgium, Kenya is an official VLIR-UOS priority country for full ICP Connect scholarships.",
    highlights: [
      "Belgium VLIR-UOS (deadline ~Feb 2028): 100% tuition + ~€1,400/mo stipend + flights for Kenyan admits.",
      "Germany Public Unis: €0 tuition, €11,904 blocked account (paid back monthly to you), 140 full / 280 half work days/yr, 18-month post-study visa + DAAD EPOS full scholarships."
    ],
    url: "https://www.vliruos.be/get-funded/study-scholarships"
  }
];

const COUNTRIES = [
  {
    id: "sweden",
    name: "🇸🇪 Sweden",
    sub: "SI Full Stipend OR 100% Waiver",
    headline: "Sweden: Dual Track — Full Stipend + Merit Tuition Waivers",
    summary: "Your #1 Nordic target. With a completed UoN degree (auto-waiving IELTS) and 3,000+ hours, you get two shots: the 100% funded SI Scholarship AND 100% university tuition waivers.",
    metrics: [
      { label: "Tuition Out-of-Pocket", value: "€0 (with SI or 100% Waiver)", note: "Standard non-EU fee is ~€11k–€15k/yr without waiver" },
      { label: "Upfront Visa Bank Proof", value: "€0 (SI) or ~€10,000/yr", note: "SEK 10,584/mo required only if on tuition-only waiver" },
      { label: "Legal Work Limit", value: "Unlimited Hours", note: "Must maintain full-time study pace" },
      { label: "Post-Study Work Visa", value: "12 Months", note: "Job-seeking / business-start residence permit" }
    ],
    tip: "One single SEK 900 (~€78) application on Universityadmissions.se lets you rank 4 programs (e.g., Karolinska Public Health, Jönköping Interventions in Childhood, Stockholm Public Health, Umeå/Gothenburg Public Health)."
  },
  {
    id: "norway",
    name: "🇳🇴 Norway (NTNU)",
    sub: "~€2,300/yr Childhood Studies",
    headline: "Norway (NTNU Trondheim): The ~€2,300/yr Low-Tuition Gem",
    summary: "Most Norwegian degrees cost €16k–€25k/yr, making them impractical—EXCEPT NTNU's MPhil in Childhood Studies, which sits in a special NOK 26,445–27,375/yr (~€2,300/yr) bracket.",
    metrics: [
      { label: "Annual Tuition (NTNU)", value: "~€2,300 / yr", note: "NOK 26,445 – 27,375 + ~€65 Sit semester fee" },
      { label: "UDI Living Deposit", value: "~€14,500 (Refunded!)", note: "NOK 170,368 sent to NTNU & returned to your Norwegian account on arrival" },
      { label: "Legal Work & Wages", value: "20 hrs/wk (~€18/hr)", note: "Full-time work allowed during summer/holidays" },
      { label: "Application Deadline", value: "Dec 1, 2027", note: "Opens Oct 2027 — apply right after Sept UoN grad" }
    ],
    tip: "Because the ~€14,500 living deposit isn't a fee—it becomes your own rent and grocery money inside Norway—NTNU is an extraordinary low-tuition Nordic option if you can assemble that temporary visa deposit."
  },
  {
    id: "estonia",
    name: "🇪🇪 Estonia (Tallinn)",
    sub: "€3,000/yr + Unlimited Work",
    headline: "Estonia (Tallinn University): Lowest Burn + Strongest Tech/Service Jobs",
    summary: "The safest self-funded + work-while-studying anchor in Europe, now supported by the brand-new Embassy of Estonia right in Westlands, Nairobi.",
    metrics: [
      { label: "Annual Tuition (TLU)", value: "€3,000 / yr", note: "Paid €1,500 per semester (or €0 if winning Feb 1 SEMA waiver)" },
      { label: "Dorm & Monthly Burn", value: "€500 – €650 / mo", note: "TLU dorms (dormitorium.ee): €185–€260/mo!" },
      { label: "Upfront Visa Bank Proof", value: "€10,560 (€880 × 12)", note: "Personal or notarized sponsor bank statements" },
      { label: "Work Rights & Stay-Back", value: "Unlimited Hrs + 9 Mos", note: "English jobs at Wise, Bolt, Veriff, support/KYC, hospitality" }
    ],
    tip: "Embassy Update: Contact Estonia's new Nairobi Embassy (19 General Mathenge Dr, Kofisi Kaskazi, Westlands — embassy.nairobi@mfa.ee) in early 2028 to confirm local D-visa biometrics so you don't even have to fly to Cairo."
  },
  {
    id: "denmark",
    name: "🇩🇰 Denmark",
    sub: "State Stipends + 3-Yr Visa",
    headline: "Denmark (Copenhagen & Roskilde): State Scholarships + 3-Year Stay-Back",
    summary: "High wages (~€18–€22/hr), automatic scholarship evaluation at UCPH, a full tuition + DKK 7,800/mo (~€1,045/mo) state stipend option at Roskilde, and Europe's longest post-study visa.",
    metrics: [
      { label: "State Scholarship", value: "100% Waiver + Stipend", note: "RUC offers ~€1,045/mo stipend; UCPH auto-evaluates top admits" },
      { label: "Legal Work & Wages", value: "20 hrs/wk (~€20/hr)", note: "Full-time June–August in Greater Copenhagen" },
      { label: "Post-Study Work Visa", value: "3 Years", note: "Longest job-seeking permit in the Nordics" },
      { label: "Main Deadline", value: "Jan 15, 2028", note: "Requires IELTS/TOEFL unless faculty-exempt" }
    ],
    tip: "At Roskilde University (Social Entrepreneurship & Management), upload a dedicated scholarship motivation letter and CV inside the admission portal to compete for the 100% waiver + DKK 7,800/mo grant."
  },
  {
    id: "finland",
    name: "🇫🇮 Finland",
    sub: "Helsinki 100% Waiver / Turku",
    headline: "Finland: IELTS-Exempt + 2-Year Post-Study Visa",
    summary: "Target University of Helsinki for 100% tuition waivers + English student jobs, and keep Turku's Public Mental Health on radar if co-funded.",
    metrics: [
      { label: "Best Tuition Deal", value: "€0 (Helsinki 100% Waiver)", note: "Tampere/JYU offer 50% (€6k/yr); Turku MPMH is €10k Yr 1" },
      { label: "Migri Bank Proof", value: "€9,600 / yr (€800/mo)", note: "Must be in your account for residence permit" },
      { label: "Work Rights & Stay-Back", value: "30 hrs/wk + 2 Yrs", note: "English student jobs are mainly in Helsinki, scarce in smaller cities" },
      { label: "English Test Rule", value: "IELTS Waived!", note: "Kenyan BA + UoN Medium of Instruction letter accepted" }
    ],
    tip: "Because smaller Finnish cities (Turku, Tampere, Kuopio) have tight job markets for non-Finnish speakers, only accept a partial-fee Finnish offer if your living costs are already comfortably covered."
  },
  {
    id: "germany",
    name: "🇩🇪 Germany",
    sub: "€0 Public Tuition + 18-Mo Visa",
    headline: "Germany: €0 Public University Tuition + DAAD Scholarships",
    summary: "Most German public universities charge zero tuition even for non-EU students—making Germany a powerhouse comparison alongside Tallinn and Trondheim.",
    metrics: [
      { label: "Public Uni Tuition", value: "€0 / year", note: "Only ~€250–€350/sem admin & transit ticket (outside Baden-Württemberg)" },
      { label: "Blocked Account", value: "€11,904 / yr (€992/mo)", note: "Released monthly into your German bank account for rent/food" },
      { label: "Work Rights & Stay-Back", value: "140 Full Days + 18 Mos", note: "Plus DAAD EPOS full scholarships once at 2 yrs work exp" },
      { label: "Deadlines", value: "Aug '27 (DAAD) / Spring '28", note: "Check Bielefeld, Charité Berlin, Hamburg, Bremen MPHs" }
    ],
    tip: "Like Norway's deposit, Germany's €11,904 blocked account is 100% your own living money paid out at €992/month once you arrive—with €0 lost to tuition fees."
  }
];

const DEFAULT_ORGS = [
  { name: "Org 1: Youth Mental Health / Public Health NGO", hrsPerWeek: 18, weeks: 52, stamped: true, leadership: true },
  { name: "Org 2: UoN Counseling Practicum / Clinic Attachment", hrsPerWeek: 35, weeks: 16, stamped: true, leadership: false },
  { name: "Org 3: Post-Exam Public Health / Counseling Role (2027–28)", hrsPerWeek: 40, weeks: 38, stamped: true, leadership: true }
];

const ROADMAP_PHASES = [
  {
    phase: "Phase 1 · Dec 2026 – May 2027",
    title: "Final UoN Semesters & Hour Logging",
    tasks: [
      { id: "t1", text: "Protect final-year UoN GPA—especially in Research Methods, Statistics, and Health Psychology units." },
      { id: "t2", text: "Consolidate internships, clinic work, and NGO volunteering into at most 3 registered organizations that have official rubber stamps." },
      { id: "t3", text: "Step into an explicit Team/Project Lead mandate (e.g., coordinating a youth wellbeing outreach or peer-counseling team) for your SI & Chevening Leadership forms." }
    ]
  },
  {
    phase: "Phase 2 · June – Sept 2027",
    title: "First Full-Ride Call, IELTS & UoN Graduation",
    tasks: [
      { id: "t4", text: "JUNE–JULY 2027: Submit Stage 1 for Ireland Fellows Programme – Africa (earliest Autumn 2028 full scholarship!)." },
      { id: "t5", text: "AUG/SEPT 2027: Sit IELTS Academic in Nairobi (aim for 6.5+ overall, no band below 6.0) to unlock Estonia, Denmark, Norway & EU options." },
      { id: "t6", text: "SEPT 2027: Aim for UoN's September graduation ceremony and collect official transcripts, degree certificate, and Registrar Medium of Instruction (MOI) letter." }
    ]
  },
  {
    phase: "Phase 3 · Oct – Dec 1, 2027",
    title: "Autumn Full-Ride Calls & NTNU Norway",
    tasks: [
      { id: "t7", text: "OCT–NOV 2027: Submit UK Chevening Scholarship application (Global / Child & Adolescent Mental Health) using your 2,800+ hours." },
      { id: "t8", text: "OCT 2027: Request uni-assist Evaluation Report if applying to SPOT Erasmus Mundus (takes 4–6 weeks)." },
      { id: "t9", text: "BY DEC 1, 2027: Apply to NTNU Trondheim's MPhil in Childhood Studies (~€2,300/yr gem) + check EMJM FLOURISH Dec deadline." }
    ]
  },
  {
    phase: "Phase 4 · January 2028",
    title: "Sweden, Denmark, Finland & Erasmus Mundus",
    tasks: [
      { id: "t10", text: "BY JAN 15, 2028: Submit 4 ranked choices on Universityadmissions.se (Karolinska, Jönköping, Stockholm Univ, Umeå/Gothenburg)." },
      { id: "t11", text: "BY JAN 15, 2028: Apply to UCPH Global Health & Roskilde Social Entrepreneurship (with state scholarship motivation letter)." },
      { id: "t12", text: "JAN 2028: Submit Studyinfo.fi (Univ of Helsinki 100% waiver track) + Europubhealth+ & SPOT Erasmus Mundus scholarships." }
    ]
  },
  {
    phase: "Phase 5 · Feb – March 1, 2028",
    title: "SI Full Stipend, Belgium & Tallinn University",
    tasks: [
      { id: "t13", text: "BY FEB 1, 2028: Apply to Tallinn Univ Social Entrepreneurship (to compete for the 100% SOGOLAS tuition waiver)." },
      { id: "t14", text: "MID-FEB 2028: Upload signed & rubber-stamped SI 3,000-Hour + Leadership forms on si.se + Swedish university waiver forms + Belgium VLIR-UOS." },
      { id: "t15", text: "BY MARCH 1, 2028: Submit Tallinn University Well-Being and Health Behaviour MA (€3,000/yr anchor) on DreamApply." }
    ]
  },
  {
    phase: "Phase 6 · April – August 2028",
    title: "Offers, Nairobi Visas & Relocation",
    tasks: [
      { id: "t16", text: "APRIL–MAY 2028: Compare full-stipend offers vs. low-tuition offers (NTNU €2.3k / Tallinn €3k / 100%-waiver Sweden) and accept your best match." },
      { id: "t17", text: "MAY–JUNE 2028: File residence permit / D-visa in Nairobi (check Estonian Embassy in Westlands at embassy.nairobi@mfa.ee or Nordic VFS) with bank/scholarship proof + book student dorms early!" }
    ]
  }
];

// State
let activeRegion = "All";
let activeFunding = "all";
let activeIelts = "all";
let searchQuery = "";
let starredIds = JSON.parse(localStorage.getItem(STORAGE_KEYS.starred) || "[]");
let activeCountryId = "sweden";
let orgsState = JSON.parse(localStorage.getItem(STORAGE_KEYS.hours) || "null") || DEFAULT_ORGS;
let completedTasks = JSON.parse(localStorage.getItem(STORAGE_KEYS.tasks) || "{}");

function initTheme() {
  const saved = localStorage.getItem(STORAGE_KEYS.theme);
  if (saved === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
  }
  updateThemeBtnLabel();
}

function updateThemeBtnLabel() {
  const btn = document.getElementById("themeToggle");
  if (!btn) return;
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  btn.textContent = isDark ? "☀ Light" : "☾ Dark";
}

function renderPrograms() {
  const grid = document.getElementById("programsGrid");
  const countEl = document.getElementById("resultsCount");
  if (!grid) return;

  const filtered = PROGRAMS.filter((p) => {
    if (activeRegion === "Starred" && !starredIds.includes(p.id)) return false;
    if (activeRegion !== "All" && activeRegion !== "Starred" && p.region !== activeRegion) return false;

    if (activeFunding === "full-stipend" && p.fundingType !== "full-stipend") return false;
    if (activeFunding === "low-tuition" && !p.lowTuition) return false;
    if (activeFunding === "waiver" && !p.waiverAvailable) return false;

    if (activeIelts === "waived" && !p.ieltsWaived) return false;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const hay = `${p.country} ${p.uni} ${p.title} ${p.focusTag} ${p.desc}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  countEl.textContent = `Showing ${filtered.length} of ${PROGRAMS.length} programs (${starredIds.length} starred)`;

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="strategy-card" style="grid-column: 1 / -1; text-align:center; padding: 2rem;">
      <h3>No programs match those exact filters</h3>
      <p>Try resetting a filter pill above to see all options across the Nordics, Estonia, and Europe.</p>
    </div>`;
    return;
  }

  grid.innerHTML = filtered
    .map((p) => {
      const isStarred = starredIds.includes(p.id);
      return `
      <article class="program-card ${isStarred ? "starred" : ""}">
        <div>
          <div class="card-top">
            <span class="country-badge">${p.flag} ${p.country} · ${p.duration}</span>
            <button class="star-btn ${isStarred ? "active" : ""}" data-star="${p.id}" aria-label="Bookmark program">
              ${isStarred ? "★ Shortlisted" : "☆ Shortlist"}
            </button>
          </div>
          <div class="program-uni">${p.uni}</div>
          <h3 class="program-title">${p.title}</h3>
          <div class="badge-group">
            <span class="badge badge-pine">${p.focusTag}</span>
            ${p.ieltsWaived ? `<span class="badge badge-blue">IELTS Waived (UoN BA)</span>` : `<span class="badge badge-gold">IELTS / Test Needed</span>`}
          </div>
          <p class="program-desc">${p.desc}</p>
        </div>

        <div>
          <div class="card-stats num">
            <div>
              <span class="stat-label">Cost / Scholarship</span>
              <span class="stat-val">${p.tuitionText}</span>
            </div>
            <div>
              <span class="stat-label">2028 Intake Window</span>
              <span class="stat-val">${p.deadline}</span>
            </div>
          </div>

          <div class="card-details" id="details-${p.id}">
            <ul>
              ${p.highlights.map((h) => `<li>${h}</li>`).join("")}
            </ul>
          </div>

          <div class="card-actions" style="margin-top: 0.75rem;">
            <button class="btn-secondary" data-toggle="${p.id}">Key Rules & Tips ▾</button>
            <a class="btn-link" href="${p.url}" target="_blank" rel="noopener noreferrer">Official Page ↗</a>
          </div>
        </div>
      </article>`;
    })
    .join("");
}

function renderSimulator() {
  const tabsEl = document.getElementById("countryTabs");
  const panelEl = document.getElementById("simPanel");
  if (!tabsEl || !panelEl) return;

  tabsEl.innerHTML = COUNTRIES.map(
    (c) => `
    <button class="country-tab ${c.id === activeCountryId ? "active" : ""}" data-country="${c.id}">
      <div>
        <span class="country-tab-title">${c.name}</span>
        <span class="country-tab-sub">${c.sub}</span>
      </div>
      <span>→</span>
    </button>
  `
  ).join("");

  const current = COUNTRIES.find((c) => c.id === activeCountryId) || COUNTRIES[0];
  panelEl.innerHTML = `
    <h3 style="font-size: 1.35rem; margin-bottom: 0.4rem;">${current.headline}</h3>
    <p style="margin: 0; color: var(--ink-secondary); font-size: 0.94rem;">${current.summary}</p>
    <div class="sim-metrics num">
      ${current.metrics
        .map(
          (m) => `
        <div class="metric-box">
          <span class="label">${m.label}</span>
          <span class="value">${m.value}</span>
          <span class="note">${m.note}</span>
        </div>
      `
        )
        .join("")}
    </div>
    <div class="callout-box">
      <strong>Insider Tip for Joy:</strong> ${current.tip}
    </div>
  `;
}

function renderHoursCalc() {
  const container = document.getElementById("orgRows");
  if (!container) return;

  container.innerHTML = orgsState
    .map((org, idx) => {
      const subtotal = Math.max(0, Math.round((Number(org.hrsPerWeek) || 0) * (Number(org.weeks) || 0)));
      return `
      <div class="org-row">
        <div class="org-row-header num">
          <span>Organization ${idx + 1} (Max 3 Allowed by SI)</span>
          <strong>${subtotal.toLocaleString()} hrs</strong>
        </div>
        <div class="org-inputs">
          <input type="text" data-org-idx="${idx}" data-field="name" value="${org.name.replace(/"/g, "&quot;")}" placeholder="Organization name" aria-label="Organization name" />
          <input type="number" min="0" max="60" data-org-idx="${idx}" data-field="hrsPerWeek" value="${org.hrsPerWeek}" placeholder="Hrs/wk" aria-label="Hours per week" />
          <input type="number" min="0" max="260" data-org-idx="${idx}" data-field="weeks" value="${org.weeks}" placeholder="Weeks" aria-label="Total weeks" />
        </div>
        <div class="org-checks">
          <label>
            <input type="checkbox" data-org-idx="${idx}" data-field="stamped" ${org.stamped ? "checked" : ""} />
            Has official org rubber stamp
          </label>
          <label>
            <input type="checkbox" data-org-idx="${idx}" data-field="leadership" ${org.leadership ? "checked" : ""} />
            Includes team / project leadership
          </label>
        </div>
      </div>
    `;
    })
    .join("");

  updateHoursSummary();
}

function updateHoursSummary() {
  const total = orgsState.reduce(
    (sum, o) => sum + Math.max(0, Math.round((Number(o.hrsPerWeek) || 0) * (Number(o.weeks) || 0))),
    0
  );
  const allStamped = orgsState.every((o) => (Number(o.hrsPerWeek) * Number(o.weeks) === 0 ? true : o.stamped));
  const hasLeadership = orgsState.some((o) => o.leadership && Number(o.hrsPerWeek) * Number(o.weeks) > 0);

  const totalEl = document.getElementById("totalHoursText");
  const fillEl = document.getElementById("hoursMeterFill");
  const pillsEl = document.getElementById("unlockPills");
  if (!totalEl || !fillEl || !pillsEl) return;

  const pct = Math.min(100, Math.round((total / 3200) * 100));
  fillEl.style.width = `${pct}%`;
  totalEl.textContent = `${total.toLocaleString()} cumulative hours`;

  const siReady = total >= 3000 && allStamped && hasLeadership;
  const chevReady = total >= 2800;

  pillsEl.innerHTML = `
    <span class="unlock-pill ${chevReady ? "unlocked" : ""}">
      ${chevReady ? "✓" : "○"} UK Chevening (≥2,800 hrs)
    </span>
    <span class="unlock-pill ${total >= 3000 ? "unlocked" : ""}">
      ${total >= 3000 ? "✓" : "○"} Sweden SI Hours (≥3,000 hrs)
    </span>
    <span class="unlock-pill ${hasLeadership ? "unlocked" : ""}">
      ${hasLeadership ? "✓" : "○"} Leadership Mandate
    </span>
    <span class="unlock-pill ${allStamped ? "unlocked" : ""}">
      ${allStamped ? "✓" : "○"} Official Rubber Stamps (${siReady ? "SI Ready!" : "Check"})
    </span>
  `;
}

function renderRoadmap() {
  const listEl = document.getElementById("roadmapList");
  const statusEl = document.getElementById("roadmapStatus");
  if (!listEl || !statusEl) return;

  let totalCount = 0;
  let doneCount = 0;

  listEl.innerHTML = ROADMAP_PHASES.map((phase) => {
    const tasksHtml = phase.tasks
      .map((t) => {
        totalCount++;
        const isDone = Boolean(completedTasks[t.id]);
        if (isDone) doneCount++;
        return `
        <label class="task-item ${isDone ? "done" : ""}">
          <input type="checkbox" data-task="${t.id}" ${isDone ? "checked" : ""} />
          <span>${t.text}</span>
        </label>
      `;
      })
      .join("");

    return `
      <div class="phase-card">
        <span class="phase-date">${phase.phase}</span>
        <h3>${phase.title}</h3>
        <div>${tasksHtml}</div>
      </div>
    `;
  }).join("");

  statusEl.textContent = `${doneCount} of ${totalCount} milestones checked off (saved automatically in your browser)`;
}

function attachEvents() {
  // Theme toggle
  document.getElementById("themeToggle")?.addEventListener("click", () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    if (isDark) {
      document.documentElement.removeAttribute("data-theme");
      localStorage.setItem(STORAGE_KEYS.theme, "light");
    } else {
      document.documentElement.setAttribute("data-theme", "dark");
      localStorage.setItem(STORAGE_KEYS.theme, "dark");
    }
    updateThemeBtnLabel();
  });

  // Share / Copy URL
  document.getElementById("shareBtn")?.addEventListener("click", async () => {
    const shareData = {
      title: "Joy's European Master's Playbook (Autumn 2028)",
      text: "Tailored Master's roadmap for Public Health & Youth/Wellbeing Interventions across the Nordics, Estonia & Europe.",
      url: window.location.href
    };
    if (navigator.share && window.location.protocol.startsWith("http")) {
      try {
        await navigator.share(shareData);
        return;
      } catch (_) {}
    }
    try {
      await navigator.clipboard.writeText(window.location.href);
      const btn = document.getElementById("shareBtn");
      const prev = btn.textContent;
      btn.textContent = "✓ Link Copied";
      setTimeout(() => (btn.textContent = prev), 1800);
    } catch (_) {
      window.print();
    }
  });

  document.getElementById("printBtn")?.addEventListener("click", () => window.print());

  // Region filter chips
  document.getElementById("regionFilters")?.addEventListener("click", (e) => {
    const chip = e.target.closest("[data-region]");
    if (!chip) return;
    activeRegion = chip.dataset.region;
    document.querySelectorAll("[data-region]").forEach((el) => el.classList.toggle("active", el === chip));
    renderPrograms();
  });

  // Funding filter chips
  document.getElementById("fundingFilters")?.addEventListener("click", (e) => {
    const chip = e.target.closest("[data-funding]");
    if (!chip) return;
    activeFunding = chip.dataset.funding;
    document.querySelectorAll("[data-funding]").forEach((el) => el.classList.toggle("active", el === chip));
    renderPrograms();
  });

  // IELTS filter chips
  document.getElementById("ieltsFilters")?.addEventListener("click", (e) => {
    const chip = e.target.closest("[data-ielts]");
    if (!chip) return;
    activeIelts = chip.dataset.ielts;
    document.querySelectorAll("[data-ielts]").forEach((el) => el.classList.toggle("active", el === chip));
    renderPrograms();
  });

  // Search input
  document.getElementById("programSearch")?.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderPrograms();
  });

  // Program card interactions (star & details toggle)
  document.getElementById("programsGrid")?.addEventListener("click", (e) => {
    const starBtn = e.target.closest("[data-star]");
    if (starBtn) {
      const id = starBtn.dataset.star;
      if (starredIds.includes(id)) {
        starredIds = starredIds.filter((x) => x !== id);
      } else {
        starredIds.push(id);
      }
      localStorage.setItem(STORAGE_KEYS.starred, JSON.stringify(starredIds));
      renderPrograms();
      return;
    }

    const toggleBtn = e.target.closest("[data-toggle]");
    if (toggleBtn) {
      const id = toggleBtn.dataset.toggle;
      const details = document.getElementById(`details-${id}`);
      if (details) {
        const isOpen = details.classList.toggle("open");
        toggleBtn.textContent = isOpen ? "Hide Rules ▴" : "Key Rules & Tips ▾";
      }
    }
  });

  // Country simulator tabs
  document.getElementById("countryTabs")?.addEventListener("click", (e) => {
    const tab = e.target.closest("[data-country]");
    if (!tab) return;
    activeCountryId = tab.dataset.country;
    renderSimulator();
  });

  // Hours calculator inputs
  document.getElementById("orgRows")?.addEventListener("input", (e) => {
    const idx = Number(e.target.dataset.orgIdx);
    const field = e.target.dataset.field;
    if (Number.isNaN(idx) || !field) return;

    if (e.target.type === "checkbox") {
      orgsState[idx][field] = e.target.checked;
    } else {
      orgsState[idx][field] = e.target.value;
    }
    localStorage.setItem(STORAGE_KEYS.hours, JSON.stringify(orgsState));

    if (field === "hrsPerWeek" || field === "weeks") {
      const headerStrong = e.target.closest(".org-row")?.querySelector(".org-row-header strong");
      if (headerStrong) {
        const sub = Math.max(
          0,
          Math.round((Number(orgsState[idx].hrsPerWeek) || 0) * (Number(orgsState[idx].weeks) || 0))
        );
        headerStrong.textContent = `${sub.toLocaleString()} hrs`;
      }
    }
    updateHoursSummary();
  });

  // Roadmap checkboxes
  document.getElementById("roadmapList")?.addEventListener("change", (e) => {
    const taskId = e.target.dataset.task;
    if (!taskId) return;
    completedTasks[taskId] = e.target.checked;
    localStorage.setItem(STORAGE_KEYS.tasks, JSON.stringify(completedTasks));
    renderRoadmap();
  });

  document.getElementById("resetChecklist")?.addEventListener("click", () => {
    completedTasks = {};
    localStorage.setItem(STORAGE_KEYS.tasks, JSON.stringify(completedTasks));
    renderRoadmap();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  renderPrograms();
  renderSimulator();
  renderHoursCalc();
  renderRoadmap();
  attachEvents();
});
