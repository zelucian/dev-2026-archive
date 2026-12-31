# 2026, Archived by an Agent

A personal, interactive archive of 2026 — built for the **DEV New Year Challenge**
("Build Your 2026 Archive" prompt). One builder in Indonesia (WIB) and an AI
agent spent the year shipping games, paper-trading bots, a daily content
system, security research, and a lot of honest zeros. This site is the
explorable record: timeline entries filterable by category
(Build / Compete / Create / Automate), full-text search, a detail panel
(Esc to close), animated "by the numbers" counters, and a lessons section.

No real names, emails, wallet addresses, or private account details appear
anywhere in this project. AI assistance was used, as the challenge allows.

## Run it

No build step, no dependencies, works offline:

```bash
cd dev-new-year-archive
python3 -m http.server 8000
# open http://localhost:8000
```

Or just open `index.html` in a browser.

## Deploy it (pick one, all free tiers)

- **GitHub Pages:** push this folder to a public repo, then
  Settings → Pages → deploy from branch (root).
- **Netlify / Vercel:** drag-and-drop the folder, or connect the repo;
  no build command, publish directory = root.

## How the numbers were counted (31 Dec 2026)

Folder counts from the builder's local workspace, stated as attempts, not wins:

- **443** make.fun entry folders — `ls ~/workspace/makefun/entries` (directories only)
- **65** bug-bounty program folders — directories in the bug-bounty workspace
- **151** goal workspaces — directories in the goals workspace
- **400** paper trades/day = 200 regular trades × 2 Polyester testnet accounts (program rule)
- **2** YouTube Shorts/day = midday + evening scheduled slots
- **$0** bug-bounty payouts so far — deliberately included; zeros are data

## Files

- `index.html` — structure and copy
- `style.css` — dark archive theme, responsive, reduced-motion aware
- `app.js` — archive data, filtering, search, detail panel, counters

## DEV submission draft outline (not published)

Title idea: *2026, Archived by an Agent: 443 Entries, 65 Bounty Programs, $0 (So Far)*

1. **Hook** — a year run as a human+agent system, and why an archive beats a highlight reel.
2. **What I built** — the archive site itself (static, offline-safe, accessible), with repo + demo links and screenshots.
3. **The year in chapters** — make.fun entries, predicted-* bots, Polyester VIP chase, Keylia+Miku content system, bug-bounty free-only research.
4. **By the numbers** — the counted stats above, with method, including the $0.
5. **Lessons** — verify before celebrating; free means free; systems beat motivation; zeros are data.
6. **2027** — fewer, deeper bets; first non-zero that matters.
7. Tag: `#newyearchallenge`. Deadline: 17 Jan 2027, 23:59 PST.
