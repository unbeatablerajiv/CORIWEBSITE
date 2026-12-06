'use strict';

const features = {
  leads: { kicker: 'CUSTOMER RELATIONSHIPS', title: 'A great finish starts with a great first impression.', description: 'Keep enquiries, customer details and follow-ups in one connected workflow, so the next conversation has the context it needs.', steps: [['◎', 'New enquiry', 'Capture interest'], ['☷', 'Follow-up', 'Keep in touch'], ['✓', 'Customer', 'Build the relationship']], note: 'Enquiries, customers and follow-ups, brought together.' },
  jobs: { kicker: 'WORKSHOP OPERATIONS', title: 'Give every vehicle a clearer journey.', description: 'Bring job creation, workshop job cards and customer job tracking together. Keep the work connected to the customer from the start.', steps: [['▤', 'Create job card', 'Define the work'], ['▣', 'Workshop', 'Organise the job'], ['✓', 'Job tracking', 'Follow the progress']], note: 'Job cards and customer tracking in a connected workflow.' },
  billing: { kicker: 'BILLING & APPROVALS', title: 'Keep the paperwork connected to the work.', description: 'Explore billing, invoices, payment workflows and approval panels alongside your workshop operations.', steps: [['▧', 'Billing', 'Prepare the details'], ['◎', 'Approvals', 'Review the billing'], ['✓', 'Payment', 'Complete the workflow']], note: 'Billing, invoice and payment workflows, with approval panels.' },
  inventory: { kicker: 'WORKSHOP INVENTORY', title: 'Give your supplies a place in the picture.', description: 'Bring inventory into the same platform as your workshop operations, so stock management has a home alongside the jobs and teams that use it.', steps: [['▣', 'Inventory', 'View your supplies'], ['☷', 'Workshop', 'Understand the work'], ['✓', 'Operations', 'Keep it connected']], note: 'An inventory workspace alongside your business operations.' },
  team: { kicker: 'PEOPLE & OPERATIONS', title: 'Connect the people behind every finish.', description: 'Bring employee profiles, attendance, leave, payroll and performance workflows together with the rest of your business.', steps: [['♧', 'Your people', 'Employee profiles'], ['▤', 'HR workflows', 'Attendance & leave'], ['✓', 'Team overview', 'Payroll & performance']], note: 'Dedicated employee and HR workspaces for your team.' }
};

const tabs = [...document.querySelectorAll('[data-feature]')];
function selectFeature(tab, focus = false) {
  const feature = features[tab.dataset.feature];
  tabs.forEach(item => {
    const active = item === tab;
    item.setAttribute('aria-selected', String(active));
    item.tabIndex = active ? 0 : -1;
  });
  document.querySelector('#tour-panel').setAttribute('aria-labelledby', tab.id);
  document.querySelector('#feature-kicker').textContent = feature.kicker;
  document.querySelector('#feature-title').textContent = feature.title;
  document.querySelector('#feature-description').textContent = feature.description;
  document.querySelector('#feature-note').textContent = feature.note;
  const demo = document.querySelector('#feature-demo');
  demo.replaceChildren();
  feature.steps.forEach(([symbol, title, caption], index) => {
    if (index) { const line = document.createElement('span'); line.className = 'connector'; line.setAttribute('aria-hidden', 'true'); demo.append(line); }
    const step = document.createElement('div'); step.className = 'demo-step';
    const icon = document.createElement('span'); icon.className = 'step-symbol'; icon.textContent = symbol; icon.setAttribute('aria-hidden', 'true');
    const strong = document.createElement('strong'); strong.textContent = title;
    const small = document.createElement('small'); small.textContent = caption;
    step.append(icon, strong, small); demo.append(step);
  });
  if (focus) tab.focus();
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectFeature(tab));
  tab.addEventListener('keydown', event => {
    let next;
    if (['ArrowDown', 'ArrowRight'].includes(event.key)) next = (index + 1) % tabs.length;
    if (['ArrowUp', 'ArrowLeft'].includes(event.key)) next = (index - 1 + tabs.length) % tabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabs.length - 1;
    if (next !== undefined) { event.preventDefault(); selectFeature(tabs[next], true); }
  });
});

const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
function closeMenu() { menuToggle.setAttribute('aria-expanded', 'false'); navigation.classList.remove('is-open'); }
menuToggle.addEventListener('click', () => { const expanded = menuToggle.getAttribute('aria-expanded') === 'true'; menuToggle.setAttribute('aria-expanded', String(!expanded)); navigation.classList.toggle('is-open', !expanded); });
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape' && navigation.classList.contains('is-open')) { closeMenu(); menuToggle.focus(); } });
const compact = window.matchMedia('(max-width: 800px)');
function updateTabsOrientation() { document.querySelector('.tour-tabs')?.setAttribute('aria-orientation', compact.matches ? 'horizontal' : 'vertical'); if (!compact.matches) closeMenu(); }
compact.addEventListener('change', updateTabsOrientation); updateTabsOrientation();

document.querySelector('#hero-tour')?.addEventListener('click', () => {
  selectFeature(tabs[0]);
  document.querySelector('#platform').scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  tabs[0].focus({ preventScroll: true });
});

document.querySelector('#year').textContent = String(new Date().getFullYear());
