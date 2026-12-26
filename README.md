![Prompt Guardian shows how much of your thinking you are handing to an AI](docs/header.png)

# Prompt Guardian

A Chrome extension that measures, as you type, how much of the thinking a prompt hands to ChatGPT or Claude, and suggests a version that keeps you doing the work. It judges the prompt inside the browser, so nothing you write is sent anywhere else.

![The panel reacting to "Write my essay for me"](docs/panel.png)

<sub>The panel rendered on a local test page.</sub>

## What the panel shows

| | |
|---|---|
| **Cognitive impact** | A score for how much the prompt outsources, drawn as a brain that drains as the score rises |
| **Safety** | Flags crisis, medical, personal-data, legal and honor-code prompts, and points to the right campus office |
| **Environmental cost** | A rough estimate of energy, water and CO₂ for that type of request |
| **Smarter prompt** | A rewrite that asks for guidance instead of a finished answer, one click to use |
| **Before you send** | One question that checks whether you understand the topic |

## How it works

Everything runs in the page. There are no API calls, no server and no tracking, so a prompt never leaves the browser until you send it yourself.

```
keystroke ──► 320 ms debounce ──► analyzer.js ──► panel.js
                                  weighted rules    redraws the panel
```

The first version sent each prompt to a language model for review. That needed an API key, added a delay, and shared the student's text with another service, which is an odd thing for a tool about using AI less. Version 2 replaced the model with rules that run on every pause in typing.

**Scoring.** Each pattern carries a weight. "For me" and "the whole" push the score up. "Explain", "my attempt" and "what am I missing" pull it down. Length and question marks adjust it slightly, and the result is clamped between 0 and 1.

**Surviving page changes.** ChatGPT and Claude rebuild their input box as you navigate, so a `MutationObserver` finds the new one and attaches again.

## Limits

- The rules read wording, not intent. An unusual phrasing can be scored wrongly.
- The environmental figures are fixed estimates per type of request, not measurements.
- The campus links are for the University of Notre Dame.

## Install

1. Clone this repository.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and choose this folder.

## Test

```bash
node --test
```

## Layout

```
manifest.json                  Manifest V3
src/content/analyzer.js        scoring, safety, rewrites
src/content/panel.js           the live panel
src/background/                profile and on/off state
src/onboarding/                first-run page and toolbar popup
tests/                         analyzer tests
```
