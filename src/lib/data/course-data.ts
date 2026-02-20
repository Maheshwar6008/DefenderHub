// Course Data Structure for Microsoft Defender Training Platform (SC-200)

export interface TrainerNote {
    talkingPoints: string[];
    realExamples: string[];
    questionsToAsk: string[];
}

export interface Lesson {
    id: string;
    title: string;
    slug: string;
    duration: string;
    content: {
        explanation: string[];
        keyPoints: string[];
        architecture?: {
            title: string;
            steps: {
                step: number;
                title: string;
                description: string;
                icon?: string;
            }[];
        };
        whyItMatters: string;
        commonMistakes: string[];
        interviewTips: string[];
        examTips: string[];
    };
    trainerNotes: TrainerNote;
    completed?: boolean;
}

export interface Module {
    id: string;
    title: string;
    slug: string;
    description: string;
    icon: string;
    lessons: Lesson[];
    duration: string;
}

export interface CourseData {
    title: string;
    subtitle: string;
    trainer: {
        name: string;
        title: string;
        email: string;
        linkedin?: string;
    };
    duration: string;
    prerequisites: string[];
    whatYouWillLearn: string[];
    targetAudience: string[];
    modules: Module[];
}

export const courseData: CourseData = {
    title: "Microsoft Defender",
    subtitle: "Security Operations & Threat Detection for the Modern SOC",
    trainer: {
        name: "Maheshwar",
        title: "Infrastructure & Cloud Administrator (HCLTech)",
        email: "maheshwarkumar5629@gmail.com",
        linkedin: "https://www.linkedin.com/in/maheshwar-kumar-0092832b7/",
    },
    duration: "10-14 hours",
    prerequisites: [
        "Basic understanding of Microsoft 365 and Azure services",
        "Familiarity with security concepts and threat landscapes",
        "Understanding of networking fundamentals (TCP/IP, DNS, HTTP)",
        "Basic experience with Windows Server and Active Directory",
    ],
    whatYouWillLearn: [
        "Understand the Microsoft Defender security product family and XDR architecture",
        "Investigate and respond to incidents using Microsoft Defender XDR portal",
        "Configure and manage Microsoft Defender for Endpoint protection",
        "Detect and respond to email and collaboration threats with Defender for Office 365",
        "Monitor identity-based attacks using Defender for Identity",
        "Protect cloud workloads with Microsoft Defender for Cloud",
        "Build SIEM solutions with Microsoft Sentinel including KQL queries",
        "Perform proactive threat hunting and leverage Security Copilot",
    ],
    targetAudience: [
        "Security Operations Center (SOC) Analysts",
        "Security Engineers and Incident Responders",
        "Cloud Security Architects",
        "IT Administrators moving into security roles",
        "Professionals preparing for SC-200 certification",
    ],
    modules: [
        {
            id: "module-1",
            title: "Introduction to Microsoft Defender",
            slug: "introduction",
            description: "Understanding Microsoft's security ecosystem, SOC fundamentals, and the Defender product family",
            icon: "Shield",
            duration: "1.5 hours",
            lessons: [
                {
                    id: "lesson-1-1",
                    title: "The Modern Security Operations Center",
                    slug: "modern-soc",
                    duration: "20 mins",
                    content: {
                        explanation: [
                            "A Security Operations Center (SOC) is the centralized function within an organization responsible for monitoring, detecting, investigating, and responding to cybersecurity threats. Modern SOCs have evolved from reactive alert-monitoring teams to proactive threat-hunting organizations that leverage automation and AI.",
                            "The SOC operates using a tiered model: Tier 1 analysts handle initial alert triage and basic incident response, Tier 2 analysts perform deeper investigation and threat analysis, and Tier 3 analysts focus on advanced threat hunting and security engineering.",
                            "Microsoft's security stack provides an integrated platform for SOC operations, combining Extended Detection and Response (XDR) with Security Information and Event Management (SIEM) through Microsoft Defender XDR and Microsoft Sentinel.",
                        ],
                        keyPoints: [
                            "SOC is the nerve center for organizational cybersecurity operations",
                            "Tiered analyst model: T1 (triage), T2 (investigation), T3 (hunting)",
                            "XDR provides correlated detection across endpoints, email, identity, and cloud",
                            "SIEM aggregates logs from all sources for centralized monitoring",
                            "Microsoft combines XDR + SIEM in a unified security operations platform",
                        ],
                        architecture: {
                            title: "Modern SOC Architecture",
                            steps: [
                                { step: 1, title: "Data Sources", description: "Endpoints, email, identity, cloud, network logs", icon: "Database" },
                                { step: 2, title: "SIEM (Sentinel)", description: "Log aggregation, correlation, analytics", icon: "Radar" },
                                { step: 3, title: "XDR (Defender)", description: "Automated detection and response across domains", icon: "Crosshair" },
                                { step: 4, title: "SOC Analysts", description: "Triage, investigate, hunt, and respond", icon: "Users" },
                                { step: 5, title: "Automation", description: "Playbooks and SOAR for automated response", icon: "Zap" },
                            ],
                        },
                        whyItMatters: "Organizations face an average of 1,168 attacks per week. Without a well-structured SOC leveraging integrated tools like Microsoft Defender and Sentinel, threats go undetected for an average of 277 days. A modern SOC with XDR+SIEM reduces mean time to detect (MTTD) and mean time to respond (MTTR) by up to 80%.",
                        commonMistakes: [
                            "Treating the SOC as purely a monitoring function instead of an active defense team",
                            "Not integrating XDR and SIEM for correlated visibility",
                            "Overwhelming Tier 1 analysts with untuned, noisy alerts",
                            "Neglecting proactive threat hunting in favor of reactive alert response",
                        ],
                        interviewTips: [
                            "Explain the SOC tier model and your experience at each level",
                            "Discuss the difference between XDR and SIEM and why both matter",
                            "Mention MTTD and MTTR as key SOC performance metrics",
                        ],
                        examTips: [
                            "Understand the roles of Defender XDR vs Microsoft Sentinel",
                            "Know the SOC analyst responsibilities per tier",
                            "Be familiar with the unified security operations portal",
                        ],
                    },
                    trainerNotes: {
                        talkingPoints: [
                            "Start with real-world breach examples to illustrate why SOCs matter",
                            "Explain the evolution from SIEM-only to XDR+SIEM approach",
                            "Show the Microsoft Defender portal as the unified SOC workspace",
                        ],
                        realExamples: [
                            "Major retailer detected lateral movement within 15 minutes using Defender XDR correlation instead of days",
                            "Financial institution reduced false positive alerts by 70% after integrating Sentinel with Defender XDR",
                        ],
                        questionsToAsk: [
                            "Does your organization have a dedicated SOC team?",
                            "What tools does your SOC currently use for threat detection?",
                            "How do you measure SOC effectiveness (MTTD, MTTR)?",
                        ],
                    },
                },
                {
                    id: "lesson-1-2",
                    title: "Microsoft Defender Product Family",
                    slug: "defender-products",
                    duration: "25 mins",
                    content: {
                        explanation: [
                            "Microsoft Defender is a comprehensive family of security products that covers endpoints, email, identity, cloud workloads, and IoT devices. Together, they form an Extended Detection and Response (XDR) solution that provides correlated threat detection and automated response across all attack vectors.",
                            "Each product specializes in protecting a specific domain: Defender for Endpoint secures devices, Defender for Office 365 protects email and collaboration tools, Defender for Identity monitors on-premises Active Directory, Defender for Cloud Apps provides CASB functionality, and Defender for Cloud protects cloud workloads.",
                            "Microsoft Defender XDR (formerly Microsoft 365 Defender) is the unified portal that correlates signals from all Defender products into a single incident view, enabling analysts to see the full attack story and respond efficiently.",
                        ],
                        keyPoints: [
                            "Defender for Endpoint: EDR, attack surface reduction, vulnerability management",
                            "Defender for Office 365: Email filtering, safe attachments, safe links, anti-phishing",
                            "Defender for Identity: Monitor AD signals, detect lateral movement, compromised credentials",
                            "Defender for Cloud Apps: CASB, shadow IT discovery, app governance",
                            "Defender for Cloud: CSPM, CWP for Azure, AWS, and GCP workloads",
                            "Defender XDR: Unified portal correlating all signals into incidents",
                        ],
                        architecture: {
                            title: "Microsoft Defender XDR Ecosystem",
                            steps: [
                                { step: 1, title: "Endpoints", description: "Defender for Endpoint - EDR, ASR, vulnerability mgmt", icon: "Laptop" },
                                { step: 2, title: "Email & Collab", description: "Defender for Office 365 - safe links, attachments, anti-phish", icon: "Globe" },
                                { step: 3, title: "Identity", description: "Defender for Identity - AD monitoring, lateral movement detection", icon: "Eye" },
                                { step: 4, title: "Cloud Apps", description: "Defender for Cloud Apps - CASB, shadow IT, app governance", icon: "Cloud" },
                                { step: 5, title: "Cloud Workloads", description: "Defender for Cloud - CSPM, CWP across multi-cloud", icon: "Server" },
                                { step: 6, title: "Defender XDR", description: "Unified portal - correlated incidents, automated response", icon: "Crosshair" },
                            ],
                        },
                        whyItMatters: "Attacks are multi-domain - a phishing email leads to endpoint compromise, then lateral movement via identity, then data exfiltration via cloud apps. Siloed security tools miss these connections. Defender XDR correlates signals across all domains into unified incidents, giving analysts the complete attack narrative.",
                        commonMistakes: [
                            "Deploying individual Defender products without enabling XDR correlation",
                            "Confusing Defender for Cloud with Defender for Cloud Apps - different products",
                            "Not understanding the licensing requirements for each Defender product",
                            "Ignoring Defender for Identity because 'we only use cloud identity'",
                        ],
                        interviewTips: [
                            "Name each Defender product and its specific protection domain",
                            "Explain how XDR correlates signals across products into unified incidents",
                            "Discuss the value of the unified security portal at security.microsoft.com",
                        ],
                        examTips: [
                            "Know each Defender product's primary function and protection domain",
                            "Understand how incidents are correlated across Defender products",
                            "Know the licensing: M365 E5 vs standalone Defender plans",
                        ],
                    },
                    trainerNotes: {
                        talkingPoints: [
                            "Use a real attack scenario to show how signals cross domains",
                            "Walk through the Defender XDR portal and show unified incidents",
                            "Explain the licensing tiers and what is included in E3 vs E5",
                        ],
                        realExamples: [
                            "An attack that started with phishing (Office 365), moved to endpoint (Endpoint), stole credentials (Identity), and accessed cloud storage (Cloud Apps) - all correlated into one incident by XDR",
                            "Organization saved 200+ analyst hours per month by using automated investigation in Defender XDR",
                        ],
                        questionsToAsk: [
                            "Which Defender products does your organization currently use?",
                            "Are you using the unified Defender XDR portal or separate consoles?",
                            "What is your current Microsoft 365 licensing tier?",
                        ],
                    },
                },
                {
                    id: "lesson-1-3",
                    title: "Threat Landscape & Attack Frameworks",
                    slug: "threat-landscape",
                    duration: "20 mins",
                    content: {
                        explanation: [
                            "Understanding the modern threat landscape is essential for effective security operations. Common threat actors include nation-state groups (APTs), cybercrime organizations (ransomware-as-a-service), hacktivists, and insider threats. Each has different motivations, capabilities, and tactics.",
                            "The MITRE ATT&CK framework is the industry-standard knowledge base of adversary tactics and techniques. It organizes attack behaviors into a matrix covering initial access, execution, persistence, privilege escalation, defense evasion, credential access, discovery, lateral movement, collection, exfiltration, and command & control.",
                            "The Cyber Kill Chain model (Lockheed Martin) describes the stages of a cyberattack: reconnaissance, weaponization, delivery, exploitation, installation, command & control, and actions on objectives. Microsoft Defender maps detections to both MITRE ATT&CK and Kill Chain stages.",
                        ],
                        keyPoints: [
                            "Threat actors: nation-states (APT), cybercriminals, hacktivists, insiders",
                            "MITRE ATT&CK: comprehensive matrix of adversary tactics and techniques",
                            "Cyber Kill Chain: 7-stage model of attack progression",
                            "Microsoft Defender maps alerts to MITRE ATT&CK techniques",
                            "Threat intelligence informs detection rules and hunting queries",
                        ],
                        architecture: {
                            title: "Cyber Kill Chain Stages",
                            steps: [
                                { step: 1, title: "Reconnaissance", description: "Attacker gathers information about the target", icon: "Search" },
                                { step: 2, title: "Weaponization", description: "Malware or exploit payload is created", icon: "Wrench" },
                                { step: 3, title: "Delivery", description: "Payload delivered via email, web, or USB", icon: "Send" },
                                { step: 4, title: "Exploitation", description: "Vulnerability exploited to gain access", icon: "Bug" },
                                { step: 5, title: "C2 & Actions", description: "Remote control established, objectives executed", icon: "Terminal" },
                            ],
                        },
                        whyItMatters: "Defenders who understand attacker tactics can anticipate and disrupt attacks at multiple stages. Mapping detections to MITRE ATT&CK helps identify coverage gaps. Without this understanding, SOC teams react to individual alerts without seeing the bigger threat picture.",
                        commonMistakes: [
                            "Focusing only on malware detection instead of understanding adversary behavior",
                            "Not mapping security controls to MITRE ATT&CK for coverage analysis",
                            "Ignoring insider threats as a significant attack vector",
                            "Treating the kill chain as linear when modern attacks are often non-linear",
                        ],
                        interviewTips: [
                            "Demonstrate knowledge of MITRE ATT&CK tactics and common techniques",
                            "Discuss how threat intelligence informs detection and hunting",
                            "Reference specific threat actor groups relevant to your industry",
                        ],
                        examTips: [
                            "Know how Microsoft Defender maps alerts to MITRE ATT&CK",
                            "Understand the kill chain stages and where each Defender product provides coverage",
                            "Be familiar with common attack techniques like phishing, credential theft, lateral movement",
                        ],
                    },
                    trainerNotes: {
                        talkingPoints: [
                            "Show the MITRE ATT&CK navigator and how to map Defender coverage",
                            "Walk through a real attack scenario mapped to kill chain stages",
                            "Discuss current top threats: ransomware, BEC, supply chain attacks",
                        ],
                        realExamples: [
                            "Ransomware group used initial access broker, then RDP brute force, Cobalt Strike, and deployed ransomware - mapped across all kill chain stages",
                            "Nation-state APT used supply chain compromise followed by living-off-the-land techniques to avoid detection for months",
                        ],
                        questionsToAsk: [
                            "What are the top threats your organization is most concerned about?",
                            "Do you use MITRE ATT&CK to map your security coverage?",
                            "Has your organization experienced a significant security incident?",
                        ],
                    },
                },
                {
                    id: "lesson-1-4",
                    title: "SC-200 Exam Overview & Study Strategy",
                    slug: "exam-overview",
                    duration: "15 mins",
                    content: {
                        explanation: [
                            "The SC-200: Microsoft Security Operations Analyst certification validates your ability to investigate, respond to, and hunt for threats using Microsoft Defender XDR, Microsoft Sentinel, and Microsoft Defender for Cloud. It is designed for professionals in SOC analyst, incident responder, and security engineer roles.",
                            "The exam is divided into four domains: Manage a security operations environment (20-25%), Configure protections and detections (15-20%), Manage incident response (25-30%), and Manage security threats (15-20%). The passing score is 700 out of 1000.",
                            "This training is structured to align with all four exam domains. Each lesson includes specific exam tips to help you focus on the most testable concepts and scenarios.",
                        ],
                        keyPoints: [
                            "SC-200 validates security operations and threat mitigation skills",
                            "Four domains: Security ops environment, Protections, Incident response, Threats",
                            "Incident response has the highest weight at 25-30%",
                            "Passing score: 700/1000",
                            "Hands-on experience with Defender XDR and Sentinel is critical",
                        ],
                        whyItMatters: "The SC-200 certification demonstrates to employers that you can effectively operate Microsoft's security stack. With the cybersecurity talent shortage exceeding 3.5 million unfilled positions globally, certified security operations professionals command premium salaries and career opportunities.",
                        commonMistakes: [
                            "Studying theory without hands-on lab practice in the Defender portal",
                            "Neglecting KQL (Kusto Query Language) which is heavily tested",
                            "Focusing equally on all domains instead of prioritizing incident response (25-30%)",
                            "Not practicing with the Microsoft Learn sandbox environments",
                        ],
                        interviewTips: [
                            "Mention your SC-200 certification as proof of practical security skills",
                            "Discuss specific scenarios you practiced during certification prep",
                            "Highlight KQL proficiency as a differentiating skill",
                        ],
                        examTips: [
                            "Prioritize incident response topics - they carry the most weight",
                            "Practice KQL queries extensively - they appear throughout the exam",
                            "Use Microsoft Learn free sandbox labs for hands-on practice",
                            "Focus on Defender XDR portal navigation and incident investigation workflow",
                        ],
                    },
                    trainerNotes: {
                        talkingPoints: [
                            "Share the official exam skills outline from Microsoft Learn",
                            "Recommend Microsoft Learn paths aligned to each exam domain",
                            "Emphasize the importance of hands-on practice over memorization",
                        ],
                        realExamples: [
                            "Professionals with SC-200 certification reported 15-25% salary increases after certification",
                            "SOC team that pursued SC-200 collectively improved their incident response efficiency by 40%",
                        ],
                        questionsToAsk: [
                            "Are you targeting the SC-200 certification specifically?",
                            "How much hands-on experience do you have with the Defender portal?",
                            "Are you comfortable with KQL or is that a new skill?",
                        ],
                    },
                },
            ],
        },
        {
            id: "module-2", title: "Microsoft Defender XDR", slug: "defender-xdr",
            description: "Managing the unified security operations portal, incidents, alerts, and automated investigation",
            icon: "Crosshair", duration: "2 hours",
            lessons: [
                {
                    id: "lesson-2-1", title: "Defender XDR Portal & Unified Incidents", slug: "xdr-portal-incidents", duration: "25 mins",
                    content: {
                        explanation: ["The Microsoft Defender XDR portal (security.microsoft.com) is the unified workspace for security operations. It consolidates alerts from Defender for Endpoint, Office 365, Identity, and Cloud Apps into correlated incidents, giving analysts the full attack story in one place.", "An incident is a collection of related alerts that together represent a complete attack. The system automatically correlates alerts based on shared entities (users, devices, IPs, files) and attack timelines.", "The incident queue provides prioritized views with severity ratings, automated investigation status, and classification options."],
                        keyPoints: ["Defender XDR portal at security.microsoft.com is the unified SOC workspace", "Incidents automatically correlate alerts from all Defender products", "Correlation based on shared entities: users, devices, IPs, file hashes", "Incident queue supports filtering by severity, status, category", "Incidents can be classified as True Positive, False Positive, or Informational"],
                        architecture: { title: "Incident Correlation Flow", steps: [{ step: 1, title: "Alert Generation", description: "Individual alerts from each Defender product", icon: "Bell" }, { step: 2, title: "Entity Mapping", description: "Alerts linked by shared users, devices, IPs", icon: "Network" }, { step: 3, title: "Incident Creation", description: "Correlated alerts grouped into incidents", icon: "Layers" }, { step: 4, title: "Investigation", description: "Analyst reviews attack story and evidence", icon: "Search" }, { step: 5, title: "Response", description: "Containment, remediation, and recovery", icon: "ShieldCheck" }] },
                        whyItMatters: "Without incident correlation, analysts see hundreds of individual alerts without context. Defender XDR reduces alert fatigue by grouping related alerts into incidents, reducing alert volume by 80% while providing richer context.",
                        commonMistakes: ["Investigating individual alerts instead of correlated incidents", "Not classifying incidents after investigation", "Ignoring low-severity incidents that may be early attack stages", "Not assigning incidents to specific analysts"],
                        interviewTips: ["Describe the incident investigation workflow in Defender XDR", "Explain how alert correlation reduces analyst workload", "Discuss incident prioritization strategies"],
                        examTips: ["Know the difference between alerts and incidents", "Understand incident classification options", "Know how to use incident queue filters"],
                    },
                    trainerNotes: { talkingPoints: ["Demo incident queue and show how alerts form one incident", "Walk through an investigation start to resolution"], realExamples: ["Single incident correlated 47 alerts from email, endpoint, and identity into one ransomware narrative"], questionsToAsk: ["How many alerts does your SOC handle per day?"] },
                },
                {
                    id: "lesson-2-2", title: "Advanced Hunting with KQL", slug: "advanced-hunting-kql", duration: "30 mins",
                    content: {
                        explanation: ["Advanced hunting in Defender XDR allows analysts to proactively search for threats using Kusto Query Language (KQL). It provides access to 30 days of raw telemetry data across endpoints, email, identity, and cloud apps in a unified schema.", "KQL is a read-only query language for exploring large datasets. Key operators include where (filtering), project (column selection), summarize (aggregation), join (combining tables), and render (visualization).", "The schema includes tables like DeviceEvents, DeviceProcessEvents, EmailEvents, IdentityLogonEvents, and CloudAppEvents."],
                        keyPoints: ["Advanced hunting provides 30 days of raw telemetry", "KQL operators: where, project, summarize, join, extend, render", "Key tables: DeviceEvents, DeviceProcessEvents, EmailEvents, IdentityLogonEvents", "Queries can be saved, shared, and converted to custom detection rules", "KQL is heavily tested on the SC-200 exam"],
                        architecture: { title: "Advanced Hunting Workflow", steps: [{ step: 1, title: "Hypothesis", description: "Formulate a threat hypothesis", icon: "Brain" }, { step: 2, title: "Query Design", description: "Write KQL against schema tables", icon: "Code" }, { step: 3, title: "Execution", description: "Run query and analyze results", icon: "Play" }, { step: 4, title: "Detection Rule", description: "Convert to custom detection", icon: "Shield" }] },
                        whyItMatters: "Automated detections catch known threats, but APTs use novel techniques. Proactive hunting with KQL discovers hidden threats and creates new detection rules before damage occurs.",
                        commonMistakes: ["Writing overly broad queries with too many results", "Querying wrong tables for the data needed", "Forgetting time filters causing slow performance", "Not converting hunting queries into detection rules"],
                        interviewTips: ["Be ready to write basic KQL queries", "Discuss hypothesis-driven threat hunting methodology", "Share threat discovery examples from hunting"],
                        examTips: ["Practice writing KQL queries extensively", "Know key advanced hunting tables", "Understand custom detection rule creation from queries"],
                    },
                    trainerNotes: { talkingPoints: ["Start with simple KQL and add complexity", "Demo creating a custom detection rule from a query"], realExamples: ["Analyst discovered zero-day by hunting unusual process creation patterns"], questionsToAsk: ["How comfortable are you with query languages?"] },
                },
                {
                    id: "lesson-2-3", title: "Automated Investigation & Response", slug: "automated-investigation", duration: "20 mins",
                    content: {
                        explanation: ["Automated Investigation and Response (AIR) automatically investigates alerts and takes remediation actions. When an alert triggers, AIR examines evidence, expands investigation to related entities, and determines recommended or automatic actions.", "AIR runs in three modes: fully automated, semi-automated (approval required), and no automated response. The level is configured per device group.", "Actions include isolating devices, quarantining files, disabling accounts, and blocking URLs. All actions are logged and reversible."],
                        keyPoints: ["AIR automatically investigates alerts and recommends actions", "Three automation levels: full, semi, none", "Configured per device group", "Actions are logged, auditable, and reversible", "Common actions: isolate device, quarantine file, disable account"],
                        whyItMatters: "SOC teams are overwhelmed with alerts. AIR handles routine investigation automatically, freeing analysts for complex threats. Organizations report 70% reduction in manual investigation time.",
                        commonMistakes: ["Setting full automation without understanding impact", "Not reviewing pending actions in semi-automated mode", "Ignoring the Action Center audit trail", "Not tuning automation to reduce false positive remediation"],
                        interviewTips: ["Explain automation levels and when each is appropriate", "Discuss balance between automation speed and human oversight"],
                        examTips: ["Know the three automation levels and configuration", "Understand which remediation actions AIR can perform", "Know where to manage pending actions (Action Center)"],
                    },
                    trainerNotes: { talkingPoints: ["Show the Action Center and pending vs completed actions", "Discuss risk-benefit of each automation level"], realExamples: ["Automated response isolated compromised device in 2 minutes preventing ransomware spread"], questionsToAsk: ["Would your organization be comfortable with full automation?"] },
                },
                {
                    id: "lesson-2-4", title: "Microsoft Security Copilot", slug: "security-copilot", duration: "20 mins",
                    content: {
                        explanation: ["Microsoft Security Copilot is an AI-powered assistant that helps analysts investigate incidents, hunt threats, and understand security posture. It integrates into the Defender XDR portal and uses natural language processing.", "Copilot can summarize incidents, analyze scripts, generate KQL queries from natural language, explain alerts in plain language, and provide remediation guidance.", "Licensed via Security Compute Units (SCUs) on a capacity basis. Administrators manage capacity, configure plugins, and control access through RBAC."],
                        keyPoints: ["AI assistant for investigation, hunting, and posture management", "Embedded in Defender XDR portal", "Generates KQL from natural language", "Uses promptbooks for repeatable workflows", "Licensed via Security Compute Units (SCUs)"],
                        whyItMatters: "The cybersecurity talent shortage means SOC teams need force multipliers. Security Copilot augments analyst capabilities, helping junior analysts perform at senior levels.",
                        commonMistakes: ["Over-relying on Copilot without validating analysis", "Not configuring plugins to extend data sources", "Ignoring capacity management leading to costs", "Not creating custom promptbooks"],
                        interviewTips: ["Discuss how AI augments but doesn't replace human judgment", "Explain promptbooks and investigation standardization"],
                        examTips: ["Understand Copilot capabilities within Defender XDR", "Know SCU capacity management", "Understand promptbook creation and plugin configuration"],
                    },
                    trainerNotes: { talkingPoints: ["Demo Copilot summarizing an incident", "Show generating KQL from natural language"], realExamples: ["Analyst decoded PowerShell attack script in seconds vs 20 minutes manually"], questionsToAsk: ["Has your organization started using Security Copilot?"] },
                },
            ],
        },
        {
            id: "module-3", title: "Microsoft Defender for Endpoint", slug: "defender-endpoint",
            description: "Endpoint detection and response, attack surface reduction, and device security management",
            icon: "Shield", duration: "2 hours",
            lessons: [
                {
                    id: "lesson-3-1", title: "Onboarding & Device Management", slug: "endpoint-onboarding", duration: "25 mins",
                    content: {
                        explanation: ["Defender for Endpoint requires onboarding devices to receive protection. Methods include Group Policy, Microsoft Intune/Endpoint Manager, Configuration Manager, local scripts, and VDI onboarding. Each method deploys the MDE sensor that sends telemetry to the cloud service.", "The device inventory shows all onboarded devices with health status, risk level, exposure score, and sensor data freshness. Device groups organize devices for targeted policy application and automation level configuration.", "Supported platforms include Windows 10/11, Windows Server, macOS, Linux, Android, and iOS. Each platform has specific onboarding requirements and supported features."],
                        keyPoints: ["Onboarding methods: GP, Intune, SCCM, local script, VDI", "MDE sensor collects and sends telemetry to cloud", "Device inventory shows health, risk, and exposure", "Device groups for targeted policy and automation", "Supports Windows, macOS, Linux, Android, iOS"],
                        architecture: { title: "Endpoint Onboarding Flow", steps: [{ step: 1, title: "Deploy Sensor", description: "Install MDE sensor via chosen method", icon: "Download" }, { step: 2, title: "Telemetry", description: "Device sends security telemetry to cloud", icon: "Upload" }, { step: 3, title: "Inventory", description: "Device appears in portal with status", icon: "List" }, { step: 4, title: "Policies", description: "Device group policies applied", icon: "Settings" }] },
                        whyItMatters: "Endpoints are the primary attack surface. Without comprehensive onboarding, devices operate as blind spots where threats go undetected. Full device coverage is the foundation of endpoint security.",
                        commonMistakes: ["Not onboarding all device types (servers, mobile, Linux)", "Using local scripts in production instead of managed deployment", "Not verifying sensor health after onboarding", "Forgetting to configure device groups for automation"],
                        interviewTips: ["Describe your experience with endpoint onboarding at scale", "Discuss which onboarding methods work best for different environments"],
                        examTips: ["Know all onboarding methods and when to use each", "Understand device group configuration", "Know supported platforms and their feature differences"],
                    },
                    trainerNotes: { talkingPoints: ["Walk through onboarding a device using Intune", "Show the device inventory and health dashboard"], realExamples: ["Enterprise onboarded 50,000 endpoints in 2 weeks using Intune"], questionsToAsk: ["How many endpoints does your organization manage?"] },
                },
                {
                    id: "lesson-3-2", title: "Attack Surface Reduction Rules", slug: "asr-rules", duration: "25 mins",
                    content: {
                        explanation: ["Attack Surface Reduction (ASR) rules are policies that block or audit behaviors commonly used by malware and attacks. They target specific attack techniques like Office macro abuse, script-based attacks, credential stealing, and suspicious process behaviors.", "ASR rules can run in three modes: Block (prevent the behavior), Audit (log but allow), and Warn (show warning to user). Best practice is to start in Audit mode, analyze the impact, then move to Block.", "Key ASR rules include blocking Office apps from creating child processes, blocking execution of potentially obfuscated scripts, blocking credential stealing from LSASS, and blocking untrusted USB processes."],
                        keyPoints: ["ASR rules block common attack techniques at the endpoint", "Three modes: Block, Audit, Warn", "Best practice: Audit first, then Block", "Key rules: Office macro blocking, script protection, credential theft prevention", "Deployed via Intune, Group Policy, or PowerShell", "ASR rule exclusions for legitimate business processes"],
                        whyItMatters: "ASR rules prevent attacks before they execute, reducing the attack surface by blocking the most common exploitation techniques. Organizations using ASR rules report a 50% reduction in endpoint compromises.",
                        commonMistakes: ["Enabling all ASR rules in Block mode without auditing first", "Not creating exclusions for legitimate business applications", "Forgetting to monitor ASR rule effectiveness over time", "Not using the ASR rules add-on report for impact analysis"],
                        interviewTips: ["Explain how ASR rules differ from traditional antivirus", "Discuss your approach to rolling out ASR rules safely"],
                        examTips: ["Know the key ASR rules and what each prevents", "Understand the three enforcement modes", "Know how to deploy ASR rules via Intune and GP"],
                    },
                    trainerNotes: { talkingPoints: ["Show ASR rule configuration in Intune", "Demo the Audit-to-Block workflow"], realExamples: ["ASR rule blocked macro-based malware that bypassed email filtering"], questionsToAsk: ["Are ASR rules currently deployed in your environment?"] },
                },
                {
                    id: "lesson-3-3", title: "EDR: Investigation & Response", slug: "edr-investigation", duration: "25 mins",
                    content: {
                        explanation: ["Endpoint Detection and Response (EDR) in Defender for Endpoint provides deep visibility into endpoint activity through behavioral sensors, cloud analytics, and threat intelligence. It captures process creation, network connections, file modifications, registry changes, and more.", "The device timeline shows a chronological view of all activities on an endpoint, allowing analysts to trace an attack from initial access through lateral movement to data exfiltration. Advanced filtering helps focus on suspicious behaviors.", "Response actions include isolating the device from the network, running antivirus scans, collecting investigation packages, restricting app execution, and initiating live response sessions for manual investigation."],
                        keyPoints: ["EDR captures comprehensive endpoint telemetry", "Device timeline shows chronological activity view", "Alert evidence includes process trees and file details", "Response actions: isolate, scan, collect package, restrict apps, live response", "Live response enables remote investigation and remediation"],
                        architecture: { title: "EDR Investigation Flow", steps: [{ step: 1, title: "Alert", description: "Behavioral detection triggers alert", icon: "Bell" }, { step: 2, title: "Timeline", description: "Review device activity chronologically", icon: "Clock" }, { step: 3, title: "Evidence", description: "Examine process trees and file artifacts", icon: "FileSearch" }, { step: 4, title: "Response", description: "Isolate, remediate, and recover", icon: "ShieldCheck" }] },
                        whyItMatters: "EDR provides the forensic depth needed to understand exactly what happened on an endpoint during an attack. Without EDR, analysts rely on limited antivirus logs and miss sophisticated attack techniques.",
                        commonMistakes: ["Not using the device timeline for thorough investigation", "Isolating devices without first collecting investigation packages", "Ignoring process tree analysis which reveals attack chains", "Not using live response for hands-on remediation"],
                        interviewTips: ["Walk through your endpoint investigation methodology", "Discuss specific response actions and when to use each"],
                        examTips: ["Know all EDR response actions and their effects", "Understand device timeline navigation", "Know how to use live response for investigation"],
                    },
                    trainerNotes: { talkingPoints: ["Demo device timeline investigation", "Show live response session capabilities"], realExamples: ["EDR timeline revealed an attacker lived on an endpoint for 3 weeks before detection"], questionsToAsk: ["Have you used EDR tools for incident investigation?"] },
                },
                {
                    id: "lesson-3-4", title: "Vulnerability Management", slug: "vulnerability-management", duration: "20 mins",
                    content: {
                        explanation: ["Microsoft Defender Vulnerability Management (MDVM) provides continuous asset discovery, risk-based vulnerability assessment, and context-aware remediation prioritization. It operates with the same MDE sensor - no additional agents needed.", "The exposure score and security score provide organizational-level metrics. Vulnerability assessment identifies software vulnerabilities, misconfigurations, and missing security updates across all onboarded devices.", "Security recommendations are prioritized by exposure impact and exploit likelihood. Remediation activities can be tracked and assigned to IT teams through integration with Intune and ServiceNow."],
                        keyPoints: ["Agentless vulnerability scanning via MDE sensor", "Exposure score and secure score for organizational metrics", "Software vulnerability, misconfiguration, and patch assessment", "Risk-based prioritization using threat intelligence", "Remediation tracking integrated with Intune and ServiceNow"],
                        whyItMatters: "Vulnerability management bridges security and IT operations. By prioritizing vulnerabilities based on actual exploitation risk, teams fix what matters most first instead of chasing every CVE equally.",
                        commonMistakes: ["Treating all vulnerabilities equally instead of risk-based prioritization", "Not tracking remediation activities to completion", "Ignoring security misconfigurations which are often easier to exploit than CVEs"],
                        interviewTips: ["Discuss risk-based vulnerability prioritization vs CVSS-only approach", "Explain how you collaborate with IT ops for remediation"],
                        examTips: ["Understand exposure score and secure score calculations", "Know how security recommendations are prioritized", "Know integration with Intune for remediation"],
                    },
                    trainerNotes: { talkingPoints: ["Show vulnerability dashboard and exposure score", "Demo security recommendations and remediation tracking"], realExamples: ["Organization reduced critical vulnerabilities by 60% in 3 months using risk-based prioritization"], questionsToAsk: ["How does your organization currently manage vulnerabilities?"] },
                },
            ],
        },
        {
            id: "module-4", title: "Defender for Office 365", slug: "defender-office365",
            description: "Email security, anti-phishing, safe attachments, safe links, and collaboration protection",
            icon: "Globe", duration: "1.5 hours",
            lessons: [
                {
                    id: "lesson-4-1", title: "Safe Attachments & Safe Links", slug: "safe-attachments-links", duration: "25 mins",
                    content: {
                        explanation: ["Safe Attachments in Defender for Office 365 provides an additional layer of protection by detonating email attachments in a sandbox environment before delivery. Files are analyzed for malicious behavior in virtual machines, detecting zero-day malware that signature-based scanning misses.", "Safe Links protects users from malicious URLs in emails and Office documents by performing real-time URL verification at time-of-click. URLs are rewritten to route through Microsoft's protection service, which checks the destination against known malicious sites and performs dynamic analysis.", "Both features can be configured through preset security policies (Standard and Strict) or custom policies. Preset policies are recommended as they follow Microsoft's best practice settings."],
                        keyPoints: ["Safe Attachments detonates files in sandbox before delivery", "Three modes: Monitor, Block, Replace, Dynamic Delivery", "Dynamic Delivery delivers email body immediately, replaces attachment after scan", "Safe Links performs time-of-click URL verification", "URLs are rewritten to route through Microsoft protection", "Preset policies (Standard/Strict) recommended over custom"],
                        whyItMatters: "Email remains the #1 attack vector. 94% of malware is delivered via email. Safe Attachments stops zero-day malware that traditional antivirus cannot detect, while Safe Links prevents users from reaching phishing and malware download sites.",
                        commonMistakes: ["Using Monitor mode instead of Block for Safe Attachments", "Not enabling Safe Links for internal emails and Teams messages", "Creating custom policies when preset policies would suffice", "Not understanding Dynamic Delivery vs Block mode tradeoffs"],
                        interviewTips: ["Explain Safe Attachment detonation modes", "Discuss the time-of-click protection model for Safe Links"],
                        examTips: ["Know all Safe Attachment modes and when to use each", "Understand Safe Links URL rewriting and time-of-click verification", "Know preset security policy tiers (Standard vs Strict)"],
                    },
                    trainerNotes: { talkingPoints: ["Demo creating a Safe Attachment policy", "Show URL rewriting in action with Safe Links"], realExamples: ["Safe Attachments caught a zero-day Excel macro exploit that passed all AV scans"], questionsToAsk: ["Are Safe Attachments and Safe Links enabled in your organization?"] },
                },
                {
                    id: "lesson-4-2", title: "Anti-Phishing & Impersonation Protection", slug: "anti-phishing", duration: "20 mins",
                    content: {
                        explanation: ["Defender for Office 365 anti-phishing policies use machine learning and heuristic analysis to detect phishing attempts. Impersonation protection specifically guards against attacks that spoof trusted users (user impersonation) or trusted domains (domain impersonation).", "Mailbox intelligence enhances impersonation detection by learning each user's email patterns and flagging deviations. First contact safety tips warn users when they receive email from someone for the first time.", "Anti-spoofing protection uses SPF, DKIM, and DMARC validation along with implicit authentication to determine email legitimacy. The spoof intelligence insight shows senders who are spoofing your domain."],
                        keyPoints: ["ML-based phishing detection with impersonation protection", "User impersonation: protects specific high-value users (CEO, CFO)", "Domain impersonation: protects against lookalike domains", "Mailbox intelligence learns user email patterns for anomaly detection", "Anti-spoofing uses SPF, DKIM, DMARC validation", "Spoof intelligence provides visibility into spoofing attempts"],
                        whyItMatters: "Business Email Compromise (BEC) attacks cost organizations billions annually. Impersonation attacks targeting executives and finance teams bypass traditional email filtering because they use legitimate-looking sender addresses.",
                        commonMistakes: ["Not adding VIP users to impersonation protection lists", "Ignoring the spoof intelligence insight for tuning", "Not enabling first contact safety tips", "Relying solely on SPF/DKIM without DMARC enforcement"],
                        interviewTips: ["Explain the difference between spoofing and impersonation", "Discuss BEC attack patterns and how anti-phishing policies prevent them"],
                        examTips: ["Know the anti-phishing policy components", "Understand user vs domain impersonation protection", "Know how mailbox intelligence enhances detection"],
                    },
                    trainerNotes: { talkingPoints: ["Show anti-phishing policy configuration", "Demo spoof intelligence insight"], realExamples: ["Anti-phishing caught a CEO impersonation attack requesting wire transfer"], questionsToAsk: ["Has your organization experienced phishing or BEC attacks?"] },
                },
                {
                    id: "lesson-4-3", title: "Threat Explorer & Investigation", slug: "threat-explorer", duration: "20 mins",
                    content: {
                        explanation: ["Threat Explorer in Defender for Office 365 is a near real-time investigation tool that allows security analysts to view and analyze threats detected in email and collaboration. It provides visibility into malware, phishing, all email, content malware, and URL clicks.", "Analysts can pivot on various attributes including sender, recipient, subject, attachment name, delivery action, and detection technology. The email entity page provides a comprehensive view of a specific email including headers, URLs, attachments, and delivery timeline.", "Remediation actions from Threat Explorer include soft delete, hard delete, move to junk, and move to inbox. These actions can be applied to individual emails or bulk selections matching specific criteria."],
                        keyPoints: ["Near real-time visibility into email threats", "Views: Malware, Phishing, All Email, Content Malware, URL Clicks", "Pivot on sender, recipient, subject, attachment, detection technology", "Email entity page shows comprehensive email details", "Remediation: soft delete, hard delete, move to junk", "Supports bulk remediation for threat campaigns"],
                        whyItMatters: "When a phishing campaign bypasses initial filtering, Threat Explorer enables analysts to quickly identify all affected mailboxes, understand the scope of the threat, and remediate across the entire organization in minutes rather than hours.",
                        commonMistakes: ["Not using Threat Explorer for post-delivery threat remediation", "Investigating emails one at a time instead of analyzing campaign-level patterns", "Forgetting to check URL clicks to identify users who may be compromised"],
                        interviewTips: ["Describe your email threat investigation workflow using Threat Explorer", "Discuss how you handle post-delivery phishing remediation"],
                        examTips: ["Know Threat Explorer views and filtering options", "Understand available remediation actions", "Know how to investigate email campaigns"],
                    },
                    trainerNotes: { talkingPoints: ["Demo Threat Explorer investigation workflow", "Show post-delivery remediation of a phishing campaign"], realExamples: ["Analyst used Threat Explorer to identify and remediate 500 phishing emails in under 10 minutes"], questionsToAsk: ["How does your team currently handle post-delivery email threats?"] },
                },
            ],
        },
        {
            id: "module-5", title: "Defender for Identity", slug: "defender-identity",
            description: "Active Directory threat detection, lateral movement analysis, and identity security posture",
            icon: "Eye", duration: "1.5 hours",
            lessons: [
                {
                    id: "lesson-5-1", title: "Sensors & AD Signal Collection", slug: "identity-sensors", duration: "20 mins",
                    content: {
                        explanation: ["Defender for Identity uses sensors installed on domain controllers and AD FS servers to capture Active Directory traffic and Windows events. The sensor operates as a passive listener on the domain controller, analyzing LDAP, DNS, Kerberos, NTLM, and RPC protocols without impacting DC performance.", "The sensor sends parsed data to the Defender for Identity cloud service for analysis. It requires no additional hardware - it runs directly on the DC. For environments where DC installation isn't possible, a standalone sensor with port mirroring is available.", "Proper sensor deployment is critical for detection coverage. All domain controllers must have sensors installed for complete visibility. The health dashboard monitors sensor status, version, and data collection metrics."],
                        keyPoints: ["Sensors installed on Domain Controllers and AD FS servers", "Passive analysis: LDAP, DNS, Kerberos, NTLM, RPC protocols", "Runs directly on DC with minimal performance impact", "Standalone sensor option for environments restricting DC installation", "All DCs must have sensors for complete visibility", "Health dashboard monitors sensor status and data freshness"],
                        whyItMatters: "80% of breaches involve compromised credentials and identity-based attacks. Without monitoring Active Directory signals, organizations miss reconnaissance, lateral movement, and domain dominance attacks that happen post-compromise.",
                        commonMistakes: ["Not installing sensors on all domain controllers", "Ignoring sensor health alerts leading to detection gaps", "Not configuring the Directory Service Account for enhanced detections", "Forgetting to install sensors on AD FS servers"],
                        interviewTips: ["Explain how identity-based threat detection works", "Discuss sensor deployment strategies for large AD environments"],
                        examTips: ["Know sensor deployment requirements and options", "Understand protocols analyzed by the sensor", "Know the Directory Service Account purpose"],
                    },
                    trainerNotes: { talkingPoints: ["Show sensor installation process", "Demo the health dashboard"], realExamples: ["Enterprise discovered a compromised service account performing AD enumeration thanks to Defender for Identity sensors"], questionsToAsk: ["Does your organization use on-premises Active Directory?"] },
                },
                {
                    id: "lesson-5-2", title: "Detecting Identity Threats", slug: "identity-threat-detection", duration: "25 mins",
                    content: {
                        explanation: ["Defender for Identity detects identity-based threats across the attack lifecycle: reconnaissance (LDAP, DNS, and SAM-R enumeration), credential compromise (brute force, Kerberoasting, AS-REP roasting), lateral movement (Pass-the-Hash, Pass-the-Ticket, overpass-the-hash), and domain dominance (DCSync, DCShadow, Golden Ticket).", "Each detection is mapped to MITRE ATT&CK tactics and techniques. Alerts include severity rating, affected entities, evidence timeline, and recommended investigation steps. High-fidelity detections like DCSync or Golden Ticket indicate serious compromise.", "Lateral movement paths (LMP) are a unique feature that visualizes how an attacker could move from a compromised account to sensitive accounts. This proactive analysis helps security teams close paths before attackers discover them."],
                        keyPoints: ["Detects reconnaissance, credential attacks, lateral movement, domain dominance", "Key detections: Kerberoasting, Pass-the-Hash, DCSync, Golden Ticket", "Alerts mapped to MITRE ATT&CK tactics and techniques", "Lateral Movement Paths visualize attack paths to sensitive accounts", "Identity security posture assessments identify configuration weaknesses", "Integration with Defender XDR for correlated incident view"],
                        whyItMatters: "Identity attacks are stealthy and devastating. An attacker with domain admin credentials can access any resource in the organization. Early detection of credential compromise and lateral movement is critical to preventing full domain compromise.",
                        commonMistakes: ["Not investigating lateral movement path alerts proactively", "Ignoring reconnaissance alerts as low priority when they indicate active attacker", "Not remediating identity security posture issues flagged by assessments"],
                        interviewTips: ["Explain common identity attack techniques and how to detect them", "Discuss lateral movement path analysis and its value"],
                        examTips: ["Know the major identity attack techniques and their detections", "Understand lateral movement path analysis", "Know how identity alerts integrate with Defender XDR incidents"],
                    },
                    trainerNotes: { talkingPoints: ["Walk through each attack category with examples", "Demo lateral movement path visualization"], realExamples: ["Defender for Identity detected Kerberoasting attack attempt within minutes of the attacker's first query"], questionsToAsk: ["What identity-based attacks is your organization most concerned about?"] },
                },
                {
                    id: "lesson-5-3", title: "Identity Security Posture", slug: "identity-posture", duration: "20 mins",
                    content: {
                        explanation: ["Defender for Identity provides security posture assessments that identify risky configurations and security weaknesses in Active Directory. These assessments detect issues like unsecured Kerberos delegation, dormant sensitive accounts, weak encryption usage, and unresolved paths to sensitive accounts.", "Each assessment includes risk level, affected entities, remediation guidance, and estimated impact. Assessments are continuously updated as the environment changes, providing ongoing visibility rather than point-in-time snapshots.", "Identity Secure Score integration provides a numerical representation of identity security posture with improvement recommendations ranked by impact and effort required."],
                        keyPoints: ["Continuous AD security posture assessment", "Detects: unsecured delegation, dormant accounts, weak encryption", "Remediation guidance with impact and effort estimates", "Integrates with Microsoft Secure Score", "Assessments update automatically as environment changes"],
                        whyItMatters: "Misconfigurations in Active Directory create attack opportunities. Attackers actively look for unsecured delegation, over-privileged service accounts, and dormant admin accounts as easy targets for privilege escalation.",
                        commonMistakes: ["Ignoring posture assessments as 'nice to have' instead of critical", "Not remediating unsecured Kerberos delegation issues", "Leaving dormant privileged accounts active"],
                        interviewTips: ["Discuss how you use posture assessments to proactively reduce risk", "Explain common AD misconfigurations and their security impact"],
                        examTips: ["Know the types of security posture assessments available", "Understand remediation recommendations", "Know how posture assessments integrate with Secure Score"],
                    },
                    trainerNotes: { talkingPoints: ["Show posture assessments in the portal", "Walk through remediation of a high-risk finding"], realExamples: ["Posture assessment detected 15 accounts with unsecured Kerberos delegation, leading to immediate remediation"], questionsToAsk: ["When was your last AD security audit?"] },
                },
            ],
        },
        {
            id: "module-6", title: "Defender for Cloud", slug: "defender-cloud",
            description: "Cloud security posture management, workload protection, and multi-cloud defense",
            icon: "Cloud", duration: "1.5 hours",
            lessons: [
                {
                    id: "lesson-6-1", title: "CSPM & Secure Score", slug: "cspm-secure-score", duration: "25 mins",
                    content: {
                        explanation: ["Cloud Security Posture Management (CSPM) in Microsoft Defender for Cloud continuously assesses cloud resources against security benchmarks. The foundational CSPM capabilities (free) include security recommendations based on the Microsoft Cloud Security Benchmark (MCSB).", "Defender CSPM (paid plan) adds attack path analysis, cloud security explorer, agentless scanning, governance, and regulatory compliance. Attack path analysis identifies exploitable paths from internet-facing resources to sensitive data.", "The secure score represents overall cloud security posture as a percentage. Each recommendation has an associated weight, and implementing recommendations increases the score. Resources can be exempted with justification."],
                        keyPoints: ["CSPM assesses cloud resources against security benchmarks", "Free foundational CSPM vs paid Defender CSPM plan", "Secure score: percentage-based posture metric", "Attack path analysis identifies exploitable paths", "Cloud security explorer queries cloud resource relationships", "MCSB (Microsoft Cloud Security Benchmark) as default standard"],
                        whyItMatters: "Cloud misconfigurations are the leading cause of data breaches. CSPM provides continuous visibility into cloud security posture, identifying risks before attackers exploit them. Attack path analysis reveals non-obvious risk combinations.",
                        commonMistakes: ["Using only the score without understanding individual recommendations", "Not enabling Defender CSPM plan for attack path analysis", "Exempting resources without proper justification", "Not extending CSPM to multi-cloud (AWS, GCP) environments"],
                        interviewTips: ["Explain the difference between foundational and Defender CSPM", "Discuss how attack path analysis adds value beyond traditional recommendations"],
                        examTips: ["Know foundational vs Defender CSPM capabilities", "Understand secure score calculation and recommendations", "Know how to interpret attack path analysis results"],
                    },
                    trainerNotes: { talkingPoints: ["Show secure score dashboard and recommendations", "Demo attack path analysis"], realExamples: ["Attack path analysis revealed a chain: public storage → VM access → key vault → database"], questionsToAsk: ["What is your current cloud security posture visibility?"] },
                },
                {
                    id: "lesson-6-2", title: "Workload Protection Plans", slug: "workload-protection", duration: "25 mins",
                    content: {
                        explanation: ["Defender for Cloud workload protection plans provide threat detection and advanced security for specific resource types. Plans include Defender for Servers, Defender for Storage, Defender for SQL, Defender for Containers, Defender for App Service, Defender for Key Vault, and Defender for Resource Manager.", "Defender for Servers includes vulnerability assessment, just-in-time VM access, adaptive application controls, file integrity monitoring, and network hardening recommendations. Plan 1 covers core EDR features while Plan 2 adds full vulnerability management.", "Security alerts from workload protection are integrated into Defender for Cloud's alerts view and can be forwarded to Microsoft Sentinel for SIEM correlation."],
                        keyPoints: ["Individual plans per resource type (Servers, Storage, SQL, Containers, etc.)", "Defender for Servers: JIT access, adaptive application control, FIM", "Server Plan 1 (core EDR) vs Plan 2 (full features)", "Alerts integrate into Defender for Cloud and forward to Sentinel", "Multi-cloud support: Azure, AWS, GCP connectors"],
                        whyItMatters: "Cloud workloads face unique threats that traditional endpoint security doesn't address. Defender for Cloud provides purpose-built protection for each workload type, detecting threats specific to servers, databases, containers, and storage.",
                        commonMistakes: ["Enabling all plans without understanding which workloads need protection", "Not using JIT VM access to reduce attack surface", "Ignoring Defender for Storage which detects malware uploads and data exfiltration", "Not connecting AWS and GCP environments for multi-cloud protection"],
                        interviewTips: ["Discuss which workload protection plans you have experience with", "Explain JIT VM access and its security benefits"],
                        examTips: ["Know the available workload protection plans", "Understand Server Plan 1 vs Plan 2 differences", "Know JIT VM access and adaptive application controls"],
                    },
                    trainerNotes: { talkingPoints: ["Walk through enabling workload protection plans", "Demo JIT VM access configuration"], realExamples: ["Defender for Storage detected cryptocurrency mining malware uploaded to a blob container"], questionsToAsk: ["What cloud workload types does your organization run?"] },
                },
                {
                    id: "lesson-6-3", title: "Security Alerts & Recommendations", slug: "cloud-alerts", duration: "20 mins",
                    content: {
                        explanation: ["Defender for Cloud generates security alerts when threats are detected in protected workloads. Alerts are categorized by severity (High, Medium, Low, Informational) and mapped to MITRE ATT&CK tactics. Each alert includes description, affected resource, remediation steps, and related alerts.", "Security recommendations provide actionable guidance for improving cloud security posture. Recommendations are prioritized by risk level and include implementation steps. They can be remediated directly from the portal, automated through policies, or assigned through governance rules.", "Alert suppression rules can be configured to reduce noise from expected behaviors. Workflow automation uses Logic Apps to trigger automated responses when alerts are generated."],
                        keyPoints: ["Alerts categorized by severity and mapped to MITRE ATT&CK", "Recommendations prioritized by risk with remediation steps", "Alert suppression rules for noise reduction", "Workflow automation via Logic Apps for automated response", "Integration with Sentinel for SIEM correlation"],
                        whyItMatters: "Cloud environments generate massive security data. Without proper alert management and prioritized recommendations, security teams drown in noise. Defender for Cloud prioritizes what matters most and automates routine responses.",
                        commonMistakes: ["Not investigating high-severity alerts promptly", "Creating overly broad suppression rules", "Not setting up workflow automation for common alert types", "Ignoring recommendations with 'Quick Fix' available"],
                        interviewTips: ["Describe your cloud alert investigation process", "Discuss how you balance recommendations with operational priorities"],
                        examTips: ["Know alert severity levels and their implications", "Understand alert suppression rules configuration", "Know how to set up workflow automation"],
                    },
                    trainerNotes: { talkingPoints: ["Show security alerts dashboard", "Demo creating workflow automation for an alert type"], realExamples: ["Workflow automation automatically isolated a VM when crypto-mining was detected"], questionsToAsk: ["How does your team handle cloud security alerts?"] },
                },
            ],
        },
        {
            id: "module-7", title: "Microsoft Sentinel", slug: "microsoft-sentinel",
            description: "Cloud-native SIEM: data connectors, analytics rules, workbooks, playbooks, and automation",
            icon: "Radar", duration: "2.5 hours",
            lessons: [
                {
                    id: "lesson-7-1", title: "Data Connectors & Log Ingestion", slug: "data-connectors", duration: "25 mins",
                    content: {
                        explanation: ["Microsoft Sentinel is a cloud-native SIEM and SOAR solution built on Azure Log Analytics. Data connectors bring security data from Microsoft services, third-party vendors, and custom sources into Sentinel for centralized analysis.", "First-party connectors (Microsoft Defender XDR, Entra ID, Azure Activity) provide seamless integration with minimal configuration. Third-party connectors support formats like CEF, Syslog, and REST API. Custom connectors can be built using the Log Analytics API.", "Data ingestion costs are a key consideration. Sentinel uses pay-per-GB pricing, and data comes into specific tables (SecurityEvent, CommonSecurityLog, custom tables). Commitment tiers and basic logs provide cost optimization options."],
                        keyPoints: ["Cloud-native SIEM built on Azure Log Analytics", "First-party, third-party, and custom data connectors", "Common formats: CEF, Syslog, REST API", "Pay-per-GB pricing with commitment tier discounts", "Basic logs for high-volume, low-value data at reduced cost", "Microsoft Defender XDR connector for unified XDR+SIEM"],
                        architecture: { title: "Sentinel Data Flow", steps: [{ step: 1, title: "Data Sources", description: "Microsoft, third-party, custom logs", icon: "Database" }, { step: 2, title: "Connectors", description: "CEF, Syslog, API, native integration", icon: "Network" }, { step: 3, title: "Log Analytics", description: "Data stored in workspace tables", icon: "HardDrive" }, { step: 4, title: "Analytics", description: "Rules detect threats in ingested data", icon: "Brain" }, { step: 5, title: "Automation", description: "Playbooks respond to detections", icon: "Zap" }] },
                        whyItMatters: "Security visibility is only as good as the data you collect. Sentinel aggregates security data from the entire environment - on-premises, multi-cloud, and SaaS - into a single platform for correlation and analysis.",
                        commonMistakes: ["Ingesting all available data without considering cost", "Not using basic logs for high-volume, low-value data", "Forgetting to enable the Defender XDR connector for unified incidents", "Not monitoring data ingestion health and anomalies"],
                        interviewTips: ["Discuss data connector configuration experience", "Explain strategies for cost optimization with commitment tiers and basic logs"],
                        examTips: ["Know the types of data connectors available", "Understand pricing: pay-per-GB vs commitment tiers", "Know basic logs vs analytics logs differences"],
                    },
                    trainerNotes: { talkingPoints: ["Show data connector gallery and configuration", "Explain cost implications of different data types"], realExamples: ["Organization reduced Sentinel costs by 40% using commitment tiers and basic logs for firewall data"], questionsToAsk: ["What data sources would you want to connect to your SIEM?"] },
                },
                {
                    id: "lesson-7-2", title: "Analytics Rules & Detections", slug: "analytics-rules", duration: "30 mins",
                    content: {
                        explanation: ["Sentinel analytics rules run scheduled KQL queries against ingested data to detect threats. Rule types include Microsoft Security (importing Defender alerts), Scheduled (custom KQL), NRT (Near Real-Time with minimal delay), Fusion (ML-based multi-stage attack detection), and Anomaly (behavioral anomaly detection).", "Scheduled rules are the most flexible. Each rule defines a KQL query, schedule (how often to run), lookback period (data time window), alert threshold, entity mapping (user, host, IP), and incident creation settings. Alert grouping controls whether all alerts from one rule create separate incidents or group into one.", "Rule templates from the Content Hub provide pre-built detection rules for common threat scenarios. Templates can be customized before deployment. Custom rules should follow best practices: specific queries, appropriate scheduling, proper entity mapping, and meaningful alert details."],
                        keyPoints: ["Rule types: Microsoft Security, Scheduled, NRT, Fusion, Anomaly", "Scheduled rules: KQL query, schedule, lookback, threshold, entity mapping", "Entity mapping: extracts User, Host, IP, URL for investigation", "Alert grouping: controls incident creation from multiple alerts", "Content Hub templates for pre-built detections", "Fusion rules detect multi-stage attacks with ML"],
                        whyItMatters: "Analytics rules are the detection engine of Sentinel. Well-crafted rules with proper tuning separate actionable alerts from noise. Organizations with tuned analytics rules reduce false positives by up to 90%.",
                        commonMistakes: ["Deploying all templates without customizing for the environment", "Not using entity mapping, making investigation harder", "Setting lookback period equal to schedule causing data gaps", "Creating rules that generate too many false positive alerts"],
                        interviewTips: ["Explain the different analytics rule types and when to use each", "Discuss how you tune rules to reduce false positives"],
                        examTips: ["Know all analytics rule types and their characteristics", "Understand entity mapping configuration", "Know how alert grouping and incident creation work"],
                    },
                    trainerNotes: { talkingPoints: ["Demo creating a scheduled analytics rule from scratch", "Show Content Hub template deployment and customization"], realExamples: ["Custom NRT rule detected real-time brute force attack within 30 seconds"], questionsToAsk: ["How many custom detection rules does your SIEM currently have?"] },
                },
                {
                    id: "lesson-7-3", title: "Incident Management & Investigation", slug: "sentinel-incidents", duration: "20 mins",
                    content: {
                        explanation: ["Sentinel incidents are created when analytics rules fire. Each incident aggregates related alerts, entities, evidence, and bookmarks. The incident page shows timeline, entities, comments, and activity log for collaborative investigation.", "Investigation graph provides visual exploration of entities and their relationships. Analysts can expand entities to discover connections, timelines, and related alerts. Bookmarks capture important hunting findings for inclusion in incidents.", "Incident management features include assignment, status tracking (New, Active, Closed), severity adjustment, classification (True Positive, False Positive, Benign Positive), and tasks for structured investigation workflows."],
                        keyPoints: ["Incidents aggregate alerts, entities, evidence, and bookmarks", "Investigation graph visualizes entity relationships", "Incident status: New, Active, Closed", "Classification: True Positive, False Positive, Benign Positive", "Tasks enable structured investigation workflows", "Comments and activity log for team collaboration"],
                        whyItMatters: "Structured incident management ensures threats are tracked from detection through resolution. Without it, incidents are investigated inconsistently, lose context during handoffs, and lack the audit trail needed for post-incident review.",
                        commonMistakes: ["Not classifying incidents after resolution (needed for tuning)", "Investigating everything manually instead of using investigation graph", "Not adding tasks for repeatable investigation steps", "Closing incidents without documenting findings in comments"],
                        interviewTips: ["Walk through your incident investigation workflow in Sentinel", "Discuss how you use the investigation graph for entity analysis"],
                        examTips: ["Know incident lifecycle: creation, investigation, resolution", "Understand investigation graph capabilities", "Know classification options and their purpose"],
                    },
                    trainerNotes: { talkingPoints: ["Demo incident investigation workflow", "Show investigation graph entity expansion"], realExamples: ["Investigation graph revealed that three seemingly unrelated incidents were connected through a single compromised account"], questionsToAsk: ["How does your team manage incident investigation workflows?"] },
                },
                {
                    id: "lesson-7-4", title: "SOAR: Playbooks & Automation Rules", slug: "soar-playbooks", duration: "25 mins",
                    content: {
                        explanation: ["Sentinel's SOAR (Security Orchestration, Automation, and Response) capabilities use automation rules and playbooks to automate incident response. Automation rules apply lightweight actions (assign owner, change severity, run playbook) when incidents are created or updated.", "Playbooks are built on Azure Logic Apps and can perform complex automated workflows: sending notifications, creating tickets in ITSM tools, blocking entities in firewalls, enriching entities with threat intelligence, and orchestrating multi-step response procedures.", "Automation rules run first for simple triage actions, then trigger playbooks for complex workflows. This two-tier approach provides both speed (automation rules) and flexibility (playbooks)."],
                        keyPoints: ["Automation rules: lightweight actions on incident creation/update", "Playbooks: Azure Logic Apps for complex automated workflows", "Common playbook actions: notify, create ticket, block entity, enrich, respond", "Two-tier automation: rules for triage, playbooks for complex response", "Playbooks can be triggered by automation rules or manually", "Logic App connectors enable integration with hundreds of services"],
                        whyItMatters: "Manual incident response is too slow for modern threats. SOAR automates routine response actions, ensuring consistent and rapid response while freeing analysts to handle complex investigations that require human judgment.",
                        commonMistakes: ["Building overly complex playbooks instead of simple, focused ones", "Not testing playbooks in a non-production environment first", "Creating automation rules with overly broad conditions", "Not monitoring playbook execution for failures"],
                        interviewTips: ["Describe playbooks you have built or managed", "Discuss how automation improved your team's response time"],
                        examTips: ["Know the difference between automation rules and playbooks", "Understand Logic App trigger types for Sentinel", "Know common playbook use cases and connector types"],
                    },
                    trainerNotes: { talkingPoints: ["Demo creating an automation rule", "Walk through a playbook that enriches an incident with threat intel"], realExamples: ["Playbook automatically blocked malicious IP in firewall within 60 seconds of Sentinel alert"], questionsToAsk: ["Does your team use any security automation today?"] },
                },
            ],
        },
        {
            id: "module-8", title: "Threat Hunting & Security Copilot", slug: "threat-hunting-copilot",
            description: "Proactive threat hunting, threat intelligence, and AI-assisted security operations",
            icon: "Bot", duration: "1.5 hours",
            lessons: [
                {
                    id: "lesson-8-1", title: "Proactive Threat Hunting in Sentinel", slug: "threat-hunting-sentinel", duration: "25 mins",
                    content: {
                        explanation: ["Threat hunting in Microsoft Sentinel is a proactive approach to finding threats that evade automated detections. Hunters use KQL queries against ingested data, guided by threat intelligence, industry reports, and behavioral hypotheses.", "The hunting page provides built-in queries organized by MITRE ATT&CK tactics. Custom queries can be created and saved. Livestream allows real-time monitoring of query results. Bookmarks capture interesting findings for later investigation.", "Hunting notebooks powered by Jupyter provide advanced analysis capabilities including machine learning, statistical analysis, and visualization. They integrate with Python libraries for complex threat analysis."],
                        keyPoints: ["Proactive search for threats beyond automated detections", "Built-in hunting queries organized by MITRE ATT&CK", "Custom KQL queries for hypothesis-driven hunting", "Livestream for real-time query monitoring", "Bookmarks capture findings for incident creation", "Jupyter notebooks for advanced ML-based analysis"],
                        architecture: { title: "Threat Hunting Process", steps: [{ step: 1, title: "Intelligence", description: "Review threat feeds and industry reports", icon: "Globe" }, { step: 2, title: "Hypothesis", description: "Form testable hypothesis about threats", icon: "Brain" }, { step: 3, title: "Hunt", description: "Execute KQL queries against data", icon: "Search" }, { step: 4, title: "Analyze", description: "Review results and bookmark findings", icon: "Target" }, { step: 5, title: "Act", description: "Create incidents or detection rules", icon: "Shield" }] },
                        whyItMatters: "Automated detections catch known patterns, but sophisticated attackers use novel techniques. Proactive hunting discovers threats that have been living in your environment undetected, often for weeks or months.",
                        commonMistakes: ["Hunting without a clear hypothesis or objective", "Not using threat intelligence to guide hunting priorities", "Forgetting to create detection rules from successful hunts", "Not documenting hunting findings and methodologies"],
                        interviewTips: ["Describe your threat hunting methodology", "Share specific examples of threats discovered through hunting"],
                        examTips: ["Know the hunting workflow in Sentinel", "Understand bookmark and livestream functionality", "Know how to create analytics rules from hunting queries"],
                    },
                    trainerNotes: { talkingPoints: ["Demo the hunting page and built-in queries", "Walk through a hypothesis-driven hunt"], realExamples: ["Hunt discovered backdoor that had been active for 6 months using persistence mechanism hunting query"], questionsToAsk: ["Does your team allocate dedicated time for threat hunting?"] },
                },
                {
                    id: "lesson-8-2", title: "Threat Intelligence Integration", slug: "threat-intelligence", duration: "20 mins",
                    content: {
                        explanation: ["Microsoft Sentinel integrates threat intelligence (TI) through the Threat Intelligence platform blade, TAXII feeds, and the Microsoft Threat Intelligence connector. TI indicators (IoCs) include IP addresses, domains, URLs, file hashes, and email addresses associated with known threats.", "Threat intelligence can be used in analytics rules to match indicators against ingested logs (TI Map rules). When a match is found, an alert is generated. TI workbooks provide visibility into indicator volume, types, and match rates.", "Microsoft Defender Threat Intelligence (MDTI) provides enrichment data for entities including reputation scores, articles about threat actors, and vulnerability information."],
                        keyPoints: ["TI indicators: IPs, domains, URLs, hashes, email addresses", "Sources: TAXII feeds, MDTI, custom uploads, API", "TI Map analytics rules match indicators against logs", "TI workbooks show indicator volume and match rates", "MDTI provides entity enrichment and reputation", "Indicators have expiration dates and confidence levels"],
                        whyItMatters: "Threat intelligence transforms security operations from reactive to intelligence-driven. By matching known threat indicators against your data, you detect compromises that behavioral detections might miss.",
                        commonMistakes: ["Ingesting too many low-confidence indicators causing false positives", "Not setting expiration dates on indicators leading to stale data", "Using only IoC matching without behavioral hunting", "Not leveraging MDTI for entity enrichment during investigation"],
                        interviewTips: ["Discuss how you integrate threat intelligence into SOC operations", "Explain the difference between strategic, tactical, and operational TI"],
                        examTips: ["Know TI integration methods in Sentinel", "Understand TI Map analytics rules", "Know MDTI capabilities for entity enrichment"],
                    },
                    trainerNotes: { talkingPoints: ["Show TI blade and indicator management", "Demo a TI Map analytics rule in action"], realExamples: ["TI indicator match detected communication with a known C2 server that EDR had not flagged"], questionsToAsk: ["What threat intelligence feeds does your organization subscribe to?"] },
                },
                {
                    id: "lesson-8-3", title: "Workbooks & Reporting", slug: "workbooks-reporting", duration: "20 mins",
                    content: {
                        explanation: ["Sentinel workbooks provide interactive dashboards built on Azure Monitor Workbooks. They visualize security data using charts, tables, maps, and text. Built-in workbook templates cover common scenarios like Azure AD sign-ins, Azure Activity, and threat intelligence.", "Custom workbooks can combine KQL queries with parameters, allowing analysts to create interactive reports that filter data dynamically. Workbooks can be shared across the organization and pinned to Azure dashboards.", "Key workbook use cases include SOC metrics reporting (MTTD, MTTR), data ingestion monitoring, analytics rule effectiveness, and executive security posture summaries."],
                        keyPoints: ["Interactive dashboards built on Azure Monitor Workbooks", "Built-in templates for common security scenarios", "Custom workbooks with KQL queries and parameters", "Use cases: SOC metrics, ingestion monitoring, executive reporting", "Shareable across organization and pinnable to Azure dashboards"],
                        whyItMatters: "Visibility drives improvement. Workbooks transform raw security data into actionable insights and metrics that demonstrate SOC effectiveness, identify coverage gaps, and communicate security posture to leadership.",
                        commonMistakes: ["Using workbooks for alerting instead of analytics rules", "Creating overly complex workbooks that are hard to maintain", "Not monitoring data ingestion with workbooks to catch collection gaps"],
                        interviewTips: ["Discuss how you use dashboards for SOC performance monitoring", "Share examples of executive reporting you have created"],
                        examTips: ["Know workbook creation and customization", "Understand built-in workbook templates available", "Know how workbooks differ from analytics rules"],
                    },
                    trainerNotes: { talkingPoints: ["Demo creating a custom workbook", "Show built-in workbook templates"], realExamples: ["Custom SOC metrics workbook helped justify hiring two additional analysts by showing alert volume trends"], questionsToAsk: ["What security metrics does your organization track?"] },
                },
            ],
        },
    ],
};
