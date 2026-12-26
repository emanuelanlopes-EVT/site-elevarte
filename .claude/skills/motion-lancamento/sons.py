"""Sintetiza os efeitos (whoosh, pop, tick, boom) nos tempos marcados pela animação."""
import json, sys, wave
import numpy as np
SR = 48000
d = json.load(open(sys.argv[1])); n = int(d["dur"] * SR); mix = np.zeros(n + SR * 2)
rng = np.random.default_rng(7)
def whoosh(L=.55):
    t = np.arange(int(L*SR))/SR; p = t/L; x = rng.standard_normal(len(t)); y = np.zeros_like(x); s = 0.
    a = 1-np.exp(-2*np.pi*(300+3200*np.sin(np.pi*p)**2)/SR)
    for i in range(len(x)): s += a[i]*(x[i]-s); y[i] = s
    return y*np.sin(np.pi*p)**2*.9
def tom(f0, f1, L, k, g):
    t = np.arange(int(L*SR))/SR; f = f1+(f0-f1)*np.exp(-t*k)
    return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*6/L)*np.minimum(t/.003, 1)*g
def tick(): 
    y = np.zeros(int(.6*SR)); c = tom(1900, 1500, .03, 80, .16)
    for q in np.linspace(0, .5, 9)**1.0: i = int(q*SR); y[i:i+len(c)] += c
    return y
F = {"whoosh": whoosh, "pop": lambda: tom(700, 420, .12, 40, .25), "tick": tick, "boom": lambda: tom(120, 42, .9, 9, .8)}
for t, k in d["cues"]:
    y = F[k](); i = int(t*SR); mix[i:i+len(y)] += y[:max(0, len(mix)-i)]
mix = np.clip(mix[:n], -1, 1)
with wave.open(sys.argv[2], "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype("<i2").tobytes())
