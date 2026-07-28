/* ============================================================
   Local data layer — everything is stored in this browser only,
   using localStorage. No accounts, no setup, works offline.

   IMPORTANT LIMITATION: because there's no shared server, a QR
   code scanned on someone else's device won't find this record —
   it only exists in the browser that registered it. This is fine
   for demoing the concept and testing the flow yourself.

   When you're ready to make this work across real devices, swap
   the functions below for calls to Firebase, Google Sheets, or
   any other backend — nothing else in the app needs to change.
   ============================================================ */

const STORAGE_KEY = "campustag_items";

function readAll() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

function writeAll(obj) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(obj));
}

function generateId() {
  return Math.random().toString(36).slice(2, 10);
}

function saveItem(id, data) {
  const all = readAll();
  all[id] = data;
  writeAll(all);
}

function getItem(id) {
  const all = readAll();
  return all[id] || null;
}

function updateItem(id, fields) {
  const all = readAll();
  if (!all[id]) return;
  all[id] = { ...all[id], ...fields };
  writeAll(all);
}

function deleteItem(id) {
  const all = readAll();
  delete all[id];
  writeAll(all);
}

function listItems() {
  const all = readAll();
  return Object.entries(all)
    .map(([id, data]) => ({ id, ...data }))
    .sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
}
