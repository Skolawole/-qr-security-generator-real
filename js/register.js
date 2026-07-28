const form = document.getElementById("registerForm");
const formError = document.getElementById("formError");
const submitBtn = document.getElementById("submitBtn");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  formError.classList.remove("show");

  const pin = document.getElementById("ownerPin").value.trim();
  if (!/^\d{4}$/.test(pin)) {
    showError("PIN must be exactly 4 digits.");
    return;
  }

  const data = {
    ownerName: document.getElementById("ownerName").value.trim(),
    ownerRole: document.getElementById("ownerRole").value,
    ownerId: document.getElementById("ownerId").value.trim(),
    ownerContact: document.getElementById("ownerContact").value.trim(),
    itemType: document.getElementById("itemType").value,
    itemBrand: document.getElementById("itemBrand").value.trim(),
    itemColor: document.getElementById("itemColor").value.trim(),
    itemSerial: document.getElementById("itemSerial").value.trim(),
    status: "registered",
    createdAt: new Date().toISOString()
  };

  submitBtn.disabled = true;
  submitBtn.textContent = "Creating tag…";

  try {
    data.pinHash = await hashPin(pin);
    const itemId = generateId();
    saveItem(itemId, data);
    renderTag(itemId, data);
  } catch (err) {
    console.error(err);
    showError("Something went wrong saving your item. Please try again.");
    submitBtn.disabled = false;
    submitBtn.textContent = "Generate my tag";
  }
});

function showError(msg) {
  formError.textContent = msg;
  formError.classList.add("show");
}

function renderTag(itemId, data) {
  document.getElementById("formPanel").style.display = "none";
  const resultPanel = document.getElementById("resultPanel");
  resultPanel.style.display = "block";

  document.getElementById("tagTitle").textContent = `${data.itemType} — ${data.itemBrand}`;
  document.getElementById("tagSub").textContent = `Registered to ${data.ownerName}`;
  document.getElementById("tagIdText").textContent = itemId;

  const url = buildItemUrl(itemId);
  new QRCode(document.getElementById("qrcode"), {
    text: url,
    width: 176,
    height: 176,
    colorDark: "#12181f",
    colorLight: "#ffffff",
    correctLevel: QRCode.CorrectLevel.M
  });

  document.getElementById("downloadBtn").addEventListener("click", () => {
    setTimeout(() => {
      const canvas = document.querySelector("#qrcode canvas");
      const img = document.querySelector("#qrcode img");
      const src = canvas ? canvas.toDataURL("image/png") : img.src;
      const a = document.createElement("a");
      a.href = src;
      a.download = `campustag-${itemId}.png`;
      a.click();
    }, 100);
  });
}
