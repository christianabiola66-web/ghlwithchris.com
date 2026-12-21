export const BRAND = {
  name: 'Chris Agency',
  handle: 'braceupagency',
  tagline: 'Chris - GoHighLevel Backend Expert',
  status: 'Available for new projects',
  location: 'Available Worldwide',
  email: 'christianabiola66@gmail.com',
  whatsappDisplay: '+234 915 234 9406',
  whatsappUrl: 'https://wa.me/2349152349406',
  fiverrUrl: 'https://www.fiverr.com/christianakano6/gohighlevel-landing-page-ghl-salesfunnel-gohighlevel-website?utm_medium=shared&utm_source=copy_link&utm_campaign=gig&utm_term=xXGvpW1',
  calendlyUrl: 'https://calendly.com/christianabiola66',
  drivePortfolioUrl: 'https://drive.google.com/drive/folders/1TapDCgiPpvXYteM3zZ6phhTPS6mMZw88?usp=drive_link',
  copyright: '© 2026 Chris Agency',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Me', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Stack', href: '#stack' },
  { label: 'Hire', href: '#hire' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export const HERO_KPIS = [
  { value: 'Fixed Fee', label: 'Per Project' },
  { value: '4+', label: 'Years Exp.' },
  { value: '50+', label: 'Projects' },
  { value: '100%', label: 'Satisfaction' },
];

export const EXPERIENCES = [
  {
    role: 'GoHighLevel Backend Specialist',
    period: '2020 – Present',
    context: 'Freelance',
    description:
      'End-to-end GHL backend management for agency owners across 10+ niches including chiropractic, roofing, construction, and credit repair.',
  },
  {
    role: 'Workflow Automation Expert',
    period: '2021 – Present',
    context: 'Multiple Agencies',
    description:
      'Designed and deployed 50+ automation workflows, snapshots, and funnels driving real conversions for clients.',
  },
];

export const NICHES = [
  'Chiropractic',
  'Credit Repair',
  'Car Dealerships',
  'Fitness',
  'Coaches',
  'Real Estate',
  'Auto Detailing',
  'Med Spas',
  'Roofing',
  'HVAC',
  'Dental',
  'Insurance',
];

export const CERTIFICATIONS = [
  {
    title: 'Funnel Builder',
    subtitle: 'HighLevel Funnel Builder skills badge',
    code: 'HL-FB',
  },
  {
    title: 'AI Voice',
    subtitle: 'HighLevel AI Voice skills badge',
    code: 'HL-AV',
  },
  {
    title: 'Automated Swag Store',
    subtitle: 'HighLevel Automated Swag Store skills badge',
    code: 'HL-AS',
  },
  {
    title: 'A2P',
    subtitle: 'HighLevel A2P skills badge',
    code: 'HL-A2P',
  },
  {
    title: 'Calendar',
    subtitle: 'HighLevel Calendar skills badge',
    code: 'HL-CAL',
  },
];

export const PAIN_POINTS = [
  {
    number: '01',
    title: 'Broken or no automations',
    description:
      "Leads slip through the cracks because nothing follows up automatically. You're doing it all manually.",
  },
  {
    number: '02',
    title: 'Wasting hours on busywork',
    description:
      'You spend more time inside GHL fiddling with settings than actually growing your business.',
  },
  {
    number: '03',
    title: 'Disconnected tools & systems',
    description:
      "Your funnels, calendars, pipelines, and campaigns don't talk to each other — chaos everywhere.",
  },
  {
    number: '04',
    title: 'Leads going cold',
    description:
      'No nurture sequences means prospects forget about you before they ever book a call.',
  },
  {
    number: '05',
    title: 'Low conversion rates',
    description:
      "Traffic comes in but doesn't convert because the backend isn't built to close.",
  },
  {
    number: '06',
    title: 'No time to learn GHL',
    description:
      "The platform is powerful but overwhelming, and you don't have time to master it yourself.",
  },
];

export const SERVICES = [
  {
    number: '01',
    title: 'Workflow Automation',
    description:
      'Custom triggers, actions, and multi-step workflows that run your client acquisition on autopilot.',
    capabilities: ['Triggers', 'Actions', 'If/Else'],
  },
  {
    number: '02',
    title: 'Funnel & Website Building',
    description:
      'High-converting funnels and landing pages built directly inside GHL. No third-party tools needed.',
    capabilities: ['Funnels', 'Landing Pages', 'Forms'],
  },
  {
    number: '03',
    title: 'Snapshot Deployment',
    description:
      'Pre-built agency snapshots deployed and customized for your niche. Ready to sell in 24 hours.',
    capabilities: ['Snapshots', 'Templates', 'SaaS Mode'],
  },
  {
    number: '04',
    title: 'Full VA Support',
    description:
      'End-to-end virtual assistant for your GHL account. From pipeline setup to calendar config — I handle it all.',
    capabilities: ['Pipelines', 'Calendars', 'Contacts'],
  },
  {
    number: '05',
    title: 'Reputation Management',
    description:
      'Automated review requests, response templates, and reputation monitoring — all inside GHL.',
    capabilities: ['Reviews', 'Google', 'Automation'],
  },
  {
    number: '06',
    title: 'Campaign & Email Setup',
    description:
      'SMS and email campaigns, drip sequences, and nurture flows designed to convert cold leads into clients.',
    capabilities: ['Email', 'SMS', 'Sequences'],
  },
];

export const BENEFITS = [
  {
    metric: '15+ hrs',
    title: 'Saved Per Week',
    description:
      'Automations handle the repetitive work so you focus on selling and scaling.',
  },
  {
    metric: '30%+',
    title: 'Higher Close Rate',
    description:
      'Smart nurture sequences turn cold leads into booked calls.',
  },
  {
    metric: '24 hrs',
    title: 'Snapshot Deployment',
    description:
      'Ready-to-sell agency snapshots, customized for your niche — fast.',
  },
  {
    metric: '100%',
    title: 'Hands-Off Backend',
    description:
      'I run the entire GHL operation while you stay focused on growth.',
  },
];

export interface PortfolioItem {
  id: string;
  title: string;
  niche: string;
  platform: string;
  filterGroup: string;
  description: string;
  /** Paste your live website / GoHighLevel funnel demo URL here to open directly in a new tab on card click */
  previewUrl: string;
  thumbnailImage?: string;
  previewAccent?: string;
  previewHeadline?: string;
  previewCta?: string;
  isTextHeaderOnly?: boolean;
  deliverables: string[];
  outcome: string;
  hasGallery?: boolean;
  galleryImages?: {
    src: string;
    caption: string;
    label: string;
  }[];
}

export const CREDIT_CAMPAIGN_GALLERY = [
  {
    src: '/src/assets/images/credit_campaign_one_1797349210729.jpg',
    label: 'Lead Capture Funnel',
    caption:
      'High-converting credit restoration landing page with score-journey visual and instant strategy session booking.',
  },
  {
    src: '/src/assets/images/credit_campaign_two_1797349209776.jpg',
    label: 'Mobile Client Onboarding',
    caption:
      'Responsive 5-step intake flow with automated document verification and live dispute milestone tracking.',
  },
  {
    src: '/src/assets/images/credit_campaign_three_1797349212140.jpg',
    label: 'Automated Nurture Logic',
    caption:
      'Multi-channel SMS and email sequence triggered on form submission with conditional engagement branching.',
  },
  {
    src: '/src/assets/images/credit_campaign_four_1797349211965.jpg',
    label: 'Pipeline & Attribution',
    caption:
      'Full-funnel conversion reporting tracking lead-to-opportunity velocity, stage drop-off, and closed revenue.',
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'chiropractic-of-naples',
    title: 'Chiropractic of Naples',
    niche: 'CHIROPRACTIC',
    platform: 'GOHIGHLEVEL',
    filterGroup: 'Healthcare & Wellness',
    description:
      'Full GHL backend setup including appointment booking workflows, automated follow-ups, and review request sequences.',
    previewUrl: 'https://chiropracticofnaples.com/',
    thumbnailImage: '/src/assets/images/portfolio_chiropractic_naples_1797507202539.jpg',
    deliverables: [
      'New patient voucher & booking funnel',
      'SMS & email appointment reminders (24h / 2h)',
      'Post-visit Google review automation',
    ],
    outcome: 'Eliminated manual front-desk follow-ups and increased booked initial exams.',
  },
  {
    id: 'restaurant-funnel',
    title: 'Restaurant Funnel',
    niche: 'RESTAURANT',
    platform: 'GOHIGHLEVEL',
    filterGroup: 'Hospitality & Retail',
    description:
      'Online ordering funnel, reservation automation, and customer loyalty workflows built entirely in GHL.',
    previewUrl: 'https://app.gohighlevel.com/v2/preview/KB3vw1KowXnFEYjqNLVa',
    thumbnailImage: '/src/assets/images/portfolio_restaurant_funnel_1797507202903.jpg',
    deliverables: [
      'VIP table reservation & catering intake',
      'Birthday & repeat-visit SMS loyalty triggers',
      'Automated dining feedback collection',
    ],
    outcome: 'Turned one-time diners into repeat SMS-list VIPs automatically.',
  },
  {
    id: 'bildo-construction',
    title: 'Bildo Construction',
    niche: 'CONSTRUCTION',
    platform: 'GOHIGHLEVEL',
    filterGroup: 'Trades & Real Estate',
    description:
      'Lead capture funnels, quote request automation, and pipeline management for a construction company.',
    previewUrl: 'https://sites.leadconnectorhq.com/preview/Ip9iVDXS1Tco6sObD8U1',
    previewAccent: '#D97706',
    previewHeadline: 'Commercial & Residential Contracting Built Right',
    previewCta: 'Request Free Estimate',
    deliverables: [
      'Project scope intake & estimate funnel',
      'Automated estimator calendar routing',
      '6-stage construction sales pipeline',
    ],
    outcome: 'Zero missed bid requests with instant lead-to-estimator notifications.',
  },
  {
    id: 'roof-ninja-services',
    title: 'Roof Ninja Services',
    niche: 'ROOFING',
    platform: 'GOHIGHLEVEL',
    filterGroup: 'Trades & Real Estate',
    description:
      'Free quote funnel, review management system, and automated follow-up sequences for a roofing company.',
    previewUrl: 'https://sites.leadconnectorhq.com/preview/Ned7Q0ET37MTUP1VUEOY',
    thumbnailImage: '/src/assets/images/portfolio_roof_ninja_1797507202828.jpg',
    deliverables: [
      'Storm inspection & free roof quote funnel',
      'Speed-to-lead 60-second SMS response',
      'Job completion review request flow',
    ],
    outcome: 'Stopped inbound roofing leads from going cold overnight.',
  },
  {
    id: 'ally-law-group',
    title: 'Ally Law Group',
    niche: 'LEGAL',
    platform: 'CLIENTFUZE',
    filterGroup: 'Professional & Financial',
    description:
      'Client intake funnels, consultation booking automation, and case follow-up workflows for a law firm.',
    previewUrl: 'https://app.clientfuze.com/v2/preview/JhWIqRUETAuKf4KBlyrQ',
    previewAccent: '#38BDF8',
    previewHeadline: 'Dedicated Legal Representation & Case Review',
    previewCta: 'Book Case Consultation',
    deliverables: [
      'Qualified legal intake questionnaire',
      'Consultation calendar & retainer reminders',
      'Pipeline stage alerts for paralegals',
    ],
    outcome: 'Streamlined pre-qualification so attorneys only speak with qualified prospects.',
  },
  {
    id: 'medspa-funnel',
    title: 'MedSpa Funnel',
    niche: 'MEDSPA',
    platform: 'GOHIGHLEVEL',
    filterGroup: 'Healthcare & Wellness',
    description:
      'Appointment booking system, treatment package upsells, and automated review collection for a medical spa.',
    previewUrl: 'https://sites.leadconnectorhq.com/preview/KB3vw1KowXnFEYjqNLVa',
    thumbnailImage: '/src/assets/images/portfolio_medspa_funnel_1797507203470.jpg',
    deliverables: [
      'Treatment offer funnel & deposit checkout',
      'No-show recovery & package upsell SMS',
      'Automated Google review pipeline',
    ],
    outcome: 'Consistent consultation bookings with high-margin package upsells built in.',
  },
  {
    id: 'gym-membership-funnel',
    title: 'Gym Membership Funnel',
    niche: 'FITNESS',
    platform: 'GOHIGHLEVEL',
    filterGroup: 'Fitness & Coaching',
    description:
      'Trial-to-member conversion funnel, class booking automation, and retention workflows for a gym.',
    previewUrl: 'https://app.gohighlevel.com/v2/preview/KB3vw1KowXnFEYjqNLVa',
    previewAccent: '#EF4444',
    previewHeadline: 'Claim Your 7-Day All-Access Training Pass',
    previewCta: 'Activate Free Trial',
    deliverables: [
      '7-day pass claim & intro session calendar',
      'Trial check-in & conversion drip sequence',
      'At-risk member reactivation triggers',
    ],
    outcome: 'Higher trial show-up rates and automated membership upgrades.',
  },
  {
    id: 'real-estate-surgeon',
    title: 'Real Estate Surgeon',
    niche: 'REAL ESTATE',
    platform: 'GOHIGHLEVEL',
    filterGroup: 'Trades & Real Estate',
    description:
      'Property listing funnels, lead nurture sequences, and CRM pipeline management for real estate investors.',
    previewUrl: 'https://realestatesurgeon.com/home',
    thumbnailImage: '/src/assets/images/portfolio_real_estate_surgeon_1797507203392.jpg',
    deliverables: [
      'Motivated seller & buyer qualification funnels',
      'Long-term 90-day seller follow-up workflow',
      'Deal stage CRM & task automation',
    ],
    outcome: 'Kept investor pipeline full with structured multi-month lead nurturing.',
  },
  {
    id: 'creditpro-system',
    title: 'CreditPro System',
    niche: 'CREDIT REPAIR',
    platform: 'GOHIGHLEVEL',
    filterGroup: 'Professional & Financial',
    description:
      'Client onboarding automation, dispute tracking workflows, and progress update sequences for credit repair.',
    previewUrl: 'https://app.gohighlevel.com/v2/preview/KB3vw1KowXnFEYjqNLVa',
    previewAccent: '#10B981',
    previewHeadline: 'Automated Credit Dispute Tracking & Client Portal',
    previewCta: 'Start Credit Audit',
    deliverables: [
      'Automated agreement & ID upload onboarding',
      'Dispute cycle milestone SMS/email updates',
      'Billing & retention follow-up workflows',
    ],
    outcome: 'Client onboarding runs hands-free from payment to first dispute round.',
  },
  {
    id: 'east-piedmont-dentistry',
    title: 'East Piedmont Dentistry',
    niche: 'DENTAL',
    platform: 'GOHIGHLEVEL',
    filterGroup: 'Healthcare & Wellness',
    description:
      'Patient acquisition funnel, appointment reminders, and reactivation campaigns for a dental practice.',
    previewUrl: 'https://chiropracticofnaples.com/',
    previewAccent: '#0EA5E9',
    previewHeadline: 'Gentle Family & Cosmetic Dentistry in East Piedmont',
    previewCta: 'Schedule New Patient Exam',
    deliverables: [
      'New patient whitening & exam funnel',
      'Multi-touch appointment confirmation flow',
      'Database reactivation for overdue cleanings',
    ],
    outcome: 'Recovered dormant patients and saved front-desk staff 15+ hours weekly.',
  },
  {
    id: 'power-systems',
    title: 'Power Systems',
    niche: 'POWER SYSTEMS',
    platform: 'GOHIGHLEVEL',
    filterGroup: 'Trades & Real Estate',
    description:
      'Lead generation funnel, service request automation, and maintenance reminder workflows for a power systems company.',
    previewUrl: 'https://sites.leadconnectorhq.com/preview/Ip9iVDXS1Tco6sObD8U1',
    isTextHeaderOnly: true,
    deliverables: [
      'Commercial & residential service request funnel',
      'Dispatch notification & ticket pipeline',
      'Annual maintenance renewal reminders',
    ],
    outcome: 'Automated recurring service renewals alongside inbound quote capture.',
  },
  {
    id: 'xelik',
    title: 'Xelik',
    niche: 'COACHING',
    platform: 'GOHIGHLEVEL',
    filterGroup: 'Fitness & Coaching',
    description:
      'Coach-client matching funnel, consultation booking automation, and onboarding workflows for a health and performance coaching platform.',
    previewUrl: '',
    previewAccent: '#C88A2E',
    previewHeadline: '1-on-1 Performance Coaching Matched to Your Goals',
    previewCta: 'Find Your Coach',
    deliverables: [
      'Diagnostic intake & coach-matching quiz',
      'Round-robin consultation calendar setup',
      'Post-enrollment client welcome sequence',
    ],
    outcome: 'Matched prospects to the right coach automatically before the discovery call.',
  },
  {
    id: 'stillness-thundering',
    title: 'Stillness Thundering',
    niche: 'FITNESS COACHING',
    platform: 'GOHIGHLEVEL',
    filterGroup: 'Fitness & Coaching',
    description:
      'Discovery call booking funnel, 90-day cohort enrollment automation, and client nurture sequences for a transformation coaching brand.',
    previewUrl: 'https://www.stillnessthundering.com/',
    previewAccent: '#F59E0B',
    previewHeadline: '90-Day Physical & Mindset Transformation Cohort',
    previewCta: 'Apply for Cohort',
    deliverables: [
      'High-ticket application & discovery funnel',
      '90-day cohort onboarding & check-in cadence',
      'Pre-call indoctrination email sequence',
    ],
    outcome: 'Higher call show-up rates and seamless cohort enrollment.',
  },
  {
    id: 'credit-repair-campaigns',
    title: 'Credit Repair Campaigns',
    niche: 'CREDIT REPAIR',
    platform: 'BRAND CAMPAIGN',
    filterGroup: 'Professional & Financial',
    description:
      'Lead-generation funnels, automated client intake, and conversion-focused promo campaigns for credit restoration brands.',
    previewUrl: '',
    thumbnailImage: '/src/assets/images/credit_campaign_one_1797349210729.jpg',
    deliverables: [
      'Full promo funnel & score-review application',
      'Automated client intake & document workflow',
      'Conversion-tested SMS/email follow-up series',
    ],
    outcome: 'Turnkey campaign system driving qualified credit restoration consultations.',
    hasGallery: true,
    galleryImages: CREDIT_CAMPAIGN_GALLERY,
  },
];

export const PORTFOLIO_FILTERS = [
  'All',
  'Healthcare & Wellness',
  'Trades & Real Estate',
  'Professional & Financial',
  'Fitness & Coaching',
  'Hospitality & Retail',
];

export const WORKFLOW_SHOWCASE = [
  {
    id: 'appointment-booking',
    title: 'Appointment Booking Automation',
    summary:
      'Instant calendar confirmation, 24h & 2h SMS/email reminders, reschedule link handling, and no-show recovery branching.',
    nodes: [
      { type: 'Trigger', label: 'Customer Booked Appointment' },
      { type: 'Action', label: 'Update Pipeline: Call Scheduled' },
      { type: 'Wait', label: '24 Hours Before Appointment' },
      { type: 'Condition', label: 'Confirmed Reply?' },
      { type: 'Action', label: 'Send 2h Reminder / No-Show Recovery' },
    ],
  },
  {
    id: 'integration-webhooks',
    title: 'Integration Webhooks',
    summary:
      'Inbound and outbound JSON webhook payloads connecting GHL triggers to Make, Zapier, Stripe, and custom external CRMs.',
    nodes: [
      { type: 'Trigger', label: 'Inbound Webhook Received' },
      { type: 'Data', label: 'Parse JSON Payload & Map Fields' },
      { type: 'Action', label: 'Upsert Contact & Custom Values' },
      { type: 'Condition', label: 'Order Value >= Threshold?' },
      { type: 'Action', label: 'Trigger Slack Alert & Onboarding Flow' },
    ],
  },
  {
    id: 'new-lead-workflow',
    title: 'New Lead Workflow',
    summary:
      'Sub-60-second speed-to-lead outreach combining SMS, email, internal round-robin assignment, and 14-day follow-up.',
    nodes: [
      { type: 'Trigger', label: 'Form / Facebook Lead Submitted' },
      { type: 'Action', label: 'Assign User (Round Robin)' },
      { type: 'Action', label: 'Send Instant SMS + Welcome Email' },
      { type: 'Wait', label: 'Wait 15 Mins for Reply' },
      { type: 'Condition', label: 'Replied? Branch to Nurture or Call' },
    ],
  },
  {
    id: 'chatgpt-workflow',
    title: 'ChatGPT Workflow',
    summary:
      'Context-aware AI conversation qualification inside GHL workflows using webhook prompts, intent scoring, and calendar handoff.',
    nodes: [
      { type: 'Trigger', label: 'Customer Replied (SMS / IG / FB)' },
      { type: 'Data', label: 'Send Context to OpenAI Endpoint' },
      { type: 'Condition', label: 'Booking Intent Detected?' },
      { type: 'Action', label: 'Send Calendar Link & Tag Qualified' },
      { type: 'Action', label: 'Log Summary Note in Contact Record' },
    ],
  },
  {
    id: 'ivr-setup-workflow',
    title: 'IVR Setup Workflow',
    summary:
      'Multi-option inbound phone tree routing callers to sales, support, or voicemail with automated missed-call text-back.',
    nodes: [
      { type: 'Trigger', label: 'Inbound Call to LC Phone Number' },
      { type: 'Action', label: 'Play Greeting & Gather Keypress' },
      { type: 'Condition', label: 'Press 1 (Sales) / Press 2 (Support)' },
      { type: 'Action', label: 'Forward Call with Whisper Message' },
      { type: 'Action', label: 'If Unanswered: Missed Call SMS' },
    ],
  },
  {
    id: 'conditional-branch-logic',
    title: 'Conditional Branch Logic',
    summary:
      'Multi-path segmentation routing leads dynamically by budget, service niche, tag history, and pipeline stage.',
    nodes: [
      { type: 'Trigger', label: 'Survey / Quiz Completed' },
      { type: 'Condition', label: 'Check Custom Field: Budget & Niche' },
      { type: 'Action', label: 'Branch A: High-Ticket Priority Queue' },
      { type: 'Action', label: 'Branch B: Automated Snapshot Nurture' },
      { type: 'Action', label: 'Update Opportunity Value & Source' },
    ],
  },
];

export const TECH_STACK_GROUPS = [
  {
    title: 'GoHighLevel core',
    items: [
      'Workflows & triggers',
      'Snapshots',
      'Funnels & websites',
      'Pipelines',
      'Calendars',
      'A2P / LC Phone',
      'Memberships',
      'Reputation',
    ],
  },
  {
    title: 'Automation & integrations',
    items: [
      'Zapier',
      'Make (Integromat)',
      'Webhooks',
      'Google Sheets',
      'Stripe',
      'Twilio',
      'Mailgun',
      'Slack',
    ],
  },
  {
    title: 'Custom code & data',
    items: [
      'Custom JS widgets',
      'Custom CSS branding',
      'REST API calls',
      'JSON payload mapping',
      'Custom Values logic',
      'Inbound webhook parsing',
    ],
  },
];

export const DAILY_PLATFORMS = [
  'GoHighLevel',
  'Zapier',
  'Make',
  'Stripe',
  'Twilio',
  'Mailgun',
  'Slack',
  'Google Sheets',
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Discovery Call',
    description:
      "We hop on a free 30-minute call to understand your business, goals, and what's broken in your current setup.",
  },
  {
    number: '02',
    title: 'Strategy & Audit',
    description:
      'I audit your GHL account and map out the workflows, funnels, and automations that will move the needle.',
  },
  {
    number: '03',
    title: 'Build & Automate',
    description:
      'I build everything out — pipelines, snapshots, campaigns, and integrations — tested and ready to run.',
  },
  {
    number: '04',
    title: 'Launch & Optimize',
    description:
      'We go live, monitor results, and continuously optimize so your backend keeps getting better over time.',
  },
];

export const WHY_CHOOSE_PILLARS = [
  {
    number: '01',
    title: 'Officially Certified',
    description:
      'HighLevel Certified Admin with verified credentials across funnels, A2P, calendars, and AI voice.',
  },
  {
    number: '02',
    title: '4+ Years Experience',
    description:
      'Four years building production GHL backends across 10+ local business and agency verticals.',
  },
  {
    number: '03',
    title: 'Clear Communication',
    description:
      'Direct updates, clean documentation, and transparent scope before a single workflow is built.',
  },
  {
    number: '04',
    title: 'Reliable & Long-Term',
    description:
      'Systems engineered cleanly so you can hand them to staff or scale sub-accounts without breaking.',
  },
  {
    number: '05',
    title: 'Results-Focused',
    description:
      'Every trigger, pipeline stage, and nurture SMS is tied to booked calls and closed revenue.',
  },
  {
    number: '06',
    title: 'Trusted by Agencies',
    description:
      '50+ completed builds powering agencies, dental clinics, med spas, contractors, and coaches.',
  },
];

export const PRICING_TIERS = [
  {
    id: 'fixed-project',
    badge: 'Most Popular',
    title: 'Fixed Project Price',
    price: 'Custom flat quote',
    description:
      'Ideal for complete GHL backend builds, agency snapshots, multi-step workflows, and full funnel deployments.',
    features: [
      'Scope defined before work starts',
      'One flat fee — no surprises',
      'Build, test & handover included',
      'Revisions covered within scope',
    ],
    cta: 'Get a Project Quote',
    featured: true,
  },
  {
    id: 'hourly-support',
    badge: 'Flexible Support',
    title: 'Hourly Support',
    price: '$10/hour',
    description:
      'Prefer to pay as you go? Book me by the hour for small fixes, updates, and ongoing GHL support — no long commitment needed.',
    features: [
      'Workflow troubleshooting & fixes',
      'Funnel & email template updates',
      'Pipeline & calendar adjustments',
      'On-demand GHL virtual assistance',
    ],
    cta: 'Request a Task',
    featured: false,
  },
];

export const HIRE_OPTIONS = [
  {
    id: 'fiverr',
    kicker: 'Buyer protected',
    title: 'Fiverr',
    description:
      'Prefer buyer protection, milestones and escrow? Order directly through my Fiverr gig — reviews, revisions and payments all handled by Fiverr.',
    cta: 'Hire me on Fiverr',
    actionType: 'external' as const,
    href: 'https://www.fiverr.com/christianakano6/gohighlevel-landing-page-ghl-salesfunnel-gohighlevel-website?utm_medium=shared&utm_source=copy_link&utm_campaign=gig&utm_term=xXGvpW1',
  },
  {
    id: 'direct',
    kicker: 'Work with me directly',
    title: 'Direct',
    description:
      'Reach out directly for a fixed-fee quote via WhatsApp or Email. Best for ongoing GHL backend management and larger builds with no platform fees.',
    cta: 'Hire Now',
    actionType: 'modal' as const,
    href: '#contact',
  },
  {
    id: 'discovery',
    kicker: '30-minute scope call',
    title: 'Discovery Call',
    description:
      "Not sure what you need yet? Grab a free 30-minute slot and we'll scope the workflows, snapshots and funnels together.",
    cta: 'Pick a time',
    actionType: 'external' as const,
    href: 'https://calendly.com/christianabiola66',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Marcus Johnson',
    role: 'Agency Owner',
    rating: '5.0',
    quote:
      'Chris built our entire GHL backend in under a week. Workflows, automations, the whole nine yards. Our close rate jumped 30% the first month.',
  },
  {
    name: 'Sarah Mitchell',
    role: 'Dental Clinic Manager',
    rating: '5.0',
    quote:
      'The appointment booking automation Chris set up saved us 15+ hours a week. Patients love the seamless experience. Highly recommend!',
  },
  {
    name: 'David Okonkwo',
    role: 'Real Estate Investor',
    rating: '5.0',
    quote:
      'I needed a lead nurture system that actually converts. Chris delivered exactly that. My pipeline has never been this full.',
  },
  {
    name: 'Emily Rodriguez',
    role: 'MedSpa Owner',
    rating: '5.0',
    quote:
      'From booking funnels to review automation, Chris handled everything. Our Google reviews went from 12 to 85 in three months.',
  },
  {
    name: 'James Carter',
    role: 'Roofing Company CEO',
    rating: '5.0',
    quote:
      'Chris is the real deal. He built us a complete CRM setup with automated follow-ups. We stopped losing leads overnight.',
  },
  {
    name: 'Aisha Bello',
    role: 'Fitness Studio Owner',
    rating: '4.8',
    quote:
      'The gym membership funnel Chris created converts like crazy. Automated trial-to-member sequences are a game changer for us.',
  },
  {
    name: 'Michael Torres',
    role: 'Construction Business Owner',
    rating: '5.0',
    quote:
      "Chris set up our quote request system and pipeline. Everything's automated now — from lead capture to job scheduling. Incredible work.",
  },
  {
    name: 'Rachel Kim',
    role: 'E-commerce Consultant',
    rating: '4.8',
    quote:
      "I've worked with many GHL experts but Chris is on another level. Fast, communicative, and the systems he builds actually work long-term.",
  },
  {
    name: 'Daniel Adeyemi',
    role: 'Credit Repair Agency',
    rating: '4.8',
    quote:
      'Our entire client onboarding is now automated thanks to Chris. Dispute tracking, follow-ups, everything runs on autopilot.',
  },
  {
    name: 'Lisa Nguyen',
    role: 'Chiropractic Practice Owner',
    rating: '5.0',
    quote:
      "Best investment we made this year. Chris built our patient acquisition system and we've seen a 40% increase in new patients.",
  },
];

export const FAQ_ITEMS = [
  {
    question: 'What exactly does a GoHighLevel backend specialist do?',
    answer:
      'I architect, build, and maintain the entire operational engine inside your GoHighLevel account — including multi-step workflows, triggers, conditional logic, pipelines, calendars, A2P phone compliance, funnels, snapshots, and third-party webhook integrations so your team can focus strictly on closing deals.',
  },
  {
    question: 'Do I need to already have a GoHighLevel account?',
    answer:
      "No. If you already have an agency or sub-account, I can jump right in and audit or rebuild it. If you're starting from scratch, I'll guide you on the right GoHighLevel plan and set up your entire account structure, domain records, LC Phone/A2P, and snapshots cleanly from day one.",
  },
  {
    question: 'How quickly can you get started?',
    answer:
      'Most projects kick off within 24–48 hours of confirming scope. Niche agency snapshots can be deployed and customized within 24 hours, while full custom agency backends and multi-funnel systems typically launch within 5–7 business days.',
  },
  {
    question: 'What niches do you work with?',
    answer:
      'I have built production systems across 10+ verticals including Chiropractic, Credit Repair, Roofing, Construction, Dental, Med Spas, Real Estate, Fitness Studios, Coaching, HVAC, Car Dealerships, Auto Detailing, Restaurants, Legal, and Insurance.',
  },
  {
    question: 'How much do your services cost?',
    answer:
      'Projects are quoted as a transparent fixed flat fee agreed upon before any work begins — with build, testing, handover, and in-scope revisions included. For smaller fixes, updates, or ongoing tasks, flexible hourly support is available at $10/hour.',
  },
  {
    question: "Will you maintain the systems after they're built?",
    answer:
      'Yes. Every fixed-price build includes full testing and handover documentation, and you can retain me on an ongoing basis or book hourly VA support whenever you want to add new campaigns, tweak workflows, or scale into new client sub-accounts.',
  },
];
