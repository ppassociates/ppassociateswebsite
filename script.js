// P&P Associates – small site helpers (no build step)
document.addEventListener('DOMContentLoaded', function () {
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { nav.classList.remove('open'); });
    });
  }

  // Pre-select the service when a visitor clicks "Request Consultation" on a service card
  var select = document.getElementById('service-select');
  document.querySelectorAll('[data-service]').forEach(function (link) {
    link.addEventListener('click', function () {
      if (select) select.value = link.getAttribute('data-service');
    });
  });

  // Submit enquiry without leaving the page; show confirmation in place
  var form = document.getElementById('contact-form');
  var result = document.getElementById('form-result');
  if (form && result) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = form.querySelector('button[type="submit"]');
      if (btn) { btn.disabled = true; btn.textContent = 'Sending...'; }
      result.style.display = 'none';
      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form)))
      }).then(function (r) { return r.json(); }).then(function (data) {
        if (data.success) {
          result.textContent = 'Thank you! Your enquiry has been received. We will get back to you during business hours (8:00 AM - 8:00 PM IST).';
          result.style.background = '#e6f4ea'; result.style.color = '#14532d'; result.style.border = '1px solid #34a853';
          form.reset();
        } else { throw new Error(data.message || 'failed'); }
      }).catch(function () {
        result.textContent = 'Sorry, your enquiry could not be sent. Please call or WhatsApp us on +91 86398 51647, or email ppassociates64@gmail.com.';
        result.style.background = '#fdecea'; result.style.color = '#7f1d1d'; result.style.border = '1px solid #d93025';
      }).finally(function () {
        result.style.display = 'block';
        result.scrollIntoView({ behavior: 'smooth', block: 'center' });
        if (btn) { btn.disabled = false; btn.textContent = 'Send Enquiry'; }
      });
    });
  }
});