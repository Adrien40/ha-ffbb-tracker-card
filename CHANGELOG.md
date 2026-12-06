# FFBB Tracker Card - Changelog

All notable changes to this project are documented in this file.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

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
