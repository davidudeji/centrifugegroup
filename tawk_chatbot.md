# Tawk.to Chatbot Integration Specification

## 1. Purpose

Specify the existing customer-support chat integration and the requirements for completing or extending it in the Centrifuge Group website. The current feature is Tawk.to's hosted live-chat widget; it is not an in-house conversational AI bot. Conversation handling, operator availability, greetings, offline forms, and widget appearance are configured in the Tawk.to dashboard.

## 2. Current implementation

- `src/components/chatbot/TawkChatWidget.tsx` injects the official Tawk.to embed script from `https://embed.tawk.to/`.
- The property ID and widget ID are defined directly in `src/components/chatbot/TawkChatWidget.tsx`; they are not read from environment variables.
- If either value is missing, or a script with the `tawk-messenger-script` ID already exists, the component does not inject another script.
- Before loading, the component initializes `window.Tawk_API` and `window.Tawk_LoadStart`. The script is asynchronous and is appended to the document head.
- A script load error is logged and the failed script element is removed. There is no automatic retry or custom in-app error UI.
- `src/components/layout/PublicLayout.tsx` mounts the widget. The public route group in `src/App.tsx` includes the marketing pages and shop routes, so the widget is available across those routes. The standalone login and admin route groups do not use this layout.
- The frontend currently has no custom chat interface, chatbot knowledge base, conversation storage, agent handoff workflow, visitor identity integration, or app-specific chat analytics.
- The repository README describes an optional Express webhook receiver at `POST /tawk-webhook`, but no backend receiver or related configuration files are present in the inspected workspace. Treat that webhook as documented intent, not as an implemented or verified feature.

## 3. Goals

1. Provide visitors with a consistent way to start a support conversation from the public website.
2. Load the vendor widget only when valid configuration is supplied, without blocking page rendering or breaking the site if the vendor script fails.
3. Keep the widget mounted consistently during navigation among public pages and avoid duplicate script injection.
4. Keep public widget identifiers in source code and any future webhook secrets out of client-side code.
5. Make the actual implementation status and configuration steps clear to developers and site operators.

## 4. Scope

### In scope

- Tawk.to widget loading and public-site availability.
- Source-code configuration for the Tawk.to property and widget IDs.
- Safe, asynchronous integration with the existing React application lifecycle.
- Basic operational error visibility and checks for correct route coverage.
- Documenting the boundary between the frontend widget and optional server-side webhook processing.

### Out of scope

- Building a custom AI or rules-based chatbot.
- Managing support agents, business hours, chat content, greetings, or offline forms in the application; these remain Tawk.to dashboard settings.
- Persisting transcripts or visitor details in this application.
- Sending messages, personal details, or lead records to Tawk.to automatically.
- Implementing the optional webhook receiver as part of the frontend widget work.

## 5. Functional requirements

### FR-1: Configuration

- Define the Tawk.to property ID and widget ID directly in `src/components/chatbot/TawkChatWidget.tsx`.
- Do not require either ID to be provided through a frontend environment file or deployment environment variable.
- Enable the widget only when both values are non-empty.
- Treat the IDs as public widget configuration, not credentials. Never place a webhook signing secret or other credential in frontend source.

### FR-2: Script loading

- Load the official Tawk.to embed URL using the configured property and widget IDs.
- Inject the script asynchronously after the React component mounts; loading the widget must not block rendering or navigation.
- Initialize the vendor API globals before appending the script.
- Use a stable script identifier or equivalent guard so route changes and repeated component mounts do not load duplicate widgets.
- On script load failure, remove the failed element and report the failure through the repository's standard logging or notification mechanism. Do not silently present the widget as available.
- Do not add a retry loop unless a retry policy is separately approved and bounded.

### FR-3: Route coverage

- Mount the widget once in the shared public layout so it is available on marketing and shop routes, including client-side navigation between them.
- Do not mount it on standalone login or admin routes unless product requirements explicitly change.
- Ensure that navigating between public routes does not reload the vendor script or create multiple chat launchers.

### FR-4: Visitor and conversation behavior

- Use the Tawk.to-hosted widget and dashboard configuration for the visitor interface, agent availability, pre-chat form, offline behavior, and operator responses.
- Detect visitor messages that ask to speak, chat, or connect with a human, person, staff member, representative, or agent. Mark the conversation with the `human-request` Tawk.to tag and record the `human-agent-requested` event without including the message text.
- Configure the Tawk.to dashboard to route or notify staff about conversations tagged `human-request`, and make any bot-to-agent handoff/offline response behavior explicit there. The website integration can mark the request but cannot directly assign an agent or guarantee staff availability.
- Do not claim that the website stops automated responses or completes a handoff; those behaviors must be configured and verified in Tawk.to.
- Do not claim that a staff member has joined until Tawk.to confirms the handover. If no staff member is available, tell the visitor clearly and use the Tawk.to-configured offline option; do not imply that a callback or follow-up is guaranteed unless that workflow is configured.
- The handover must preserve the visitor's existing conversation context where supported by Tawk.to, so the visitor does not need to repeat the issue.
- Do not claim that a human agent is online or that a message was delivered unless the vendor widget reports that state.
- Do not add automatic collection or transmission of application user data as part of the initial integration.

### FR-5: Optional webhook boundary

- Webhook processing is a separate backend capability and is not required for the frontend widget to function.
- If the webhook is implemented, it must run server-side, validate the vendor signature against the exact raw request body before accepting an event, and keep the signing secret exclusively in server configuration.
- Limit logs to operational metadata; do not log transcript or visitor contents by default.
- Document and test webhook behavior independently from the frontend widget. Do not imply that webhook delivery, persistence, or downstream processing exists until implemented and deployed.

## 6. Non-functional requirements

- **Resilience:** Missing configuration or vendor unavailability must not prevent the rest of the website from rendering and working.
- **Performance:** The vendor script must remain asynchronous and must not be a prerequisite for the page's main content.
- **Privacy:** Do not add visitor identification, transcript storage, or analytics forwarding without an explicit privacy review and product approval. Disclose the third-party widget and its applicable privacy behavior through the site's privacy information.
- **Security:** Never expose webhook credentials in frontend environment variables or bundle output. Use the vendor's official script URL and avoid injecting untrusted markup.
- **Maintainability:** Keep integration logic isolated in the chatbot component and document configuration in the project setup guide.
- **Accessibility:** Preserve the vendor widget's accessible controls; verify that its launcher does not obscure essential site controls at supported viewport sizes.

## 7. Acceptance criteria

1. With either ID missing or blank in the component source, the app renders normally and does not append the Tawk.to script.
2. With both IDs defined in the component source, one asynchronous Tawk.to embed script is added with those IDs.
3. A script load failure is observable in logs and does not crash the app or leave a stale failed script element.
4. Loading a public page and navigating across public routes results in no more than one widget script and one widget instance.
5. The widget is present on public marketing and shop routes, and absent on standalone login and admin routes.
6. No Tawk.to webhook secret or other server credential is present in frontend source, environment examples, or generated client configuration.
7. Documentation describes the integration as hosted live chat and does not describe the optional webhook as active unless a backend implementation has been added and verified.
8. The widget remains operable on desktop and mobile layouts without covering primary navigation, checkout actions, or other essential controls.
9. When a visitor requests a person, the website adds the `human-request` tag and `human-agent-requested` event to the chat without transmitting the visitor's message text.
10. Tawk.to dashboard configuration routes/notifies staff for tagged conversations and provides the configured agent handoff or offline response; the site does not promise a response or successful handoff on its own.

## 8. Configuration and operations

Set the Tawk.to property ID and widget ID directly in `src/components/chatbot/TawkChatWidget.tsx`, using the values from the Tawk.to dashboard's chat widget settings. These public identifiers are part of the frontend source and are not secrets. Rebuild/redeploy the frontend after changing either ID. Configure appearance, greetings, availability, and offline behavior in the Tawk.to dashboard. Also configure staff routing/notifications for the `human-request` tag and verify the handoff and unavailable-agent response with test chats.

For production, verify the deployed site over HTTPS, confirm the widget loads on representative public routes, and test the behavior when the vendor script is blocked or unavailable.

## 9. Implementation notes and gaps

- The component covers configuration gating, asynchronous loading, global initialization, and a duplicate-script guard. Keep the IDs defined in source code rather than reading them from environment variables.
- The frontend recognizes common requests for a human in visitor messages and marks the chat using Tawk.to's `addTags` and `addEvent` APIs. It does not send the message text, directly assign an agent, or guarantee that staff are notified.
- Tawk.to dashboard setup is still required for staff routing/notifications, bot handoff, agent availability, and the offline fallback. Test these behaviors in the dashboard before promising live-agent response.
- Before describing the integration as complete, verify the current failed-load handling against the repository's logging conventions and test it in a browser.
- No widget-specific automated tests were found during inspection. Add focused tests for configuration gating, duplicate prevention, and script failure if the project adds a DOM-capable test setup.
- The README's backend/webhook claims should be reconciled with the actual repository before the webhook is advertised as deployed functionality.
