// Website copy. Source: "MTechSolutions website copy (draft for review)", 18 Dec 2026.
// Text in the form [CONFIRM: <note>] is unconfirmed. It renders as a visible marker, and
// `npm run build` refuses to build while any remain (scripts/check-content.mjs).

import { SITE } from './site';

export type Cta = { label: string; href: string };
export type Offer = { title: string; body: string };

export type Service = {
  slug: string;
  path: string;
  name: string;
  eyebrow: string;
  h1: string;
  lead: string;
  cardSummary: string;
  metaTitle: string;
  metaDescription: string;
  primaryCta: Cta;
  audience: string[];
  problemsHeading?: string;
  problems?: string[];
  offersHeading: string;
  offers: Offer[];
  sections?: { heading: string; paragraphs: string[] }[];
  engagements?: Offer[];
  process?: Offer[];
  relatedCaseStudies: string[];
  closingHeading: string;
};

export type CaseStudy = {
  slug: string;
  title: string;
  summary: string;
  metaDescription: string;
  context: string;
  challenge: string;
  role: string;
  approach: string;
  outcomes: string[];
  tags: string[];
  services: string[];
};

const bookCall: Cta = { label: 'Book a 30-minute architecture call', href: SITE.calendly };

export const ENGAGEMENT_STEPS: Offer[] = [
  { title: 'Assess', body: 'Understand the current platform, the constraints and what matters most.' },
  { title: 'Design', body: 'Agree a target architecture and a roadmap you can fund in stages.' },
  { title: 'Build and hand over', body: 'Deliver it with your team, then hand over runbooks and knowledge. Your team owns the platform at the end.' },
];

export const SERVICES: Service[] = [
  {
    slug: 'openshift',
    path: '/services/openshift/',
    name: 'OpenShift Architecture and Consulting',
    eyebrow: 'Services · OpenShift',
    h1: 'Red Hat OpenShift architecture, from first cluster to enterprise platform.',
    lead: 'I help organisations design, assess and build OpenShift platforms that are secure, operable and ready for the teams that will use them. You work directly with the architect, from the first workshop to handover.',
    cardSummary: 'Design, review and delivery of Red Hat OpenShift platforms, starting with a fixed-scope architecture assessment.',
    metaTitle: 'OpenShift Architecture and Consulting',
    metaDescription: 'Red Hat OpenShift architecture assessments, design and delivery, led directly by a Principal Architect. Fixed-scope assessments to start.',
    primaryCta: { label: 'Request an architecture assessment', href: '/contact/?enquiry=assessment' },
    audience: [
      'Heads of platform and engineering directors standing up or scaling OpenShift.',
      'Public-sector and regulated organisations that need a platform to pass security and audit review.',
      'Teams whose platform works, but that only one person fully understands.',
      'Red Hat partners and consultancies that need a senior OpenShift architect on a client engagement.',
    ],
    problemsHeading: 'Common problems I am asked to solve',
    problems: [
      'A platform that was built quickly and now needs a design that will scale.',
      'Several clusters with no consistent approach to configuration, upgrades or policy.',
      'Developers working around the platform instead of through it.',
      'No clear answer to “how do we know what is running, and is it safe?”',
    ],
    offersHeading: 'What I offer',
    offers: [
      { title: 'OpenShift Architecture Assessment', body: 'A fixed-scope review of your current or planned platform, 5 to 8 days of my time spread over three to four weeks, provided the relevant teams are available to meet. Most of that time goes on analysis; the rest on the report, the briefing and one round of revisions with you. It covers cluster design, multi-cluster management, GitOps, security, identity and day-2 operations. You receive a written report, a briefing for your team and a prioritised, costed roadmap. Most clients start here.' },
      { title: 'Platform architecture and delivery', body: 'Design and build of your platform with your team: cluster topology, multi-cluster management with Advanced Cluster Management, GitOps with Argo CD, pipelines with Tekton or Azure DevOps, automation with Ansible, image management with Quay, and identity integration with Keycloak or Active Directory.' },
      { title: 'Architecture advisory', body: 'Ongoing senior input for a platform team, typically one or two days a month: design reviews, upgrade planning and decisions that are hard to reverse.' },
    ],
    process: ENGAGEMENT_STEPS,
    sections: [
<<<<<<< HEAD
=======
      {
        heading: 'Moving off 3scale API Management',
        paragraphs: [
          'Red Hat is retiring 3scale API Management. The hosted service closes on 30 June 2027, and maintenance support for self-managed installations ends on 31 December 2027, with paid extended support available until the end of 2030. That is less time than it sounds, because every team that publishes or consumes your APIs has to move and test.',
          'I offer a short, fixed-scope migration assessment: an inventory of your APIs, policies and consumers, a vendor-neutral comparison of the replacement options against your requirements, and a phased migration plan with the risks and effort of each step. It takes 4 to 6 days of my time, including one round of revisions, provided the relevant teams are available.',
          'I have eight years of hands-on experience with Traefik, one of the common replacement options. I still assess every option against your requirements rather than starting from a preferred product.',
        ],
      },
>>>>>>> 57349a0bdba7cf6feeab1b47b0a3db4d7c4a93c5
      { heading: 'When OpenShift is not the answer', paragraphs: ['OpenShift is a strong choice for organisations that need a supported, secure, enterprise-grade Kubernetes platform. It is not always the right one. If your needs are better met by a managed cloud service or a simpler setup, I will say so in the assessment.'] },
    ],
    relatedCaseStudies: ['enterprise-openshift-platform', 'ci-cd-modernisation'],
    closingHeading: 'Not sure where your platform stands? Start with an assessment.',
  },
  {
    slug: 'platform-engineering',
    path: '/services/platform-engineering/',
    name: 'Platform Engineering',
    eyebrow: 'Services · Platform Engineering',
    h1: 'An internal platform your teams choose to use.',
    lead: 'A platform is only valuable if delivery teams adopt it. I help organisations design internal developer platforms with clear golden paths, real self-service and an operating model that lasts after the consultants leave.',
    cardSummary: 'A platform your teams choose to use: golden paths, self-service and clear ownership between platform and product teams.',
    metaTitle: 'Platform Engineering Consulting',
    metaDescription: 'Internal developer platforms teams choose to use: golden paths, self-service, integrated tooling and a clear operating model.',
    primaryCta: bookCall,
    audience: [
      'Engineering leaders whose platform exists, but whose teams still raise tickets for routine work.',
      'Organisations with several delivery teams solving the same problems in different ways.',
      'Platform teams that need a product mindset, not just more tooling.',
    ],
    offersHeading: 'What I help with',
    offers: [
      { title: 'Golden paths', body: 'Supported, documented routes from code to production that make the secure way the easy way.' },
      { title: 'Self-service', body: 'Templates and automation that let teams create environments, pipelines and services without waiting on another team.' },
      { title: 'Integration', body: 'Bringing your container platform, pipelines, code quality, artefact management, identity and observability together as one engineering capability, rather than a set of separate tools.' },
      { title: 'API management', body: 'Consistent publishing, security and governance of APIs, for example with Red Hat 3scale.' },
      { title: 'Observability', body: 'A shared approach to logs, metrics and traces, for example with Elastic and OpenTelemetry, so teams can see what their services are doing.' },
      { title: 'Operating model', body: 'Clear ownership between platform and product teams, a backlog for the platform, and measures of adoption.' },
    ],
    sections: [
      { heading: 'How I work', paragraphs: ['Platform engineering is as much about people as technology. I start by understanding how your teams build and release software today, then design the smallest platform that removes the biggest friction. Advisory or embedded, depending on what your team needs.'] },
    ],
    relatedCaseStudies: ['modern-engineering-programme', 'api-management'],
    closingHeading: 'Want a platform that teams adopt, not avoid? Let’s talk.',
  },
  {
    slug: 'devsecops',
    path: '/services/devsecops/',
    name: 'DevSecOps and Software Supply Chain Security',
    eyebrow: 'Services · DevSecOps',
    h1: 'Know what is in your software, and control what gets in.',
    lead: 'I design and implement DevSecOps practices that build security into delivery: from the open source dependencies your developers pull in, through code quality gates, to the container images you run in production.',
    cardSummary: 'Security built into delivery: dependency governance, quality gates, image controls and software bills of materials.',
    metaTitle: 'DevSecOps and Supply Chain Security',
    metaDescription: 'Open source governance, repository firewalls, quality gates, image controls and SBOMs, built into your delivery pipeline.',
    primaryCta: bookCall,
    sections: [
      { heading: 'Why it matters now', paragraphs: ['The EU Cyber Resilience Act, NIS2 and DORA are making software supply chain controls a board-level topic. Organisations are being asked to show what is in their software, where it came from and how vulnerabilities are handled. I help you put the engineering controls in place. I am not a legal or compliance adviser, and I work alongside yours.'] },
    ],
    audience: [
      'CISOs, heads of DevSecOps and risk leads in regulated and public-sector organisations.',
      'Engineering leaders responding to audit findings about open source or container security.',
      'Platform teams that want security controls developers do not work around.',
    ],
    offersHeading: 'What I help with',
    offers: [
<<<<<<< HEAD
      { title: 'Open source governance', body: 'Policies for which components are allowed, with automated checks across every project, for example with Sonatype Nexus Lifecycle.' },
      { title: 'Repository firewall', body: 'Stopping known-malicious or non-compliant packages at the point they enter the organisation, for example with Nexus Firewall in front of your package repositories.' },
=======
      { title: 'Open source governance', body: 'Policies for which components are allowed, with automated checks across every project, using an open source governance platform.' },
      { title: 'Repository firewall', body: 'Stopping known-malicious or non-compliant packages at the point they enter the organisation, with a repository firewall in front of your package repositories.' },
>>>>>>> 57349a0bdba7cf6feeab1b47b0a3db4d7c4a93c5
      { title: 'Quality and security gates', body: 'Code analysis built into pipelines, for example with SonarQube, with thresholds teams understand and accept.' },
      { title: 'Image governance', body: 'Controlled container registries, for example Red Hat Quay, with scanning and promotion rules.' },
      { title: 'Software bills of materials (SBOMs)', body: 'Generating, storing and using SBOMs, so you can answer “are we affected?” quickly when a new vulnerability is announced.' },
      { title: 'Pipeline design', body: 'Bringing these controls into CI/CD so that security is a property of the delivery process, not a separate review at the end.' },
    ],
    engagements: [
      { title: 'Supply chain review', body: 'About 5 days of my time over two to three weeks, provided the relevant teams are available. An assessment of your current controls against good practice and your obligations, with a prioritised plan.' },
      { title: 'Design and implement', body: 'Hands-on delivery of the controls with your platform and security teams.' },
    ],
    relatedCaseStudies: ['enterprise-devsecops', 'modern-engineering-programme'],
    closingHeading: 'Facing an audit, or a question you cannot yet answer about your supply chain? Let’s talk.',
  },
  {
    slug: 'enterprise-architecture',
    path: '/services/enterprise-architecture/',
    name: 'Enterprise Architecture',
    eyebrow: 'Services · Enterprise Architecture',
    h1: 'Pragmatic architecture that connects technology decisions to delivery.',
    lead: 'Good architecture is the set of decisions that are expensive to change, made well and written down. I provide senior architecture and technical leadership for organisations that need clear direction on platforms, integration and engineering practice, without a heavyweight framework.',
    cardSummary: 'Pragmatic architecture and technical leadership that connects platform decisions to what the organisation needs to deliver.',
    metaTitle: 'Enterprise Architecture Consultant, Ireland',
    metaDescription: 'Pragmatic enterprise architecture and technical leadership: strategy, integration, APIs and modernisation for complex organisations.',
    primaryCta: bookCall,
    audience: [
      'CTOs and chief architects who need senior architecture capacity for a programme.',
      'Public-sector bodies planning modernisation under procurement and audit scrutiny.',
      'Consultancies and delivery partners that need a Principal Architect on a client engagement.',
    ],
    offersHeading: 'What I help with',
    offers: [
      { title: 'Technology strategy and roadmaps', body: 'Where the organisation’s platforms and practices need to be in two to three years, and the order of steps to get there.' },
      { title: 'Integration and API architecture', body: 'API-first design, standards and governance, and reliable data exchange between systems and organisations.' },
      { title: 'Modernisation', body: 'Moving long-lived systems onto modern platforms in stages, without putting live services at risk.' },
      { title: 'Engineering transformation', body: 'Improving how software is built and released: delivery practices, tooling choices and the team structures around them.' },
      { title: 'Architecture governance', body: 'Lightweight decision records, design reviews and standards that teams follow because they help.' },
      { title: 'Technical delivery leadership', body: 'Leading and mentoring architects and engineers, and keeping a programme’s technical direction coherent.' },
    ],
    sections: [
      { heading: 'Why pragmatic', paragraphs: ['I have worked on systems that stay in production for well over a decade [CONFIRM: wording, based on CJIP’s time in service]. That teaches you to favour designs a team can understand, operate and change, over designs that look impressive in a diagram. I bring that bias to every engagement.'] },
    ],
    engagements: [
      { title: 'Architecture advisory', body: 'A set number of days a month as senior architect to a programme, directly or as part of a partner’s engagement.' },
      { title: 'Architecture review', body: 'A focused review of a design, programme or technology choice, with a written recommendation.' },
    ],
    relatedCaseStudies: ['api-management', 'ci-cd-modernisation'],
    closingHeading: 'Need a senior architect for your next programme? Let’s talk.',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'enterprise-openshift-platform',
    title: 'Building an enterprise OpenShift platform',
<<<<<<< HEAD
    summary: 'Introducing Red Hat OpenShift as the container platform for a national policing service.',
    metaDescription: 'How a national policing service introduced Red Hat OpenShift as its enterprise container platform, with automated build and deployment.',
    context: 'A national policing service running applications on virtual machines needed a supported, secure platform for modern applications.',
    challenge: 'Deployments were largely manual and environments inconsistent, which made releases slow and hard to audit.',
    role: 'Lead architect on the client side, with the final say on architectural decisions. Each decision was recorded as an architecture decision record (ADR).',
    approach: 'Red Hat OpenShift introduced as the enterprise container platform, with automated build and deployment pipelines [CONFIRM: GitOps, a controlled image registry and identity integration, if these were part of this platform; see copy doc for tool names]. [CONFIRM: whether multi-cluster management is in place and can be mentioned]',
=======
    summary: 'Introducing Red Hat OpenShift as the container platform for a large public sector organisation.',
    metaDescription: 'How a large public sector organisation introduced Red Hat OpenShift as its enterprise container platform, with automated build and deployment.',
    context: 'A large public sector organisation running applications on virtual machines needed a supported, secure platform for modern applications.',
    challenge: 'Deployments were largely manual and environments inconsistent, which made releases slow and hard to audit.',
    role: 'Lead architect on the client side, with the final say on architectural decisions. Each decision was recorded as an architecture decision record (ADR).',
    approach: 'Red Hat OpenShift introduced as the enterprise container platform. Both the platform and the applications onboarded to it are deployed through GitOps with Argo CD, with Red Hat Quay as the image registry. Red Hat Advanced Cluster Management, run from a hub cluster, manages multiple clusters. [CONFIRM: identity integration, if part of this platform]',
>>>>>>> 57349a0bdba7cf6feeab1b47b0a3db4d7c4a93c5
    outcomes: [
      'A supported enterprise container platform in production for the organisation’s applications.',
      'Consistent, automated deployments in place of manual processes.',
      '[CONFIRM: number of applications or teams on the platform, if shareable]',
      '[CONFIRM: any measured change in release frequency or lead time]',
    ],
    tags: ['OpenShift', 'Platform architecture', 'Public sector'],
    services: ['openshift'],
  },
  {
    slug: 'modern-engineering-programme',
    title: 'A modern engineering programme',
    summary: 'Bringing separate enterprise engineering products together into one integrated, governed engineering capability.',
    metaDescription: 'Integrating container platform, CI/CD, code quality, artefact management and security scanning into one engineering capability.',
<<<<<<< HEAD
    context: 'Delivery teams in a national policing service used a range of tools for source control, pipelines, code quality, artefact management and security scanning, adopted at different times by different teams.',
=======
    context: 'Delivery teams in a large public sector organisation used a range of tools for source control, pipelines, code quality, artefact management and security scanning, adopted at different times by different teams.',
>>>>>>> 57349a0bdba7cf6feeab1b47b0a3db4d7c4a93c5
    challenge: 'The tools did not work together as a whole. Standards, visibility and security controls varied from team to team.',
    role: 'I lead the programme as architect and technical lead, directing a small supplier team of engineers and a project manager.',
    approach: 'Designed an integrated engineering platform that connects the container platform, CI/CD, code quality analysis, artefact and image repositories, open source governance and identity into one supported path from code to production. Standards and shared pipeline templates give teams a consistent, secure default.',
    outcomes: [
      'One supported engineering path replacing separate, team-by-team tooling.',
      'Security and quality checks applied consistently across projects.',
      '[CONFIRM: number of teams or developers using the platform]',
      '[CONFIRM: any adoption or delivery measure that can be shared]',
    ],
    tags: ['Platform engineering', 'Engineering transformation', 'Integration'],
    services: ['platform-engineering'],
  },
  {
    slug: 'enterprise-devsecops',
    title: 'Enterprise DevSecOps implementation',
    summary: 'Controlling open source risk at the point it enters the organisation.',
    metaDescription: 'Open source governance and a repository firewall that stop vulnerable and malicious packages before they reach developers.',
    context: 'Critical public-sector systems depended on a large and growing number of open source packages.',
    challenge: 'Uncontrolled use of open source packages risked bringing vulnerabilities and malicious code into critical systems.',
    role: 'Introduced and led the implementation of the governance tooling across the delivery pipeline, and defined the standards it enforces, working with the relevant teams. Day-to-day management and governance then passed to the DevSecOps and security teams.',
    approach: 'Introduced an open source governance platform, with automated scanning of all projects for known vulnerabilities. Placed a repository firewall in front of external package repositories, so known-malicious packages are quarantined automatically before they reach developers.',
    outcomes: [
      'Vulnerable and malicious packages are stopped at the point of entry, not found after release.',
      'Organisation-wide visibility of open source risk across projects.',
      '[CONFIRM: any shareable measure, such as share of projects scanned or packages blocked]',
    ],
    tags: ['DevSecOps', 'Software supply chain', 'Open source governance'],
    services: ['devsecops'],
  },
  {
    slug: 'api-management',
    title: 'API management at enterprise scale',
    summary: 'Making APIs the backbone of a public-sector organisation’s digital services.',
<<<<<<< HEAD
    metaDescription: 'An API-first strategy, a dedicated API team and organisation-wide governance for a national policing service.',
    context: 'Siloed systems and limited integration made it hard for a national policing service to build new digital services, including mobile services for frontline staff.',
    challenge: 'No organisation-wide approach to designing, securing and publishing APIs.',
    role: 'Championed and led an API-first strategy. Established a dedicated API team and defined its standards and governance.',
    approach: 'An organisation-wide API layer with consistent standards and governance [CONFIRM: whether the API management product can be named; see copy doc]. One example is an integration with the Motor Insurance Bureau of Ireland: a daily feed of uninsured vehicle data, exposed through APIs to mobile applications used by frontline officers. [CONFIRM: permission to name MIBI]',
    outcomes: [
      'APIs became the foundation for new digital services and integrations.',
      'Frontline officers gained real-time lookups of uninsured vehicle data on mobile devices.',
=======
    metaDescription: 'An API-first strategy, a dedicated API team and organisation-wide governance for a large public sector organisation.',
    context: 'Siloed systems and limited integration made it hard for a large public sector organisation to build new digital services, including mobile services for frontline staff.',
    challenge: 'No organisation-wide approach to designing, securing and publishing APIs.',
    role: 'Championed and led an API-first strategy. Established a dedicated API team and defined its standards and governance.',
    approach: 'An organisation-wide API layer on an enterprise API management platform, with consistent standards and governance. One example is an integration with an external partner organisation: a daily data feed, exposed through APIs to mobile applications used by frontline staff.',
    outcomes: [
      'APIs became the foundation for new digital services and integrations.',
      'Frontline staff gained real-time lookups of partner data on mobile devices.',
>>>>>>> 57349a0bdba7cf6feeab1b47b0a3db4d7c4a93c5
      '[CONFIRM: number of APIs or consuming services, if shareable]',
    ],
    tags: ['API management', 'Integration', 'Enterprise architecture'],
    services: ['enterprise-architecture', 'platform-engineering'],
  },
  {
    slug: 'ci-cd-modernisation',
    title: 'CI/CD modernisation',
    summary: 'Automated, consistent releases across containers, virtual machines and mobile.',
    metaDescription: 'Automated pipelines deploying to OpenShift, virtual machines and managed mobile devices, with one view of what is released where.',
    context: 'Applications were deployed to a mix of targets: a container platform, virtual machines and managed mobile devices.',
    challenge: 'Manual deployment processes and inconsistent environments, with little shared visibility of what was released where.',
    role: 'Set the pipeline standards, which were peer reviewed, and built the first pipelines myself as blueprints for teams to follow.',
    approach: 'A self-hosted CI/CD platform with automated pipelines deploying to OpenShift, to virtual machines and to a managed enterprise app store for mobile apps, with visibility of releases across all environments.',
    outcomes: [
      'Automated, repeatable deployments to every target platform.',
      'One place to see what is deployed across environments.',
      '[CONFIRM: any measured change in deployment time, frequency or failure rate]',
    ],
    tags: ['CI/CD', 'DevOps', 'OpenShift', 'Mobile'],
    services: ['platform-engineering', 'openshift'],
  },
];

export const HOME_FEATURED_CASE_STUDIES = ['enterprise-openshift-platform', 'modern-engineering-programme', 'enterprise-devsecops'];

export const CAPABILITY_LAYERS = [
  { label: 'Developer experience', items: ['Golden paths', 'Self-service templates', '3scale API management'] },
  { label: 'Delivery and GitOps', items: ['Argo CD', 'Tekton', 'Azure DevOps', 'Ansible'] },
  { label: 'Software supply chain', items: ['Nexus Lifecycle and Firewall', 'Nexus Repository', 'SonarQube', 'Quay', 'SBOM'] },
  { label: 'Platform', items: ['Red Hat OpenShift', 'Advanced Cluster Management', 'Multi-cluster design'] },
  { label: 'Identity and observability', items: ['Keycloak', 'Active Directory', 'Elastic', 'OpenTelemetry'] },
];

export const AWARDS = [
  { year: '2017', title: 'Overall winner, Ireland eGovernment Awards', project: 'eVetting', extra: 'Also winner of the Open Source category.' },
  { year: '2011', title: 'Overall winner, Ireland eGovernment Awards', project: 'Criminal Justice Integration (CJIP), with the Courts Service', extra: 'Also winner of the Cross Agency category.' },
];

export const PROFILE = {
  availability: 'Taking on a small number of short, fixed-scope engagements in 2027.',
  companyNumber: 'company number 435301',
  registeredOffice: 'Tai Mo Shan, 718 Howth Road, Raheny, Dublin 5, D05 P2C5, Ireland',
};

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);
export const getCaseStudy = (slug: string) => CASE_STUDIES.find((c) => c.slug === slug);
