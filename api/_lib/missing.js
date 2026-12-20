// missing.js — decides which important information the client did NOT provide.
//
// Each topic has a `test` regex. If the request does NOT match it, the topic is
// reported as missing. This is simple keyword detection, so it can be fooled
// (documented as a limitation in the README).

import { DATE_RE, AMOUNT_RE } from './patterns.js';

export function detectProjectType(text) {
  if (/e-?commerce|online (?:store|shop)|shopping cart|\bcart\b|\bcheckout\b|\bstore\b|\bshop\b|product catalog/i.test(text)) return 'ecommerce';
  if (/mobile (?:app|application)|android|\bios\b|iphone|flutter|react native|app store|play store/i.test(text)) return 'mobile';
  if (/web app|dashboard|portal|saas|platform|\bcrm\b|admin panel|management system|booking system/i.test(text)) return 'webapp';
  if (/website|web site|landing page|portfolio|\bblog\b|web page|homepage/i.test(text)) return 'website';
  return 'generic';
}

const ALL = ['website', 'ecommerce', 'webapp', 'mobile', 'generic'];
const topic = (id, label, priority, types, test, why, question, provide) => ({ id, label, priority, types, test, why, question, provide });

export const TOPICS = [
  topic('project_type', 'What exactly should be built', 'high', ['generic'], /$^/,
    'The request does not say whether this is a website, web app, mobile app or something else.',
    'What exactly should be built (website, web app, mobile app, design work, something else)?',
    'The type of product and the problem it should solve.'),
  topic('scope', 'Pages, screens or modules', 'high', ALL,
    /\b(?:pages?|screens?|sections?|modules?|home ?page|landing|about (?:us|page)|contact (?:us|page)|menu|sitemap|views?)\b/i,
    'No pages, screens or modules are listed, so the size of the project is unknown.',
    'Which pages, screens or modules are required for the first version?',
    'A list of pages/screens with a one-line purpose for each.'),
  topic('audience', 'Target audience', 'high', ALL,
    /\b(?:audience|target (?:users?|customers?|market|group)|aimed at|intended for|our users are|for (?:students|teachers|doctors|patients|businesses|small businesses|parents|developers|freelancers|employees|shoppers|travell?ers|farmers))\b/i,
    'Nothing says who the users are, which drives design and feature choices.',
    'Who is the target audience, and what should they be able to achieve with this?',
    'A short description of the main user groups.'),
  topic('budget', 'Budget', 'high', ALL, AMOUNT_RE,
    'No budget amount or range was given.',
    'What is the budget (or budget range) for this project?',
    'A budget amount or range, and the currency.'),
  topic('deadline', 'Deadline and milestones', 'high', ALL, DATE_RE,
    'No concrete deadline or date was given.',
    'What is the deadline, and are there milestone dates (for example first draft, review, launch)?',
    'A final delivery date and any milestone dates.'),
  topic('acceptance', 'Acceptance criteria', 'high', ALL,
    /\b(?:acceptance|criteria|definition of done|done when|success (?:metric|criteria)|sign[- ]?off|approved when|must pass)\b/i,
    'There is no agreed way to decide when the work is finished.',
    'How will we both agree the work is finished — what must work for you to sign it off?',
    'A list of things that must work or be true at delivery.'),

  // ---- project-type specific
  topic('payments', 'Payment method', 'high', ['ecommerce'],
    /\b(?:payments?|stripe|paypal|razorpay|gateway|upi|cash on delivery|cod)\b/i,
    'An online store needs a payment approach, but none was mentioned.',
    'Which payment methods or gateway should the store support (for example cards, UPI, PayPal, cash on delivery)?',
    'Preferred payment gateway and accepted payment methods.'),
  topic('platforms', 'Target platforms', 'high', ['mobile'],
    /\b(?:android|ios|iphone|ipad|both platforms|cross[- ]platform|flutter|react native)\b/i,
    'It is not stated whether the app is for Android, iOS or both.',
    'Which platforms must the app support (Android, iOS, or both)?',
    'Platforms and minimum OS versions.'),
  topic('products', 'Product catalogue', 'medium', ['ecommerce'],
    /\b(?:\d+\s+products?|catalog(?:ue)?|inventory|sku|product (?:categories|list|data|import)|variants?)\b/i,
    'The number of products and how they are managed is unknown.',
    'Roughly how many products will there be, and who will add and update them?',
    'Approximate product count and how product data will be provided.'),
  topic('shipping', 'Shipping, tax and returns', 'medium', ['ecommerce'],
    /\b(?:shipping|delivery charges?|tax|gst|vat|courier|returns?|refunds?)\b/i,
    'Shipping, tax and return rules affect checkout logic but were not mentioned.',
    'How should shipping, tax and returns/refunds work?',
    'Shipping regions and charges, tax rules, and the returns policy.'),
  topic('accounts', 'User accounts and login', 'medium', ['ecommerce', 'mobile', 'webapp'],
    /\b(?:guest checkout|user accounts?|sign[- ]?up|sign[- ]?in|registration|login|log in|authentication|otp|roles?|permissions?)\b/i,
    'It is not stated whether users need accounts or different roles.',
    'Do users need accounts or logins, and are there different roles (for example customer and admin)?',
    'Who must log in, how they sign up, and what each role can do.'),
  topic('orders_admin', 'Admin and order management', 'medium', ['ecommerce'],
    /\b(?:admin|order management|manage orders|dashboard)\b/i,
    'It is not stated how the owner will manage orders and products.',
    'How will you manage orders and products — do you need an admin area?',
    'The admin tasks the store owner must be able to do.'),
  topic('backend_api', 'Backend or existing systems', 'medium', ['mobile'],
    /\b(?:backend|back-end|api|apis|server|database|existing system)\b/i,
    'It is unclear whether a backend/API already exists or must also be built.',
    'Is there an existing backend or API, or does one need to be built?',
    'Details or documentation of any existing backend/API.'),
  topic('store_publishing', 'App store publishing', 'low', ['mobile'],
    /\b(?:app store|play store|google play|publish(?:ing)?|testflight)\b/i,
    'Publishing to the app stores needs accounts and time that were not mentioned.',
    'Should we publish the app to the App Store / Play Store, and who owns the developer accounts?',
    'Who owns the store accounts and who handles submission.'),
  topic('integrations', 'Integrations and data', 'medium', ['webapp'],
    /\b(?:integrat\w*|third[- ]party|crm|erp|webhook|import|export|database|data source|spreadsheets?|csv|excel)\b/i,
    'No integrations or data sources were mentioned.',
    'Does it need to connect to other systems or import existing data (for example a CRM, payments, spreadsheets)?',
    'A list of external systems and where the existing data lives.'),
  topic('cms', 'Who updates the content', 'medium', ['website'],
    /\b(?:cms|wordpress|admin|editable|update (?:the )?content|manage (?:the )?content)\b/i,
    'It is unclear whether the client needs to edit content after launch.',
    'Will you need to edit the content yourself after launch (for example through an admin area or CMS)?',
    'Who will update content and how often.'),
  topic('seo_analytics', 'SEO and analytics', 'low', ['website', 'ecommerce'],
    /\b(?:seo|analytics|google analytics|meta tags|search engine)\b/i,
    'SEO and analytics were not mentioned.',
    'Do you need SEO set-up or analytics (for example Google Analytics)?',
    'SEO tasks and analytics tools you expect.'),
  topic('devices', 'Devices and browsers', 'low', ['website', 'ecommerce', 'webapp'],
    /\b(?:mobile|responsive|tablet|desktop|browsers?|chrome|safari|devices?)\b/i,
    'Supported devices and browsers were not mentioned.',
    'Which devices and browsers must it support?',
    'Required devices/browsers (for example mobile + latest Chrome and Safari).'),
  topic('hosting', 'Hosting and domain', 'medium', ['website', 'ecommerce', 'webapp'],
    /\b(?:host(?:ing)?|domain|deploy(?:ment|ed)?|server|vercel|netlify|aws|digitalocean)\b/i,
    'Hosting and domain ownership were not mentioned.',
    'Where will it be hosted, and do you already own a domain name?',
    'Hosting provider preference and domain details.'),

  // ---- general topics (apply to every project type)
  topic('content', 'Content and assets', 'medium', ALL,
    /\b(?:content|copy(?:writing)?|text|images?|photos?|videos?|logo|assets?|material)\b/i,
    'It is not stated who provides text, images or a logo.',
    'Who will provide the content (text, images, logo) and by when?',
    'The assets you will supply and when we will receive them.'),
  topic('tech', 'Technology preferences', 'medium', ALL,
    /\b(?:react|angular|vue|next\.?js|node|express|django|flask|laravel|php|wordpress|shopify|woocommerce|wix|squarespace|webflow|java|spring|python|flutter|swift|kotlin|android|ios|mysql|postgres|mongodb|firebase|aws|azure|html|css|javascript|typescript|tech(?:nology)? stack|framework|cms)\b/i,
    'No technology or platform preferences or restrictions were given.',
    'Do you have any technology, platform or tool preferences or restrictions?',
    'Required or forbidden technologies, and any systems it must work with.'),
  topic('responsibilities', 'Responsibilities', 'medium', ALL,
    /\b(?:responsib\w*|will provide|will supply|will handle|will manage|you (?:will|should|need to)|we will|i will|client (?:will|to)|provided by|owner)\b/i,
    'It is not stated who is responsible for what.',
    'Who is responsible for what — what will you provide and what should we deliver?',
    'A split of tasks between client and developer.'),
  topic('design', 'Design references and branding', 'medium', ALL,
    /\b(?:mockups?|wireframes?|figma|style ?guide|colou?rs?|palette|fonts?|brand guidelines|reference (?:site|website)|inspiration|similar to|https?:\/\/)\b|https?:\/\//i,
    'No design references, brand colours or mock-ups were given.',
    'Do you have branding, a style guide, mock-ups or reference sites we should follow?',
    'Links to examples, brand colours/fonts, or existing mock-ups.'),
  topic('revisions', 'Revisions and feedback', 'low', ALL,
    /\b(?:revisions?|rounds? of|feedback (?:cycle|rounds?)|iterations?)\b/i,
    'The number of revision rounds is not defined, which often causes scope creep.',
    'How many rounds of revisions are included?',
    'The number of revision rounds.'),
  topic('approval', 'Contact person and approvals', 'low', ALL,
    /\b(?:approv\w*|stakeholders?|decision[- ]maker|point of contact|weekly|meetings?|progress updates?)\b/i,
    'It is unclear who approves the work and how often updates are expected.',
    'Who is the main contact and who approves deliverables? How often would you like progress updates?',
    'A single decision-maker and a preferred update schedule.'),
  topic('maintenance', 'Support after launch', 'low', ALL,
    /\b(?:maintenance|support after|post[- ]launch|warranty|handover|training)\b/i,
    'Support after delivery was not mentioned.',
    'Is any maintenance, support or training needed after launch?',
    'Expected support period and what it covers.'),
];

const ORDER = { high: 0, medium: 1, low: 2 };

export function findMissing(text, projectType, unclear = []) {
  const vagueTiming = unclear.find((u) => /^(?:asap|as soon as possible|urgent(?:ly)?|immediately|right away|quick(?:ly)?|soon|fast turnaround|quick turnaround)$/i.test(u.phrase));
  const out = [];
  for (const t of TOPICS) {
    if (!t.types.includes(projectType)) continue;
    if (t.test.test(text)) continue;
    let why = t.why;
    if (t.id === 'deadline' && vagueTiming) {
      why = `Only vague timing (“${vagueTiming.phrase}”) was given, not a concrete date.`;
    }
    out.push({ id: `m_${t.id}`, topicId: t.id, label: t.label, priority: t.priority, why, question: t.question, provide: t.provide });
  }
  return out.sort((a, b) => ORDER[a.priority] - ORDER[b.priority]);
}
