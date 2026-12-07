[![Français](https://img.shields.io/badge/Langue-Fran%C3%A7ais-blue)](SCREENSHOTS.fr.md) [![English](https://img.shields.io/badge/Language-English-red)](#)

# 📸 Screenshots

A visual tour of **FFBB Tracker Card v1.3.0** rendered with real FFBB teams (**Basket Landes SASP** in Wonderligue, **Paris Basketball** and **Élan Béarnais Pau-Lacq-Orthez** in U18 Élite). Back to the [main README](../README.md).

---

## 1. All 3 Cards Together (`show_*_card`)

Any combination of the **Match card**, **Datas card** (Team stats), and **Standings card** can be enabled independently — shown here stacked left (`show_match_card: true`, `show_stats_card: true`) alongside the standalone **Standings card** (`show_standings_card: true`).

<p align="center">
  <img src="screenshots/en/01-all-cards.png" alt="FFBB Tracker Card — Match card, Datas card (team stats), and Standings card side by side">
</p>

---

## 2. Match States (Next, Live, Last)

* **Next match** (left) — kickoff date & time, interactive round header, podium rank badges, colored recent form (`colored_form: true`), and venue with GPS link.
* **Live match** (center) — pulsing red **LIVE** badge and kickoff time while a fixture is in progress (`binary_sensor` active).
* **Last match** (right) — final score (your score highlighted in bold accent color), solid **WIN / LOSS** badge, form streak, and venue.

<p align="center">
  <img src="screenshots/en/02-match-states.png" alt="Next match, Live match, and Last match states">
</p>

---

## 3. Team Stats ("Datas") Card

3 dynamic circular gauges (**win %** with W-L record, **points scored** and **points conceded** with per-game averages), plus a bottom strip for **Home / Away** record and **Points diff**:

* **Left — Default (`colored_stats: false`)**: all 3 rings use the card's accent color, with conceded points in primary text color for instant contrast.
* **Center & Right — Semantic gauges (`colored_stats: true`)**: win % turns green above 50% (80% for Paris Basketball) and red below 50% (30% for Élan Béarnais), while conceded points switch to neutral gray.

<p align="center">
  <img src="screenshots/en/03-datas-card.png" alt="Datas card default accent palette vs semantic colored_stats green and red">
</p>

---

## 4. Interactive Modals

* **Season schedule** (left, tap the round badge) — full pool calendar with `HOME` / `AWAY` pills, dates, scores, and mini team logos (`show_calendar_logos: true`).
* **Detailed standings popup** (center, tap a rank badge) — shown here with `standings_popup_detailed: true` and team logos (`show_standings_logos: true`).
* **Recent form details** (right, tap the form line) — last 5 matches as **Win / Loss / Draw** tiles with the active season streak.

<p align="center">
  <img src="screenshots/en/04-modals.png" alt="Interactive season schedule, detailed standings, and recent form popups">
</p>

---

## 5. Customization & Light Theme

* **Left** — custom club blue (`#1e88e5`), `logo_size: extra_large`, `rank_badge_style: solid`, `colored_form: true`.
* **Center** — custom club green (`#2e7d32`), neutral rank badges (`rank_badge_style: none`), and watermark disabled (`show_watermark: false`).
* **Right** — **Home Assistant light theme** with `rank_badge_style: solid` (gold `1st` badge) and `colored_form: true`.

<p align="center">
  <img src="screenshots/en/05-customization.png" alt="Custom club colors, extra-large logos, solid and neutral rank badges, and Home Assistant light theme">
</p>

---

## 6. 3-Tab Visual Editor

Compact 3-tab UI editor (*General*, *Appearance & Logos*, *Cards & Links*) with a live team preview banner, custom color picker & quick swatches, and no mandatory YAML editing.

<p align="center">
  <img src="screenshots/en/06-visual-editor.png" alt="3-tab visual configuration editor">
</p>
