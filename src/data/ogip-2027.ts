import type { RegistrationWave } from "@/lib/waves";

export interface CompetitionPrize {
  rank: string;
  idr: string;
  usd?: string;
}

export interface CompetitionMilestone {
  phase: string;
  date: string;
}

export interface CompetitionItem {
  slug: string;
  shortCode: string;
  title: string;
  shortTitle: string;
  level: "International" | "National";
  categoryTag: string;
  tagline: string;
  overview: string;
  eligibility: string;
  teamSize: string;
  totalPrizeIdr: number;
  prizes: CompetitionPrize[];
  timeline: CompetitionMilestone[];
  highlights: string[];
  faq: { question: string; answer: string }[];
  guidebookNote: string;
}

export interface EventItem {
  id: string;
  stage: "Pre-Event" | "Main Event" | "Post-Event";
  title: string;
  date: string;
  theme?: string;
  summary: string;
  details: string;
  highlights: string[];
}

export interface TimelineMilestone {
  id: string;
  date: string;
  title: string;
  description: string;
  category: "Registration" | "Pre-Event" | "Competition" | "Main Event";
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface CollaboratorItem {
  name: string;
  acronym: string;
  role: string;
  description: string;
}

export const ogipMeta = {
  brand: "OGIP 2027",
  fullName: "Oil & Gas Intellectual Parade 2027",
  edition: "19th Edition",
  themeTitle: "Rise Beyond",
  themeStatement:
    "Empowering future energy engineers to rise beyond boundaries and drive resilient, sustainable energy development.",
  hashtags: [
    "#RISEBEYOND",
    "#MENGGEMADIUDARA",
    "#EMPOWERTHEVISION",
    "#SUKSESBERSAMA",
    "#SALAMPANAS",
    "#PATRAPALASAMPAIMATI",
  ],
  host: 'Petroleum Engineering Department (HMTM), UPN "Veteran" Yogyakarta',
  university: 'Universitas Pembangunan Nasional "Veteran" Yogyakarta',
  address:
    "Jl. Padjajaran, Condongcatur, Depok, Sleman, Daerah Istimewa Yogyakarta 55283",
  email: "hmtm.ogip@upnyk.ac.id",
  totalPrizePoolIdr: 80_500_000,
  oprecUrl: "https://bit.ly/OPRECOGIP2027",
  socials: [
    {
      label: "Instagram",
      handle: "@ogip2027",
      href: "https://www.instagram.com/ogip2026/",
    },
    {
      label: "LinkedIn",
      handle: "OGIP UPN Veteran Yogyakarta",
      href: "https://www.linkedin.com/company/ogip-upn-v-yogyakarta",
    },
    {
      label: "TikTok",
      handle: "@hmtm.ogip",
      href: "https://www.tiktok.com/@hmtm.ogip",
    },
  ],
  contacts: [
    {
      name: "Jelita Diva Ananda",
      role: "OGIP 2027 Contact Person",
      phone: "+62 813-3618-7994",
      whatsappHref: "https://wa.me/6281336187994",
      email: "jdivaanandaa@gmail.com",
    },
    {
      name: "Atif Dafa",
      role: "OGIP 2027 Contact Person",
      phone: "+62 815-7468-8360",
      whatsappHref: "https://wa.me/6281574688360",
      email: "atifdafa2018@gmail.com",
    },
  ],
} as const;

export const registrationWaves: readonly RegistrationWave[] = [
  {
    id: "early-bird",
    label: "Early Bird Wave",
    shortLabel: "Early Bird",
    startIso: "2027-01-24T00:00:00+07:00",
    endIso: "2027-02-05T23:59:59+07:00",
    dateRangeLabel: "24 Jan – 5 Feb 2027",
    note: "Best registration rate for early teams across all 8 competition categories.",
  },
  {
    id: "normal",
    label: "Regular Wave",
    shortLabel: "Regular",
    startIso: "2027-02-06T00:00:00+07:00",
    endIso: "2027-02-20T23:59:59+07:00",
    dateRangeLabel: "6 Feb – 20 Feb 2027",
    note: "Standard team registration window with full preliminary case access.",
  },
  {
    id: "late-bird",
    label: "Late Bird Wave",
    shortLabel: "Late Bird",
    startIso: "2027-02-21T00:00:00+07:00",
    endIso: "2027-02-28T23:59:59+07:00",
    dateRangeLabel: "21 Feb – 28 Feb 2027",
    note: "Final registration opportunity before team roster lock and preliminary rounds.",
  },
] as const;

const standardTimeline: CompetitionMilestone[] = [
  { phase: "Registration Open", date: "Jan 24, 2027" },
  { phase: "Registration Close", date: "Feb 28, 2027" },
  { phase: "Preliminary Submission", date: "Mar 27, 2027" },
  { phase: "Finalist Announcement", date: "Apr 5, 2027" },
  { phase: "Final Submission", date: "Apr 29, 2027" },
  { phase: "Technical Meeting", date: "Apr 30, 2027" },
  { phase: "Competition Day", date: "May 2, 2027" },
  { phase: "Awarding Night", date: "May 3, 2027" },
];

export const competitions: readonly CompetitionItem[] = [
  {
    slug: "oil-rig-design",
    shortCode: "ORDC",
    title: "International Oil Rig Design Competition",
    shortTitle: "Oil Rig Design",
    level: "International",
    categoryTag: "Offshore & Onshore Engineering",
    tagline:
      "Engineer a resilient, cost-efficient offshore or onshore rig built for safety and environmental stewardship.",
    overview:
      "Tasks participants with designing an offshore or onshore oil rig that meets strict operational, safety, and environmental requirements—balancing structural integrity, equipment selection, environmental protection measures, and lifecycle cost-efficiency.",
    eligibility: "Active undergraduate students from the same university.",
    teamSize: "Exactly 5 members",
    totalPrizeIdr: 11_500_000,
    prizes: [
      { rank: "Champion", idr: "Rp 5.500.000", usd: "$330" },
      { rank: "1st Runner Up", idr: "Rp 3.500.000", usd: "$210" },
      { rank: "2nd Runner Up", idr: "Rp 2.000.000", usd: "$120" },
      { rank: "Favorite Winner", idr: "Rp 500.000", usd: "$30" },
    ],
    timeline: standardTimeline,
    highlights: [
      "Structural & hydrodynamic stability evaluation",
      "Equipment sizing & safety barrier architecture",
      "HSE & environmental mitigation strategy",
      "Live model defense before industry judges",
    ],
    faq: [
      {
        question: "What are the prerequisites for Oil Rig Design?",
        answer:
          "Participants must be active undergraduate students. Teams must consist of exactly 5 members from the same university.",
      },
      {
        question: "Is there a registration fee?",
        answer:
          "Yes, there is a registration fee per team. Detailed Early Bird, Regular, and Late Bird pricing is listed in the official competition guidebook.",
      },
      {
        question: "Can we change team members after registration?",
        answer:
          "Team member changes are allowed only until the registration deadline (Feb 28, 2027). After that, no changes can be made without committee approval.",
      },
    ],
    guidebookNote:
      "Official OGIP 2027 Oil Rig Design Guidebook & preliminary case specs will be unlocked in your team dashboard upon registration.",
  },
  {
    slug: "plan-of-development",
    shortCode: "POD",
    title: "International Plan of Development Competition",
    shortTitle: "Plan of Development",
    level: "International",
    categoryTag: "Reservoir & Field Economics",
    tagline:
      "Architect a bankable, technically sound field development plan from subsurface evaluation to economic realization.",
    overview:
      "Challenges participants to design a comprehensive field development plan for an oil or gas field—integrating reservoir evaluations, production forecasting, surface facilities, environmental safeguards, realistic timelines, and capital budgets.",
    eligibility: "Active undergraduate students from the same university.",
    teamSize: "5 to 6 members",
    totalPrizeIdr: 11_000_000,
    prizes: [
      { rank: "Champion", idr: "Rp 5.500.000", usd: "$330" },
      { rank: "1st Runner Up", idr: "Rp 3.500.000", usd: "$210" },
      { rank: "2nd Runner Up", idr: "Rp 2.000.000", usd: "$120" },
    ],
    timeline: standardTimeline,
    highlights: [
      "G&G and reservoir characterization",
      "Drilling, completion & surface facilities plan",
      "PSC / fiscal regime & economic sensitivity",
      "Decarbonization & ESG integration",
    ],
    faq: [
      {
        question: "What are the prerequisites for Plan of Development?",
        answer:
          "Participants must be active undergraduate students. Teams should consist of 5 to 6 members from the same university.",
      },
      {
        question: "Is there a registration fee?",
        answer:
          "Yes, there is a registration fee per team. Please refer to the official POD guidebook for complete fee tiers.",
      },
      {
        question: "Can we change team members after registration?",
        answer:
          "Roster modifications are allowed until the registration deadline. Post-deadline edits require written committee approval.",
      },
    ],
    guidebookNote:
      "Dataset & subsurface case files are distributed directly to registered teams following payment verification.",
  },
  {
    slug: "paper-poster-competition",
    shortCode: "PPC",
    title: "International Paper Poster Competition",
    shortTitle: "Paper & Poster",
    level: "International",
    categoryTag: "Research & Scientific Innovation",
    tagline:
      "Transform cutting-edge energy research into compelling scientific papers and high-impact academic posters.",
    overview:
      "Provides a prestigious platform for undergraduate students to showcase original research, engineering innovations, or conceptual energy studies through peer-reviewed papers and academic posters defended before a panel of experts.",
    eligibility: "Active undergraduate students from the same university.",
    teamSize: "Exactly 3 members",
    totalPrizeIdr: 10_500_000,
    prizes: [
      { rank: "Champion", idr: "Rp 5.000.000", usd: "$295" },
      { rank: "1st Runner Up", idr: "Rp 3.000.000", usd: "$175" },
      { rank: "2nd Runner Up", idr: "Rp 2.000.000", usd: "$120" },
      { rank: "Favorite Winner", idr: "Rp 500.000", usd: "$30" },
    ],
    timeline: [
      { phase: "Registration Open", date: "Jan 24, 2027" },
      { phase: "Preliminary Case Distribution", date: "Feb 23, 2027" },
      { phase: "Registration Close", date: "Feb 28, 2027" },
      { phase: "Preliminary Submission", date: "Mar 8, 2027" },
      { phase: "Semifinalist Announcement", date: "Mar 15, 2027" },
      { phase: "Semifinal Submission", date: "Mar 28, 2027" },
      { phase: "Finalist Announcement", date: "Apr 5, 2027" },
      { phase: "Final Submission & Tech Meeting", date: "Apr 29 – 30, 2027" },
      { phase: "Competition Day & Awarding", date: "May 2 – 3, 2027" },
    ],
    highlights: [
      "Abstract, full paper & visual poster tracks",
      "Interdisciplinary energy & transition topics",
      "Direct feedback from academic & industry reviewers",
      "Public poster exhibition & Favorite Winner award",
    ],
    faq: [
      {
        question: "What are the prerequisites for Paper Poster Competition?",
        answer:
          "Participants must be active undergraduate students. Teams must consist of exactly 3 members from the same university.",
      },
      {
        question: "Is there a registration fee?",
        answer:
          "Yes, a per-team registration fee applies. Finalists also complete final-round hospitality confirmation as detailed in the guidebook.",
      },
      {
        question: "Can we change team members after registration?",
        answer:
          "Changes are permitted only before registration closes. After that, committee approval is required.",
      },
    ],
    guidebookNote:
      "Formatting templates for abstracts, full papers, and A1 exhibition posters are bundled in the OGIP 2027 PPC Guidebook.",
  },
  {
    slug: "mud-design",
    shortCode: "MDC",
    title: "International Mud Design Competition",
    shortTitle: "Mud Design",
    level: "International",
    categoryTag: "Drilling Fluid Engineering",
    tagline:
      "Formulate high-performance drilling fluid systems engineered for extreme subsurface stability and low ecological impact.",
    overview:
      "Focuses on creating and optimizing drilling fluid systems that enhance wellbore stability and drilling performance under varying subsurface conditions—balancing viscosity, density, filtration, lubricity, and environmental compliance.",
    eligibility: "Active undergraduate students from the same university.",
    teamSize: "1 to 3 members",
    totalPrizeIdr: 9_500_000,
    prizes: [
      { rank: "Champion", idr: "Rp 4.500.000", usd: "$265" },
      { rank: "1st Runner Up", idr: "Rp 3.000.000", usd: "$175" },
      { rank: "2nd Runner Up", idr: "Rp 2.000.000", usd: "$120" },
    ],
    timeline: standardTimeline,
    highlights: [
      "Rheology, density & fluid-loss optimization",
      "HPHT & reactive shale wellbore challenges",
      "Bio-based & environmentally compliant additives",
      "Laboratory testing & technical defense",
    ],
    faq: [
      {
        question: "What are the prerequisites for Mud Design?",
        answer:
          "Active undergraduate students in teams of 1 to 3 members from the same university.",
      },
      {
        question: "Is there a registration fee?",
        answer:
          "Yes, per-team registration fees apply; check the Mud Design guidebook for full details.",
      },
      {
        question: "Can we change team members after registration?",
        answer:
          "Team member edits are allowed only until the registration deadline.",
      },
    ],
    guidebookNote:
      "Laboratory safety rules, allowable additives, and testing protocols are specified in the OGIP 2027 Mud Design Guidebook.",
  },
  {
    slug: "business-case",
    shortCode: "BCC",
    title: "International Business Case Competition",
    shortTitle: "Business Case",
    level: "International",
    categoryTag: "Energy Strategy & Finance",
    tagline:
      "Solve boardroom-level energy transition and commercial strategy dilemmas with sharp analytical rigor.",
    overview:
      "Offers participants the opportunity to address real-world strategic challenges faced by oil, gas, and energy enterprises—analyzing complex market dynamics, proposing actionable strategies, and presenting financially viable, sustainable business plans.",
    eligibility: "Active undergraduate students from the same university.",
    teamSize: "Exactly 3 members",
    totalPrizeIdr: 9_500_000,
    prizes: [
      { rank: "Champion", idr: "Rp 4.500.000", usd: "$265" },
      { rank: "1st Runner Up", idr: "Rp 3.000.000", usd: "$175" },
      { rank: "2nd Runner Up", idr: "Rp 2.000.000", usd: "$120" },
    ],
    timeline: [
      { phase: "Registration Open", date: "Jan 24, 2027" },
      { phase: "Registration Close", date: "Feb 28, 2027" },
      { phase: "Preliminary Submission", date: "Mar 27, 2027" },
      { phase: "Finalist Announcement", date: "Apr 5, 2027" },
      { phase: "Final Submission & Tech Meeting", date: "Apr 30, 2027" },
      { phase: "Competition Day", date: "May 2, 2027" },
      { phase: "Awarding Night", date: "May 3, 2027" },
    ],
    highlights: [
      "Real-world energy company commercial case",
      "Financial modeling, risk & portfolio valuation",
      "Executive pitch deck & live Q&A defense",
      "Open to engineering, economics & business majors",
    ],
    faq: [
      {
        question: "What are the prerequisites for Business Case?",
        answer:
          "Active undergraduate students in teams of exactly 3 members from the same university.",
      },
      {
        question: "Is there a registration fee?",
        answer:
          "Yes, a team registration fee applies. See the BCC guidebook for exact rates.",
      },
      {
        question: "Can we change team members after registration?",
        answer:
          "Changes are allowed up to the registration deadline; after that, committee approval is mandatory.",
      },
    ],
    guidebookNote:
      "Case brief, rubric weights, and executive slide guidelines are included in the OGIP 2027 BCC Guidebook.",
  },
  {
    slug: "geothermal-case-study",
    shortCode: "GCSC",
    title: "International Geothermal Case Study Competition",
    shortTitle: "Geothermal Case Study",
    level: "International",
    categoryTag: "Renewable Baseload Energy",
    tagline:
      "Unlock clean baseload power by evaluating geothermal reservoir potential, engineering feasibility, and sustainability.",
    overview:
      "Invites participants to analyze a real or hypothetical geothermal energy project—assessing subsurface resource characterization, power conversion engineering, project economics, and environmental stewardship to maximize feasibility.",
    eligibility: "Active undergraduate students from the same university.",
    teamSize: "Exactly 4 members",
    totalPrizeIdr: 9_500_000,
    prizes: [
      { rank: "Champion", idr: "Rp 4.500.000", usd: "$265" },
      { rank: "1st Runner Up", idr: "Rp 3.000.000", usd: "$175" },
      { rank: "2nd Runner Up", idr: "Rp 2.000.000", usd: "$120" },
    ],
    timeline: standardTimeline,
    highlights: [
      "Geothermal resource & conceptual modeling",
      "Well targeting, stimulation & steamfield design",
      "Power plant selection & LCOE analysis",
      "Co-hosted with INAGA-SM UPNVY",
    ],
    faq: [
      {
        question: "What are the prerequisites for Geothermal Case Study?",
        answer:
          "Active undergraduate students in teams of exactly 4 members from the same university.",
      },
      {
        question: "Is there a registration fee?",
        answer:
          "Yes, per-team registration fees apply as detailed in the GCSC guidebook.",
      },
      {
        question: "Can we change team members after registration?",
        answer:
          "Only until the registration deadline; subsequent changes require committee approval.",
      },
    ],
    guidebookNote:
      "Field dataset and geothermal evaluation rubric are released via the OGIP 2027 participant portal.",
  },
  {
    slug: "smart-competition",
    shortCode: "SMART",
    title: "International Smart Competition",
    shortTitle: "Smart Competition",
    level: "International",
    categoryTag: "Petroleum Quiz Bowl",
    tagline:
      "Test your mastery of drilling, reservoir, production, and energy economics in a high-speed international quiz arena.",
    overview:
      "An intellectually rigorous international petroleum quiz bowl testing participants' command across drilling, reservoir engineering, production technology, geology, and energy economics—rewarding precision, speed, and teamwork under pressure.",
    eligibility: "Active undergraduate students from the same university.",
    teamSize: "Exactly 3 members",
    totalPrizeIdr: 9_500_000,
    prizes: [
      { rank: "Champion", idr: "Rp 4.500.000", usd: "$265" },
      { rank: "1st Runner Up", idr: "Rp 3.000.000", usd: "$175" },
      { rank: "2nd Runner Up", idr: "Rp 2.000.000", usd: "$120" },
    ],
    timeline: [
      { phase: "Registration Open", date: "Jan 24, 2027" },
      { phase: "Registration Close", date: "Feb 28, 2027" },
      { phase: "Online Preliminary Stage", date: "Mar 29, 2027" },
      { phase: "Finalist Announcement", date: "Apr 5, 2027" },
      { phase: "Technical Meeting", date: "Apr 30, 2027" },
      { phase: "Competition Day", date: "May 2, 2027" },
      { phase: "Awarding Night", date: "May 3, 2027" },
    ],
    highlights: [
      "Online elimination round & live buzzer finals",
      "Covers drilling, reservoir, production & HSE",
      "Rapid-fire calculation & conceptual rounds",
      "High-energy head-to-head stage format",
    ],
    faq: [
      {
        question: "What are the prerequisites for Smart Competition?",
        answer:
          "Active undergraduate students in teams of exactly 3 members from the same university.",
      },
      {
        question: "Is there a registration fee?",
        answer:
          "Yes, a registration fee per team applies. Detailed tiers are listed in the Smart Competition guidebook.",
      },
      {
        question: "Can we change team members after registration?",
        answer:
          "Roster changes are only permitted before registration closes unless approved by the committee.",
      },
    ],
    guidebookNote:
      "Topic syllabus, buzzer rules, and scoring brackets are provided in the OGIP 2027 Smart Competition Guidebook.",
  },
  {
    slug: "energy-debate",
    shortCode: "EDC",
    title: "Energy Debate Competition",
    shortTitle: "Energy Debate",
    level: "National",
    categoryTag: "Policy & Critical Discourse",
    tagline:
      "Debate the defining energy policy, transition, and sustainability dilemmas with clarity and persuasive force.",
    overview:
      "An engaging arena where undergraduate debaters examine pressing energy issues from contrasting perspectives—sharpening structured argumentation, critical thinking, public speaking, and policy analysis around sustainable energy solutions.",
    eligibility: "Active undergraduate students from the same university.",
    teamSize: "Exactly 2 members",
    totalPrizeIdr: 9_500_000,
    prizes: [
      { rank: "1st Place (Juara 1)", idr: "Rp 4.000.000" },
      { rank: "2nd Place (Juara 2)", idr: "Rp 3.000.000" },
      { rank: "3rd Place (Juara 3)", idr: "Rp 2.000.000" },
      { rank: "Best Speaker", idr: "Rp 500.000" },
    ],
    timeline: [
      { phase: "Registration Open", date: "Jan 24, 2027" },
      { phase: "Registration Close", date: "Feb 28, 2027" },
      { phase: "Technical Meeting I", date: "Mar 7, 2027" },
      { phase: "Preliminary & Quarter Final", date: "Mar 8, 2027" },
      { phase: "Semifinalist Announcement", date: "Apr 5, 2027" },
      { phase: "Technical Meeting II", date: "Apr 30, 2027" },
      { phase: "Competition Day", date: "May 2, 2027" },
      { phase: "Awarding Night", date: "May 3, 2027" },
    ],
    highlights: [
      "Structured parliamentary energy debate format",
      "Motions on carbon capture, energy security & transition",
      "Adjudicated by seasoned debate & energy panelists",
      "Dedicated Best Speaker recognition",
    ],
    faq: [
      {
        question: "What are the prerequisites for Energy Debate?",
        answer:
          "Active undergraduate students in teams of exactly 2 members from the same university.",
      },
      {
        question: "Is there a registration fee?",
        answer:
          "Yes, a registration fee per team applies. Refer to the Energy Debate guidebook for fee details.",
      },
      {
        question: "Can we change team members after registration?",
        answer:
          "Changes are permitted only until the registration deadline unless approved by the committee.",
      },
    ],
    guidebookNote:
      "Motion themes, speaking time rules, and adjudication criteria are detailed in the OGIP 2027 Energy Debate Guidebook.",
  },
] as const;

export const events: readonly EventItem[] = [
  {
    id: "petroleum-act-for-social",
    stage: "Pre-Event",
    title: "Petroleum Act for Social",
    date: "February 5 & 14, 2027",
    theme: "Empathy in Action for Community & Environment",
    summary:
      "Unites students and local communities through environmental conservation and direct charitable aid, turning social responsibility into tangible impact.",
    details:
      "Petroleum Act for Social fosters empathy and civic leadership by bridging engineering students with the Yogyakarta community through two flagship initiatives—hands-on environmental conservation (clean-ups and tree planting) and direct charitable donations.",
    highlights: [
      "Environmental conservation & tree planting",
      "Community charity & educational support",
      "Open student volunteer participation",
    ],
  },
  {
    id: "company-visit",
    stage: "Pre-Event",
    title: "Company Visit",
    date: "March 27 – 29, 2027",
    theme: "Operational Excellence in Upstream Oil & Gas Development",
    summary:
      "Firsthand exposure to upstream operational excellence—exploring real safety culture, production technology, and field operations with industry experts.",
    details:
      "Designed to bridge classroom engineering with real-world energy operations, Company Visit immerses students in live technical briefings, facility tours, and field observations alongside seasoned upstream practitioners.",
    highlights: [
      "Guided upstream facility & operations tour",
      "HSE standards & operational excellence briefing",
      "Interactive Q&A with field engineers",
    ],
  },
  {
    id: "ceo-talk",
    stage: "Pre-Event",
    title: "CEO Talk",
    date: "April 4, 2027",
    theme: "Rise Beyond: Leadership, Technology & Sustainable Performance",
    summary:
      "Connects aspiring engineers directly with accomplished energy executives to explore leadership, technology, and career navigation.",
    details:
      "An executive seminar featuring top energy leaders sharing candid perspectives on next-generation drilling, sustainable energy transformation, executive decision-making, and building resilient engineering careers.",
    highlights: [
      "Keynote insights from C-level energy executives",
      "Interactive moderated panel & audience Q&A",
      "Certificate & networking session",
    ],
  },
  {
    id: "software-training",
    stage: "Pre-Event",
    title: "Software Training",
    date: "April 10 – 12, 2027",
    theme: "Hands-On Technical Mastery for Modern Energy Engineers",
    summary:
      "Intensive three-day hands-on workshop elevating students' proficiency with industry-standard petroleum and energy modeling tools.",
    details:
      "A structured competency program combining concise theoretical foundations, guided lab exercises, and real-world engineering case studies led by experienced practitioners from fundamentals to applied workflows.",
    highlights: [
      "3-day guided practical modeling sessions",
      "Real-world subsurface & engineering datasets",
      "Completion certificate for participants",
    ],
  },
  {
    id: "grand-opening",
    stage: "Main Event",
    title: "Grand Opening & Competition Day",
    date: "May 2, 2027",
    theme: "Rise Beyond — Uniting Future Energy Pioneers",
    summary:
      "Official inauguration ceremony welcoming international finalists to Yogyakarta before launching the live finals across all 8 competitions.",
    details:
      "Grand Opening launches the flagship competition peak under the OGIP 2027 theme 'Rise Beyond,' featuring keynote addresses, symbolic inauguration, competition briefings, cultural showcases, and live final defenses.",
    highlights: [
      "Symbolic inauguration & keynote speeches",
      "Live final presentations across 8 tracks",
      "Cross-university international networking",
    ],
  },
  {
    id: "awarding-night",
    stage: "Post-Event",
    title: "Awarding Night",
    date: "May 3, 2027",
    theme: "Celebrating Excellence, Innovation & Brotherhood",
    summary:
      "The grand gala finale honoring OGIP 2027 champions, celebrating cross-border friendships, and closing the 19th edition in style.",
    details:
      "Awarding Night marks the pinnacle of OGIP 2027—bringing together finalists, judges, faculty, and partners for a formal highlight reel, trophy & prize presentations totaling over Rp 80.5 million, live performances, and celebration.",
    highlights: [
      "Official winner announcements & trophy gala",
      "Rp 80.500.000+ total prize distribution",
      "Live entertainment & farewell dinner",
    ],
  },
] as const;

export const eventTimeline: readonly TimelineMilestone[] = [
  {
    id: "reg-open",
    date: "Jan 24, 2027",
    title: "Registration Open",
    description:
      "Online team registration opens for all 8 international and national competition tracks.",
    category: "Registration",
  },
  {
    id: "pafs-1",
    date: "Feb 5, 2027",
    title: "Petroleum Act for Social I",
    description:
      "First wave of environmental conservation and community outreach action.",
    category: "Pre-Event",
  },
  {
    id: "pafs-2",
    date: "Feb 14, 2027",
    title: "Petroleum Act for Social II",
    description:
      "Second wave of direct social impact and charitable community initiatives.",
    category: "Pre-Event",
  },
  {
    id: "reg-close",
    date: "Feb 28, 2027",
    title: "Registration Close",
    description:
      "Final deadline for team registration, payment verification, and roster lock.",
    category: "Registration",
  },
  {
    id: "prelim-submit",
    date: "Mar 27, 2027",
    title: "Preliminary Submission",
    description:
      "Teams submit preliminary case solutions (see individual tracks for track-specific dates).",
    category: "Competition",
  },
  {
    id: "company-visit",
    date: "Mar 27 – 29, 2027",
    title: "Company Visit",
    description:
      "Direct exposure to upstream oil & gas operational excellence and work culture.",
    category: "Pre-Event",
  },
  {
    id: "ceo-talk",
    date: "Apr 4, 2027",
    title: "CEO Talk",
    description:
      "Executive leadership seminar bridging engineering theory with global energy strategy.",
    category: "Pre-Event",
  },
  {
    id: "finalist-announce",
    date: "Apr 5, 2027",
    title: "Finalist Announcement",
    description:
      "Top-performing teams officially advance to the Grand Final in Yogyakarta.",
    category: "Competition",
  },
  {
    id: "software-training",
    date: "Apr 10 – 12, 2027",
    title: "Software Training",
    description:
      "Hands-on technical modeling workshop guided by experienced industry instructors.",
    category: "Pre-Event",
  },
  {
    id: "final-submit",
    date: "Apr 29, 2027",
    title: "Final Submission",
    description:
      "Grand finalists submit final deliverables ahead of the Yogyakarta Technical Meeting.",
    category: "Competition",
  },
  {
    id: "grand-opening",
    date: "May 2, 2027",
    title: "Grand Opening & Competition Day",
    description:
      "Opening ceremony and live final round defenses across all 8 competition categories.",
    category: "Main Event",
  },
  {
    id: "awarding-night",
    date: "May 3, 2027",
    title: "Awarding Night",
    description:
      "Gala closing ceremony and presentation of trophies, certificates, and cash prizes.",
    category: "Main Event",
  },
] as const;

export const globalFaqs: readonly FaqItem[] = [
  {
    question: "Who is eligible to participate in OGIP 2027 competitions?",
    answer:
      "All 8 competitions are open to active undergraduate students (D3/D4/S1) worldwide. Every member of a team must come from the same university. Team sizes vary by track—from 1–3 members for Mud Design, 2 for Energy Debate, 3 for Paper Poster, Business Case, and Smart Competition, 4 for Geothermal Case Study, 5 for Oil Rig Design, and 5–6 for Plan of Development.",
  },
  {
    question: "How do we register our team and access the Guidebook?",
    answer:
      "Create an account via the Register Now button, select your competition category, complete team details, and verify your registration fee. Official Guidebooks, preliminary cases, and submission portals are available inside your dashboard.",
  },
  {
    question: "Is there a registration fee, and are there wave discounts?",
    answer:
      "Yes, each competition has a per-team registration fee structured across Early Bird, Regular, and Late Bird waves. Exact IDR and USD rates are published in each competition's official Guidebook PDF.",
  },
  {
    question: "Can we change team members after submitting our registration?",
    answer:
      "Team member changes are permitted only until the registration deadline (February 28, 2027). After registration closes, no roster changes can be made without formal written approval from the OGIP 2027 committee.",
  },
  {
    question: "Where will the Grand Final and Awarding Night be held?",
    answer:
      "Preliminary rounds are conducted online, while the Grand Opening, Competition Day, and Awarding Night take place on-site in Yogyakarta, hosted by the Petroleum Engineering Department of UPN \"Veteran\" Yogyakarta.",
  },
  {
    question: "Can students join Pre-Events without entering a competition?",
    answer:
      "Yes! Pre-events such as CEO Talk, Software Training, Company Visit, and Petroleum Act for Social welcome students and energy enthusiasts beyond competition finalists, subject to event capacity.",
  },
] as const;

export const collaborators: readonly CollaboratorItem[] = [
  {
    acronym: "HMTM UPNVY",
    name: 'Himpunan Mahasiswa Teknik Perminyakan UPN "Veteran" Yogyakarta',
    role: "Official Host",
    description:
      "Petroleum Engineering Student Association organizing OGIP since its inaugural edition.",
  },
  {
    acronym: "SPE UPN-SC",
    name: 'Society of Petroleum Engineers UPN "Veteran" Yogyakarta Student Chapter',
    role: "Technical Collaborator",
    description:
      "Connecting student engineers with global petroleum technical standards and mentorship.",
  },
  {
    acronym: "IATMI-SM",
    name: 'Ikatan Ahli Teknik Perminyakan Indonesia — Seksi Mahasiswa UPNVY',
    role: "Industry & Academic Collaborator",
    description:
      "Bridging Indonesian petroleum engineering professionals with emerging student talent.",
  },
  {
    acronym: "INAGA-SM",
    name: 'Indonesian Geothermal Association — Student Chapter UPNVY',
    role: "Geothermal Collaborator",
    description:
      "Advancing geothermal science, case studies, and clean baseload energy innovation.",
  },
  {
    acronym: "PATRAPALA",
    name: "Patrapala Petroleum Adventure",
    role: "Community & Field Collaborator",
    description:
      "Championing environmental stewardship, social action, and field resilience.",
  },
] as const;

export function getCompetitionBySlug(slug: string): CompetitionItem | undefined {
  return competitions.find((item) => item.slug === slug);
}
