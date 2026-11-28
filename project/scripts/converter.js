document.addEventListener("DOMContentLoaded", () => {
  const referencePeriods = [
    {
      id: "2026-annual-avg",
      label: "2026 Annual Reference Average",
      rates: { uf: 38250, utm: 67200, usd: 945 }
    },
    {
      id: "2026-nov-w4",
      label: "2026 Nov – Week 4 Avg",
      rates: { uf: 38420, utm: 67550, usd: 958 }
    },
    {
      id: "2025-annual-avg",
      label: "2025 Annual Reference Average",
      rates: { uf: 37100, utm: 65400, usd: 930 }
    }
  ];

  const unitMeta = {
    uf: { code: "UF", name: "Unidad de Fomento", decimals: 4 },
    utm: { code: "UTM", name: "Unidad Tributaria Mensual", decimals: 4 },
    usd: { code: "USD", name: "US Dollar", decimals: 2 }
  };

  const HISTORY_STORAGE_KEY = "valorclConversionHistory";

  const formEl = document.getElementById("converter-form");
  const amountInput = document.getElementById("amount-input");
  const unitSelect = document.getElementById("unit-select");
  const directionSelect = document.getElementById("direction-select");
  const periodSelect = document.getElementById("period-select");
  const customRateInput = document.getElementById("custom-rate-input");
  const saveHistoryBtn = document.getElementById("save-history-btn");
  const historyFilterEl = document.getElementById("history-filter");
  const clearHistoryBtn = document.getElementById("clear-history-btn");
  const primaryResultEl = document.getElementById("primary-result");
  const rateSummaryEl = document.getElementById("rate-summary");
  const breakdownListEl = document.getElementById("breakdown-list");
  const historyListEl = document.getElementById("history-list");

  let lastCalculation = null;

  function populatePeriods() {
    if (!periodSelect) return;
    periodSelect.innerHTML = referencePeriods
      .map((period) => `<option value="${period.id}">${period.label}</option>`)
      .join("");
  }

  function resolveRate(unitKey, periodId, customRateValue) {
    const parsedCustom = Number(customRateValue);
    if (!Number.isNaN(parsedCustom) && parsedCustom > 0) {
      return {
        rate: parsedCustom,
        sourceLabel: `Custom Rate Override`
      };
    }

    const matchedPeriod =
      referencePeriods.find((item) => item.id === periodId) || referencePeriods[0];

    return {
      rate: matchedPeriod.rates[unitKey],
      sourceLabel: `${matchedPeriod.label}`
    };
  }

  function calculateConversion() {
    if (!amountInput || !unitSelect || !directionSelect || !periodSelect) return;

    const rawAmount = Number(amountInput.value);
    const amount = Number.isNaN(rawAmount) || rawAmount < 0 ? 0 : rawAmount;
    const unitKey = unitSelect.value in unitMeta ? unitSelect.value : "uf";
    const direction = directionSelect.value;
    const meta = unitMeta[unitKey];
    const { rate, sourceLabel } = resolveRate(
      unitKey,
      periodSelect.value,
      customRateInput ? customRateInput.value : ""
    );

    let convertedValue = 0;
    let headlineText = "";

    if (direction === "clp-to-unit") {
      convertedValue = rate > 0 ? amount / rate : 0;
      headlineText = `${convertedValue.toFixed(meta.decimals)} ${meta.code}`;
    } else {
      convertedValue = amount * rate;
      headlineText = `$${Math.round(convertedValue).toLocaleString("es-CL")} CLP`;
    }

    lastCalculation = {
      id: `${Date.now()}`,
      unit: unitKey,
      unitCode: meta.code,
      direction,
      amount,
      convertedValue,
      rate,
      sourceLabel,
      headlineText
    };

    if (primaryResultEl) {
      primaryResultEl.textContent = `${headlineText}`;
    }

    if (rateSummaryEl) {
      rateSummaryEl.textContent = `1 ${meta.code} = $${rate.toLocaleString("es-CL")} CLP (${sourceLabel})`;
    }

    if (breakdownListEl) {
      const inputLabel =
        direction === "clp-to-unit"
          ? `$${amount.toLocaleString("es-CL")} CLP`
          : `${amount.toFixed(meta.decimals)} ${meta.code}`;

      breakdownListEl.innerHTML = `
        <p><strong>Input:</strong> ${inputLabel}</p>
        <p><strong>Unit Type:</strong> ${meta.name}</p>
        <p><strong>Mode:</strong> ${direction === "clp-to-unit" ? `CLP to Unit` : `Unit to CLP`}</p>
      `;
    }
  }

  function loadHistory() {
    try {
      const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (error) {
      return [];
    }
  }

  function saveHistory(items) {
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(items));
  }

  function renderHistory() {
    if (!historyListEl) return;
    const filterValue = historyFilterEl ? historyFilterEl.value : `all`;
    const allItems = loadHistory();

    const filteredItems =
      filterValue === `all`
        ? allItems
        : allItems.filter((entry) => entry.unit === filterValue);

    if (filteredItems.length === 0) {
      historyListEl.innerHTML = `<p class="result-meta">No saved conversions match this view yet.</p>`;
      return;
    }

    historyListEl.innerHTML = filteredItems
      .map(
        (entry) => `
        <div class="history-item">
          <strong>${entry.headlineText}</strong> &mdash; ${entry.sourceLabel} (Rate: $${Number(entry.rate).toLocaleString("es-CL")} CLP)
        </div>
      `
      )
      .join("");
  }

  if (formEl) {
    formEl.addEventListener("submit", (event) => {
      event.preventDefault();
      calculateConversion();
    });

    formEl.addEventListener("input", calculateConversion);
    formEl.addEventListener("change", calculateConversion);
  }

  if (saveHistoryBtn) {
    saveHistoryBtn.addEventListener("click", () => {
      calculateConversion();
      if (!lastCalculation) return;
      const updated = [lastCalculation, ...loadHistory()].slice(0, 12);
      saveHistory(updated);
      renderHistory();
    });
  }

  if (historyFilterEl) {
    historyFilterEl.addEventListener("change", renderHistory);
  }

  if (clearHistoryBtn) {
    clearHistoryBtn.addEventListener("click", () => {
      localStorage.removeItem(HISTORY_STORAGE_KEY);
      renderHistory();
    });
  }

  populatePeriods();
  calculateConversion();
  renderHistory();
});