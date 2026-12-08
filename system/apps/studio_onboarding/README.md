# Studio Onboarding

Start with a messy idea. Record it in your own words or try an example, then put the text into Studio Chat as an editable draft. The app never sends the draft.

## Setup

1. Start a Studio workspace with the built-in Chat app and workspace voice libraries. Put this app's source in `.external_worktrees/studio-onboarding/` from that workspace's root.
2. Install the stock workspace dependencies if they aren't already present. The frontend build uses the workspace's Vite, UI, and voice libraries. The server uses Flask from the workspace's Python environment.
3. Copy `workspace/studio-onboarding.conf` into `system/supervisord.conf.d/`. Run `supervisorctl reread` followed by `supervisorctl update studio-onboarding`.
4. Open **Studio Onboarding** from the Studio launcher. Click through the example to confirm that **Paste into Chat** fills the composer. Try **Record** and grant microphone access when prompted. The first recording downloads the speech model from Hugging Face without an account or API key.

## How it works

`index.html` and `style.css` define the two branches. `main.ts` uses Studio's local speech recognition and shell draft message. `runner.py` serves the built page and binds to loopback port 8554. `workspace/start.sh` builds the page if its assets are missing and registers it with Studio.

Speech is processed on the user's device. The app does not upload or store recordings, and the transcript stays in the page until the user chooses to paste it into Chat. The example does not connect to any of the services it mentions.

## Operations and checks

- Run `curl -fsS http://127.0.0.1:8554/health` while the app window is open. The window wakes the service if it has stopped while idle.
- For a frontend change, run `system/node_modules/.bin/vite build --config .external_worktrees/studio-onboarding/vite.config.ts` from the workspace root and refresh the app.
- If the app doesn't load, check the Studio Onboarding stdout and stderr logs under `/var/log/supervisor/`. If Record fails, check browser microphone permission and whether the browser can download the speech model.
- The initial browser check exercised both branches and checked the exact example draft text against a local shell stub. A separate microphone check used synthetic speech to confirm a checklist request became a transcript. Neither check sent a chat message. The microphone check uses Playwright assertions rather than evaluating JavaScript strings in the page, which the app's security policy blocks.

## Changes

- v1 adds the two onboarding paths, on-device dictation, and the unsent handoff to Studio Chat.

Written with OpenAI Codex.
