export type ServiceIconKey =
  | "headphones"
  | "message-square"
  | "mail"
  | "trending-up"
  | "layers"
  | "code-2";

export interface ServiceBenefit {
  title: string;
  description: string;
}

export interface DeliveryPhase {
  step: string;
  title: string;
  description: string;
}

export interface ServiceItem {
  number: string;
  slug: string;
  href: string;
  title: string;
  shortTitle: string;
  footerTitle: string;
  tagline: string;
  shortDescription: string;
  introduction: string;
  extendedContext: string;
  image: string;
  imageAlt: string;
  icon: ServiceIconKey;
  capabilities: string[];
  benefits: ServiceBenefit[];
  deliveryApproach: DeliveryPhase[];
  idealFor: string[];
  seoTitle: string;
  seoDescription: string;
  relatedSlugs: string[];
}

export const servicesData: ServiceItem[] = [
  {
    number: "01",
    slug: "voice-process",
    href: "/services/voice-process/",
    title: "Voice Process Solutions",
    shortTitle: "Voice Process Solutions",
    footerTitle: "Voice Process Solutions",
    tagline: "Structured, empathetic voice engagement across domestic and international markets.",
    shortDescription:
      "Delivering professional voice-based customer engagement and communication solutions for domestic and international businesses.",
    introduction:
      "Voice remains one of the most decisive touchpoints in customer experience. Trimbis Technology provides disciplined inbound and outbound voice process operations designed to protect brand tone, resolve queries accurately, and strengthen long-term customer relationships.",
    extendedContext:
      "Drawing on over 15 years of industry experience across domestic India and international business environments, our voice operations emphasize clear communication standards, consistent workflow adherence, and adaptable capacity aligned to each client's service expectations.",
    image: "/images/services/voice-process.webp",
    imageAlt:
      "Illustrative photograph of a customer support executive wearing a headset at a modern corporate workstation",
    icon: "headphones",
    capabilities: [
      "Inbound Customer Support",
      "Outbound Customer Support",
      "Customer Care Operations",
      "Technical Voice Support",
      "Telemarketing Solutions",
      "Customer Relationship Management",
      "Voice-Based Business Operations",
    ],
    benefits: [
      {
        title: "Consistent Brand Representation",
        description:
          "Structured call handling protocols ensure every customer interaction reflects your organization's communication standards and professionalism.",
      },
      {
        title: "First-Contact Resolution Focus",
        description:
          "Clear escalation pathways and informed support workflows help resolve routine inquiries and technical requests efficiently.",
      },
      {
        title: "Domestic & International Readiness",
        description:
          "Operational understanding of diverse customer expectations allows flexible alignment across local and global business audiences.",
      },
      {
        title: "Scalable Operational Support",
        description:
          "Voice engagement workflows structured to adapt as your customer volumes, product lines, or support hours evolve.",
      },
    ],
    deliveryApproach: [
      {
        step: "01",
        title: "Discovery & Call Flow Mapping",
        description:
          "Align on brand tone, customer inquiry categories, escalation hierarchies, and operational objectives before launch.",
      },
      {
        step: "02",
        title: "Knowledge Transfer & Readiness",
        description:
          "Establish clear scripts, reference documentation, and product orientation tailored to your specific customer journey.",
      },
      {
        step: "03",
        title: "Structured Voice Execution",
        description:
          "Deliver attentive inbound and outbound voice operations governed by consistent handling discipline and documentation.",
      },
      {
        step: "04",
        title: "Review & Continuous Refinement",
        description:
          "Regularly evaluate call feedback and recurring inquiry patterns to refine responsiveness and customer experience.",
      },
    ],
    idealFor: [
      "Organizations seeking dedicated inbound customer care",
      "Businesses scaling outbound follow-up and outreach operations",
      "Technology and service providers needing structured Tier-1 technical voice support",
      "Domestic and international companies consolidating voice engagement",
    ],
    seoTitle: "Voice Process Solutions | Inbound & Outbound BPO | Trimbis Technology",
    seoDescription:
      "Professional voice process outsourcing from Trimbis Technology Private Limited covering inbound support, outbound support, customer care, technical voice support and CRM.",
    relatedSlugs: ["chat-process", "email-process", "sales-process"],
  },
  {
    number: "02",
    slug: "chat-process",
    href: "/services/chat-process/",
    title: "Chat Process Solutions",
    shortTitle: "Chat Process Solutions",
    footerTitle: "Chat Process Solutions",
    tagline: "Responsive digital conversations that guide, assist, and retain customers in real time.",
    shortDescription:
      "Enhancing customer experience through responsive, efficient, and professional digital communication.",
    introduction:
      "Today's customers expect immediate, articulate assistance without friction. Our chat process solutions combine prompt digital responsiveness with thoughtful human communication so every online interaction moves seamlessly toward clarity and resolution.",
    extendedContext:
      "Whether handling pre-sales product questions, active order assistance, or chat-based troubleshooting, we structure live chat operations to integrate smoothly into broader multichannel customer experience frameworks.",
    image: "/images/services/chat-process.webp",
    imageAlt:
      "Illustrative photograph of a digital support specialist responding to customer inquiries on dual monitors",
    icon: "message-square",
    capabilities: [
      "Live Chat Support",
      "Real-Time Customer Assistance",
      "Online Customer Engagement",
      "Product & Service Inquiries",
      "Customer Query Resolution",
      "Chat-Based Technical Assistance",
      "Multichannel Customer Communication",
    ],
    benefits: [
      {
        title: "Prompt Digital Engagement",
        description:
          "Real-time responsiveness reduces abandonment during product evaluation and keeps active customers supported throughout their journey.",
      },
      {
        title: "Accurate Written Communication",
        description:
          "Structured messaging guidelines maintain clarity, courteous tone, and precise information across simultaneous chat interactions.",
      },
      {
        title: "Seamless Multichannel Continuity",
        description:
          "Chat workflows designed to coordinate naturally alongside voice and email queues for a unified customer experience.",
      },
      {
        title: "Guided Query Resolution",
        description:
          "Efficient triage distinguishes quick inquiries from technical requests requiring deeper troubleshooting or ticket escalation.",
      },
    ],
    deliveryApproach: [
      {
        step: "01",
        title: "Channel & Journey Alignment",
        description:
          "Review your live chat touchpoints, common visitor questions, and response expectations across web and digital channels.",
      },
      {
        step: "02",
        title: "Response Library Preparation",
        description:
          "Develop clear reference answers, tone rules, and escalation triggers while keeping conversations natural and human.",
      },
      {
        step: "03",
        title: "Live Digital Execution",
        description:
          "Operate responsive chat queues covering product inquiries, support requests, and guided technical assistance.",
      },
      {
        step: "04",
        title: "Insight Feedback Loop",
        description:
          "Summarize recurring customer questions and friction points to help strengthen self-service content and product communication.",
      },
    ],
    idealFor: [
      "E-commerce and digital platforms supporting active online shoppers",
      "SaaS and IT-enabled businesses offering real-time user assistance",
      "Service organizations expanding beyond phone-only customer care",
      "Brands looking to standardize multichannel written communication",
    ],
    seoTitle: "Chat Process Solutions | Live Chat Support Outsourcing | Trimbis Technology",
    seoDescription:
      "Responsive chat process outsourcing and live chat customer support services by Trimbis Technology Private Limited for domestic and international businesses.",
    relatedSlugs: ["email-process", "voice-process", "it-digital"],
  },
  {
    number: "03",
    slug: "email-process",
    href: "/services/email-process/",
    title: "Email Process Solutions",
    shortTitle: "Email Process Solutions",
    footerTitle: "Email Process Solutions",
    tagline: "Organized, accountable correspondence for every inquiry, request, and follow-up.",
    shortDescription:
      "Streamlining business communication through structured email management and professional customer correspondence.",
    introduction:
      "Email remains the formal backbone of business communication and complex issue resolution. Trimbis Technology brings systematic triage, careful verification, and articulate written responses to high-volume customer and back-office email operations.",
    extendedContext:
      "Our structured approach prevents missed follow-ups, standardizes complaint handling, and ensures every customer receives complete, respectful, and accurately documented correspondence.",
    image: "/images/services/email-process.webp",
    imageAlt:
      "Illustrative photograph of a business communication executive managing structured email correspondence on a laptop",
    icon: "mail",
    capabilities: [
      "Customer Email Support",
      "Email Query Management",
      "Complaint & Request Handling",
      "Email Response Management",
      "Order & Service-Related Inquiries",
      "Follow-Up Communication",
      "Back-Office Email Operations",
    ],
    benefits: [
      {
        title: "Organized Queue Discipline",
        description:
          "Categorization and prioritization workflows keep incoming mailboxes structured so urgent requests receive timely attention.",
      },
      {
        title: "Formal Documentation & Traceability",
        description:
          "Consistent threading and clear case notes preserve an accurate communication record for customer service and internal teams.",
      },
      {
        title: "Empathetic Complaint Resolution",
        description:
          "Thoughtful, policy-aligned replies address sensitive issues professionally and help preserve customer confidence.",
      },
      {
        title: "Reliable Follow-Up Continuity",
        description:
          "Structured tracking ensures multi-step inquiries and pending verifications are carried through to completion.",
      },
    ],
    deliveryApproach: [
      {
        step: "01",
        title: "Mailbox Audit & Categorization",
        description:
          "Structure incoming email streams by urgency, topic, order stage, and required internal department coordination.",
      },
      {
        step: "02",
        title: "Policy & Correspondence Standards",
        description:
          "Establish clear reply structures, approval rules for exceptions, and professional writing guidelines matching your brand.",
      },
      {
        step: "03",
        title: "Queue Execution & Follow-Up",
        description:
          "Handle day-to-day customer queries, service requests, and scheduled follow-ups with consistent accuracy.",
      },
      {
        step: "04",
        title: "Backlog & Trend Review",
        description:
          "Identify recurring email triggers and operational bottlenecks to streamline both response workflows and upstream processes.",
      },
    ],
    idealFor: [
      "Companies managing high volumes of order, billing, or service emails",
      "Organizations requiring disciplined complaint and request documentation",
      "Businesses connecting front-office correspondence with backend verification",
      "Enterprises seeking dependable non-voice customer communication",
    ],
    seoTitle: "Email Process Solutions | Email Support Outsourcing | Trimbis Technology",
    seoDescription:
      "Structured email process outsourcing, customer email support, complaint handling and back-office email operations from Trimbis Technology Private Limited.",
    relatedSlugs: ["back-office", "chat-process", "voice-process"],
  },
  {
    number: "04",
    slug: "sales-process",
    href: "/services/sales-process/",
    title: "Sales Process Solutions",
    shortTitle: "Sales Process Solutions",
    footerTitle: "Sales Process Solutions",
    tagline: "Disciplined sales engagement focused on qualified pipelines and sustainable growth.",
    shortDescription:
      "Supporting business growth through strategic sales engagement, customer acquisition, and lead generation solutions.",
    introduction:
      "Sustainable revenue growth depends on consistent outreach, thoughtful qualification, and disciplined follow-up. Trimbis Technology supports sales organizations across the full engagement lifecycle—from initial lead generation and appointment setting to upselling, cross-selling, and account follow-up.",
    extendedContext:
      "We approach sales outsourcing as a consultative extension of your commercial team, balancing target focus with respectful, value-driven communication that safeguards your market reputation.",
    image: "/images/services/sales-process.webp",
    imageAlt:
      "Illustrative photograph of a corporate sales team discussing strategy around a modern glass meeting table",
    icon: "trending-up",
    capabilities: [
      "Inbound Sales",
      "Outbound Sales",
      "Tele Sales Operations",
      "Lead Generation",
      "Appointment Setting",
      "Customer Acquisition",
      "Upselling & Cross-Selling",
      "Sales Follow-Up Management",
      "Business Development Support",
    ],
    benefits: [
      {
        title: "Focused Pipeline Development",
        description:
          "Structured prospecting and appointment setting allow your core leadership and closers to focus on high-priority conversations.",
      },
      {
        title: "Consultative Customer Engagement",
        description:
          "Value-oriented outreach builds credibility with prospects rather than relying on aggressive or scripted hard-selling.",
      },
      {
        title: "Lifecycle Revenue Support",
        description:
          "Coordinated upselling, cross-selling, and timely follow-up help maximize engagement with existing customer relationships.",
      },
      {
        title: "Transparent Process Tracking",
        description:
          "Organized lead updates and follow-up logging maintain clear visibility into outreach stages and next actions.",
      },
    ],
    deliveryApproach: [
      {
        step: "01",
        title: "Audience & Value Proposition Alignment",
        description:
          "Define ideal customer profiles, offering highlights, qualification criteria, and realistic engagement milestones.",
      },
      {
        step: "02",
        title: "Outreach & Conversation Design",
        description:
          "Prepare structured inbound conversion flows, outbound call frameworks, objection handling guidance, and follow-up cadences.",
      },
      {
        step: "03",
        title: "Active Sales Execution",
        description:
          "Conduct lead generation, tele-sales operations, appointment booking, and follow-up management with disciplined tracking.",
      },
      {
        step: "04",
        title: "Pipeline Calibration",
        description:
          "Review prospect feedback and qualification quality regularly to sharpen messaging and improve handover efficiency.",
      },
    ],
    idealFor: [
      "Growing businesses expanding domestic or international outreach",
      "B2B and B2C teams seeking structured lead generation and appointment setting",
      "Organizations optimizing inbound inquiry conversion and follow-up",
      "Enterprises introducing upselling and cross-selling workflows",
    ],
    seoTitle: "Sales Process Solutions | Lead Generation & Sales Outsourcing | Trimbis Technology",
    seoDescription:
      "Strategic sales process outsourcing from Trimbis Technology Private Limited including inbound sales, outbound sales, tele-sales, lead generation and appointment setting.",
    relatedSlugs: ["voice-process", "email-process", "it-digital"],
  },
  {
    number: "05",
    slug: "back-office",
    href: "/services/back-office/",
    title: "Back-Office & Non-Voice Solutions",
    shortTitle: "Back-Office & Non-Voice Solutions",
    footerTitle: "Back-Office Solutions",
    tagline: "Dependable backend execution that keeps core business operations accurate and agile.",
    shortDescription:
      "Helping organizations improve operational efficiency through reliable backend and administrative support services.",
    introduction:
      "Strong customer-facing delivery relies on accurate, orderly backend operations. Trimbis Technology executes essential administrative, data, verification, and order-processing workflows so your internal teams can stay focused on strategic priorities.",
    extendedContext:
      "Built around careful attention to detail and disciplined handling of business information, our non-voice support services help reduce operational friction and maintain clean, reliable records across departments.",
    image: "/images/services/back-office.webp",
    imageAlt:
      "Illustrative photograph of back-office operations specialists reviewing structured records at dual-monitor desks",
    icon: "layers",
    capabilities: [
      "Data Entry & Processing",
      "Document Management",
      "Data Verification",
      "Order Processing",
      "Administrative Support",
      "Backend Operations",
      "Information Management",
    ],
    benefits: [
      {
        title: "Improved Record Accuracy",
        description:
          "Structured entry and verification checkpoints help keep databases, orders, and business documentation dependable.",
      },
      {
        title: "Reduced Administrative Load",
        description:
          "Offloading repetitive backend tasks frees internal teams to concentrate on decision-making, client strategy, and innovation.",
      },
      {
        title: "Orderly Document Workflows",
        description:
          "Systematic indexing and information management make operational records easier to track, retrieve, and maintain.",
      },
      {
        title: "Flexible Operational Capacity",
        description:
          "Adaptable support structures align backend throughput with cyclical demand and evolving business volumes.",
      },
    ],
    deliveryApproach: [
      {
        step: "01",
        title: "Workflow & Data Standard Review",
        description:
          "Map input formats, validation rules, handling steps, and confidentiality expectations for each backend process.",
      },
      {
        step: "02",
        title: "SOP & Checklist Documentation",
        description:
          "Establish clear step-by-step operating procedures and exception-handling rules to ensure repeatable accuracy.",
      },
      {
        step: "03",
        title: "Disciplined Backend Execution",
        description:
          "Process data, orders, documents, and administrative queues systematically within agreed turnaround expectations.",
      },
      {
        step: "04",
        title: "Verification & Process Optimization",
        description:
          "Review recurring data discrepancies and handoff points to keep records clean and workflows efficient.",
      },
    ],
    idealFor: [
      "Organizations processing recurring orders, applications, or digital documents",
      "Companies needing structured data entry, cleansing, and verification",
      "Teams seeking dependable administrative and backend support",
      "Businesses streamlining information management across departments",
    ],
    seoTitle: "Back-Office & Non-Voice Solutions | Support Services | Trimbis Technology",
    seoDescription:
      "Reliable back-office and non-voice outsourcing services by Trimbis Technology Private Limited covering data entry, verification, document management and order processing.",
    relatedSlugs: ["email-process", "it-digital", "chat-process"],
  },
  {
    number: "06",
    slug: "it-digital",
    href: "/services/it-digital/",
    title: "IT & Digital Solutions",
    shortTitle: "IT & Digital Solutions",
    footerTitle: "IT & Digital Solutions",
    tagline: "Practical technology solutions engineered to support growth and operational efficiency.",
    shortDescription:
      "Enabling businesses to strengthen their digital presence and operational capabilities through technology-driven solutions.",
    introduction:
      "Modern operations and digital presence go hand in hand. Trimbis Technology delivers web development, custom software, application engineering, IT consulting, and technology integration designed to solve practical business problems reliably.",
    extendedContext:
      "Because we operate at the intersection of business processes and technology, our IT and digital solutions focus on usability, maintainability, and smooth alignment with your everyday operational workflows.",
    image: "/images/services/it-digital.webp",
    imageAlt:
      "Illustrative photograph of software engineers collaborating on web architecture in a bright modern workspace",
    icon: "code-2",
    capabilities: [
      "Website Development",
      "Software Development",
      "Web Application Development",
      "IT Consulting & Support",
      "Technical Support Services",
      "Digital Business Solutions",
      "Technology Integration",
    ],
    benefits: [
      {
        title: "Business-Aligned Engineering",
        description:
          "Digital solutions designed around real operational requirements, user clarity, and measurable business utility.",
      },
      {
        title: "Modern, Maintainable Web Architecture",
        description:
          "Responsive websites and web applications built for fast performance, accessibility, and straightforward future updates.",
      },
      {
        title: "Connected Systems & Workflows",
        description:
          "Thoughtful technology integration reduces manual handoffs between customer-facing channels and internal tools.",
      },
      {
        title: "Dependable Technical Support",
        description:
          "Ongoing consulting and support help organizations maintain continuity across evolving digital platforms.",
      },
    ],
    deliveryApproach: [
      {
        step: "01",
        title: "Requirements & Architecture Planning",
        description:
          "Clarify business goals, user workflows, technical constraints, and integration touchpoints before development begins.",
      },
      {
        step: "02",
        title: "Interface & System Design",
        description:
          "Create clean, intuitive structures balancing enterprise aesthetics, responsive usability, and scalable architecture.",
      },
      {
        step: "03",
        title: "Development & Integration",
        description:
          "Build, connect, and thoroughly test websites, software components, and digital business applications.",
      },
      {
        step: "04",
        title: "Deployment & Technical Support",
        description:
          "Support smooth rollout, operational readiness, and ongoing enhancements as business needs grow.",
      },
    ],
    idealFor: [
      "Enterprises modernizing corporate websites or customer-facing web portals",
      "Businesses requiring tailored software or workflow web applications",
      "Organizations integrating BPO operations with digital tools and CRMs",
      "Teams seeking structured IT consulting and technical support services",
    ],
    seoTitle: "IT & Digital Solutions | Web & Software Development in Indore | Trimbis Technology",
    seoDescription:
      "IT services and digital business solutions from Trimbis Technology Private Limited including website development, software development, web apps and IT consulting.",
    relatedSlugs: ["chat-process", "back-office", "sales-process"],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return servicesData.find((service) => service.slug === slug);
}

export function getRelatedServices(slugs: string[]): ServiceItem[] {
  return slugs
    .map((slug) => getServiceBySlug(slug))
    .filter((item): item is ServiceItem => Boolean(item));
}
