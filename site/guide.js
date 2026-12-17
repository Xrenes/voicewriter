// Animated setup guide on chrome.html: a fake browser window plays each step,
// with a cursor moving to what you click. Screens are simplified drawings.
{
  const ORPHEUS = "https://console.groq.com/playground?model=canopylabs%2Forpheus-v1-english";
  const POP = (body) => `<div class="mk"><div class="mk-popup"><div class="mk-row"><span class="mk-h">VoiceWriter</span><span class="mk-dim">Idle</span></div>${body}</div></div>`;
  const GROQ = (cur, main) => `<div class="mk"><div class="mk-side"><b style="padding:4px 10px 12px;font-family:'Space Grotesk'">Groq console</b>${["Playground", "API Keys", "Usage", "Settings"].map((x) => `<span class="${x === cur ? "cur" : ""}${x === "API Keys" ? " t-keys" : ""}">${x}</span>`).join("")}</div><div class="mk-main">${main}</div></div>`;
  const EXT = (dev, extra = "") => `<div class="mk"><div class="mk-main"><div class="mk-row"><span class="mk-h">Extensions</span><span class="mk-row" style="gap:8px"><span class="mk-dim">Developer mode</span><span class="mk-toggle t-dev${dev ? " on" : ""}"></span></span></div>${dev ? `<div class="mk-row" style="justify-content:flex-start;gap:8px"><span class="mk-btn t-load">Load unpacked</span><span class="mk-btn">Pack extension</span><span class="mk-btn">Update</span></div>` : ""}<div class="mk-grid">${'<div class="mk-tile"></div>'.repeat(6)}</div></div>${extra}</div>`;

  const S = {
    dl: `<div class="mk"><div class="mk-center"><span class="mk-h" style="font-size:24px">VoiceWriter for Chrome</span><span class="mk-dim">Free · v1.6.0</span><span class="mk-btn pri t-dl">Download extension · .zip</span></div></div>`,
    ext: EXT(false),
    ext2: EXT(true),
    pin: EXT(true, `<div class="mk-menu"><span class="mk-dim" style="padding:4px 8px">Extensions</span><div class="mk-row" style="background:#2a2a2f"><span>VoiceWriter</span><span class="t-pin" style="padding:2px 6px"><svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M15 3l6 6-3 1-4 4 1 5-2 2-4-5-5 5-1-1 5-5-5-4 2-2 5 1 4-4z"/></svg></span></div><div class="mk-row"><span class="mk-dim">Manage extensions</span></div></div>`),
    gLogin: `<div class="mk"><div class="mk-center mk-card" style="width:min(70%,320px);padding:24px"><span class="mk-h">Groq console</span><span class="mk-dim">Sign in or create a free account</span><span class="mk-btn t-signin" style="width:100%">Continue with Google</span><span class="mk-btn" style="width:100%">Continue with email</span></div></div>`,
    gKeys: GROQ("API Keys", `<div class="mk-row"><span class="mk-h">API Keys</span><span class="mk-btn org t-create">Create API Key</span></div><div class="mk-card mk-dim">You don't have any API keys yet.</div>`),
    gCopy: GROQ("API Keys", `<div class="mk-row"><span class="mk-h">API Keys</span><span class="mk-btn org">Create API Key</span></div>`) .replace(/<\/div><\/div>$/, `</div><div class="mk-shade"><div class="mk-modal"><span class="mk-h">Your new API key</span><span class="mk-dim">Name: VoiceWriter</span><div class="mk-row"><span class="mk-field" style="flex:1">gsk_8fK2·····································</span><span class="mk-btn org t-copy">Copy</span></div><span class="mk-err">It is shown only once. Copy it now.</span></div></div></div>`),
    pKey: POP(`<div class="mk-card" style="display:grid;gap:8px"><b>API Keys &amp; Usage</b><span class="mk-dim">Groq API key</span><div class="mk-row"><span class="mk-field" style="flex:1">••••••••••••••••</span><span class="mk-btn pri t-save">Save</span></div><span class="mk-ok">Key saved · Test passed</span></div>`),
    micAsk: `<div class="mk"><div class="mk-center"><span class="mk-h">Allow your microphone</span><span class="mk-dim">VoiceWriter needs it once for dictation.</span><span class="mk-btn pri t-allow">Allow microphone access…</span></div></div>`,
    micPrompt: `<div class="mk"><div class="mk-center"><span class="mk-h">Allow your microphone</span><span class="mk-dim">VoiceWriter needs it once for dictation.</span></div><div class="mk-bubble"><span>VoiceWriter wants to</span><span class="mk-dim">Use your microphones</span><span class="mk-btn t-allowbtn" style="background:#8ab4f8;border-color:#8ab4f8;color:#111">Allow while visiting the site</span><span class="mk-btn">Never allow</span></div></div>`,
    pMic: POP(`<div class="mk-card" style="display:grid;gap:8px"><b>Transcription</b><div class="mk-row"><span class="mk-dim">Microphone</span><span class="mk-field">System default ▾</span></div><div class="mk-row"><span class="mk-dim">Microphone access</span><span class="mk-err">Blocked</span></div><span class="mk-btn pri t-micallow">Allow microphone</span></div>`),
    pErr: POP(`<div class="mk-card" style="display:grid;gap:8px"><div class="mk-row"><b>Read aloud</b><span class="mk-field">Voice ▾</span></div><div class="mk-field" style="height:44px">Hello there…</div><span class="mk-err t-err">Groq speech 400: The model 'canopylabs/orpheus-v1-english' requires terms acceptance</span></div>`),
    gPlay: GROQ("Playground", `<div class="mk-row"><span class="mk-h">Playground</span><span class="mk-field">orpheus-v1-english ▾</span></div><div class="mk-card" style="display:grid;gap:8px"><div class="mk-line" style="width:80%"></div><div class="mk-line" style="width:60%"></div></div>`),
    gTerms: GROQ("Playground", `<div class="mk-row"><span class="mk-h">Playground</span><span class="mk-field">orpheus-v1-english ▾</span></div>`).replace(/<\/div><\/div>$/, `</div><div class="mk-shade"><div class="mk-modal"><span class="mk-h">Model terms</span><span class="mk-dim">This model needs its terms accepted once for your organization.</span><div class="mk-line"></div><div class="mk-line" style="width:70%"></div><div class="mk-row" style="justify-content:flex-end"><span class="mk-btn">Cancel</span><span class="mk-btn org t-accept">Accept</span></div></div></div></div>`),
    pVoice: POP(`<div class="mk-card" style="display:grid;gap:8px"><div class="mk-row"><b>Read aloud</b><span class="mk-field">Autumn ▾</span></div><div class="mk-field" style="height:44px">Hello there, this is VoiceWriter.</div><div class="mk-row"><span class="mk-btn">Use selection</span><span class="mk-btn pri t-read">▶ Read aloud</span></div></div>`),
    page: `<div class="mk"><div class="mk-main" style="padding:28px 36px"><span class="mk-h">Weekly update</span><p style="margin:0;color:#bdbdc3">The new release went out on Monday. <span class="mk-sel t-sel">Customers can now dictate into any field and hear any selection read aloud.</span> Next week we focus on onboarding.</p><div class="mk-line" style="width:90%"></div><div class="mk-line" style="width:75%"></div></div><span class="mk-toast"><i></i>Speaking… Ctrl+Alt+C to stop</span></div>`,
  };

  const FLOWS = [
    { name: "Install", steps: [
      { t: "Download the zip", d: "Click <b>Download extension</b> at the bottom of this page, then unzip it into a folder you'll keep.", u: "xrenes.github.io/voicewriter/chrome", s: "dl", g: ".t-dl" },
      { t: "Open the extensions page", d: "Type <b>chrome://extensions</b> into the address bar and press Enter.", u: "chrome://extensions", s: "ext", type: 1 },
      { t: "Turn on Developer mode", d: "The switch is in the top-right corner of the page.", u: "chrome://extensions", s: "ext", g: ".t-dev" },
      { t: "Click Load unpacked", d: "Choose the folder you unzipped. VoiceWriter appears in the list.", u: "chrome://extensions", s: "ext2", g: ".t-load" },
      { t: "Pin it to the toolbar", d: "Click the puzzle icon next to the address bar, then the pin beside VoiceWriter.", u: "chrome://extensions", s: "pin", g: ".t-pin" },
    ]},
    { name: "Groq API key", steps: [
      { t: "Sign in to Groq", d: 'Open <a href="https://console.groq.com/keys" target="_blank" rel="noopener">console.groq.com</a> and sign up. It\'s free, no card needed.', u: "console.groq.com", s: "gLogin", g: ".t-signin", type: 1 },
      { t: "Open API Keys", d: "In the menu on the left, click <b>API Keys</b>.", u: "console.groq.com/keys", s: "gKeys", g: ".t-keys" },
      { t: "Create an API key", d: "Click <b>Create API Key</b> and give it any name, like VoiceWriter.", u: "console.groq.com/keys", s: "gKeys", g: ".t-create" },
      { t: "Copy the key", d: "It starts with <b>gsk_</b> and is shown only once, so copy it right away.", u: "console.groq.com/keys", s: "gCopy", g: ".t-copy" },
      { t: "Paste it into VoiceWriter", d: "Click the VoiceWriter icon → <b>API Keys &amp; Usage</b> → Add key. Paste, <b>Save</b>, then <b>Test</b>.", u: "VoiceWriter", s: "pKey", g: ".t-save" },
    ]},
    { name: "Microphone", steps: [
      { t: "Hold Alt+C once", d: "The first time, VoiceWriter opens a tab asking for your microphone. Click <b>Allow microphone access</b>.", u: "VoiceWriter · microphone", s: "micAsk", g: ".t-allow" },
      { t: "Click Allow in Chrome", d: "Chrome asks only once. After that, dictation works on every site.", u: "VoiceWriter · microphone", s: "micPrompt", g: ".t-allowbtn" },
      { t: "Blocked it by mistake?", d: "Open the popup → <b>Transcription</b> → <b>Allow microphone</b>. You can pick a different mic there too.", u: "VoiceWriter", s: "pMic", g: ".t-micallow" },
    ]},
    { name: "Turn on Read aloud", steps: [
      { t: "Why it fails the first time", d: "Groq asks you to accept the terms of its voice model once. Until then Read aloud shows <b>requires terms acceptance</b>.", u: "VoiceWriter", s: "pErr", g: ".t-err" },
      { t: "Open the voice model page", d: `Signed in to the same Groq account, open <a href="${ORPHEUS}" target="_blank" rel="noopener">the Orpheus voice playground</a>.`, u: "console.groq.com/playground?model=canopylabs/orpheus-v1-english", s: "gPlay", type: 1 },
      { t: "Accept the terms", d: "Click <b>Accept</b>. No button? Your account isn't the owner; ask your Groq organization's owner or admin to accept once for everyone.", u: "console.groq.com/playground?model=canopylabs/orpheus-v1-english", s: "gTerms", g: ".t-accept" },
      { t: "Pick a voice and test", d: "In the popup's <b>Read aloud</b> card, choose a voice and click <b>Read aloud</b>. You should hear it right away.", u: "VoiceWriter", s: "pVoice", g: ".t-read" },
      { t: "Use it on any page", d: "Select text and press <b>Ctrl+Alt+C</b>. A note shows while it speaks; press again to stop.", u: "any website", s: "page", g: ".t-sel" },
    ]},
  ];

  const root = document.getElementById("guide");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const DUR = 5200;
  const $ = (s) => root.querySelector(s);
  const tabs = $(".g-tabs"), list = $(".g-steps"), screen = $(".g-screen"), url = $(".g-url"), cursor = $(".g-cursor"), playBtn = $("#gPlay");
  let flow = 0, step = 0, timer = 0, typing = 0, playing = !reduce;

  tabs.innerHTML = FLOWS.map((f, i) => `<button class="g-tab" role="tab" id="gt${i}" aria-selected="false"><b>${i + 1}</b>${f.name}</button>`).join("");
  root.style.setProperty("--g-dur", DUR + "ms");

  function setUrl(text, animate) {
    clearInterval(typing);
    url.classList.toggle("no-caret", !animate);
    const span = url.firstChild;
    if (!animate) { span.textContent = text; return; }
    let i = 0; span.textContent = "";
    typing = setInterval(() => { span.textContent = text.slice(0, ++i); if (i >= text.length) clearInterval(typing); }, 40);
  }

  function moveCursor(target) {
    const box = screen.getBoundingClientRect();
    let x = box.width * 0.5, y = box.height * 0.9;
    if (target) {
      const r = target.getBoundingClientRect();
      x = r.left - box.left + r.width / 2; y = r.top - box.top + r.height / 2;
    } else { const r = url.getBoundingClientRect(); x = r.left - box.left + 60; y = -10; }
    cursor.style.transform = `translate(${x}px, ${y}px)`;
    if (target) setTimeout(() => { cursor.classList.remove("click"); void cursor.offsetWidth; cursor.classList.add("click"); target.classList.add("hit"); }, reduce ? 0 : 1150);
  }

  function render() {
    const f = FLOWS[flow], st = f.steps[step];
    tabs.querySelectorAll(".g-tab").forEach((b, i) => b.setAttribute("aria-selected", String(i === flow)));
    list.innerHTML = f.steps.map((x, i) => `<li><button class="g-step${i === step ? " on" : ""}${i < step ? " done" : ""}" data-i="${i}"><span class="n">${i + 1}</span><span><h4>${x.t}</h4><p>${x.d}</p></span><span class="bar"><i></i></span></button></li>`).join("");
    const old = screen.querySelector(".g-scene"); if (old) old.remove();
    const scene = document.createElement("div"); scene.className = "g-scene"; scene.innerHTML = S[st.s];
    screen.prepend(scene);
    setUrl(st.u, !!st.type && !reduce);
    requestAnimationFrame(() => moveCursor(st.g ? scene.querySelector(st.g) : null));
    $(".g-caption").textContent = `Step ${step + 1} of ${f.steps.length} · ${f.name}`;
    schedule();
  }

  function schedule() {
    clearTimeout(timer);
    root.classList.toggle("playing", playing);
    playBtn.textContent = playing ? "❚❚ Pause" : "▶ Play";
    playBtn.setAttribute("aria-label", playing ? "Pause the walkthrough" : "Play the walkthrough");
    if (playing) timer = setTimeout(() => go(1, true), DUR);
  }

  function go(d, auto) {
    const n = FLOWS[flow].steps.length;
    if (step + d >= n) {
      if (auto && flow < FLOWS.length - 1) { flow++; step = 0; }
      else if (auto) { playing = false; }
      else return;
    } else if (step + d < 0) return;
    else step += d;
    render();
  }

  tabs.addEventListener("click", (e) => { const b = e.target.closest(".g-tab"); if (!b) return; flow = +b.id.slice(2); step = 0; render(); });
  list.addEventListener("click", (e) => { if (e.target.closest("a")) return; const b = e.target.closest(".g-step"); if (!b) return; step = +b.dataset.i; render(); });
  $("#gPrev").addEventListener("click", () => go(-1));
  $("#gNext").addEventListener("click", () => go(1));
  playBtn.addEventListener("click", () => { playing = !playing; schedule(); });
  root.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { go(1); e.preventDefault(); }
    if (e.key === "ArrowLeft") { go(-1); e.preventDefault(); }
  });
  new ResizeObserver(() => { const st = FLOWS[flow].steps[step]; const t = st.g && screen.querySelector(".g-scene " + st.g); moveCursor(t || null); }).observe(screen);

  // Start playing only once the guide scrolls into view.
  if (playing) { playing = false; new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { playing = true; schedule(); o.disconnect(); } }, { threshold: 0.35 }).observe(root); }
  render();
}
