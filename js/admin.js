/* Simple local admin gate. Change this password to your own —
   since everything runs in the browser, treat this as a basic
   lock for a class demo, not real security. When you move to a
   real backend later, swap this for proper authentication. */
const ADMIN_PASSWORD = "admin1234";

const loginPanel = document.getElementById("loginPanel");
const dashboardPanel = document.getElementById("dashboardPanel");
const loginForm = document.getElementById("loginForm");
const loginError = document.getElementById("loginError");

let allRecords = [];

function isLoggedIn() {
  return sessionStorage.getItem("campustag_admin") === "true";
}

function showDashboard() {
  loginPanel.style.display = "none";
  dashboardPanel.style.display = "block";
  refreshRecords();
}

function showLogin() {
  loginPanel.style.display = "block";
  dashboardPanel.style.display = "none";
}

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  loginError.classList.remove("show");
  const password = document.getElementById("loginPassword").value;

  if (password === ADMIN_PASSWORD) {
    sessionStorage.setItem("campustag_admin", "true");
    showDashboard();
  } else {
    loginError.textContent = "Incorrect password.";
    loginError.classList.add("show");
  }
});

document.getElementById("logoutBtn").addEventListener("click", () => {
  sessionStorage.removeItem("campustag_admin");
  showLogin();
});

function refreshRecords() {
  allRecords = listItems();
  renderRecords(allRecords);
}

function renderRecords(records) {
  const body = document.getElementById("recordsBody");
  const empty = document.getElementById("emptyState");

  if (records.length === 0) {
    body.innerHTML = "";
    empty.style.display = "block";
    return;
  }
  empty.style.display = "none";

  body.innerHTML = records.map((r) => `
    <tr>
      <td>${escapeHtml(r.itemType)} — ${escapeHtml(r.itemBrand)}</td>
      <td>${escapeHtml(r.ownerName)}</td>
      <td class="mono">${escapeHtml(r.ownerId)}</td>
      <td>${escapeHtml(r.ownerContact)}</td>
      <td>${statusBadge(r.status)}</td>
      <td>${formatDate(r.createdAt)}</td>
      <td>
        <a href="item.html?id=${r.id}" class="btn btn-ghost" style="padding:6px 12px; font-size:0.8rem;">View</a>
        <button class="btn btn-danger" style="padding:6px 12px; font-size:0.8rem;" onclick="deleteRecord('${r.id}')">Delete</button>
      </td>
    </tr>
  `).join("");
}

function deleteRecord(id) {
  if (!confirm("Permanently delete this record?")) return;
  deleteItem(id);
  refreshRecords();
}

document.getElementById("searchInput").addEventListener("input", (e) => {
  const q = e.target.value.toLowerCase().trim();
  if (!q) return renderRecords(allRecords);
  const filtered = allRecords.filter((r) =>
    [r.ownerName, r.ownerId, r.itemType, r.itemBrand, r.ownerContact]
      .some((f) => (f || "").toLowerCase().includes(q))
  );
  renderRecords(filtered);
});

if (isLoggedIn()) showDashboard(); else showLogin();
