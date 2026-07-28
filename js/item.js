const itemId = getQueryParam("id");
const loadingState = document.getElementById("loadingState");
const notFoundState = document.getElementById("notFoundState");
const itemState = document.getElementById("itemState");

let currentData = null;

function loadItem() {
  if (!itemId) return showNotFound();
  const data = getItem(itemId);
  if (!data) return showNotFound();
  currentData = data;
  renderItem(currentData);
}

function showNotFound() {
  loadingState.style.display = "none";
  notFoundState.style.display = "block";
}

function renderItem(data) {
  loadingState.style.display = "none";
  itemState.style.display = "block";

  document.getElementById("statusBadgeWrap").innerHTML = statusBadge(data.status);
  document.getElementById("itemTitle").textContent = `${data.itemType} — ${data.itemBrand}`;
  document.getElementById("itemOwnerLine").textContent = `Belongs to ${data.ownerName}`;

  document.getElementById("dColor").textContent = data.itemColor || "—";
  document.getElementById("dOwner").textContent = data.ownerName;
  document.getElementById("dRole").textContent = data.ownerRole;
  document.getElementById("dContact").textContent = data.ownerContact;
  document.getElementById("dDate").textContent = formatDate(data.createdAt);
}

document.getElementById("reportFoundBtn").addEventListener("click", () => {
  if (!confirm("Let the owner know this item has been found? This marks it as recovered.")) return;
  updateItem(itemId, { status: "found" });
  currentData.status = "found";
  renderItem(currentData);
  alert("Thanks! The item is now marked as recovered. Please contact the owner to arrange its return.");
});

async function verifyPin() {
  const pin = document.getElementById("ownerPinInput").value.trim();
  const errBox = document.getElementById("ownerError");
  errBox.classList.remove("show");

  if (!/^\d{4}$/.test(pin)) {
    errBox.textContent = "Enter your 4-digit PIN.";
    errBox.classList.add("show");
    return false;
  }
  const hash = await hashPin(pin);
  if (hash !== currentData.pinHash) {
    errBox.textContent = "Incorrect PIN.";
    errBox.classList.add("show");
    return false;
  }
  return true;
}

document.getElementById("markLostBtn").addEventListener("click", async () => {
  if (!(await verifyPin())) return;
  updateItem(itemId, { status: "lost" });
  currentData.status = "lost";
  renderItem(currentData);
});

document.getElementById("markSafeBtn").addEventListener("click", async () => {
  if (!(await verifyPin())) return;
  updateItem(itemId, { status: "registered" });
  currentData.status = "registered";
  renderItem(currentData);
});

document.getElementById("deleteBtn").addEventListener("click", async () => {
  if (!(await verifyPin())) return;
  if (!confirm("This permanently deletes the record. Continue?")) return;
  deleteItem(itemId);
  itemState.style.display = "none";
  showNotFound();
  document.querySelector("#notFoundState h2").textContent = "Record deleted";
  document.querySelector("#notFoundState p").textContent = "This item's record has been removed.";
});

loadItem();
