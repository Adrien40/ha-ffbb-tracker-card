#!/usr/bin/env node
// Generates the localized FR and EN static screenshot galleries in
// docs/screenshots/{fr,en}/*.png using live FFBB API data, the built bundle
// (dist/ha-ffbb-tracker-card.js), and headless Chrome/Edge over CDP.
//
// Usage:
//   npm run build && npm run screenshots
//   CHROME_PATH=/path/to/chrome node scripts/generate-screenshots.mjs

import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import http from "node:http";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const REPO_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST_DIR = path.join(REPO_DIR, "dist");
const SCREENSHOTS_DIR = path.join(REPO_DIR, "docs", "screenshots");
const API_BASE_URL = "https://api.ffbb.app";
// Public read-only Directus token exposed client-side by competitions.ffbb.com
// (same public token used by the ha-ffbb-tracker integration).
const DEFAULT_TOKEN = "bvBdsqADOnQmvFNzDRQnzYYw2g2J1ad6";
const USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

const TEAMS = {
  basketLandes: { id: "200000005334722", label: "Basket Landes SASP" },
  paris: { id: "200000005335169", label: "Paris Basketball" },
  elanBearnais: { id: "200000005335177", label: "Élan Béarnais Pau-Lacq-Orthez" },
};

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
  "chart-donut",
  "format-list-numbered",
  "calendar-month-outline",
  "map-marker-radius",
  "chevron-left",
  "chevron-right",
  "close",
  "chart-timeline-variant",
  "alert-circle-outline",
  "tune-variant",
  "palette-outline",
  "trophy",
  "trophy-outline",
  "shield-account",
  "card-multiple-outline",
  "gesture-tap-button",
  "information-outline",
  "auto-fix",
  "menu-down",
];

function printUsage() {
  console.log(`Usage: node scripts/generate-screenshots.mjs [options]

Generates the 12 localized FR & EN screenshot PNGs into docs/screenshots/{fr,en}/.
Requires a built bundle (npm run build), internet access, and Chrome or Edge.

Options:
  -h, --help    Show this help message and exit

Environment:
  CHROME_PATH   Optional path to a Chromium/Chrome/Edge executable`);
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

function buildHaStatesForTeam(engagementId, engagement, poule, lang, opts = {}) {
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
  const rawNextMatch = upcomingMatches.length ? upcomingMatches[0] : null;
  const nextMatch = rawNextMatch || (opts.live ? lastMatch : null);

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

  const friendlySuffix = lang === "fr" ? "Prochain match adversaire" : "Next match opponent";

  const states = {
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
        friendly_name: `${myTeamName} ${friendlySuffix}`,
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
      state: opts.live ? "on" : "off",
      attributes: {},
    },
  };

  return { entity: `sensor.${slugBase}_prochain_match_adversaire`, states };
}

function buildHtml(mdiPaths, allPayloads) {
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
      display: inline-block;
      background: #111111;
      padding: 16px;
      box-sizing: border-box;
    }
    .grid-2-all {
      display: grid;
      grid-template-columns: 454px 454px;
      gap: 16px;
      align-items: start;
    }
    .grid-3 {
      display: grid;
      grid-template-columns: repeat(3, 420px);
      gap: 16px;
      align-items: start;
    }
    .grid-3-datas {
      display: grid;
      grid-template-columns: repeat(3, 496px);
      gap: 16px;
      align-items: start;
    }
    .grid-3-modals {
      display: grid;
      grid-template-columns: repeat(3, 430px);
      gap: 16px;
      align-items: start;
    }
    .grid-3-editor {
      display: grid;
      grid-template-columns: repeat(3, 430px);
      gap: 16px;
      align-items: start;
    }
    .modal-host-wrap {
      width: 430px;
      min-height: 450px;
      display: flex;
      flex-direction: column;
    }
    .modal-host-wrap ffbb-tracker-card {
      flex: 1 1 auto;
      display: flex;
      flex-direction: column;
    }
    .light-theme-wrap {
      --primary-background-color: #fafafa;
      --card-background-color: #ffffff;
      --ha-card-background: #ffffff;
      --secondary-background-color: #f3f3f3;
      --primary-text-color: #212121;
      --secondary-text-color: #6b6b6b;
      --divider-color: rgba(0, 0, 0, 0.12);
      --ha-card-border-color: rgba(0, 0, 0, 0.12);
      --ha-card-border-radius: 12px;
      --ha-card-border-width: 1px;
      --primary-color: #03a9f4;
      --success-color: #2e7d32;
      --error-color: #d32f2f;
      --warning-color: #f57c00;
      color-scheme: light;
      background: #f0f2f5;
      color: #212121;
      padding: 14px;
      border-radius: 14px;
      box-sizing: border-box;
      box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.08);
    }
    .editor-dialog-box {
      background: #1c1c1c;
      border: 1px solid rgba(225, 225, 225, 0.14);
      border-radius: 12px;
      padding: 16px;
      box-sizing: border-box;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
    }
  </style>
</head>
<body>
  <div id="stage"></div>
  <script type="module">
    const MDI_PATHS = ${JSON.stringify(mdiPaths)};
    const PAYLOADS = ${JSON.stringify(allPayloads)};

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

    if (!customElements.get("ha-switch")) {
      customElements.define(
        "ha-switch",
        class extends HTMLElement {
          constructor() {
            super();
            this._checked = false;
            this._disabled = false;
            const root = this.attachShadow({ mode: "open" });
            root.innerHTML = \`
              <style>
                :host {
                  display: inline-flex;
                  align-items: center;
                  cursor: pointer;
                }
                .track {
                  position: relative;
                  width: 36px;
                  height: 16px;
                  border-radius: 999px;
                  background: rgba(255, 255, 255, 0.28);
                  transition: background 0.15s ease;
                }
                .thumb {
                  position: absolute;
                  top: -3px;
                  left: -2px;
                  width: 22px;
                  height: 22px;
                  border-radius: 50%;
                  background: #bdbdbd;
                  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.45);
                  transition: transform 0.15s ease, background 0.15s ease;
                }
                :host([checked]) .track {
                  background: rgba(3, 169, 244, 0.48);
                }
                :host([checked]) .thumb {
                  transform: translateX(18px);
                  background: var(--primary-color, #03a9f4);
                }
                :host([disabled]) {
                  opacity: 0.45;
                  cursor: default;
                }
              </style>
              <span class="track"><span class="thumb"></span></span>
            \`;
          }
          get checked() { return this._checked; }
          set checked(v) {
            this._checked = Boolean(v);
            if (this._checked) this.setAttribute("checked", "");
            else this.removeAttribute("checked");
          }
          get disabled() { return this._disabled; }
          set disabled(v) {
            this._disabled = Boolean(v);
            if (this._disabled) this.setAttribute("disabled", "");
            else this.removeAttribute("disabled");
          }
        }
      );
    }

    if (!customElements.get("ha-form")) {
      customElements.define(
        "ha-form",
        class extends HTMLElement {
          constructor() {
            super();
            this._hass = null;
            this._data = {};
            this._schema = [];
            this._computeLabel = null;
            this._computeHelper = null;
            this.attachShadow({ mode: "open" });
          }
          set hass(v) { this._hass = v; this._render(); }
          get hass() { return this._hass; }
          set data(v) { this._data = v || {}; this._render(); }
          get data() { return this._data; }
          set schema(v) { this._schema = Array.isArray(v) ? v : []; this._render(); }
          get schema() { return this._schema; }
          set computeLabel(v) { this._computeLabel = v; this._render(); }
          get computeLabel() { return this._computeLabel; }
          set computeHelper(v) { this._computeHelper = v; this._render(); }
          get computeHelper() { return this._computeHelper; }

          _esc(s) {
            return String(s ?? "")
              .replace(/&/g, "&amp;")
              .replace(/</g, "&lt;")
              .replace(/>/g, "&gt;")
              .replace(/"/g, "&quot;");
          }

          _render() {
            const rows = (this._schema || []).map((item) => {
              const label = this._computeLabel ? this._computeLabel(item) : (item.label || item.name);
              const helper = this._computeHelper ? this._computeHelper(item) : (item.helper || "");
              const rawVal = this._data?.[item.name];
              const sel = item.selector || {};
              let innerHtml = "";

              if (sel.entity) {
                const st = this._hass?.states?.[rawVal];
                const friendly = st?.attributes?.friendly_name || rawVal || "";
                innerHtml = \`
                  <div class="mwc-field has-icon-left has-chevron">
                    <ha-icon class="lead-icon" icon="mdi:basketball"></ha-icon>
                    <div class="field-content">
                      <div class="field-label">\${this._esc(label)}</div>
                      <div class="field-value">\${this._esc(friendly)}</div>
                    </div>
                    <ha-icon class="trail-icon" icon="mdi:menu-down"></ha-icon>
                  </div>
                \`;
              } else if (sel.select) {
                const eff = rawVal !== undefined && rawVal !== "" ? rawVal : item.default;
                const opt = (sel.select.options || []).find((o) => o.value === eff);
                const display = opt ? opt.label : (eff ?? "");
                innerHtml = \`
                  <div class="mwc-field has-chevron">
                    <div class="field-content">
                      <div class="field-label">\${this._esc(label)}</div>
                      <div class="field-value">\${this._esc(display)}</div>
                    </div>
                    <ha-icon class="trail-icon" icon="mdi:menu-down"></ha-icon>
                  </div>
                \`;
              } else if (sel.icon) {
                const iconVal = rawVal || "";
                innerHtml = \`
                  <div class="mwc-field \${iconVal ? "has-icon-left" : ""}">
                    \${iconVal ? \`<ha-icon class="lead-icon icon-bright" icon="\${this._esc(iconVal)}"></ha-icon>\` : ""}
                    <div class="field-content">
                      <div class="field-label">\${this._esc(label)}</div>
                      <div class="field-value \${iconVal ? "" : "is-empty"}">\${iconVal ? this._esc(iconVal) : "&nbsp;"}</div>
                    </div>
                  </div>
                \`;
              } else {
                const txt = rawVal != null ? String(rawVal) : "";
                innerHtml = \`
                  <div class="mwc-field">
                    <div class="field-content">
                      <div class="field-label">\${this._esc(label)}</div>
                      <div class="field-value \${txt ? "" : "is-empty"}">\${txt ? this._esc(txt) : "&nbsp;"}</div>
                    </div>
                  </div>
                \`;
              }

              return \`
                <div class="form-row">
                  \${innerHtml}
                  \${helper ? \`<div class="field-helper">\${this._esc(helper)}</div>\` : ""}
                </div>
              \`;
            }).join("");

            this.shadowRoot.innerHTML = \`
              <style>
                :host { display: block; }
                .form-stack {
                  display: flex;
                  flex-direction: column;
                  gap: 12px;
                }
                .form-row {
                  display: flex;
                  flex-direction: column;
                }
                .mwc-field {
                  display: flex;
                  align-items: center;
                  gap: 10px;
                  background: rgba(255, 255, 255, 0.06);
                  border-radius: 4px 4px 0 0;
                  border-bottom: 1px solid rgba(255, 255, 255, 0.36);
                  padding: 7px 12px 6px;
                  min-height: 40px;
                  box-sizing: border-box;
                }
                .field-content {
                  flex: 1 1 auto;
                  min-width: 0;
                }
                .field-label {
                  font-size: 11px;
                  line-height: 1.2;
                  color: var(--secondary-text-color, #a6a6a6);
                  white-space: nowrap;
                  overflow: hidden;
                  text-overflow: ellipsis;
                }
                .field-value {
                  margin-top: 2px;
                  font-size: 13.5px;
                  line-height: 1.3;
                  color: var(--primary-text-color, #e1e1e1);
                  white-space: nowrap;
                  overflow: hidden;
                  text-overflow: ellipsis;
                }
                .field-value.is-empty {
                  color: transparent;
                }
                .lead-icon {
                  --mdc-icon-size: 20px;
                  color: var(--secondary-text-color, #9b9b9b);
                }
                .lead-icon.icon-bright {
                  color: var(--primary-text-color, #e1e1e1);
                }
                .trail-icon {
                  --mdc-icon-size: 20px;
                  color: var(--secondary-text-color, #9b9b9b);
                }
                .field-helper {
                  margin-top: 4px;
                  padding: 0 12px;
                  font-size: 11.5px;
                  line-height: 1.35;
                  color: var(--secondary-text-color, #9b9b9b);
                }
              </style>
              <div class="form-stack">\${rows}</div>
            \`;
          }
        }
      );
    }

    await import("/dist/ha-ffbb-tracker-card.js");

    function makeHass(lang, states) {
      return {
        language: lang,
        locale: { language: lang, time_format: "24" },
        config: { language: lang, time_zone: "Europe/Paris" },
        states,
      };
    }

    function createCard(teamKey, lang, configOverride = {}, stateOpts = {}) {
      const bundle = PAYLOADS[lang][stateOpts.live ? teamKey + "_live" : teamKey];
      const CardClass = customElements.get("ffbb-tracker-card");
      const el = new CardClass();
      el.setConfig({
        type: "custom:ffbb-tracker-card",
        entity: bundle.entity,
        ...configOverride,
      });
      el.hass = makeHass(lang, bundle.states);
      return el;
    }

    function createEditor(teamKey, lang, configOverride = {}, tabIndex = 0) {
      const bundle = PAYLOADS[lang][teamKey];
      const EditorClass = customElements.get("ffbb-tracker-card-editor");
      const ed = new EditorClass();
      ed.hass = makeHass(lang, bundle.states);
      ed.setConfig({
        type: "custom:ffbb-tracker-card",
        entity: bundle.entity,
        ...configOverride,
      });
      ed._tabIndexTarget = tabIndex;
      return ed;
    }

    async function waitImages(rootEls) {
      const imgs = [];
      for (const el of rootEls) {
        if (el?.shadowRoot) {
          imgs.push(...el.shadowRoot.querySelectorAll("img"));
        }
      }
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

    window.__renderScene = async function(sceneId, lang) {
      const stage = document.getElementById("stage");
      stage.innerHTML = "";
      const cards = [];

      if (sceneId === "01-all-cards") {
        const grid = document.createElement("div");
        grid.className = "grid-2-all";
        const left = createCard("basketLandes", lang, {
          show_match_card: true,
          show_stats_card: true,
          show_standings_card: false,
          colored_form: true,
          default_match_view: "last",
        });
        const right = createCard("basketLandes", lang, {
          show_match_card: false,
          show_stats_card: false,
          show_standings_card: true,
        });
        grid.append(left, right);
        stage.appendChild(grid);
        cards.push(left, right);
        await Promise.all(cards.map((c) => c.updateComplete));
      } else if (sceneId === "02-match-states") {
        const grid = document.createElement("div");
        grid.className = "grid-3";
        const c1 = createCard("basketLandes", lang, {
          default_match_view: "next",
          colored_form: true,
        });
        const c2 = createCard("paris", lang, {
          default_match_view: "next",
          colored_form: true,
        }, { live: true });
        const c3 = createCard("elanBearnais", lang, {
          default_match_view: "last",
          colored_form: true,
        });
        grid.append(c1, c2, c3);
        stage.appendChild(grid);
        cards.push(c1, c2, c3);
        await Promise.all(cards.map((c) => c.updateComplete));
      } else if (sceneId === "03-datas-card") {
        const grid = document.createElement("div");
        grid.className = "grid-3-datas";
        const c1 = createCard("basketLandes", lang, {
          show_match_card: false,
          show_stats_card: true,
          show_standings_card: false,
          colored_stats: false,
        });
        const c2 = createCard("paris", lang, {
          show_match_card: false,
          show_stats_card: true,
          show_standings_card: false,
          colored_stats: true,
        });
        const c3 = createCard("elanBearnais", lang, {
          show_match_card: false,
          show_stats_card: true,
          show_standings_card: false,
          colored_stats: true,
        });
        grid.append(c1, c2, c3);
        stage.appendChild(grid);
        cards.push(c1, c2, c3);
        await Promise.all(cards.map((c) => c.updateComplete));
      } else if (sceneId === "04-modals") {
        const grid = document.createElement("div");
        grid.className = "grid-3-modals";

        const w1 = document.createElement("div");
        w1.className = "modal-host-wrap";
        const c1 = createCard("basketLandes", lang, {
          default_match_view: "last",
          show_calendar_logos: true,
        });
        w1.appendChild(c1);

        const w2 = document.createElement("div");
        w2.className = "modal-host-wrap";
        const c2 = createCard("basketLandes", lang, {
          default_match_view: "last",
          standings_popup_detailed: true,
          show_standings_logos: true,
        });
        w2.appendChild(c2);

        const w3 = document.createElement("div");
        w3.className = "modal-host-wrap";
        const c3 = createCard("basketLandes", lang, {
          default_match_view: "last",
          colored_form: true,
        });
        w3.appendChild(c3);

        grid.append(w1, w2, w3);
        stage.appendChild(grid);
        cards.push(c1, c2, c3);
        await Promise.all(cards.map((c) => c.updateComplete));

        c1.shadowRoot.querySelector(".header-round")?.click();
        c2.shadowRoot.querySelector(".rank-badge.clickable-badge")?.click();
        c3.shadowRoot.querySelector(".footer-form")?.click();
        await Promise.all(cards.map((c) => c.updateComplete));
      } else if (sceneId === "05-customization") {
        const grid = document.createElement("div");
        grid.className = "grid-3";

        const c1 = createCard("basketLandes", lang, {
          accent_color: "custom",
          custom_accent_color: "#1e88e5",
          logo_size: "extra_large",
          rank_badge_style: "solid",
          colored_form: true,
          default_match_view: "last",
        });

        const c2 = createCard("elanBearnais", lang, {
          accent_color: "custom",
          custom_accent_color: "#2e7d32",
          rank_badge_style: "none",
          show_watermark: false,
          default_match_view: "last",
          colored_form: true,
        });

        const lightWrap = document.createElement("div");
        lightWrap.className = "light-theme-wrap";
        const c3 = createCard("paris", lang, {
          default_match_view: "last",
          colored_form: true,
          rank_badge_style: "solid",
        });
        lightWrap.appendChild(c3);

        grid.append(c1, c2, lightWrap);
        stage.appendChild(grid);
        cards.push(c1, c2, c3);
        await Promise.all(cards.map((c) => c.updateComplete));
      } else if (sceneId === "06-visual-editor") {
        const grid = document.createElement("div");
        grid.className = "grid-3-editor";

        const baseEditorCfg = {
          show_match_card: true,
          show_stats_card: true,
          show_standings_card: true,
          colored_form: true,
          colored_stats: true,
          accent_color: "custom",
          custom_accent_color: "#1e88e5",
        };

        const editors = [0, 1, 2].map((tabIdx) => {
          const box = document.createElement("div");
          box.className = "editor-dialog-box";
          const ed = createEditor("basketLandes", lang, baseEditorCfg, tabIdx);
          box.appendChild(ed);
          grid.appendChild(box);
          return ed;
        });

        stage.appendChild(grid);
        cards.push(...editors);
        await Promise.all(editors.map((e) => e.updateComplete));
        editors.forEach((e, idx) => {
          const tabs = e.shadowRoot?.querySelectorAll(".editor-tab");
          if (tabs && tabs[idx]) tabs[idx].click();
        });
        await Promise.all(editors.map((e) => e.updateComplete));
      } else if (sceneId === "07-compact-cards") {
        const grid = document.createElement("div");
        grid.className = "grid-2-all";

        const col1 = document.createElement("div");
        col1.style.cssText = "display:flex;flex-direction:column;gap:14px;";
        const s1 = createCard("basketLandes", lang, {
          match_card_layout: "compact_symmetric",
          default_match_view: "next",
          compact_info_bar: true,
          colored_form: true,
        });
        const s2 = createCard("basketLandes", lang, {
          match_card_layout: "compact_aligned",
          default_match_view: "last",
          compact_info_bar: true,
          colored_form: true,
          rank_badge_style: "solid",
        });
        col1.append(s1, s2);

        const col2 = document.createElement("div");
        col2.style.cssText = "display:flex;flex-direction:column;gap:14px;";
        const s3 = createCard("paris", lang, {
          match_card_layout: "compact_symmetric",
          default_match_view: "last",
          compact_info_bar: false,
        });
        const lightWrap = document.createElement("div");
        lightWrap.className = "light-theme-wrap";
        const s4 = createCard("elanBearnais", lang, {
          match_card_layout: "compact_aligned",
          default_match_view: "last",
          compact_info_bar: true,
          colored_form: false,
        });
        lightWrap.appendChild(s4);
        col2.append(s3, lightWrap);

        grid.append(col1, col2);
        stage.appendChild(grid);
        cards.push(s1, s2, s3, s4);
        await Promise.all(cards.map((c) => c.updateComplete));
      }

      await waitImages(cards);
      await new Promise((r) => requestAnimationFrame(() => setTimeout(r, 200)));
      const rect = stage.getBoundingClientRect();
      return { width: Math.ceil(rect.width), height: Math.ceil(rect.height) };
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
  if (ext === ".json") return "application/json; charset=utf-8";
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

async function main() {
  if (process.argv.includes("--help") || process.argv.includes("-h")) {
    printUsage();
    return;
  }

  if (!fs.existsSync(path.join(DIST_DIR, "ha-ffbb-tracker-card.js"))) {
    throw new Error("dist/ha-ffbb-tracker-card.js is missing. Run `npm run build` first.");
  }

  const tokenRef = { token: DEFAULT_TOKEN };
  const [mdiPaths, engEntries] = await Promise.all([
    fetchMdiPaths(),
    Promise.all(
      Object.entries(TEAMS).map(async ([key, info]) => {
        const eng = await fetchDirectusJson(
          `items/ffbbserver_engagements/${info.id}`,
          {
            fields:
              "id,nom,numeroEquipe,logo,idOrganisme.id,idOrganisme.nom,idOrganisme.code,idOrganisme.logo,idCompetition.id,idCompetition.nom,idCompetition.code,idPoule.id,idPoule.nom",
          },
          tokenRef,
        );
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
        return [key, { id: info.id, eng, poule }];
      }),
    ),
  ]);

  const rawByTeam = Object.fromEntries(engEntries);
  const allPayloads = {};
  for (const lang of ["fr", "en"]) {
    allPayloads[lang] = {};
    for (const [key, data] of Object.entries(rawByTeam)) {
      allPayloads[lang][key] = buildHaStatesForTeam(data.id, data.eng, data.poule, lang, { live: false });
      allPayloads[lang][`${key}_live`] = buildHaStatesForTeam(data.id, data.eng, data.poule, lang, { live: true });
    }
  }

  const htmlPage = buildHtml(mdiPaths, allPayloads);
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

  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "ffbb-gal-"));
  let proc = null;
  let cdp = null;

  const scenes = [
    { id: "01-all-cards", dpr: 1.5 },
    { id: "02-match-states", dpr: 1.5 },
    { id: "03-datas-card", dpr: 1.5 },
    { id: "04-modals", dpr: 1.5 },
    { id: "05-customization", dpr: 1.5 },
    { id: "06-visual-editor", dpr: 1.5 },
    { id: "07-compact-cards", dpr: 1.5 },
  ];

  const results = [];
  try {
    const browserExe = findBrowserExecutable();
    const launched = await launchChrome(browserExe, tempDir);
    proc = launched.proc;
    cdp = await connectCdp(launched.wsUrl);
    await cdp.send("Page.enable");
    await cdp.send("Runtime.enable");
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 1700,
      height: 2400,
      deviceScaleFactor: 1.5,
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

    for (const lang of ["fr", "en"]) {
      const outDir = path.join(SCREENSHOTS_DIR, lang);
      fs.mkdirSync(outDir, { recursive: true });
      for (const scene of scenes) {
        const evalRes = await cdp.send("Runtime.evaluate", {
          expression: `window.__renderScene(${JSON.stringify(scene.id)}, ${JSON.stringify(lang)})`,
          awaitPromise: true,
          returnByValue: true,
        });
        if (evalRes.exceptionDetails) {
          throw new Error(`Render error ${lang}/${scene.id}: ${JSON.stringify(evalRes.exceptionDetails)}`);
        }
        const box = evalRes.result.value;
        const shot = await cdp.send("Page.captureScreenshot", {
          format: "png",
          clip: { x: 0, y: 0, width: box.width, height: box.height, scale: 1 },
        });
        const outPath = path.join(outDir, `${scene.id}.png`);
        const buf = Buffer.from(shot.data, "base64");
        fs.writeFileSync(outPath, buf);
        results.push({ lang, scene: scene.id, width: box.width, height: box.height, bytes: buf.length });
      }
    }
    console.log(JSON.stringify({ ok: true, count: results.length, results }, null, 2));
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
