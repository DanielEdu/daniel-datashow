"""Original LLM governance infographic: English, 1280x960, 150 frames, 12-second loop.

Code-native artwork matching the AI Search / Genie / LTAP / Federation palette and typography.
Three requests cross Unity Gateway in one loop:
  1. Claude Code → Databricks-hosted Claude (billed in DBUs)
  2. Claude desktop → the caller's own Claude subscription (relayed OAuth)
  3. Another coding agent → stopped at the budget check
Every stage lights in order; answered requests are logged in system tables.
See SOURCES.md for scope and attribution.
"""
from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
import math
import os
import sys

ROOT, TEMP = map(Path, sys.argv[1:3])
OUT = ROOT / 'public/images/blog/databricks-llm-governance'
OUT.mkdir(parents=True, exist_ok=True)
S = 2
N = 150
F = Path('/System/Library/Fonts/Supplemental')
REG = os.environ.get('LLMG_FONT_REGULAR', str(F / 'Arial.ttf'))
BOLD = os.environ.get('LLMG_FONT_BOLD', str(F / 'Arial Bold.ttf'))
MONO = os.environ.get('LLMG_FONT_MONO', '/System/Library/Fonts/Menlo.ttc')
BG, CARD, INK, MUTED = '#081B20', '#193A44', '#FAF9F6', '#AEC4C9'
GOLD, MINT, RED = '#FFCF66', '#89DFC3', '#FF6B57'
PANEL, ROW, ROWTXT = '#2A171A', '#3A1E21', '#E8C9C2'
RGB = {GOLD: (255, 207, 102), MINT: (137, 223, 195), INK: (250, 249, 246), RED: (255, 107, 87)}

_fonts = {}
def font(size, bold=False, mono=False):
    key = (size, bold, mono)
    if key not in _fonts:
        _fonts[key] = (ImageFont.truetype(MONO, int(size*S), index=1 if bold else 0) if mono
                       else ImageFont.truetype(BOLD if bold else REG, int(size*S)))
    return _fonts[key]

im = Image.new('RGB', (1280*S, 960*S), BG)
d = ImageDraw.Draw(im)
def width(value, size, bold=False, mono=False):
    return d.textlength(value, font=font(size, bold, mono))/S
def text(x, y, value, size=18, color=INK, bold=False, mono=False, draw=None, limit=1250):
    # Guard against text silently leaving its box or the canvas.
    assert x + width(value, size, bold, mono) <= limit, value
    (draw or d).text((x*S, y*S), value, font=font(size, bold, mono), fill=color)
def rect(x, y, w, h, fill, r=18, outline=None, draw=None, stroke=2):
    (draw or d).rounded_rectangle((x*S, y*S, (x+w)*S, (y+h)*S), radius=r*S, fill=fill,
                                  outline=outline, width=stroke*S)
def label(x, y, value, color=MUTED, size=13):
    text(x, y, value, size, color, True)
def pill(x, y, value, fill='#102C34', color=INK, size=12, mono=False, h=25, draw=None):
    w = width(value, size, True, mono) + 22
    rect(x, y, w, h, fill, h/2, draw=draw)
    text(x+11, y+(h-size)/2-1, value, size, color, True, mono, draw=draw)
    return w
_logos = {}
def icon(name, x, y, size=34, target=None):
    key = (name, size)
    if key not in _logos:
        mark = Image.open(TEMP / (name+'.png')).convert('RGBA').resize(
            (int(size*S), int(size*S)), Image.Resampling.LANCZOS)
        if name == 'anthropic':  # single-colour glyph: draw it in ivory on dark cards
            solid = Image.new('RGBA', mark.size, (*RGB[INK], 255))
            solid.putalpha(mark.getchannel('A'))
            mark = solid
        _logos[key] = mark
    mark = _logos[key]
    (target or im).paste(mark, (int(x*S), int(y*S)), mark)

def bezier(a, b, n=48):
    """Horizontal-tangent cubic curve between two ports, as a polyline."""
    (x0, y0), (x3, y3) = a, b
    mx = (x0 + x3) / 2
    pts = []
    for k in range(n+1):
        t = k/n
        u = 1-t
        x = u**3*x0 + 3*u*u*t*mx + 3*u*t*t*mx + t**3*x3
        y = u**3*y0 + 3*u*u*t*y0 + 3*u*t*t*y3 + t**3*y3
        pts.append((x, y))
    return pts
def line(points, color, w=3, draw=None):
    (draw or d).line([(x*S, y*S) for x, y in points], fill=color, width=w*S, joint='curve')

# ---------- Layout ----------
# Callers end at x 330; the gateway panel spans 400–880; destinations start at 950.
CALLER_Y = [165, 317, 469, 621]          # card tops, height 140
DEST_Y = [165, 320, 475, 630]            # card tops, heights 140 / 140 / 140 / 135
STAGE_Y = [226 + k*74 for k in range(7)]  # row tops, height 60
def mid(y, h=140):
    return y + h/2
ENTRY = (400, STAGE_Y[0] + 30)
ROUTE = (880, STAGE_Y[5] + 30)
BUDGET = (880, STAGE_Y[3] + 30)
PATHS = {
    'in_0': (bezier((330, mid(CALLER_Y[0])), ENTRY), GOLD),
    'in_1': (bezier((330, mid(CALLER_Y[1])), ENTRY), GOLD),
    'in_2': (bezier((330, mid(CALLER_Y[2])), ENTRY), GOLD),
    'in_3': (bezier((330, mid(CALLER_Y[3])), ENTRY), GOLD),
    'out_0': (bezier(ROUTE, (950, mid(DEST_Y[0]))), GOLD),
    'out_1': (bezier(ROUTE, (950, mid(DEST_Y[1]))), GOLD),
    'out_2': (bezier(ROUTE, (950, mid(DEST_Y[2]))), GOLD),
    'block': (bezier(BUDGET, (950, mid(DEST_Y[3], 135))), RED),
    'log': ([(640, STAGE_Y[6]+60), (640, 785)], MINT),
}

# ---------- Static artwork ----------
for x in range(20, 1280, 40):
    for y in range(20, 960, 40):
        d.ellipse((x*S, y*S, (x+1)*S, (y+1)*S), fill='#173039')
icon('databricks', 40, 38, 39)
text(96, 32, 'LLM governance on Databricks, explained', 39, INK, True)
text(97, 84, 'Every model request goes through Unity Gateway. Governed by Unity Catalog.', 20, MUTED)
pill(1126, 40, 'DEC 2026', fill='#203C43')
label(40, 140, 'WHO CALLS')
label(950, 140, 'WHERE IT RUNS · WHO PAYS')

DIM = {GOLD: '#5E4A2E', MINT: '#2E5550', RED: '#5E2E2A'}
for pts, color in PATHS.values():
    line(pts, DIM[color], 2)

# Left: the callers. Coding and work agents, plus your own apps and agents.
CALLERS = [
    ('Claude Code', 'anthropic', 'ug claude', 'CLI · your terminal'),
    ('Claude desktop', 'anthropic', 'ug configure --agents claude', 'Code and Cowork tabs'),
    ('Other coding agents', None, 'ug codex · gemini · copilot', 'Codex, Gemini CLI, Copilot, Pi'),
    ('Apps and agents', 'databricks-apps', '/ai-gateway/mlflow/v1', 'Agent Bricks · Apps · SDK'),
]
def caller_card(k, draw=None):
    title, mark, code, body = CALLERS[k]
    y = CALLER_Y[k]
    rect(40, y, 290, 140, CARD, draw=draw)
    rect(56, y+16, 36, 36, '#102C34', 9, draw=draw)
    text(104, y+23, title, 18, INK, True, draw=draw, limit=326)
    text(56, y+70, code, 11.5, MINT, mono=True, draw=draw, limit=326)
    text(56, y+96, body, 13, MUTED, draw=draw, limit=326)
for k, (title, mark, code, body) in enumerate(CALLERS):
    caller_card(k)
    if mark:
        icon(mark, 61, CALLER_Y[k]+21, 26)
    else:
        text(74 - width('</>', 12, True, True)/2, CALLER_Y[k]+27, '</>', 12, GOLD, True, True)

# Centre: Unity Gateway and the seven checks every request passes.
rect(400, 165, 480, 600, PANEL, 22, outline='#5A2A26')
pill_w = width('Unity Gateway', 20, True) + 72
rect(640-pill_w/2, 148, pill_w, 38, '#0E252B', 19, outline='#5A2A26')
icon('unity-ai-gateway', 640-pill_w/2+14, 152, 30)
text(640-pill_w/2+54, 157, 'Unity Gateway', 20, INK, True)
uc_w = width('Model = UC securable', 11, True) + 34
rect(864-uc_w, 194, uc_w, 22, '#4A2629', 11)
icon('unity-catalog', 864-uc_w+6, 197, 16)
text(864-uc_w+26, 199, 'Model = UC securable', 11, ROWTXT, True)

STAGES = [
    ('Identify', 'OAuth or PAT → user · service principal · group'),
    ('Authorize', 'Unity Catalog: USE CATALOG · USE SCHEMA · EXECUTE'),
    ('Rate limit', 'QPM / TPM per service, user or group → 429'),
    ('Budget', 'Daily / monthly per user → alert or block'),
    ('Guardrails', 'Jailbreak · unsafe content · sensitive data'),
    ('Route', 'Destination · traffic split · fallback model'),
    ('Log', 'usage · cost · inference tables'),
]
ROW_RGB = (58, 30, 33)
def tint(rgb, h):
    return (*[int(r0 + (c0-r0)*.35*h) for r0, c0 in zip(ROW_RGB, rgb)], 255)
def stage_row(k, fill=ROW, draw=None, badge='#4A2629', badge_ink=ROWTXT, title_ink=INK, sub_ink=ROWTXT):
    y = STAGE_Y[k]
    title, sub = STAGES[k]
    rect(416, y, 448, 60, fill, 14, draw=draw)
    (draw or d).ellipse((428*S, (y+16)*S, 456*S, (y+44)*S), fill=badge)
    num = str(k+1)
    text(442 - width(num, 14, True)/2, y+22, num, 14, badge_ink, True, draw=draw)
    text(470, y+11, title, 16, title_ink, True, draw=draw)
    text(470, y+35, sub, 12.5, sub_ink, draw=draw, limit=824)
    if title == 'Guardrails':
        pill(570, y+9, 'BETA', fill='#4A2629', color=GOLD, size=10.5, h=21, draw=draw)
for k in range(len(STAGES)):
    stage_row(k)

# Right: where the model runs and who bills the tokens.
DESTS = [
    ('Databricks-hosted', 'model-serving', 'system.ai.claude-sonnet-5-5', 'Billed by Databricks · DBUs', 'MODE 1'),
    ('Your Anthropic key', 'anthropic', 'model provider service', 'Billed by Anthropic · API', 'MODE 2'),
    ('Claude subscription', 'anthropic', 'relayed · caller OAuth', 'Billed to Pro, Max, Team, Ent.', 'MODE 3'),
]
for k, (title, mark, code, body, tag) in enumerate(DESTS):
    y = DEST_Y[k]
    rect(950, y, 290, 140, CARD)
    rect(966, y+16, 36, 36, '#102C34', 9)
    icon(mark, 971, y+21, 26)
    text(1014, y+16, title, 16, INK, True, limit=1232)
    pill(1014, y+38, tag, color=GOLD, size=10.5, h=20)
    text(966, y+72, code, 11.5, MINT, mono=True, limit=1232)
    text(966, y+98, body, 13, MUTED, limit=1232)
y = DEST_Y[3]
rect(950, y, 290, 135, '#2A171A', outline='#5A2A26')
text(966, y+16, 'Stopped at the gate', 16, INK, True)
text(966, y+48, 'blocked · budget exhausted', 11.5, '#F2A79B', mono=True, limit=1232)
text(966, y+74, 'No model call, no tokens spent.', 13, ROWTXT, limit=1232)
text(966, y+96, 'Resets with the period or an admin.', 13, ROWTXT, limit=1232)

# Bottom strip: what every answered request leaves behind.
rect(40, 785, 1200, 66, '#F6F3EC')
icon('system-tables', 56, 797, 36)
text(104, 795, 'Logged', 22, '#142E36', True)
text(104, 823, 'per request, per person', 13, '#36545E')
label(292, 795, 'DEV-3 · DAILY BUDGET', '#36545E', 11)
METER = (292, 814, 220, 20)
def draw_meter(fill_ratio, draw=None):
    x, y, w, h = METER
    rect(x, y, w, h, '#E2DACD', 6, draw=draw)
    fw = max(8, w*fill_ratio)
    color = (201, 83, 61, 255) if fill_ratio >= .999 else (226, 160, 60, 255) if fill_ratio > .8 else (60, 150, 130, 255)
    rect(x, y, fw, h, color, 6, draw=draw)
    pct = f'{int(round(fill_ratio*100))} %'
    rect(x+w+8, y-2, 52, 24, '#F6F3EC', 4, draw=draw)
    text(x+w+12, y+2, pct, 13, '#142E36', True, draw=draw)
draw_meter(.55)
CHIPS = []
x = 600
for value in ['system.ai_gateway.usage', 'system.ai_gateway.cost', 'inference table']:
    w = width(value, 12, True, True) + 24
    CHIPS.append((x, w, value))
    x += w + 8
assert x <= 1234, x
def draw_chips(hot, draw=None):
    for (x, w, value), h in zip(CHIPS, hot):
        rect(x, 805, w, 28, (60, 150, 130, int(140+115*h)) if h else '#E9E2D6', 14, draw=draw)
        text(x+12, 812, value, 12, INK if h else '#1F4A44', True, True, draw=draw)
draw_chips([0, 0, 0])

# Signature.
icon('databricks', 40, 883, 34)
text(86, 880, 'Daniel DataShow', 18, INK, True)
rect(86, 906, 18, 18, '#2D6A8A', 4)
text(90, 907, 'in', 13, INK, True)
text(110, 907, 'linkedin.com/in/danielportugalr', 14, MINT, True)
note = 'Conceptual flows • docs checked 17 Dec 2026 • illustrative users'
text(1240-width(note, 14), 898, note, 14, MUTED)

base = im.resize((1280, 960), Image.Resampling.LANCZOS)
base.save(ROOT/'src/assets/llm-governance-explained.png', optimize=True)
base.save(OUT/'llm-governance-explained.png', optimize=True)

# ---------- Animation ----------
def at_path(pts, t):
    t = min(max(t, 0), 1)
    lengths = [math.dist(a, b) for a, b in zip(pts, pts[1:])]
    v = t*sum(lengths)
    for a, b, length in zip(pts, pts[1:], lengths):
        if v <= length:
            return a[0]+(b[0]-a[0])*v/length, a[1]+(b[1]-a[1])*v/length
        v -= length
    return pts[-1]
def window(t, a, b):
    return (t-a)/(b-a) if a <= t <= b else None
def ease(p):
    p = min(max(p, 0), 1)
    return p*p*(3-2*p)
def bump(t, a, b):
    """0 → 1 → 0 across [a, b], used for glows."""
    p = window(t, a, b)
    return 0 if p is None else math.sin(math.pi*p)

def comet(a, name, p, reverse=False, rgb=None):
    pts, color = PATHS[name]
    if reverse:
        pts = pts[::-1]
    rgb = rgb or RGB[color]
    head = ease(p)
    upto = [at_path(pts, head*k/24) for k in range(25)]
    a.line([(x*S, y*S) for x, y in upto], fill=(*rgb, 150), width=3*S, joint='curve')
    for k in range(9, -1, -1):
        x, y = at_path(pts, head - k*.035)
        r = 6 - k*.45
        a.ellipse(((x-r)*S, (y-r)*S, (x+r)*S, (y+r)*S), fill=(*rgb, int(255*(1-k/10)**1.6)))
    x, y = at_path(pts, head)
    for r, al in [(16, 22), (11, 50), (7, 255)]:
        a.ellipse(((x-r)*S, (y-r)*S, (x+r)*S, (y+r)*S), fill=(*rgb, al))
    a.ellipse(((x-3)*S, (y-3)*S, (x+3)*S, (y+3)*S), fill=(255, 255, 255, 255))
def glow_box(a, box, rgb, amount, r=18):
    if amount <= 0:
        return
    x0, y0, x1, y1 = box
    for grow, al in [(6, 30), (3, 70), (0, 230)]:
        a.rounded_rectangle(((x0-grow)*S, (y0-grow)*S, (x1+grow)*S, (y1+grow)*S), radius=(r+grow)*S,
                            outline=(*rgb, int(al*amount)), width=2*S)
def mark(a, k, ok, alpha):
    """Tick or cross at the right end of a stage row."""
    cx, cy = 840, STAGE_Y[k] + 30
    rgb = RGB[MINT] if ok else RGB[RED]
    a.ellipse(((cx-12)*S, (cy-12)*S, (cx+12)*S, (cy+12)*S), fill=(*rgb, alpha))
    ink = (20, 40, 36, alpha)
    if ok:
        a.line([((cx-6)*S, cy*S), ((cx-2)*S, (cy+5)*S), ((cx+6)*S, (cy-5)*S)], fill=ink, width=3*S, joint='curve')
    else:
        a.line([((cx-5)*S, (cy-5)*S), ((cx+5)*S, (cy+5)*S)], fill=ink, width=3*S)
        a.line([((cx-5)*S, (cy+5)*S), ((cx+5)*S, (cy-5)*S)], fill=ink, width=3*S)

# Three requests, one per third of the loop.
REQUESTS = [
    dict(start=.00, caller=0, dest=0, who='dev-1', what='Claude Code → Databricks-hosted'),
    dict(start=.31, caller=1, dest=2, who='dev-2', what='Claude desktop → own subscription'),
    dict(start=.62, caller=2, dest=None, who='dev-3', what='Codex · over daily budget'),
]
STEP = .02  # time between stage checks

frames = []
for i in range(N):
    t = i/N
    layer = Image.new('RGBA', im.size)
    a = ImageDraw.Draw(layer)
    fade = 1 if t < .93 else max(0, 1-(t-.93)/.06)
    alpha = int(255*fade)

    # Ambient traffic keeps the request paths alive at low intensity.
    for k, name in enumerate(['in_0', 'in_1', 'in_2', 'in_3', 'out_0', 'out_1', 'out_2']):
        pts, color = PATHS[name]
        x, y = at_path(pts, (t*2 + k*.17) % 1)
        a.ellipse(((x-2.5)*S, (y-2.5)*S, (x+2.5)*S, (y+2.5)*S), fill=(*RGB[color], 80))

    # The daily budget of dev-3 fills up during the loop and hits 100 % before request 3.
    fill = .55 + .45*ease((t-.08)/.66)
    if t > .93:
        fill = .55 + .45*(1-ease((t-.93)/.06))
    draw_meter(fill, a)

    for n, rq in enumerate(REQUESTS):
        o = rq['start']
        end = o + .3
        if not (o <= t < end + .02):
            continue
        blocked = rq['dest'] is None
        live = min(1, (t-o)/.02, max(0, (end+.02-t)/.03)) * fade
        al = int(255*live)

        # Header line names the request in flight.
        rect(414, 194, 860-uc_w-414, 22, PANEL, 4, draw=a)
        text(416, 198, f"{rq['who']} · {rq['what']}", 11, (*RGB[GOLD], al), True, draw=a, limit=858-uc_w)

        # 1 · the caller sends the request.
        c = rq['caller']
        glow_box(a, (40, CALLER_Y[c], 330, CALLER_Y[c]+140), RGB[GOLD], bump(t, o, o+.08))
        p = window(t, o+.01, o+.06)
        if p is not None:
            comet(a, f'in_{c}', p)

        # 2 · the stages check it in order.
        last = 3 if blocked else 5
        for k in range(last+1):
            s0 = o + .06 + k*STEP
            if t < s0:
                continue
            ok = not (blocked and k == last)
            h = bump(t, s0, s0+.04)
            if h:
                rgb = RGB[GOLD] if ok else RGB[RED]
                stage_row(k, tint(rgb, h), a,
                          badge=(*rgb, 255), badge_ink=(60, 35, 10, 255))
            mark(a, k, ok, int(255*min(1, (t-s0)/.015)*live))

        if blocked:
            # 3 · budget exhausted: the request is turned away before any model call.
            s = o + .06 + last*STEP
            p = window(t, s+.01, s+.06)
            if p is not None:
                comet(a, 'block', p)
            glow_box(a, (950, DEST_Y[3], 1240, DEST_Y[3]+135), RGB[RED], bump(t, s+.04, s+.16))
            glow_box(a, (40, CALLER_Y[c], 330, CALLER_Y[c]+140), RGB[RED], bump(t, s+.08, s+.2))
            continue

        # 3 · routed to its destination, which answers.
        s = o + .06 + 5*STEP
        dname = f"out_{rq['dest']}"
        p = window(t, s, s+.045)
        if p is not None:
            comet(a, dname, p)
        dy = DEST_Y[rq['dest']]
        glow_box(a, (950, dy, 1240, dy+140), RGB[GOLD], bump(t, s+.03, s+.12))
        p = window(t, s+.06, s+.1)
        if p is not None:
            comet(a, dname, p, reverse=True, rgb=RGB[MINT])

        # 4 · logged and attributed; the answer reaches the caller.
        s7 = s + .1
        if t >= s7:
            h = bump(t, s7, s7+.05)
            if h:
                stage_row(6, tint(RGB[MINT], h), a,
                          badge=(*RGB[MINT], 255), badge_ink=(20, 40, 36, 255))
            mark(a, 6, True, int(255*min(1, (t-s7)/.015)*live))
        p = window(t, s7, s7+.04)
        if p is not None:
            comet(a, 'log', p)
        draw_chips([bump(t, s7+.03, s7+.11), bump(t, s7+.04, s7+.12), bump(t, s7+.05, s7+.13)], a)
        glow_box(a, (40, CALLER_Y[c], 330, CALLER_Y[c]+140), RGB[MINT], bump(t, s7, s7+.1))

    frame = Image.alpha_composite(im.convert('RGBA'), layer).convert('RGB')
    frames.append(frame.resize((1280, 960), Image.Resampling.LANCZOS))

PICKS = [6, 16, 26, 36, 52, 62, 72, 98, 104, 112, 124, 140]
palette = Image.new('RGB', (1280, 960*len(PICKS)))
for k, idx in enumerate(PICKS):
    palette.paste(frames[idx], (0, 960*k))
palette = palette.quantize(colors=255, method=Image.Quantize.MEDIANCUT)
indexed = [frame.quantize(palette=palette, dither=Image.Dither.NONE) for frame in frames]
indexed[0].save(OUT/'llm-governance-explained.gif', save_all=True, append_images=indexed[1:],
                duration=80, loop=0, optimize=True, disposal=1)
with Image.open(OUT/'llm-governance-explained.gif') as gif:
    assert gif.size == (1280, 960) and gif.n_frames == N
    assert gif.info.get('loop') == 0
    total = 0
    for i in range(gif.n_frames):
        gif.seek(i)
        total += gif.info['duration']
    assert total == 12000
print(f'GIF: {N} frames, 12 s, {(OUT/"llm-governance-explained.gif").stat().st_size/1024/1024:.2f} MiB')
