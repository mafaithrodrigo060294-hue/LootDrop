/* ================= LOOTDROP :: sounds =================
   EDIT THIS FILE to change music, volumes or sound files.
   Every sound is optional. A missing file plays a small synth blip instead. */

const SOUND_CONFIG = {
  /* the lobby track. Drop your own mp3 at this path. */
  music: {
    src: 'assets/audio/lobby.mp3',
    volume: 0.010,
    loop: true
  },
  /* 0 = silent, 1 = normal */
  masterVolume: 1,
  /* one entry per sound. src is optional, fallback is a synth tone. */
  sfx: {
    hover:      { src:'assets/audio/sfx/hover.mp3',      volume:0.16, fallback:{ wave:'sine',     freq:760, dur:0.045, gain:0.06 } },
    click:      { src:'assets/audio/sfx/click.mp3',      volume:0.35, fallback:{ wave:'triangle', freq:420, dur:0.07,  gain:0.14 } },
    add:        { src:'assets/audio/sfx/add.mp3',        volume:0.45, fallback:{ wave:'sine',     freq:880, dur:0.1,   gain:0.16, slide:1320 } },
    remove:     { src:'assets/audio/sfx/remove.mp3',     volume:0.35, fallback:{ wave:'sawtooth', freq:420, dur:0.09,  gain:0.09, slide:240 } },
    confirm:    { src:'assets/audio/sfx/confirm.mp3',    volume:0.6,  fallback:{ wave:'sine',     freq:660, dur:0.28,  gain:0.2, chord:[990, 1320] } },
    success:    { src:'assets/audio/sfx/success.mp3',    volume:0.6,  fallback:{ wave:'sine',     freq:520, dur:0.42,  gain:0.18, chord:[780, 1040, 1560] } },
    error:      { src:'assets/audio/sfx/error.mp3',      volume:0.45, fallback:{ wave:'square',   freq:200, dur:0.18,  gain:0.1,  slide:140 } },
    chat:       { src:'assets/audio/sfx/chat.mp3',       volume:0.3,  fallback:{ wave:'sine',     freq:1180, dur:0.06,  gain:0.08 } },
    scan:       { src:'assets/audio/sfx/scan.mp3',       volume:0.4,  fallback:{ wave:'triangle', freq:960, dur:0.16,  gain:0.1,  slide:1440 } },
    open:       { src:'assets/audio/sfx/open.mp3',       volume:0.3,  fallback:{ wave:'sine',     freq:540, dur:0.12,  gain:0.1,  slide:820 } }
  }
};

const Sound = (function(){
  const KEY_ON = 'ld_sound_on';
  const KEY_TIME = 'ld_music_time';
  let enabled = localStorage.getItem(KEY_ON) !== 'off';
  let audio = null;
  let ctx = null;
  let started = false;
  let lastHover = 0;

  function audioCtx(){
    if(!ctx){
      const AC = window.AudioContext || window.webkitAudioContext;
      if(!AC) return null;
      ctx = new AC();
    }
    if(ctx.state === 'suspended') ctx.resume().catch(()=>{});
    return ctx;
  }

  function synth(name, cfg){
    if(!enabled) return;
    const c = audioCtx();
    if(!c || !cfg || !cfg.fallback) return;
    const f = cfg.fallback;
    const now = c.currentTime;
    const g = c.createGain();
    g.gain.value = 0;
    g.connect(c.destination);
    const vol = (cfg.volume || .3) * SOUND_CONFIG.masterVolume * f.gain;
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(vol, now + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, now + f.dur);

    const freqs = [f.freq].concat(f.chord || []);
    freqs.forEach((fr, i) => {
      const o = c.createOscillator();
      o.type = f.wave || 'sine';
      o.frequency.setValueAtTime(fr, now);
      if(f.slide) o.frequency.exponentialRampToValueAtTime(f.slide, now + f.dur);
      o.connect(g);
      o.start(now + i * 0.02);
      o.stop(now + f.dur + 0.05);
    });
  }

  let musicEl = null;
  function music(){
    if(musicEl) return musicEl;
    musicEl = new Audio();
    musicEl.src = SOUND_CONFIG.music.src;
    musicEl.loop = SOUND_CONFIG.music.loop;
    musicEl.volume = 0;
    musicEl.preload = 'auto';
    musicEl.addEventListener('timeupdate', () => {
      if(musicEl && !musicEl.paused) sessionStorage.setItem(KEY_TIME, String(musicEl.currentTime || 0));
    });
    window.addEventListener('pagehide', () => {
      if(musicEl) sessionStorage.setItem(KEY_TIME, String(musicEl.currentTime || 0));
    });
    return musicEl;
  }

  function startMusic(){
    if(!enabled) return;
    const m = music();
    const t = parseFloat(sessionStorage.getItem(KEY_TIME) || '0');
    if(t > 1 && Math.abs((m.currentTime || 0) - t) > 1.5){
      try { m.currentTime = t; } catch(e) {}
    }
    const p = m.play();
    if(p && p.catch) p.catch(()=>{ /* file missing or blocked: stay quiet */ });
    /* fade in gently */
    const target = SOUND_CONFIG.music.volume;
    let v = 0;
    const step = setInterval(() => {
      if(!musicEl || musicEl.paused){ clearInterval(step); return; }
      v = Math.min(target, v + 0.02);
      musicEl.volume = v;
      if(v >= target) clearInterval(step);
    }, 90);
  }

  function boot(){
    if(started) return;
    started = true;
    audioCtx();
    if(enabled) startMusic();
  }

  function toggle(){
    enabled = !enabled;
    localStorage.setItem(KEY_ON, enabled ? 'on' : 'off');
    if(!enabled){ if(musicEl) musicEl.pause(); }
    else { boot(); startMusic(); play('confirm'); }
    document.querySelectorAll('[data-sound-toggle]').forEach(b => {
      b.setAttribute('aria-pressed', String(enabled));
      b.innerHTML = uiIcon(enabled ? 'sparkle' : 'lock');
      b.title = enabled ? 'Sound on' : 'Sound off';
    });
    return enabled;
  }

  function play(name){
    if(!enabled) return;
    const cfg = SOUND_CONFIG.sfx[name];
    if(!cfg) return;
    const c = audioCtx();
    if(!c) return;
    try {
      const a = new Audio(cfg.src);
      a.volume = (cfg.volume || .3) * SOUND_CONFIG.masterVolume;
      const p = a.play();
      if(p && p.catch) p.catch(()=> synth(name, cfg));
    } catch(e){ synth(name, cfg); }
  }

  function hover(){
    const now = performance.now();
    if(now - lastHover < 70) return;
    lastHover = now;
    play('hover');
  }

  /* first user gesture unlocks audio */
  ['pointerdown','keydown','touchstart'].forEach(ev =>
    window.addEventListener(ev, boot, { once:true, passive:true })
  );
  if(document.readyState !== 'loading') boot(); else document.addEventListener('DOMContentLoaded', boot);

  return { play, hover, toggle, boot, isOn:() => enabled };
})();
