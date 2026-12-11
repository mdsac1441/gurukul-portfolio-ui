export interface NavLinkItem {
  label: string;
  href: string;
}

export interface HeroStat {
  value: string;
  label: string;
}

export type FeatureIconKey = "video" | "book" | "test";

export interface AppPreviewFeature {
  icon: FeatureIconKey;
  title: string;
  subtitle: string;
  badge: string;
  badgeVariant: "accent" | "muted";
}

export interface EducatorItem {
  id: string;
  initials: string;
  name: string;
  experience: string;
  role: string;
  bio: string;
  subjects: string[];
}

export interface BatchItem {
  id: string;
  circleLabel: string;
  boardTag: string;
  priceTag: string;
  title: string;
  description: string;
}

export interface TopperItem {
  id: string;
  initials: string;
  scoreBadge: string;
  classTag: string;
  name: string;
  quote: string;
}

export interface FooterLinkItem {
  label: string;
  href: string;
  isExternal?: boolean;
}

export interface FooterColumn {
  title: string;
  links: FooterLinkItem[];
}

export interface LegalSection {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

export const SITE_BRAND = {
  name: "Gurukul Coaching",
  shortName: "Gurukul",
  legalEntity: "Gurukul Coaching Centre, Patna",
  logoLetter: "G",
  logoPath: "/logo.png",
  siteUrl: "https://gurukulcoaching.vercel.app",
  playStoreUrl:
    "https://play.google.com/store/apps/details?id=in.gurukulcoaching.app",
  appName: "Gurukul Learning App",
  appPackageId: "in.gurukulcoaching.app",
  tagline: "Quality Education | Strong Concepts | Bright Future",
  slogan: "Learn with Concepts. Grow with Confidence. Achieve Excellence!",
  mission:
    "To build strong concepts, make quality education accessible and help every student achieve academic success.",
  copyright: "© 2026 Gurukul Coaching Centre, Patna. All rights reserved.",
  lastUpdated: "December 5, 2026",
} as const;

export const CONTACT_INFO = {
  phoneDisplay: "+91 9097409183",
  phoneHref: "tel:+919097409183",
  email: "gurukulcc07@gmail.com",
  emailHref: "mailto:gurukulcc07@gmail.com",
  grievanceEmail: "gurukulcc07@gmail.com",
  supportHours: "Mon–Sat, 9:00 AM – 7:00 PM IST",
  centreLabel: "Offline Centre — Patna",
  address: "Rampur Lane, Musallahpur Hat, Patna, Bihar – 800006",
  mapTitle: "Our Coaching Location",
  mapUrl:
    "https://www.google.com/maps?q=25.61260986328125,85.17425537109375&z=17&hl=en",
  mapEmbedUrl:
    "https://www.google.com/maps?q=25.61260986328125,85.17425537109375&z=17&hl=en&output=embed",
} as const;

export const NAV_LINKS: NavLinkItem[] = [
  { label: "Our 6 Teachers", href: "/#educators" },
  { label: "App Features", href: "/#app-features" },
  { label: "Courses", href: "/#batches" },
  { label: "Results", href: "/#results" },
  { label: "Contact", href: "/#contact" },
];

export const CONTACT_SECTION_DATA = {
  badge: "ADMISSIONS & ENQUIRY",
  title: "Have Questions? Send Us an Enquiry",
  subtitle:
    "Enquire about Class 7–12 (CBSE | BSEB) batches, Paramedical & Polytechnic entrance prep, or offline classes at our Musallahpur Hat, Patna centre.",
  enquiryTypes: [
    "Class 7th & 8th (CBSE | BSEB)",
    "Class 9th & 10th (CBSE | BSEB)",
    "Class 11th & 12th (CBSE | BSEB)",
    "Paramedical Entrance Preparation",
    "Polytechnic Entrance Preparation",
    "Gurukul App & Study Material Support",
  ],
  submitLabel: "Send Enquiry",
} as const;

export const HERO_DATA = {
  eyebrow: "Gurukul Coaching Centre, Patna • CBSE | BSEB & Entrance",
  headingPrefix: "Quality Education,",
  headingHighlight: "Strong Concepts",
  headingSuffix: "& Bright Future",
  description:
    "Concept-based teaching in Hindi, English & Hinglish — Video Lectures & Chapter-wise Classes, Notes & Study Materials, Important Questions & PYQs, and Mock Tests for Class 7–12, Paramedical & Polytechnic.",
  primaryCtaLabel: "Get it on Google Play",
  secondaryCtaLabel: "Explore Our Courses",
  stats: [
    { value: "Class 7–12", label: "CBSE & BSEB Boards" },
    { value: "Paramedical", label: "& Polytechnic Prep" },
    { value: "3 Languages", label: "Hindi | English | Hinglish" },
  ] satisfies HeroStat[],
};

export const APP_PREVIEW_DATA = {
  appLabel: "GURUKUL LEARNING APP",
  batchTitle: "Board & Entrance Exam Preparation",
  liveBadge: "PATNA • ONLINE",
  features: [
    {
      icon: "video",
      title: "Video Lectures & Chapter-wise Classes",
      subtitle: "Concept-based teaching in Hindi, English & Hinglish",
      badge: "HD Classes",
      badgeVariant: "accent",
    },
    {
      icon: "book",
      title: "Notes, Important Questions & PYQs",
      subtitle: "Structured study materials for CBSE & BSEB",
      badge: "PDF Notes",
      badgeVariant: "muted",
    },
    {
      icon: "test",
      title: "Practice Questions & Mock Tests",
      subtitle: "Board & Entrance exam (Paramedical & Polytechnic) prep",
      badge: "Test Series",
      badgeVariant: "muted",
    },
  ] satisfies AppPreviewFeature[],
};

export const EDUCATORS_SECTION = {
  title: "Meet Our 6 Experienced Educators",
  subtitle:
    "Dedicated founders and subject specialists guiding CBSE, BSEB & Entrance students with clarity and care",
  badge: "6 Senior Faculty",
  educators: [
    {
      id: "atul-sir",
      initials: "AS",
      name: "Atul Sir",
      experience: "19 Yrs Exp",
      role: "Mathematics • Founder",
      bio: "19 years of concept-based Mathematics teaching for CBSE, BSEB, and Entrance exams — making problem-solving clear and intuitive.",
      subjects: ["Class 7–12 Mathematics", "CBSE & BSEB", "Entrance Maths"],
    },
    {
      id: "gautam-sir",
      initials: "GS",
      name: "Gautam Sir",
      experience: "19 Yrs Exp",
      role: "Science Faculty • Founder",
      bio: "19 years of Science teaching excellence guiding Class 7–12, Paramedical, and Polytechnic students with strong conceptual foundations.",
      subjects: ["Science", "Physics & Chemistry", "Paramedical & Polytechnic"],
    },
    {
      id: "alok-verma",
      initials: "AV",
      name: "Er. Alok Verma",
      experience: "12+ Yrs Exp",
      role: "Mathematics • Senior Faculty",
      bio: "B.Tech, 50,000+ students mentored. Zero-rote board Maths strategy with 420+ 95%+ scorers.",
      subjects: ["Class 9–12 Mathematics", "CBSE & BSEB Strategy"],
    },
    {
      id: "neha-sharma",
      initials: "NS",
      name: "Dr. Neha Sharma",
      experience: "9+ Yrs Exp",
      role: "Physics & Chemistry",
      bio: "NCERT + Exemplar visual experiments, numerical tricks & structured board answer writing.",
      subjects: ["Physics", "Chemistry", "NCERT Exemplar"],
    },
    {
      id: "rajesh-iyer",
      initials: "RI",
      name: "Prof. Rajesh Iyer",
      experience: "10+ Yrs Exp",
      role: "Social Science & History",
      bio: "Storytelling timelines, map mastery, and 5-mark board answer frameworks made effortless.",
      subjects: ["History", "Civics", "Geography & Maps"],
    },
    {
      id: "pooja-saxena",
      initials: "PS",
      name: "Ms. Pooja Saxena",
      experience: "8+ Yrs Exp",
      role: "English Grammar & Lit",
      bio: "Reading comprehension, creative writing formats & high-scoring literature presentation.",
      subjects: ["English Grammar", "Literature", "Writing Skills"],
    },
  ] satisfies EducatorItem[],
};

export const BATCHES_AND_TOPPERS = {
  title: "Our Courses, Learning Resources & Board Toppers",
  subtitle:
    "School Education (Class 7–12 CBSE | BSEB) & Entrance Exam Preparation in Hindi, English & Hinglish",
  languagesLabel: "Hindi | English | Hinglish",
  resources: [
    "Video Lectures & Chapter-wise Classes",
    "Notes & Study Materials",
    "Important Questions & PYQs",
    "Practice Questions & Mock Tests",
    "Board & Entrance Exam Preparation",
  ],
  batches: [
    {
      id: "class-7-8-foundation",
      circleLabel: "7–8",
      boardTag: "School Education • CBSE | BSEB",
      priceTag: "Hindi | English | Hinglish",
      title: "Class 7th & 8th Foundation",
      description:
        "Concept-based chapter-wise classes, easy notes & study materials, and practice questions for strong fundamentals.",
    },
    {
      id: "class-9-10-boards",
      circleLabel: "9–10",
      boardTag: "School Education • CBSE | BSEB",
      priceTag: "Board Focus",
      title: "Class 9th & 10th Board Preparation",
      description:
        "Video lectures, NCERT/SCERT notes, important questions & PYQs, and weekly mock tests for top board scores.",
    },
    {
      id: "class-11-12-senior",
      circleLabel: "11–12",
      boardTag: "School Education • CBSE | BSEB",
      priceTag: "Senior Secondary",
      title: "Class 11th & 12th Complete Courses",
      description:
        "In-depth concept-based teaching, solved previous year questions, numerical practice & board exam strategy.",
    },
    {
      id: "paramedical-polytechnic",
      circleLabel: "Exam",
      boardTag: "Entrance Exam Preparation",
      priceTag: "Paramedical & Polytechnic",
      title: "Paramedical & Polytechnic Entrance",
      description:
        "Targeted entrance exam preparation with chapter-wise video classes, practice question banks, PYQs & mock tests.",
    },
  ] satisfies BatchItem[],
  toppers: [
    {
      id: "aryan-sharma",
      initials: "AS",
      scoreBadge: "97.6% CBSE",
      classTag: "Class 10",
      name: "Aryan Sharma",
      quote: "“Alok Sir's DPPs & mock tests boosted my score.”",
    },
    {
      id: "sneha-patel",
      initials: "SP",
      scoreBadge: "96.2% Board",
      classTag: "Class 10",
      name: "Sneha Patel",
      quote: "“Live doubt sessions cleared every science numerical.”",
    },
    {
      id: "rohan-verma",
      initials: "RV",
      scoreBadge: "95.8% CBSE",
      classTag: "Class 10",
      name: "Rohan Verma",
      quote: "“Solved PYQ papers + AI solver helped in last-month prep.”",
    },
  ] satisfies TopperItem[],
};

export const APP_PROMO_DATA = {
  badge: "OFFICIAL MOBILE APP • GURUKUL PATNA",
  title: "Get the Gurukul Learning App",
  description:
    "Learn with Concepts. Grow with Confidence. Achieve Excellence! Access video lectures, PDF notes, PYQs, and mock tests in Hindi, English & Hinglish.",
  playCta: "Get it on Google Play",
  availabilityPill: "Class 7–12 • Paramedical & Polytechnic",
  highlightsLabel: "LEARNING RESOURCES",
  ratingTitle: "Strong Concepts • Bright Future",
  highlights: [
    "Video Lectures & Chapter-wise Classes",
    "Notes, Important Questions & PYQs",
    "Practice Questions & Mock Tests",
  ],
};

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Coaching",
    links: [
      { label: "About Gurukul Patna", href: "/#top" },
      { label: "Our 6 Teachers", href: "/#educators" },
      { label: "Toppers & Results", href: "/#results" },
      { label: "Learning Resources", href: "/#app-features" },
      { label: "Offline Centre (Patna)", href: "/#contact" },
    ],
  },
  {
    title: "Help & Guidelines",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Account Deletion", href: "/account-deletion" },
      { label: "Refund Policy", href: "/terms#refund-policy" },
      { label: "Student Support", href: CONTACT_INFO.emailHref },
    ],
  },
  {
    title: "Our Courses",
    links: [
      { label: "Class 7th & 8th (CBSE | BSEB)", href: "/#batches" },
      { label: "Class 9th & 10th (CBSE | BSEB)", href: "/#batches" },
      { label: "Class 11th & 12th (CBSE | BSEB)", href: "/#batches" },
      { label: "Paramedical Entrance", href: "/#batches" },
      { label: "Polytechnic Entrance", href: "/#batches" },
    ],
  },
];

export const SOCIAL_LINKS: FooterLinkItem[] = [
  {
    label: "YouTube",
    href: "https://www.youtube.com/@GURUKULCOACHINGCENTREPATNA",
    isExternal: true,
  },
  { label: "Instagram", href: "https://instagram.com", isExternal: true },
  { label: "Telegram", href: "https://t.me", isExternal: true },
];

export const PRIVACY_POLICY_SECTIONS: LegalSection[] = [
  {
    id: "overview",
    title: "1. Information We Collect",
    paragraphs: [
      `${SITE_BRAND.legalEntity} ("Gurukul", "we", "our", or "us") respects student and parent privacy across the ${SITE_BRAND.appName} (${SITE_BRAND.appPackageId}) and our website (${SITE_BRAND.siteUrl}). We collect only the information required to deliver live classes, test series, PDF notes, and doubt-solving services.`,
    ],
    bullets: [
      "Account details: Student name, phone number or email address, class (Class 7–12), and board preference (CBSE / State Board / BSEB).",
      "Learning activity: Batch enrollments, CBT mock test scores, lecture watch progress, and saved notes.",
      "Doubt solver inputs: Notebook photos or text questions voluntarily submitted to the AI Photo Doubt Tutor for step-by-step academic solutions.",
      "Device & diagnostic data: App version, OS version, crash logs, and push notification tokens to keep classes stable and reliable.",
    ],
  },
  {
    id: "usage",
    title: "2. How We Use Your Information",
    paragraphs: [
      "Your data is used strictly to operate and improve educational services for enrolled and free-tier students:",
    ],
    bullets: [
      "Authenticating your student account via OTP or password and syncing batch access across devices.",
      "Generating class-aware answers in the AI Photo Doubt Tutor and grading CBT mock tests.",
      "Sending class schedules, exam reminders, and important batch announcements.",
      "Providing parent/student academic support and resolving payment or technical queries.",
    ],
  },
  {
    id: "permissions",
    title: "3. App Permissions & Third-Party Services",
    paragraphs: [
      "The Android app requests optional runtime permissions only when you use specific learning features:",
    ],
    bullets: [
      "Camera & Photo Library: Used only when you capture or upload a question photo for the AI Photo Doubt Tutor.",
      "Storage / Offline Downloads: Used to save downloaded PDF notes and offline lecture caches on your device.",
      "Payment Gateways: Course purchases are processed by RBI-compliant payment partners; Gurukul does not store full debit/credit card numbers or UPI PINs.",
      "No sale of personal data: We never sell or rent student personal data to third-party advertisers or data brokers.",
    ],
  },
  {
    id: "children",
    title: "4. Student & Minor Privacy",
    paragraphs: [
      "Our coaching platform serves students in Classes 7–12. For learners under 18 years of age, registration and paid batch enrollments should be carried out with parent or guardian consent. Parents may contact us at any time to review, update, or request deletion of their child's account.",
    ],
  },
  {
    id: "retention-security",
    title: "5. Data Retention, Security & Your Rights",
    paragraphs: [
      "All communications between the Gurukul Learning App and our servers are encrypted over HTTPS/TLS. We retain account and learning records while your account remains active or as required by applicable Indian tax and accounting laws for paid invoices.",
      "You can request access, correction, or complete deletion of your account and associated personal data at any time through our Account Deletion page (/account-deletion) or inside the mobile app.",
    ],
  },
  {
    id: "contact",
    title: "6. Grievance Officer & Contact",
    paragraphs: [
      `For privacy questions or data requests, contact ${SITE_BRAND.legalEntity} at ${CONTACT_INFO.grievanceEmail} or ${CONTACT_INFO.email}, or call ${CONTACT_INFO.phoneDisplay} (${CONTACT_INFO.supportHours}). Address: ${CONTACT_INFO.address}.`,
    ],
  },
];

export const TERMS_SECTIONS: LegalSection[] = [
  {
    id: "acceptance",
    title: "1. Acceptance of Terms",
    paragraphs: [
      `By accessing ${SITE_BRAND.siteUrl} or installing and using the ${SITE_BRAND.appName}, you agree to these Terms & Conditions established by ${SITE_BRAND.legalEntity}. If the student is under 18, a parent or legal guardian must review and accept these terms on the student's behalf.`,
    ],
  },
  {
    id: "accounts",
    title: "2. Student Accounts & Acceptable Use",
    paragraphs: [
      "Each Gurukul account is licensed for individual student learning only. Account sharing, screen recording, or unauthorized redistribution of paid classes and study material is strictly prohibited.",
    ],
    bullets: [
      "Provide accurate class, board, and contact details during registration.",
      "Do not share OTPs, login credentials, or stream links across multiple unrelated users.",
      "Maintain respectful conduct during live classes, doubt threads, and teacher Q&A sessions.",
    ],
  },
  {
    id: "intellectual-property",
    title: "3. Content & Intellectual Property",
    paragraphs: [
      "All live/recorded video lectures, handwritten NCERT/SCERT notes, DPPs, CBT mock test questions, and AI Doubt Tutor explanations provided by Gurukul faculty remain the intellectual property of Gurukul Coaching Centre. Students may view and download PDFs solely for personal exam preparation.",
    ],
  },
  {
    id: "refund-policy",
    title: "4. Batch Fees & Refund Policy",
    paragraphs: [
      "Course fees are displayed transparently in INR before checkout (including GST where applicable). Please try free demo lectures and free mock tests before purchasing a paid batch.",
    ],
    bullets: [
      "Duplicate or failed-transaction debits are refunded automatically to the original payment source within 5–7 business days.",
      "Batch switch requests (e.g., CBSE to BSEB or Class 9 to Class 10) may be requested within 7 days of enrollment by contacting Student Support.",
      "Once full batch access and downloadable PDF modules are unlocked, standard course fees are non-refundable except in verified duplicate payment or technical non-delivery cases.",
    ],
  },
  {
    id: "liability",
    title: "5. Disclaimers & Governing Law",
    paragraphs: [
      "While our 6 senior educators and curriculum tools are designed to maximize board exam readiness, academic outcomes depend on individual student effort and exam performance. These terms are governed by the laws of India, with jurisdiction in Patna, Bihar.",
    ],
  },
  {
    id: "terms-contact",
    title: "6. Support & Inquiries",
    paragraphs: [
      `Need help with a batch, invoice, or account? Email ${CONTACT_INFO.email} or call ${CONTACT_INFO.phoneDisplay} (${CONTACT_INFO.supportHours}).`,
    ],
  },
];

export const ACCOUNT_DELETION_DATA = {
  title: "Account & Data Deletion Request",
  subtitle: `Official Google Play Data Safety deletion portal for ${SITE_BRAND.appName} (${SITE_BRAND.appPackageId})`,
  inAppSteps: [
    `Open the ${SITE_BRAND.appName} on your Android device.`,
    "Go to Profile → Settings → Account & Privacy.",
    "Tap “Delete My Account”, verify with OTP, and confirm permanent deletion.",
  ],
  webSteps: [
    `Submit your registered mobile number or email using the request form below, or email ${CONTACT_INFO.grievanceEmail} from your registered email address with the subject "Account Deletion Request — Gurukul App".`,
    "Our support team verifies ownership via OTP / registered contact within 48 hours.",
    "All eligible personal and learning data is permanently erased within 7 business days.",
  ],
  deletedDataList: [
    "Student profile (name, phone number, email address, class & board preference)",
    "Doubt solver photo uploads and chat history",
    "Saved bookmarks, offline sync tokens, and push notification identifiers",
    "CBT mock test attempt history and app preferences",
  ],
  retainedDataList: [
    "GST tax invoices and payment transaction IDs (retained only when a paid batch was purchased, for up to 8 years as required under Indian financial/tax compliance laws, stripped of active login access).",
    "Anonymized, aggregated crash and analytics counters that cannot identify an individual student.",
  ],
  slaNotice:
    "Once verified, account deactivation is immediate and permanent deletion completes within 7 business days. Deleted accounts and batch enrollments cannot be restored.",
};
