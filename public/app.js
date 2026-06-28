const passwordInput = document.getElementById('password');
const toggleBtn = document.getElementById('toggleBtn');
const eyeOpen = document.getElementById('eyeOpen');
const eyeClosed = document.getElementById('eyeClosed');
const strengthSection = document.getElementById('strengthSection');
const strengthBar = document.getElementById('strengthBar');
const strengthLabel = document.getElementById('strengthLabel');
const scoreValue = document.getElementById('scoreValue');
const generateBtn = document.getElementById('generateBtn');

const criteria = {
  length:  document.getElementById('c-length'),
  upper:   document.getElementById('c-upper'),
  lower:   document.getElementById('c-lower'),
  number:  document.getElementById('c-number'),
  special: document.getElementById('c-special'),
  long:    document.getElementById('c-long'),
};

const STRENGTH_LEVELS = [
  { min: 0, max: 0, label: '',            color: 'transparent', pct: 0,   cls: '' },
  { min: 1, max: 1, label: 'Very Weak',   color: '#f87171',     pct: 10,  cls: 'strength-very-weak' },
  { min: 2, max: 2, label: 'Weak',        color: '#fb923c',     pct: 28,  cls: 'strength-weak' },
  { min: 3, max: 3, label: 'Fair',        color: '#facc15',     pct: 50,  cls: 'strength-fair' },
  { min: 4, max: 4, label: 'Good',        color: '#a3e635',     pct: 68,  cls: 'strength-good' },
  { min: 5, max: 5, label: 'Strong',      color: '#34d399',     pct: 84,  cls: 'strength-strong' },
  { min: 6, max: 6, label: 'Very Strong', color: '#22d3ee',     pct: 100, cls: 'strength-very-strong' },
];

function checkPassword(password) {
  const checks = {
    length:  password.length >= 8,
    upper:   /[A-Z]/.test(password),
    lower:   /[a-z]/.test(password),
    number:  /[0-9]/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
    long:    password.length >= 12,
  };

  let score = Object.values(checks).filter(Boolean).length;

  return { checks, score };
}

function updateCriteriaItem(el, met, symbol) {
  const icon = el.querySelector('.criteria-icon');
  if (met) {
    el.classList.add('met');
    icon.textContent = '✓';
  } else {
    el.classList.remove('met');
    icon.textContent = '✗';
  }
}

function updateUI(password) {
  if (!password) {
    strengthSection.style.display = 'none';
    return;
  }

  strengthSection.style.display = 'block';

  const { checks, score } = checkPassword(password);

  Object.entries(checks).forEach(([key, met]) => {
    updateCriteriaItem(criteria[key], met);
  });

  const level = STRENGTH_LEVELS[score];
  strengthBar.style.width = level.pct + '%';
  strengthBar.style.backgroundColor = level.color;

  strengthLabel.textContent = level.label;
  strengthLabel.className = 'strength-label ' + level.cls;

  scoreValue.textContent = score + '/6';
}

passwordInput.addEventListener('input', () => {
  updateUI(passwordInput.value);
});

toggleBtn.addEventListener('click', () => {
  const isPassword = passwordInput.type === 'password';
  passwordInput.type = isPassword ? 'text' : 'password';
  eyeOpen.style.display = isPassword ? 'none' : 'block';
  eyeClosed.style.display = isPassword ? 'block' : 'none';
});

function generatePassword() {
  const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const lower = 'abcdefghijklmnopqrstuvwxyz';
  const numbers = '0123456789';
  const special = '!@#$%^&*()_+-=[]{}|;:,.<>?';
  const all = upper + lower + numbers + special;

  let password = '';
  password += upper[Math.floor(Math.random() * upper.length)];
  password += lower[Math.floor(Math.random() * lower.length)];
  password += numbers[Math.floor(Math.random() * numbers.length)];
  password += special[Math.floor(Math.random() * special.length)];

  for (let i = 4; i < 16; i++) {
    password += all[Math.floor(Math.random() * all.length)];
  }

  password = password.split('').sort(() => Math.random() - 0.5).join('');

  passwordInput.value = password;
  passwordInput.type = 'text';
  eyeOpen.style.display = 'none';
  eyeClosed.style.display = 'block';

  updateUI(password);

  generateBtn.textContent = ' Copied to clipboard!';
  generateBtn.style.background = 'linear-gradient(135deg, #34d399, #059669)';

  try {
    navigator.clipboard.writeText(password);
  } catch (e) {}

  setTimeout(() => {
    generateBtn.innerHTML = `
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="1 4 1 10 7 10"></polyline>
        <path d="M3.51 15a9 9 0 1 0 .49-3.51"></path>
      </svg>
      Generate Strong Password`;
    generateBtn.style.background = '';
  }, 2000);
}

generateBtn.addEventListener('click', generatePassword);
