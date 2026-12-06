'use strict';

document.querySelector('#contact-form').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const name = String(data.get('name')).trim();
  const email = String(data.get('email')).trim();
  const business = String(data.get('business')).trim();
  const message = String(data.get('message')).trim();
  const status = document.querySelector('#contact-status');
  if (!name || message.length < 10) {
    status.textContent = 'Please enter your name and a message of at least 10 characters.';
    document.querySelector(name ? '#contact-message' : '#contact-name').focus();
    return;
  }
  const subject = 'CORI enquiry' + (business ? ' — ' + business : '');
  const body = ['Hello CORI,', '', message, '', 'Name: ' + name, 'Email: ' + email, ...(business ? ['Business: ' + business] : [])].join('\n');
  const link = document.createElement('a');
  link.href = 'mailto:admin@cori.co.in?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  document.body.append(link);
  link.click();
  link.remove();
  status.textContent = 'Your draft is ready for your email app. Review it and press Send there. If no app opens, email admin@cori.co.in directly.';
});
