import React from "react";
import { createRoot } from "react-dom/client";
import {
  Award,
  BriefcaseBusiness,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  TerminalSquare,
} from "lucide-react";
import "./styles.css";

const strengths = [
  "Cyber Security Assessments",
  "Threat Modeling Techniques",
  "Security Risk Posture",
  "Vulnerability Assessment",
  "Project Management",
  "Global Risk Management",
  "AWS Infrastructure",
  "Root Cause Analysis",
  "Information Systems",
  "Data Integrity",
  "Disaster Recovery Procedures",
  "Authorization And Accreditation",
  "DoD & AF Policies Compliance",
  "Risk Mitigation",
  "Business Processes",
  "User Education Programs",
  "Systems Security Contingency Plans",
  "RMF Methodologies",
  "NIST 800-53 Standards",
];

const competencyGroups = [
  {
    title: "Network & Security Tools",
    items: ["ACAS/Nessus", "STIG Viewer", "DISA STIGs/SRGs", "Palo Alto", "ArcSight", "Bluecoat Director", "Infoblox", "Splunk", "DNS"],
  },
  {
    title: "Service Management",
    items: ["eMASS", "BMC Remedy", "ServiceNow", "Active Directory", "SharePoint", "WSUS", "Group Policy", "PowerShell"],
  },
  {
    title: "Systems & Protocols",
    items: ["Windows 10/7/XP/Vista", "OS Deployment", "LAN/WLAN", "TCP/IP", "VPN", "Authentication Protocols", "SIPRNET Operations"],
  },
  {
    title: "Additional Technologies",
    items: ["PuTTY", "Juniper Networks", "T-Metrics", "PCAT", "Cost Estimator Tool", "Adobe Products", "KARP"],
  },
];

const roles = [
  {
    company: "One Circle Solutions, LLC",
    role: "Information System Security Officer",
    dates: "Aug 2022 - Present",
    meta: "Contractor",
    problem: "Complex authorization, cloud migration, and control selection work required strong governance and continuous risk visibility.",
    approach: "Led ATO support, eMASS asset management, POA&M updates, NIST 800-53 control alignment, Cloud One migration support, and security assessments across OCI PaaS and application environments.",
    impact: "Improved audit readiness, strengthened data protection, advanced security compliance through the system lifecycle, and enabled faster remediation with ACAS, STIGs, SRGs, and Checkmarx.",
  },
  {
    company: "One Circle Solutions, LLC",
    role: "Sr. Cyber Security Analyst Representative",
    dates: "Oct 2021 - Aug 2022",
    meta: "Contractor",
    problem: "Security controls, risk documentation, and user education needed consistent evidence, sharper processes, and faster event response.",
    approach: "Identified control gaps, validated existing controls, developed risk/control matrices and test plans, supported A&A efforts, and reinforced DoD and Air Force policy compliance.",
    impact: "Reduced operational risk exposure, improved internal control conclusions, strengthened business continuity planning, and supported secure IT service delivery.",
  },
  {
    company: "One Circle Solutions, LLC",
    role: "Sr. Cyber Security Risk Engineer",
    dates: "May 2021 - Sep 2021",
    meta: "Contractor",
    problem: "Cloud migration planning required accurate hardware/software inventory, secure AWS architecture, and disciplined risk controls across software layers.",
    approach: "Coordinated migration documentation in Jira and Confluence, reviewed code, assessed vulnerabilities with Checkmarx and SonarQube, and configured AWS services including EC2, S3, KMS, and CloudTrail.",
    impact: "Strengthened system security, improved cloud readiness, enhanced real-time risk monitoring, and supported incident root-cause analysis using ITIL and NIST IRP practices.",
  },
];

const earlierRoles = [
  "Information System Security Officer | KBR, LLC Remote | Mar 2019 - May 2021",
  "Network Security Engineer | PCI Strategic Management, LLC Montgomery, AL | Aug 2017 - Dec 2020",
  "Network Security Engineer | Cyber Defenses Inc Montgomery, AL | Feb 2017 - Aug 2018",
  "Site Lead-System Administrator | Hewlett Packard Enterprise HPE Montgomery, AL | Dec 2015 - Feb 2017",
  "System Administrator | Parsons Corp Montgomery, AL | Nov 2012 - Apr 2015",
  "Network Support Technician | Information Innovators Inc, Montgomery, AL | Dec 2015 - Feb 2017",
  "Human Resource Specialist | US Army Reserves, Montgomery, AL | Aug 2008 - May 2016",
];

function Section({ id, title, icon: Icon, children }) {
  return (
    <section className="section" id={id}>
      <div className="section-title">
        <span>//</span>
        <Icon size={18} aria-hidden="true" />
        <h2>{title}</h2>
      </div>
      {children}
    </section>
  );
}

function App() {
  return (
    <main>
      <div className="status-bar">
        <span className="pulse" aria-hidden="true" />
        <span>System Status: Online</span>
        <span>Location: Montgomery, AL</span>
        <span>Available for Opportunities</span>
        <span>Vercel Ready</span>
      </div>

      <header className="site-header">
        <a className="brand" href="#top">Ronesa L. Jones</a>
        <nav aria-label="Primary navigation">
          <a href="#overview">Overview</a>
          <a href="#strengths">Strengths</a>
          <a href="#experience">Experience</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy" id="overview">
          <p className="command">&gt; initializing profile...</p>
          <h1>Ronesa L. Jones</h1>
          <p className="headline">Risk Management Framework | Cloud Infrastructure | Information Management & Security</p>
          <div className="contact-row" aria-label="Contact summary">
            <span><MapPin size={16} /> Montgomery, AL</span>
            <a href="tel:+13344679437"><Phone size={16} /> 334-467-9437</a>
            <a href="mailto:ronesa.jones@yahoo.com"><Mail size={16} /> ronesa.jones@yahoo.com</a>
          </div>
          <p className="summary">
            Award-winning cybersecurity specialist focused on fortifying organizations against cyber threats, leading security and migration initiatives, and protecting sensitive data across dynamic cloud and hybrid environments.
          </p>
          <div className="mission-box">
            <span>Mission:</span>
            Reduce risk. Protect data. Enable resilient operations.
          </div>
        </div>
        <div className="hero-visual" aria-label="Abstract cybersecurity portrait">
          <img src="/assets/hero-cyber-portrait.png" alt="" />
          <div className="coordinate-list" aria-hidden="true">
            <span>01</span><span>02</span><span>03</span><span>04</span><span>05</span><span>06</span>
          </div>
        </div>
      </section>

      <Section id="strengths" title="Signature Strengths" icon={ShieldCheck}>
        <div className="three-column">
          <article>
            <h3>Problem</h3>
            <p>Security and risk challenges are complex, fast-moving, and resource constrained.</p>
          </article>
          <article>
            <h3>Approach</h3>
            <p>Align people, process, and technology to build practical, defensible security programs.</p>
          </article>
          <article>
            <h3>Impact</h3>
            <p>Stronger security posture, measurable risk reduction, audit readiness, and operational resilience.</p>
          </article>
        </div>
        <div className="strength-grid">
          {strengths.map((item) => (
            <span key={item}>&gt; {item}</span>
          ))}
        </div>
      </Section>

      <Section id="competencies" title="Technical Competencies" icon={TerminalSquare}>
        <div className="competency-grid">
          {competencyGroups.map((group) => (
            <article key={group.title}>
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      <Section id="experience" title="Career History & Achievements" icon={BriefcaseBusiness}>
        <div className="timeline">
          {roles.map((role) => (
            <article className="role" key={`${role.role}-${role.dates}`}>
              <div className="role-header">
                <div>
                  <p>&gt; Role: <strong>{role.role}</strong></p>
                  <span>{role.company} | {role.meta}</span>
                </div>
                <time>{role.dates}</time>
              </div>
              <div className="role-grid">
                <div><h3>Problem</h3><p>{role.problem}</p></div>
                <div><h3>Approach</h3><p>{role.approach}</p></div>
                <div><h3>Impact</h3><p>{role.impact}</p></div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="early-career" title="Early Career Synopsis" icon={CheckCircle2}>
        <p className="section-intro">Earlier roles built a strong foundation in system administration, network security engineering, endpoint support, process improvement, and mission-focused operations.</p>
        <div className="log-list">
          {earlierRoles.map((role, index) => (
            <p key={role}><span>[LOG {String(index + 1).padStart(2, "0")}]</span> {role}</p>
          ))}
        </div>
      </Section>

      <Section id="education" title="Education & Certifications" icon={GraduationCap}>
        <div className="credential-grid">
          <article>
            <h3>Education</h3>
            <p>Bachelor of Science in Human Resource Management</p>
            <span>Faulkner University</span>
          </article>
          <article>
            <h3>Certifications</h3>
            <p>ISC2 CISSP | CompTIA Security+ | ITIL v3 | HIPAA | MCTS: Windows 7 Configuration | HDI Service Center Analyst</p>
          </article>
          <article>
            <h3>Clearance</h3>
            <p>Active Government Secret Security Clearance</p>
          </article>
          <article>
            <h3>Award</h3>
            <p><Award size={18} /> OneKBR Award</p>
          </article>
        </div>
      </Section>

      <Section id="contact" title="Let's Connect" icon={Mail}>
        <div className="contact-panel">
          <p>Open to opportunities where I can help secure systems, manage risk, and drive meaningful impact.</p>
          <div className="contact-links">
            <a href="mailto:ronesa.jones@yahoo.com"><Mail size={18} /> Email <ExternalLink size={14} /></a>
            <a href="tel:+13344679437"><Phone size={18} /> Phone</a>
            <span><Linkedin size={18} /> LinkedIn listed on resume</span>
          </div>
        </div>
      </Section>

      <footer>
        <span>RLJ-SEC-0187 :: Portfolio v1.0.0</span>
        <span>Built for security. Driven by purpose. // End of transmission</span>
      </footer>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
