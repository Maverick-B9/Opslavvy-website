(function () {
  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 3D Logo Preloader
  var pre = document.getElementById('preloader');
  if (pre) {
    var hidePre = function () { pre.classList.add('done'); };
    window.setTimeout(hidePre, prefersReduced ? 120 : 950);
  }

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

  if (r) {
    window.addEventListener('scroll', updateRoute, { passive: true });
    window.addEventListener('resize', updateRoute);
    updateRoute();
  }

  // Mobile Our Clients auto-slideshow (pauses on touch/interaction)
  var clBox = document.querySelector('#clients-sec .cl-logos');
  if (clBox && !prefersReduced) {
    var clTimer = null;
    var stopSlideshow = function () {
      if (clTimer) { clearInterval(clTimer); clTimer = null; }
    };
    clBox.addEventListener('touchstart', stopSlideshow, { passive: true });
    clBox.addEventListener('pointerdown', stopSlideshow, { passive: true });
    clTimer = window.setInterval(function () {
      if (window.innerWidth > 820) return;
      var maxScroll = clBox.scrollWidth - clBox.clientWidth;
      if (maxScroll <= 10) return;
      var step = Math.round(clBox.clientWidth * 0.48);
      if (clBox.scrollLeft + step >= maxScroll - 4) {
        clBox.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        clBox.scrollBy({ left: step, behavior: 'smooth' });
      }
    }, 2800);
  }

  // Mobile menu toggle (MENU / CLOSE ✕)
  var mb = document.getElementById('mb');
  var nl = document.getElementById('nl');
  if (mb && nl) {
    function setMenu(open) {
      nl.classList.toggle('open', open);
      mb.classList.toggle('is-open', open);
      mb.setAttribute('aria-expanded', open ? 'true' : 'false');
      mb.textContent = open ? 'CLOSE ✕' : 'MENU';
    }
    mb.addEventListener('click', function () {
      setMenu(!nl.classList.contains('open'));
    });
    nl.addEventListener('click', function (e) {
      if (e.target && e.target.tagName === 'A') setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nl.classList.contains('open')) setMenu(false);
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
