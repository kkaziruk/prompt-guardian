// onboarding.js — Prompt Guardian v2.0

document.addEventListener('DOMContentLoaded', () => {
  const step1 = document.getElementById('step-1');
  const successScreen = document.getElementById('success-screen');
  const progress = document.getElementById('progress');

  // Pre-fill from existing storage
  chrome.storage.local.get('userProfile', (data) => {
    if (data.userProfile) {
      const p = data.userProfile;
      if (p.college) document.getElementById('college-select').value = p.college;
      if (p.major) document.getElementById('major-input').value = p.major;
      if (p.careerGoal) document.getElementById('career-goal').value = p.careerGoal;
      if (p.interests) document.getElementById('interests').value = p.interests;
    }
  });

  // ── Save profile ────────────────────────────────────────────────
  document.getElementById('btn-next-1')?.addEventListener('click', () => {
    const college = document.getElementById('college-select').value;
    const major   = document.getElementById('major-input').value.trim();
    const errEl   = document.getElementById('step1-error');

    if (!college || !major) {
      errEl.style.display = 'block';
      return;
    }
    errEl.style.display = 'none';

    const profile = {
      college,
      major,
      careerGoal: document.getElementById('career-goal').value.trim(),
      interests:  document.getElementById('interests').value.trim(),
    };

    chrome.storage.local.set({ userProfile: profile }, () => {
      step1.classList.remove('active');
      successScreen.style.display = 'block';
      progress.style.width = '100%';
    });
  });

  // ── Done → open ChatGPT ──────────────────────────────────────────
  document.getElementById('btn-done')?.addEventListener('click', () => {
    chrome.tabs.create({ url: 'https://chatgpt.com' });
    window.close();
  });
});
