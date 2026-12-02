[![Français](https://img.shields.io/badge/Langue-Fran%C3%A7ais-blue)](SCREENSHOTS.fr.md) [![English](https://img.shields.io/badge/Language-English-red)](#)

# 📸 Screenshots

A quick tour of what the card looks like in different configurations. Back to the [main README](../README.md).

## Current examples

<p align="center">
  <img src="screenshots/gallery-overview.png" alt="FFBB Tracker Card -- last match, played match and next match cards, standings, season schedule and recent form popups">
</p>

From left to right, top to bottom:

* **Last match** (top-left) -- once a match is played, the card shows the final score, the red "Defeat" (or green "Victory") badge, the team logos, each team's rank badge, the recent form streak, and the venue. Here it sits above the standings card (`display_mode: both`).
* **Played match** (top-center) -- stepping back through the season with the chevrons shows any earlier match the same way, with its own score and result badge. Again stacked with the standings card (`display_mode: both`).
* **Upcoming match** (top-right, `display_mode: match`, the default) -- team logos, clickable round/journée badge, rank badges, recent form streak, and the venue.
* **Standings card** (under the first two match cards) -- the full pool table, with your own team highlighted in orange, a small logo per row, and horizontal scroll on narrow screens.
* **Season schedule popup** (bottom-left) -- opened from the round badge: every match of the season with home/away (`DOM` / `EXT`), date, score and a small logo per row (`show_calendar_logos`). Your own team is highlighted.
* **Recent form popup** (bottom-center) -- opened by tapping the form streak: the last five results as Victory / Defeat / Draw tiles, with the current streak.

## Coming soon

A few configurations aren't illustrated here yet:

* The **live match** state (the red "Live" badge and kickoff time replacing the countdown)
* `display_mode: standings` (standings card on its own)
* `logo_size: extra_large`
* `rank_badge_style` variants (`solid` / `none`)
* The English UI (all current screenshots are in French)
