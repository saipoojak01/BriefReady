// patterns.js — regular expressions used to recognise explicit requirements.
// Keeping them in one file makes the rule set easy to read and extend.

const MONTHS = 'jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?';
const DAYS = 'monday|tuesday|wednesday|thursday|friday|saturday|sunday';
const NUM = '\\d+|one|two|three|four|five|six|seven|eight|nine|ten|twelve';

// A CONCRETE date or duration. "ASAP" or "soon" deliberately do NOT match.
const DATE_SRC = [
  '\\b\\d{4}-\\d{2}-\\d{2}\\b',
  '\\b\\d{1,2}[/.-]\\d{1,2}[/.-]\\d{2,4}\\b',
  `\\b(?:${MONTHS})\\.?\\s+\\d{1,2}(?:st|nd|rd|th)?(?:,?\\s+\\d{4})?\\b`,
  `\\b\\d{1,2}(?:st|nd|rd|th)?\\s+(?:of\\s+)?(?:${MONTHS})\\.?(?:,?\\s+\\d{4})?\\b`,
  `\\b(?:within|in|after)\\s+(?:${NUM})\\s*(?:business |working )?(?:days?|weeks?|months?|hours?)\\b`,
  `\\bby\\s+(?:next\\s+|this\\s+|coming\\s+)?(?:${DAYS})\\b`,
  '\\bby\\s+(?:the\\s+)?end of (?:the )?(?:day|week|month|quarter|year)\\b',
  `\\bnext\\s+(?:week|month|quarter|year|${DAYS})\\b`,
  '\\bend of (?:the )?(?:week|month|quarter|year)\\b',
  '\\btomorrow\\b',
  '\\bq[1-4]\\s*(?:20\\d{2})?\\b',
].join('|');

export const DATE_RE = new RegExp(DATE_SRC, 'i');
export const DATE_RE_G = new RegExp(DATE_SRC, 'gi');

// Money with a currency marker or unit, e.g. ₹50,000, $2k, Rs. 20000, 1500 dollars
export const AMOUNT_RE = /(?:₹|\$|€|£|\brs\.?\s?|\binr\s?|\busd\s?|\beur\s?)\s?\d[\d,]*(?:\.\d+)?\s*(?:k\b|lakhs?|lacs?|million)?|\b\d[\d,]*(?:\.\d+)?\s*(?:k\s)?(?:dollars|rupees|usd|inr|lakhs?|euros)\b/i;
export const AMOUNT_RE_G = new RegExp(AMOUNT_RE.source, 'gi');

export const RESP_RE =
  /\b(?:i|we|you|client|team|designer|developer|freelancer|company)\s*(?:will|'ll|shall|should|must|is going to|are going to)\s+(?:provide|supply|handle|manage|be responsible|take care|send|share|review|approve|deliver|host|test|write|prepare|give)\b|\bresponsible for\b|\bprovided by\b|\byou(?:'ll| will) (?:need|have) to\b/i;

export const ACC_RE =
  /\bacceptance criteria\b|\bdefinition of done\b|\bdone when\b|\bconsidered (?:complete|done|finished)\b|\bsuccess (?:criteria|metrics?)\b|\bmust (?:pass|load in)\b|\b(?:load|loads) (?:in|within|under)\s+\d|\bunder \d+\s*(?:s|sec|seconds|ms)\b|\bsign[- ]?off\b|\bapproved (?:by|when)\b/i;

export const OBJ_RE =
  /\b(?:goal|objective|aim|purpose|so that|in order to|to (?:increase|boost|reduce|attract|sell|showcase|promote|streamline|automate|grow|generate|help|allow|enable))\b/i;

const TECH = 'react|angular|vue|node|python|java|php|wordpress|shopify|flutter|django|laravel|next\\.?js|spring|mysql|postgres|mongodb|firebase|swift|kotlin|wix|webflow';
export const CONS_RE = new RegExp(
  [
    '\\b(?:must|should|have to|need to) (?:use|be (?:built|developed|written|made|hosted|deployed|compatible|accessible|compliant)|work (?:on|with|offline)|comply)\\b',
    `\\busing\\s+(?:${TECH})\\b`,
    '\\b(?:built|developed|written|made) (?:in|with|using)\\b',
    '\\bdo(?: not|n\'t) (?:use|add|include|change)\\b',
    '\\bcompliant\\b|\\bgdpr\\b|\\bwcag\\b|\\bmobile[- ]first\\b|\\bmultilingual\\b',
    '\\bin (?:english|hindi|tamil|spanish|french|german|arabic)\\b',
  ].join('|'),
  'i'
);

export const DELIV_NOUNS =
  'website|web site|web app(?:lication)?|mobile app(?:lication)?|app(?:lication)?|landing page|portfolio|blog|e-?commerce (?:site|store|website|platform)|online (?:store|shop)|store|shop|dashboard|portal|platform|system|tool|api|backend|back-end|frontend|front-end|cms|chatbot|plugin|extension|game|logo|brand(?:ing)?|pages?|prototype|mvp|software|saas|crm|erp|newsletter|template|wireframes?|mockups?|report|documentation|video|business cards?|brochure|poster';
export const DELIV_NOUN_RE = new RegExp(`\\b(?:${DELIV_NOUNS})\\b`, 'i');
export const DELIV_RE = new RegExp(
  `\\b(?:build|create|develop|design|make|deliver|need|want|redesign|revamp|set up|setup|launch|implement|looking for|would like|require[sd]?|produce|prepare)\\b[^.!?\\n]{0,60}?\\b(?:${DELIV_NOUNS})\\b`,
  'i'
);
export const DELIV_TAIL_RE = /\b(?:build|create|develop|design|make|deliver|need|want|redesign|revamp|produce|prepare)\s+(?:an?\s+|the\s+|some\s+)?(.+)$/i;

export const FEAT_RE =
  /\b(?:login|log in|sign[- ]?up|sign[- ]?in|registration|authentication|payments?|checkout|shopping cart|cart|search|filter(?:s|ing)?|notifications?|chat|messaging|admin (?:panel|dashboard)|dashboard|reports?|analytics|booking|appointments?|calendar|contact form|newsletter|blog|gallery|reviews?|ratings?|wishlist|inventory|invoic(?:e|es|ing)|user profiles?|profiles?|roles?|multi-?language|dark mode|upload|download|export|import|email|sms|otp|maps?|geolocation|social (?:media|login)|integrations?|comments?|forum|cms|seo|subscriptions?|coupons?|discounts?|order tracking|track(?:ing)? orders?|browse|offline|video|recommendations?)\b/i;
export const FEATURE_CUE =
  /\b(?:add|include|including|includes|with|should have|must have|needs?|want|features?|support|supports|allow|enable|able to|users? can|ability to|integrate|integration|provide|require[sd]?)\b/i;

// Cues after which a list of items usually follows: "... with login, cart and payments"
export const LIST_CUE_RE =
  /\b(?:add|including|includes?|with|such as|features?(?: like| such as| include| are)?|needs?|should have|must have|supports?|containing|contains|consist(?:s)? of|able to|users? can|ability to)\b\s*:?\s*|:\s*/gi;

export const REQ_CUE =
  /\b(?:need|needs|needed|want|wants|require[sd]?|requirements?|must|should|shall|have to|has to|looking for|would like|build|create|develop|design|make|add|include|including|implement|integrate|deliver|set up|setup|launch|deploy|redesign|revamp|migrate|support|allow|enable)\b/i;
