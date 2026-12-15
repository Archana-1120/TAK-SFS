import {
  BellRing,
  Building2,
  ChefHat,
  ClipboardCheck,
  Factory,
  FileBadge2,
  FileSearch,
  FileSpreadsheet,
  FlaskConical,
  FolderLock,
  GraduationCap,
  Headphones,
  Hotel,
  Laptop,
  Layers,
  Link2,
  PhoneCall,
  Play,
  SearchCheck,
  Send,
  Settings,
  ShieldCheck,
  ShoppingCart,
  Store,
  Tag,
  Trophy,
  Utensils,
  Users,
  Wrench,
  BarChart3,
  type LucideIcon,
} from "lucide-react";

export interface PlatformModule {
  id: string;
  label: string;
  shortDesc: string;
  title: string;
  description: string;
  bullets: string[];
  ctaText: string;
  ctaHref: string;
  image: string;
  caption: string;
  badge: string;
  icon: LucideIcon;
  disclaimer?: string;
}

export const PLATFORM_MODULES: PlatformModule[] = [
  {
    id: "tak-safe",
    label: "TAK Safe",
    shortDesc: "Manage documents with expiry reminders",
    title: "All Your Compliance Documents. One Secure Digital Space.",
    description:
      "Organize, store and manage your food safety and regulatory documents through TAK Safe. Keep important records accessible while monitoring document validity and review status.",
    bullets: [
      "Centralized document storage",
      "Organized document categories",
      "Expiry date monitoring",
      "Document review & status tracking",
    ],
    ctaText: "Explore TAK Safe",
    ctaHref: "#taksafe",
    image: "/heroimages/ReviewPage.png",
    caption: "TAK Safe — Web Document Review & Validity Tracking",
    badge: "Web Workspace",
    icon: FolderLock,
  },
  {
    id: "daily-qc",
    label: "Daily QC",
    shortDesc: "Record and track daily quality checks",
    title: "Make Food Safety a Daily Habit.",
    description:
      "Maintain consistent food safety practices through structured daily quality control activities. Record checks, monitor completion and build a disciplined approach across operations.",
    bullets: [
      "Digital daily QC checklists",
      "Hygiene and quality monitoring",
      "QC completion tracking",
      "Centralized QC visibility",
    ],
    ctaText: "Explore Daily QC",
    ctaHref: "/enquiry",
    image: "/heroimages/fbo-dashboard.jpg",
    caption: "Daily Food Safety Check & Completion Overview",
    badge: "Web Workspace",
    icon: ClipboardCheck,
  },
  {
    id: "log-sheets",
    label: "Digital Log Sheets",
    shortDesc: "Maintain standardized log sheets",
    title: "Replace Scattered Records with Organized Digital Log Sheets.",
    description:
      "Maintain your food safety and operational records digitally. Give authorized users a structured way to record, manage and review routine activities.",
    bullets: [
      "Digital log sheet management",
      "Structured operational records",
      "Daily record maintenance",
      "Improved monitoring & traceability",
    ],
    ctaText: "Explore Log Sheets",
    ctaHref: "/enquiry",
    image: "/heroimages/log-sheets.png",
    caption: "Structured Digital Log Sheets & Traceability",
    badge: "Digital Logs",
    icon: FileSpreadsheet,
  },
  {
    id: "internal-audit",
    label: "Internal Audit",
    shortDesc: "Plan audits, track observations and corrective actions",
    title: "Audit. Identify. Correct. Improve.",
    description:
      "Bring your internal audit activities into a structured digital workflow. Enable auditors to conduct inspections, document findings and submit non-compliance observations for corrective action.",
    bullets: [
      "Digital internal audit management",
      "Structured audit inspections",
      "Non-compliance submission",
      "Corrective action tracking",
    ],
    ctaText: "Explore Internal Audit",
    ctaHref: "#audit",
    image: "/heroimages/audit-category.png",
    caption: "Internal Audit Observations & Corrective Actions",
    badge: "Audit Desktop",
    icon: SearchCheck,
  },
  {
    id: "tak-score",
    label: "TAK Score",
    shortDesc: "Assess and improve your food safety compliance score",
    title: "Turn Compliance Efforts into Measurable Insights.",
    description:
      "TAK Score provides an analytical indication of your business's compliance reliability and preparedness based on relevant documentation and compliance practices.",
    bullets: [
      "Validity of compliance documents",
      "Renewal timelines & discipline",
      "Audit observations & resolution",
      "Consistency of practices",
    ],
    ctaText: "Explore TAK Score",
    ctaHref: "#score",
    image: "/users/WebMobile.png",
    caption: "Real-Time Compliance Score on Web & Companion App",
    badge: "Web Primary",
    icon: Trophy,
    disclaimer:
      "TAK Score is a proprietary compliance reliability indicator. It is not a government certification, regulatory approval or official FSSAI rating.",
  },
  {
    id: "corporate-branch",
    label: "Corporate & Branch",
    shortDesc: "Oversee multi-branch compliance centrally",
    title: "One Corporate Dashboard. Complete Branch Visibility.",
    description:
      "Oversee multiple branches and franchise locations from one centralized web workspace. Monitor documents, daily QC, log sheets and branch readiness at a glance.",
    bullets: [
      "Centralized corporate dashboard",
      "Multiple branch management",
      "Branch-wise document monitoring",
      "QC & log sheet oversight",
    ],
    ctaText: "Explore Branch Control",
    ctaHref: "#corporate",
    image: "/heroimages/dashboard.png",
    caption: "Centralized Multi-Branch Web Dashboard",
    badge: "Enterprise Web",
    icon: Building2,
  },
  {
    id: "service-requests",
    label: "TAK Services",
    shortDesc: "Submit & track compliance service requests",
    title: "Professional Food Safety Services, One Request Away.",
    description:
      "Access food safety and regulatory support through TAK Assure. Submit licensing, lab testing, audit, training and consultancy requests in one place.",
    bullets: [
      "Submit service requests",
      "Real-time request tracking",
      "Centralized service management",
      "Direct access to TAK specialists",
    ],
    ctaText: "Explore TAK Services",
    ctaHref: "#services",
    image: "/images/lab-consultancy.jpg",
    caption: "Licensing, Testing, Training & Consultancy Support",
    badge: "Support Portal",
    icon: Headphones,
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: "1",
    title: "Connect",
    description: "Set up your business and branches in minutes.",
    icon: Link2,
  },
  {
    step: "2",
    title: "Configure",
    description: "Organize documents and choose compliance modules.",
    icon: Settings,
  },
  {
    step: "3",
    title: "Operate",
    description: "Manage daily QC, log sheets and internal audits.",
    icon: Play,
  },
  {
    step: "4",
    title: "Track",
    description: "Monitor compliance, TAK Score and insights.",
    icon: BarChart3,
  },
];

export const WEB_HIGHLIGHTS = [
  "Centralized business management",
  "Multi-branch oversight",
  "Document management",
  "Daily QC & log sheet monitoring",
  "Internal audit management",
  "Compliance insights & reporting",
];

export const MOBILE_HIGHLIGHTS = [
  "Convenient access to activities",
  "On-site QC check submissions",
  "Document capture & uploads",
  "Instant compliance alerts",
];

export const SETUP_SLIDES = {
  web: [
    {
      title: "Web Setup – Step 1: Business Profile",
      description:
        "Enter your business details including name, state, district, nature of business, GSTIN and address.",
      image: "/slider/web-setup-1.png",
    },
    {
      title: "Web Setup – Step 2: Business Category",
      description:
        "Select the specific food business category to automatically assign applicable compliance checklists.",
      image: "/slider/web-setup-2.png",
    },
    {
      title: "Web Setup – Step 3: License Status",
      description:
        "Record whether you already hold an FSSAI license, have applied, or need assistance.",
      image: "/slider/web-setup-3.png",
    },
  ],
  mobile: [
    {
      title: "Mobile Companion – Business Setup",
      description:
        "Access your profile setup and business details right from your Android companion app.",
      image: "/slider/Profile-setup-1.png",
    },
    {
      title: "Mobile Companion – Category Selection",
      description:
        "Select your food business operation type on-site to keep records aligned.",
      image: "/slider/Profile-setup-2.png",
    },
    {
      title: "Mobile Companion – License Tracking",
      description:
        "Track license status and upload documents directly from the floor.",
      image: "/slider/Profile-setup-3.png",
    },
  ],
};

export const STAKEHOLDERS = [
  {
    role: "Food Business Operators (FBOs)",
    description: "Restaurants, cloud kitchens, caterers and food outlets",
    icon: Store,
  },
  {
    role: "Corporate Teams",
    description: "Manage and monitor food safety across multiple branches",
    icon: Building2,
  },
  {
    role: "Internal Auditors",
    description: "Conduct audits, track findings and ensure compliance",
    icon: ClipboardCheck,
  },
  {
    role: "TAK Admin",
    description: "Configure, control and manage the platform",
    icon: Laptop,
  },
];

export const CORPORATE_CAPABILITIES = [
  {
    title: "Branch Management",
    text: "Organize and oversee multiple branches and franchise locations.",
  },
  {
    title: "Document Oversight",
    text: "Monitor document availability, validity and review status across branches.",
  },
  {
    title: "QC Monitoring",
    text: "Review daily QC activities and completion across business locations.",
  },
  {
    title: "Log Sheet Oversight",
    text: "Maintain visibility into operational records from different branches.",
  },
  {
    title: "Compliance Monitoring",
    text: "Identify pending activities and branches that require attention.",
  },
];

export const AUDIT_STEPS = [
  {
    step: "01",
    title: "Initiate Audit",
    description:
      "Conduct an internal audit for the assigned business or location.",
    icon: ClipboardCheck,
    panelStatus: "Audit Assigned • Store #04 (Indiranagar)",
    checklist: [
      { item: "FSSAI Display & License Copy", state: "Checked" },
      { item: "Temperature Log Verification", state: "In Progress" },
      { item: "Food Handler Hygiene Standards", state: "Pending" },
    ],
  },
  {
    step: "02",
    title: "Record Findings",
    description: "Document observations and identify non-compliances.",
    icon: FileSearch,
    panelStatus: "Observations Logged • 1 Non-Compliance Flagged",
    checklist: [
      { item: "Cold Room Seal Integrity", state: "Observation Added" },
      { item: "Dry Store FIFO Labelling", state: "Compliant" },
      { item: "Sanitizer Concentration Test", state: "Compliant" },
    ],
  },
  {
    step: "03",
    title: "Submit Audit",
    description: "Submit audit findings through the platform.",
    icon: Send,
    panelStatus: "Submitted to Unit Manager & Quality Lead",
    checklist: [
      { item: "Audit Summary & Evidence Attached", state: "Submitted" },
      { item: "Non-Compliance Notification Sent", state: "Delivered" },
      { item: "Action Due Date Assigned", state: "Tracked" },
    ],
  },
  {
    step: "04",
    title: "Correct Non-Compliances",
    description: "Record corrective actions against identified issues.",
    icon: Wrench,
    panelStatus: "Corrective Action Submitted with Proof",
    checklist: [
      { item: "Replaced Chiller Door Gasket", state: "Fixed" },
      { item: "Staff Refresher Briefing Logged", state: "Uploaded" },
      { item: "Follow-up Check Completed", state: "Ready for Review" },
    ],
  },
  {
    step: "05",
    title: "Review & Close",
    description: "Review correction progress and maintain audit records.",
    icon: FileBadge2,
    panelStatus: "Verified & Closed • Audit Trail Archived",
    checklist: [
      { item: "Corrective Action Verified", state: "Approved" },
      { item: "Non-Compliance Status", state: "Closed" },
      { item: "Permanent Audit History", state: "Archived" },
    ],
  },
];

export const SUGGESTED_DOCUMENTS = [
  "FSSAI Licenses",
  "Food Testing Reports",
  "Water Testing Reports",
  "Pest Control Agreements",
  "Approved Vendor Lists",
  "Employee Medical Certificates",
  "Training Certificates",
  "Equipment Calibration Reports",
  "FoSTaC Certificates",
  "Other food safety records",
];

export const DEMO_LIBRARY_DOCS = [
  {
    name: "FSSAI State License — Main Unit",
    category: "Statutory",
    expiry: "18 Dec 2026",
    status: "Verified",
    badge: "bg-compliance-light text-compliance",
  },
  {
    name: "Potable Water NABL Test Report",
    category: "Lab Reports",
    expiry: "04 Aug 2026",
    status: "Reviewed",
    badge: "bg-gold-100 text-gold-deep",
  },
  {
    name: "Pest Control Service Agreement",
    category: "Facility",
    expiry: "12 May 2026",
    status: "Expiring Soon",
    badge: "bg-maroon-50 text-maroon",
  },
  {
    name: "FoSTaC Supervisor Certificate",
    category: "Training",
    expiry: "30 Mar 2027",
    status: "Verified",
    badge: "bg-compliance-light text-compliance",
  },
];

export const SCORE_FACTORS = [
  "Validity of compliance documents",
  "Renewal timelines",
  "Daily hygiene discipline",
  "Audit observations",
  "Issue resolution",
  "Consistency of compliance practices",
];

export const TAK_SERVICES = [
  {
    title: "Licensing & Renewals",
    description:
      "Assistance with FSSAI licensing, registration and renewal requirements.",
    icon: ShieldCheck,
  },
  {
    title: "Food & Water Testing",
    description:
      "Connect with appropriate testing services for food quality and water safety requirements.",
    icon: FlaskConical,
  },
  {
    title: "Audit Support",
    description:
      "Professional support for internal and external audit preparation.",
    icon: ClipboardCheck,
  },
  {
    title: "Food Safety Training",
    description:
      "Training and guidance to strengthen food safety awareness and practices.",
    icon: GraduationCap,
  },
  {
    title: "Food Safety Consultancy",
    description:
      "Professional guidance for food safety and regulatory compliance requirements.",
    icon: PhoneCall,
  },
  {
    title: "Labelling & Documentation",
    description:
      "Support with food product labelling and regulatory documentation requirements.",
    icon: Tag,
  },
];

export const INDUSTRIES = [
  {
    title: "Restaurants & Cloud Kitchens",
    image: "/users/cloud.png",
    icon: Utensils,
  },
  {
    title: "Hotels & Hospitality",
    image: "/users/FoodBusiness.jpg",
    icon: Hotel,
  },
  {
    title: "Food Manufacturing",
    image: "/services/manufature.png",
    icon: Factory,
  },
  {
    title: "Catering Businesses",
    image: "/services/foodservice.png",
    icon: ChefHat,
  },
  {
    title: "Food Retailers & Distributors",
    image: "/services/salesretails.jpg",
    icon: ShoppingCart,
  },
  {
    title: "Franchise & Multi-Location",
    image: "/images/corporate-branches.jpg",
    icon: Building2,
  },
];

export const WHY_CHOOSE_PILLARS = [
  {
    title: "Centralized Management",
    description:
      "Bring documents, QC activities, log sheets and audits together in one platform.",
    icon: Layers,
  },
  {
    title: "Multi-Branch Visibility",
    description:
      "Help corporate teams oversee food safety activities across multiple locations.",
    icon: Building2,
  },
  {
    title: "Proactive Monitoring",
    description:
      "Track document validity and compliance activities to identify upcoming requirements.",
    icon: BellRing,
  },
  {
    title: "Structured Audit Management",
    description:
      "Maintain audit findings and corrective action records through a digital workflow.",
    icon: ClipboardCheck,
  },
  {
    title: "Role-Based Workspaces",
    description:
      "Dedicated access for FBOs, corporate teams, auditors and TAK administrators.",
    icon: Users,
  },
  {
    title: "Professional Food Safety Support",
    description:
      "Access TAK's professional services for licensing, testing, training, audits and consultancy.",
    icon: Headphones,
  },
];

// export const FAQS = [
//   {
//     q: "What is TAK Assure?",
//     a: "TAK Assure is a digital food safety and compliance management platform designed to help food businesses organize regulatory documents, monitor compliance activities, maintain digital records and manage food safety operations.",
//   },
//   {
//     q: "Who can use TAK Assure?",
//     a: "TAK Assure supports Food Business Operators (FBOs), corporate and franchise management teams, internal auditors and TAK administrators.",
//   },
//   {
//     q: "Is TAK Assure available on the web?",
//     a: "Yes. TAK Assure is primarily a web-based platform for centralized business and compliance management, alongside its secondary companion mobile application.",
//   },
//   {
//     q: "Can I manage multiple branches using TAK Assure?",
//     a: "Yes. The corporate management module enables authorized corporate users to oversee multiple branches and monitor their documents, QC activities and log sheets.",
//   },
//   {
//     q: "What is TAK Safe?",
//     a: "TAK Safe is the digital document storage feature within TAK Assure. It allows businesses to organize and manage important food safety and compliance documents.",
//   },
//   {
//     q: "Can TAK Assure track document expiry dates?",
//     a: "Yes. The platform supports document validity monitoring and expiry alerts to help businesses keep track of upcoming renewals.",
//   },
//   {
//     q: "What is TAK Score?",
//     a: "TAK Score is a proprietary compliance reliability indicator that provides an analytical view of a business's compliance readiness based on relevant documentation and compliance practices. It is not an official government certification or FSSAI rating.",
//   },
//   {
//     q: "Can internal audits be conducted through TAK Assure?",
//     a: "Yes. The Internal Audit module supports structured audits, submission of observations and non-compliances, and corrective action management.",
//   },
//   {
//     q: "Can I request food safety services through TAK Assure?",
//     a: "Yes. Businesses can submit service requests for available TAK services, including licensing assistance, testing, audit support, training and consultancy.",
//   },
//   {
//     q: "Does TAK Assure replace FSSAI inspections or approvals?",
//     a: "No. TAK Assure is an independent compliance management and support platform. It does not replace statutory obligations, government inspections, approvals or regulatory decisions.",
//   },
// ];
