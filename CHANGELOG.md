# FFBB Tracker Card - Changelog

All notable changes to this project are documented in this file.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [1.4.1] — 2026-12-09

# 🏀🏀🏀🏀🏀🏀🏀🏀🏀🏀

### 🐛 Bug fixes
- **Navigation during a live match**: the `<` / `>` chevrons are no longer hidden while a match is in progress, and tapping a row of the season schedule now switches to that match instead of being ignored.
- **"Live" follows the match on screen**: the *Live* badge, the "Live match" title and the live status stripe now only show on the match actually in progress. Browsing another match during the live game shows its normal state (score, date, result), and going back to the live match brings the *Live* display back.
- **Live match as the starting point**: the live match is the one the next-match sensor describes, or the last match of the season when none is left to play, so `<` goes to the previous match and `>` is greyed out when nothing follows.

# 🏀🏀🏀🏀🏀🏀🏀🏀🏀🏀

## [1.4.0] — 2026-12-09

# 🏀🏀🏀🏀🏀🏀🏀🏀🏀🏀

### ✨ New features
- **Compact mobile Match card (`match_card_layout`)**: 2 compact fixed-height (`64 px` / `1 HA row`) layouts designed for mobile dashboards and multi-team views:
  - **Face to face (`compact_symmetric`)**: side-by-side logos (`48 px`), 3-line team names, centered date/time/score + status pill, and `<` / `>` chevrons.
  - **Stacked (`compact_aligned`)**: status stripe, per-row logos (`24 px`), aligned team scores/time + status pill, and `<` / `>` chevrons.
- **Optional compact info bar (`compact_info_bar`)**: toggleable `30 px` bottom bar across all compact layouts showing your rank, recent form badges, and clickable gym venue.

### ✨ Improvements
- **Visual editor**: added layout selector (`Compact — Face to face` / `Compact — Stacked`) and info-bar toggle, and clarified `custom_team_name` helper text to point to the integration settings for global renaming.
- **Background watermark**: increased subtle opacity from `8%` to `12%` on the main Match card.

### 🔄 Changed
- **Recent form now shown as badges (all users)**: the recent form line is now displayed as individual square badges on both the full and compact cards, instead of a plain `W-W-L-W-D` text sequence. Badges are neutral with white letters by default, or colored (green/red) with `colored_form`. The current streak (e.g. `2W`) is shown to the right of the badges, after a `•` separator, in a small grey tag. This applies even if you never enabled `colored_form`.
- **Minimum Home Assistant version**: raised to `2026.7.0` in `hacs.json`.

# 🏀🏀🏀🏀🏀🏀🏀🏀🏀🏀

## [1.3.0] — 2026-12-07

# 🏀🏀🏀🏀🏀🏀🏀🏀🏀🏀

### ✨ New features
- **Team stats ("Datas") card**: new card displaying 3 circular gauges (win percentage, points scored, and points conceded with per-game averages), home/away record, and points difference. Customizable title, icon, details strip, and semantic gauge coloring.
- **Independent 3-card selection**: freely enable **Match**, **Datas**, and **Standings** via 3 independent toggles.
- **Opt-in colored recent form**: color wins in green and losses in red on the Match card (off by default, configurable under *Appearance & Logos*).
- **Opt-in colored gauges (`colored_stats`)**: on the Datas card, win percentage turns green above 50% and red below 50%, and points conceded use a neutral gray (off by default, also under *Appearance & Logos*).

### ✨ Improvements
- **More compact visual editor**: streamlined switch rows across all tabs and club mini-logo in the *FFBB Team* header.
- **Renamed editor tab**: *Ranking & Links* is now *Cards & Links*, as it now hosts the card selection and per-card options.

### ⚠️ Deprecated
- **`display_mode`**: the legacy 2-card option (`match`, `standings`, `both`) is deprecated and will be removed in an upcoming release. It is still migrated automatically while none of `show_match_card`, `show_stats_card` or `show_standings_card` is set; the visual editor no longer saves it. Please switch to the three `show_*_card` options.

### 🙏 Thanks
- Thanks to [@developpeurbox](https://github.com/developpeurbox) for issue [#1](https://github.com/Adrien40/ha-ffbb-tracker-card/issues/1) and the improvement suggestions!

# 🏀🏀🏀🏀🏀🏀🏀🏀🏀🏀

## [1.2.1] — 2026-12-06

# 🏀🏀🏀🏀🏀🏀🏀🏀🏀🏀

### ✨ Improvements
- **Cleaner YAML configuration**: the visual editor now only saves options you actually changed, keeping your dashboard configuration short and easy to read.

### 🛠️ Maintenance
- **Quality & security**: stronger automated checks, security scanning, and updated documentation with a one-click *Open in HACS* button.

# 🏀🏀🏀🏀🏀🏀🏀🏀🏀🏀

## [1.2.0] — 2026-12-02

# 🏀🏀🏀🏀🏀🏀🏀🏀🏀🏀

### ✨ New features
- **Redesigned visual configuration editor**: organized into 3 compact tabs (*General*, *Appearance & Logos*, *Ranking & Links*) with keyboard navigation and zero long scrolling.
- **Live team preview header & one-click entity repair**: displays the selected team's crest, official/custom name, competition, pool, current rank, and live accent color, plus a one-click fix button when a configured sensor was renamed.
- **Visual custom color picker**: interactive color picker and quick club-color preset swatches alongside the HEX input when `accent_color: custom` is selected.
- **Smart field visibility & grouped interactions**: automatically hides inactive fields (`title` / `icon` when title is off, match-only options in `standings`-only mode) and groups `logo_click_action` right next to `disable_external_links`.

### 🐛 Bug fixes
- **Detailed standings popup horizontal scrollbar**: let `.modal-body` own both scroll axes so the horizontal scrollbar stays visible at the bottom of the popup instead of being hidden below the last team row.

# 🏀🏀🏀🏀🏀🏀🏀🏀🏀🏀

## [1.1.0] — 2026-12-02

# 🏀🏀🏀🏀🏀🏀🏀🏀🏀🏀

### ✨ New features
- **Disable external links (`disable_external_links`)**: new visual editor switch (and YAML option, default `false`) that disables all external links (Google Maps, Google Calendar, and official FFBB team pages) to prevent opening external tabs. Enabling it automatically switches `logo_click_action` to `none` (and re-selecting `team_url` turns `disable_external_links` back off), while keeping internal popups (standings, calendar, recent form), carousel navigation, and `more-info` dialogs active.

# 🏀🏀🏀🏀🏀🏀🏀🏀🏀🏀

## [1.0.0] — 2026-12-02

# 🏀🏀🏀🏀🏀🏀🏀🏀🏀🏀

### ✨ New features
- First stable release.

# 🏀🏀🏀🏀🏀🏀🏀🏀🏀🏀
