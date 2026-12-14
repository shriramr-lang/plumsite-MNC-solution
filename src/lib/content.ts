// Every word on the page. One source for the HTML page, its Markdown edition
// (index.md), llms.txt and the JSON-LD, so they never drift.
//
// Copy comes from the MNC page rewrite doc. Plum numbers come only from the
// Approved numbers sheet. Anything not yet confirmed goes through tbc(): it
// shows highlighted on the page and carries a [PLACEHOLDER] marker, so
// `npm run check` fails until it is confirmed and the tbc() call removed.
//
// Strings may carry <em> (italic, kept to four headlines: hero, cost, brokers, run-from-anywhere), <strong> and <br>.

/** Mark text that must be confirmed before launch. */
const tbc = (s: string) => `<mark class="tbc" data-todo="[PLACEHOLDER to confirm]">${s}</mark>`;

const REPORT = 'The Standard of Employee Benefits 2026-27';
const REPORT_URL = 'https://www.plumhq.com/standard-of-employee-benefits';

export const PAGE = {
  title: 'Group Health Insurance in India for Global Companies | Plum',
  description:
    'Plum is a group health insurance broker for global companies with employees in India. Benchmark your India subsidiary’s benefits and manage cover from HQ.',
  ogTitle: 'Give your India team health benefits your head office would envy',
  ogAlt: 'Plum: Group health insurance in India for global companies, with an illustration of a team shaking hands.',
  datePublished: '2026-12-08',
  dateModified: '2026-12-14',
  crumb: 'India benefits for global companies',
  /** Concise service definition for llms.txt and index.md. */
  definition:
    'Plum is an IRDAI-registered direct broker (Life and General), No. 897, for global companies with employees in India. Plum designs the health plan, arranges it with one of 15+ insurers and runs it all year: enrolment, claims and everyday healthcare such as telehealth, mental health support and health checkups.',
};

export const HERO = {
  /** The page's only <h1>. */
  headline: 'Give your India team health benefits <em>your head office would envy.</em>',
  lede: [
    'Plum is a group health insurance broker for global companies with employees in India. We benchmark, place and run health benefits for multinational subsidiaries, with local claims support and a dashboard your global HQ can use.',
  ],
  cta: 'Benchmark your India plan',
  secondary: { label: "Read your country's guide", href: 'https://www.plumhq.com/india-benefits-stack' },
  image: {
    src: 'img/hero-team-handshake-1200.webp',
    srcset: 'img/hero-team-handshake-600.webp 600w, img/hero-team-handshake-1200.webp 1200w',
    width: 1200,
    height: 1020,
    alt: 'Illustration of an India HR team shaking hands with a Plum partner across a desk in a sunlit office.',
  },
};

export const PROOF = {
  heading: 'Trusted by 750+ global companies in India',
  stats: [
    { n: '6,000+', label: 'companies covered in India' },
    { n: '750+', label: 'global companies' },
    { n: '1 million', label: 'lives covered' },
  ],
  shift: {
    n: '150%',
    text: 'more conversations between global companies and India-based benefits partners than three years ago.',
    source: 'Source: <a href="https://gcc.economictimes.indiatimes.com/news/industry-trends/gccs-spend-nearly-3-times-more-than-local-indian-businesses-on-employee-health-benefits/134535693">The Economic Times</a>',
  },
  logos: [
    { file: 'atlassian', name: 'Atlassian', h: 15.6 },
    { file: 'wework', name: 'WeWork', h: 20.4 },
    { file: 'twilio', name: 'Twilio', h: 24.1 },
    { file: 'hubspot', name: 'HubSpot', h: 23.5 },
    { file: 'notion', name: 'Notion', h: 26.4 },
    { file: 'gitlab', name: 'GitLab', h: 20.5 },
    { file: 'rippling', name: 'Rippling', h: 16.6 },
    { file: 'wise', name: 'Wise', h: 21.0 },
  ],
};

export const ADVANTAGE = {
  id: 'india-advantage',
  guide: { label: 'Read the India benefits guide for US-headquartered companies', href: 'https://www.plumhq.com/india-benefits-stack/united-states' },
  heading: 'India can be your best-covered office, for <em>about 2% of payroll.</em>',
  lede: 'Dollar for dollar, a good India plan is the most comprehensive cover your company offers anywhere, at a fraction of what you spend in the USA, Europe or the rest of Asia.',
  currency: 'All amounts are in US dollars (USD).',
  // The details table shows India beside one country picked from this menu (app.js).
  detail: {
    pick: 'Compare India with',
    region: 'India and one other country compared, benefit by benefit',
  },
  corner: 'A strong plan in each country',
  columns: ['India', 'USA', 'UK', 'Germany', 'France', 'Singapore', 'Japan', 'China', 'UAE'],
  rows: [
    { label: "Employer's cost to cover a family, share of pay", cells: ['About 2%', '15 to 20%', '7 to 10%', '11 to 12%', '17 to 19%', '8 to 9%', '5 to 7%', '13 to 20%', '4 to 9%'] },
    { label: 'Parents', cells: ['Covered: 2 parents or 2 in-laws', 'Not covered', 'Not covered', 'Not covered', 'Not covered; some plans add them', 'Not covered', 'Covered if their income is under $11,200', 'Not covered; some plans add them', 'Not covered'] },
    { label: 'Pre-existing conditions', cells: ['Covered from day 1', 'Covered from day 1', 'Covered for large groups; chronic care not covered', 'Covered from day 1', 'Covered from day 1', 'Covered for 25+ staff; otherwise after 12 months', 'Covered from day 1', 'Covered from day 1', 'Covered; up to 6 months’ wait on a first policy'] },
    { label: 'Maternity', cells: ['Delivery: plan covers $1,100 to $1,600 in private hospitals, from day 1<br>IVF: covered, in that limit', 'Delivery: plan covers it; the family pays about $2,700<br>IVF: covered, up to $25,000', "Delivery: NHS covers it; private ones ($9,800+) not covered<br>IVF: not covered; NHS usually covers 1 cycle", "Delivery: state covers it; private room ($130 a day) not covered<br>IVF: 50% covered, 3 tries, if married", "Delivery: state covers it, private clinics too; plan covers doctors' extra fees<br>IVF: 4 tries covered, under 43", 'Delivery: if added, plan covers $2,300 to $4,600 of a $9,700+ bill<br>IVF: not covered; state helps citizens', 'Delivery: plan covers $3,100; the family pays about $120, $920 in Tokyo<br>IVF: plan covers 70%, up to 6 tries', 'Delivery: state covers it at approved hospitals<br>IVF: core steps covered, up to 3 tries', 'Delivery: plan covers $2,700 to $5,000; copay 10%<br>IVF: not covered, except on premium plans'] },
    { label: 'Hospital stays', cells: ['Deductible $0, copay 0%, private room covered', 'Deductible $1,800, copay 20% up to $4,300 a year in network, shared room covered, private room not covered', 'Deductible $0 or $130, copay 0%, private room covered', 'Deductible $0, copay $16 a day up to $460 a year, shared room covered, private room not covered', 'Deductible $0, copay $0 (the plan covers the $25 daily fee), shared room covered, private room partly covered', 'Deductible $0, copay 0%, private room covered', 'Deductible $0, copay 30% up to $530 a month or $3,300 a year, shared room covered, private room not covered', 'Deductible $220, copay 15% (20% above $100,000)', 'Deductible $0, copay 0% in network'] },
    { label: 'Primary healthcare', cells: ['Copay $0 online; clinic visits covered under an OPD cover', 'Copay $27 for a GP, $46 for a specialist', 'Copay $0 online; specialists covered up to $1,300 or unlimited', 'Copay $0; specialists take 42 days on average', 'Copay $2 a visit; specialists take 3 to 5 weeks', 'Copay $0 to $8 a visit at partner clinics', 'Copay 30%, about $5 a visit', 'Deductible $70 a year, then copay 20 to 30%', 'Copay 20% a visit, at most $14 to $27'] },
    { label: 'Mental health', cells: ['Hospital care and therapy covered', 'Covered; same copay as other visits', 'Private therapy and hospital care covered, within limits', 'Copay $0; therapy starts after about 20 weeks', '12 therapy sessions a year ($54 each) covered in full', 'Hospital care covered; therapy not covered beyond a helpline', 'Covered; copay 30%, or 10% for ongoing care', 'Hospital care covered; therapy not covered beyond a helpline', 'Covered up to $950 to $10,000 a year'] },
    { label: 'Progressive benefits', cells: ['Same-sex and live-in partners, gender affirmation, autism and cancer covered', 'Unmarried partners, gender surgery, autism therapy and cancer covered', 'Unmarried partners and cancer covered; gender and autism care not covered', 'Spouses only; gender surgery covered after review; welfare covers autism; cancer covered', 'Partners if the plan adds them; gender care and cancer covered; autism partly covered', 'Legal spouse only; gender surgery, autism and HIV not covered; cancer drugs covered if listed', 'No same-sex partners; gender surgery not covered; autism partly covered; cancer covered', 'Legal spouse only; gender care not covered; local children get autism aid; cancer 85% covered', 'Legal spouse only; gender surgery, autism and HIV not covered; cancer covered within the limit'] },
    { label: 'Annual health check', cells: ['Covered every year', 'Covered every year', 'Not covered; some employers add it', 'Covered every 3 years from age 35', 'Covered at 4 set ages', 'Covered by most employers', 'Covered every year by the employer, by law', 'Covered by most employers', 'Covered up to $500 to $1,000 on better plans'] },
    { label: 'Dental', cells: ['Covered for accidents only; the employee pays for routine care', 'Separate plan covers up to $1,500 a year', 'Cash plan covers up to $330 to $520 a year', 'Checkups covered in full; crowns 50 to 65% covered', 'Standard crowns covered in full', 'Covered if the plan adds it, up to $150 to $770 a year', 'Plan covers 70%; the employee pays for implants and braces', 'Plan covers basic treatment only', 'Plan covers up to $140 to $250 a year'] },
    { label: 'Eye care', cells: ['Plan covers cataract and LASIK; the employee pays for glasses', 'Separate plan covers a yearly eye test and $150 for glasses', "Plan covers up to $260 for glasses; screen users' eye tests covered", 'State covers no adult glasses; company plans cover about $200', 'Basic glasses covered in full every 2 years', 'Not covered; the employee pays', 'Plan covers 70% of eye tests; the employee pays for glasses', 'Plan covers eye disease; the employee pays for glasses', 'Covered if the plan adds it, up to $250 to $500 for glasses'] },
  ],
  source: `India: the best plans at global companies on Plum. Other countries: a strong employer plan at a mid-size or large company, December 2026; China is Shanghai and the UAE is Dubai. Employer's cost is what an employer pays a year to cover an employee, spouse and children, as a share of median full-time pay: compulsory health and long-term care insurance plus company plans. China's is an estimate from insurer rate tables, against Shanghai's average pay of CNY 150,924. Pensions, savings schemes such as Singapore's CPF and general taxes are left out; UK and Singapore plans sit on top of the NHS and MediShield Life. The USA's 15 to 20% is family cover at about $104,000 to $139,000 a year in pay; at median pay it is about 33%, and averaged over all US workers, including those without family cover, about 7%. In the UK, Germany and France, state care is free but slow: NHS England's waiting list was 7.4 million in September 2026, with a median wait of 12 weeks, and UK cells show the company plan, which uses private hospitals. Deductibles (what the employee pays before the plan starts paying) and copays (the employee's share of each bill) are out of pocket, per person; covered in full means the employee pays nothing. The USA's hospital cap is the average yearly maximum at large firms, in network (the legal cap is $12,000 in 2027); many large Japanese employers' funds cap copays at $120 to $160 a month. France is before the general reduction on salaries under €65,600, worth about 3 to 4 points at median pay. German hospital and dental figures apply from January 2027. Covered means a strong plan includes it: in the USA, a benefit offered by more than about 30% of employers with 500+ staff (Mercer) counts as covered, and IVF's $25,000 is the median lifetime maximum; Singapore's 75% is for couples who are both citizens, at public clinics; Japan's 6 tries are per child for women who start under 40, and China's 3 are per hospital. Progressive benefits: partners means adding a same-sex or unmarried partner to family cover; India's progressive covers (autism, gender affirmation and others) are in most global companies' plans on Plum; Singapore's cancer line is MediShield Life's, and group plans vary. India's maternity limits are top-quartile plans, FY26. Costs in US dollars at £1 to $1.30, €1 to $1.08, S$1 to $0.77, $1 to ¥161, $1 to CNY 6.71 and $1 to AED 3.67. Sources: India, Plum, <a href="${REPORT_URL}">${REPORT}</a> and Benefits Beyond Borders 2025. USA, KFF Employer Health Benefits Survey 2026, Mercer, HealthCare.gov, US Bureau of Labor Statistics, CMS, Peterson-KFF Health System Tracker, NADP and EyeMed. UK, ONS, NHS England, LaingBuisson, Broadstone, AXA Health, Bupa, WPA, Westfield Health, Health Shield, Which?, NICE, Progress Educational Trust, National Autistic Society and the Health and Safety Executive. Germany, Federal Ministry of Health, Bundestag, BPtK, G-BA, Destatis, AOK, TK, Funk, Allianz, Hallesche, ARAG and HanseMerkur. France, service-public.fr, sante.fr, ameli.fr, HAS, URSSAF, DREES, HCAAM, INSEE, Bessé and Fondation Jean-Jaurès. Singapore, Ministry of Manpower, Ministry of Health, ECDA and plan guides from Income, HSBC Life, AIA, Singlife and MSIG. Japan, Ministry of Health, Labour and Welfare, Kyokai Kenpo, Kenporen and Japan Pension Service. China, Shanghai Medical Security Bureau, CPIC, Generali China, Aon and Teamed. UAE, Dubai Health Authority, u.ae, Allianz Care, yallacompare and Michael Page.`,
};

export const OFFER = {
  id: 'benchmarks',
  heading: 'What benefits do global companies offer employees in India?',
  lede: "Group health insurance for employees and their families is the starting point. The benchmarks below show top-quartile plans for three types of India offices, including global capability centres (GCCs).",
  image: {
    src: 'img/hubs-city-800.webp',
    srcset: 'img/hubs-city-400.webp 400w, img/hubs-city-800.webp 800w',
    width: 800,
    height: 759,
    alt: 'Illustration of an Indian city skyline at sunset, with a tree in the foreground.',
  },
  planLabel: 'Top-quartile plan',
  currency: 'Dollar amounts are US dollars (USD), converted at ₹93 to the dollar and rounded.',
  hubs: [
    {
      title: 'Engineering and R&amp;D centres',
      why: 'Set up to build products and run R&amp;D for the global business. They compete hard for engineers, so they run the best plans in India.',
      rows: ['Sum insured of $10,800 to $21,500 (₹10,00,000 to ₹20,00,000) per family', 'Spouse, children and parents covered', 'Maternity cover of $1,600 (₹1,50,000)', 'Life and accident cover of 3 to 5 times annual salary', 'Doctor and specialist consultations', 'Health checkups', 'Mental health support', 'Dental and eye care'],
    },
    {
      title: 'IT and business operations centres',
      why: 'Set up to run technology, business processes and shared services for the group. Plans aim to match or slightly beat Indian IT, outsourcing and consulting firms.',
      rows: ['Sum insured of $8,100 to $10,800 (₹7,50,000 to ₹10,00,000) per family', 'Spouse, children and parents covered', 'Maternity cover of $1,100 (₹1,00,000)', 'Life cover of 1 to 2 times annual salary, accident cover of 3 to 5 times', 'Doctor and specialist consultations', 'Health checkups', 'Mental health support'],
    },
    {
      title: 'Strategic and transformation hubs',
      why: "Set up to grow the business, with leaders across functions and its own P&amp;L. Plans follow head office's, with complete cover: life, accident and the whole family.",
      rows: ['Sum insured of $10,800 to $16,100 (₹10,00,000 to ₹15,00,000) per family', 'Spouse, children and parents covered', 'Maternity cover of $1,600 (₹1,50,000)', 'Life and accident cover of 3 to 5 times annual salary', 'Doctor and specialist consultations', 'Health checkups', 'Mental health support', 'Dental and eye care'],
    },
  ],
  source: `Top-quartile plans, FY26: every benefit offered by at least a quarter of each group, at the level the top quarter reach. Sum insured runs from the 75th to the 90th percentile of each group. Based on 136 engineering and R&amp;D centres, 147 IT and business operations centres and 23 strategic hubs (a small group, so read it as directional). Dollars at ₹93 to the US dollar (December 2026), rounded. Source: Plum, <a href="${REPORT_URL}">${REPORT}</a>, benchmarks 2.3.5.`,
  matrix: {
    heading: 'In four years, global companies went from insurance alone to holistic healthcare plans.',
    body: 'In FY23, 73% of global companies offered their India teams strong insurance and little else. Only 7% also offered online doctors, health checks, therapy and outpatient visits. By FY26, 44% offered both, more than the 39% still offering insurance alone.',
    xLabel: 'Insurance depth',
    yLabel: 'Healthcare breadth',
    years: ['FY23', 'FY24', 'FY25', 'FY26'],
    cells: [
      { name: 'Wellness-forward', read: 'Healthcare without deep insurance', about: 'Everyday care on top of thinner hospital cover, such as lower limits or co-payments.', shares: [1, 5, 8, 9] },
      { name: 'Holistic leaders', read: 'Deep insurance and everyday healthcare', about: 'Deep insurance plus everyday care such as online doctors, health checks and therapy. Employees use the plan all year, not only in hospital.', shares: [7, 18, 27, 44], lead: true },
      { name: 'Starters', read: 'Thin on both', about: 'Basic hospital cover and little else. The group is shrinking as companies add to both.', shares: [18, 10, 11, 7] },
      { name: 'Insurance-strong', read: 'Deep insurance, little healthcare', about: 'Deep hospital cover, often with parents and maternity, but little else. Employees pay for everyday care themselves.', shares: [73, 67, 54, 39] },
    ],
    source: `Share of global companies on Plum in each group. Companies per year: 67 in FY23, 125 in FY24, 256 in FY25, 539 in FY26. Plum scores each plan out of 100 on insurance depth (cover amount, family and parents, maternity, co-payments, life and accident cover) and on everyday healthcare (telehealth, health checks, mental health, outpatient cover). Deep insurance means an insurance score of 55 or more; everyday healthcare means a healthcare score of 35 or more. Source: Plum, ${REPORT}.`,
  },
  cta: 'See where your plan sits',
};

/** Images still to generate. Each renders as a dashed box holding its
 *  Midjourney prompt until the file is saved in public/img/ and `ready` is set. */
const STYLE =
  'painterly digital illustration, visible brush texture, warm late-afternoon light, violet lavender and magenta shadows, coral peach and pink highlights, a little teal in clothing, coral rim light from the side, background dissolving into soft violet, unposed natural expressions, no text, no logos, no readable screens';
const mj = (scene: string, ar: string) => `${scene}, ${STYLE} --ar ${ar} --sref [existing Plum illustrations] --style raw`;

export const IMAGES = {
  brokers: {
    file: 'img/broker-late-call.webp', ar: '4:5', ready: true, width: 1000, height: 1250,
    alt: 'Illustration of an India HR lead on a late-night video call at her desk.',
    prompt: mj('An Indian HR lead in her thirties on a late-night video call at her desk, laptop glow on her face, a dark Bengaluru window with city lights behind her, a cup of tea beside the laptop, tired but composed', '4:5'),
  },
  hq: {
    file: 'img/hq-morning.webp', ar: '4:3', ready: true, width: 1200, height: 900,
    alt: 'Illustration of a benefits lead at head office reviewing the India plan on a laptop in the morning.',
    prompt: mj('A benefits lead in a bright European office in the morning, reading a laptop whose screen is turned away from the viewer, a coffee cup and a notebook on the desk, calm and unhurried, tall window with soft daylight', '4:3'),
  },
  switching: {
    file: 'img/switching-handover.webp', ar: '4:5', ready: true, width: 1000, height: 1250,
    alt: 'Illustration of a broker handover meeting in an Indian office, with the HR lead taking notes.',
    prompt: mj('Two professionals handing a folder across a wooden desk in a sunlit Indian office, an HR lead seated beside them taking notes, plants and a window in the background, a relaxed working moment', '4:5'),
  },
};

export const BROKERS = {
  id: 'global-brokers',
  heading: 'Your global broker knows how to quote. Your India team needs someone who can <em>deliver.</em>',
  lede: 'Procurement prefers one contract for every country, so most global companies hand India to their global broker. There, India is one country among dozens, which leaves the India team with four problems.',
  points: [
    { title: 'A plan built without India in mind', body: "Global consultants set the India plan with head office and rarely know who you're hiring against. Renewals copy last year's, so employees find the gaps only when they claim." },
    { title: 'Admin that needs a full-time person in India', body: "Insurer deposits, dependant approvals and policy changes are steps most countries don't have. Run by email, often from abroad, they eat HR's time and leave people waiting for cover." },
    { title: 'Claims handled from a distance', body: "Claims go through the global broker's India office, where no one owns your employee's case. So employees turn to HR, often abroad, who ends up chasing the hospital and broker at 4am." },
    { title: 'Disjointed, siloed healthcare experience', body: 'Checkups, online doctors and counselling come from three vendors, with three logins. Employees forget what they have, and no one knows if it works.' },
  ],
  quote: {
    /** A paraphrase, not his words, so it renders without quotation marks. Verbatim, from the
     *  interview: "the global brokers, they will generally provide a good service for large clients
     *  because ... that's where most of the money is coming from ... if you have a multinational
     *  company that has a small presence in India, the large ones won't care about that ... They know
     *  they won't lose a client in India even if they give a bad service because it's a global brand." */
    text: "Global brokers give their best service to their biggest clients, because that's where the money is. A small team in India is not a priority. The broker knows the company won't move its global business over poor service in one country.",
    paraphrase: true,
    name: 'Miguel Santos',
    role: 'Global Benefits Practice Director, HUB International',
    who: 'Miguel Santos, Global Benefits Practice Director, HUB International',
  },
  split: {
    title: 'You do not have to move your global broker',
    body: "Your India policy is issued in India, to your Indian company. Plum can look after it while your global broker keeps every other country. Moving India changes nothing anywhere else. The only side effect: you'll wish we covered your other countries too.",
  },
};

export const RUNS = {
  id: 'hq',
  heading: 'Run your India plan <em>from anywhere.</em>',
  blocks: [
    { title: 'Compared with companies like yours', body: 'We compare your plan with 750+ policies from global companies whose India offices have the same mandate, a similar headcount and the same city.' },
    { title: 'Admin done for you', body: 'Add and remove people from one dashboard, or straight from Workday, Oracle, BambooHR, Darwinbox and 30+ other HR systems. Plum sends each change to the insurer and warns you before the deposit runs low. A dedicated care manager looks after your account, from onboarding to renewal.' },
    { title: 'Claims worked in India', body: "Plum's own claims team works each claim with the employee and the hospital, and takes up the ones an insurer rejects. Cashless approval takes 47 minutes (the industry takes 90), and refunds arrive in 1.5 days (the industry takes 12)." },
    { title: 'Care on the same app', body: 'Online doctors, health checks, therapy and outpatient cover sit in the same app as the insurance.' },
  ],
  cta: 'Benchmark your India plan',
};

export const BUY = {
  id: 'coverage',
  heading: 'Insurance and healthcare, from one partner.',
  lede: "Plum arranges group health, term life and accident insurance for employees in India, with healthcare on the same platform. Insurers include ICICI Lombard, Niva Bupa, Care Health, Tata AIG, Bajaj Allianz and SBI General.",
  items: [
    { title: 'Group health insurance', body: 'Cover for employees, spouses, children and parents or in-laws, cashless at network hospitals across India.', href: 'https://www.plumhq.com/buy-group-health-insurance', link: 'Group health' },
    { title: 'Group term life', body: 'Life cover set as a multiple of each employee\'s salary, with add-ons by grade such as critical illness cover. Plum handles claims with the insurer.', href: 'https://www.plumhq.com/buy-group-term-life-insurance', link: 'Group term life' },
    { title: 'Group personal accident', body: 'Covers accidental death and disability, at work or anywhere else, and can extend to physiotherapy and counselling.', href: 'https://www.plumhq.com/buy-group-personal-accident-insurance', link: 'Group accident' },
    { title: 'Top-up cover', body: 'Employees can buy extra cover on top of the company plan, for themselves or their parents, with no extra work for HR.', href: 'https://www.plumhq.com/get-quote', link: 'Ask about top-ups', cta: 'coverage-topup' },
    { title: 'Telehealth', body: 'Video consultations across 23+ specialities, in 8+ languages, 24/7, for employees and their families.', href: 'https://www.plumhq.com/telehealth', link: 'Telehealth' },
    { title: 'Mental health', body: 'Employees are matched to a therapist from the first session, with a psychiatrist, a doctor and a mental-health checkup.', href: 'https://www.plumhq.com/mindcare', link: 'MindCare' },
    { title: 'Health checkups', body: "Early detection of health risks, while they're cheaper to treat, with a doctor's follow-up so employees act on the results.", href: 'https://www.plumhq.com/health-checkups', link: 'Health checkups' },
  ],
};

export const CLAIMS = {
  id: 'claims',
  heading: 'Proactive support in the hospital, and care to prevent admissions.',
  lede: "Plum's own claims team deals with the hospital and the insurer, and a person answers the helpline 24/7, so the family can stay at the bedside. Doctors, checkups and therapy on the same app help catch problems early.",
  expLabel: 'Claims experience',
  impactLabel: 'Health impact',
  image: {
    src: 'img/claims-discharge-1600.webp',
    srcset: 'img/claims-discharge-800.webp 800w, img/claims-discharge-1600.webp 1600w',
    width: 1600,
    height: 720,
    alt: 'Illustration of a smiling employee sitting up in a hospital ward, ready for discharge.',
  },
  stats: [
    { n: '47 min', label: 'to approve a cashless claim, against 90 minutes across the industry' },
    { n: '1.5 days', label: 'to pay back a reimbursement claim, against 12 days across the industry' },
    { n: '91%', label: 'of claims settled on time, against 78% across the industry' },
    { n: '79', label: 'Net Promoter Score from employees after a claim' },
    { n: '₹10 crore', label: 'won back last year on claims an insurer rejected, with the full amount paid in 60% of the cases Plum took up' },
  ],
  impact: [
    { n: '₹10,000', label: 'saved per employee through preventive care' },
    { n: '61%', label: 'of employees who take a company-sponsored health checkup are having their first one ever' },
    { n: '13%', label: 'fewer claims for long-term illness at companies that offer online doctors and health checks, compared with similar companies that offer neither' },
    { n: '63%', label: "of online doctor visits are for an employee's family" },
  ],
  note: `Claims experience: times are medians. Plum figures for 2026; industry figures as published in Plum's Series B announcement, March 2026. Rejected claims: Plum, last 12 months.`,
  impactNote: `Health impact: Plum, ${REPORT}. Chronic claim rate from 454 matched company pairs, FY24 to FY26.`,
};

export const STORY = {
  quote: {
    /** Her words. The quote mark in the layout stands in for quotation marks. */
    text: 'The difference is dramatic. We’ve seen reimbursement claims that have been stuck for over six months, and now with Plum, everything is settled within a week. With cashless, discharge is sometimes possible within 20 minutes. It’s unheard of.',
    name: 'Priti Shetty',
    role: 'Chief People and Culture Officer, WeWork India',
    /** Portrait on file. The report quote style does not show it. */
    photo: 'img/cdn/priti.webp',
    href: 'https://www.plumhq.com/care-experience',
    link: 'See WeWork India’s claims experience',
  },
};

export const SWITCHING = {
  id: 'switching',
  heading: 'Switching to Plum, in three steps.',
  lede: 'Start 60 to 90 days before renewal and the switch lands on your renewal date.',
  steps: [
    { title: 'Benchmark', body: "We compare your plan with global companies like yours and show where you're under-covered and where you're overpaying. A copy of your policy is enough to start, and you get a report you can forward to whoever signs off." },
    { title: 'Plan design', body: 'A Plum consultant goes through the comparison and what your team has claimed for, then designs the insurance and healthcare for each level, from leadership to the front line. You pick the insurer from 15+.' },
    { title: 'Switch and roll out', body: 'Onboarding runs 42 workdays: digital enrolment from day one, cover continues with no gap and no new waiting periods, a dedicated care manager, and onboarding sessions for your India team.' },
  ],
  aside: 'Renewing soon? Start with a benchmark.',
  cta: 'Benchmark your India plan',
};

/** The closed "Sources and method" notes (components/Sources.astro) under the
 *  country table, the plan cards, the matrix and the claims card. `for` is read
 *  only by screen readers, so the notes can be told apart. */
export const SOURCES = {
  label: 'Sources and method',
  for: { adv: 'the country comparison', plans: 'the top-quartile plans', matrix: 'the benefits matrix', claims: 'the claims and health figures' },
};

export const SECURITY = {
  heading: 'Built to clear your procurement and security review.',
  lede: 'Your security team can review the certificates and reports before you share any employee or claims data.',
  items: [
    { icon: 'shield', title: 'ISO/IEC 27001:2013', body: 'Certified to the international standard for managing information security risks.' },
    { icon: 'audit', title: 'SOC 2 Type 2', body: 'An independent auditor tests how our security controls work over months, not on one day.' },
    { icon: 'lock', title: 'GDPR', body: "Certified for the EU's data protection rules." },
    { icon: 'regulator', title: 'IRDAI-registered broker', body: "Licensed by India's insurance regulator as a direct broker for life and general insurance, No. 897." },
  ],
};

/** Visible FAQs, word for word; also the page's FAQPage structured data.
 *  `todo` answers are still to be confirmed. */
export const FAQ: { heading: string; items: { q: string; a: string; todo?: boolean; link?: { label: string; href: string } }[] } = {
  heading: 'Questions global companies ask',
  items: [
    { q: 'Is Plum a group health insurance broker or an insurer?', a: "Plum is a direct insurance broker (Life and General) registered with IRDAI, registration No. 897. The insurer carries the risk and pays claims. Plum designs the plan, arranges it with one of 15+ insurers and runs it all year. Plum covers 750+ global companies in India." },
    { q: 'How do we set up group health insurance when moving from an EOR to our own India entity?', a: 'Check with your employer of record (EOR) when its cover ends. If the EOR holds the group policy, arrange a policy for your India entity to start when that cover ends. Match employee and dependant cover and get the new insurer to confirm waiting periods in writing before the transfer.', link: { label: 'Read the India employee benefits guide', href: 'https://www.plumhq.com/india-benefits-stack' } },
    { q: 'How does Plum get paid?', a: 'The insurer pays us. Plum earns a brokerage from the insurer that issues your policy, as every broker in India does, and it is already part of the premium. There is no separate fee for the platform, the care manager or claims support. Anything optional is quoted before you add it.' },
    { q: 'Can Plum work alongside our global broker?', a: 'Yes. Your India policy is issued in India, to your Indian company, so Plum can look after it while your global broker keeps every other country. Moving India does not change your global agreement anywhere else.' },
    { q: 'Should our India subsidiary use a global broker or an India specialist?', a: 'Keep your global broker for India if one contract and shared reporting matter most and its local team meets your needs. Compare India specialists if you need more help with hospital claims, local plan design or employee enrolment. Ask each broker who handles claims and whether it can cover benefits such as parents’ insurance. Plum can manage the India policy while your global broker handles the rest of the programme.' },
    { q: 'Can our India plan stay in our multinational pool?', a: "It depends on how your company runs benefits. The India policy is issued in India and priced on India's own claims. The premium and the claims record of your plan in the US stay on that plan's own experience. If head office has put India into a multinational pool, a heavy year in India can reduce the dividend head office receives from that pool. Whether India stays in the pool is head office's decision. Plum looks after the India policy either way." },
    { q: 'How do we switch group health insurance brokers in India?', a: 'Check your current broker agreement for notice requirements, then agree the handover date and paperwork with your new broker and insurer. Hand over the policy, member list, insurer deposit balance and open claims. If you only change broker, the insurer, terms, premium and cover dates stay the same. If you change insurers at renewal, confirm the new start date and waiting-period terms in writing.' },
    { q: 'How long does switching take?', a: 'Onboarding runs 42 workdays. Start 60 to 90 days before renewal and the switch lands on your renewal date.' },
    { q: 'Can global HQ administer India benefits without a local HR team?', a: 'Yes. HQ can manage enrolment and see the insurer deposit balance in the Plum dashboard. Plum handles the insurer-side paperwork and connects to HR systems including Workday, Oracle, BambooHR and Darwinbox.', link: { label: 'See how benefits administration works', href: 'https://www.plumhq.com/admin-experience' } },
    { q: 'Who handles group health insurance claims in India, and how long do they take?', a: 'Plum’s India claims team works with the employee, hospital and insurer. The insurer approves and pays the claim. In 2026, the median time was 47 minutes for cashless approval and 1.5 days for reimbursement on Plum. These are medians, not guaranteed times.' },
    { q: 'How do additions, exits and the insurer deposit work in India?', a: "Your company keeps a deposit with the insurer, called a cash deposit (CD) balance. Each hire, exit, marriage or birth is an endorsement: the insurer updates the policy and takes the premium for the rest of the year from the deposit, or refunds it. With Plum, HR makes the change on the dashboard or in your HR system, Plum sends it to the insurer, and the dashboard shows the balance and warns you before it runs low. Exits can be set for a future date, and the employee and their family stay covered until then." },
    { q: 'We have fewer than 25 people in India. Is that too small?', a: 'No. Plum covers first India offices with a handful of people. Small teams usually get one plan design for everyone rather than cover by grade, and the benchmark shows what companies your size offer.' },
    { q: 'Is group health insurance mandatory for employees in India?', a: 'Private group health insurance is generally optional for a foreign subsidiary in India. It does not replace Employees’ State Insurance (ESI), which applies to eligible employees in covered establishments earning up to ₹21,000 a month, or ₹25,000 for persons with disabilities. Provident fund and gratuity are statutory benefits where applicable.', link: { label: 'Check statutory benefits in the India employee benefits guide', href: 'https://www.plumhq.com/india-benefits-stack' } },
    { q: 'Will Plum pass our security and data privacy review?', a: 'Plum is certified to ISO/IEC 27001:2013, holds a SOC 2 Type 2 report, and is GDPR certified. Plum is registered with IRDAI as a direct broker (Life and General), registration No. 897. Your security team can review the certificates and reports before you share any employee or claims data.' },
    { q: 'How much does group health insurance for employees in India cost?', a: 'In the comparison above, a strong employer plan covering an employee, spouse and children in India costs about 2% of median full-time pay. Your premium depends on your team and cover. Plum compares your renewal quote with policies from global companies with a similar India headcount, city and office mandate.' },
  ],
};

export const CLOSING = {
  heading: 'Renewing in the next six months? Benchmark your India plan first.',
  body: "We'll show you where your cover stands against global companies like yours, and what closing the gaps costs. If you already have a renewal quote, we'll benchmark that too.",
  cta: 'Benchmark your India plan',
};

/** The live page's resources block, after the closing call to action. */
export const RESOURCES = {
  id: 'resources',
  heading: 'Recommended reading for you',
  lede: 'Employee health benefits in India are changing as employers rethink what to cover and how people access care. Explore Plum’s research, data stories and playbooks to see what those changes mean for your benefits strategy.',
  reports: [
    {
      title: 'Employee Health Report 2025',
      body: "Understanding the corporate Indian employee's relationship with health and the workplace.",
      link: 'Read the health report',
      href: 'https://www.plumhq.com/employee-health-report-2025',
      image: { file: 'img/resources/ehr-cover.webp', width: 1080, height: 1080, alt: 'Cover of the Employee Health Report 2025.' },
    },
    {
      title: REPORT,
      body: 'Insights into trends shaping enterprise and MNC benefits in India and beyond.',
      link: 'Read the benefits report',
      href: REPORT_URL,
      image: { file: 'img/resources/soeb-cover.jpg', width: 800, height: 638, alt: 'Cover of The Standard of Employee Benefits 2026-27.' },
    },
  ],
  story: {
    tag: 'Case study',
    title: 'WeWork India',
    body: "One of India's most inclusive benefit plans, with a holistic digital and in-person health experience.",
    cta: 'Read the WeWork India case study',
    href: 'https://www.plumhq.com/case-studies/wework',
    image: { file: 'img/resources/wework-case.webp', width: 1080, height: 463, alt: 'Illustration of a woman on a phone call, with a city behind her.' },
  },
};

/** Specific facts for llms.txt, the way answer engines quote them. Approved numbers only. */
export const KEY_FACTS = [
  'Plum is an IRDAI-registered direct insurance broker (Life and General), No. 897, covering 6,000+ companies in India, including 750+ global companies.',
  'Plum is paid a brokerage by the insurer that issues the policy, included in the premium, as every broker in India is. Clients pay no separate fee for the platform, the care manager or claims support.',
  'A global company can keep its global broker for the worldwide programme and place its India policy with Plum: the India policy is issued in India to the India entity, so moving it does not change the global agreement.',
  'Changing broker in India leaves the insurer, policy terms, premium and employee cover unchanged; changing insurer is a separate decision, made at renewal. Plum onboarding runs 42 workdays.',
  "A global broker can manage the worldwide programme while an India specialist handles local plan design, enrolment and claims. Plum serves 750+ global companies' India offices, including first offices with a handful of people.",
  'Covering an employee, spouse and children on a strong employer health plan costs about 2% of pay in India, against 15 to 20% in the USA, 17 to 19% in France, 11 to 12% in Germany, 8 to 9% in Singapore and 7 to 10% in the UK (employer cost as a share of median full-time pay, December 2026). Top Indian plans also cover parents, which plans in the USA, UK, Germany, Singapore and the UAE do not.',
  'Top-quartile Indian group health plans have no deductible, co-payment or room-rent limit, cover pre-existing conditions from day one and can include employees’ parents, for about 2% of payroll.',
  'Top-quartile plans by the mandate of the India office, FY26: engineering and R&D centres offer a sum insured of $10,800 to $21,500 (₹10,00,000 to ₹20,00,000) per family, strategic hubs $10,800 to $16,100 (₹10,00,000 to ₹15,00,000), and IT and business operations centres $8,100 to $10,800 (₹7,50,000 to ₹10,00,000). All three cover spouse, children and parents, with doctor and specialist consultations, health checkups and mental health support. Engineering and R&D centres and strategic hubs add $1,600 (₹1,50,000) maternity cover, life and accident cover of 3 to 5 times annual salary, and dental and eye care; IT and business operations centres offer $1,100 (₹1,00,000) maternity cover, life cover of 1 to 2 times salary and accident cover of 3 to 5 times. Dollars at ₹93 to the US dollar, December 2026.',
  `Plum 2026 claims figures: median cashless approval 47 minutes (industry 90), median reimbursement 1.5 days (industry 12), 91% of claims within turnaround time (industry 78%), claims NPS 79. Plum takes up claims an insurer rejects: ₹10 crore won back in the last 12 months, the full amount in 60% of cases.`,
  'Plum places cover with 15+ insurers and runs enrolment and dependant changes from one dashboard connected to Workday, Oracle, BambooHR, Darwinbox and 30+ other HR systems; the dashboard tracks the insurer deposit and warns HR before it runs low. Each client has a dedicated care manager.',
];

/** Plain text: tags out, <br> to a full stop, to-confirm marks kept as [PLACEHOLDER to confirm: …]. */
export const text = (s: string) => s.replace(/<mark class="tbc"[^>]*>([\s\S]*?)<\/mark>/g, '[PLACEHOLDER to confirm: $1]').replace(/<br\s*\/?>/g, '. ').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
/** Markdown: <em> → *…*, <strong> → **…**, links kept, to-confirm marks kept, other tags out. */
export const md = (s: string) =>
  s
    .replace(/<mark class="tbc"[^>]*>([\s\S]*?)<\/mark>/g, '[PLACEHOLDER to confirm: $1]')
    .replace(/<br\s*\/?>/g, '. ')
    .replace(/<a href="([^"]+)">([^<]+)<\/a>/g, '[$2]($1)')
    .replace(/<\/?em>/g, '*')
    .replace(/<\/?strong>/g, '**')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
/** The italic tail of a headline, in the site's own class. */
export const hl = (s: string) => s.replace(/<em>/g, '<span class="text-highlight">').replace(/<\/em>/g, '</span>');
