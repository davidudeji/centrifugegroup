export interface NHMISLink {
  label: string
  path: string
  key: NHMISPageKey
  description?: string
}

export type NHMISPageKey =
  | 'overview'
  | 'how-it-works'
  | 'integration-and-standards'
  | 'health-data-and-reporting'
  | 'security-governance-deployment'
  | 'stakeholders-and-implementation'

export const rootNHMIS = '/nhmis'

export const nhmisNavLinks: NHMISLink[] = [
  { label: 'Overview', path: `${rootNHMIS}/`, key: 'overview', description: 'Platform overview and national health data problem' },
  { label: 'How It Works', path: `${rootNHMIS}/how-it-works/`, key: 'how-it-works', description: 'Microservices architecture, RabbitMQ queues, and data flow' },
  { label: 'Integration & Standards', path: `${rootNHMIS}/integration-and-standards/`, key: 'integration-and-standards', description: 'REST APIs, FHIR R4, CSV upload, offline sync, and SDKs' },
  { label: 'Health Data & Reporting', path: `${rootNHMIS}/health-data-and-reporting/`, key: 'health-data-and-reporting', description: '372 data elements, 2026 datasets, and validation quality rules' },
  { label: 'Security & Deployment', path: `${rootNHMIS}/security-governance-deployment/`, key: 'security-governance-deployment', description: 'OAuth2, RBAC, Ministry data ownership, and container deployment' },
  { label: 'Stakeholders & Onboarding', path: `${rootNHMIS}/stakeholders-and-implementation/`, key: 'stakeholders-and-implementation', description: 'Implementation pathways for Ministries, Partners, EMRs, and Integrators' },
]

export interface MandatoryDocLink {
  title: string
  url: string
  audience: string
  description: string
  badge: string
}

export const mandatoryDocLinks: MandatoryDocLink[] = [
  {
    title: 'Ministry of Health Guide',
    url: 'http://nhmis.optimaxsuites.com/docs/ministry-of-health.html',
    audience: 'Health authorities, government decision-makers, HMIS teams & reporting stakeholders',
    description: 'Strategic overview of governance, data ownership, national datasets, and implementation outcomes across the 36 states and FCT.',
    badge: 'Strategic & Governance',
  },
  {
    title: 'International Partners Guide',
    url: 'https://nhmis.optimaxsuites.com/docs/international-partners.html',
    audience: 'International programmes, development partners & technical organisations',
    description: 'Standards alignment (DHIS2, HL7 FHIR R4, OAuth2), microservices architecture, and global deployability without country-specific lock-in.',
    badge: 'Standards & Reusability',
  },
  {
    title: 'EMR Vendors Guide',
    url: 'https://nhmis.optimaxsuites.com/docs/emr-vendors.html',
    audience: 'EMR providers, healthcare software companies & clinical developers',
    description: 'Onboarding steps, OAuth2 client_credentials token flow, REST JSON / FHIR endpoints, CSV bulk formats, SDKs, and error codes.',
    badge: 'Developer & API',
  },
  {
    title: 'System Integrators Guide',
    url: 'https://nhmis.optimaxsuites.com/docs/system-integrators.html',
    audience: 'Deployment engineers, DevOps teams, backend developers & implementation partners',
    description: 'Docker Compose orchestration, RabbitMQ AMQP queues, PostgreSQL schemas, DHIS2 configuration, RBAC, and troubleshooting.',
    badge: 'Infrastructure & DevOps',
  },
]

export const verifiedMetrics = [
  { value: '372', label: 'Standard Data Elements', desc: 'Covering maternal, child health, malaria, HIV, nutrition, and surveillance' },
  { value: '37', label: 'Report Sections', desc: 'Directly mapped to national monthly summary forms' },
  { value: '36 + FCT', label: 'States Covered', desc: 'National scope across Primary, Secondary, and Tertiary facilities' },
  { value: '8', label: 'Independent Microservices', desc: 'Domain-driven Spring Boot & Spring Cloud services' },
  { value: '6', label: 'Integration Modes', desc: 'REST JSON, FHIR R4, CSV, Offline Store-and-Forward, SDKs, Webhooks' },
  { value: 'v36 – v42', label: 'DHIS2 Compatibility', desc: 'Compliant with DHIS2 Web API dataValueSets specification' },
]

export interface MicroserviceItem {
  name: string
  technology: string
  portDescription: string
  responsibility: string
}

export const microservicesList: MicroserviceItem[] = [
  { name: 'nhmis-gateway', technology: 'Spring Cloud Gateway', portDescription: 'Single Public Entrypoint', responsibility: 'Routes external API traffic, enforces rate limiting, CORS policies, and path sanitisation.' },
  { name: 'nhmis-auth-service', technology: 'Spring Security OAuth2', portDescription: 'Internal Service', responsibility: 'Issues and validates JWT tokens (RFC 6749 client_credentials), handles vendor credential provisioning and RBAC enforcement.' },
  { name: 'nhmis-submission-service', technology: 'Spring Boot 3', portDescription: 'Internal Service', responsibility: 'Receives incoming data submissions in all supported modes (REST JSON, FHIR R4 bundles, CSV bulk files, and offline batches).' },
  { name: 'nhmis-transform-service', technology: 'Spring Boot 3', portDescription: 'Internal Service', responsibility: 'Converts non-DHIS2 formats (such as FHIR R4 MeasureReport and Observation bundles or flat CSVs) into validated DHIS2 aggregate data values.' },
  { name: 'nhmis-dhis2-service', technology: 'Spring Boot 3', portDescription: 'Internal Service', responsibility: 'Maintains an in-memory DHIS2 metadata cache, verifies org units and element UIDs, pushes validated payloads, and handles exponential retry.' },
  { name: 'nhmis-facility-service', technology: 'Spring Boot 3', portDescription: 'Internal Service', responsibility: 'Maintains the national NHMIS facility registry, linking health facility codes to corresponding DHIS2 Organisation Unit hierarchy nodes.' },
  { name: 'nhmis-reporting-service', technology: 'Spring Boot 3', portDescription: 'Internal Service', responsibility: 'Powers submission search, reporting completeness analytics, and state/LGA breakdown dashboards for HMIS officers.' },
  { name: 'nhmis-notification-service', technology: 'Spring Boot 3', portDescription: 'Internal Service', responsibility: 'Dispatches signed webhook callbacks with HMAC-SHA256 signatures (X-NHMIS-Signature) to notify EMR systems of submission outcomes.' },
]

export interface IntegrationMode {
  id: string
  name: string
  protocol: string
  endpoint: string
  idealFor: string
  summary: string
  codeSnippet: string
  language: string
}

export const integrationModes: IntegrationMode[] = [
  {
    id: 'mode1',
    name: 'REST / JSON Aggregate',
    protocol: 'REST / JSON',
    endpoint: 'POST /api/v1/dataValues',
    idealFor: 'EMR systems capable of producing DHIS2-compatible JSON dataValueSets directly.',
    summary: 'The lowest-latency path. Submit validated monthly health data values in standard JSON format with facility and period metadata.',
    codeSnippet: `// POST /api/v1/dataValues
// Headers: Authorization: Bearer <JWT_ACCESS_TOKEN>
{
  "dataSet": "NHMIS_PHC_MSF_2026",
  "period": "202609",
  "orgUnit": "KAD_CHIKUN_PHC_012",
  "completeDate": "2026-09-30",
  "dataValues": [
    {
      "dataElement": "DE_CHILD_HEALTH_AND_INTEGRATED_MANAGEMENT_O_4A7C4D",
      "categoryOptionCombo": "CO_MALE",
      "value": "24"
    },
    {
      "dataElement": "DE_CHILD_HEALTH_AND_INTEGRATED_MANAGEMENT_O_4A7C4D",
      "categoryOptionCombo": "CO_FEMALE",
      "value": "31"
    }
  ]
}`,
    language: 'json',
  },
  {
    id: 'mode2',
    name: 'HL7 FHIR R4 Bundle',
    protocol: 'FHIR R4 / JSON',
    endpoint: 'POST /api/v1/fhir/bundle?facilityCode={CODE}&period={PERIOD}&dataSet={DATASET}',
    idealFor: 'FHIR-native clinical systems such as OpenMRS, Bahmni, or international hospital platforms.',
    summary: 'Submit standard FHIR MeasureReport and Observation collection bundles. The transform pipeline automatically converts them to DHIS2 aggregate indicators.',
    codeSnippet: `// POST /api/v1/fhir/bundle
// Headers: Content-Type: application/fhir+json, Authorization: Bearer <TOKEN>
{
  "resourceType": "Bundle",
  "type": "collection",
  "entry": [
    {
      "resource": {
        "resourceType": "MeasureReport",
        "status": "complete",
        "type": "summary",
        "measure": "http://dhis2.org/fhir/Measure/NHMIS_PHC_MSF_2026",
        "period": { "start": "2026-09-01", "end": "2026-09-30" },
        "subject": { "reference": "Organization/wL6k2QvM08a" },
        "group": [
          {
            "code": { "text": "DE_CHILD_HEALTH_AND_INTEGRATED_MANAGEMENT_O_4A7C4D" },
            "population": [
              { "code": { "text": "CO_MALE" }, "count": 24 },
              { "code": { "text": "CO_FEMALE" }, "count": 31 }
            ]
          }
        ]
      }
    }
  ]
}`,
    language: 'json',
  },
  {
    id: 'mode3',
    name: 'CSV Bulk Upload',
    protocol: 'HTTP Multipart / CSV',
    endpoint: 'POST /api/v1/bulk/upload',
    idealFor: 'Systems with tabular export capability, mobile survey tools (ODK, Kobo), or legacy databases.',
    summary: 'Upload monthly CSV datasets. The middleware parses records, verifies facility organization codes, and queues the batch for DHIS2 submission.',
    codeSnippet: `curl -X POST https://nhmis-middleware.health.gov.ng/api/v1/bulk/upload \\
  -H "Authorization: Bearer <TOKEN>" \\
  -F "file=@monthly_phc_data.csv" \\
  -F "facilityCode=KAD_CHIKUN_PHC_012" \\
  -F "period=202609" \\
  -F "datasetCode=NHMIS_PHC_MSF_2026"

# CSV format:
dataElement,categoryOptionCombo,value,comment
DE_CHILD_HEALTH_AND_INTEGRATED_MANAGEMENT_O_4A7C4D,CO_MALE,24,Verified
DE_CHILD_HEALTH_AND_INTEGRATED_MANAGEMENT_O_4A7C4D,CO_FEMALE,31,Verified
DE_BIRTH_REGISTRATION_BIRTH_CERTIFICATE_COLLECTED,CO_MALE,8,
DE_BIRTH_REGISTRATION_BIRTH_CERTIFICATE_COLLECTED,CO_FEMALE,11,`,
    language: 'bash',
  },
  {
    id: 'mode4',
    name: 'Offline Store-and-Forward',
    protocol: 'Batch JSON Sync',
    endpoint: 'POST /api/v1/offline/sync',
    idealFor: 'Remote primary care clinics and rural health posts with intermittent cellular or electrical power.',
    summary: 'Queue multiple monthly submissions locally while offline. When connectivity is restored, push the array of submissions. Automatic deduplication prevents double counts.',
    codeSnippet: `// POST /api/v1/offline/sync
// Auto-deduplicates by (period + orgUnit + dataSet)
[
  {
    "dataSet": "NHMIS_PHC_MSF_2026",
    "period": "202608",
    "orgUnit": "KAD_CHIKUN_PHC_012",
    "dataValues": [ /* August monthly aggregate data */ ]
  },
  {
    "dataSet": "NHMIS_PHC_MSF_2026",
    "period": "202609",
    "orgUnit": "KAD_CHIKUN_PHC_012",
    "dataValues": [ /* September monthly aggregate data */ ]
  }
]`,
    language: 'json',
  },
  {
    id: 'mode5',
    name: 'Official SDKs (Node.js & Python)',
    protocol: 'npm / PyPI Client Library',
    endpoint: 'nhmis-client library package',
    idealFor: 'Software engineering teams integrating custom EMR software in TypeScript/JavaScript or Python.',
    summary: 'Automates OAuth2 client_credentials token refresh, payload serialization, network retry with exponential backoff, and webhook verification.',
    codeSnippet: `// Node.js / TypeScript: npm install nhmis-client
const NhmisClient = require('nhmis-client');

const client = new NhmisClient({
  baseUrl: 'https://nhmis-middleware.health.gov.ng',
  clientId: process.env.NHMIS_CLIENT_ID,
  clientSecret: process.env.NHMIS_CLIENT_SECRET,
});

const result = await client.submit({
  dataSet: 'NHMIS_PHC_MSF_2026',
  period: '202609',
  orgUnit: 'YOUR_FACILITY_CODE',
  completeDate: '2026-09-30',
  dataValues: [
    { dataElement: 'DE_CHILD_HEALTH_AND_INTEGRATED_MANAGEMENT_O_4A7C4D', categoryOptionCombo: 'CO_MALE', value: '24' }
  ]
});
console.log('Submission ID:', result.submissionId);`,
    language: 'javascript',
  },
  {
    id: 'mode6',
    name: 'Signed Webhook Callbacks',
    protocol: 'HMAC-SHA256 Webhook',
    endpoint: 'Registered EMR HTTPS callback URL',
    idealFor: 'EMR systems requiring asynchronous confirmation when DHIS2 completes importing values.',
    summary: 'The notification service posts an event to your registered endpoint with an HMAC-SHA256 signature in X-NHMIS-Signature for tamper-proof validation.',
    codeSnippet: `// Node.js Webhook Receiver Verification
const crypto = require('crypto');

app.post('/nhmis/webhook', (req, res) => {
  const signature = req.headers['x-nhmis-signature'];
  const expected = 'sha256=' + crypto
    .createHmac('sha256', process.env.WEBHOOK_SECRET)
    .update(JSON.stringify(req.body))
    .digest('hex');

  const isValid = crypto.timingSafeEqual(
    Buffer.from(signature || ''),
    Buffer.from(expected)
  );

  if (!isValid) return res.status(401).send('Invalid signature');
  
  const { submissionId, status, importedCount } = req.body;
  console.log(\`Submission \${submissionId} updated to \${status} (\${importedCount} imported)\`);
  res.sendStatus(200);
});`,
    language: 'javascript',
  },
]

export interface RBACRole {
  role: string
  holder: string
  permissions: string
}

export const rbacRoles: RBACRole[] = [
  { role: 'NATIONAL_ADMIN', holder: 'Federal Ministry of Health (DHPRS staff)', permissions: 'Full read/write across all 36 states and FCT, credential issuance, configuration management, and manual retry triggers.' },
  { role: 'STATE_ANALYST', holder: 'State HMIS Officers & Epidemiologists', permissions: 'Read-only access to submissions, facilities, and completeness analytics for their state only (enforced at repository query level).' },
  { role: 'LGA_REVIEWER', holder: 'Local Government Area Health Authorities', permissions: 'Completeness reporting, facility verification, and non-reporting alerts for their designated LGA.' },
  { role: 'AUDITOR', holder: 'Internal Audit & International Partners', permissions: 'Read-only access to all submissions, validation logs, and analytics; cannot modify configurations or trigger retries.' },
  { role: 'EMR_VENDOR', holder: 'Registered Healthcare Software Vendors', permissions: 'Submit data and view own submissions only; strictly blocked from viewing other vendors\' credentials or facilities.' },
  { role: 'FACILITY_SUBMITTER', holder: 'Designated Health Facility Data Clerks', permissions: 'Submit data and verify submission status for their registered health facility only.' },
]

export interface NHMISDataset {
  code: string
  name: string
  facilityLevel: string
  reportingFrequency: string
  description: string
}

export const nhmisDatasets: NHMISDataset[] = [
  { code: 'NHMIS_PHC_MSF_2026', name: 'PHC Monthly Summary Form 2026', facilityLevel: 'Primary Health Centres (PHC)', reportingFrequency: 'Monthly', description: 'Covers maternal care, childhood immunisation, outpatient attendance, nutrition, malaria rapid tests, and syndromic surveillance.' },
  { code: 'NHMIS_SHF_MSF_2026', name: 'SHF Monthly Summary Form 2026', facilityLevel: 'Secondary Health Facilities (General Hospitals)', reportingFrequency: 'Monthly', description: 'Includes surgical interventions, inpatient admissions, blood transfusion, specialized diagnostic tests, and maternal mortality reviews.' },
  { code: 'NHMIS_THF_MSF_2026', name: 'THF Monthly Summary Form 2026', facilityLevel: 'Tertiary Health Facilities (Teaching Hospitals & FMC)', reportingFrequency: 'Monthly', description: 'Captures advanced specialized clinical care, oncology, intensive care unit data, sub-specialty clinics, and tertiary referrals.' },
]
