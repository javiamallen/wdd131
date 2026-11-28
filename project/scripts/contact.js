const contactFormEl = document.getElementById("contact-form");
const confirmationEl = document.getElementById("contact-confirmation");
const CONTACT_LOG_KEY = "valorclContactNotes";

if (contactFormEl && confirmationEl) {
  contactFormEl.addEventListener("submit", (event) => {
    event.preventDefault();

    const nameVal = document.getElementById("sender-name")?.value.trim() || ``;
    const emailVal = document.getElementById("sender-email")?.value.trim() || ``;
    const topicVal = document.getElementById("topic-select")?.value || `general`;
    const messageVal = document.getElementById("message-box")?.value.trim() || ``;

    if (!nameVal || !emailVal || !messageVal) {
      confirmationEl.innerHTML = `<div class="confirmation-notice">Please fill in all required fields before sending.</div>`;
      return;
    }

    const noteRecord = {
      name: nameVal,
      email: emailVal,
      topic: topicVal,
      message: messageVal,
      submittedAt: new Date().toISOString()
    };

    const existing = JSON.parse(localStorage.getItem(CONTACT_LOG_KEY) || `[]`);
    existing.unshift(noteRecord);
    localStorage.setItem(CONTACT_LOG_KEY, JSON.stringify(existing.slice(0, 10)));

    confirmationEl.innerHTML = `
      <div class="confirmation-notice">
        <p><strong>Note recorded locally for ${nameVal}.</strong></p>
        <p>Topic: <strong>${topicVal}</strong> &bull; Reply address: ${emailVal}</p>
      </div>
    `;

    contactFormEl.reset();
  });
}