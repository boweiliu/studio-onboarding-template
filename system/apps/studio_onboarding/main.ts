import "./style.css";
import { connectToShell, type ShellHandshake } from "../../system/libs/workspace_ui/src/app_contract";
import { installElementContextMenu } from "../../system/libs/workspace_ui/src/context_menu";
import { createDictation, describeSpeechModelLoadError } from "../../system/libs/workspace_voice/src/dictation";
import { createReadyChime } from "../../system/libs/workspace_voice/src/readyChime";
import { getSpeechModels } from "../../system/libs/workspace_voice/src/speechModel";
import { describeHost, isDictationSupported, pageDictationOptions } from "../../system/libs/workspace_voice/src/support";

const el = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const record = el<HTMLButtonElement>("record");
const pasteVoice = el<HTMLButtonElement>("paste-voice");
const chime = createReadyChime();
let handshake: ShellHandshake | null = null;
const connection = connectToShell({
  onHandshake(received) {
    handshake = received;
    connection.location("/", document.title);
  },
});
window.addEventListener("focus", () => connection.focused());
installElementContextMenu({ connection, handshake: () => handshake });

function status(id: string, message = "") {
  const node = el(id);
  node.textContent = message;
  node.hidden = !message;
}

function reveal(control: string, panel: string, onHide?: () => void) {
  el(control).addEventListener("click", () => {
    const body = el(panel);
    const open = body.hidden;
    body.hidden = !open;
    el(control).setAttribute("aria-expanded", String(open));
    if (!open) onHide?.();
  });
}

let words: string[] = [];
let fragment = "";
let preparing = false;
let preparation = 0;
let hadMic = false;
let problem = false;
const touch = matchMedia("(pointer: coarse)").matches;
const options = pageDictationOptions(localStorage, "", location.href, touch ? "touch" : "desktop");

function showWords() {
  el("transcript").textContent = [...words, fragment].filter(Boolean).join(" ");
  el("voice-draft").hidden = !words.length && !fragment;
  pasteVoice.hidden = dictation.state !== "idle" || preparing || dictation.isHeld || !words.length;
}

function showMic() {
  const state = dictation.state;
  el("record-label").textContent = preparing ? "Cancel" : dictation.isHeld ? "Retry transcription"
    : state === "listening" ? "Stop recording" : state === "starting" ? "Cancel"
    : state === "stopping" ? "Finishing…" : "Record";
  record.disabled = state === "stopping";
  record.toggleAttribute("data-listening", state === "listening");
  showWords();
}

const dictation = createDictation(options, {
  onStateChange(state) {
    if (state === "listening") {
      hadMic = true;
      chime.play();
      status("voice-status", "Listening…");
    } else if (state === "stopping") {
      status("voice-status", "Finishing your transcript…");
    } else if (state === "idle") {
      fragment = "";
      if (!problem && !dictation.isHeld) {
        status("voice-status", hadMic && !words.length ? "I didn’t catch any words. Try recording again." : "");
      }
    }
    showMic();
  },
  onLevel() {},
  onFinalWords(final) {
    if (final.trim()) words.push(final.trim());
    fragment = "";
    showWords();
  },
  onTentativeWords(tail) {
    fragment = tail.trim();
    showWords();
  },
  onUtteranceEnd() {},
  onProblem(issue) {
    problem = issue !== null;
    status("voice-status", issue?.message);
    showMic();
  },
});

function stopVoice() {
  if (preparing) {
    ++preparation;
    preparing = false;
    status("voice-status");
    showMic();
  } else if (dictation.state === "starting") {
    void dictation.cancel();
  } else if (dictation.state === "listening") {
    void dictation.stop();
  }
}

record.addEventListener("click", async () => {
  if (preparing || dictation.state !== "idle") {
    stopVoice();
    return;
  }
  if (dictation.isHeld) {
    dictation.retryHeld();
    return;
  }
  if (!isDictationSupported(describeHost())) {
    status("voice-status", "This window can’t use the microphone.");
    return;
  }
  chime.wake();
  const request = ++preparation;
  preparing = true;
  hadMic = false;
  problem = false;
  status("voice-status", "Preparing the microphone. The first use downloads Studio’s speech model.");
  showMic();
  try {
    await getSpeechModels().request(options);
  } catch (error) {
    if (request !== preparation) return;
    preparing = false;
    status("voice-status", describeSpeechModelLoadError(error).message);
    showMic();
    return;
  }
  if (request !== preparation) return;
  preparing = false;
  status("voice-status", "Opening the microphone…");
  await dictation.start();
});

function paste(button: HTMLButtonElement, message: string, notice: string) {
  if (!message || button.disabled) return;
  if (!handshake) {
    status(notice, "Open Studio Onboarding from the Studio desktop to paste into Chat.");
    return;
  }
  button.disabled = true;
  button.classList.add("handoff");
  const animate = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.setTimeout(() => {
    connection.draftText(message);
    button.classList.remove("handoff");
    button.disabled = false;
  }, animate ? 160 : 0);
}

reveal("describe", "choices", stopVoice);
reveal("voice-choice", "voice", stopVoice);
reveal("example-choice", "example");
el<HTMLButtonElement>("paste-example").addEventListener("click", (event) => {
  paste(event.currentTarget as HTMLButtonElement, el("snippet").textContent!.trim(), "example-status");
});
pasteVoice.addEventListener("click", () => paste(pasteVoice, words.join(" "), "voice-status"));
document.addEventListener("visibilitychange", () => {
  if (document.hidden) stopVoice();
});
window.addEventListener("pagehide", () => dictation.dispose());
