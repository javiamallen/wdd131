const temperature = 9; // °C (matches static displayed value)
const windSpeed = 12; // km/h (matches static displayed value)

function calculateWindChill(temp, speed) {
  return (13.12 + 0.6215 * temp - 11.37 * Math.pow(speed, 0.16) + 0.3965 * temp * Math.pow(speed, 0.16)).toFixed(1);
}

const windChillElement = document.getElementById("windchill-value");
if (windChillElement) {
  const isViable = temperature <= 10 && windSpeed > 4.8;
  windChillElement.textContent = isViable ? `${calculateWindChill(temperature, windSpeed)} °C` : "N/A";
}

const currentYearElement = document.getElementById("currentyear");
if (currentYearElement) {
  currentYearElement.textContent = new Date().getFullYear();
}

const lastModifiedElement = document.getElementById("lastModified");
if (lastModifiedElement) {
  lastModifiedElement.textContent = `Last Modified: ${document.lastModified}`;
}