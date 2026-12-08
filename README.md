<p align="center">
  <img alt="Studio Onboarding" src="template.svg" width="480">
</p>

# Studio Onboarding

<p align="center">
  <a href="https://studio.imbue.com/open?git_url=https://github.com/boweiliu/studio-onboarding-template"><img alt="Open in Imbue Studio" height="64" src="https://img.shields.io/badge/Open%20in%20Imbue%20Studio-D8D1C0?style=for-the-badge"></a>
</p>

Didn't work? Create a Studio workspace and paste this to your agent:
` /use-template https://github.com/boweiliu/studio-onboarding-template`

## Why you care

Turn a rough idea into an editable Studio Chat draft.

If you can describe what's scattered or overwhelming, you already have a place to start. Say it out loud or try an example, then hand it to Chat.

## How to use it

1. Open **Studio Onboarding** and click **Describe what you want to make**.
2. Record an idea or pick **Here’s an example**.
3. Choose **Paste into Chat** to review and send the draft when you're ready.

## Ideas for making it yours

- Swap in an example that fits the people you're onboarding.
- Change the question that gets people talking.
- Try the same handoff from an app your team already uses.

## What this is

This repository is a published **Imbue Studio template**: a clean, bootable
snapshot of what an agent built, ready to adapt into your own. It is NOT the
generic workspace template -- it is this specific project.

[`template.md`](template.md) is the full manifest -- what it is, how it
works, what it needs to run, and what to adapt -- with the
machine-readable half (recipe, requirements, and the environment it needs
installed) in [`template.toml`](template.toml).

## Setup after adopting

1. The bundled app starts from `system/apps/studio_onboarding/`. For ongoing development, move that folder to `.external_worktrees/studio-onboarding/`.
2. Initialize fresh history in the moved folder with `git init -b main`. Save only the app source and notes as the first commit. Do not copy the template's history.
3. If you want a remote, create an empty private GitHub repository and push the new app history to it.
4. Keep the workspace's existing `system/supervisord.conf.d/studio-onboarding.conf`. It prefers the external copy and registers its manifest automatically. Apply the change with `supervisorctl reread` and `supervisorctl update studio-onboarding`, then restart the app through Studio if it is already running.
5. Save the removal of the bundled app from the workspace history. Keep only the workspace service configuration here.
6. Check that the bundled folder is gone, the app's own history starts with its source, and **Studio Onboarding** still opens and puts the example into Chat as a draft.

The onboarding app is [MIT licensed](system/apps/studio_onboarding/LICENSE).

Written with OpenAI Codex.
