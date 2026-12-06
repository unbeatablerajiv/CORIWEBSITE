export const coriAnswers = Object.freeze({
  overview: 'CORI is a SaaS platform for car detailing businesses. It connects leads, customers, workshop job cards, billing, approvals, inventory and team operations in one workspace.',
  leads: 'CORI brings lead enquiries, customer details and follow-ups into a connected workflow, helping your team keep track of customer relationships.',
  jobs: 'CORI includes job card creation, workshop job cards and customer job tracking to connect workshop activity with customer information.',
  billing: 'CORI includes billing, invoice and payment workflows, with approval panels for reviewing billing and discounts.',
  inventory: 'CORI provides an inventory workspace alongside workshop and business operations, so supplies have a place in the same platform.',
  team: 'CORI includes employee and HR workspaces for profiles, attendance, leave, payroll and performance workflows.',
  contact: 'Contact CORI at admin@cori.co.in or +91 9117241111. Use the WhatsApp section below to share your name, phone and enquiry. You must press Send in WhatsApp yourself.',
  pricing: 'For CORI pricing, a product walkthrough or setup requirements, contact admin@cori.co.in or +91 9117241111. I don’t have verified prices or availability to quote.',
  greeting: 'Hello! I can answer questions about CORI’s platform, leads, job cards, billing, inventory, team features and contact details. What would you like to know about CORI?',
  unknown: 'I can help only with CORI and its platform. Ask about CORI’s features, customers and leads, job cards, billing, inventory, team workflows or contact details. For other CORI enquiries, contact admin@cori.co.in.'
});

export function coriTopic(question) {
  const q = question.toLowerCase().trim();
  if (/\b(wash|washing|shampoo|polish|polishing|ceramic|coating|coatings|cure|scratch|scratches|wax|gearbox|weather|recipe|politic|stock|bitcoin)\b/.test(q) && !/\b(job cards?|inventory|billing|invoices?|leads?|software|platform)\b/.test(q)) return 'unknown';
  if (/^(hi|hello|hey|thanks|thank you)[!?.\s]*$/.test(q)) return 'greeting';
  if (/\b(contact|email|phone|whatsapp|reach|support)\b/.test(q)) return 'contact';
  if (/\b(pric(?:e|es|ing)|cost|demo|walkthrough|subscription|setup|sign up)\b/.test(q)) return 'pricing';
  if (/\b(lead|leads|customer|customers|follow.?up|crm)\b/.test(q)) return 'leads';
  if (/\b(job|jobs|job cards?|workshop|tracking)\b/.test(q)) return 'jobs';
  if (/\b(bill|billing|invoice|invoices|payment|payments|approval|approvals|discount)\b/.test(q)) return 'billing';
  if (/\b(inventory|supplies)\b/.test(q)) return 'inventory';
  if (/\b(team|employee|employees|hr|attendance|leave|payroll|performance)\b/.test(q)) return 'team';
  if (/\b(cori|platform|features|software)\b/.test(q)) return 'overview';
  return 'unknown';
}

export function coriReply(question) { return coriAnswers[coriTopic(question)]; }
