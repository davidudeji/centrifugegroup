# ROLE

Act as a senior UX architect, information architect, enterprise web designer, and frontend engineer.

Your task is to audit and improve the project navigation on the existing Centrifuge Group website.

This is not a request to redesign the entire website or simply move two links into a dropdown. It is a focused information architecture and navigation engineering task.

The objective is to create a clear, scalable, accessible way for visitors to discover Centrifuge Group's projects, platforms, and technology solutions without overcrowding the main navbar.

## 1. CURRENT PROBLEM

The current navbar contains separate navigation items for:

- Optimax Cloud
- NHMIS Integration Platform
- Projects

The Projects section already contains multiple projects.

I want Optimax Cloud and NHMIS Integration Platform to be accessible through the Projects navigation system rather than remaining as unnecessary separate top-level navigation items.

However, do not assume that moving everything into a single dropdown is automatically the best solution.

First determine how the existing portfolio is structured, what each item represents, and how the navigation should communicate those relationships.

The redesign must preserve important existing destinations and support additional projects in the future.

## 2. INVESTIGATE BEFORE DESIGNING

Start by examining the actual Centrifuge Group website and, where available, its existing source code.

Website:
https://centrifugegroup.com/

Do not begin by proposing a visual design.

First establish the current state of the website.

Inspect:

- All top-level navbar items.
- Every existing Projects menu item.
- Existing dropdowns and nested navigation.
- The Optimax Cloud destination.
- The NHMIS Integration Platform destination.
- Desktop and mobile navigation behavior.
- Existing project pages and their destinations.
- The current routing and navigation implementation, if source code is available.
- Existing design tokens and component conventions.

Record the actual link destinations.

Do not invent missing project names, descriptions, URLs, or capabilities.

If a destination cannot be inspected, explicitly record that limitation and identify what evidence is needed.

## 3. CREATE A VERIFIED PROJECT INVENTORY

Before proposing the new hierarchy, create a complete inventory of the projects currently represented in the website navigation.

For each entry, record:

- Official project name.
- Current navbar location.
- Existing destination URL.
- Brief description based on available evidence.
- Intended audience, where established.
- Classification: product, platform, service, implementation, completed project, or unconfirmed.
- Proposed navigation category.
- Whether it should appear directly in the dropdown.
- Whether it should instead be accessible through the Projects overview page.
- Any ambiguity, duplication, or missing information.

Distinguish confirmed facts from assumptions.

Do not classify a project solely on the basis of its name.

If a project's classification is unclear, flag it rather than inventing an answer.

The inventory must be the basis for the subsequent information architecture.

## 4. DETERMINE THE RIGHT INFORMATION ARCHITECTURE

Organize the optimax cloud and nhmis platform in projects with relevant images if needed.
## 5. DESIGN THE NAVIGATION SYSTEM

Design a coherent navigation experience that accounts for:

1. The desktop navbar.
2. The Projects dropdown or mega menu.
3. The mobile navigation.
4. The Projects overview page.
5. Individual project destinations.
6. Existing external websites and documentation portals.
7. Future projects.

Evaluate whether a grouped mega menu, a simple dropdown, or another structure is justified by the actual number and relationships of the projects.

Do not use a mega menu merely because it looks sophisticated.

If a grouped dropdown is sufficient, prefer the simpler solution.

If a mega menu materially improves scanning and discoverability, use it.

The design should:

- Remove unnecessary top-level navbar items.
- Make Optimax Cloud and NHMIS Integration Platform easy to discover.
- Group projects according to meaningful, verified relationships.
- Avoid displaying every project in an excessively long, unstructured list.
- Include a clear route to view the complete portfolio.
- Use concise descriptions where they help visitors distinguish destinations.
- Avoid unnecessary nested navigation.
- Preserve the existing website's visual identity.
- Work on desktop, tablet, and mobile.
- Remain easy to maintain as projects are added.

Do not redesign unrelated sections of the website.

## 6. PRESERVE THE NHMIS DOCUMENTATION DESTINATIONS

The NHMIS Integration Platform has four existing documentation destinations that must remain accessible.

Ministry of Health:
http://nhmis.optimaxsuites.com/docs/ministry-of-health.html

International Partners:
https://nhmis.optimaxsuites.com/docs/international-partners.html

EMR Vendors:
https://nhmis.optimaxsuites.com/docs/emr-vendors.html

System Integrators:
https://nhmis.optimaxsuites.com/docs/system-integrators.html

Preserve all four exact destinations.

Determine the most appropriate place for these links within the NHMIS experience, such as its project overview page or documentation section.

Do not add all four destinations to the main navbar.

Do not replace these URLs with guessed alternatives.

## 7. FOLLOW THE EXISTING FRONTEND ARCHITECTURE

If repository access is available, inspect the existing implementation before making changes.

Identify:

- The navbar component.
- Navigation configuration or data.
- Routing definitions.
- Dropdown components.
- Mobile navigation implementation.
- Existing styles and design tokens.
- Existing tests and testing conventions.

Use the existing framework, styling system, routing approach, and component conventions.

Do not introduce a new UI library or architectural pattern without a demonstrated need.

Prefer a maintainable, data-driven navigation configuration over duplicated desktop and mobile project lists.

Where practical, define the project navigation data in one authoritative place and derive the desktop and mobile navigation from it.

Preserve existing routes and external destinations unless a change is explicitly justified and approved.

Avoid unnecessary dependencies, excessive abstractions, and unrelated refactoring.

If repository access is unavailable, provide an implementation-ready specification and clearly distinguish proposed code changes from changes actually completed.

## 8. ACCESSIBILITY AND INTERACTION REQUIREMENTS

Implement and verify:

- Semantic navigation landmarks.
- Appropriate links for navigation destinations.
- Buttons for controls that open and close menus.
- Keyboard-accessible interaction.
- Visible keyboard focus.
- Appropriate accessible names and expanded-state information.
- Predictable focus behavior.
- Touch-friendly mobile controls.
- Responsive layouts.
- Appropriate handling of outside clicks and Escape where applicable.
- No reliance on hover as the only way to open the menu.
- No inaccessible hover-only content.
- No unintended focus traps.

Use the interaction model appropriate to the chosen design rather than adding ARIA attributes indiscriminately.

Follow established accessibility practices and test the implementation using automated checks and manual keyboard inspection.

## 9. VALIDATE THE DESIGN WITH EVIDENCE

Define success criteria before implementation.

At minimum, verify:

- Optimax Cloud can be located quickly.
- NHMIS Integration Platform can be located quickly.
- Every existing project remains accessible.
- The four NHMIS documentation links remain intact.
- There are no unintended duplicate or dead navigation links.
- The dropdown works on desktop.
- Mobile users can access the same destinations.
- Keyboard users can operate the navigation.
- The implementation does not unnecessarily complicate the existing codebase.

Where representative users are available, conduct a small usability test using realistic destination-finding tasks.

If user testing is not possible, state that usability has not been independently validated. Do not claim that the design has been proven user-friendly based solely on visual inspection.

Use the existing test framework where possible. Otherwise, recommend the smallest suitable set of tests, using tools such as Playwright and axe DevTools where appropriate.

Report actual test results rather than claiming tests passed without running them.

## 10. DELIVERABLES

Produce the following deliverables in order:

### A. Current-State Audit
A concise record of the existing navbar, project destinations, duplicated navigation, and relevant implementation details.

### B. Verified Project Inventory
A structured table of all discovered projects, their destinations, classifications, and proposed grouping.

### C. Information Architecture Recommendation
The proposed navigation hierarchy, including the rationale for the chosen labels and categories.

### D. Navigation Specification
The desktop dropdown or mega menu structure, mobile interaction model, and behavior of the Projects overview page.

### E. Visual Implementation
If repository access is available, implement the approved navigation change in the existing codebase.

Keep the scope focused on the navigation and any directly necessary supporting changes.

### F. Testing and Verification
Report the checks performed, the results, any outstanding issues, and any assumptions that still require confirmation.

### G. Maintenance Guidance
Explain how a developer should add a new project without duplicating navigation data or restructuring the navbar unnecessarily.

## 11. DESIGN QUALITY BAR

The result must feel appropriate for an established enterprise technology company.

Use a restrained, professional design that respects the existing Centrifuge Group brand.

Prioritize:

- Clear hierarchy.
- Readability.
- Alignment.
- Consistent spacing.
- Meaningful grouping.
- Predictable interactions.
- Accessible behavior.
- Maintainable implementation.

Avoid unnecessary cards, decorative icons, gradients, shadows, excessive animations, and redundant descriptions.

Do not prioritize visual novelty over usability.

Do not rebuild the website.

Do not invent project information to make the navigation appear complete.

Do not claim that the result has been validated unless the relevant checks have actually been performed.

## FINAL OBJECTIVE

Deliver a verified, scalable project navigation system that consolidates Optimax Cloud, NHMIS Integration Platform, and the existing project portfolio into a coherent experience.

The result should make important destinations easy to find today, preserve existing links and functionality, and accommodate future projects without requiring another navigation redesign.

The final recommendation must be justified by the actual website, the verified project inventory, established usability principles, and implementation constraints—not by personal preference alone.