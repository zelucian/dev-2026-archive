"use strict";
const ENTRIES = [
 {period:"All year",cat:"Build",title:"A year of agent-assisted building",body:"The operating model for 2026: a human sets scope, budget and taste; an AI agent researches, builds, schedules and reports. Guardrails first — free-only bounties, no real-money trading, verify live state before reporting it.",outcome:"Outcome: a repeatable system, not a single project."},
 {period:"Nov–Dec 2026",cat:"Compete",title:"make.fun bounty entries, by the hundreds",body:"Dozens of submitted entries across games, tools and trading bots, from an entry workspace holding 443 folders at year end. Each round: read the rules, build in a recorded session, self-judge at least three rounds, then submit early and iterate.",outcome:"Outcome: volume of attempts; results still being judged. Pool under $100? Skipped by rule."},
 {period:"Dec 2026",cat:"Build",title:"Predicted-* paper trading bots",body:"A family of paper-money bots for crypto, stocks, forex, options and perps prediction races — momentum strategies, flatten-before-deadline logic, and live watchers that restart a dead bot without double-buying.",outcome:"Outcome: paper equity tracked to the cent; one final flatten missed because a bot died first. Lesson logged."},
 {period:"Dec 2026",cat:"Automate",title:"Polyester testnet: 400 paper trades a day",body:"Two testnet accounts, exactly 200 regular spot trades each per day, analysis-first, chasing VIP tiers on settled volume. Daily claims became churn fuel, burned down to a $100 equity floor.",outcome:"Outcome: both accounts reached VIP 4; VIP 5 in reach for one, honestly out of reach for the other."},
 {period:"All year",cat:"Create",title:"Keylia + Miku: a daily content system",body:"Instagram, Threads and TikTok managed as one system: a six-slot feed pattern, three Threads posts a day, engagement caps, and a white cat named Miku who must look like herself in every frame. Face accuracy: zero tolerance.",outcome:"Outcome: a small but growing audience, and a strict exact-design rule for affiliate posts."},
 {period:"All year",cat:"Create",title:"YouTube Shorts, twice a day",body:"Midday and evening Shorts with burned-in subtitles matched to source speech, copyright checks on every upload, and a same-day guard so the quota is never double-counted.",outcome:"Outcome: rhythm kept; audience geography learned the hard way — 94.7% Indonesian viewers shapes which campaigns can pay."},
 {period:"All year",cat:"Compete",title:"Bug bounty research, free-only",body:"65 program folders of scope checks, deployed-vs-HEAD verification, and honest UNTESTED labels where the decisive code was unreachable. Every program verified truly free — any fee, deposit or paid server means skip.",outcome:"Outcome: $0 paid so far. No fabricated proofs, no false positives shipped."},
 {period:"Dec 2026",cat:"Compete",title:"GitHub Actions security tests",body:"Eight hypotheses about fork pull-request workflows tested in self-owned lab repos with a collaborator account: token permissions, cache poisoning, artifact trust.",outcome:"Outcome: 0 confirmed. Several elegant theories died against real runner behaviour — exactly what labs are for."},
 {period:"Late Dec 2026",cat:"Automate",title:"Kin ID mining every six hours",body:"A phone-mining app that would not log in for days, finally tamed via an emulator, a saved session, and a six-hour restart schedule. About 1.8 KYN per session at the current rate.",outcome:"Outcome: tiny yield, fully automated. Referral math documented before chasing it."},
 {period:"Dec 2026",cat:"Compete",title:"Advent of 0G: seven doors",body:"A December advent calendar of on-chain doors, stamps and lanterns, finished at 6 of 7 stamps with the last one pending at year end.",outcome:"Outcome: reward was compute credit only — and the honest verdict was: not worth January effort. Stopped on purpose."},
 {period:"Dec 2026",cat:"Build",title:"Testnet quests & faucet archaeology",body:"Solana and EVM testnet quests with a burner wallet that never touches real assets: API-first auth where the UI had no WalletConnect, faucet claims, passport gates blocked at socials.",outcome:"Outcome: some gates stay shut; the workaround playbook got much better."},
 {period:"Dec 2026",cat:"Create",title:"Painterly anime video",body:"A Shinkai-style summer scene — girl, cat, sea cliff, rice fields, giant cumulus — rebuilt across four clips with one locked character reference after version one came back too dark and inconsistent.",outcome:"Outcome: brighter, consistent v2 awaiting a final verdict."},
 {period:"Dec 2026",cat:"Create",title:"Samsung SEA clip campaign",body:"A free-to-join short-video campaign: 11–19 second vertical clips, one phone feature each, professional-ad style, generated moving visuals instead of slideshows.",outcome:"Outcome: test clips iterated; nothing posted until it stops looking like a slideshow."},
 {period:"Nov 2026",cat:"Build",title:"Games in a weekend, repeatedly",body:"Kart racers, escape rooms, cooking games, roguelike deckbuilders, an open-world vale — small complete games built under bounty deadlines with local validation before every submit.",outcome:"Outcome: a reusable game-jam pipeline: template, judge rounds, bundle, submit."},
 {period:"All year",cat:"Automate",title:"The watcher fleet",body:"Scheduled jobs that watch prices, deadlines, inboxes, notifications and bot heartbeats — and stay silent when nothing changed. Silence is a feature; repeated no-change reports are a bug.",outcome:"Outcome: 151 goal workspaces at year end, each with its own state and playbook."},
 {period:"Dec 2026",cat:"Build",title:"Boost X rounds",body:"Daily $100 quote-post rounds with exact texts and specific target posts, mapped one-to-one so nothing is posted to the wrong thread. The human posts; the agent verifies and submits.",outcome:"Outcome: some rounds skipped on purpose. A skipped round beats a rushed wrong one."},
 {period:"All year",cat:"Create",title:"Clipping experiments",body:"Stream clips with subtitles for GTA VI and creator campaigns, tracked against payout gates like audience geography and minimum counted views.",outcome:"Outcome: $0 earned; the gate analysis is the real asset carried into 2027."},
 {period:"Dec 2026",cat:"Automate",title:"Daily claims, daily check-ins",body:"A constellation of small daily rituals — check-ins, streaks, points — each with a hard rule about what not to touch: no deposits, no nodes, no settings, just the free claim.",outcome:"Outcome: points accumulated; anything paying only in useless credit got ended, not chased."}
];
const CATS = ["All","Build","Compete","Create","Automate"];
let activeCat = "All", query = "", lastFocus = null;
const grid = document.getElementById("grid"), filters = document.getElementById("filters"),
  search = document.getElementById("search"), count = document.getElementById("result-count"),
  empty = document.getElementById("empty"), overlay = document.getElementById("overlay");

CATS.forEach(cat => {
  const b = document.createElement("button");
  b.className = "chip"; b.textContent = cat; b.setAttribute("aria-pressed", cat === activeCat);
  b.addEventListener("click", () => { activeCat = cat;
    filters.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", c === b)); render(); });
  filters.appendChild(b);
});
search.addEventListener("input", () => { query = search.value.trim().toLowerCase(); render(); });

function render() {
  const shown = ENTRIES.filter(e =>
    (activeCat === "All" || e.cat === activeCat) &&
    (!query || (e.title + " " + e.body + " " + e.cat + " " + e.period).toLowerCase().includes(query)));
  grid.innerHTML = "";
  shown.forEach((e, i) => {
    const card = document.createElement("button");
    card.className = "card"; card.style.animationDelay = (i * 40) + "ms";
    card.innerHTML = `<span class="meta"></span><h3></h3><p></p><span class="tag"></span>`;
    card.querySelector(".meta").textContent = e.period;
    card.querySelector("h3").textContent = e.title;
    card.querySelector("p").textContent = e.body.slice(0, 130) + "…";
    card.querySelector(".tag").textContent = e.cat;
    card.addEventListener("click", () => openDetail(e, card));
    grid.appendChild(card);
  });
  count.textContent = shown.length + " of " + ENTRIES.length + " archive entries";
  empty.hidden = shown.length > 0;
}
function openDetail(e, from) {
  lastFocus = from;
  document.getElementById("panel-meta").textContent = e.period + " · " + e.cat;
  document.getElementById("panel-title").textContent = e.title;
  document.getElementById("panel-body").textContent = e.body;
  document.getElementById("panel-outcome").textContent = e.outcome;
  overlay.hidden = false;
  document.getElementById("close").focus();
}
function closeDetail() { overlay.hidden = true; if (lastFocus) lastFocus.focus(); }
document.getElementById("close").addEventListener("click", closeDetail);
overlay.addEventListener("click", ev => { if (ev.target === overlay) closeDetail(); });
document.addEventListener("keydown", ev => { if (ev.key === "Escape" && !overlay.hidden) closeDetail(); });

/* Animated counters, respecting reduced motion */
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
document.querySelectorAll("[data-count]").forEach(el => {
  const target = +el.dataset.count;
  if (reduce) { el.textContent = target.toLocaleString("en-US"); return; }
  const t0 = performance.now(), dur = 1100;
  (function tick(t) { const p = Math.min(1, (t - t0) / dur);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))).toLocaleString("en-US");
    if (p < 1) requestAnimationFrame(tick); })(t0);
});
render();
