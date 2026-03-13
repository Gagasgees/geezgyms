/* =============================================================
   MEMBER.JS — GeezGym's Center Membership Form
   ============================================================= */

(function () {
  'use strict';

  // ─── Plan data ───────────────────────────────────────────────
  const PLANS = {
    starter: { name: 'Starter',  price: '$29/mo', amount: 29,  icon: 'ri-medal-line' },
    pro:     { name: 'Pro',      price: '$59/mo', amount: 59,  icon: 'ri-rocket-line' },
    elite:   { name: 'Elite',    price: '$99/mo', amount: 99,  icon: 'ri-vip-crown-line' },
    student: { name: 'Student',  price: '$19/mo', amount: 19,  icon: 'ri-graduation-cap-line' },
  };

  // ─── DOM refs ────────────────────────────────────────────────
  const form        = document.getElementById('member-form');
  const submitBtn   = document.getElementById('submit-btn');

  // Panel summary refs
  const planSummaryName  = document.getElementById('plan-name');
  const planSummaryPrice = document.getElementById('plan-price');
  const planSummaryIcon  = document.getElementById('plan-icon');

  // Payment summary refs
  const summaryPlan        = document.getElementById('summary-plan');
  const summaryTrainerRow  = document.getElementById('summary-trainer-row');
  const summaryTrainerVal  = document.getElementById('summary-trainer');
  const summaryClassRow    = document.getElementById('summary-class-row');
  const summaryClassVal    = document.getElementById('summary-class');
  const summaryTotal       = document.getElementById('summary-total');

  // Plan card labels
  const planCards = document.querySelectorAll('.plan-card');

  // ─── Set min start date to today ─────────────────────────────
  const startDateInput = document.getElementById('startDate');
  const today = new Date().toISOString().split('T')[0];
  if (startDateInput) startDateInput.min = today;

  // ─── Read URL param ?plan=xxx ─────────────────────────────────
  function getURLParam(key) {
    return new URLSearchParams(window.location.search).get(key);
  }

  // ─── Update payment summary ───────────────────────────────────
  function updatePaymentSummary() {
    const planRadio = document.querySelector('.plan-card__radio:checked');
    const planKey   = planRadio ? planRadio.value : null;
    const plan      = planKey ? (PLANS[planKey] || null) : null;

    const trainerSelect   = document.getElementById('trainer');
    const classSelect     = document.getElementById('classType');
    const trainerOption   = trainerSelect ? trainerSelect.selectedOptions[0] : null;
    const classOption     = classSelect   ? classSelect.selectedOptions[0]   : null;
    const trainerPrice    = trainerOption ? parseInt(trainerOption.dataset.price || 0) : 0;
    const classPrice      = classOption   ? parseInt(classOption.dataset.price || 0)   : 0;

    if (plan) {
      summaryPlan.textContent = plan.price;
    } else {
      summaryPlan.textContent = '—';
    }

    if (trainerPrice > 0) {
      summaryTrainerRow.style.display = 'flex';
      summaryTrainerVal.textContent   = `+$${trainerPrice}/mo`;
    } else {
      summaryTrainerRow.style.display = 'none';
    }

    if (classPrice > 0) {
      summaryClassRow.style.display = 'flex';
      summaryClassVal.textContent   = `+$${classPrice}/mo`;
    } else {
      summaryClassRow.style.display = 'none';
    }

    const total = (plan ? plan.amount : 0) + trainerPrice + classPrice;
    summaryTotal.textContent = total > 0 ? `$${total}/mo` : '$0/mo';
  }

  function selectPlan(planKey) {
    const key = planKey ? planKey.toLowerCase() : 'starter';
    const plan = PLANS[key] || PLANS.starter;

    // Tick the radio
    const radio = document.querySelector(`.plan-card__radio[value="${key}"]`);
    if (radio) radio.checked = true;

    // Update left panel summary
    planSummaryName.textContent  = plan.name;
    planSummaryPrice.textContent = plan.price;
    planSummaryIcon.innerHTML    = `<i class="${plan.icon}"></i>`;

    updatePaymentSummary();
  }

  // Initialize plan from URL or default starter
  const urlPlan = getURLParam('plan');
  selectPlan(urlPlan || 'starter');

  // ─── Plan card click → update summary ────────────────────────
  planCards.forEach(card => {
    card.addEventListener('change', () => {
      const key = card.querySelector('.plan-card__radio').value;
      selectPlan(key);
      clearError('plan');
    });
  });

  // ─── Trainer & Class change → update payment summary ─────────
  const trainerEl   = document.getElementById('trainer');
  const classTypeEl = document.getElementById('classType');
  if (trainerEl)   trainerEl.addEventListener('change', updatePaymentSummary);
  if (classTypeEl) classTypeEl.addEventListener('change', updatePaymentSummary);

  // ─── Validation helpers ───────────────────────────────────────
  function showError(fieldId, msg) {
    const el = document.getElementById('error-' + fieldId);
    const input = document.getElementById(fieldId) ||
                  document.querySelector(`[name="${fieldId}"]`);
    if (el) el.textContent = msg;
    if (input) input.classList.add('error');
  }

  function clearError(fieldId) {
    const el = document.getElementById('error-' + fieldId);
    const input = document.getElementById(fieldId) ||
                  document.querySelector(`[name="${fieldId}"]`);
    if (el) el.textContent = '';
    if (input) input.classList.remove('error');
  }

  function validateField(id, value, rules = {}) {
    clearError(id);

    if (rules.required && !value.trim()) {
      showError(id, 'This field is required.');
      return false;
    }
    if (rules.email) {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!re.test(value.trim())) {
        showError(id, 'Please enter a valid email address.');
        return false;
      }
    }
    if (rules.phone) {
      const re = /^[\d\s\+\-\(\)]{7,20}$/;
      if (!re.test(value.trim())) {
        showError(id, 'Please enter a valid phone number.');
        return false;
      }
    }
    if (rules.minAge) {
      const dob    = new Date(value);
      const now    = new Date();
      const age    = now.getFullYear() - dob.getFullYear();
      if (isNaN(dob.getTime()) || age < rules.minAge) {
        showError(id, `You must be at least ${rules.minAge} years old.`);
        return false;
      }
    }
    if (rules.futureDate) {
      const date = new Date(value);
      const tod  = new Date(today);
      if (isNaN(date.getTime()) || date < tod) {
        showError(id, 'Please select today or a future date.');
        return false;
      }
    }
    return true;
  }

  function validateForm() {
    let valid = true;

    const checks = [
      { id: 'firstName',  rules: { required: true } },
      { id: 'lastName',   rules: { required: true } },
      { id: 'email',      rules: { required: true, email: true } },
      { id: 'phone',      rules: { required: true, phone: true } },
      { id: 'dob',        rules: { required: true, minAge: 14 } },
      { id: 'gender',     rules: { required: true } },
      { id: 'startDate',  rules: { required: true, futureDate: true } },
      { id: 'goal',       rules: { required: true } },
      { id: 'emergency',  rules: { required: true } },
    ];

    checks.forEach(({ id, rules }) => {
      const input = document.getElementById(id);
      const ok = validateField(id, input ? input.value : '', rules);
      if (!ok) valid = false;
    });

    // Plan check
    const planRadio = document.querySelector('.plan-card__radio:checked');
    if (!planRadio) {
      showError('plan', 'Please select a membership plan.');
      valid = false;
    } else {
      clearError('plan');
    }

    // Terms check
    const terms = document.getElementById('terms');
    if (!terms.checked) {
      showError('terms', 'You must agree to the Terms & Conditions.');
      valid = false;
    } else {
      clearError('terms');
    }

    return valid;
  }

  // ─── Live validation on blur ──────────────────────────────────
  ['firstName', 'lastName', 'email', 'phone', 'dob', 'gender',
   'startDate', 'goal', 'emergency'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('blur', () => {
      const rules = {};
      if (id === 'email')     { rules.required = true; rules.email = true; }
      else if (id === 'phone')      { rules.required = true; rules.phone = true; }
      else if (id === 'dob')        { rules.required = true; rules.minAge = 14; }
      else if (id === 'startDate')  { rules.required = true; rules.futureDate = true; }
      else                          { rules.required = true; }
      validateField(id, el.value, rules);
    });
    el.addEventListener('input', () => clearError(id));
  });

  // ─── Nomor WhatsApp gym (ganti sesuai nomor asli) ────────────
  const WA_NUMBER = '62895424688302 '; // contoh: 628xxxxxxxxxx

  // ─── Submit → langsung buka WhatsApp ────────────────────────
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validateForm()) return;
    openWhatsApp();
  });

  // ─── Buka WhatsApp dengan pesan otomatis ─────────────────────
  function openWhatsApp() {
    const firstName = document.getElementById('firstName').value.trim();
    const lastName  = document.getElementById('lastName').value.trim();
    const email     = document.getElementById('email').value.trim();
    const phone     = document.getElementById('phone').value.trim();
    const dob       = document.getElementById('dob').value;
    const gender    = document.getElementById('gender').value;
    const startDate = document.getElementById('startDate').value;
    const goal      = document.getElementById('goal').value;
    const emergency = document.getElementById('emergency').value.trim();
    const notes     = document.getElementById('notes').value.trim();

    const planRadio = document.querySelector('.plan-card__radio:checked');
    const planKey   = planRadio ? planRadio.value : 'starter';
    const plan      = PLANS[planKey] || PLANS.starter;

    // Trainer & class
    const trainerSel    = document.getElementById('trainer');
    const classSel      = document.getElementById('classType');
    const trainerOpt    = trainerSel ? trainerSel.selectedOptions[0] : null;
    const classOpt      = classSel   ? classSel.selectedOptions[0]   : null;
    const trainerName   = trainerOpt && trainerOpt.value ? trainerOpt.text : null;
    const className     = classOpt   && classOpt.value   ? classOpt.text   : null;
    const trainerPrice  = trainerOpt ? parseInt(trainerOpt.dataset.price || 0) : 0;
    const classPrice    = classOpt   ? parseInt(classOpt.dataset.price   || 0) : 0;
    const total         = plan.amount + trainerPrice + classPrice;

    const fmtDate = (d) => d
      ? new Date(d).toLocaleDateString('id-ID', { year:'numeric', month:'long', day:'numeric' })
      : '-';

    const goalLabels = {
      'weight-loss': 'Weight Loss',
      'muscle-gain': 'Muscle Gain',
      'endurance':   'Endurance & Cardio',
      'flexibility': 'Flexibility & Yoga',
      'general':     'General Fitness',
    };

    const msg = [
      `Halo GeezGym's Center! 👋`,
      `Saya ingin mendaftar membership:`,
      ``,
      `*📋 Data Pribadi*`,
      `• Nama: ${firstName} ${lastName}`,
      `• Email: ${email}`,
      `• No. HP: ${phone}`,
      `• Tgl Lahir: ${fmtDate(dob)}`,
      `• Gender: ${gender}`,
      ``,
      `*🏋️ Pilihan Membership*`,
      `• Plan: ${plan.name} (${plan.price})`,
      trainerName ? `• Trainer: ${trainerName}` : '',
      className   ? `• Class: ${className}`      : '',
      `• Mulai: ${fmtDate(startDate)}`,
      `• Tujuan: ${goalLabels[goal] || goal}`,
      ``,
      `*💳 Total Pembayaran*`,
      `• ${plan.name}: $${plan.amount}/mo`,
      trainerPrice > 0 ? `• Trainer: +$${trainerPrice}/mo` : '',
      classPrice   > 0 ? `• Class: +$${classPrice}/mo`     : '',
      `• *Total: $${total}/mo*`,
      ``,
      `*🚨 Kontak Darurat*`,
      `• ${emergency}`,
      notes ? `\n*📝 Catatan*\n• ${notes}` : '',
      ``,
      `Mohon konfirmasinya. Terima kasih! 🙏`,
    ].filter(Boolean).join('\n');

    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  }

})();
