# Amberdeep Beta. Produced by Jack Orville Rose Jr. The Beta's new soundtrack: "the lantern band", a small underground brass-and-reed band.
# Banjo, accordion, tuba, glockenspiel, kalimba, low whistle, brushed snare and frame drum, all made from nothing here.
# Every tune keeps the first soundtrack's tempo and its calm, tense and danger layers, so the music still follows the moles.
# usage: python3 bake_beta_music.py OUTDIR   (needs ks.so built from ks.c at /tmp/ks.so, numpy, scipy and ffmpeg)
import sys, json, numpy as np
sys.argv = [sys.argv[0], sys.argv[1]]
exec(open(__file__.replace('bake_beta_music.py', 'bake_core.py')).read())
OUT = sys.argv[1]; R = np.random.default_rng(1989)
def env(d, a=.02, r=.08): t = T(d); return np.minimum(1, t / a) * np.clip((d - t) / r, 0, 1)
def banjo(f, d): return flt(pluck(f, .9, .92, .7, .1), 180, 7000) * .75
def accordion(f, d):
    t = T(d + .15); e = np.minimum(1, t / .07) * np.clip((d + .15 - t) / .15, 0, 1) * (1 + .05 * np.sin(2 * np.pi * 4.6 * t))
    x = 0
    for dt in (-.0035, 0, .0035):
        ph = 2 * np.pi * f * (1 + dt) * t; x = x + sum(np.sin(k * ph) / k ** 1.1 for k in (1, 2, 3, 4, 5, 6, 8))
    return flt(x, 150, 5200) * e * .07
def tuba(f, d):
    t = T(d + .1); e = np.minimum(1, t / .04) * np.clip((d + .1 - t) / .1, 0, 1); ph = 2 * np.pi * f * t; x = sum(np.sin(k * ph) * np.exp(-k * .45) for k in range(1, 9)); return flt(x, 30, 900) * e * .32
def glock(f, d): t = T(1.2); return (np.sin(2 * np.pi * f * 2 * t) * np.exp(-t * 3.2) + .3 * np.sin(2 * np.pi * f * 2 * 2.76 * t) * np.exp(-t * 9) + .15 * np.sin(2 * np.pi * f * 2 * 5.4 * t) * np.exp(-t * 22)) * .32
def kalimba(f, d): t = T(.9); return (np.sin(2 * np.pi * f * t) * np.exp(-t * 4.5) + .25 * np.sin(2 * np.pi * f * 5.95 * t) * np.exp(-t * 20) + .05 * flt(noise(.9), 2000, 6000) * np.exp(-t * 80)) * .55
def whistle(f, d):
    t = T(d + .1); e = np.minimum(1, t / .06) * np.clip((d + .1 - t) / .1, 0, 1); v = 1 + .008 * np.sin(2 * np.pi * 5.6 * t) * np.minimum(1, t * 2); ph = 2 * np.pi * np.cumsum(f * 2 * v) / SR
    return (np.sin(ph) + .05 * np.sin(2 * ph) + .07 * flt(noise(d + .1), 2500, 7000)[:len(t)]) * e * .3
def bell(f, d): t = T(2.2); return sum(a * np.sin(2 * np.pi * f * m * t) * np.exp(-t * k) for a, m, k in ((1, 1, 1.4), (.6, 2.4, 2.6), (.35, 3.0, 3.8), (.2, 4.5, 6))) * .2
def bowed(f, d): t = T(d + .7); e = np.minimum(1, t / .45) * np.clip((d + .7 - t) / .7, 0, 1); x = sum(np.sin(2 * np.pi * f * k * (1 + dt) * t + k * 1.3) / k ** 1.4 for k in (1, 2, 3, 4, 5) for dt in (-.002, .002)); return flt(x, 90, 3200) * e * .09
def snare(v=1): t = T(.25); return (flt(noise(.25), 1800, 9000) * np.exp(-t * 16) * .45 + np.sin(2 * np.pi * 190 * t) * np.exp(-t * 30) * .3) * v
def brushsn(v=1): t = T(.3); return flt(noise(.3), 2200, 9000) * np.minimum(1, t / .02) * np.exp(-t * 11) * v * .3
def frame(v=1): t = T(.5); return (np.sin(2 * np.pi * (78 * t + 18 * (1 - np.exp(-t * 20)) / 8)) * np.exp(-t * 8) + flt(noise(.5), 80, 700) * np.exp(-t * 30) * .25) * v * .9
def tom(v=1, f=110): t = T(.4); return np.sin(2 * np.pi * (f * t + f * .3 * (1 - np.exp(-t * 18)) / 18)) * np.exp(-t * 9) * v * .7
def clap(v=1): t = T(.2); x = flt(noise(.2), 900, 5000); e = sum(np.exp(-np.maximum(0, t - o) * 60) * (t >= o) for o in (0, .012, .024)) * np.exp(-t * 9); return x * e * v * .3
def stab(f, d): a = accordion(f, .18) * 1.6; b = tuba(f / 2, .18) * .5; n = max(len(a), len(b)); return np.pad(a, (0, n - len(a))) + np.pad(b, (0, n - len(b)))
def phrase(t, layer, inst, prog, o=0, v=1, pan=0, motif=None, dens=.6, seed=0, grid=.5, rest=1):
    """a melody built from a short motif over the chords, varied each four bars"""
    r = np.random.default_rng(seed); steps = int(4 / grid); P = (prog * (t.bars // len(prog) + 1))[:t.bars]
    motif = motif or [int(x) for x in r.choice([0, 2, 4, 2, 1, -1, 0, 4, 5, 3], steps)]
    for b, root in enumerate(P):
        var = b // 4 % 3; out = []
        for i in range(steps):
            if (b % 4 == 3 and i >= steps - 2 * rest) or r.random() > dens + (.25 if i % 2 == 0 else 0): continue
            d = root + motif[(i + var * 2) % len(motif)] + (2 if var == 2 and i % 3 == 0 else 0); length = grid * (2 if r.random() < .3 else 1)
            t.put(layer, b * 4 + i * grid, inst(hz(t.deg(d, o)), length * t.b), v * (.85 + .3 * r.random()), pan)
def bassline(t, layer, inst, prog, pat, o=-2, v=1):
    P = (prog * (t.bars // len(prog) + 1))[:t.bars]
    for b, d in enumerate(P):
        for beat, off, ln in pat: t.put(layer, b * 4 + beat, inst(hz(t.deg(d + off, o)), ln * t.b), v)
def comp(t, layer, inst, prog, beats, o=0, v=1, pan=0, ln=.5):
    P = (prog * (t.bars // len(prog) + 1))[:t.bars]
    for b, d in enumerate(P):
        for beat in beats:
            for q in (0, 2, 4): t.put(layer, b * 4 + beat, inst(hz(t.deg(d + q, o)), ln * t.b), v / 2, pan + (q - 2) * .1)
BR = {'calm': ('96k', 2), 'tense': ('64k', 1), 'danger': ('64k', 1), '': ('96k', 2)}
def save(t, name, gains):
    keys = list(t.L); mixes = {}
    for l, x in t.L.items():
        wet = np.stack([fftconvolve(np.tile(x[c], 2), room(*t.rm)[c])[t.n:2 * t.n] for c in (0, 1)]); y = x + wet * t.wet * 2.2; y = np.stack([flt(np.tile(c, 2), 30)[t.n:] for c in y]); g = gains.get(l, .2); rms = np.sqrt((y ** 2).mean()) + 1e-9; mixes[l] = np.tanh(y * g / rms * .9)
    full = sum(mixes.values()); k = min(1, .89 / np.abs(full).max())
    for l, y in mixes.items():
        y = y * k; br, ch = BR.get(l, ('96k', 2)); p = int(.1 * SR); y = np.concatenate([y[:, -p:], y, y[:, :p]], 1)
        if ch == 1: y = y.mean(0, keepdims=True)
        raw = (np.clip(y, -1, 1).T * 32767).astype('<i2').tobytes(); fn = f'{name}_{l}' if l else name
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 's16le', '-ar', str(SR), '-ac', str(y.shape[0]), '-i', '-', '-c:a', 'libmp3lame', '-b:a', br, f'{OUT}/{fn}.mp3'], input=raw, check=True)
    BMETA['tunes'][name] = dict(layers=keys, len=t.n / SR, bpm=60 / t.b)
BMETA = dict(tunes={}, pre=.1, by='Produced by Jack Orville Rose Jr. The lantern band, made for Amberdeep Beta.')
only = sys.argv[2].split(',') if len(sys.argv) > 2 else None; want = lambda n: not only or n in only
L3 = lambda t: t  # layer names kept as calm, tense, danger
# ---------- the five places. Same tempos as the first soundtrack; 24 bars each, so the loops run longer.
if want('garden'):  # bright and bouncy: banjo, whistle and tuba in the vegetable beds
    t = Tune(118, 24, 55, 'maj', .12, .16); P = [1, 1, 4, 5, 1, 6, 4, 5, 2, 5, 1, 4, 1, 1, 4, 5, 6, 4, 1, 5, 4, 5, 1, 1]
    bassline(t, 'calm', tuba, P, [(0, 0, .9), (1, 4, .45), (2, 0, .9), (3, 4, .45)]); comp(t, 'calm', banjo, P, [.5, 1.5, 2.5, 3.5], 1, .55, .35, .3)
    phrase(t, 'calm', whistle, P, 1, .8, -.2, [0, 2, 4, 2, 5, 4, 2, 0], .7, 11)
    t.drums('tense', frame, 'X...x...X...x.x.', .8); t.drums('tense', brushsn, '..x...x...x...xo', .6, .3); t.drums('tense', shaker, 'oxoxoxoxoxoxoxox', .5, -.4); phrase(t, 'tense', glock, P, 1, .45, .45, [4, 2, 0, 2, 4, 5, 4, 2], .5, 12, .25)
    t.drums('danger', frame, 'X.x.X.xxX.x.X.xx', 1); t.drums('danger', snare, '....X.......X..x', .8, .1); comp(t, 'danger', stab, P, [0, .75, 2, 2.75], 0, .8, 0); save(t, 'garden', dict(calm=.13, tense=.085, danger=.1))
if want('clay'):  # warm and lumpy: kalimba, accordion and slow tuba in the brickyard
    t = Tune(98, 24, 52, 'dor', .08, .24, (2.2, 3)); P = [1, 1, 7, 4, 1, 3, 4, 7, 1, 1, 6, 7, 4, 4, 1, 5, 1, 7, 6, 7, 4, 5, 1, 1]
    bassline(t, 'calm', tuba, P, [(0, 0, 1.3), (1.5, 4, .4), (2.5, 2, .9)]); comp(t, 'calm', accordion, P, [0], 0, .7, -.2, 3.6)
    phrase(t, 'calm', kalimba, P, 1, .75, .25, [0, 4, 2, 4, 7, 4, 2, 1], .62, 21)
    t.drums('tense', tom, 'X..x..x.X..x..x.', .8); t.drums('tense', lambda v: tom(v, 180), '...x..o....x.x.x', .55, .4); t.drums('tense', brushsn, 'x.xx.xx.x.xx.xx.', .45, -.3); phrase(t, 'tense', banjo, P, 0, .45, .35, [0, 2, 4, 2, 0, 2, 4, 6], .7, 22)
    t.drums('danger', frame, 'X..X..X.X..X..Xx', 1); t.drums('danger', clap, '....x.......x...', .8); phrase(t, 'danger', accordion, P, 1, 1, 0, [0, 0, 1, 0, -1, 0, 2, 1], .9, 23); save(t, 'clay', dict(calm=.125, tense=.085, danger=.1))
if want('fossil'):  # old and hollow: bowed strings, kalimba and a frame drum among the bones
    t = Tune(108, 24, 50, 'phr', 0, .3, (2.6, 2.4)); P = [1, 1, 2, 1, 7, 7, 1, 1, 4, 4, 2, 1, 6, 6, 7, 7, 1, 2, 1, 7, 4, 2, 1, 1]
    bassline(t, 'calm', tuba, P, [(0, 0, 1.8), (2.5, 4, .9)], -2, .8); comp(t, 'calm', bowed, P, [0], 0, .9, 0, 3.8)
    phrase(t, 'calm', kalimba, P, 1, .7, -.3, [0, 1, 4, 1, 0, -1, 2, 1], .55, 31)
    t.drums('tense', frame, 'X.....x.X...x...', .9); t.drums('tense', lambda v: knock(v, 620), '..x.x...x.x...x.', .5, .4); phrase(t, 'tense', glock, P, 0, .35, .4, [4, 1, 0, 1, 4, 5, 4, 1], .45, 32)
    t.drums('danger', tom, 'X.xX..x.X.xX..xx', 1); t.drums('danger', snare, '....x.......x.x.', .7); phrase(t, 'danger', bowed, P, 1, .9, .1, [0, 1, 0, 1, 2, 1, 0, -1], .95, 33, 1); save(t, 'fossil', dict(calm=.12, tense=.085, danger=.1))
if want('amber'):  # slow and glowing: bells, bowed pad and a low whistle inside the amber
    t = Tune(84, 24, 49, 'min', 0, .34, (3.2, 2)); P = [1, 6, 4, 5, 1, 6, 3, 7, 4, 4, 1, 1, 6, 6, 4, 5, 1, 3, 6, 7, 4, 5, 1, 1]
    bassline(t, 'calm', tuba, P, [(0, 0, 3.4)], -2, .7); comp(t, 'calm', bowed, P, [0], 0, .8, 0, 3.8); phrase(t, 'calm', bell, P, 1, .55, .3, [0, 4, 2, 7, 4, 2, 0, 2], .45, 41)
    phrase(t, 'calm', whistle, P, 0, .55, -.25, [4, 2, 0, -1, 0, 2, 4, 5], .35, 42, 1)
    t.drums('tense', frame, 'X.......x.......', .8); t.drums('tense', shaker, '..x...x...x...x.', .4, .4); phrase(t, 'tense', kalimba, P, 1, .5, -.4, [0, 2, 4, 2, 0, 4, 2, 0], .7, 43)
    t.drums('danger', tom, 'X..x..x.X..x.x..', 1); t.drums('danger', brushsn, 'x.x.x.x.x.x.x.x.', .5); phrase(t, 'danger', accordion, P, 1, .8, 0, [0, -1, 0, 1, 0, -1, -2, -1], .9, 44); save(t, 'amber', dict(calm=.12, tense=.08, danger=.1))
if want('hot'):  # fast and hot: driving tuba, accordion stabs and toms near the magma
    t = Tune(134, 24, 47, 'phr', 0, .2, (1.8, 3.4)); P = [1, 1, 2, 1, 1, 1, 7, 2, 4, 4, 2, 1, 6, 6, 7, 1, 1, 2, 1, 7, 4, 2, 7, 1]
    bassline(t, 'calm', tuba, P, [(0, 0, .45), (.5, 0, .4), (1.5, 0, .4), (2, 4, .45), (3, 1, .45), (3.5, 0, .4)]); comp(t, 'calm', banjo, P, [.5, 1, 2.5, 3], 1, .5, .3, .25); phrase(t, 'calm', glock, P, 1, .45, -.3, [0, 1, 4, 1, 0, 4, 5, 4], .6, 51)
    t.drums('tense', frame, 'X.x.X.x.X.x.X.xx', .9); t.drums('tense', snare, '....x.......x...', .6); phrase(t, 'tense', whistle, P, 1, .55, .2, [0, 1, 0, -1, 0, 1, 2, 1], .7, 52)
    t.drums('danger', tom, 'XxXxX.XxXxX.XxXX', 1); comp(t, 'danger', stab, P, [0, .5, 1.5, 2, 3], 0, .9, 0); save(t, 'hot', dict(calm=.13, tense=.09, danger=.11))
# ---------- one-layer tunes
if want('menu'):
    t = Tune(90, 24, 53, 'maj', .1, .22); P = [1, 6, 4, 5, 1, 3, 4, 5, 6, 4, 1, 5, 1, 6, 2, 5, 4, 5, 3, 6, 4, 5, 1, 1]
    bassline(t, '', tuba, P, [(0, 0, 1.4), (2, 4, 1.4)], -2, .8); comp(t, '', accordion, P, [0, 2], 0, .6, -.2, 1.8); phrase(t, '', whistle, P, 1, .75, .2, [0, 2, 4, 5, 4, 2, 1, 2], .55, 61); phrase(t, '', glock, P, 1, .3, -.4, [4, 2, 0, 2, 4, 7, 4, 2], .35, 62)
    t.drums('', brushsn, '..x...x...x...x.', .35, .3); save(t, 'menu', {'': .13})
if want('power'):
    t = Tune(150, 4, 57, 'lyd', 0, .14); P = [1, 2, 1, 5]; bassline(t, '', tuba, P, [(0, 0, .4), (1, 4, .4), (2, 0, .4), (3, 4, .4)]); comp(t, '', stab, P, [0, .5, 1.5, 2.5, 3], 0, .8)
    phrase(t, '', glock, P, 1, .7, .3, [0, 2, 4, 6, 7, 6, 4, 2], 1, 71, .25); t.drums('', frame, 'XxXxXxXxXxXxXxXx', .9); save(t, 'power', {'': .14})
if want('bonus'):
    t = Tune(138, 16, 60, 'mix', .14, .14); P = [1, 7, 4, 1, 1, 7, 5, 5, 4, 4, 1, 1, 7, 4, 5, 1]
    bassline(t, '', tuba, P, [(0, 0, .45), (1, 4, .45), (2, 0, .45), (3, 4, .45)]); comp(t, '', banjo, P, [.5, 1.5, 2.5, 3.5], 1, .55, .3, .3); phrase(t, '', kalimba, P, 1, .7, -.25, [0, 2, 4, 6, 4, 2, 0, -1], .75, 81)
    t.drums('', frame, 'X...x.x.X...x.x.', .8); t.drums('', clap, '....x.......x...', .6); save(t, 'bonus', {'': .13})
if want('victory'):
    t = Tune(112, 16, 55, 'maj', .1, .22); P = [1, 4, 5, 1, 6, 4, 5, 5, 1, 4, 6, 5, 4, 5, 1, 1]
    bassline(t, '', tuba, P, [(0, 0, .9), (1, 4, .9), (2, 0, .9), (3, 4, .9)]); comp(t, '', accordion, P, [0, 2], 0, .7, 0, 1.8); phrase(t, '', whistle, P, 1, .8, -.2, [0, 2, 4, 7, 4, 5, 4, 2], .7, 91)
    phrase(t, '', bell, P, 1, .45, .3, [7, 4, 2, 0, 2, 4, 5, 4], .4, 92); t.drums('', snare, '....X.......X...', .5); t.drums('', frame, 'X.......X.x.....', .7); save(t, 'victory', {'': .13})
if want('scene'):
    t = Tune(76, 12, 50, 'dor', 0, .3, (3, 2)); P = [1, 4, 1, 7, 6, 4, 5, 5, 1, 4, 7, 1]
    comp(t, '', bowed, P, [0], 0, .85, 0, 3.8); bassline(t, '', tuba, P, [(0, 0, 3.4)], -2, .55); phrase(t, '', kalimba, P, 1, .6, .25, [0, 2, 4, 2, 7, 4, 2, 0], .5, 101); phrase(t, '', whistle, P, 0, .45, -.3, [4, 2, 0, 2, 4, 5, 4, 2], .3, 102, 1)
    save(t, 'scene', {'': .12})
old = {}
try: old = json.load(open(f'{OUT}/beta.json'))
except Exception: pass
old.setdefault('tunes', {}).update(BMETA['tunes']); old['pre'] = BMETA['pre']; old['by'] = BMETA['by']; json.dump(old, open(f'{OUT}/beta.json', 'w'), indent=1); print('wrote', list(BMETA['tunes']))
