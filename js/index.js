// 1. Products Dropdown Menu Logic (Hover & Click accessible)
const dropdownWrapper = document.getElementById('productsDropdownWrapper');
const dropdownBtn = document.getElementById('productsDropdownBtn');
const dropdownMenu = document.getElementById('productsDropdownMenu');
const chevron = document.getElementById('productsChevron');
let dropdownTimeout;

function openDropdown() {
  clearTimeout(dropdownTimeout);
  dropdownMenu.classList.remove('hidden');
  dropdownBtn.setAttribute('aria-expanded', 'true');
  chevron.classList.add('rotate-180');
}

function closeDropdown() {
  dropdownTimeout = setTimeout(() => {
    dropdownMenu.classList.add('hidden');
    dropdownBtn.setAttribute('aria-expanded', 'false');
    chevron.classList.remove('rotate-180');
  }, 150);
}

dropdownWrapper.addEventListener('mouseenter', openDropdown);
dropdownWrapper.addEventListener('mouseleave', closeDropdown);
dropdownBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  const isHidden = dropdownMenu.classList.contains('hidden');
  if (isHidden) openDropdown();
  else {
    dropdownMenu.classList.add('hidden');
    dropdownBtn.setAttribute('aria-expanded', 'false');
    chevron.classList.remove('rotate-180');
  }
});

document.addEventListener('click', (e) => {
  if (!dropdownWrapper.contains(e.target)) {
    dropdownMenu.classList.add('hidden');
    dropdownBtn.setAttribute('aria-expanded', 'false');
    chevron.classList.remove('rotate-180');
  }
});

// 2. Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const hamburgerIcon = document.getElementById('hamburgerIcon');
const closeIcon = document.getElementById('closeIcon');

mobileMenuBtn.addEventListener('click', () => {
  const isOpen = !mobileMenu.classList.contains('hidden');
  if (isOpen) {
    closeMobileMenu();
  } else {
    mobileMenu.classList.remove('hidden');
    hamburgerIcon.classList.add('hidden');
    closeIcon.classList.remove('hidden');
  }
});

function closeMobileMenu() {
  mobileMenu.classList.add('hidden');
  hamburgerIcon.classList.remove('hidden');
  closeIcon.classList.add('hidden');
}

// 3. Pre-select Product in Contact Form & Scroll Smoothly
function selectProductForEnquiry(productOptionValue) {
  dropdownMenu.classList.add('hidden');
  dropdownBtn.setAttribute('aria-expanded', 'false');
  chevron.classList.remove('rotate-180');

  // Redirects to another HTML file in the same folder
  window.location.href = productOptionValue;
}

// 4. Enquiry Form Validation & Submission Handler
const enquiryForm = document.getElementById('enquiryForm');
const formErrorBanner = document.getElementById('formErrorBanner');
const formErrorText = document.getElementById('formErrorText');
const confirmationCard = document.getElementById('confirmationCard');
const submittedSummary = document.getElementById('submittedSummary');

enquiryForm.addEventListener('submit', function (e) {
  e.preventDefault();
  formErrorBanner.classList.add('hidden');

  const fullName = document.getElementById('fullName').value.trim();
  const workEmail = document.getElementById('workEmail').value.trim();
  const organization = document.getElementById('organization').value.trim();
  const productInterest = document.getElementById('productInterest').value.trim();

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!fullName || !workEmail || !organization || !productInterest) {
    formErrorText.textContent = 'Please complete all required fields: Full Name, Work Email Address, Organization Name, and Product of Interest.';
    formErrorBanner.classList.remove('hidden');
    formErrorBanner.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }

  if (!emailRegex.test(workEmail)) {
    formErrorText.textContent = 'Please enter a valid work email address (e.g., name@company.com).';
    formErrorBanner.classList.remove('hidden');
    document.getElementById('workEmail').focus();
    return;
  }

  // Show confirmation state
  submittedSummary.innerHTML = `
    <div><span class="text-[#94A3B8]">Contact:</span> ${escapeHtml(fullName)} (${escapeHtml(workEmail)})</div>
    <div class="mt-1"><span class="text-[#94A3B8]">Organization:</span> ${escapeHtml(organization)}</div>
    <div class="mt-1"><span class="text-[#94A3B8]">Interest:</span> ${escapeHtml(productInterest)}</div>
  `;

  enquiryForm.classList.add('hidden');
  confirmationCard.classList.remove('hidden');
  confirmationCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

function resetEnquiryForm() {
  enquiryForm.reset();
  formErrorBanner.classList.add('hidden');
  confirmationCard.classList.add('hidden');
  enquiryForm.classList.remove('hidden');
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// 5. Privacy Policy Modal Controls
function openPrivacyModal() {
  document.getElementById('privacyModal').classList.remove('hidden');
}

function closePrivacyModal() {
  document.getElementById('privacyModal').classList.add('hidden');
}

document.getElementById('privacyModal').addEventListener('click', function (e) {
  if (e.target === this) {
    closePrivacyModal();
  }
});