# Amberdeep Beta. Produced by Jack Orville Rose Jr. The instruments and helpers shared by bake_audio.py, copied out so the Beta music maker can use them.
# Amberdeep. Produced by Jack Orville Rose Jr. Composes and records every tune and sound from nothing: plucked bass, wood, clay drums, glass and air.
import numpy as np, ctypes, os, sys, json, subprocess
from scipy.signal import fftconvolve, butter, sosfilt
SR = 44100; OUT = sys.argv[1]; os.makedirs(OUT, exist_ok=True); KS = ctypes.CDLL('/tmp/ks.so'); rng = np.random.default_rng(11); SEED = [1]
def pluck(f, d, bright=.5, decay=1.6, pos=.18): n = int(d * SR); o = np.zeros(n); SEED[0] += 1; KS.pluck(ctypes.c_double(f), n, ctypes.c_double(bright), ctypes.c_double(decay), ctypes.c_double(pos), SR, SEED[0], o.ctypes.data_as(ctypes.c_void_p)); e = np.ones(n); k = min(n, 900); e[-k:] = np.linspace(1, 0, k); return o * e
T = lambda d: np.arange(int(d * SR)) / SR
def flt(x, lo=None, hi=None, o=2):
    if lo: x = sosfilt(butter(o, lo, 'high', fs=SR, output='sos'), x)
    if hi: x = sosfilt(butter(o, hi, 'low', fs=SR, output='sos'), x)
    return x
noise = lambda d: rng.standard_normal(int(d * SR))
def bass(f, d): x = pluck(f, d + .25, .32, 2.2, .12); return flt(x, 32, 1500) * 1.25 + np.sin(2 * np.pi * f * T(d + .25))[:len(x)] * np.exp(-T(d + .25) * 3)[:len(x)] * .28
def pizz(f, d): return flt(pluck(f, .7, .75, .55, .22), 120) * .9
def guitar(f, d): return flt(pluck(f, d + .5, .6, 1.8, .2), 90, 6000) * .7
def marimba(f, d): t = T(.8); return (np.sin(2 * np.pi * f * t) * np.exp(-t * 6) + .35 * np.sin(2 * np.pi * f * 3.93 * t) * np.exp(-t * 18) + .12 * np.sin(2 * np.pi * f * 9.4 * t) * np.exp(-t * 40)) * .7
def bone(f, d): t = T(.35); return (np.sin(2 * np.pi * f * t) * np.exp(-t * 15) + .5 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 26) + .2 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t * 60)) * .75
def glass(f, d): t = T(d + 1.8); return np.sin(2 * np.pi * f * t + 1.6 * np.sin(2 * np.pi * f * 3.5 * t) * np.exp(-t * 5)) * np.exp(-t * 2.2) * .42
def ocarina(f, d): t = T(d + .12); e = np.minimum(1, t / .05) * np.clip((d + .12 - t) / .12, 0, 1); v = 1 + .006 * np.sin(2 * np.pi * 5.2 * t) * np.minimum(1, t * 3); ph = 2 * np.pi * np.cumsum(f * v) / SR; return (np.sin(ph) + .12 * np.sin(2 * ph) + .05 * flt(noise(d + .12), 1500, 5000)[:len(t)]) * e * .42
def reed(f, d): t = T(d + .1); e = np.minimum(1, t / .06) * np.clip((d + .1 - t) / .1, 0, 1); ph = 2 * np.pi * np.cumsum(f * (1 + .004 * np.sin(2 * np.pi * 5 * t))) / SR; x = sum(np.sin(k * ph) / k ** 1.3 for k in (1, 2, 3, 4, 5, 7)); return x * e * .22
def pad(f, d): t = T(d + .6); e = np.minimum(1, t / .5) * np.clip((d + .6 - t) / .6, 0, 1); x = sum(np.sin(2 * np.pi * f * k * (1 + dt) * t + k) / k ** 1.7 for k in (1, 2, 3, 4) for dt in (-.0025, .0025)); return x * e * .12
def trem(f, d): t = T(d); return flt(sum(np.sin(2 * np.pi * f * k * t) / k for k in range(1, 9)), 200, 4500) * (.55 + .45 * np.sign(np.sin(2 * np.pi * 11 * t))) * np.minimum(1, t / .03) * np.clip((d - t) / .05, 0, 1) * .13
def thud(v=1, f=62): t = T(.42); return np.sin(2 * np.pi * (f * t + 26 * (1 - np.exp(-t * 28)) / 10)) * np.exp(-t * 11) * v + flt(noise(.42), 60, 500) * np.exp(-t * 38) * .3 * v
def udu(v=1, f=150): t = T(.3); return np.sin(2 * np.pi * (f * t + f * .02 * np.exp(-t * 20))) * np.exp(-t * 15) * v * .6 + flt(noise(.3), 300, 1600) * np.exp(-t * 60) * .2 * v
def knock(v=1, f=820): t = T(.14); return np.sin(2 * np.pi * f * t) * np.exp(-t * 48) * v * .5 + flt(noise(.14), 900, 4000) * np.exp(-t * 90) * .3 * v
def shaker(v=1): t = T(.09); return flt(noise(.09), 5200, 11000) * np.minimum(1, t / .015) * np.exp(-t * 45) * v * .3
def brush(v=1): t = T(.2); return flt(noise(.2), 1800, 8000) * np.exp(-t * 20) * v * .25
IRS = {}
def room(k, dec):
    if (k, dec) not in IRS: n = int(k * SR); t = np.arange(n) / SR; ir = np.stack([flt(rng.standard_normal(n), 250, 6500 / (1 + dec * .15)) * np.exp(-t * dec) for _ in (0, 1)]); IRS[(k, dec)] = ir / np.sqrt((ir ** 2).sum(1, keepdims=True))
    return IRS[(k, dec)]
SCALES = dict(maj=[0, 2, 4, 5, 7, 9, 11], dor=[0, 2, 3, 5, 7, 9, 10], min=[0, 2, 3, 5, 7, 8, 10], phr=[0, 1, 3, 5, 7, 8, 10], lyd=[0, 2, 4, 6, 7, 9, 11], mix=[0, 2, 4, 5, 7, 9, 10])
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
class Tune:
    def __init__(s, bpm, bars, root, scale, swing=0, wet=.18, rm=(1.6, 4)): s.b = 60 / bpm; s.bars = bars; s.n = int(round(bars * 4 * s.b * SR)); s.root = root; s.sc = SCALES[scale]; s.sw = swing; s.wet = wet; s.rm = rm; s.L = {}
    def deg(s, d, o=0, acc=0): d -= 1; return s.root + 12 * (o + d // 7) + s.sc[d % 7] + acc
    def at(s, beat): f = beat % 1; return (beat + (s.sw if abs(f - .5) < .01 else 0)) * s.b
    def put(s, layer, beat, x, v=1, pan=0): L = s.L.setdefault(layer, np.zeros((2, s.n))); i = int(s.at(beat) * SR) % s.n; idx = (i + np.arange(len(x))) % s.n; a = (pan + 1) * np.pi / 4; np.add.at(L[0], idx, x * v * np.cos(a) * 1.3); np.add.at(L[1], idx, x * v * np.sin(a) * 1.3)
    def mel(s, layer, inst, text, o=0, v=1, pan=0, grid=.5, start=0):
        toks = text.replace('|', ' ').split(); i = 0
        while i < len(toks):
            k = toks[i]; j = i + 1
            while j < len(toks) and toks[j] == '-': j += 1
            if k not in '.-': acc = k.count('#') - k.count('b'); oc = k.count("'") - k.count(','); d = int(k.strip("#b',")); s.put(layer, start + i * grid, inst(hz(s.deg(d, o + oc, acc)), (j - i) * grid * s.b), v * (1 + .1 * rng.standard_normal() * .6), pan)
            i = j
    def drums(s, layer, inst, pat, v=1, pan=0, bars=None, every=1):
        for b in range(s.bars):
            if bars and b not in bars: continue
            for i, c in enumerate(pat.replace(' ', '')):
                if c != '.': s.put(layer, b * 4 + i * 4 / len(pat.replace(' ', '')), inst(v * {'x': .7, 'X': 1, 'o': .4}[c] * (1 + .08 * rng.standard_normal())), 1, pan)
    def chords(s, layer, inst, prog, style, o=0, v=1, pan=0):
        for b, d in enumerate((prog * (s.bars // len(prog) + 1))[:s.bars]):
            tri = [d, d + 2, d + 4]
            for beat, which in style: 
                for q in which: s.put(layer, b * 4 + beat, inst(hz(s.deg(tri[q % 3], o + q // 3)), 3.6 * s.b if inst is pad else .5 * s.b), v, pan + (q - 1) * .25)
    def walk(s, layer, prog, pat, o=-2, v=1):
        P = (prog * (s.bars // len(prog) + 1))[:s.bars]
        for b, d in enumerate(P):
            for beat, off, ln in pat: s.put(layer, b * 4 + beat, bass(hz(s.deg(d + off, o)), ln * s.b), v)
    def save(s, name, gains):
        for l, x in s.L.items():
            wet = np.stack([fftconvolve(np.tile(x[c], 2), room(*s.rm)[c])[s.n:2 * s.n] for c in (0, 1)]); y = x + wet * s.wet * 2.2; y = np.stack([flt(np.tile(c, 2), 30)[s.n:] for c in y]); g = gains.get(l, .2); rms = np.sqrt((y ** 2).mean()); y = np.tanh(y * g / rms * .9) ; y *= min(1, .89 / np.abs(y).max()); write(f'{name}_{l}' if l else name, y, loop=True)
        META['tunes'][name] = dict(layers=list(s.L), len=s.n / SR, bpm=60 / s.b)
META = dict(tunes={}, pre=.1, sfx={})
def write(name, y, loop=False, br='112k'):
    if loop: p = int(.1 * SR); y = np.concatenate([y[:, -p:], y, y[:, :p]], 1)
    raw = (np.clip(y, -1, 1).T * 32767).astype('<i2').tobytes(); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 's16le', '-ar', str(SR), '-ac', str(y.shape[0]), '-i', '-', '-c:a', 'libmp3lame', '-b:a', br, f'{OUT}/{name}.mp3'], input=raw, check=True)
