(function () {
  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Parcel route scroll tracker
  var r = document.getElementById('route'),
    pg = document.getElementById('prog'),
    pc = document.getElementById('parcel'),
    tk = document.getElementById('trk');
  var stn = [].slice.call(document.querySelectorAll('.stn'));

  function updateRoute() {
    if (!r) return;
    var b = r.getBoundingClientRect(),
      h = b.height || 1,
      y = window.innerHeight * 0.5 - b.top,
      p = Math.max(0, Math.min(1, y / h)),
      py = p * h;
    if (pg) pg.style.height = py + 'px';
    if (pc) {
      pc.style.top = py + 'px';
      pc.style.transform = prefersReduced ? 'none' : 'rotate(' + Math.sin(py / 40) * 5 + 'deg)';
    }
    if (tk) {
      tk.textContent = 'TRACKING: ' + Math.round(p * 100) + '%';
      tk.classList.toggle('vis', p > 0.01 && p < 0.99);
    }
    stn.forEach(function (s, idx) {
      s.classList.toggle('on', idx === 0 || s.offsetTop + s.offsetHeight / 2 < py + 120);
    });
  }

  // Scroll-driven slide-left for Our Clients track
  var clTrack = document.getElementById('cl-track');
  var clSec = document.getElementById('clients-sec');
  function updateClientsTrack() {
    if (!clTrack || !clSec || prefersReduced) return;
    var rect = clSec.getBoundingClientRect();
    var viewH = window.innerHeight || 800;
    var progress = Math.max(0, Math.min(1, (viewH - rect.top) / (viewH + rect.height)));
    var maxShift = Math.max(0, clTrack.scrollWidth - clTrack.parentElement.clientWidth);
    clTrack.style.transform = 'translateX(' + (-progress * maxShift).toFixed(1) + 'px)';
  }

  if (r || clTrack) {
    var onScroll = function () {
      updateRoute();
      updateClientsTrack();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
  }

  // Mobile menu toggle
  var mb = document.getElementById('mb');
  var nl = document.getElementById('nl');
  if (mb && nl) {
    mb.addEventListener('click', function () {
      var open = nl.classList.toggle('open');
      mb.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Web3Forms submission + inline validation
  var DEFAULT_ENDPOINT = 'https://api.web3forms.com/submit';
  var fm = document.getElementById('cf');
  if (fm) {
    fm.setAttribute('novalidate', 'novalidate');
    var statusEl = document.getElementById('form-status');
    var submitBtn = fm.querySelector('button[type="submit"]');
    var defaultBtnText = submitBtn ? submitBtn.textContent : 'Submit';

    function clearErrors() {
      var errs = fm.querySelectorAll('.field-err');
      for (var i = 0; i < errs.length; i++) errs[i].remove();
      var fields = fm.querySelectorAll('input, textarea');
      for (var j = 0; j < fields.length; j++) fields[j].removeAttribute('aria-invalid');
      if (statusEl) {
        statusEl.className = 'form-msg';
        statusEl.textContent = '';
      }
    }

    function setFieldError(input, msg) {
      input.setAttribute('aria-invalid', 'true');
      var span = document.createElement('span');
      span.className = 'field-err';
      span.textContent = msg;
      input.parentNode.appendChild(span);
    }

    function validateForm() {
      var valid = true;
      var firstInvalid = null;
      var fields = fm.querySelectorAll('input:not([type="hidden"]):not([name="botcheck"]):not([name="_gotcha"]), textarea');
      for (var i = 0; i < fields.length; i++) {
        var el = fields[i];
        var val = (el.value || '').trim();
        if (el.hasAttribute('required') && !val) {
          setFieldError(el, 'This field is required.');
          valid = false;
          if (!firstInvalid) firstInvalid = el;
        } else if (val && el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
          setFieldError(el, 'Please enter a valid email address.');
          valid = false;
          if (!firstInvalid) firstInvalid = el;
        } else if (val && el.type === 'tel' && !/^[+\d\s()-]{7,20}$/.test(val)) {
          setFieldError(el, 'Please enter a valid phone number.');
          valid = false;
          if (!firstInvalid) firstInvalid = el;
        }
      }
      if (firstInvalid) firstInvalid.focus();
      return valid;
    }

    fm.addEventListener('submit', function (e) {
      e.preventDefault();
      clearErrors();

      var bot = fm.querySelector('input[name="botcheck"]');
      var hp = fm.querySelector('input[name="_gotcha"]');
      if ((bot && bot.checked) || (hp && hp.value.trim() !== '')) {
        if (statusEl) {
          statusEl.className = 'form-msg ok';
          statusEl.textContent = 'Thanks for submitting!';
        }
        fm.reset();
        return;
      }

      if (!validateForm()) return;

      var endpoint = fm.getAttribute('action') || DEFAULT_ENDPOINT;
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
      }

      fetch(endpoint, {
        method: 'POST',
        body: new FormData(fm),
        headers: { Accept: 'application/json' }
      })
        .then(function (res) {
          return res.json().catch(function () { return {}; }).then(function (data) {
            if (res.ok && data.success !== false) {
              if (statusEl) {
                statusEl.className = 'form-msg ok';
                statusEl.textContent = 'Thanks for submitting!';
              }
              fm.reset();
            } else {
              throw new Error(data.message || 'Submission failed');
            }
          });
        })
        .catch(function () {
          if (statusEl) {
            statusEl.className = 'form-msg err';
            statusEl.textContent = 'Unable to submit right now. Please try again or use the email link below.';
          }
        })
        .finally(function () {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = defaultBtnText;
          }
        });
    });
  }
})();
