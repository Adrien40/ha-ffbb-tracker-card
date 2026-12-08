#!/usr/bin/env node
// Generates the localized FR and EN animated preview GIFs (< 400 KB) in
// docs/screenshots/{fr,en}/card_preview.gif using live FFBB API data,
// dist/ha-ffbb-tracker-card.js, headless Chrome/Edge over CDP, gifenc, and pngjs.
//
// Storyboard sequence:
//   1. Last match (default non-colored form) + logo hover (no tooltip)
//   2. Click '>' -> Next match -> hover time (calendar tooltip) -> hover venue (Maps tooltip)
//   3. Click round header -> Season schedule modal -> scroll -> click past round -> step '>' through rounds
//   4. Click rank badge -> Standings modal -> scroll -> close
//   5. Click form pill -> Form details modal (opaque) -> close -> click '<' seamless loop
//
// Usage:
//   npm run build && npm run preview-gif
//   node scripts/generate-preview-gif.mjs [--debug-dir <path>]

import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import http from "node:http";
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const { GIFEncoder, quantize, applyPalette } = require("gifenc");
const { PNG } = require("pngjs");

const REPO_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST_DIR = path.join(REPO_DIR, "dist");
const SCREENSHOTS_DIR = path.join(REPO_DIR, "docs", "screenshots");
const API_BASE_URL = "https://api.ffbb.app";
// Public read-only Directus token exposed client-side by competitions.ffbb.com
// (same public token used by the ha-ffbb-tracker integration).
const DEFAULT_TOKEN = "bvBdsqADOnQmvFNzDRQnzYYw2g2J1ad6";
const USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
const ENGAGEMENT_ID = "200000005334722";

const POULE_FIELDS = [
  "id",
  "nom",
  "rencontres.id",
  "rencontres.numero",
  "rencontres.numeroJournee",
  "rencontres.resultatEquipe1",
  "rencontres.resultatEquipe2",
  "rencontres.joue",
  "rencontres.nomEquipe1",
  "rencontres.nomEquipe2",
  "rencontres.date_rencontre",
  "rencontres.idEngagementEquipe1.id",
  "rencontres.idEngagementEquipe1.logo",
  "rencontres.idEngagementEquipe2.id",
  "rencontres.idEngagementEquipe2.logo",
  "rencontres.idOrganismeEquipe1.id",
  "rencontres.idOrganismeEquipe1.nom",
  "rencontres.idOrganismeEquipe1.code",
  "rencontres.idOrganismeEquipe1.logo",
  "rencontres.idOrganismeEquipe2.id",
  "rencontres.idOrganismeEquipe2.nom",
  "rencontres.idOrganismeEquipe2.code",
  "rencontres.idOrganismeEquipe2.logo",
  "rencontres.salle.id",
  "rencontres.salle.libelle",
  "rencontres.salle.adresse",
  "rencontres.salle.commune.libelle",
  "rencontres.salle.commune.codePostal",
  "classements.id",
  "classements.idEngagement.id",
  "classements.idEngagement.nom",
  "classements.idEngagement.logo",
  "classements.idEngagement.idOrganisme.code",
  "classements.idEngagement.idOrganisme.logo",
  "classements.matchJoues",
  "classements.points",
  "classements.position",
  "classements.gagnes",
  "classements.perdus",
  "classements.nuls",
  "classements.pointsInitiaux",
  "classements.nombreForfaits",
  "classements.nombreDefauts",
  "classements.penalitesArbitrage",
  "classements.penalitesEntraineur",
  "classements.penalites",
  "classements.quotient",
  "classements.paniersMarques",
  "classements.paniersEncaisses",
  "classements.difference",
].join(",");

const MDI_ICONS = [
  "basketball",
  "calendar-month-outline",
  "map-marker-radius",
  "chevron-left",
  "chevron-right",
  "close",
  "format-list-numbered",
  "chart-timeline-variant",
  "chart-donut",
  "alert-circle-outline",
];

function printUsage() {
  console.log(`Usage: node scripts/generate-preview-gif.mjs [options]

Generates the localized FR & EN animated preview GIFs (< 400 KB) into
docs/screenshots/{fr,en}/card_preview.gif.
Requires a built bundle (npm run build), internet access, and Chrome or Edge.

Options:
  --debug-dir <path>  Optional directory to save FR milestone PNGs and GIF copies
  -h, --help          Show this help message and exit

Environment:
  CHROME_PATH         Optional path to a Chromium/Chrome/Edge executable`);
}

function parseArgs(argv) {
  let help = false;
  let debugDir = null;
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--help" || arg === "-h") {
      help = true;
    } else if (arg === "--debug-dir") {
      const next = argv[++i];
      if (!next) throw new Error("--debug-dir requires a path argument");
      debugDir = path.resolve(next);
    } else if (arg.startsWith("--debug-dir=")) {
      const val = arg.slice("--debug-dir=".length);
      if (!val) throw new Error("--debug-dir requires a path argument");
      debugDir = path.resolve(val);
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }
  return { help, debugDir };
}

function extractLogoId(raw) {
  if (!raw) return "";
  if (typeof raw === "string") return raw.trim();
  if (typeof raw === "object" && typeof raw.id === "string") return raw.id.trim();
  return "";
}

function buildLogoUrl(logoId) {
  return logoId ? `${API_BASE_URL}/assets/${logoId}?height=220&fit=contain&format=avif` : "";
}

function parseIntOrNull(val) {
  if (val === null || val === undefined || val === "") return null;
  const n = Number(val);
  return Number.isFinite(n) ? n : null;
}

function normalizeDateIso(rawDate) {
  if (!rawDate || typeof rawDate !== "string") return null;
  if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?$/.test(rawDate)) {
    const month = Number(rawDate.slice(5, 7));
    const offset = month >= 4 && month <= 10 ? "+02:00" : "+01:00";
    return `${rawDate}${offset}`;
  }
  return rawDate;
}

function isByeName(name) {
  return !name || /^exempt$/i.test(name.trim());
}

async function fetchDirectusJson(endpoint, params, tokenRef) {
  const url = new URL(`${API_BASE_URL}/${endpoint}`);
  for (const [k, v] of Object.entries(params)) {
    url.searchParams.set(k, String(v));
  }
  const doFetch = (tok) =>
    fetch(url, {
      headers: {
        Authorization: `Bearer ${tok}`,
        "User-Agent": USER_AGENT,
        Origin: "https://competitions.ffbb.com",
        Referer: "https://competitions.ffbb.com/",
      },
    });

  let res = await doFetch(tokenRef.token);
  if (res.status === 401 || res.status === 403) {
    const cfgRes = await fetch(`${API_BASE_URL}/items/configuration`, {
      headers: { "User-Agent": USER_AGENT, Origin: "https://competitions.ffbb.com" },
    });
    if (cfgRes.ok) {
      const cfg = await cfgRes.json();
      const refreshed = cfg?.data?.api_ffbb_token || cfg?.data?.token;
      if (refreshed) {
        tokenRef.token = refreshed;
        res = await doFetch(tokenRef.token);
      }
    }
  }
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`HTTP ${res.status} on ${endpoint}: ${body.slice(0, 200)}`);
  }
  return (await res.json()).data;
}

async function fetchMdiPaths() {
  const entries = await Promise.all(
    MDI_ICONS.map(async (name) => {
      try {
        const res = await fetch(`https://cdn.jsdelivr.net/npm/@mdi/svg@7.4.47/svg/${name}.svg`);
        if (!res.ok) return [name, ""];
        const svg = await res.text();
        const m = svg.match(/\bd="([^"]+)"/);
        return [name, m ? m[1] : ""];
      } catch {
        return [name, ""];
      }
    }),
  );
  return Object.fromEntries(entries);
}

function buildHaStates(engagementId, engagement, poule, lang) {
  const org = engagement.idOrganisme || {};
  const competitionName = engagement.idCompetition?.nom || "";
  const pouleName = poule.nom || engagement.idPoule?.nom || "";
  const myTeamName = engagement.nom || org.nom || "Mon équipe";
  const myFallbackLogoUrl = buildLogoUrl(extractLogoId(engagement.logo) || extractLogoId(org.logo));
  const slugBase = `team_${engagementId}`;

  const codeByEngagement = new Map();
  if (org.code) codeByEngagement.set(String(engagementId), org.code);

  const rawRencontres = Array.isArray(poule.rencontres) ? poule.rencontres : [];
  const teamRencontres = rawRencontres.filter((r) => {
    const id1 = String(r?.idEngagementEquipe1?.id || "");
    const id2 = String(r?.idEngagementEquipe2?.id || "");
    return id1 === String(engagementId) || id2 === String(engagementId);
  });

  teamRencontres.sort((a, b) => {
    const da = new Date(normalizeDateIso(a.date_rencontre) || 0).getTime();
    const db = new Date(normalizeDateIso(b.date_rencontre) || 0).getTime();
    if (da !== db) return da - db;
    return (Number(a.numeroJournee) || 0) - (Number(b.numeroJournee) || 0);
  });

  const calendar = teamRencontres.map((r) => {
    const eq1Id = String(r?.idEngagementEquipe1?.id || "");
    const eq2Id = String(r?.idEngagementEquipe2?.id || "");
    const isHome = eq1Id === String(engagementId);
    const org1 = r?.idOrganismeEquipe1 || {};
    const org2 = r?.idOrganismeEquipe2 || {};
    if (eq1Id && org1.code) codeByEngagement.set(eq1Id, org1.code);
    if (eq2Id && org2.code) codeByEngagement.set(eq2Id, org2.code);

    const logo1 = buildLogoUrl(extractLogoId(r?.idEngagementEquipe1?.logo) || extractLogoId(org1.logo));
    const logo2 = buildLogoUrl(extractLogoId(r?.idEngagementEquipe2?.logo) || extractLogoId(org2.logo));

    const s1 = parseIntOrNull(r.resultatEquipe1);
    const s2 = parseIntOrNull(r.resultatEquipe2);
    const hasScore = s1 !== null && s2 !== null;
    const isPlayed = Boolean(r.joue) && hasScore;
    const myScore = isHome ? s1 : s2;
    const oppScore = isHome ? s2 : s1;
    let result = null;
    if (isPlayed && myScore !== null && oppScore !== null) {
      result = myScore > oppScore ? "win" : myScore < oppScore ? "loss" : "draw";
    }

    const oppNameRaw = isHome ? r.nomEquipe2 : r.nomEquipe1;
    const oppId = isHome ? eq2Id : eq1Id;
    const isExempt = !oppId && isByeName(oppNameRaw);

    const salle = r.salle || {};
    const commune = salle.commune || {};
    const gymName = salle.libelle || "";
    const gymCity = commune.libelle || "";
    const gymAddress = [salle.adresse, commune.codePostal, commune.libelle].filter(Boolean).join(" ");

    return {
      round: Number(r.numeroJournee) || null,
      match_number: r.numero != null ? String(r.numero) : null,
      home_team: r.nomEquipe1 || (isExempt && !isHome ? "Exempt" : ""),
      away_team: r.nomEquipe2 || (isExempt && isHome ? "Exempt" : ""),
      home_engagement_id: eq1Id,
      away_engagement_id: eq2Id,
      home_logo: logo1,
      away_logo: logo2,
      home_url: org1.code && eq1Id ? `https://competitions.ffbb.com/clubs/${org1.code}/equipes/${eq1Id}` : "",
      away_url: org2.code && eq2Id ? `https://competitions.ffbb.com/clubs/${org2.code}/equipes/${eq2Id}` : "",
      date: normalizeDateIso(r.date_rencontre),
      score: hasScore ? `${s1} - ${s2}` : null,
      is_played: isPlayed,
      result,
      is_home: isHome,
      is_exempt: isExempt,
      is_stale: false,
      gym_name: gymName,
      gym_city: gymCity,
      formatted_address: gymAddress,
    };
  });

  const rawStandings = Array.isArray(poule.classements) ? poule.classements : [];
  const standings = rawStandings
    .slice()
    .sort((a, b) => (Number(a.position) || 999) - (Number(b.position) || 999))
    .map((c) => {
      const eng = c.idEngagement || {};
      const engId = String(eng.id || "");
      const orgRow = eng.idOrganisme || {};
      const logo = buildLogoUrl(extractLogoId(eng.logo) || extractLogoId(orgRow.logo));
      const rowCode = orgRow.code || codeByEngagement.get(engId) || "";
      const rowUrl = rowCode && engId ? `https://competitions.ffbb.com/clubs/${rowCode}/equipes/${engId}` : "";
      return {
        position: parseIntOrNull(c.position),
        engagement_id: engId,
        team_name: eng.nom || "",
        points: parseIntOrNull(c.points),
        played: parseIntOrNull(c.matchJoues),
        won: parseIntOrNull(c.gagnes),
        lost: parseIntOrNull(c.perdus),
        draws: parseIntOrNull(c.nuls) ?? 0,
        initial_points: parseIntOrNull(c.pointsInitiaux) ?? 0,
        irregularities: 0,
        forfeits: parseIntOrNull(c.nombreForfaits) ?? 0,
        defaults: parseIntOrNull(c.nombreDefauts) ?? 0,
        referee_penalties: parseIntOrNull(c.penalitesArbitrage) ?? 0,
        coach_penalties: parseIntOrNull(c.penalitesEntraineur) ?? 0,
        total_penalties: parseIntOrNull(c.penalites) ?? 0,
        points_for: parseIntOrNull(c.paniersMarques),
        points_against: parseIntOrNull(c.paniersEncaisses),
        points_diff: parseIntOrNull(c.difference),
        quotient: parseIntOrNull(c.quotient),
        url: rowUrl,
        team_url: rowUrl,
        logo_url: logo,
      };
    });

  const myStanding = standings.find((r) => r.engagement_id === String(engagementId));
  const playedMatches = calendar.filter((m) => m.is_played && !m.is_exempt && m.result);
  const lastMatch = playedMatches.length ? playedMatches[playedMatches.length - 1] : null;
  const nowMinusGrace = Date.now() - 3 * 60 * 60 * 1000;
  const upcomingMatches = calendar.filter(
    (m) => !m.is_played && (!m.date || new Date(m.date).getTime() >= nowMinusGrace),
  );
  const nextMatch = upcomingMatches.length ? upcomingMatches[0] : null;

  const letters = lang === "fr" ? { win: "V", loss: "D", draw: "N" } : { win: "W", loss: "L", draw: "D" };
  const recentFive = playedMatches.slice(-5).reverse();
  const formState = recentFive.length ? recentFive.map((m) => letters[m.result]).join("-") : "unknown";
  let streakLen = 0;
  let currentStreak = "";
  if (playedMatches.length) {
    const revSeason = playedMatches.slice().reverse();
    const firstRes = revSeason[0].result;
    for (const m of revSeason) {
      if (m.result !== firstRes) break;
      streakLen += 1;
    }
    currentStreak = `${streakLen}${letters[firstRes]}`;
  }

  const nextOppName = nextMatch
    ? nextMatch.is_exempt
      ? "Exempt"
      : nextMatch.is_home
        ? nextMatch.away_team
        : nextMatch.home_team
    : "unknown";
  const nextOppId = nextMatch ? (nextMatch.is_home ? nextMatch.away_engagement_id : nextMatch.home_engagement_id) : "";
  const nextMyLogo = nextMatch
    ? (nextMatch.is_home ? nextMatch.home_logo : nextMatch.away_logo) || myFallbackLogoUrl
    : myFallbackLogoUrl;
  const nextOppLogo = nextMatch ? (nextMatch.is_home ? nextMatch.away_logo : nextMatch.home_logo) : "";

  const lastOppName = lastMatch
    ? lastMatch.is_home
      ? lastMatch.away_team
      : lastMatch.home_team
    : "unknown";
  const lastOppId = lastMatch ? (lastMatch.is_home ? lastMatch.away_engagement_id : lastMatch.home_engagement_id) : "";
  const lastMyLogo = lastMatch
    ? (lastMatch.is_home ? lastMatch.home_logo : lastMatch.away_logo) || myFallbackLogoUrl
    : myFallbackLogoUrl;
  const lastOppLogo = lastMatch ? (lastMatch.is_home ? lastMatch.away_logo : lastMatch.home_logo) : "";
  const [lastS1, lastS2] = lastMatch?.score ? lastMatch.score.split(" - ").map(Number) : [null, null];
  const lastTeamScore = lastMatch && lastS1 !== null && lastS2 !== null ? (lastMatch.is_home ? lastS1 : lastS2) : null;
  const lastOppScore = lastMatch && lastS1 !== null && lastS2 !== null ? (lastMatch.is_home ? lastS2 : lastS1) : null;

  return {
    entity: `sensor.${slugBase}_prochain_match_adversaire`,
    states: {
      [`sensor.${slugBase}_poule`]: {
        entity_id: `sensor.${slugBase}_poule`,
        state: pouleName,
        attributes: {
          competition: competitionName,
          team: myTeamName,
          engagement_id: String(engagementId),
          url: `https://competitions.ffbb.com/poule/${poule.id}`,
          calendar,
        },
      },
      [`sensor.${slugBase}_classement`]: {
        entity_id: `sensor.${slugBase}_classement`,
        state: myStanding?.position != null ? String(myStanding.position) : "unknown",
        attributes: {
          standings,
          points: myStanding?.points ?? null,
          played: myStanding?.played ?? null,
          won: myStanding?.won ?? null,
          lost: myStanding?.lost ?? null,
        },
      },
      [`sensor.${slugBase}_prochain_match_adversaire`]: {
        entity_id: `sensor.${slugBase}_prochain_match_adversaire`,
        state: nextOppName,
        attributes: {
          match_number: nextMatch?.match_number ?? null,
          opponent_engagement_id: nextOppId,
          is_home: nextMatch ? nextMatch.is_home : null,
          team_logo_url: nextMyLogo,
          opponent_logo_url: nextOppLogo,
          team_url: `https://competitions.ffbb.com/clubs/${org.code || ""}/equipes/${engagementId}`,
          opponent_url: nextMatch ? (nextMatch.is_home ? nextMatch.away_url : nextMatch.home_url) : "",
          gym_name: nextMatch?.gym_name || "",
          gym_city: nextMatch?.gym_city || "",
          formatted_address: nextMatch?.formatted_address || "",
          is_stale: false,
          is_exempt: Boolean(nextMatch?.is_exempt),
        },
      },
      [`sensor.${slugBase}_prochain_match_date`]: {
        entity_id: `sensor.${slugBase}_prochain_match_date`,
        state: nextMatch?.date || "unknown",
        attributes: {
          round: nextMatch?.round ?? null,
          match_number: nextMatch?.match_number ?? null,
          is_stale: false,
          is_exempt: Boolean(nextMatch?.is_exempt),
        },
      },
      [`sensor.${slugBase}_prochain_match_lieu`]: {
        entity_id: `sensor.${slugBase}_prochain_match_lieu`,
        state: nextMatch?.gym_name
          ? nextMatch.gym_city
            ? `${nextMatch.gym_name} (${nextMatch.gym_city})`
            : nextMatch.gym_name
          : "unknown",
        attributes: {
          match_number: nextMatch?.match_number ?? null,
          is_home: nextMatch ? nextMatch.is_home : null,
          gym_name: nextMatch?.gym_name || "",
          gym_city: nextMatch?.gym_city || "",
          formatted_address: nextMatch?.formatted_address || "",
        },
      },
      [`sensor.${slugBase}_prochain_match_terrain`]: {
        entity_id: `sensor.${slugBase}_prochain_match_terrain`,
        state: nextMatch ? (nextMatch.is_home ? "home" : "away") : "unknown",
        attributes: {},
      },
      [`sensor.${slugBase}_dernier_match_adversaire`]: {
        entity_id: `sensor.${slugBase}_dernier_match_adversaire`,
        state: lastOppName,
        attributes: {
          opponent_engagement_id: lastOppId,
          team_logo_url: lastMyLogo,
          opponent_logo_url: lastOppLogo,
          team_url: `https://competitions.ffbb.com/clubs/${org.code || ""}/equipes/${engagementId}`,
          opponent_url: lastMatch ? (lastMatch.is_home ? lastMatch.away_url : lastMatch.home_url) : "",
        },
      },
      [`sensor.${slugBase}_dernier_match_date`]: {
        entity_id: `sensor.${slugBase}_dernier_match_date`,
        state: lastMatch?.date || "unknown",
        attributes: {
          round: lastMatch?.round ?? null,
          match_number: lastMatch?.match_number ?? null,
          gym_name: lastMatch?.gym_name || "",
          gym_city: lastMatch?.gym_city || "",
          formatted_address: lastMatch?.formatted_address || "",
          is_home: lastMatch ? lastMatch.is_home : null,
          team_logo_url: lastMyLogo,
          opponent_logo_url: lastOppLogo,
        },
      },
      [`sensor.${slugBase}_dernier_match_score`]: {
        entity_id: `sensor.${slugBase}_dernier_match_score`,
        state: lastTeamScore !== null && lastOppScore !== null ? `${lastTeamScore} - ${lastOppScore}` : "unknown",
        attributes: {
          team_score: lastTeamScore,
          opponent_score: lastOppScore,
          is_home: lastMatch ? lastMatch.is_home : null,
          match_date: lastMatch?.date || null,
        },
      },
      [`sensor.${slugBase}_dernier_match_resultat`]: {
        entity_id: `sensor.${slugBase}_dernier_match_resultat`,
        state: lastMatch?.result || "unknown",
        attributes: {},
      },
      [`sensor.${slugBase}_forme_recente`]: {
        entity_id: `sensor.${slugBase}_forme_recente`,
        state: formState,
        attributes: {
          current_streak: currentStreak,
        },
      },
      [`binary_sensor.${slugBase}_match_en_cours`]: {
        entity_id: `binary_sensor.${slugBase}_match_en_cours`,
        state: "off",
        attributes: {},
      },
    },
  };
}

function buildHtml(mdiPaths, payloadsByLang) {
  return `<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8" />
  <style>
    :root {
      --primary-background-color: #111111;
      --card-background-color: #1c1c1c;
      --ha-card-background: #1c1c1c;
      --secondary-background-color: #202020;
      --primary-text-color: #e1e1e1;
      --secondary-text-color: #9b9b9b;
      --divider-color: rgba(225, 225, 225, 0.12);
      --ha-card-border-radius: 12px;
      --ha-card-border-width: 1px;
      --ha-card-border-color: rgba(225, 225, 225, 0.12);
      --primary-color: #03a9f4;
      --success-color: #43a047;
      --error-color: #db4437;
      --warning-color: #ffa600;
      color-scheme: dark;
    }
    html, body {
      margin: 0;
      padding: 0;
      background: #111111;
      color: #e1e1e1;
      font-family: Roboto, "Segoe UI", system-ui, -apple-system, sans-serif;
      font-size: 14px;
      -webkit-font-smoothing: antialiased;
    }
    #stage {
      position: relative;
      width: 485px;
      padding: 14px;
      background: #111111;
      box-sizing: border-box;
      overflow: hidden;
    }
    #cursor {
      position: absolute;
      width: 24px;
      height: 24px;
      pointer-events: none;
      z-index: 9999;
      opacity: 0;
      filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.65));
      transform: translate(-3px, -2px);
    }
    #cursor.pressed {
      transform: translate(-3px, -2px) scale(0.86);
    }
    #ripple {
      position: absolute;
      border-radius: 50%;
      pointer-events: none;
      z-index: 9998;
      opacity: 0;
      border: 3px solid #ff6b00;
      background: rgba(255, 107, 0, 0.32);
      transform: translate(-50%, -50%);
      box-sizing: border-box;
    }
    #tooltip {
      position: absolute;
      pointer-events: none;
      z-index: 9997;
      opacity: 0;
      background: #282828;
      color: #f2f2f2;
      border: 1px solid rgba(255, 255, 255, 0.18);
      border-radius: 5px;
      padding: 3px 8px;
      font-size: 11.5px;
      line-height: 1.3;
      white-space: nowrap;
      box-shadow: 0 3px 10px rgba(0, 0, 0, 0.5);
    }
  </style>
</head>
<body>
  <div id="stage">
    <div id="mount"></div>
    <div id="ripple"></div>
    <div id="tooltip"></div>
    <svg id="cursor" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M5.5 3.2L19 14.3l-6.1.9 3.4 6.2-2.2 1.1-3.4-6.2-4.6 3.7z"
        fill="#ffffff"
        stroke="#111111"
        stroke-width="1.5"
        stroke-linejoin="round"
      />
    </svg>
  </div>
  <script type="module">
    const MDI_PATHS = ${JSON.stringify(mdiPaths)};
    const PAYLOADS = ${JSON.stringify(payloadsByLang)};

    if (!customElements.get("ha-card")) {
      customElements.define(
        "ha-card",
        class extends HTMLElement {
          constructor() {
            super();
            const root = this.attachShadow({ mode: "open" });
            root.innerHTML = \`
              <style>
                :host {
                  display: block;
                  background: var(--ha-card-background, var(--card-background-color, #1c1c1c));
                  border-radius: var(--ha-card-border-radius, 12px);
                  border: var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color, rgba(225, 225, 225, 0.12)));
                  box-sizing: border-box;
                  color: var(--primary-text-color, #e1e1e1);
                }
              </style>
              <slot></slot>
            \`;
          }
        }
      );
    }

    if (!customElements.get("ha-icon")) {
      customElements.define(
        "ha-icon",
        class extends HTMLElement {
          static get observedAttributes() { return ["icon"]; }
          constructor() {
            super();
            this._icon = "";
            const root = this.attachShadow({ mode: "open" });
            root.innerHTML = \`
              <style>
                :host {
                  display: inline-flex;
                  align-items: center;
                  justify-content: center;
                  width: var(--mdc-icon-size, 24px);
                  height: var(--mdc-icon-size, 24px);
                  vertical-align: middle;
                  fill: currentColor;
                  flex-shrink: 0;
                }
                svg { width: 100%; height: 100%; display: block; fill: currentColor; }
              </style>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d=""></path></svg>
            \`;
            this._pathEl = root.querySelector("path");
          }
          get icon() { return this._icon; }
          set icon(val) { this._icon = val || ""; this._renderPath(); }
          attributeChangedCallback(_n, _o, v) { this._icon = v || ""; this._renderPath(); }
          connectedCallback() {
            if (!this._icon && this.getAttribute("icon")) this._icon = this.getAttribute("icon");
            this._renderPath();
          }
          _renderPath() {
            const key = String(this._icon || "").replace(/^mdi:/, "");
            this._pathEl.setAttribute("d", MDI_PATHS[key] || "");
          }
        }
      );
    }

    await import("/dist/ha-ffbb-tracker-card.js");

    let cardEl = null;

    async function waitImages() {
      const imgs = [...(cardEl?.shadowRoot?.querySelectorAll("img") || [])];
      await Promise.race([
        Promise.all(
          imgs.map((img) =>
            img.complete
              ? Promise.resolve()
              : new Promise((resolve) => {
                  img.addEventListener("load", resolve, { once: true });
                  img.addEventListener("error", resolve, { once: true });
                })
          )
        ),
        new Promise((resolve) => setTimeout(resolve, 6000)),
      ]);
    }

    window.__initCard = async function(lang) {
      const mount = document.getElementById("mount");
      const stage = document.getElementById("stage");
      stage.style.height = "";
      mount.innerHTML = "";
      const bundle = PAYLOADS[lang];
      const CardClass = customElements.get("ffbb-tracker-card");
      cardEl = new CardClass();
      cardEl.setConfig({
        type: "custom:ffbb-tracker-card",
        entity: bundle.entity,
        default_match_view: "last",
        colored_form: false,
        show_match_card: true,
        show_stats_card: false,
        show_standings_card: false,
        show_calendar_logos: true,
        show_standings_logos: true,
        standings_popup_detailed: false,
      });
      cardEl.hass = {
        language: lang,
        locale: { language: lang, time_format: "24" },
        config: { language: lang, time_zone: "Europe/Paris" },
        states: bundle.states,
      };
      mount.appendChild(cardEl);
      await cardEl.updateComplete;
      if (!cardEl.shadowRoot.querySelector(".score-display")) {
        const prevBtn = cardEl.shadowRoot.querySelectorAll(".nav-chevron")?.[0];
        if (prevBtn) {
          prevBtn.click();
          await cardEl.updateComplete;
        }
      }
      await waitImages();
      await new Promise((r) => requestAnimationFrame(() => setTimeout(r, 120)));
      const rect = stage.getBoundingClientRect();
      stage.style.height = Math.ceil(rect.height) + "px";
      const haCard = cardEl.shadowRoot.querySelector("ha-card");
      if (haCard) {
        haCard.style.height = (Math.ceil(rect.height) - 28) + "px";
      }
      await new Promise((r) => requestAnimationFrame(r));
      return { width: Math.ceil(rect.width), height: Math.ceil(rect.height) };
    };

    window.__setCursor = function(x, y, opacity = 1) {
      const cur = document.getElementById("cursor");
      cur.style.left = x + "px";
      cur.style.top = y + "px";
      cur.style.opacity = String(opacity);
    };

    window.__setCursorPressed = function(pressed) {
      const cur = document.getElementById("cursor");
      if (pressed) cur.classList.add("pressed");
      else cur.classList.remove("pressed");
    };

    window.__setRipple = function(x, y, size, opacity) {
      const rip = document.getElementById("ripple");
      rip.style.left = x + "px";
      rip.style.top = y + "px";
      rip.style.width = size + "px";
      rip.style.height = size + "px";
      rip.style.opacity = String(opacity);
    };

    window.__setTooltip = function(x, y, text, opacity = 1) {
      const tip = document.getElementById("tooltip");
      tip.textContent = text || "";
      const tipRect = tip.getBoundingClientRect();
      const tipW = tipRect.width || 0;
      const tipH = tipRect.height || 24;
      const stageH = document.getElementById("stage").getBoundingClientRect().height || 377;
      const leftPos = Math.max(8, Math.min(x + 12, 475 - tipW));
      const topPos = y + 16 + tipH > stageH - 8 ? Math.max(8, y - tipH - 12) : y + 16;
      tip.style.left = leftPos + "px";
      tip.style.top = topPos + "px";
      tip.style.opacity = String(opacity);
    };

    window.__getTitle = function(selector, index = 0) {
      const el = cardEl.shadowRoot.querySelectorAll(selector)?.[index];
      return el?.getAttribute("title") || el?.getAttribute("aria-label") || "";
    };

    window.__getCalendarRowScrollTarget = function(roundNum) {
      const body = cardEl.shadowRoot.querySelector(".modal-body");
      const rows = [...cardEl.shadowRoot.querySelectorAll(".calendar-row")];
      const re = new RegExp("^[JR]" + roundNum + "$", "i");
      const idx = rows.findIndex((r) => re.test((r.querySelector(".cal-round-tag")?.textContent || "").trim()));
      if (!body || idx < 0) return { index: -1, scrollTop: 0 };
      const row = rows[idx];
      const bRect = body.getBoundingClientRect();
      const rRect = row.getBoundingClientRect();
      const rawScroll = body.scrollTop + (rRect.top - bRect.top) - (bRect.height / 2 - rRect.height / 2);
      const maxScroll = Math.max(0, body.scrollHeight - body.clientHeight);
      return { index: idx, scrollTop: Math.max(0, Math.min(maxScroll, Math.round(rawScroll))) };
    };

    window.__getTarget = function(selector, index = 0) {
      const stage = document.getElementById("stage");
      const sRect = stage.getBoundingClientRect();
      const els = cardEl.shadowRoot.querySelectorAll(selector);
      const el = els[index];
      if (!el) throw new Error("Selector not found: " + selector + " [" + index + "]");
      const r = el.getBoundingClientRect();
      return {
        x: r.left - sRect.left + r.width / 2,
        y: r.top - sRect.top + r.height / 2,
      };
    };

    window.__clickTarget = async function(selector, index = 0) {
      const els = cardEl.shadowRoot.querySelectorAll(selector);
      const el = els[index];
      if (!el) throw new Error("Click selector not found: " + selector + " [" + index + "]");
      el.click();
      await cardEl.updateComplete;
      await waitImages();
      await new Promise((r) => requestAnimationFrame(() => setTimeout(r, 280)));
    };

    window.__scrollModal = async function(topPx) {
      const body = cardEl.shadowRoot.querySelector(".modal-body");
      if (body) {
        body.scrollTop = topPx;
      }
      await new Promise((r) => requestAnimationFrame(r));
    };

    window.__BOOTED__ = true;
  </script>
</body>
</html>`;
}

function getMimeType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  if (ext === ".js" || ext === ".mjs") return "application/javascript; charset=utf-8";
  if (ext === ".png") return "image/png";
  if (ext === ".svg") return "image/svg+xml";
  return "application/octet-stream";
}

function findBrowserExecutable() {
  const candidates = [
    process.env.CHROME_PATH,
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
    "/usr/bin/google-chrome",
    "/usr/bin/google-chrome-stable",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "/usr/bin/microsoft-edge",
  ].filter(Boolean);

  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }
  throw new Error("No Chromium browser found. Install Chrome/Edge or set CHROME_PATH.");
}

function connectCdp(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    let nextId = 1;
    const pending = new Map();
    ws.addEventListener("open", () => {
      resolve({
        send(method, params = {}) {
          const id = nextId++;
          return new Promise((res, rej) => {
            pending.set(id, { res, rej });
            ws.send(JSON.stringify({ id, method, params }));
          });
        },
        close() {
          ws.close();
        },
      });
    });
    ws.addEventListener("message", (event) => {
      const msg = JSON.parse(String(event.data));
      if (msg.id && pending.has(msg.id)) {
        const { res, rej } = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.error) rej(new Error(`CDP ${msg.error.message}`));
        else res(msg.result);
      }
    });
    ws.addEventListener("error", (err) => reject(err));
  });
}

async function launchChrome(browserExe, userDataDir) {
  const proc = spawn(
    browserExe,
    [
      "--headless=new",
      "--remote-debugging-port=0",
      "--disable-gpu",
      "--no-sandbox",
      "--hide-scrollbars",
      `--user-data-dir=${userDataDir}`,
      "about:blank",
    ],
    { stdio: ["ignore", "pipe", "pipe"] },
  );
  const cdpPort = await new Promise((resolve, reject) => {
    let stderrBuf = "";
    const timer = setTimeout(() => reject(new Error(`Timeout Chrome: ${stderrBuf.slice(0, 300)}`)), 15000);
    proc.stderr.on("data", (chunk) => {
      stderrBuf += chunk.toString();
      const m = stderrBuf.match(/DevTools listening on ws:\/\/127\.0\.0\.1:(\d+)\//);
      if (m) {
        clearTimeout(timer);
        resolve(Number(m[1]));
      }
    });
    proc.on("exit", (code) => {
      clearTimeout(timer);
      reject(new Error(`Chrome exit ${code}: ${stderrBuf.slice(0, 300)}`));
    });
  });
  const targets = await (await fetch(`http://127.0.0.1:${cdpPort}/json/list`)).json();
  const pageTarget = targets.find((t) => t.type === "page") || targets[0];
  return { proc, wsUrl: pageTarget.webSocketDebuggerUrl };
}

function easeInOut(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

async function captureGifForLang(cdp, lang, outGifPath, milestoneDir) {
  const initRes = await cdp.send("Runtime.evaluate", {
    expression: `window.__initCard(${JSON.stringify(lang)})`,
    awaitPromise: true,
    returnByValue: true,
  });
  if (initRes.exceptionDetails) throw new Error(JSON.stringify(initRes.exceptionDetails));
  const { width, height } = initRes.result.value;

  const frames = [];
  let cursorPos = { x: width - 48, y: height - 38 };

  async function evalPage(expr) {
    const res = await cdp.send("Runtime.evaluate", {
      expression: expr,
      awaitPromise: true,
      returnByValue: true,
    });
    if (res.exceptionDetails) {
      throw new Error(`Eval error (${lang}): ${JSON.stringify(res.exceptionDetails)}`);
    }
    return res.result.value;
  }

  async function snap(delayMs, milestoneName = null) {
    const shot = await cdp.send("Page.captureScreenshot", {
      format: "png",
      clip: { x: 0, y: 0, width, height, scale: 1 },
    });
    const pngBuf = Buffer.from(shot.data, "base64");
    const png = PNG.sync.read(pngBuf);
    frames.push({ data: new Uint8Array(png.data), width: png.width, height: png.height, delayMs });
    if (milestoneName && milestoneDir) {
      fs.writeFileSync(path.join(milestoneDir, milestoneName), pngBuf);
    }
  }

  async function moveCursorToPoint(targetX, targetY, steps = 4, frameDelay = 45, startOpacityZero = false) {
    const fromX = cursorPos.x;
    const fromY = cursorPos.y;
    for (let i = 1; i <= steps; i++) {
      const p = easeInOut(i / steps);
      const x = fromX + (targetX - fromX) * p;
      const y = fromY + (targetY - fromY) * p;
      const op = startOpacityZero ? Math.min(1, i / 2) : 1;
      await cdp.send("Input.dispatchMouseEvent", { type: "mouseMoved", x, y });
      await evalPage(`window.__setCursor(${x.toFixed(1)}, ${y.toFixed(1)}, ${op.toFixed(2)})`);
      await snap(frameDelay);
    }
    cursorPos = { x: targetX, y: targetY };
    return cursorPos;
  }

  async function moveCursorTo(selector, index = 0, steps = 4, frameDelay = 45, startOpacityZero = false) {
    const target = await evalPage(`window.__getTarget(${JSON.stringify(selector)}, ${index})`);
    return moveCursorToPoint(target.x, target.y, steps, frameDelay, startOpacityZero);
  }

  async function rippleClick(selector, index = 0, hoverPauseMs = 140) {
    if (hoverPauseMs > 0) {
      await snap(hoverPauseMs);
    }
    const x = cursorPos.x;
    const y = cursorPos.y;
    const steps = [
      { size: 16, op: 0.9, delay: 65, pressed: true },
      { size: 28, op: 0.45, delay: 65, pressed: false },
    ];
    for (const s of steps) {
      await evalPage(`window.__setCursorPressed(${s.pressed})`);
      await evalPage(`window.__setRipple(${x.toFixed(1)}, ${y.toFixed(1)}, ${s.size}, ${s.op})`);
      await snap(s.delay);
    }
    await evalPage(`window.__setCursorPressed(false)`);
    await evalPage(`window.__setRipple(${x.toFixed(1)}, ${y.toFixed(1)}, 0, 0)`);
    await evalPage(`window.__clickTarget(${JSON.stringify(selector)}, ${index})`);
  }

  // 1. Last match J11 (resting, no hover)
  await cdp.send("Input.dispatchMouseEvent", { type: "mouseMoved", x: 1, y: 1 });
  await evalPage(`window.__setCursor(${cursorPos.x}, ${cursorPos.y}, 0)`);
  await evalPage(`window.__setRipple(0, 0, 0, 0)`);
  await evalPage(`window.__setTooltip(0, 0, "", 0)`);
  await snap(1350, lang === "fr" ? "01_last.png" : null);

  // 1b. Hover team logo (real scale lift only, no tooltip)
  const logoBox = await evalPage(`window.__getTarget(".logo-box.clickable", 1)`);
  await moveCursorToPoint(logoBox.x + 22, logoBox.y + 22, 4, 45, true);
  await snap(750, lang === "fr" ? "01b_logo_hover.png" : null);

  // 2. Glide to right chevron '>' and click -> Next match (J12)
  await moveCursorTo(".nav-chevron", 1, 4, 45);
  await rippleClick(".nav-chevron", 1, 140);

  // 3. Next match (resting), then hover match date/time (calendar tooltip)
  await snap(850, lang === "fr" ? "02_next.png" : null);
  const timeBox = await evalPage(`window.__getTarget(".center-meta.clickable", 0)`);
  await moveCursorToPoint(timeBox.x + 28, timeBox.y + 18, 4, 45);
  await snap(180);
  const timeTip = await evalPage(`window.__getTitle(".center-meta.clickable", 0)`);
  if (timeTip) {
    await evalPage(`window.__setTooltip(${cursorPos.x.toFixed(1)}, ${cursorPos.y.toFixed(1)}, ${JSON.stringify(timeTip)}, 1)`);
  }
  await snap(950, lang === "fr" ? "02b_time_hover.png" : null);
  await evalPage(`window.__setTooltip(0, 0, "", 0)`);

  // 3b. Glide down to GPS venue link and show Google Maps tooltip
  const venueBox = await evalPage(`window.__getTarget(".footer-venue.clickable", 0)`);
  await moveCursorToPoint(venueBox.x + 18, venueBox.y, 4, 45);
  await snap(180);
  const venueTip = await evalPage(`window.__getTitle(".footer-venue.clickable", 0)`);
  if (venueTip) {
    await evalPage(`window.__setTooltip(${cursorPos.x.toFixed(1)}, ${cursorPos.y.toFixed(1)}, ${JSON.stringify(venueTip)}, 1)`);
  }
  await snap(950, lang === "fr" ? "02c_venue_hover.png" : null);
  await evalPage(`window.__setTooltip(0, 0, "", 0)`);

  // 4. Glide to round header and click -> Season schedule modal
  await moveCursorTo(".header-round", 0, 4, 45);
  await rippleClick(".header-round", 0, 140);

  // 5. Season schedule modal: scroll smoothly to past round J10, hover & click it -> jumps to J10 Played match
  await moveCursorToPoint(width - 42, Math.round(height * 0.56), 3, 45);
  await snap(650, lang === "fr" ? "03_calendar.png" : null);
  const j10Target = await evalPage(`window.__getCalendarRowScrollTarget(10)`);
  if (j10Target.index < 0) {
    throw new Error("J10 row not found in calendar modal");
  }
  for (let i = 1; i <= 5; i++) {
    const top = Math.round(j10Target.scrollTop * easeInOut(i / 5));
    await evalPage(`window.__scrollModal(${top})`);
    await snap(55);
  }
  await snap(420);
  await moveCursorTo(".calendar-row", j10Target.index, 4, 45);
  await snap(220, lang === "fr" ? "03b_calendar_j10_hover.png" : null);
  await rippleClick(".calendar-row", j10Target.index, 120);

  // 5b. Played match J10, move cursor onto '>' so result label is unobstructed, then step '>' -> J11 -> '>' -> J12 Next match
  await moveCursorTo(".nav-chevron", 1, 4, 45);
  await snap(1250, lang === "fr" ? "03c_played_j10.png" : null);
  await rippleClick(".nav-chevron", 1, 140);
  await snap(750);
  await rippleClick(".nav-chevron", 1, 140);
  await snap(750);

  // 6. Glide to own rank badge and click -> Standings modal
  await moveCursorTo(".rank-badge.clickable-badge", 0, 4, 45);
  await rippleClick(".rank-badge.clickable-badge", 0, 140);

  // 7. Standings modal: hold -> smooth scroll down -> hold -> close
  await moveCursorToPoint(width - 42, Math.round(height * 0.56), 3, 45);
  await snap(650, lang === "fr" ? "04_standings.png" : null);
  for (let i = 1; i <= 4; i++) {
    const top = Math.round(155 * easeInOut(i / 4));
    await evalPage(`window.__scrollModal(${top})`);
    await snap(55);
  }
  await snap(850, lang === "fr" ? "04b_standings_scrolled.png" : null);
  await moveCursorTo(".modal-close-btn", 0, 4, 45);
  await rippleClick(".modal-close-btn", 0, 140);
  await snap(220);

  // 8. Glide to recent form pill and click -> Recent form modal (100% opaque)
  await moveCursorTo(".footer-form", 0, 4, 45);
  await rippleClick(".footer-form", 0, 140);

  // 9. Recent form modal: hold -> close
  await snap(1350, lang === "fr" ? "05_form.png" : null);
  await moveCursorTo(".modal-close-btn", 0, 4, 45);
  await rippleClick(".modal-close-btn", 0, 140);
  await snap(200);

  // 10. Glide to left chevron '<' -> back to Last match J11 (seamless loop), fade cursor
  await moveCursorTo(".nav-chevron", 0, 4, 45);
  await rippleClick(".nav-chevron", 0, 140);
  await cdp.send("Input.dispatchMouseEvent", { type: "mouseMoved", x: 1, y: 1 });
  for (const op of [0.5, 0]) {
    await evalPage(`window.__setCursor(${cursorPos.x.toFixed(1)}, ${cursorPos.y.toFixed(1)}, ${op})`);
    await snap(50);
  }

  function encodeWithGlobalPalette(maxColors) {
    const totalPixels = frames[0].width * frames[0].height;
    const samples = [];
    for (let i = 0; i < frames.length; i++) {
      const f = frames[i];
      const stride = f.delayMs >= 400 ? 6 : 24;
      for (let p = 0; p < totalPixels; p += stride) {
        const off = p * 4;
        samples.push(f.data[off], f.data[off + 1], f.data[off + 2], 255);
      }
    }
    const sampleRgba = new Uint8Array(samples);
    const subPalette = quantize(sampleRgba, maxColors - 1, { format: "rgb565" });
    const globalPalette = [[0, 0, 0], ...subPalette];
    const colorDepth = Math.max(2, Math.ceil(Math.log2(globalPalette.length)));

    const encoder = GIFEncoder();
    let prevRaw = frames[0].data;
    let totalDurationMs = 0;

    for (let i = 0; i < frames.length; i++) {
      const f = frames[i];
      if (i === 0) {
        const subIdx = applyPalette(f.data, subPalette, "rgb565");
        const index = new Uint8Array(totalPixels);
        for (let p = 0; p < totalPixels; p++) {
          index[p] = subIdx[p] + 1;
        }
        encoder.writeFrame(index, f.width, f.height, {
          palette: globalPalette,
          colorDepth,
          delay: f.delayMs,
          repeat: 0,
          dispose: 1,
        });
        prevRaw = f.data;
        totalDurationMs += f.delayMs;
        continue;
      }

      let minX = f.width;
      let minY = f.height;
      let maxX = -1;
      let maxY = -1;
      const changed = [];
      for (let y = 0; y < f.height; y++) {
        for (let x = 0; x < f.width; x++) {
          const p = y * f.width + x;
          const off = p * 4;
          if (
            Math.abs(f.data[off] - prevRaw[off]) > 3 ||
            Math.abs(f.data[off + 1] - prevRaw[off + 1]) > 3 ||
            Math.abs(f.data[off + 2] - prevRaw[off + 2]) > 3
          ) {
            changed.push(p);
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }

      if (maxX < minX) {
        encoder.writeFrame(new Uint8Array([0]), 1, 1, {
          colorDepth,
          transparent: true,
          transparentIndex: 0,
          dispose: 1,
          delay: f.delayMs,
        });
        totalDurationMs += f.delayMs;
        continue;
      }

      const cropW = maxX - minX + 1;
      const cropH = maxY - minY + 1;
      const cropIndex = new Uint8Array(cropW * cropH);
      const changedRgba = new Uint8Array(changed.length * 4);
      for (let k = 0; k < changed.length; k++) {
        const off = changed[k] * 4;
        const kOff = k * 4;
        changedRgba[kOff] = f.data[off];
        changedRgba[kOff + 1] = f.data[off + 1];
        changedRgba[kOff + 2] = f.data[off + 2];
        changedRgba[kOff + 3] = 255;
      }
      const subIdx = applyPalette(changedRgba, subPalette, "rgb565");
      for (let k = 0; k < changed.length; k++) {
        const p = changed[k];
        const x = p % f.width;
        const y = (p - x) / f.width;
        cropIndex[(y - minY) * cropW + (x - minX)] = subIdx[k] + 1;
      }
      prevRaw = f.data;

      const frameStart = encoder.bytesView().length;
      encoder.writeFrame(cropIndex, cropW, cropH, {
        colorDepth,
        transparent: true,
        transparentIndex: 0,
        dispose: 1,
        delay: f.delayMs,
      });
      // Patch the Image Descriptor (0x2C) left/top offset so gifenc writes a cropped sub-frame.
      const view = encoder.bytesView();
      const descOffset = frameStart + 8;
      if (view[descOffset] !== 0x2c) {
        throw new Error(`Expected GIF Image Descriptor 0x2c at ${descOffset}, got ${view[descOffset]}`);
      }
      view[descOffset + 1] = minX & 0xff;
      view[descOffset + 2] = (minX >> 8) & 0xff;
      view[descOffset + 3] = minY & 0xff;
      view[descOffset + 4] = (minY >> 8) & 0xff;
      totalDurationMs += f.delayMs;
    }
    encoder.finish();
    return { gifBytes: encoder.bytes(), totalDurationMs, maxColors };
  }

  let encoded = encodeWithGlobalPalette(256);
  if (encoded.gifBytes.length >= 398000) {
    encoded = encodeWithGlobalPalette(128);
  }
  if (encoded.gifBytes.length >= 398000) {
    encoded = encodeWithGlobalPalette(64);
  }
  const gifBytes = encoded.gifBytes;
  const totalMs = encoded.totalDurationMs;
  fs.mkdirSync(path.dirname(outGifPath), { recursive: true });
  fs.writeFileSync(outGifPath, gifBytes);

  return {
    lang,
    outGifPath,
    width,
    height,
    frames: frames.length,
    durationSec: Number((totalMs / 1000).toFixed(2)),
    bytes: gifBytes.length,
    colors: encoded.maxColors,
  };
}

async function main() {
  const { help, debugDir } = parseArgs(process.argv.slice(2));
  if (help) {
    printUsage();
    return;
  }

  if (!fs.existsSync(path.join(DIST_DIR, "ha-ffbb-tracker-card.js"))) {
    throw new Error("dist/ha-ffbb-tracker-card.js is missing. Run `npm run build` first.");
  }

  const tokenRef = { token: DEFAULT_TOKEN };
  const [mdiPaths, eng] = await Promise.all([
    fetchMdiPaths(),
    fetchDirectusJson(
      `items/ffbbserver_engagements/${ENGAGEMENT_ID}`,
      {
        fields:
          "id,nom,numeroEquipe,logo,idOrganisme.id,idOrganisme.nom,idOrganisme.code,idOrganisme.logo,idCompetition.id,idCompetition.nom,idCompetition.code,idPoule.id,idPoule.nom",
      },
      tokenRef,
    ),
  ]);

  const poule = await fetchDirectusJson(
    `items/ffbbserver_poules/${eng.idPoule.id}`,
    {
      fields: POULE_FIELDS,
      "deep[rencontres][_limit]": 1000,
      "deep[rencontres][_sort]": "date_rencontre",
      "deep[classements][_limit]": 100,
      "deep[classements][_sort]": "position",
    },
    tokenRef,
  );

  const payloadsByLang = {
    fr: buildHaStates(ENGAGEMENT_ID, eng, poule, "fr"),
    en: buildHaStates(ENGAGEMENT_ID, eng, poule, "en"),
  };

  const htmlPage = buildHtml(mdiPaths, payloadsByLang);
  const server = http.createServer((req, res) => {
    const reqPath = decodeURIComponent((req.url || "/").split("?")[0]);
    if (reqPath === "/") {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(htmlPage);
      return;
    }
    let diskPath = null;
    if (reqPath.startsWith("/dist/")) {
      diskPath = path.resolve(DIST_DIR, reqPath.slice("/dist/".length));
    } else if (reqPath.startsWith("/local/community/ha-ffbb-tracker-card/brand/")) {
      diskPath = path.resolve(DIST_DIR, "brand", reqPath.slice("/local/community/ha-ffbb-tracker-card/brand/".length));
    }
    if (diskPath && diskPath.startsWith(DIST_DIR + path.sep) && fs.existsSync(diskPath) && fs.statSync(diskPath).isFile()) {
      res.writeHead(200, { "Content-Type": getMimeType(diskPath) });
      fs.createReadStream(diskPath).pipe(res);
      return;
    }
    res.writeHead(404);
    res.end("Not found");
  });

  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}/`;

  if (debugDir) {
    fs.mkdirSync(debugDir, { recursive: true });
  }
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "ffbb-gif-"));
  let proc = null;
  let cdp = null;

  try {
    const browserExe = findBrowserExecutable();
    const launched = await launchChrome(browserExe, tempDir);
    proc = launched.proc;
    cdp = await connectCdp(launched.wsUrl);
    await cdp.send("Page.enable");
    await cdp.send("Runtime.enable");
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 560,
      height: 600,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await cdp.send("Page.navigate", { url: baseUrl });

    const deadline = Date.now() + 20000;
    let booted = false;
    while (Date.now() < deadline) {
      const r = await cdp.send("Runtime.evaluate", {
        expression: "Boolean(window.__BOOTED__)",
        returnByValue: true,
      });
      if (r?.result?.value) {
        booted = true;
        break;
      }
      await new Promise((res) => setTimeout(res, 100));
    }
    if (!booted) throw new Error("Page did not boot");

    const frOut = path.join(SCREENSHOTS_DIR, "fr", "card_preview.gif");
    const enOut = path.join(SCREENSHOTS_DIR, "en", "card_preview.gif");

    const frStat = await captureGifForLang(cdp, "fr", frOut, debugDir);
    const enStat = await captureGifForLang(cdp, "en", enOut, null);

    if (debugDir) {
      fs.copyFileSync(frOut, path.join(debugDir, "card_preview_fr.gif"));
      fs.copyFileSync(enOut, path.join(debugDir, "card_preview_en.gif"));
    }

    console.log(JSON.stringify({ ok: true, fr: frStat, en: enStat }, null, 2));
  } finally {
    try { cdp?.close(); } catch { /* ignore */ }
    try { proc?.kill(); } catch { /* ignore */ }
    try { server.close(); } catch { /* ignore */ }
    setTimeout(() => {
      try { fs.rmSync(tempDir, { recursive: true, force: true }); } catch { /* ignore */ }
    }, 300).unref();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
