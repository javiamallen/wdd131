const storageKey = "wdd131ReviewCount";
const currentCount = Number(localStorage.getItem(storageKey)) || 0;
const updatedCount = currentCount + 1;
localStorage.setItem(storageKey, String(updatedCount));

const countElement = document.getElementById("review-count");
if (countElement) {
  countElement.textContent = String(updatedCount);
}

const summaryList = document.getElementById("submitted-summary");
if (summaryList) {
  const params = new URLSearchParams(window.location.search);
  const features = params.getAll("usefulFeatures");

  const entries = [
    ["Product ID", params.get("productName") || "Not specified"],
    ["Overall Rating", params.get("overallRating") ? `${params.get("overallRating")} / 5` : "Not specified"],
    ["Date of Installation", params.get("installDate") || "Not specified"],
    ["Useful Features", features.length ? features.join(", ") : "None selected"],
    ["Written Review", params.get("writtenReview")?.trim() || "None"],
    ["User Name", params.get("userName")?.trim() || "Anonymous"]
  ];

  entries.forEach(([label, value]) => {
    const row = document.createElement("div");
    const dt = document.createElement("dt");
    dt.textContent = label;
    const dd = document.createElement("dd");
    dd.textContent = value;
    row.append(dt, dd);
    summaryList.appendChild(row);
  });
}

const currentYearElement = document.getElementById("currentyear");
if (currentYearElement) {
  currentYearElement.textContent = new Date().getFullYear();
}

const lastModifiedElement = document.getElementById("lastModified");
if (lastModifiedElement) {
  lastModifiedElement.textContent = `Last Modified: ${document.lastModified}`;
}