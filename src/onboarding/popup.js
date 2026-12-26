// popup.js — Prompt Guardian v2.0

document.addEventListener('DOMContentLoaded', () => {

  chrome.storage.local.get(['userProfile', 'enabled'], (data) => {
    const profile = data.userProfile;
    const enabled = data.enabled !== false;

    // Toggle state
    const toggle = document.getElementById('enabled-toggle');
    const status = document.getElementById('toggle-status');
    const banner = document.getElementById('paused-banner');
    toggle.checked = enabled;
    status.textContent = enabled ? 'On' : 'Off';
    if (!enabled) banner.style.display = 'block';

    renderProfile(profile);
  });

  // ── Toggle ────────────────────────────────────────────────────────
  document.getElementById('enabled-toggle').addEventListener('change', (e) => {
    const enabled = e.target.checked;
    document.getElementById('toggle-status').textContent = enabled ? 'On' : 'Off';
    document.getElementById('paused-banner').style.display = enabled ? 'none' : 'block';
    chrome.storage.local.set({ enabled });
    chrome.tabs.query({
      url: ['https://chatgpt.com/*', 'https://chat.openai.com/*', 'https://claude.ai/*']
    }, (tabs) => {
      tabs.forEach(tab => {
        chrome.tabs.sendMessage(tab.id, { type: 'ENABLED_CHANGED', enabled }).catch(() => {});
      });
    });
  });

  // ── Open onboarding ───────────────────────────────────────────────
  document.getElementById('btn-profile').addEventListener('click', () => {
    chrome.tabs.create({ url: chrome.runtime.getURL('src/onboarding/onboarding.html') });
  });

  // ── Profile renderer ──────────────────────────────────────────────
  function renderProfile(profile) {
    const el = document.getElementById('profile-area');
    if (!profile?.major) {
      el.innerHTML = `<div class="no-profile">No profile — <a id="setup-link">set up now</a></div>`;
      document.getElementById('setup-link')?.addEventListener('click', () => {
        chrome.tabs.create({ url: chrome.runtime.getURL('src/onboarding/onboarding.html') });
      });
      return;
    }

    const rows = [
      profile.college  ? ['College', profile.college]  : null,
      profile.major    ? ['Major',   profile.major]    : null,
      profile.careerGoal ? ['Goal', profile.careerGoal] : null,
    ].filter(Boolean);

    el.innerHTML = rows.map(([k, v]) => `
      <div class="profile-row">
        <span class="pr-k">${k}</span>
        <span class="pr-v" title="${esc(v)}">${esc(v)}</span>
      </div>`
    ).join('');
  }

  function esc(s) {
    return String(s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }
});
