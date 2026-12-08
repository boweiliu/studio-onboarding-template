---
title: "Studio Onboarding"
description: "Turn a rough idea into an editable Studio Chat draft."
thumbnail: "template.svg"
version: v1
format: v2
---

# Studio Onboarding

This file is the manifest for the **Studio Onboarding** template (slug:
`studio-onboarding`). It is the one document a future agent reads to understand,
present, and adapt this template. If you are an agent in a workspace that was
created from this template, this file is your script: read all of it, then
follow "How to adapt it" below.

## What it is

Turn a rough idea into an editable Studio Chat draft.

The app asks one question and offers two paths: talk through a rough idea or try a saved example. Both create an unsent draft when the user chooses **Paste into Chat**.

## How it works

The snapshot includes these paths (each is a repo-root-relative path copied
from the original agent onto a clean default-workspace-template base):

- `system/apps/studio_onboarding`
- `system/supervisord.conf.d/studio-onboarding.conf`

The app bundle includes the screen and its local voice integration. A supervisord drop-in starts it on loopback port 8554 and registers it with Studio. The service builds the frontend when its assets are absent.

## Recipe

This template is version `v1`. It is not a fork of the
workspace it came from -- it is DERIVED from it by a recipe: include these
paths, leave these out, apply these published-version rules. An update re-runs
the recipe against the current workspace and publishes the result as the next
version, so anything excluded stays excluded even though it still exists in the
source workspace.

The recipe is machine-read, so it lives in the sibling
[`template.toml`](template.toml) -- its `[recipe]` table -- along with
the structured requirements and the environment this template needs
installed. That file is authoritative for all of it; this one holds the prose.

## Requirements

Everything the adopting agent must deal with before this template is really
theirs. Two kinds of entry, handled at different times:

- **Activation** -- what must be SET UP before anything runs, in the
  machine-readable `requires_` forms below. The adopting agent acts on these
  ITSELF, first, before asking anything.
- **Adaptation** -- what must be DECIDED or REWIRED, in prose. Worked through
  interactively with the user, after activation.


No requirements -- runs as published, with no external permissions or secrets. The browser asks for microphone access if the user records. Dictation downloads a public speech model on first use and processes audio on the device.

## Environment

What this template needs INSTALLED, beyond what the template already has.
Declared in `template.toml`'s `[environment]` table; an adopting agent
converges it at ITS OWN pinned apt snapshot timestamp, so package versions come
out consistent with the rest of that agent's environment rather than frozen to
whatever this publisher happened to have.

Nothing extra -- runs on the stock workspace environment.

## How to adapt it

1. The bundled app starts from `system/apps/studio_onboarding/`. For ongoing development, move that folder to `.external_worktrees/studio-onboarding/`.
2. Initialize fresh history in the moved folder with `git init -b main`. Save only the app source and notes as the first commit. Do not copy the template's history.
3. If you want a remote, create an empty private GitHub repository and push the new app history to it.
4. Keep the workspace's existing `system/supervisord.conf.d/studio-onboarding.conf`. It prefers the external copy and registers its manifest automatically. Apply the change with `supervisorctl reread` and `supervisorctl update studio-onboarding`, then restart the app through Studio if it is already running.
5. Save the removal of the bundled app from the workspace history. Keep only the workspace service configuration here.
6. Check that the bundled folder is gone, the app's own history starts with its source, and **Studio Onboarding** still opens and puts the example into Chat as a draft.

## Publication history

This template's changelog: what each published version changed. The PUBLISHER
appends one entry per version (newest last); earlier entries are never rewritten.
This is distinct from "Adaptation history" below, which is the ADOPTERS' log.

### v1 (2026-12-07) -- First publication of the example and voice paths into Studio Chat.

## Adaptation history

Each agent that adapts this template appends one dated entry below. Earlier
entries are never rewritten.
