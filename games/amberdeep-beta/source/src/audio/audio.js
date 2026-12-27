// Amberdeep Beta. Produced by Jack Orville Rose Jr. Three layers of music that follow the danger, one tape of sounds, the air of each place,
// and the Beta's mixer: master, sub-volumes, tone, width, balance, night mode, captions and the choice of the new or the classic soundtrack.
import { settings } from '../core/store.js';
let ac, bus = {}, meta, metaB, sfx, cur = null, airNode = null, conv, ready = false, wantTune = null, wantAir = null, out = {}, paused = false; const bufs = {}, last = {};
const gain = (v, to) => { const g = ac.createGain(); g.gain.value = v; if (to) g.connect(to); return g; };
const load = async n => bufs[n] ||= (async () => ac.decodeAudioData(await (await fetch(`./audio/${n}.mp3`)).arrayBuffer()))();
// which sub-volume a sound belongs to
const KIND = n => /^step/.test(n) ? 'steps' : /^(gatewarn|steamwarn|alarm|powerlow|wary|near|sniff|lured|nookout|hiss|strain)/.test(n) ? 'warn' : /^(loam|gravel|clay|shale|amber|basalt|ash|root|pour|creak|slide)/.test(n) ? 'dig' : 'fx';
// sounds that get a caption or an on-screen cue when those settings are on
export const CAPS = { sniff: 'A mole sniffs', wary: 'A mole turns your way', near: 'Close call', alarm: 'Alarm', gatewarn: 'A bone gate creaks', steamwarn: 'Steam builds', powerlow: 'The sunstone fades', wobble: 'A stone wobbles', fall: 'A stone falls', thunder: 'Thunder', lured: 'A mole follows the sound', caught: 'Hob is caught', hiss: 'A hiss', boom: 'A boom', life: 'A lantern lit', relic: 'A relic' };
export const hook = { cap: null };
export async function init() {
  if (ac) { if (!paused) ac.resume(); return; } ac = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' });
  // output chain: master -> bass -> treble -> night mode -> width -> balance -> limiter
  const lim = ac.createDynamicsCompressor(); lim.threshold.value = -3; lim.ratio.value = 14; lim.attack.value = .003; lim.release.value = .15; lim.connect(ac.destination);
  out.bal = ac.createStereoPanner(); out.bal.connect(lim);
  const sp = ac.createChannelSplitter(2), mg = ac.createChannelMerger(2); out.ll = gain(1); out.lr = gain(0); out.rl = gain(0); out.rr = gain(1); sp.connect(out.ll, 0); sp.connect(out.lr, 0); sp.connect(out.rl, 1); sp.connect(out.rr, 1); out.ll.connect(mg, 0, 0); out.rl.connect(mg, 0, 0); out.rr.connect(mg, 0, 1); out.lr.connect(mg, 0, 1); mg.connect(out.bal);
  out.night = ac.createDynamicsCompressor(); out.mk = gain(1); out.night.connect(out.mk); out.mk.connect(sp);
  out.tre = ac.createBiquadFilter(); out.tre.type = 'highshelf'; out.tre.frequency.value = 3200; out.tre.connect(out.night);
  out.bass = ac.createBiquadFilter(); out.bass.type = 'lowshelf'; out.bass.frequency.value = 180; out.bass.connect(out.tre);
  bus.master = gain(1, out.bass);
  for (const k of ['music', 'sfx', 'air', 'menu']) bus[k] = gain(1, bus.master); for (const k of ['steps', 'warn', 'dig', 'fx']) bus[k] = gain(1, bus.sfx);
  bus.duck = gain(1, bus.music); bus.pause = gain(1, bus.duck);
  conv = ac.createConvolver(); const ir = ac.createBuffer(2, ac.sampleRate * 1.6, ac.sampleRate); for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); let l = 0; for (let i = 0; i < d.length; i++) { l += .45 * (Math.random() * 2 - 1 - l); d[i] = l * Math.exp(-i / ac.sampleRate * 4.5); } } conv.buffer = ir; bus.wet = gain(.2, conv); conv.connect(bus.sfx);
  meta = await (await fetch('./audio/audio.json')).json(); try { metaB = await (await fetch('./audio/beta/beta.json')).json(); } catch { metaB = null; } sfx = await load('sfx'); ready = true; volumes(); echo(); if (wantTune) tune(...wantTune); if (wantAir) air(wantAir);
}
const set = (p, v) => p.setTargetAtTime(v, ac.currentTime, .05);
// applies every sound setting at once
export function volumes() {
  if (!ac || !bus.master) return; const S = settings; set(bus.master.gain, S.mute ? 0 : S.master ?? 1); set(bus.music.gain, S.music); set(bus.sfx.gain, S.sfx); set(bus.air.gain, S.air); set(bus.menu.gain, S.menu); set(bus.steps.gain, S.steps ?? .8); set(bus.warn.gain, S.warn ?? 1); set(bus.dig.gain, S.dig ?? .8);
  set(bus.pause.gain, paused && !S.pmusic ? 0 : 1); const w = S.mono ? 0 : S.width ?? 1, a = (1 + w) / 2, b = (1 - w) / 2; set(out.ll.gain, a); set(out.rr.gain, a); set(out.lr.gain, b); set(out.rl.gain, b); set(out.bal.pan, S.bal || 0);
  set(out.bass.gain, (S.bass || 0) * 3); set(out.tre.gain, (S.treble || 0) * 3); const n = S.night; out.night.threshold.value = n ? -34 : 0; out.night.ratio.value = n ? 6 : 1; out.night.knee.value = n ? 12 : 0; set(out.mk.gain, n ? 2.1 : 1); if (cur && !S.layers) danger(0, 1); echo();
}
export const pauseAll = v => { if (!ac) return; if (v && !settings.bgmute) return; v ? ac.suspend() : ac.resume(); };
// the pause menu: music keeps going quietly, or stops, as the setting says
export const pausing = v => { paused = v; if (ac) volumes(); };
const FAR = { garden: .14, clay: .2, fossil: .22, amber: .5, hot: .26 }; let echoAt = null; export function echo(p) { if (p !== undefined) echoAt = p; if (bus.wet) bus.wet.gain.setTargetAtTime((FAR[echoAt] ?? .15) * ([0, 1, 1.7][settings.echo] ?? 1), ac.currentTime, .3); }
const src = () => settings.track === 'classic' || !metaB ? { m: meta, dir: '' } : { m: metaB, dir: 'beta/' };
export async function tune(name, layers = 1) {
  wantTune = [name, layers]; if (!ready) return; const { m, dir } = src(), id = dir + name; if (cur?.id === id) return; const T = m.tunes[name]; if (!T) return; const L = T.layers.map(l => dir + (l ? name + '_' + l : name)), B = await Promise.all(L.map(load)); if (wantTune[0] !== name || src().dir !== dir) return;
  const fade = [.12, .35, .9][settings.fadeT ?? 1] ?? .35, old = cur, t = ac.currentTime + .06; if (old) { old.g.gain.setTargetAtTime(0, ac.currentTime, fade); for (const s of old.src) s.stop(ac.currentTime + fade * 6); } const g = gain(0, bus.pause); g.gain.setTargetAtTime(1, t, fade * .7); const ss = [], gs = [];
  B.forEach((b, i) => { const s = ac.createBufferSource(), q = gain(i ? 0 : 1, g); s.buffer = b; s.loop = true; const pre = m.pre ?? .12; s.loopStart = pre; s.loopEnd = pre + T.len; s.connect(q); s.start(t, pre); ss.push(s); gs.push(q); }); cur = { id, name, g, src: ss, gs, t, bar: 240 / T.bpm, lev: 0 };
}
// the soundtrack setting changed: play the same tune from the other set
export const retune = () => { if (wantTune) { if (cur) cur.id = ''; tune(...wantTune); } };
// 0 calm, 1 tense, 2 danger. Changes wait for the next bar.
export function danger(v, now = 0) { if (!cur || cur.gs.length < 3) return; if (!settings.layers) v = 0; const n = v > .75 ? 2 : v > .35 ? 1 : 0; if (n === cur.lev && !now) return; cur.lev = n; const t0 = ac.currentTime, at = now ? t0 : cur.t + Math.ceil((t0 - cur.t) / cur.bar * 2) * cur.bar / 2; cur.gs[1].gain.setTargetAtTime(n > 0 ? 1 : 0, at, .18); cur.gs[2].gain.setTargetAtTime(n > 1 ? .9 : 0, at, .14); }
export async function air(n) { wantAir = n; if (!ready) return; const b = n ? await load('air_' + n) : null; if (wantAir !== n) return; if (airNode) { airNode.g.gain.setTargetAtTime(0, ac.currentTime, .4); airNode.s.stop(ac.currentTime + 2); airNode = null; } if (!b) return; const g = gain(0, bus.air), s = ac.createBufferSource(); s.buffer = b; s.loop = true; s.loopStart = .12; s.loopEnd = .12 + 14; s.connect(g); s.start(); g.gain.setTargetAtTime(1, ac.currentTime, .6); airNode = { g, s }; }
// name, pan -1..1, volume, pitch
export function play(n, pan = 0, v = 1, rate = 1, where = 'sfx') {
  if (!ready || ac.state !== 'running') return; let k = n; if (!meta.sfx[k]) { let i = Math.random() * 4 | 0; if (last[n] === i) i = (i + 1) % 4; last[n] = i; k = n + i; if (!meta.sfx[k]) return; rate *= .94 + Math.random() * .12; }
  const [a, d] = meta.sfx[k], s = ac.createBufferSource(); s.buffer = sfx; s.playbackRate.value = rate; const to = where === 'sfx' ? bus[KIND(n)] : bus[where], g = gain(v, to), p = ac.createStereoPanner(); p.pan.value = Math.max(-1, Math.min(1, pan)); s.connect(p); p.connect(g); if (where === 'sfx') g.connect(bus.wet); s.start(0, a, d + .05); s.onended = () => g.disconnect();
  if (CAPS[n] && hook.cap && where === 'sfx') hook.cap(n, pan);
}
export const ui = (n, v = 1) => play(n, 0, v, 1, 'menu'); export const duck = (v = .4, s = .6) => { if (!ready) return; const t = ac.currentTime; bus.duck.gain.cancelScheduledValues(t); bus.duck.gain.setTargetAtTime(v, t, .04); bus.duck.gain.setTargetAtTime(1, t + s, .3); };
// for the sound test screen
export const list = () => ({ tunes: meta ? Object.entries(src().m.tunes).map(([k, T]) => [k, T.layers]) : [], sfx: meta ? [...new Set(Object.keys(meta.sfx).map(k => k.replace(/\d_?$/, '')))] : [] });
export function solo(name, layer = 0) { if (!ready) return; if (cur) cur.id = ''; tune(name).then(() => { if (cur && cur.gs.length > 1) cur.gs.forEach((g, i) => g.gain.setTargetAtTime(i <= layer ? (i === 2 ? .9 : 1) : 0, ac.currentTime, .1)); }); }
export const playing = () => cur?.name;
