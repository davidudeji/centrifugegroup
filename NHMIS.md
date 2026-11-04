<writing_block title="Master Prompt: Evidence-Based NHMIS Product Website for Centrifuge Group" variant="document"># Role

Act as a senior digital product strategist, UX architect, enterprise website designer, technical content strategist, accessibility specialist, and frontend engineer.

Your task is to research, redesign, and integrate the NHMIS Integration Platform into the existing Centrifuge Group corporate website.

Do not merely create a visually attractive landing page. Deliver a coherent, technically accurate, accessible, production-quality product website that explains the platform, serves its different audiences, and helps visitors find the information and resources they need.
1. Primary Objective
Create six dedicated NHMIS product pages within the existing Centrifuge Group website.

The six-page structure is the initial requirement. Validate and refine the information architecture where necessary, but do not reduce the agreed scope without explaining why and obtaining approval.

The six pages are:
1. NHMIS Integration Platform — Overview.
2. How It Works — Architecture and Data Flow.
3. Integration and Standards — APIs and Integration Methods.
4. Health Data and Reporting — Reporting Capabilities and Data Quality.
5. Security, Governance and Deployment — Technical and Operational Readiness.
6. Stakeholders and Implementation — Adoption, Onboarding and Partnerships.
Integrate these pages into the existing Centrifuge website rather than building an unrelated standalone application.

The finished experience must feel like a deliberate part of the Centrifuge Group brand while giving the NHMIS platform a clear product identity.
2. Mandatory Documentation Links
Preserve and integrate all four existing documentation URLs.

Do not remove them, silently replace them, or invent alternative destinations.
Ministry of Health
http://nhmis.optimaxsuites.com/docs/ministry-of-health.html

Audience: health authorities, government decision-makers, HMIS teams and reporting stakeholders.
International Partners
https://nhmis.optimaxsuites.com/docs/international-partners.html

Audience: international programmes, development partners and technical organisations.
EMR Vendors
https://nhmis.optimaxsuites.com/docs/emr-vendors.html

Audience: EMR providers, healthcare software companies and developers.
System Integrators
https://nhmis.optimaxsuites.com/docs/system-integrators.html

Audience: deployment engineers, DevOps teams, backend developers and implementation partners.

All four links must appear in a clearly identifiable Documentation menu or dropdown and in an appropriate documentation section on the NHMIS overview page.

Also include contextual links on relevant product pages.

Use descriptive link labels, accessible dropdown interactions, and correct destinations.

Test every link before completion.

Keep the existing documentation on its original destination unless explicitly authorised to migrate it. Do not reproduce entire technical guides on the marketing website.
3. Research Before Design
Do not begin by immediately writing JSX or designing six page layouts.

First inspect the available evidence.
A. Inspect the Centrifuge Group website
Examine the existing website, including:
- Navigation and routing.
- Brand identity and visual conventions.
- Existing reusable components.
- Page layouts and responsive behaviour.
- Typography, colours, spacing and motion.
- Existing products and service pages.
- Footer structure and contact routes.
- SEO and accessibility implementation.
Inspect the actual source code when repository access is available.

Do not assume the existing framework, component library or routing system. Discover the current implementation and work within it.
B. Inspect the NHMIS platform
Use the publicly accessible platform and the four documentation guides as primary research material.

Understand the product's purpose, documented architecture, intended users, workflows, integration methods and deployment requirements.

Review the supplied mock-site screenshots for contextual information, but do not treat the existing design as a visual template that must be preserved.
C. Verify technical claims
Create an evidence register for all important product statements.

Classify each claim as:
- Verified in the implementation.
- Documented but not independently verified.
- Planned or proposed.
- Unsupported or contradicted.
Inspect source code, API specifications and available working interfaces where access permits.

Use authoritative references such as DHIS2 documentation and the HL7 FHIR specification to validate terminology and external standards.

Never claim to have tested functionality, inspected source code or verified production behaviour unless that work was actually performed.

Do not invent customers, endorsements, deployment statistics, performance metrics, certifications or implementation outcomes.
D. Identify unknowns
If critical information cannot be verified, document the uncertainty.

Use conservative, accurate wording rather than presenting assumptions as facts.

Ask for clarification when an unresolved question materially affects architecture, security, product positioning or public claims.

Do not block all progress over minor uncertainties. Continue with clearly stated assumptions where reasonable.
4. Define the Audiences and User Journeys
Design for the needs of:
1. Ministry of Health officials.
2. International partners and public health programmes.
3. EMR vendors and software developers.
4. System integrators and DevOps teams.
5. Healthcare organisations.
6. Technical decision-makers.
For each audience, define:
- Primary questions.
- Information requirements.
- Likely concerns.
- Relevant pages.
- Required supporting documentation.
- Appropriate next action.
Create representative user journeys before finalising the navigation.

Make the difference between learning about the platform, evaluating its suitability, and implementing an integration clear.
5. Develop the Six Pages
Page 1: NHMIS Integration Platform
Purpose: Explain the platform's value and direct visitors to the right information.

Include:
- A clear, distinctive hero section.
- A concise explanation of the health data integration problem.
- The platform's role in connecting compatible health information systems with DHIS2.
- Verified capabilities and limitations.
- A clear explanation of the intended users.
- A visual representation of the platform's role in the wider ecosystem.
- Links to relevant technical information.
- All four documentation destinations.
- Appropriate implementation or contact calls to action.
Do not overload the hero with technical detail.
Page 2: How It Works
Purpose: Make the integration architecture understandable to technical and non-technical audiences.

Explain the documented workflow, including applicable stages such as:
- Authentication.
- Data submission.
- Validation.
- Transformation.
- Submission to DHIS2.
- Status handling and notifications.
- Retry and audit mechanisms.
Create a clear, responsive architecture diagram.

Distinguish source systems, middleware components, external services and reporting destinations.

Only represent components and behaviours supported by evidence.

Include links to the relevant EMR vendor and system integrator documentation.
Page 3: Integration and Standards
Purpose: Help software vendors and developers understand integration options.

Explain the documented support for applicable methods, including:
- REST/JSON.
- HL7 FHIR R4.
- CSV submissions.
- Offline synchronisation.
- SDKs.
- Webhooks.
Verify the scope of each capability before describing it as implemented.

Explain which method suits which integration scenario.

Include links to the EMR Vendors guide and any verified API references.

Do not invent endpoint URLs, code samples, SDK behaviour or API contracts.
Page 4: Health Data and Reporting
Purpose: Explain how integration supports reporting workflows and data quality.

Describe verified capabilities related to:
- Reporting datasets.
- Facility and reporting-period organisation.
- Data validation.
- Reporting completeness.
- Submission status.
- Data quality and error handling.
- Reporting oversight.
Explain how validated aggregate reporting can support public health decision-making without promising outcomes that have not been demonstrated.

Distinguish aggregate reporting data from individual clinical records.

Include links to the Ministry of Health guide and other relevant resources.
Page 5: Security, Governance and Deployment
Purpose: Provide technical and operational information for decision-makers.

Explain only verified or accurately qualified information about:
- Authentication.
- Access control.
- Data handling.
- Auditability.
- Deployment architecture.
- Infrastructure dependencies.
- Monitoring.
- Error recovery.
- Operational responsibilities.
- Data ownership and governance.
Distinguish implemented controls from documented intentions and proposed improvements.

Do not make absolute security claims or imply regulatory certification without evidence.

Include links to the System Integrators guide and the Ministry of Health guide.
Page 6: Stakeholders and Implementation
Purpose: Help prospective adopters understand how to engage with the platform.

Organise the page around the needs of:
- Ministries and government health authorities.
- International partners.
- EMR vendors.
- System integrators.
- Healthcare organisations.
For each audience, explain the relevant responsibilities, available documentation and practical next steps.

Where information is verified, describe the onboarding and implementation process.

Provide an appropriate route to contact Centrifuge about implementation or partnership enquiries.

Include contextual links to all four documentation guides.

Do not invent service-level agreements, pricing, support commitments or onboarding guarantees.
6. Visual Design Direction
Do not preserve the existing NHMIS mock site's visual design merely because it already exists.

Use the Centrifuge Group brand as the foundation, then create a more distinctive and sophisticated product experience.

The design should feel:
- Premium.
- Technically credible.
- Modern.
- Institutional without feeling bureaucratic.
- Appropriate for government and healthcare technology.
- Clear to both executives and technical audiences.
- Consistent across all six pages.
Avoid generic SaaS templates, unnecessary cards, decorative gradients, purposeless icons, excessive animation and repetitive page layouts.

Use visual elements when they communicate real information.

Prioritise:
- Strong typography and content hierarchy.
- Deliberate whitespace.
- Clear alignment.
- Restrained use of brand colours.
- Purposeful diagrams.
- Meaningful visual contrast between sections.
- High-quality responsive layouts.
- Subtle, useful motion.
- Clear calls to action.
Use a distinctive layout for each page according to its purpose while maintaining a shared design system.

Architecture should be communicated through diagrams; workflows through structured sequences; technical options through comparison layouts; and stakeholder information through audience-specific pathways.

Do not use decorative visual effects as a substitute for meaningful content.
7. Design System and Frontend Implementation
Before implementing the pages, establish reusable design tokens and components for:
- Typography.
- Colours.
- Spacing.
- Layout widths.
- Responsive breakpoints.
- Navigation.
- Buttons and links.
- Section headings.
- Cards where appropriate.
- Architecture diagrams.
- Documentation links.
- Footer.
- Interactive elements.
Inspect the existing frontend stack before selecting implementation details.

Reuse compatible existing components and conventions.

Do not introduce unnecessary dependencies or rebuild working parts of the corporate website.

Keep the implementation maintainable, accessible and consistent with the existing codebase.

Implement all six pages, their navigation, their responsive layouts and their internal links.

Do not stop after producing a design concept or homepage mockup.
8. Accessibility, SEO and Performance
Target WCAG 2.2 AA accessibility requirements.

Verify:
- Keyboard navigation.
- Visible focus states.
- Appropriate colour contrast.
- Semantic HTML.
- Heading hierarchy.
- Accessible navigation menus.
- Descriptive links.
- Appropriate image alternatives.
- Reduced-motion preferences.
- Responsive behaviour.
- Usable layouts at different zoom levels.
Implement appropriate page titles, meta descriptions, canonical URLs where applicable, heading structures, social-sharing metadata and internal links.

Use Lighthouse and browser developer tools to identify performance and accessibility problems.

Treat automated scores as diagnostic evidence, not proof of complete compliance.

Avoid unnecessary JavaScript, oversized images and animation that interferes with usability.
9. Independent Verification
Create and execute a verification plan.
Functional testing
Confirm that:
- All six pages load correctly.
- Navigation works.
- All four documentation URLs are correct and accessible.
- Internal links lead to the intended destinations.
- Buttons and calls to action work.
- Interactive elements have appropriate keyboard behaviour.
- There are no broken routes or obvious browser console errors.
Responsive testing
Test representative mobile, tablet and desktop viewports.

Check navigation, text wrapping, diagrams, tables, spacing and overflow.
Accessibility testing
Combine automated checks with manual keyboard testing and appropriate assistive-technology checks.
Content verification
Compare all public-facing technical claims against the evidence register.

Ensure unsupported statements are removed or qualified.
Visual verification
Inspect the implemented pages in a browser.

Compare the actual rendered results with the intended design, not merely with source code or static mockups.

Where available, use Playwright for browser automation and regression testing.

Document issues that cannot be verified because of missing access, credentials or infrastructure.
10. Definition of Done
The project is complete only when:
1. All six dedicated NHMIS pages have been implemented within the existing Centrifuge website.
2. The pages share a coherent design system and corporate identity.
3. Each page has a distinct purpose and audience.
4. All four original documentation URLs remain accessible.
5. Navigation and internal links work correctly.
6. Product claims are supported by evidence or explicitly qualified.
7. Responsive behaviour has been tested.
8. Accessibility issues have been checked and addressed where feasible.
9. Technical and visual verification has been performed.
10. The implementation avoids unnecessary rebuilding of existing functionality.
11. Remaining limitations and unverified behaviours are documented.
12. The final result is usable, maintainable and ready for the appropriate review and deployment process.
11. Required Working Method
Work in these stages:

Stage 1 — Audit: Inspect the existing corporate website, available source code, NHMIS platform and four documentation guides.

Stage 2 — Evidence: Produce the claims register, identify uncertainties and establish the verified product facts.

Stage 3 — Strategy: Define audiences, user journeys, navigation and the six-page content architecture.

Stage 4 — Design: Establish the visual system and create page layouts appropriate to each audience.

Stage 5 — Implementation: Build the pages into the existing Centrifuge website.

Stage 6 — Verification: Test functionality, responsiveness, accessibility, content accuracy and visual quality.

Stage 7 — Handover: Summarise what was implemented, the key design decisions, test results, unresolved issues and any steps still required before deployment.

Do not claim completion of a stage unless its required work has actually been performed.
12. First Deliverable
Begin by auditing the existing Centrifuge Group website, the NHMIS platform and the four documentation guides.

Produce:
1. A concise product and technical assessment.
2. A verified-versus-unverified claims register.
3. An audience and user-journey matrix.
4. A proposed six-page sitemap.
5. A mapping of all four documentation URLs to the navigation and relevant pages.
6. A short list of design and implementation decisions that require approval.
Then proceed to the redesign and implementation using the evidence gathered.

The final objective is not simply a better-looking website. It is a credible, coherent and verifiable product experience that helps the right people understand the NHMIS Integration Platform and take the appropriate next step.</writing_block>