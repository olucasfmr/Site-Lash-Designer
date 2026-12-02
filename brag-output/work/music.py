# Trilha de 20 s em dó maior: pad suave (um acorde por cena) + sinos na mesma
# tonalidade quando o conteúdo de cada cena entra. Sem bibliotecas externas.
import math
import struct
import wave

SR = 44100
DUR = 20.0
N = int(SR * DUR)

def hz(note):  # nota MIDI -> Hz
    return 440.0 * 2 ** ((note - 69) / 12)

# (início, notas MIDI) — Cmaj9, Am9, Fmaj7, G6/9 sus, Cmaj9
chords = [
    (0.0, [48, 55, 59, 62, 64]),
    (4.0, [45, 52, 55, 59, 60]),
    (8.0, [41, 48, 52, 55, 57]),
    (12.5, [43, 50, 55, 57, 62]),
    (16.5, [48, 55, 59, 62, 64, 67]),
]
# sinos quando o conteúdo entra (tempo, nota)
bells = [(1.0, 76), (4.55, 79), (8.6, 76), (9.7, 81), (11.4, 79), (13.0, 76), (17.0, 79), (17.7, 84)]

def chord_weight(t, i):
    start = chords[i][0]
    end = chords[i + 1][0] if i + 1 < len(chords) else DUR + 1
    fade = 0.8
    a = min(1.0, max(0.0, (t - start + fade / 2) / fade)) if i > 0 else 1.0
    b = min(1.0, max(0.0, (end + fade / 2 - t) / fade))
    return min(a, b)

left = [0.0] * N
right = [0.0] * N
for n in range(N):
    t = n / SR
    master = min(1.0, t / 1.2) * min(1.0, (DUR - t) / 1.8)
    l = r = 0.0
    for i, (_, notes) in enumerate(chords):
        w = chord_weight(t, i)
        if w <= 0:
            continue
        for k, note in enumerate(notes):
            f = hz(note)
            amp = 0.05 / (1 + k * 0.25)
            # dois osciladores levemente desafinados (largura estéreo) + harmônico suave
            lfo = 1 + 0.15 * math.sin(2 * math.pi * 0.11 * t + k)
            l += w * amp * lfo * (math.sin(2 * math.pi * f * 0.9985 * t) + 0.18 * math.sin(2 * math.pi * 2 * f * t))
            r += w * amp * lfo * (math.sin(2 * math.pi * f * 1.0015 * t) + 0.18 * math.sin(2 * math.pi * 2 * f * t + 0.6))
    left[n] = l * master
    right[n] = r * master

# sinos com dois ecos curtos, baixos, abaixo do pad
for start, note in bells:
    f = hz(note)
    for echo, (delay, gain, pan) in enumerate([(0.0, 0.10, 0.0), (0.23, 0.045, -0.5), (0.47, 0.022, 0.5)]):
        s0 = int((start + delay) * SR)
        length = int(1.8 * SR)
        for j in range(length):
            n = s0 + j
            if n >= N:
                break
            t = j / SR
            env = (1 - math.exp(-t * 300)) * math.exp(-t * 2.6)
            v = gain * env * (math.sin(2 * math.pi * f * t) + 0.3 * math.sin(2 * math.pi * 2.01 * f * t) * math.exp(-t * 4))
            left[n] += v * (1 - max(0, pan))
            right[n] += v * (1 + min(0, pan))

peak = max(max(abs(x) for x in left), max(abs(x) for x in right))
scale = 0.6 / peak  # cerca de -4,4 dBFS de pico
with wave.open("music.wav", "wb") as wf:
    wf.setnchannels(2)
    wf.setsampwidth(2)
    wf.setframerate(SR)
    frames = bytearray()
    for n in range(N):
        frames += struct.pack("<hh", int(left[n] * scale * 32767), int(right[n] * scale * 32767))
    wf.writeframes(bytes(frames))
print("music.wav ok, pico normalizado")
