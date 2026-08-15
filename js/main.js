/* Tin & Tide — scroll reveals and the long-table enquiry form. */

(function () {
  'use strict';

  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --- Reveal on scroll -------------------------------------------------- */

  var items = document.querySelectorAll('.reveal');

  if (calm || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        seen.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.1 });

    items.forEach(function (el, i) {
      el.style.transitionDelay = (Math.min(i, 4) * 70) + 'ms';
      seen.observe(el);
    });
  }

  /* --- Long-table enquiry ------------------------------------------------ */

  var form = document.getElementById('tableForm');
  if (!form) return;

  var result = document.getElementById('formResult');

  function say(id, message) {
    var slot = form.querySelector('[data-error-for="' + id + '"]');
    var field = document.getElementById(id).closest('.field');
    if (slot) slot.textContent = message;
    if (field) field.classList.toggle('is-bad', Boolean(message));
    document.getElementById(id).setAttribute('aria-invalid', message ? 'true' : 'false');
  }

  function check() {
    var problems = [];
    var name = form.elements.name.value.trim();
    var email = form.elements.email.value.trim();
    var date = form.elements.date.value;
    var party = form.elements.party.value;

    say('name', '');
    say('email', '');
    say('date', '');
    say('party', '');

    if (name.length < 2) {
      say('name', 'Tell us who to reply to.');
      problems.push('name');
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      say('email', 'That address is missing something.');
      problems.push('email');
    }

    if (!date) {
      say('date', 'Pick an evening.');
      problems.push('date');
    } else {
      var chosen = new Date(date + 'T00:00:00');
      var today = new Date();
      today.setHours(0, 0, 0, 0);
      if (chosen < today) {
        say('date', 'That date has been and gone.');
        problems.push('date');
      } else if (chosen.getDay() === 1) {
        say('date', 'We are closed on Mondays.');
        problems.push('date');
      }
    }

    if (!party) {
      say('party', 'The long table seats six to eight.');
      problems.push('party');
    }

    return problems;
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var problems = check();

    if (problems.length) {
      result.hidden = true;
      document.getElementById(problems[0]).focus();
      return;
    }

    var when = new Date(form.elements.date.value + 'T00:00:00').toLocaleDateString(undefined, {
      weekday: 'long', day: 'numeric', month: 'long'
    });

    result.textContent =
      'Thanks, ' + form.elements.name.value.trim() + '. We have your enquiry for ' +
      form.elements.party.value + ' on ' + when + ' and will reply to ' +
      form.elements.email.value.trim() + ' within a day.';
    result.hidden = false;
    result.focus();
    form.reset();
  });

  /* Clear a field's complaint as soon as it is corrected. */
  ['name', 'email', 'date', 'party'].forEach(function (id) {
    var input = document.getElementById(id);
    input.addEventListener('input', function () {
      if (input.closest('.field').classList.contains('is-bad')) check();
    });
  });

})();
