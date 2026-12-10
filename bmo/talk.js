// Talk to BMO inside the page. Mic -> Ogg-Opus (opus-recorder worker) -> websocket -> BMO -> Ogg-Opus -> speaker.
// Protocol (Kyutai/Moshi): server sends 0x00 when ready; 0x01 + Opus audio both ways; 0x02 + text from BMO.
// One caller at a time: a second caller is closed with reason "busy"; a guest call is closed with "time" at the cap.
(() => {
  const DOORS = ["wss://chad.tail874af4.ts.net/api/chat"];
  const base = document.currentScript.src.replace(/[^/]+$/, "");
  const $ = id => document.getElementById(id);
  const root = $("bmotalk"), btn = $("bmobtn"), status = $("bmostatus"), said = $("bmosaid"), room = root.closest(".bmo");
  let ctx, ws, enc, dec, mic, tap, sink, playAt = 0, live = false, quiet, stats;

  const show = (state, msg) => { root.dataset.state = state; status.textContent = msg; btn.textContent = live ? "Hang up" : "Talk to BMO"; };

  function connect(url) {              // resolves {ws} once BMO sends its ready byte, or {why} if this door is shut
    return new Promise(done => {
      let s, ready = false;
      try { s = new WebSocket(url); } catch (e) { return done({ why: "asleep" }); }
      s.binaryType = "arraybuffer";
      const t = setTimeout(() => { if (!ready) { s.close(); done({ why: "asleep" }); } }, 9000);
      s.onmessage = e => { const b = new Uint8Array(e.data); if (!ready && b[0] === 0) { ready = true; clearTimeout(t); done({ ws: s }); } };
      s.onclose = e => { if (!ready) { clearTimeout(t); done({ why: e.reason === "busy" ? "busy" : "asleep" }); } };
      s.onerror = () => {};
    });
  }

  function play(pcm) {                 // decoded audio at the context's rate; schedule back to back with a small lead
    if (stats) { stats.samples += pcm.length; return; }
    const buf = ctx.createBuffer(1, pcm.length, ctx.sampleRate);
    buf.copyToChannel(pcm, 0);
    const src = ctx.createBufferSource(); src.buffer = buf; src.connect(ctx.destination);
    const now = ctx.currentTime;
    if (playAt < now + 0.04 || playAt > now + 0.8) playAt = now + 0.08;   // first frame, a gap, or too far behind
    src.start(playAt); playAt += buf.duration;
    let sum = 0; for (let i = 0; i < pcm.length; i += 8) sum += pcm[i] * pcm[i];
    if (Math.sqrt(sum / (pcm.length / 8)) > 0.02) { room.dataset.talking = "1"; clearTimeout(quiet); quiet = setTimeout(() => { delete room.dataset.talking; }, 260); }
  }

  function wire(sock, feed) {          // feed: optional Float32Array at ctx.sampleRate, sent in place of the mic (self-test)
    ws = sock;
    const frame = Math.round(960 * ctx.sampleRate / 24000);
    dec = new Worker(base + "decoderWorker.min.js");
    dec.onmessage = e => { if (e.data && e.data[0]) play(e.data[0]); };
    dec.postMessage({ command: "init", bufferLength: frame, decoderSampleRate: 24000, outputBufferSampleRate: ctx.sampleRate, resampleQuality: 0 });
    enc = new Worker(base + "encoderWorker.min.js");
    enc.onmessage = e => {
      const m = e.data;
      if (m && m.message === "page" && ws && ws.readyState === 1) { const out = new Uint8Array(m.page.length + 1); out[0] = 1; out.set(m.page, 1); ws.send(out); if (stats) stats.sent++; }
    };
    enc.postMessage({ command: "init", originalSampleRate: ctx.sampleRate, encoderSampleRate: 24000, encoderFrameSize: 20, maxFramesPerPage: 2,
      numberOfChannels: 1, resampleQuality: 3, encoderComplexity: 0, encoderApplication: 2049, streamPages: true, bufferLength: frame });
    enc.postMessage({ command: "getHeaderPages" });

    let text = "";
    ws.onmessage = e => {
      const b = new Uint8Array(e.data);
      if (b[0] === 1) { const pages = b.slice(1); dec.postMessage({ command: "decode", pages }, [pages.buffer]); if (stats) stats.got++; }
      else if (b[0] === 2) { text = (text + new TextDecoder().decode(b.subarray(1))).slice(-220); said.textContent = text.replace(/^\S*\s/, text.length >= 220 ? "… " : "$&"); if (stats) stats.text += new TextDecoder().decode(b.subarray(1)); }
    };
    ws.onclose = e => {
      if (!live) return;
      stop(e.reason === "time" ? "That was a full call. Press the button to talk again." : "BMO hung up. Press the button to talk again.");
    };

    let hold = new Float32Array(0);
    const push = chunk => {            // the encoder wants blocks of exactly one 40 ms page worth of samples
      const all = new Float32Array(hold.length + chunk.length); all.set(hold); all.set(chunk, hold.length);
      let i = 0; for (; i + frame <= all.length; i += frame) enc.postMessage({ command: "encode", buffers: [all.slice(i, i + frame)] });
      hold = all.slice(i);
    };
    if (feed) {
      let at = 0; const step = Math.round(ctx.sampleRate * 0.04);
      tap = setInterval(() => { push(at < feed.length ? feed.subarray(at, at + step) : new Float32Array(step)); at += step; }, 40);
    } else {
      const src = ctx.createMediaStreamSource(mic);
      tap = ctx.createScriptProcessor(2048, 1, 1);
      tap.onaudioprocess = e => push(e.inputBuffer.getChannelData(0));
      sink = ctx.createGain(); sink.gain.value = 0;                      // keeps the tap running without echoing the mic
      src.connect(tap); tap.connect(sink); sink.connect(ctx.destination);
    }
  }

  function stop(msg) {
    live = false;
    if (typeof tap === "number") clearInterval(tap); else if (tap) { tap.onaudioprocess = null; try { tap.disconnect(); } catch (e) {} }
    tap = null;
    if (mic) mic.getTracks().forEach(t => t.stop()); mic = null;
    if (ws) { ws.onclose = null; try { ws.close(); } catch (e) {} } ws = null;
    if (enc) enc.terminate(); if (dec) dec.terminate(); enc = dec = null;
    if (ctx) ctx.close().catch(() => {}); ctx = null; playAt = 0;
    delete room.dataset.talking;
    show("idle", msg || "Press the button and allow the microphone. Headphones work best.");
  }

  async function start(feed) {
    live = true; said.textContent = "";
    show("busy", feed ? "Self-test…" : "Asking for your microphone…");
    if (!feed && !(navigator.mediaDevices && navigator.mediaDevices.getUserMedia)) {
      return stop(location.protocol === "http:" ? "Talking needs the secure address. Open https://" + location.host + " and try again." : "This browser will not share a microphone with the page.");
    }
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      if (!feed) {
        await ctx.resume();
        mic = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
      }
    } catch (e) { return stop("BMO needs your microphone to hear you. Allow it in the browser, then press the button again."); }
    if (!live) return;
    show("busy", "Calling BMO…");
    let busy = false;
    for (const url of DOORS) {
      const r = await connect(url);
      if (!live) { if (r.ws) r.ws.close(); return; }
      if (r.ws) { wire(r.ws, feed); return show("live", "BMO is listening. Just talk."); }
      busy = busy || r.why === "busy";
    }
    stop(busy ? "BMO is talking to someone right now. Try again in a minute." : "BMO isn’t on right now. It runs on my own computer, and I don’t always have it on. Try again another time.");
  }

  btn.onclick = () => (live ? stop() : start());
  // Self-test without a microphone: BMOTalk.test(pcm at 24 kHz or any rate, seconds) -> counts of what went out and came back.
  window.BMOTalk = { test: async (pcm, seconds = 10) => { stats = { sent: 0, got: 0, samples: 0, text: "" }; await start(pcm);
      const state = root.dataset.state, rate = ctx ? ctx.sampleRate : 0; await new Promise(r => setTimeout(r, seconds * 1000));
      const out = Object.assign({ state, rate, status: status.textContent }, stats); stop(); stats = null; return out; } };
})();
