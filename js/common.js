const POSITION_COLORS = {
  QB: "#f97316",
  RB: "#22c55e",
  WR: "#3b82f6",
  TE: "#a855f7",
  K:  "#6b7280",
  DST:"#ef4444"
};

function initials(name) {
  return name
    .replace(/[^\w\s'-]/g, "")
    .split(" ")
    .filter(Boolean)
    .map(w => w[0])
    .join("")
    .slice(0, 3)
    .toUpperCase();
}

function avatarSVG(player, size) {
  const color = POSITION_COLORS[player.position] || "#6b7280";
  const text = initials(player.name);
  const fontSize = Math.round(size * 0.36);
  return `
    <svg viewBox="0 0 100 100" width="${size}" height="${size}" role="img" aria-label="${player.name} avatar">
      <defs>
        <linearGradient id="grad-${player.rank}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${color}" stop-opacity="0.95"/>
          <stop offset="100%" stop-color="${color}" stop-opacity="0.55"/>
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="50" fill="url(#grad-${player.rank})"/>
      <text x="50" y="56" text-anchor="middle" font-family="Inter, system-ui, sans-serif"
            font-weight="700" font-size="${fontSize}" fill="#0b0f14" opacity="0.9">${text}</text>
    </svg>
  `;
}

function positionBadge(position) {
  const color = POSITION_COLORS[position] || "#6b7280";
  return `<span class="badge" style="--badge-color:${color}">${position}</span>`;
}

function avatarHTML(player, size) {
  if (player.image) {
    return `<img src="${player.image}" alt="${player.name}" width="${size}" height="${size}"
             loading="lazy" decoding="async"
             style="width:${size}px;height:${size}px;border-radius:50%;object-fit:cover;background:#0b0f14;"
             onerror="this.outerHTML = window.avatarSVG(window.PLAYER_BY_RANK[${player.rank}], ${size});" />`;
  }
  return avatarSVG(player, size);
}

function ordinal(n) {
  if (n === null || n === undefined) return "—";
  const s = ["th", "st", "nd", "rd"], v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

function fmtPct(x) {
  if (x === null || x === undefined) return "—";
  return (x * 100).toFixed(1) + "%";
}

function fmtNum(x, digits) {
  if (x === null || x === undefined) return "—";
  return Number(x).toFixed(digits === undefined ? 1 : digits);
}
