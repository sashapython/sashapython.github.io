// ---------------------------------------------------------------------------
// Single source of truth for every number on the site.
// All findings are real and user-confirmed. NEVER add target domains,
// endpoints, payloads, or PII — described scope and severity only.
// ---------------------------------------------------------------------------

export type Severity = 'critical' | 'high' | 'medium';
export type Status = 'Remediated' | 'Pending Remediation';

export type ProgramId = 'kenya' | 'tamu';

export interface Program {
  id: ProgramId;
  name: string;
  shortName: string;
  count: number;
  blurb: string;
}

export interface Finding {
  slug: string;
  /** Report id shown in mono, e.g. KND-01 */
  fid: string;
  title: string;
  program: ProgramId;
  severity: Severity;
  status: Status;
  type: string;
  /** XSS group label, where one applies */
  group?: string;
  /** Short operational note, e.g. remediation context */
  note?: string;
  /** Public summary slot — leave empty until the user provides copy */
  summary?: string;
}

export interface ObbReport {
  /** Open Bug Bounty report number, e.g. 4676678 */
  id: string;
  date?: string;
  type?: string;
  status: string;
  url: string;
}

export const severityLabel: Record<Severity, string> = {
  critical: 'Critical',
  high: 'High',
  medium: 'Medium',
};

export const programs: Program[] = [
  {
    id: 'kenya',
    name: 'Kenya National VDP',
    shortName: 'Kenya VDP',
    count: 12,
    blurb:
      'Twelve confirmed findings across a national vulnerability disclosure program — including a critical mass-assignment takeover of an admin panel and SQL injection across three reports.',
  },
  {
    id: 'tamu',
    name: 'Texas A&M VDP',
    shortName: 'Texas A&M',
    count: 6,
    blurb:
      'Six confirmed SQL injection findings across five institutional sites. The login-portal finding was remediated during a maintenance window; one site may have permitted code execution.',
  },
];

export const kenyaFindings: Finding[] = [
  {
    slug: 'kenya-mass-assignment-admin-takeover',
    fid: 'KND-12',
    title: 'Mass Assignment — Admin Panel Takeover',
    program: 'kenya',
    severity: 'critical',
    status: 'Pending Remediation',
    type: 'Mass Assignment',
    note: 'Unrestricted property binding allowed privileged role escalation through an administration panel.',
    summary: "During authorized security testing of the public-facing web application at [REDACTED], the reporter identified two related mass assignment vulnerabilities in the user registration and profile update API endpoints. These vulnerabilities allowed a standard, unauthenticated/newly-registered user to inject privileged fields (user_type and role) into JSON request bodies that were not intended to be client-controllable. By chaining these two issues, the reporter was able to escalate a freshly registered, unprivileged test account to the super_admin role and obtain full access to the platform's administrative panel, including views of all platform users, stores, products, and system-wide statistics. A secondary issue — excessive data exposure — was also observed: both the registration and profile-update API responses return the complete internal user object (including role, verification status, national ID field, business registration number, and other sensitive attributes), which allowed the reporter to enumerate which fields existed and were worth attempting to mass-assign. This chain of issues represents a critical risk: any unauthenticated individual capable of registering an account could independently discover and exploit the same path to obtain full administrative control over the platform, its user base, and its seller/store data.",
  },
  {
    slug: 'kenya-sqli-01',
    fid: 'KND-01',
    title: 'SQL Injection No. 1',
    program: 'kenya',
    severity: 'high',
    status: 'Pending Remediation',
    type: 'SQL Injection',
    summary: "During routine, non-intrusive testing of publicly accessible pages on [REDACTED] properties, two critical SQL Injection vulnerabilities were identified. Both are exploitable via a UNION-based injection in a URL parameter and allow an attacker to retrieve arbitrary data from the backend MariaDB database. In both cases, the database version string (@@version) was successfully reflected back in the page response, confirming the injection is exploitable. Testing was stopped immediately after this confirmation; no further data was queried or extracted, and no sensitive records, credentials, or personal data were accessed at any point."
  },
  {
    slug: 'kenya-sqli-02',
    fid: 'KND-02',
    title: 'SQL Injection No. 2',
    program: 'kenya',
    severity: 'high',
    status: 'Pending Remediation',
    type: 'SQL Injection',
    summary: "During routine, non-intrusive testing of publicly accessible pages on [REDACTED] properties, two critical SQL Injection vulnerabilities were identified. Both are exploitable via a UNION-based injection in a URL parameter and allow an attacker to retrieve arbitrary data from the backend MariaDB database. In both cases, the database version string (@@version) was successfully reflected back in the page response, confirming the injection is exploitable. Testing was stopped immediately after this confirmation; no further data was queried or extracted, and no sensitive records, credentials, or personal data were accessed at any point."
  },
  {
    slug: 'kenya-sqli-03',
    fid: 'KND-03',
    title: 'SQL Injection No. 3',
    program: 'kenya',
    severity: 'medium',
    status: 'Pending Remediation',
    type: 'SQL Injection',
    summary: "During routine, non-intrusive testing of publicly accessible pages on the [REDACTED], a critical SQL Injection vulnerability was identified in the Complaint Tracking feature. The vulnerability is exploitable via a boolean-based injection in the 'search' URL parameter and allows an attacker to alter the underlying SQL query logic, causing the application to return complaint records that would not otherwise match the supplied ComplaintID. Initial testing confirmed that UNION-based extraction did not appear to be straightforwardly possible, as no reflection of injected columns was observed with basic UNION payloads; however, this was only lightly tested, and other extraction techniques (for example, error-based or time-based blind extraction) may still be viable and were not explored further. Testing was stopped immediately after confirming the boolean-based injection; no further data was queried or extracted beyond what was already returned by the application in response to the proof-of-concept payload, and no sensitive records, credentials, or personal data were deliberately accessed at any point."
  },
  {
    slug: 'kenya-xss-g01-01',
    fid: 'KND-04',
    title: 'Cross-Site Scripting — 2 XSS vulnerabilities No. 1',
    program: 'kenya',
    severity: 'medium',
    status: 'Pending Remediation',
    type: 'XSS',
    group: 'Group 1 of 3',
    summary: "During good-faith security testing of the [REDACTED]'s web applications, two distinct **Reflected Cross-Site Scripting (XSS)** vulnerabilities were identified in the [REDACTED] hosted at [REDACTED]. The identified vulnerabilities allow an unauthenticated remote attacker to inject arbitrary HTML and client-side JavaScript code through unvalidated URL parameters. When a victim views a specifically crafted link, the malicious script executes instantly in their browser session."
  },
  {
    slug: 'kenya-xss-g01-02',
    fid: 'KND-05',
    title: 'Cross-Site Scripting - 2 XSS vulnerabilities No. 2',
    program: 'kenya',
    severity: 'medium',
    status: 'Pending Remediation',
    type: 'XSS',
    group: 'Group 1 of 3',
    summary: "During security assessment activities, Reflected Cross-Site Scripting (XSS) vulnerabilities were identified in two public-facing web applications operated under government domains ([REDACTED] and [REDACTED]). Unsanitized user input passed via URL parameters is directly reflected back into the HTML document structure, permitting arbitrary client-side script execution in the context of the user's session."
  },
  {
    slug: 'kenya-xss-g02-01',
    fid: 'KND-06',
    title: 'Cross-Site Scripting — Group 2, Report 1 - 4 XSS vulnerabilities',
    program: 'kenya',
    severity: 'medium',
    status: 'Pending Remediation',
    type: 'XSS',
    group: 'Group 2 of 3',
    summary: "During security assessment activities, multiple Reflected Cross-Site Scripting (XSS) vulnerabilities were identified on the public-facing web portal operated under the domain [REDACTED] ([REDACTED]). Unsanitized user input passed via the id URL parameter across several registration endpoints is directly reflected back into the response DOM, permitting arbitrary client-side script execution in the user's browser session."
  }
];

export const tamuFindings: Finding[] = [
  {
    slug: 'tamu-login-sqli',
    fid: 'TAM-01',
    title: 'SQL Injection No. 1 — Login Portal',
    program: 'tamu',
    severity: 'high',
    status: 'Remediated',
    type: 'SQL Injection',
    note: 'Remediated; affected portal taken for maintenance during handling.',
    summary: "There is an SQL injection vulnerability present at [REDACTED] on the login page, particularily the username parameter (I have not tested the password paramater though it may be equally vulnerable). This was evident through the error messages provided when classic SQL payloads such as ' or ' OR 1=1) -- - were entered into the username parameter. I actually reported this vulnerability here a few days ago but it was flagged as information, and I wanted to demonstrate its critical nature. To do this, I used SQLmap to identify if it is vulnerable to extract user data, and it was successful. However, I only extracted the database names present in the application - I did not look inside any database, access, modify, or store any data. Appropriate measures were taken when using SQLmap to prevent the web server from overloading."
  },
  {
    slug: 'tamu-sqli-02',
    fid: 'TAM-02',
    title: 'SQL Injection No. 2 - Vulnerable vendor',
    program: 'tamu',
    severity: 'high',
    status: 'Pending Remediation',
    type: 'SQL Injection',
    summary: "An SQL injection vulnerability exists at [REDACTED] due to an outdated version of [REDACTED] platform (version [REDACTED]). This is outlined by CVE-[REDACTED].  It is an unauthenticated SQL injection vulnerability."
  },
  {
    slug: 'tamu-sqli-03',
    fid: 'TAM-03',
    title: 'SQL Injection No. 3 - Vulnerable vendor',
    program: 'tamu',
    severity: 'high',
    status: 'Pending Remediation',
    type: 'SQL Injection',
    summary: "An SQL injection vulnerability exists at [REDACTED] due to an outdated version of [REDACTED] platform (version [REDACTED]). This is outlined by CVE-[REDACTED].  It is an unauthenticated SQL injection vulnerability."
  },
  {
    slug: 'tamu-sqli-04',
    fid: 'TAM-04',
    title: 'SQL Injection No. 4 - Vulnerable vendor',
    program: 'tamu',
    severity: 'high',
    status: 'Pending Remediation',
    type: 'SQL Injection',
    summary: "An SQL injection vulnerability exists at [REDACTED] due to an outdated version of [REDACTED] platform (version [REDACTED]). This is outlined by CVE-[REDACTED].  It is an unauthenticated SQL injection vulnerability."
  },
  {
    slug: 'tamu-sqli-05',
    fid: 'TAM-05',
    title: 'SQL Injection No. 5 - Vulnerable vendor',
    program: 'tamu',
    severity: 'high',
    status: 'Pending Remediation',
    type: 'SQL Injection',
    summary: "An SQL injection vulnerability exists at [REDACTED] due to an outdated version of [REDACTED] platform (version [REDACTED]). This is outlined by CVE-[REDACTED].  It is an unauthenticated SQL injection vulnerability."
  },
  {
    slug: 'tamu-sqli-rce',
    fid: 'TAM-06',
    title: 'SQL Injection No.6 — Vulnerable vendor + Remote Code Execution',
    program: 'tamu',
    severity: 'critical',
    status: 'Pending Remediation',
    type: 'SQL Injection',
    note: 'Assessed as potentially escalating to remote code execution on one of the five affected sites.',
    summary: "An SQL injection vulnerability exists at [REDACTED] due to an outdated version of [REDACTED] platform (version [REDACTED]). This is outlined by CVE-[REDACTED].  It is an unauthenticated SQL injection vulnerability. Furthermore, insecure permissions pertaining to the database allow for REMOTE CODE EXECUTION."
  },
];

export const kenyaCount = kenyaFindings.length; // pages listed (Kenya entries may consolidate several reports)
export const tamuCount = tamuFindings.length; // 6

/**
 * Reported (real) finding counts of record. Kenya page entries can bundle
 * several reports under one page (e.g. "4 XSS vulnerabilities"), so the
 * headline counts these, not page count.
 */
export const kenyaReported = 12;
export const tamuReported = 6;

/** Researcher profile on Open Bug Bounty */
export const obbUsername = 'SB09';
export const obbProfileUrl = 'https://www.openbugbounty.org/researchers/SB09/';

/** All OpenBugBounty reports (report numbers as provided; duplicates removed) */
const obbReportIds = [
  4676678, 4676677, 4676676, 4676675, 4676674, 4676673, 4676672, 4676671, 4676670, 4676670,
  4676669, 4676649, 4676648, 4676647, 4676646, 4676645, 4676644, 4676643, 4676642, 4676641,
  4676487, 4676486, 4676485, 4676485, 4676484, 4676483, 4676061, 4676060, 4676059, 4676058,
  4676057, 4676056, 4675802, 4675644, 4675643, 4674936, 4672032, 4655929, 4655727,
];
export const obbReports: ObbReport[] = [...new Set(obbReportIds)]
  .sort((a, b) => b - a)
  .map((n) => ({
    id: String(n),
    status: 'On record',
    // date and type: to be filled in as disclosures allow
    url: `https://www.openbugbounty.org/reports/${n}/`,
  }));
export const obbCount = obbReports.length; // 37

/** The header count total: 12 Kenya reports + 6 Texas A&M reports + 37 OBB reports */
export const confirmedTotal = kenyaReported + tamuReported + obbCount; // 55

/**
 * Severity split of the 18 VDP findings of record (Kenya + Texas A&M).
 * Counted from reports, not from page entries: Kenya XSS pages bundle
 * several reports, so deriving this from the arrays would undercount.
 * (User-confirmed: 2 critical, 7 high, 9 medium.)
 */
export const severityTotals: Record<Severity, number> = {
  critical: 2,
  high: 7,
  medium: 9,
};
export const vdpTotal = 18;

export const allFindings: Finding[] = [...kenyaFindings, ...tamuFindings];
export function getFinding(slug: string): Finding | undefined {
  return allFindings.find((f) => f.slug === slug);
}
