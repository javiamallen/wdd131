const temples = [
  {
    templeName: "Aba Nigeria",
    location: "Aba, Nigeria",
    dedicated: "2005, August, 7",
    area: 11500,
    imageUrl:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/aba-nigeria/400x250/aba-nigeria-temple-lds-273999-wallpaper.jpg"
  },
  {
    templeName: "Manti Utah",
    location: "Manti, Utah, United States",
    dedicated: "1888, May, 21",
    area: 74792,
    imageUrl:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/manti-utah/400x250/manti-temple-768192-wallpaper.jpg"
  },
  {
    templeName: "Payson Utah",
    location: "Payson, Utah, United States",
    dedicated: "2015, June, 7",
    area: 96630,
    imageUrl:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/payson-utah/400x225/payson-utah-temple-exterior-1416671-wallpaper.jpg"
  },
  {
    templeName: "Yigo Guam",
    location: "Yigo, Guam",
    dedicated: "2020, May, 2",
    area: 6861,
    imageUrl:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/yigo-guam/400x250/yigo_guam_temple_2.jpg"
  },
  {
    templeName: "Washington D.C.",
    location: "Kensington, Maryland, United States",
    dedicated: "1974, November, 19",
    area: 156558,
    imageUrl:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/washington-dc/400x250/washington_dc_temple-exterior-2.jpeg"
  },
  {
    templeName: "Lima Perú",
    location: "Lima, Perú",
    dedicated: "1986, January, 10",
    area: 9600,
    imageUrl:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/lima-peru/400x250/lima-peru-temple-evening-1075606-wallpaper.jpg"
  },
  {
    templeName: "Mexico City Mexico",
    location: "Mexico City, Mexico",
    dedicated: "1983, December, 2",
    area: 116642,
    imageUrl:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/mexico-city-mexico/400x250/mexico-city-temple-exterior-1518361-wallpaper.jpg"
  },
  {
    templeName: "Santiago Chile",
    location: "Santiago, Chile",
    dedicated: "1983, September, 15",
    area: 20831,
    imageUrl:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/santiago-chile/400x250/santiago-chile-lds-temple-1085562-wallpaper.jpg"
  },
  {
    templeName: "Salt Lake",
    location: "Salt Lake City, Utah, United States",
    dedicated: "1893, April, 6",
    area: 253015,
    imageUrl:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/salt-lake-city-utah/400x250/salt-lake-temple-37762.jpg"
  },
  {
    templeName: "Concepción Chile",
    location: "Concepción, Chile",
    dedicated: "2018, October, 28",
    area: 23095,
    imageUrl:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/concepcion-chile/400x250/concepcion-chile-temple-1037846-wallpaper.jpg"
  }
];

const cardsContainer = document.getElementById("temple-cards");
const pageHeading = document.getElementById("page-heading");
const navLinks = document.querySelectorAll("#nav-menu a[data-filter]");
const menuButton = document.getElementById("menu-button");
const navMenu = document.getElementById("nav-menu");

function getYear(dedicatedString) {
  return parseInt(dedicatedString.split(",")[0], 10);
}

function createTempleCard(temple) {
  const card = document.createElement("article");
  card.className = "temple-card";

  const title = document.createElement("h2");
  title.textContent = temple.templeName;

  const details = document.createElement("div");
  details.className = "temple-details";
  details.innerHTML = `
    <p><span class="label">Location:</span> ${temple.location}</p>
    <p><span class="label">Dedicated:</span> ${temple.dedicated}</p>
    <p><span class="label">Size:</span> ${temple.area.toLocaleString()} sq ft</p>
  `;

  const img = document.createElement("img");
  img.src = temple.imageUrl;
  img.alt = `${temple.templeName} Temple`;
  img.loading = "lazy";
  img.width = 400;
  img.height = 250;

  card.append(title, details, img);
  return card;
}

function displayTemples(templeList, labelText = "Home") {
  if (!cardsContainer) return;
  cardsContainer.innerHTML = "";

  if (pageHeading) {
    pageHeading.textContent = labelText;
  }

  const fragment = document.createDocumentFragment();
  templeList.forEach((temple) => {
    fragment.appendChild(createTempleCard(temple));
  });
  cardsContainer.appendChild(fragment);
}

function filterTemples(filterKey) {
  switch (filterKey) {
    case "old":
      displayTemples(
        temples.filter((temple) => getYear(temple.dedicated) < 1900),
        "Old"
      );
      break;
    case "new":
      displayTemples(
        temples.filter((temple) => getYear(temple.dedicated) > 2000),
        "New"
      );
      break;
    case "large":
      displayTemples(
        temples.filter((temple) => temple.area > 90000),
        "Large"
      );
      break;
    case "small":
      displayTemples(
        temples.filter((temple) => temple.area < 10000),
        "Small"
      );
      break;
    case "home":
    default:
      displayTemples(temples, "Home");
      break;
  }
}

navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const filterKey = link.dataset.filter;

    navLinks.forEach((item) => item.classList.remove("active"));
    link.classList.add("active");

    filterTemples(filterKey);

    if (navMenu && navMenu.classList.contains("open")) {
      navMenu.classList.remove("open");
      if (menuButton) {
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.innerHTML = "&#9776;";
      }
    }
  });
});

if (menuButton && navMenu) {
  menuButton.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.innerHTML = isOpen ? "&times;" : "&#9776;";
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

displayTemples(temples, "Home");