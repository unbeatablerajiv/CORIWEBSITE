import { coriReply } from './cori-knowledge.js';

(() => {
  'use strict';
  const destination = '919117241111';
  let aiEnabled = false;
  let pending = false;
  const history = [];
  const host = document.createElement('div');
  host.className = 'cori-chat';
  host.innerHTML = `
    <button class="chat-launcher" aria-expanded="false" aria-controls="cori-chat-panel"><span aria-hidden="true">✦</span> Ask CORI</button>
    <section id="cori-chat-panel" class="chat-panel" role="dialog" aria-modal="false" aria-labelledby="chat-title" hidden>
      <header class="chat-header"><div><strong id="chat-title">CORI Assistant</strong><span id="chat-mode">Your CORI platform guide</span></div><button id="chat-close" aria-label="Close assistant">×</button></header>
      <div class="chat-messages" id="chat-messages" role="log" aria-label="Conversation" aria-live="polite" aria-relevant="additions"></div>
      <div class="chat-suggestions" aria-label="Suggested questions"><button type="button">What does CORI do?</button><button type="button">How do CORI job cards work?</button><button type="button">How can I contact CORI?</button></div>
      <form class="chat-question" id="chat-question"><label class="visually-hidden" for="chat-input">Your question about CORI</label><input id="chat-input" name="question" maxlength="700" required placeholder="Ask about CORI…" autocomplete="off"><button type="submit">Ask</button></form>
      <details class="chat-lead"><summary>Connect with the CORI team on WhatsApp</summary><form id="chat-lead-form"><p>What’s your name and number? Share your details with CORI to continue the conversation.</p><label for="chat-name">Your name</label><input id="chat-name" name="name" autocomplete="name" maxlength="80" required><label for="chat-phone">Phone number</label><input id="chat-phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" maxlength="25" required placeholder="Your number with country code"><label class="chat-consent"><input id="chat-consent" type="checkbox" required><span>I agree to share my name, number and latest question with CORI on WhatsApp.</span></label><button class="button" type="submit">Continue on WhatsApp</button><p class="chat-handoff-note">Opens a prepared message to +91 9117241111. Press Send in WhatsApp to share it.</p><p id="chat-lead-status" role="status"></p></form></details>
      <p class="chat-privacy">Contact details stay in this tab until you choose to share. Questions use AI when available, or our built-in guide.</p>
    </section>`;
  document.body.append(host);
  const find = selector => host.querySelector(selector);
  const panel = find('#cori-chat-panel');
  const launcher = find('.chat-launcher');
  const input = find('#chat-input');
  const log = find('#chat-messages');

  function say(text, role = 'assistant', source) {
    const item = document.createElement('div');
    item.className = 'chat-message chat-' + role;
    const label = document.createElement('strong');
    label.textContent = role === 'user' ? 'You' : source === 'ai' ? 'CORI · AI' : 'CORI · Guide';
    const content = document.createElement('p'); content.textContent = text;
    item.append(label, content); log.append(item);
    if (log.children.length > 24) log.firstElementChild.remove();
    log.scrollTop = log.scrollHeight;
  }
  say('Hi! I answer questions about CORI’s platform, features and contact details. What would you like to know? You can add your name and phone under “Connect with the CORI team” if you’d like to get in touch.');

  function close() { panel.hidden = true; launcher.setAttribute('aria-expanded', 'false'); launcher.focus(); }
  launcher.addEventListener('click', () => {
    if (!panel.hidden) { close(); return; }
    panel.hidden = false; launcher.setAttribute('aria-expanded', 'true'); input.focus();
  });
  find('#chat-close').addEventListener('click', close);
  host.addEventListener('keydown', event => { if (event.key === 'Escape' && !panel.hidden) { event.preventDefault(); close(); } });

  const guide = coriReply;

  async function ask(question) {
    if (pending) return;
    const text = question.trim(); if (!text) return;
    pending = true;
    const button = find('#chat-question button'); button.disabled = true; button.textContent = '…';
    input.value = '';
    say(text, 'user'); history.push({ role: 'user', content: text });
    if (history.length > 10) history.splice(0, history.length - 10);
    try {
      let answer; let source = 'guide';
      if (aiEnabled) {
        const response = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: history }), signal: AbortSignal.timeout(25000) });
        if (!response.ok) throw new Error('AI temporarily unavailable');
        const data = await response.json();
        if (typeof data.answer !== 'string' || !data.answer.trim()) throw new Error('Empty AI answer');
        answer = data.answer; source = 'ai';
      } else answer = guide(text);
      say(answer, 'assistant', source);
      history.push({ role: 'assistant', content: answer });
    } catch {
      say('The AI connection is unavailable right now. Here is the built-in guide’s response:\n\n' + guide(text));
    } finally { pending = false; button.disabled = false; button.textContent = 'Ask'; }
  }
  find('#chat-question').addEventListener('submit', event => { event.preventDefault(); ask(input.value.slice(0, 700)); });
  host.querySelectorAll('.chat-suggestions button').forEach(button => button.addEventListener('click', () => ask(button.textContent)));
  find('#chat-lead-form').addEventListener('submit', event => {
    event.preventDefault();
    const name = find('#chat-name').value.trim();
    const phone = find('#chat-phone').value.trim();
    const digits = phone.replace(/\D/g, '');
    const status = find('#chat-lead-status');
    if (name.length < 2 || !/[\p{L}]/u.test(name)) { status.textContent = 'Please enter your name.'; find('#chat-name').focus(); return; }
    if (!/^\+?[\d\s().-]+$/.test(phone) || digits.length < 7 || digits.length > 15) { status.textContent = 'Please enter a valid phone number, including your country code.'; find('#chat-phone').focus(); return; }
    if (!find('#chat-consent').checked) { status.textContent = 'Please agree before sharing your details.'; return; }
    const question = [...history].reverse().find(m => m.role === 'user')?.content || 'I would like to know more about CORI.';
    const message = ['Hello CORI, I visited your website.', '', 'Name: ' + name, 'Phone: ' + phone, '', 'My question: ' + question, '', 'I agree to share these details with CORI for this enquiry.'].join('\n');
    const link = document.createElement('a'); link.href = 'https://wa.me/' + destination + '?text=' + encodeURIComponent(message); link.target = '_blank'; link.rel = 'noopener noreferrer'; document.body.append(link); link.click(); link.remove();
    status.textContent = 'Your message is ready. Press Send in WhatsApp to share it with CORI.';
  });
  fetch('/api/assistant-status', { signal: AbortSignal.timeout(4000) }).then(r => r.ok ? r.json() : null).then(data => { aiEnabled = data?.aiEnabled === true; if (aiEnabled) find('#chat-mode').textContent = 'AI CORI platform guide'; }).catch(() => {});
})();
