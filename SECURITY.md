# Security Policy

## Supported versions

Only the latest release receives fixes.

## Scope

This card runs in the browser, inside Home Assistant. It only reads the states and attributes of the configured FFBB Tracker entities (and the entity registry when available). It does not call Home Assistant services or make backend API requests. Optional external links (Google Maps, Google Calendar, FFBB portal) can be disabled with `disable_external_links: true`.

## Reporting a vulnerability

Please do not open a public issue for a security problem.

Use GitHub's private reporting instead: go to the **Security** tab of this repository and click **Report a vulnerability**
(direct link: <https://github.com/Adrien40/ha-ffbb-tracker-card/security/advisories/new>).

Include the card version, the Home Assistant version, and steps to reproduce. You will get an answer as soon as possible, and the fix will be credited to you if you wish.
