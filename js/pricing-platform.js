// 1. Products Dropdown Menu Logic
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

function closeDropdownNow() {
  dropdownMenu.classList.add('hidden');
  dropdownBtn.setAttribute('aria-expanded', 'false');
  chevron.classList.remove('rotate-180');
}

dropdownWrapper.addEventListener('mouseenter', openDropdown);
dropdownWrapper.addEventListener('mouseleave', closeDropdown);
dropdownBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  const isHidden = dropdownMenu.classList.contains('hidden');
  if (isHidden) openDropdown();
  else closeDropdownNow();
});

document.addEventListener('click', (e) => {
  if (!dropdownWrapper.contains(e.target)) {
    closeDropdownNow();
  }
});

// 2. Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const hamburgerIcon = document.getElementById('hamburgerIcon');
const closeIcon = document.getElementById('closeIcon');

mobileMenuBtn.addEventListener('click', () => {
  const isOpen = !mobileMenu.classList.contains('hidden');
  if (isOpen) closeMobileMenu();
  else {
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

// 3. Auto-Sliding Product Screenshot Carousel (5s interval, pause-on-hover, progress bar)
const totalSlides = 5;
let currentSlide = 0;
let isAutoPlaying = true;
let isHoveringSlider = false;
let slideProgress = 0;
const slideDurationMs = 5000;
const tickIntervalMs = 50;

const slideUrls = [
  'app.arthforge.solutions/deal/setup',
  'app.arthforge.solutions/deal/pricing-poc-pool',
  'app.arthforge.solutions/deal/monthly-pnl',
  'app.arthforge.solutions/deal/cash-flow-wip',
  'app.arthforge.solutions/deal/resources-grades'
];

function updateSliderUI() {
  const track = document.getElementById('sliderTrack');
  const addressBar = document.getElementById('sliderAddressBar');
  const tabs = document.querySelectorAll('.slide-tab');
  const dots = document.querySelectorAll('.slide-dot');

  if (track) {
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
  }
  if (addressBar) {
    addressBar.textContent = slideUrls[currentSlide];
  }

  tabs.forEach((tab, idx) => {
    if (idx === currentSlide) {
      tab.className = 'slide-tab px-3.5 py-2 rounded-xl text-xs font-semibold transition-all border border-[#38BDF8]/50 bg-[#101829] text-white shadow-glow-blue';
    } else {
      tab.className = 'slide-tab px-3.5 py-2 rounded-xl text-xs font-semibold transition-all border border-[#1B263B] bg-[#0C1220] text-[#94A3B8] hover:text-white';
    }
  });

  dots.forEach((dot, idx) => {
    if (idx === currentSlide) {
      dot.className = 'slide-dot w-7 h-2 rounded-full bg-[#38BDF8] transition-all';
    } else {
      dot.className = 'slide-dot w-2.5 h-2 rounded-full bg-[#1B263B] hover:bg-slate-500 transition-all';
    }
  });
}

function goToSlide(index) {
  currentSlide = (index + totalSlides) % totalSlides;
  slideProgress = 0;
  document.getElementById('sliderProgressBar').style.width = '0%';
  updateSliderUI();
}

function nextSlide() {
  goToSlide(currentSlide + 1);
}

function prevSlide() {
  goToSlide(currentSlide - 1);
}

function toggleSliderAutoPlay() {
  isAutoPlaying = !isAutoPlaying;
  const btn = document.getElementById('sliderPlayPauseBtn');
  const indicator = document.getElementById('sliderPauseIndicator');
  if (isAutoPlaying) {
    btn.textContent = 'Pause';
    indicator.innerHTML = '<span class="w-1.5 h-1.5 rounded-full bg-[#34D399] animate-pulse"></span> AUTO-PLAYING (5s)';
  } else {
    btn.textContent = 'Play';
    indicator.innerHTML = '<span class="w-1.5 h-1.5 rounded-full bg-amber-400"></span> PAUSED';
  }
}

const sliderContainer = document.getElementById('screenshotSliderContainer');
sliderContainer.addEventListener('mouseenter', () => {
  isHoveringSlider = true;
});
sliderContainer.addEventListener('mouseleave', () => {
  isHoveringSlider = false;
});

setInterval(() => {
  if (isAutoPlaying && !isHoveringSlider) {
    slideProgress += (tickIntervalMs / slideDurationMs) * 100;
    if (slideProgress >= 100) {
      nextSlide();
    } else {
      document.getElementById('sliderProgressBar').style.width = `${slideProgress}%`;
    }
  }
}, tickIntervalMs);

// 4. Redirect to another product page
function selectProductForEnquiry(productOptionValue) {
  closeDropdownNow();
  window.location.href = productOptionValue;
}

// 5. Pre-select Product in Contact Form & Scroll Smoothly
function navigateToProductForEnquiry(productOptionValue) {
  closeDropdownNow();
  resetEnquiryForm();
  const selectEl = document.getElementById('productInterest');
  if (selectEl) {
    selectEl.value = productOptionValue;
  }
  const contactSection = document.getElementById('contact');
  if (contactSection) {
    contactSection.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
      document.getElementById('fullName')?.focus();
    }, 650);
  }
}

// 6. Enquiry Form Validation & Submission Handler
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

// 7. Privacy Policy Modal Controls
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