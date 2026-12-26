// service_worker.js — Prompt Guardian v2.0
// No external API calls. Handles the profile and the on/off state.

chrome.runtime.onInstalled.addListener(({ reason }) => {
  if (reason === 'install') {
    chrome.storage.local.set({ enabled: true });
    chrome.tabs.create({
      url: chrome.runtime.getURL('src/onboarding/onboarding.html')
    });
  }
});

chrome.runtime.onMessage.addListener((msg, _sender, reply) => {
  switch (msg.type) {

    case 'GET_PROFILE':
      chrome.storage.local.get(['userProfile', 'enabled'], d => {
        reply({ profile: d.userProfile || null, enabled: d.enabled !== false });
      });
      return true;

    case 'SAVE_PROFILE':
      chrome.storage.local.set({ userProfile: msg.payload }, () => reply({ ok: true }));
      return true;

    case 'SET_ENABLED':
      chrome.storage.local.set({ enabled: msg.enabled }, () => reply({ ok: true }));
      return true;
  }
});
