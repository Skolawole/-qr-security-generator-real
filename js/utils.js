/* Shared helpers used by register.js, item.js, admin.js */

// Turn a PIN into a SHA-256 hex hash so the raw PIN is never stored.
async function hashPin(pin) {
  const enc = new TextEncoder().encode(pin);
  const buf = await crypto.subtle.digest("SHA-256", enc);
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

// Build the public lookup URL for a given item id, based on wherever
// this site is currently hosted (works on localhost AND GitHub Pages).
function buildItemUrl(itemId) {
  const path = window.location.pathname.replace(/register\.html$/, "");
  return `${window.location.origin}${path}item.html?id=${itemId}`;
}

function getQueryParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

function statusBadge(status) {
  const map = {
    registered: ["badge-registered", "Registered"],
    lost: ["badge-lost", "Reported lost"],
    found: ["badge-found", "Recovered"]
  };
  const [cls, label] = map[status] || map.registered;
  return `<span class="badge ${cls}">${label}</span>`;
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str ?? "";
  return div.innerHTML;
}

function formatDate(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}
