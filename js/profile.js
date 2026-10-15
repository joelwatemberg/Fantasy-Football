window.PLAYER_BY_RANK = Object.fromEntries(PLAYERS.map(p => [p.rank, p]));

const params = new URLSearchParams(window.location.search);
const rank = parseInt(params.get("rank"), 10);
const player = PLAYERS.find(p => p.rank === rank);

const container = document.getElementById("profile-container");
const navContainer = document.getElementById("nav-players");

function statBlock(label, value) {
  return `<div class="stat"><div class="label">${label}</div><div class="value">${value}</div></div>`;
}

function teamContextSection(p) {
  const t = p.team_context;
  return `
    <section class="profile-section">
      <h3>Team Context — ${p.teamName}</h3>
      <div class="stat-row">
        ${statBlock("Win Total", `${fmtNum(t.winTotal)} (${ordinal(t.winTotalRank)})`)}
        ${statBlock("Offense Rating", `${fmtNum(t.offRating)} (${ordinal(t.offRank)})`)}
        ${statBlock("O-Line Rank", ordinal(t.olRank))}
        ${statBlock("Defensive Rating", `${fmtNum(t.defRating)} (${ordinal(t.defRank)})`)}
        ${statBlock("Full Season SOS", ordinal(t.sosFullRank))}
        ${statBlock("Playoff SOS (Wk 15-17)", ordinal(t.sosPlayoffRank))}
      </div>
      <p class="section-note">Win total, offense rating & defensive rating from PFF/profootballmania 2026 season projections.
      O-Line: PFF 2026 rankings. Full Season SOS: opponents' 2025 win% across the whole schedule, hardest (1) to easiest (32).
      Playoff SOS: Sharp Football Analysis fantasy-playoff (weeks 15-17) passing strength of schedule, easiest (1) to hardest (32)
      — note these two SOS rankings use different methodologies (win% vs. passing-specific), so they won't always agree.</p>
    </section>
  `;
}

function lastYearSection(p) {
  const ly = p.lastYear;
  if (!ly) return "";
  if (ly.type === "rookie") {
    return `
      <section class="profile-section">
        <h3>2025 Season</h3>
        <p class="section-note">Rookie — no 2025 NFL statistics.</p>
      </section>
    `;
  }
  if (ly.type === "dst") {
    return `
      <section class="profile-section">
        <h3>2025 Season</h3>
        <div class="stat-row">
          ${statBlock("PPG (Standard)", fmtNum(ly.ppg))}
          ${statBlock("Position Rank", ordinal(ly.posRank2025))}
        </div>
        <p class="section-note">Source: FantasyPros 2025 team defense/special teams season stats.</p>
      </section>
    `;
  }
  const usageApplicable = ["RB", "WR", "TE"].includes(p.position);
  return `
    <section class="profile-section">
      <h3>2025 Season (Half-PPR)</h3>
      <div class="stat-row">
        ${statBlock("PPG", fmtNum(ly.halfPprPpg))}
        ${statBlock("Position Rank", ly.posRank2025 ? `${p.position}${ly.posRank2025}` : "Unranked (<4 GP)")}
        ${statBlock("Games Played", ly.games)}
        ${statBlock("Total Points", fmtNum(ly.halfPprTotal))}
      </div>
      ${usageApplicable ? `
      <div class="stat-row">
        ${statBlock("Target Share", fmtPct(ly.targetShare))}
        ${statBlock("Air Yards Share", fmtPct(ly.airYardsShare))}
        ${statBlock("WOPR", fmtNum(ly.wopr, 2))}
        ${statBlock(p.position === "RB" ? "Carries" : "Targets / Rec", p.position === "RB" ? ly.carries : `${ly.targets} / ${ly.receptions}`)}
      </div>` : ""}
      ${ly.note ? `<p class="section-note">${ly.note}</p>` : ""}
      <p class="section-note">Half-PPR points computed from 2025 regular-season stats (nflverse). WOPR = weighted opportunity
      rating, combining target share and air yards share — a standard usage/opportunity metric.</p>
    </section>
  `;
}

function injurySection(p) {
  const inj = p.injury;
  if (!inj) return "";
  const flagged = inj.status !== "None reported";
  return `
    <section class="profile-section">
      <h3>Injury Status <span class="asof">as of ${inj.asOf}</span></h3>
      <p class="${flagged ? "injury-flag" : "section-note"}">${flagged ? `<strong>${inj.status}:</strong> ` : ""}${inj.note}</p>
      <p class="section-note">Snapshot, not live — re-check closer to your draft for updates.</p>
    </section>
  `;
}

function notesSection(p) {
  if (!p.notes) return "";
  return `
    <section class="profile-section">
      <h3>Role & Context Notes <span class="asof">as of ${p.notes.asOf}</span></h3>
      <p><strong>Role/competition:</strong> ${p.notes.role}</p>
      <p><strong>Scheme/context:</strong> ${p.notes.scheme}</p>
    </section>
  `;
}

function yahooAnalystsSection(p) {
  const a = p.yahooAnalysts;
  const rows = Object.entries(a).map(([name, rk]) => `<div class="stat"><div class="label">${name}</div><div class="value">${rk === null ? "—" : "#" + rk}</div></div>`).join("");
  return `
    <section class="profile-section">
      <h3>Yahoo Consensus Detail</h3>
      <div class="stat-row">${rows}</div>
      <p class="section-note">Yahoo average rank: ${fmtNum(p.yahooAvg)} (overall #${p.rank})</p>
    </section>
  `;
}

if (!player) {
  document.title = "Player Not Found — 2026 Fantasy Football Rankings";
  container.innerHTML = `<div class="not-found"><p>No player found for that ranking.</p></div>`;
} else {
  document.getElementById("page-title").textContent = player.name;
  document.title = `${player.name} — 2026 Fantasy Football Profile`;

  container.innerHTML = `
    <div class="profile-card">
      <div class="avatar">${avatarHTML(player, 140)}</div>
      <div class="details">
        <h2>${player.name}</h2>
        <div class="team">${player.teamName} (${player.team})</div>
        ${positionBadge(player.position)}
        <div class="stat-row">
          <div class="stat"><div class="label">Draft Rank</div><div class="value">#${player.rank}</div></div>
          <div class="stat"><div class="label">Position</div><div class="value">${player.position}</div></div>
          <div class="stat"><div class="label">Team</div><div class="value">${player.team}</div></div>
        </div>
      </div>
    </div>

    ${teamContextSection(player)}
    ${lastYearSection(player)}
    ${injurySection(player)}
    ${notesSection(player)}
    ${yahooAnalystsSection(player)}
  `;

  const prev = PLAYERS.find(p => p.rank === player.rank - 1);
  const next = PLAYERS.find(p => p.rank === player.rank + 1);

  navContainer.innerHTML = `
    ${prev ? `<a href="player.html?rank=${prev.rank}">&larr; #${prev.rank} ${prev.name}</a>` : "<span></span>"}
    ${next ? `<a href="player.html?rank=${next.rank}">#${next.rank} ${next.name} &rarr;</a>` : "<span></span>"}
  `;
}
