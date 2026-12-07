/**
 * Legal pages.
 * ---------------------------------------------------------------------------
 * The footer previously linked Privacy Policy, Terms of Service, Cookie Policy
 * and Sitemap all to `href="#"`, on every page — 4 dead links × 12 pages.
 * Neither /privacy nor /privacy-policy existed.
 *
 * That is a compliance exposure before it is an SEO one: a firm claiming HIPAA
 * and PCI-DSS work with no published privacy policy will not clear a bank's
 * vendor due diligence. Missing legal pages are also an explicit negative in
 * Google's Search Quality Rater Guidelines, and this site sits squarely in YMYL
 * territory (financial compliance, health data).
 *
 * ⚠️ CLIENT ACTION REQUIRED: these are engineering-grade drafts written to be
 * accurate about how the site actually behaves. They are NOT legal advice and
 * have not been reviewed by a lawyer. Have counsel review before relying on
 * them, and fill the bracketed placeholders.
 */

export interface LegalPage {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  lastUpdated: string;
  intro: string;
  sections: { heading: string; body: string[] }[];
}

const CONTACT_LINE =
  'Questions about this policy can be sent to info@novulabs.net, or by post to NovuLabs Technology Pvt Ltd, Islamabad, Pakistan.';

export const legalPages: LegalPage[] = [
  {
    slug: 'privacy-policy',
    title: 'Privacy Policy',
    seoTitle: 'Privacy Policy',
    description:
      'How NovuLabs collects, uses and retains personal data from this website and from client engagements, and the rights available to you.',
    lastUpdated: '16 August 2026',
    intro:
      'This policy explains what personal data NovuLabs Technology Pvt Ltd collects through novulabs.net, why we collect it, how long we keep it, and what you can ask us to do with it. It covers the website. Data we process on behalf of clients under a services agreement is governed by that agreement and by the data processing terms within it, not by this policy.',
    sections: [
      {
        heading: 'Who we are',
        body: [
          'NovuLabs Technology Pvt Ltd is a software engineering company headquartered in Islamabad, Pakistan. For the purposes of this policy we are the data controller for personal data collected through this website.',
          'For personal data we process while delivering services to a client, the client is the controller and we act as a processor under the terms of the relevant services agreement.',
        ],
      },
      {
        heading: 'What we collect, and why',
        body: [
          '<strong>Information you give us.</strong> When you submit the contact or consultation form we collect your name, work email address, the service area you selected and the content of your message. We use it solely to respond to your enquiry and to conduct any resulting engagement. If you subscribe to updates we collect your email address for that purpose only.',
          '<strong>Information collected automatically.</strong> Our hosting infrastructure records standard server logs (IP address, user agent, requested URL, timestamp and referring page) which are used to operate the site securely and to diagnose faults.',
          '<strong>What we do not collect.</strong> We do not ask for, and you should not send us, sensitive personal data, financial account details, health information or credentials through this website\'s forms.',
        ],
      },
      {
        heading: 'Legal basis for processing',
        body: [
          'Where the General Data Protection Regulation applies to a visitor, we rely on legitimate interests for responding to business enquiries and for the security logging described above, and on consent for marketing emails. Consent can be withdrawn at any time using the unsubscribe link in any such email or by writing to us.',
        ],
      },
      {
        heading: 'Who we share it with',
        body: [
          'We do not sell personal data and we do not share it for advertising purposes.',
          'We share data with service providers who help us operate: our hosting provider, and the transactional email provider used to deliver form submissions. These providers act on our instructions and are bound by contract.',
          'We will disclose data where we are legally required to do so by a competent authority.',
        ],
      },
      {
        heading: 'International transfers',
        body: [
          'Our infrastructure providers may process data outside Pakistan. Where we transfer personal data internationally we do so under the relevant provider\'s contractual data protection terms. [Client to confirm hosting regions and list them here.]',
        ],
      },
      {
        heading: 'How long we keep it',
        body: [
          'Enquiry correspondence is retained for 24 months from the last contact, unless it becomes part of a client engagement record, in which case it is retained for the period set out in the services agreement. Subscription email addresses are retained until you unsubscribe. Server logs are retained for 90 days.',
        ],
      },
      {
        heading: 'Your rights',
        body: [
          'You can ask us for a copy of the personal data we hold about you, ask us to correct it if it is wrong, ask us to delete it, or object to our processing it. Write to info@novulabs.net and we will respond within 30 days.',
          'If you are in the EU or UK and are not satisfied with our response, you may complain to your national supervisory authority.',
        ],
      },
      {
        heading: 'Security',
        body: [
          'This site is served exclusively over HTTPS. Access to enquiry data is limited to staff who need it to respond. We would rather describe our controls accurately than make broad assurances: if you are evaluating us as a vendor and need detail on our security posture, ask and we will provide it under NDA.',
        ],
      },
      { heading: 'Changes and contact', body: [
        'We will update this page if our practices change, and the date at the top will reflect the most recent revision.',
        CONTACT_LINE,
      ] },
    ],
  },

  {
    slug: 'terms-of-service',
    title: 'Terms of Service',
    seoTitle: 'Terms of Service',
    description:
      'The terms governing use of novulabs.net, including intellectual property, acceptable use, and the limits of what this website constitutes.',
    lastUpdated: '16 August 2026',
    intro:
      'These terms govern your use of novulabs.net. They do not govern any services engagement; that is covered by a separate written agreement. If the two ever conflict, the services agreement prevails.',
    sections: [
      {
        heading: 'Acceptance',
        body: ['By using this website you accept these terms. If you do not accept them, please do not use the site.'],
      },
      {
        heading: 'What this website is not',
        body: [
          'Content on this site, including the technical articles, is provided for general information. It is not legal, regulatory, financial, clinical or professional advice, and it is not a substitute for advice on your specific circumstances.',
          'Our articles discuss regulatory frameworks including those administered by the State Bank of Pakistan, the Financial Monitoring Unit and the US Department of Health and Human Services. Regulations change, and our description of them may be out of date by the time you read it. Verify against the primary sources we link before relying on anything here.',
          'Nothing on this site constitutes an offer capable of acceptance. Engagements begin with a written agreement.',
        ],
      },
      {
        heading: 'Intellectual property',
        body: [
          'The content, design, code and branding of this website are owned by NovuLabs Technology Pvt Ltd unless otherwise indicated. You may read, quote with attribution, and link to it. You may not reproduce it wholesale or present it as your own.',
          'Third-party names and marks referenced on this site (including Mastercard, Visa, NADRA, RAAST and others) are the property of their respective owners and are used for identification only.',
        ],
      },
      {
        heading: 'Acceptable use',
        body: [
          'Do not attempt to gain unauthorised access to this site or its infrastructure, interfere with its operation, or use it to distribute unlawful or malicious content. Automated access is permitted for search and AI crawlers as described in our robots.txt; other automated access at a rate that degrades service is not.',
        ],
      },
      {
        heading: 'Limitation of liability',
        body: [
          'This website is provided on an "as is" basis. To the fullest extent permitted by applicable law, NovuLabs is not liable for any loss arising from reliance on information published here. Nothing in these terms limits liability that cannot lawfully be limited.',
        ],
      },
      {
        heading: 'Governing law and contact',
        body: [
          'These terms are governed by the laws of Pakistan, and the courts of Islamabad have exclusive jurisdiction over any dispute arising from them.',
          CONTACT_LINE,
        ],
      },
    ],
  },

  {
    slug: 'cookie-policy',
    title: 'Cookie Policy',
    seoTitle: 'Cookie Policy',
    description:
      'What novulabs.net stores in your browser and why: which cookies are necessary, what is not used, and how to clear them. Real behaviour, not boilerplate.',
    lastUpdated: '16 August 2026',
    intro:
      'This page describes what novulabs.net stores in your browser. It is written to match what the site actually does: if we add analytics or advertising technology later, this page will be updated before that goes live, not after.',
    sections: [
      {
        heading: 'What a cookie is',
        body: [
          'A cookie is a small text file a website asks your browser to store and send back on later visits. Related technologies (local storage, session storage) work similarly and are covered by this policy.',
        ],
      },
      {
        heading: 'What this site currently uses',
        body: [
          '<strong>Strictly necessary.</strong> Cookies required for the site to function and to protect the contact form against abuse. These cannot be disabled without breaking the site, and they do not track you across other websites.',
          '<strong>Analytics.</strong> [Client to confirm.] If an analytics tool is in use, name it here along with the data it collects, its retention period, and whether IP addresses are anonymised. If none is in use, state that plainly; it is a genuine privacy advantage and worth saying.',
          '<strong>Advertising and cross-site tracking.</strong> None. We do not run advertising technology on this site and do not share visitor data with advertising networks.',
        ],
      },
      {
        heading: 'Third-party resources',
        body: [
          'This site loads some stylesheets and scripts from a public content delivery network. Requesting a file from a CDN discloses your IP address and user agent to that provider as a technical necessity of the request. We are progressively self-hosting these assets, which removes that disclosure and improves page performance at the same time.',
        ],
      },
      {
        heading: 'Controlling cookies',
        body: [
          'Every major browser lets you view, block and delete cookies through its settings. Blocking strictly necessary cookies may prevent parts of this site from working.',
          CONTACT_LINE,
        ],
      },
    ],
  },
  {
    slug: 'terms-and-conditions',
    title: 'Terms & Conditions',
    seoTitle: 'Terms & Conditions and Service Policies',
    description:
      'Payment, prototype, design, development, hosting and SEO terms for NovuLabs services.',
    lastUpdated: '7 December 2026',
    intro:
      'These terms apply when you contact NovuLabs, approve a proposal or quotation, place an order, or use our services. They should be read together with any separate agreement or Statement of Work approved for your project. If a signed agreement or approved proposal contains different terms, that project document applies to the extent of the difference.',
    sections: [
      {
        heading: 'Payments',
        body: [
          'For a custom design or software development project, the usual payment schedule is 20% before work starts, 60% when the first project demo is delivered, and the remaining 20% before final handover. A different schedule may apply if it is written in the approved proposal or agreement.',
          'The 20% advance is generally non-refundable. Refund requests are assessed under the Refund Policy, the signed agreement and applicable law.',
          'SEO service fees must be paid in advance. Prices and invoices exclude government taxes unless the invoice says otherwise; applicable taxes will be charged as required by law.',
          'For outsourced projects, payment is made after the project is fully completed unless another arrangement is agreed in writing.',
        ],
      },
      {
        heading: 'Prototypes',
        body: [
          'Prototype work starts after the required advance payment is received. Our standard process may include up to two prototype concepts: we normally present one concept first and work with the client to improve it.',
          'More than one prototype is provided only when included in a special offer or approved proposal. We aim to design practical products and may involve users or obtain user feedback during design.',
        ],
      },
      {
        heading: 'Design and development',
        body: [
          'The client should review and approve the website or application design within the first week of the design stage, unless another review period is agreed.',
          'NovuLabs develops the features listed in the approved proposal or Statement of Work. A new feature or change outside the agreed scope may require additional time and charges. We will confirm the impact and cost before starting that work.',
          'For website projects, NovuLabs provides six months of maintenance for updates to the features originally delivered, unless the proposal says otherwise. Maintenance after that period is charged separately.',
        ],
      },
      {
        heading: 'Domain and hosting',
        body: [
          'NovuLabs may arrange domain registration and hosting through third-party providers. Domain registration normally starts after receiving at least 50% of the applicable domain or project payment, as stated in the proposal.',
          'The client must pay domain and hosting renewal charges at least one month before expiry. If renewal charges are not paid on time, the domain or hosting service may expire and interrupt the website, email or access to stored website data.',
          'Third-party hosting providers control their own infrastructure. NovuLabs is not responsible for their outages or service failures, but will provide reasonable assistance where included in our agreement.',
        ],
      },
      {
        heading: 'Search engine optimization',
        body: [
          'SEO services are charged monthly and paid in advance. Advertising and campaign costs, including PPC, CPC, AdSense and other paid campaigns, are paid by the client separately from NovuLabs’ service fee.',
          'The client is responsible for major errors or technical problems on a website developed by another provider, unless fixing them is included in our agreement. Writing or rewriting main website pages is charged separately unless included in the SEO package.',
          'Spam links or other SEO problems created before our services began may affect results. The number of included keywords is stated in the proposal; additional keywords may require extra charges or a separate agreement.',
          'SEO results take time. A service period of three to six months may be recommended depending on the website and competition, but no specific ranking or result is guaranteed. Search engine changes during or after the service period may affect rankings and are outside our control.',
        ],
      },
      {
        heading: 'General notes',
        body: [
          'Clients should read the proposal carefully and raise questions before approving it. These terms should be read with the applicable Privacy Policy, subscription terms, service-level agreement and project-specific contract.',
          'These are plain-language policy drafts and are not a legal review or legal advice. Have the final terms reviewed by qualified counsel before relying on them in a client contract.',
          CONTACT_LINE,
        ],
      },
    ],
  },
  {
    slug: 'refund-policy',
    title: 'Refund Policy',
    seoTitle: 'Refund Policy',
    description:
      'How NovuLabs reviews refund requests for software projects, subscriptions, maintenance, support and consultancy.',
    lastUpdated: '7 December 2026',
    intro:
      'This policy explains when a client may request a refund for software development, subscriptions, maintenance, consultancy or other digital services provided by NovuLabs. A signed agreement and applicable law continue to apply.',
    sections: [
      {
        heading: 'Custom software development',
        body: [
          'Payments for work already completed and milestones approved by the client are generally not refundable. An advance payment is generally non-refundable, subject to the signed agreement and applicable law.',
          'If a payment covers work that has not started or costs NovuLabs has not incurred, the unused portion may be considered for a refund. A refund calculation may take into account completed work, approved expenses and commitments that cannot reasonably be cancelled.',
        ],
      },
      {
        heading: 'SaaS and subscription services',
        body: [
          'Subscription fees are paid in advance. Clients may cancel future renewals according to the subscription terms. Fees for a billing period that has already started are generally non-refundable unless the law or a written agreement requires otherwise.',
          'Duplicate payments and confirmed billing errors will be reviewed and corrected or refunded where appropriate. Trial, promotional and introductory offers are subject to the conditions shown when the offer is made.',
        ],
      },
      {
        heading: 'Maintenance, support and consultancy',
        body: [
          'Fees for maintenance or support already provided are generally non-refundable. Prepaid services that have not been used may be reviewed for a refund or service credit under the relevant agreement.',
          'Consultancy fees for meetings, assessments, reports, research or advice already delivered are generally non-refundable.',
        ],
      },
      {
        heading: 'When a refund may be considered',
        body: [
          'NovuLabs may review a refund request if the client was charged more than once for the same payment, an invoice contains an incorrect charge, a paid service was not provided, NovuLabs materially failed to provide a service included in the agreement, the agreement allows a refund after cancellation, or a refund is required by applicable law.',
        ],
      },
      {
        heading: 'How to request a refund',
        body: [
          'Send a written request to info@novulabs.net with your name and contact details, invoice or transaction reference, the project or service involved, payment date, reason for the request and any supporting documents available.',
        ],
      },
      {
        heading: 'Review and processing',
        body: [
          'NovuLabs may ask for more information before reviewing a request. We normally acknowledge it within five business days and communicate a decision within fifteen business days after receiving all required information.',
          'Approved refunds are normally processed within ten business days after approval. The time for funds to reach the client depends on the bank, card provider, payment gateway or international payment service. Where practical, refunds are sent using the original payment method.',
        ],
      },
      {
        heading: 'Costs that may not be refunded',
        body: [
          'Where allowed by law and disclosed to the client, a refund may deduct development work already completed, third-party software licences purchased, hosting or infrastructure costs incurred, external API or service charges, consultancy already delivered and other approved project costs that cannot be recovered.',
          'Nothing in this policy removes any consumer or other legal right that cannot legally be excluded.',
          CONTACT_LINE,
        ],
      },
    ],
  },
  {
    slug: 'cancellation-policy',
    title: 'Cancellation and Termination Policy',
    seoTitle: 'Cancellation and Termination Policy',
    description:
      'How clients can cancel NovuLabs projects, subscriptions, maintenance, consultancy and other services.',
    lastUpdated: '7 December 2026',
    intro:
      'This policy explains how clients can cancel projects, subscriptions, maintenance, consultancy and other NovuLabs services. Project-specific agreements may set different requirements.',
    sections: [
      {
        heading: 'Cancellation by the client',
        body: [
          'To cancel a project or service, send a written request to info@novulabs.net. Include the project name and the relevant agreement, invoice or subscription reference. A project cancellation takes effect when NovuLabs confirms the written request, unless the agreement says otherwise.',
        ],
      },
      {
        heading: 'Cancelling a custom software project',
        body: [
          'When a client cancels a project, NovuLabs will identify work completed up to the cancellation date, calculate any unpaid amount for completed milestones and approved work, and identify third-party costs that cannot be recovered where the agreement allows them to be charged.',
          'We will review whether any payment relates to work that has not been performed and may be refundable. Handover of completed work is arranged according to the agreement and applicable payment conditions.',
        ],
      },
      {
        heading: 'Cancelling a subscription',
        body: [
          'A subscription can be cancelled through account settings, if available, or by contacting support. Unless the subscription terms say otherwise, cancellation stops future automatic renewals and access normally continues until the end of the current paid billing period.',
          'Part of a billing period is not automatically refundable. Data export or deletion follows the applicable service terms and data-retention requirements.',
        ],
      },
      {
        heading: 'Cancelling maintenance services',
        body: [
          'Unless a different period is agreed in writing, the client must give 30 days’ written notice to cancel maintenance services. Fees for work already provided and approved costs incurred before cancellation remain payable.',
        ],
      },
      {
        heading: 'Suspension or termination by NovuLabs',
        body: [
          'NovuLabs may suspend or end a service if the client seriously breaches the agreement, does not pay an overdue amount after notice, uses the service for unlawful activities, creates a serious security risk, providing the service becomes unlawful, or an event outside reasonable control makes continued service impossible for an extended period.',
          'Where reasonably possible, NovuLabs will give written notice and an opportunity to resolve the issue.',
        ],
      },
      {
        heading: 'What happens after termination',
        body: [
          'Outstanding invoices remain payable under the agreement, and access to the relevant service may be stopped. Both parties must continue to protect confidential information. Ownership of software and other intellectual property is handled under the relevant agreement.',
          'Client data is returned, exported or deleted as required by the agreement and applicable law. Terms intended to continue after termination remain in effect.',
        ],
      },
      {
        heading: 'Notice periods and contact',
        body: [
          'Maintenance cancellation requires 30 days’ written notice unless another period is agreed. Subscription cancellation normally takes effect at the end of the current paid billing period. Send cancellation requests to info@novulabs.net.',
          CONTACT_LINE,
        ],
      },
    ],
  },
  {
    slug: 'software-delivery-policy',
    title: 'Software Delivery Policy',
    seoTitle: 'Software Delivery Policy',
    description:
      'What NovuLabs delivers and how requirements, development, testing, acceptance, deployment and handover are handled.',
    lastUpdated: '7 December 2026',
    intro:
      'This policy explains how NovuLabs delivers software products, custom software, websites, mobile applications, integrations and technical consultancy work. The approved proposal, quotation, Statement of Work or agreement defines the deliverables for each project.',
    sections: [
      {
        heading: 'What will be delivered',
        body: [
          'Depending on the project and agreement, deliverables may include software applications, websites and web portals; mobile applications; source code if included; database structures and configurations; technical documents and user guides; installation or deployment files; training sessions; and API documentation or agreed integration components.',
        ],
      },
      {
        heading: 'Project delivery stages',
        body: [
          'Requirements: discuss the client’s needs, goals and technical requirements.',
          'Planning and design: prepare the system plan, workflows, prototypes and screen designs included in the project.',
          'Development: build the agreed features.',
          'Testing: test functionality, integrations, security and compatibility as required by the project.',
          'User acceptance testing: the client reviews the software and sends written feedback about defects or differences from approved requirements.',
          'Deployment and handover: install or launch the software in the agreed environment and provide the agreed files, access details, documents and training, subject to payment and ownership terms.',
        ],
      },
      {
        heading: 'Delivery timelines',
        body: [
          'Expected delivery dates are stated in the project agreement. Timelines may change because of scope changes, late feedback or approvals, missing information or documents, third-party delays, hosting or infrastructure problems, regulatory requirements or events outside either party’s reasonable control.',
          'NovuLabs will inform the client about important delays and revised delivery dates.',
        ],
      },
      {
        heading: 'Review and acceptance',
        body: [
          'The client must review each delivery within the period stated in the Statement of Work and send a written list of important defects or items that do not match approved requirements.',
          'NovuLabs will correct verified defects within the agreed warranty or correction period. Requests for new features or changes to approved requirements are treated as change requests and may involve additional charges or time.',
        ],
      },
      {
        heading: 'Source code and documentation',
        body: [
          'NovuLabs transfers source code, deployment files, access credentials and technical documents only if they are included in the agreement. Any transfer of intellectual property follows the ownership and payment conditions in that agreement.',
        ],
      },
      {
        heading: 'How digital items are delivered',
        body: [
          'Depending on the project, NovuLabs may deliver files or access through secure cloud storage, approved code repositories, client portals, email, secure file transfer or the live production environment. We may verify the identity and authority of a recipient before sharing sensitive information.',
        ],
      },
      {
        heading: 'Hosting, deployment and confirmation',
        body: [
          'Hosting, domain registration, cloud infrastructure and third-party subscriptions are covered by the relevant commercial agreement. Unless specifically included, hosting and recurring infrastructure charges are separate from the software development fee.',
          'NovuLabs may ask the client to confirm in writing that delivery, acceptance or handover has been received. Clients should keep copies of delivery confirmations and project documents.',
          'For delivery-related questions, contact info@novulabs.net.',
          CONTACT_LINE,
        ],
      },
    ],
  },
];

export function getLegalPage(slug: string): LegalPage | undefined {
  return legalPages.find((p) => p.slug === slug);
}
