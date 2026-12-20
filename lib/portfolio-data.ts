export const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" }
];

export const profileLinks = {
  linkedin: "https://www.linkedin.com/in/ahmad-niknam/",
  github: "https://github.com/AhmadNiknam",
  email: "mailto:contact@ahmadniknam.com",
  emailLabel: "contact@ahmadniknam.com"
};

export const heroEyebrow = "INFORMATION SECURITY · IT GOVERNANCE · ENTERPRISE SYSTEMS";

/** Line breaks tuned for the Hero headline layout */
export const heroHeadlineLines = [
  "Enterprise Cybersecurity,",
  "Identity Governance, and",
  "IT Systems Administration"
] as const;

export const heroBadges = [
  "AZ-104 Certified",
  "Microsoft Entra ID & M365",
  "Zero Trust & Least Privilege"
] as const;

export const heroProfileImageSrc = "/profile-ahmad-2026-v2.jpg";

export const heroCard = {
  name: "Ahmad Niknam",
  role: "Information Security & IT Systems Administrator",
  company: "ASI Engineering",
  location: "Regina, Saskatchewan",
  statusLabel: "Microsoft Certified · AZ-104"
} as const;

export const aboutHighlights = [
  {
    code: "01",
    maturity: "Current Focus",
    title: "Information Security & Governance",
    description:
      "Supporting security policies, risk assessments, access reviews, remediation tracking, and compliance readiness guided by Zero Trust and Least Privilege principles."
  },
  {
    code: "02",
    maturity: "Current Focus",
    title: "Cloud, Identity & M365 Security",
    description:
      "Administering Microsoft Azure, Entra ID, Azure RBAC, Key Vault, SharePoint Online, Exchange Online, Teams, and Power Platform with a governance-first mindset."
  },
  {
    code: "03",
    maturity: "Established Expertise",
    title: "Enterprise Infrastructure & Operations",
    description:
      "Over 10 years supporting Windows Server, Active Directory, DNS/DHCP, VPN, networking, monitoring, and multi-site enterprise technical operations."
  },
  {
    code: "04",
    maturity: "Ongoing Initiatives",
    title: "Endpoint, Automation & Access Maturity",
    description:
      "Building PowerShell and Microsoft Graph governance automation while supporting Defender, Intune, MDM compliance, Conditional Access, and GitHub access hardening initiatives."
  }
] as const;

export const supportingCredentials = [
  {
    title: "Microsoft Certified: Azure Administrator Associate (AZ-104)",
    issuer: "Microsoft",
    issued: "Certified",
    description:
      "Validated administration across Azure identity, governance, storage, compute, virtual networking, and monitoring."
  },
  {
    title: "WES-Verified Academic Credentials",
    issuer: "World Education Services (WES)",
    issued: "May 2026",
    description:
      "Bachelor’s and Master’s academic credentials completed internationally and verified by World Education Services for Canadian credential recognition."
  }
] as const;

export type SkillGroup = {
  title: string;
  icon: "sec" | "iam" | "m365" | "inf" | "aut" | "end";
  code: string;
  maturity: "Core Expertise" | "Current Focus" | "Developing Initiatives";
  summary: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Information Security and Governance",
    icon: "sec",
    code: "SEC",
    maturity: "Current Focus",
    summary:
      "Security posture, access governance, and risk-informed practices aligned with Zero Trust and Least Privilege.",
    skills: [
      "Security Policies & Standards",
      "Risk Assessments & Remediation",
      "Access Reviews & Governance",
      "Zero Trust & Least Privilege",
      "Compliance Readiness",
      "GitHub Access Governance"
    ]
  },
  {
    title: "Identity and Cloud Security",
    icon: "iam",
    code: "IAM",
    maturity: "Current Focus",
    summary:
      "Cloud identity and resource security administration across Microsoft Azure and Microsoft Entra ID.",
    skills: [
      "Microsoft Azure (AZ-104)",
      "Microsoft Entra ID",
      "Azure RBAC & Key Vault",
      "MFA, SSO & App Registrations",
      "Enterprise Apps & Service Principals",
      "Conditional & Privileged Access initiatives"
    ]
  },
  {
    title: "Microsoft 365 and Platform Governance",
    icon: "m365",
    code: "M36",
    maturity: "Current Focus",
    summary:
      "Permissions, information governance, and structured administration across Microsoft 365 workloads.",
    skills: [
      "SharePoint Online Governance",
      "Exchange Online & Teams",
      "Power Apps & Power Automate",
      "Dataverse Governance",
      "Role & Permission Reviews",
      "Administrative Documentation"
    ]
  },
  {
    title: "Enterprise Infrastructure and Networking",
    icon: "inf",
    code: "INF",
    maturity: "Core Expertise",
    summary:
      "Over a decade of foundational experience keeping enterprise servers, directories, and networks resilient.",
    skills: [
      "Windows Server & Active Directory",
      "DNS, DHCP & Core Services",
      "VPN, Routing & Switching",
      "Virtualization & Backup",
      "PRTG Monitoring & Alerting",
      "Multi-Site IT Operations"
    ]
  },
  {
    title: "Security and IT Automation",
    icon: "aut",
    code: "AUT",
    maturity: "Core Expertise",
    summary:
      "Repeatable PowerShell reporting, Graph API workflows, and secure deployment practices for web systems.",
    skills: [
      "PowerShell & Graph API",
      "Microsoft Graph & PnP PowerShell",
      "GitHub Actions & Version Control",
      "Read-Only Audit Reporting",
      "Next.js, Vercel & Supabase",
      "Freshservice, Jira & ServiceNow familiarity"
    ]
  },
  {
    title: "Endpoint Security and Management Initiatives",
    icon: "end",
    code: "END",
    maturity: "Developing Initiatives",
    summary:
      "Supporting endpoint protection, device management, and baseline compliance across enterprise fleets.",
    skills: [
      "Microsoft Defender initiatives",
      "Microsoft Intune",
      "Apple Business Manager",
      "MDM & Device Compliance",
      "Endpoint Hardening Support",
      "Operational Security Readiness"
    ]
  }
];

export type PortfolioProject = {
  title: string;
  date?: string;
  associatedWith?: string;
  status?: string;
  purpose: string;
  implementation: string;
  impact: string;
  tags: string[];
  githubUrl?: string;
  repoNote?: string;
};

export const projects: PortfolioProject[] = [
  {
    title: "M365 Read-Only Audit Toolkit",
    status: "Security & Governance",
    purpose:
      "Enable safe, read-only visibility into Microsoft 365 tenant posture for user inventory, sign-in methods, licensing, and directory role reviews.",
    implementation:
      "Built with PowerShell and Microsoft Graph using non-destructive read-only queries and structured exportable reporting.",
    impact:
      "Supports least-privilege and periodic access review workflows without modifying tenant configuration.",
    tags: ["PowerShell", "Microsoft Graph", "Entra ID", "Governance"],
    githubUrl: "https://github.com/AhmadNiknam"
  },
  {
    title: "Server Health Sentinel",
    status: "Operational Resilience",
    purpose:
      "Standardize health and readiness checks across hybrid on-premises and Azure server environments.",
    implementation:
      "Automated PowerShell assessment script generating readiness scoring, risk indicators, and structured HTML/CSV reports.",
    impact:
      "Improves operational visibility into server readiness, service risk, and maintenance prioritization.",
    tags: ["PowerShell", "Azure VM", "Windows Server", "Reporting"],
    githubUrl: "https://github.com/AhmadNiknam"
  },
  {
    title: "Hybrid Network Correlator",
    status: "Incident Visibility",
    purpose:
      "Consolidate fragmented network troubleshooting signals across Azure and on-premises infrastructure.",
    implementation:
      "PowerShell and JSON-based correlation utility featuring evidence-based ranking and structured alert workflows.",
    impact:
      "Connects scattered diagnostic signals into clearer, repeatable incident evidence for investigation.",
    tags: ["Azure Monitor", "PowerShell", "JSON", "Networking"],
    githubUrl: "https://github.com/AhmadNiknam"
  },
  {
    title: "Research Group Web Systems Support",
    date: "Feb 2026 – Present",
    associatedWith: "University of Regina",
    status: "Ongoing",
    purpose:
      "Support reliable publishing, form-based submissions, and administrative continuity for three University of Regina research groups.",
    implementation:
      "Ongoing website maintenance, web form development, GitHub and Vercel configuration, deployment troubleshooting, and continuity documentation.",
    impact:
      "Maintains organized, documented web delivery and dependable administrative workflows.",
    tags: ["Next.js", "React", "GitHub", "Vercel", "Documentation"],
    repoNote: "Institutional web systems — repository not public."
  }
];

export const experienceItems = [
  {
    role: "Information Security and IT Systems Administrator",
    company: "ASI Engineering · Permanent Full-time",
    location: "Regina, Saskatchewan, Canada · On-site",
    period: "Nov 2026 – Present",
    summary:
      "Responsible for information security, IT systems administration, cloud security, and IT governance across ASI Engineering and ASI Software, with a focus on cybersecurity maturity, operational resilience, and secure enterprise infrastructure.",
    highlights: [
      "Support security policies, risk management, assessments, access reviews, remediation, compliance readiness, and organizational governance guided by Zero Trust and Least Privilege.",
      "Administer Microsoft Azure, Microsoft Entra ID, Azure RBAC, Azure Key Vault, secrets management, and cloud resource security.",
      "Manage identity and application access governance, including MFA, SSO, Enterprise Applications, App Registrations, Service Principals, and API permissions, and support privileged access, Conditional Access, and emergency access initiatives.",
      "Support endpoint protection, threat prevention, and device security initiatives involving Microsoft Defender, Microsoft Intune, Apple Business Manager, MDM, and device compliance.",
      "Administer Microsoft 365, including SharePoint Online, Exchange Online, Microsoft Teams, Power Apps, Power Automate, and Dataverse, with a focus on permissions, information governance, and business process automation.",
      "Develop administrative automation and governance workflows using PowerShell, Microsoft Graph API, Microsoft Graph PowerShell, and PnP PowerShell.",
      "Support GitHub authentication hardening, repository access governance, account security, and enterprise security assessments.",
      "Support enterprise IT infrastructure, centralized governance platforms, approval workflows, and operational improvements, and collaborate with executive leadership on security strategy, governance frameworks, and cybersecurity roadmaps."
    ]
  },
  {
    role: "IT Systems Support Specialist",
    company: "University of Regina · Permanent Part-time",
    location: "Regina, Saskatchewan, Canada · Hybrid",
    period: "Feb 2026 – Present",
    summary:
      "Support web systems, forms, deployment workflows, and technical coordination for University of Regina research group websites and related administrative processes.",
    highlights: [
      "Designed and maintained websites for three University of Regina research groups.",
      "Developed web forms for user submissions and administrative workflows.",
      "Configured and maintained web system components using GitHub and Vercel.",
      "Documented technical steps, updates, and workflow notes for continuity."
    ]
  },
  {
    role: "IT Support Trainee – Career Enhancement Program",
    company: "Saskatchewan Polytechnic · Contract Full-time",
    location: "Regina, Saskatchewan, Canada · On-site",
    period: "Sep 2025 – Feb 2026",
    summary:
      "Full-time professional training program focused on job-ready IT support skills, workplace communication, Microsoft 365, and support operations in Canada.",
    highlights: [
      "Practiced IT support fundamentals including troubleshooting, ticket handling, and end-user support.",
      "Worked with Microsoft 365 applications such as Outlook, Teams, and OneDrive in workplace contexts.",
      "Strengthened customer service, communication, and handling of end-user requests.",
      "Developed documentation, reporting, job search, and interview preparation skills for IT roles."
    ]
  },
  {
    role: "Remote IT Support Technician",
    company: "Arain Fars Company · On-Call",
    location: "Iran · Remote",
    period: "Jan 2023 – Nov 2025",
    summary:
      "Provided remote IT support for Windows Server environments, user access, connectivity, printers, workstations, and core infrastructure services.",
    highlights: [
      "Supported Windows Server environments, user account management, and connectivity remotely.",
      "Troubleshot workstation, printer, and network issues using remote tools and phone support.",
      "Monitored system health with PRTG, addressed alerts, and supported service availability.",
      "Documented support activity and escalated infrastructure issues with clear context."
    ]
  },
  {
    role: "IT Support Specialist – Systems & Network Support",
    company: "Iranian Blood Transfusion Organization · Permanent Full-time",
    location: "Shiraz, Fars Province, Iran",
    period: "Nov 2015 – Dec 2022",
    summary:
      "Delivered comprehensive technical support for users, branches, Windows infrastructure, network connectivity, and operational IT services.",
    highlights: [
      "Delivered technical support for 500+ users across multiple locations.",
      "Troubleshot LAN, Wi-Fi, VPN, DNS, and DHCP issues; conducted field network tasks.",
      "Supported Windows Server tasks, user access, file services, monitoring, and operational continuity."
    ]
  },
  {
    role: "Information Technology Support Specialist",
    company: "Iranian Blood Transfusion Organization · Contract Full-time",
    location: "Shiraz County, Fars Province, Iran",
    period: "Jan 2013 – Nov 2015",
    summary:
      "Provided front-line IT support for Windows systems, printers, software applications, and user access requests.",
    highlights: [
      "Delivered front-line IT support for Windows systems, printers, and software applications.",
      "Assisted users through in-person, phone, and remote support to reduce downtime.",
      "Managed basic Active Directory tasks and documented recurring support steps."
    ]
  },
  {
    role: "Junior IT Support Assistant",
    company: "Iranian Blood Transfusion Organization · Contract Full-time",
    location: "Iran",
    period: "Jan 2012 – Jan 2013",
    summary:
      "Supported senior IT staff with basic desktop support, equipment checks, documentation, and routine troubleshooting.",
    highlights: [
      "Assisted senior IT staff with desktop setups and basic hardware troubleshooting.",
      "Conducted equipment checks, workstation preparation, and cabling documentation.",
      "Provided routine support for computer, printer, and software issues."
    ]
  }
];

/**
 * Preserved (unmounted) data for the legacy WebDesignServices component and /samples/* demos.
 * Not rendered on the public homepage.
 */
export const serviceAudiences = [
  {
    title: "IT Professionals",
    description:
      "Technical profile, certifications, projects, GitHub or LinkedIn links, and contact information.",
    actionLabel: "View IT Demo",
    href: "/samples/it-professional-portfolio"
  },
  {
    title: "Students & Researchers",
    description:
      "Education, research work, publications, academic projects, thesis topic, and professional contact details.",
    actionLabel: "View Researcher Demo",
    href: "/samples/graduate-researcher-portfolio"
  },
  {
    title: "Job Seekers & Newcomers",
    description:
      "Canadian-style professional summary, transferable skills, selected experience, projects, and LinkedIn connection.",
    actionLabel: "View Career Demo",
    href: "/samples/newcomer-career-portfolio"
  },
  {
    title: "Project Managers & Consultants",
    description:
      "Services, certifications, case studies, tools, project outcomes, and inquiry call to action.",
    actionLabel: "View Consultant Demo",
    href: "/samples/project-manager-consultant-portfolio"
  }
] as const;

export const serviceProcessSteps = [
  {
    title: "Discovery",
    description:
      "Understand goals, audience, background, and the right structure for the portfolio website."
  },
  {
    title: "Content Structure",
    description:
      "Organize core sections such as About, Skills, Projects, Services, Experience, and Contact."
  },
  {
    title: "Design & Build",
    description:
      "Build a clean, responsive, accessible site with understated visual polish and strong performance."
  },
  {
    title: "Review & Publish",
    description:
      "Test across screen sizes, review copy accuracy, and prepare deployment and LinkedIn sharing."
  }
] as const;
