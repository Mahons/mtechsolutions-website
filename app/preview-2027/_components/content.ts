// DRAFT COPY. Taken from the positioning strategy (18 Dec 2026). Not approved for publishing.
export const CALENDLY = 'https://calendly.com/stephen-mahon-mtechsolutions/30min';
export const EMAIL = 'stephen@mtechsolutions.ie';
export const LINKEDIN = 'https://www.linkedin.com/in/stephenmahon/';

export const services = [
  {
    n: '01',
    title: 'OpenShift Architecture Assessment',
    line: 'An independent review of cluster design, multi-cluster, GitOps, security, identity and operations.',
    format: 'Fixed scope · 2 to 4 weeks',
    outcome: 'A prioritised, costed roadmap',
    featured: true,
  },
  {
    n: '02',
    title: 'Platform Architecture and Delivery',
    line: 'Design and build: cluster topology, ACM, Argo CD GitOps, pipelines, Quay and identity integration.',
    format: 'Time and materials · 3 to 12 months',
  },
  {
    n: '03',
    title: 'Platform Engineering Consulting',
    line: 'An internal developer platform your teams adopt: golden paths, self-service, APIs and observability.',
    format: 'Advisory or embedded',
  },
  {
    n: '04',
    title: 'DevSecOps and Software Supply Chain',
    line: 'Supply chain controls across Nexus, SonarQube, SBOM and image governance, mapped to your obligations.',
    format: 'Review (2 to 3 weeks) or design and implement',
  },
  {
    n: '05',
    title: 'Principal Architect and Technical Leadership',
    line: 'Hands-on senior architecture for a programme, inside your team or a partner’s engagement.',
    format: 'Contract · 6 months or longer',
  },
];

export const layers = [
  { label: 'Developer experience', items: ['Golden paths', 'Self-service templates', '3scale API management'] },
  { label: 'Delivery and GitOps', items: ['Argo CD', 'Tekton', 'Azure DevOps', 'Ansible'] },
  { label: 'Software supply chain', items: ['Nexus Lifecycle and Firewall', 'Nexus Repository', 'SonarQube', 'Quay', 'SBOM'] },
  { label: 'Platform', items: ['Red Hat OpenShift', 'Advanced Cluster Management', 'Multi-cluster topology'] },
  { label: 'Identity and observability', items: ['Keycloak', 'Active Directory', 'Elastic', 'OpenTelemetry'] },
];
