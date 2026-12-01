#!/usr/bin/env python3
"""21-day habit tracker.

Logs a check-in (optional) and regenerates:
  - assets/streak-light.svg and assets/streak-dark.svg (GitHub-style streak card)
  - the tracker section of README.md (between the TRACKER markers)

Usage:
  python scripts/update.py                      refresh only
  python scripts/update.py --checkin            check in for today
  python scripts/update.py --checkin --date 2026-12-03   backfill a past day
Standard library only (Python 3.9+).
"""
import argparse
import json
import math
import re
from datetime import date, datetime, timedelta, timezone
from pathlib import Path
from xml.sax.saxutils import escape
import textwrap

ROOT = Path(__file__).resolve().parent.parent
CONFIG = ROOT / "habit.json"
QUOTES = ROOT / "quotes.json"
LOG = ROOT / "data" / "checkins.json"
README = ROOT / "README.md"
ASSETS = ROOT / "assets"

START_MARK = "<!-- TRACKER:START -->"
END_MARK = "<!-- TRACKER:END -->"

THEMES = {
    "light": dict(bg="#ffffff", border="#d0d7de", panel="#f6f8fa", text="#1f2328", muted="#59636e",
                  line="rgba(31,35,40,0.08)", accent="#0969da", green="#1a7f37",
                  flame="#f97316", flame2="#fbbf24",
                  levels=["#ebedf0", "#9be9a8", "#40c463", "#30a14e", "#216e39"]),
    "dark": dict(bg="#0d1117", border="#30363d", panel="#151b23", text="#e6edf3", muted="#9198a1",
                 line="rgba(240,246,252,0.10)", accent="#4493f8", green="#3fb950",
                 flame="#fb923c", flame2="#fbbf24",
                 levels=["#161b22", "#0e4429", "#006d32", "#26a641", "#39d353"]),
}
FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif"
SERIF = "'Iowan Old Style','Palatino Linotype',Georgia,serif"


def fmt(d):
    return f"{d:%b} {d.day}"


def today_in(tz_name):
    try:
        from zoneinfo import ZoneInfo
        return datetime.now(ZoneInfo(tz_name)).date()
    except Exception:
        return datetime.now(timezone.utc).date()


def load():
    cfg = json.loads(CONFIG.read_text(encoding="utf-8"))
    quotes = json.loads(QUOTES.read_text(encoding="utf-8"))
    done = set(json.loads(LOG.read_text(encoding="utf-8"))) if LOG.exists() else set()
    return cfg, quotes, done


def analyse(start, quotes, done_dates, today):
    N = len(quotes)
    ti = (today - start).days
    days, run = [], 0
    for i in range(N):
        d = start + timedelta(days=i)
        done = d.isoformat() in done_dates
        run = run + 1 if done else 0
        level = 0 if not done else (4 if run >= 14 else 3 if run >= 7 else 2 if run >= 3 else 1)
        state = "done" if done else "missed" if i < ti else "today" if i == ti else "future"
        days.append(dict(i=i, date=d, done=done, level=level, state=state))

    runs, s = [], None
    for dd in days:
        if dd["done"] and s is None:
            s = dd["i"]
        if not dd["done"] and s is not None:
            runs.append((s, dd["i"] - 1))
            s = None
    if s is not None:
        runs.append((s, N - 1))

    longest = max(runs, key=lambda r: r[1] - r[0], default=None)
    end = min(ti, N - 1)
    if 0 <= ti < N and end >= 0 and not days[end]["done"]:
        end -= 1  # today still in progress: streak is alive until the day ends
    current = next((r for r in runs if r[1] == end), None) if end >= 0 else None
    return N, ti, days, longest, current


def run_range(days, run):
    if not run:
        return None
    a, b = days[run[0]]["date"], days[run[1]]["date"]
    return fmt(a) if a == b else f"{fmt(a)} – {fmt(b)}"


def run_len(run):
    return run[1] - run[0] + 1 if run else 0


def render_svg(t, c):
    W, H = 760, 428
    L = t["levels"]
    o = []
    a = o.append
    a(f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" '
      f'role="img" aria-label="{escape(c["aria"], {chr(34): "&quot;"})}" font-family="{FONT}">')
    a(f'<rect x="0.5" y="0.5" width="{W-1}" height="{H-1}" rx="10" fill="{t["bg"]}" stroke="{t["border"]}"/>')

    # ---- top: three streak stats (like the GitHub streak card) ----
    colx = [W / 6, W / 2, 5 * W / 6]
    for x in (W / 3, 2 * W / 3):
        a(f'<line x1="{x}" y1="28" x2="{x}" y2="176" stroke="{t["border"]}"/>')

    def stat(x, big, label, sub, color):
        a(f'<text x="{x}" y="96" text-anchor="middle" font-size="40" font-weight="700" fill="{color}">{big}</text>')
        a(f'<text x="{x}" y="148" text-anchor="middle" font-size="16" font-weight="600" fill="{t["text"]}">{label}</text>')
        a(f'<text x="{x}" y="167" text-anchor="middle" font-size="12" fill="{t["muted"]}">{escape(sub)}</text>')

    stat(colx[0], c["total"], "Total check-ins", f'of {c["N"]} days', t["text"])
    stat(colx[2], c["longest_n"], "Longest streak", c["longest_rng"] or "No streak yet", t["text"])

    cx, cy, r = colx[1], 80, 44
    circ = 2 * math.pi * r
    prog = circ * min(1, c["current_n"] / c["N"])
    a(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="{L[0]}" stroke-width="6"/>')
    if prog > 0:
        a(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="{t["flame"]}" stroke-width="6" '
          f'stroke-linecap="round" stroke-dasharray="{prog:.2f} {circ:.2f}" transform="rotate(-90 {cx} {cy})"/>')
    a(f'<circle cx="{cx}" cy="{cy - r}" r="18" fill="{t["bg"]}"/>')
    a(f'<g transform="translate({cx},{cy - r})">'
      f'<path fill="{t["flame"]}" d="M0 -16 C3 -10 11 -6 11 3 C11 10 6 15 0 15 C-6 15 -11 10 -11 3 C-11 -2 -8 -6 -5 -8 C-5 -4 -3 -2 -1 -2 C-1 -8 -2 -12 0 -16 Z"/>'
      f'<path fill="{t["flame2"]}" d="M0 2 C3 5 5 7 5 10 C5 13 3 15 0 15 C-3 15 -5 13 -5 10 C-5 7 -2 5 0 2 Z"/></g>')
    a(f'<text x="{cx}" y="{cy + 12}" text-anchor="middle" font-size="34" font-weight="700" fill="{t["text"]}">{c["current_n"]}</text>')
    a(f'<text x="{cx}" y="148" text-anchor="middle" font-size="16" font-weight="600" fill="{t["flame"]}">Current streak</text>')
    a(f'<text x="{cx}" y="167" text-anchor="middle" font-size="12" fill="{t["muted"]}">{escape(c["current_rng"] or "Check in to start")}</text>')

    a(f'<line x1="24" y1="196" x2="{W-24}" y2="196" stroke="{t["border"]}"/>')

    # ---- bottom-left: calendar-aligned contribution grid ----
    start, days, ti = c["start"], c["days"], c["ti"]
    first_sun = start - timedelta(days=(start.weekday() + 1) % 7)
    gx, gy, cell, pitch = 64, 226, 20, 24
    for row, name in ((1, "Mon"), (3, "Wed"), (5, "Fri")):
        a(f'<text x="{gx-10}" y="{gy + row*pitch + 14}" text-anchor="end" font-size="10" fill="{t["muted"]}">{name}</text>')
    last_month = None
    for dd in days:
        d = dd["date"]
        row = (d.weekday() + 1) % 7
        col = (d - first_sun).days // 7
        x, y = gx + col * pitch, gy + row * pitch
        if (row == 0 or dd["i"] == 0) and d.month != last_month:
            a(f'<text x="{x}" y="{gy - 8}" font-size="11" fill="{t["muted"]}">{d:%b}</text>')
            last_month = d.month
        fill = L[dd["level"]] if dd["done"] else L[0]
        op = ' opacity="0.45"' if dd["state"] == "future" else ""
        is_today = dd["i"] == ti  # outline today even once it is checked in
        stroke, sw = (t["accent"], 2) if is_today else (t["line"], 1)
        label = {"done": "checked in", "missed": "missed", "today": "today", "future": "upcoming"}[dd["state"]]
        a(f'<rect x="{x}" y="{y}" width="{cell}" height="{cell}" rx="3" fill="{fill}" stroke="{stroke}" '
          f'stroke-width="{sw}"{op}><title>{fmt(d)}: {label}</title></rect>')

    # legend
    lx, ly = 24, 414
    a(f'<text x="{lx}" y="{ly}" font-size="11" fill="{t["muted"]}">Less</text>')
    for k in range(5):
        a(f'<rect x="{lx + 32 + k*15}" y="{ly - 10}" width="11" height="11" rx="2" fill="{L[k]}" stroke="{t["line"]}"/>')
    a(f'<text x="{lx + 32 + 5*15 + 4}" y="{ly}" font-size="11" fill="{t["muted"]}">More</text>')

    # ---- bottom-right: quote of the day ----
    px, py, pw, ph = 232, 216, W - 24 - 232, 186
    a(f'<rect x="{px}" y="{py}" width="{pw}" height="{ph}" rx="8" fill="{t["panel"]}" stroke="{t["border"]}"/>')
    a(f'<text x="{px+24}" y="{py+32}" font-size="13" font-weight="600" fill="{t["muted"]}">{escape(c["heading"])}</text>')
    lines = textwrap.wrap(c["quote"], 44)
    tsp = "".join(f'<tspan x="{px+24}" dy="{0 if k == 0 else 29}">{escape(ln)}</tspan>' for k, ln in enumerate(lines))
    a(f'<text x="{px+24}" y="{py+70}" font-size="20" fill="{t["text"]}" font-family="{SERIF}">{tsp}</text>')
    a(f'<text x="{px+24}" y="{py+ph-40}" font-size="13" fill="{t["muted"]}">Habit: {escape(c["habit"] or "not set")}</text>')
    if c["status"]:
        col = t["green"] if c["checked_today"] else t["muted"]
        a(f'<circle cx="{px+29}" cy="{py+ph-19}" r="4.5" fill="{col}"/>')
        a(f'<text x="{px+40}" y="{py+ph-15}" font-size="13" font-weight="600" fill="{col}">{c["status"]}</text>')
    a("</svg>")
    return "\n".join(o)


def readme_block(c, quotes):
    icons = {"done": "✅", "missed": "❌", "today": "⏳", "future": "▫️"}
    rows = [f'| {d["i"]+1} | {fmt(d["date"])} | {icons[d["state"]]} | {quotes[d["i"]]} |' for d in c["days"]]
    status = f' — {c["status"]}' if c["status"] else ""
    return "\n".join([
        '<p align="center">',
        "  <picture>",
        '    <source media="(prefers-color-scheme: dark)" srcset="assets/streak-dark.svg">',
        f'    <img alt="{c["aria"]}" src="assets/streak-light.svg" width="760">',
        "  </picture>",
        "</p>",
        "",
        f'**{c["heading"]}**{status}  ',
        f'Habit: **{c["habit"] or "not set"}**',
        "",
        f'> {c["quote"]}',
        "",
        '<p align="center"><a href="../../actions/workflows/habit.yml"><b>Check in for today</b></a> '
        "(Run workflow, then Run workflow again)</p>",
        "",
        "<details>",
        "<summary>All 21 days and their quotes</summary>",
        "",
        "| Day | Date | Status | Quote |",
        "|---:|---|:---:|---|",
        *rows,
        "",
        "</details>",
    ])


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--checkin", action="store_true", help="log a check-in")
    ap.add_argument("--date", help="day to check in for, YYYY-MM-DD (default: today)")
    ap.add_argument("--today", help="override today's date (testing)")
    args = ap.parse_args()

    cfg, quotes, done = load()
    start = date.fromisoformat(cfg["start_date"])
    today = date.fromisoformat(args.today) if args.today else today_in(cfg.get("timezone", "UTC"))
    N = len(quotes)
    end = start + timedelta(days=N - 1)

    note = None
    logged = False
    if args.checkin:
        d = date.fromisoformat(args.date) if args.date else today
        if not start <= d <= end:
            note = f"{d} is outside the challenge ({start} to {end}). Nothing logged."
        elif d > today:
            note = f"{d} is in the future. Nothing logged."
        elif d.isoformat() in done:
            note = f"Already checked in for {fmt(d)}."
        else:
            done.add(d.isoformat())
            logged = True
            LOG.parent.mkdir(exist_ok=True)
            LOG.write_text(json.dumps(sorted(done), indent=2) + "\n", encoding="utf-8")

    N, ti, days, longest, current = analyse(start, quotes, done, today)
    total = sum(d["done"] for d in days)

    if ti < 0:
        n, heading = 1, f"Starts {fmt(start)}"
    elif ti >= N:
        n, heading = N, "Challenge complete" if total == N else "Challenge ended"
    else:
        n, heading = ti + 1, f"Day {ti+1} of {N}"
    in_window = 0 <= ti < N
    checked_today = in_window and days[ti]["done"]

    ctx = dict(
        N=N, start=start, ti=ti, days=days, total=total, heading=heading, quote=quotes[n - 1],
        habit=cfg.get("habit", ""), checked_today=checked_today,
        status=("Checked in today" if checked_today else "Not checked in yet") if in_window else "",
        current_n=run_len(current), current_rng=run_range(days, current),
        longest_n=run_len(longest), longest_rng=run_range(days, longest),
    )
    ctx["aria"] = f'{cfg.get("habit", "Habit")}: {total} of {N} days done, current streak {ctx["current_n"]}, longest {ctx["longest_n"]}'

    ASSETS.mkdir(exist_ok=True)
    for name, theme in THEMES.items():
        (ASSETS / f"streak-{name}.svg").write_text(render_svg(theme, ctx), encoding="utf-8")

    text = README.read_text(encoding="utf-8")
    pat = re.compile(re.escape(START_MARK) + r".*?" + re.escape(END_MARK), re.DOTALL)
    if not pat.search(text):
        raise SystemExit(f"README.md is missing the {START_MARK} / {END_MARK} markers.")
    block = f"{START_MARK}\n{readme_block(ctx, quotes)}\n{END_MARK}"
    README.write_text(pat.sub(lambda m: block, text), encoding="utf-8")

    if note:
        print(note)
    elif logged:
        print(f"✅ Day {n}/{N} checked in · {ctx['current_n']}-day streak")
    else:
        print(f"🔄 Refresh tracker · {total}/{N} days done")


if __name__ == "__main__":
    main()
