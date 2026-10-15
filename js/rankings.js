window.PLAYER_BY_RANK = Object.fromEntries(PLAYERS.map(p => [p.rank, p]));

function lastYearLine(p) {
  if (!p.lastYear) return "";
  if (p.lastYear.type === "rookie") return "Rookie";
  if (p.lastYear.type === "dst") return `${fmtNum(p.lastYear.ppg)} PPG (${ordinal(p.lastYear.posRank2025)})`;
  const ppg = fmtNum(p.lastYear.halfPprPpg);
  const rank = p.lastYear.posRank2025 ? ` (${p.position}${p.lastYear.posRank2025})` : "";
  return `${ppg} PPG${rank}`;
}

function renderGrid(players) {
  const grid = document.getElementById("grid");
  document.getElementById("result-count").textContent = `${players.length} player${players.length === 1 ? "" : "s"}`;
  grid.innerHTML = players.map(p => `
    <a class="card" href="player.html?rank=${p.rank}">
      <span class="rank">#${p.rank}</span>
      <span class="avatar">${avatarHTML(p, 56)}</span>
      <span class="info">
        <h3>${p.name}</h3>
        <span class="team">${p.team}</span>
        ${positionBadge(p.position)}
        <span class="card-lastyear">${lastYearLine(p)}</span>
      </span>
      ${p.injury && p.injury.status !== "None reported" ? `<span class="injury-dot" title="${p.injury.status}: ${p.injury.note}"></span>` : ""}
    </a>
  `).join("");
}

function applyFilters() {
  const activeBtn = document.querySelector("#filters button.active");
  const pos = activeBtn ? activeBtn.dataset.pos : "ALL";
  const q = document.getElementById("search").value.trim().toLowerCase();

  let filtered = pos === "ALL" ? PLAYERS : PLAYERS.filter(p => p.position === pos);
  if (q) {
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.team.toLowerCase().includes(q) ||
      p.teamName.toLowerCase().includes(q)
    );
  }
  renderGrid(filtered);
}

document.getElementById("filters").addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  document.querySelectorAll("#filters button").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  applyFilters();
});

let searchDebounceTimer = null;
document.getElementById("search").addEventListener("input", () => {
  clearTimeout(searchDebounceTimer);
  searchDebounceTimer = setTimeout(applyFilters, 150);
});

applyFilters();
