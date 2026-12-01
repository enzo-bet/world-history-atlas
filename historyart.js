/* World History Atlas: illustrations drawn in code for entries with no free picture.
   Each kind gets its own emblem (swords, fortress, crown, scroll, columns…), with the entry's name and year on a ribbon. */
(function () {
  "use strict";
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const hueOf = s => { let h = 0; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) % 360; return h; };
  const yr = y => !y ? "" : y < 0 ? -y + " BC" : String(y);
  const G = "#d9b45a", GD = "#8a6a22";
  const E = {
    swords: `<g stroke-linecap="round"><path d="M70 30L140 110" stroke="#cfd6e0" stroke-width="7"/><path d="M150 30L80 110" stroke="#cfd6e0" stroke-width="7"/><path d="M128 100l18-18M92 100L74 82" stroke="${G}" stroke-width="8"/><path d="M140 110l12 12M80 110l-12 12" stroke="#6b4a2a" stroke-width="8"/></g>`,
    fortress: `<path d="M50 120V60h14v10h12V60h14v10h12V48h16v22h12V60h14v10h12V60h14v60z" fill="#a89a84" stroke="#5e5446" stroke-width="2"/><path d="M98 120V96a12 12 0 0 1 24 0v24z" fill="#3b2f22"/><path d="M110 48V24l18 7-18 7" fill="#c0392b" stroke="#5e5446"/>`,
    crown: `<path d="M58 110L50 52l28 26 32-40 32 40 28-26-8 58z" fill="${G}" stroke="${GD}" stroke-width="3" stroke-linejoin="round"/><rect x="58" y="108" width="104" height="14" rx="3" fill="${GD}"/>${[78, 110, 142].map((x, i) => `<circle cx="${x}" cy="115" r="4" fill="${["#c0392b", "#2e86de", "#27ae60"][i]}"/>`).join("")}<circle cx="110" cy="36" r="5" fill="${G}"/>`,
    scroll: `<path d="M56 34h104v86H56z" fill="#efe2bf" stroke="#9c8650" stroke-width="2"/><rect x="48" y="28" width="124" height="12" rx="6" fill="#d8c48f" stroke="#9c8650"/><rect x="48" y="114" width="124" height="12" rx="6" fill="#d8c48f" stroke="#9c8650"/><path d="M70 56h80M70 68h80M70 80h60" stroke="#8a7650" stroke-width="3" stroke-linecap="round"/><circle cx="138" cy="98" r="11" fill="#b0302a"/><path d="M134 108l-4 14 8-5 8 5-4-14" fill="#b0302a"/>`,
    columns: `<path d="M44 50L110 22l66 28z" fill="#e6dcc6" stroke="#8d8068" stroke-width="2"/><rect x="46" y="50" width="128" height="8" fill="#d6cbb2"/>${[56, 82, 108, 134, 160].map(x => `<rect x="${x - 6}" y="58" width="12" height="58" fill="#efe7d4" stroke="#b5aa90"/>`).join("")}<rect x="40" y="116" width="140" height="10" fill="#d6cbb2"/>`,
    globe: `<circle cx="110" cy="74" r="46" fill="#2f5d8a" stroke="#183a5c" stroke-width="3"/><path d="M84 52q14 6 10 18t10 16q6 10-4 20M120 36q-6 14 8 18t18 16q4 12 14 8" fill="none" stroke="#7fbf6e" stroke-width="9" stroke-linecap="round"/><path d="M58 112q-14-38 14-70M162 112q14-38-14-70" fill="none" stroke="${G}" stroke-width="5" stroke-linecap="round"/>`,
    torch: `<path d="M104 130l-6-56h24l-6 56z" fill="#6b4a2a"/><rect x="94" y="66" width="32" height="10" rx="3" fill="${G}"/><path d="M110 64c-18-10-10-30 0-44c2 12 18 16 14 32c-2 8-8 12-14 12z" fill="#ff7a2f"/><path d="M110 62c-8-6-4-16 2-22c0 8 8 10 6 16c-1 4-4 6-8 6z" fill="#ffd166"/>`,
    candle: `<rect x="100" y="56" width="20" height="66" rx="3" fill="#ece6da"/><path d="M110 54c-8-8-2-18 2-24c2 8 8 12 4 20c-1 3-3 4-6 4z" fill="#ffb347"/><rect x="80" y="120" width="60" height="8" rx="3" fill="#777"/>`,
    hourglass: `<path d="M74 28h72M74 124h72" stroke="${GD}" stroke-width="8" stroke-linecap="round"/><path d="M82 32q0 32 28 44q28-12 28-44zM82 120q0-32 28-44q28 12 28 44z" fill="#e8f1f8" fill-opacity=".85" stroke="#9fb3c4" stroke-width="2"/><path d="M92 120q6-20 18-24q12 4 18 24z" fill="#e2b866"/><path d="M110 78v18" stroke="#e2b866" stroke-width="2"/>`,
    mask: `<circle cx="110" cy="72" r="40" fill="#cfc6b4"/><circle cx="94" cy="66" r="7" fill="#222"/><circle cx="126" cy="66" r="7" fill="#222"/><path d="M92 96q18-12 36 0" fill="none" stroke="#222" stroke-width="4"/>`,
    compass: `<circle cx="110" cy="74" r="44" fill="#efe2bf" stroke="#9c8650" stroke-width="3"/><path d="M110 34l10 40-10 40-10-40z" fill="#b0302a"/><path d="M110 74l10 0-10 40-10-40z" fill="#2c3e50"/><circle cx="110" cy="74" r="5" fill="${GD}"/>`,
    quill: `<path d="M150 26c-40 10-70 50-72 92l6 4c18-40 46-70 66-96z" fill="#f0ece2" stroke="#9a9384" stroke-width="2"/><path d="M78 118l-8 12" stroke="#333" stroke-width="3"/><rect x="58" y="112" width="40" height="14" rx="3" fill="#2c3e50"/>`
  };
  const PICK = { war: "swords", battle: "swords", state: "globe", dynasty: "crown", revolt: "torch", treaty: "scroll", dark: "candle", plague: "mask", period: "hourglass", city: "columns", ruler: "crown", leader: "swords", explorer: "compass", revolutionary: "torch", historian: "quill" };
  function draw(k, x) {
    const name = String(x[0] || ""), h = hueOf(name), t = name.toLowerCase();
    let e = PICK[k] || "hourglass"; if (k === "battle" && /siege/.test(t)) e = "fortress";
    const y = yr(x[2]);
    return `<svg class="cardsvg" viewBox="0 0 220 160" preserveAspectRatio="xMidYMid meet" role="img"><circle cx="110" cy="74" r="62" fill="hsl(${h} 30% 22%)" opacity=".55"/>${E[e]}
      <path d="M30 132h160l-10 9 10 9H30l10-9z" fill="hsl(${h} 45% 34%)"/><text x="110" y="145" text-anchor="middle" font-size="${name.length > 28 ? 7.5 : 9}" font-weight="700" fill="#f5ecd7" font-family="Georgia, serif">${esc(name.length > 38 ? name.slice(0, 37) + "…" : name)}${y ? " · " + y : ""}</text></svg>`;
  }
  window.HistoryArt = { draw, E };
})();
