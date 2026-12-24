const htmlElement = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("theme") ?? "dark";

htmlElement.setAttribute("data-theme", savedTheme);
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const currentTheme = htmlElement.getAttribute("data-theme");
    const newTheme = currentTheme === "dark" ? "light" : "dark";
    htmlElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
  });
}

const selector = document.querySelectorAll(
  ".world-card button, #compareWorlds",
);

selector.forEach((selector) => {
  selector.addEventListener("click", () => {
    const selectedWorld = selector.dataset.world ?? "compareWorlds";
    localStorage.setItem("selectedWorld", selectedWorld);
    window.location.href = "history.html";
  });
});

const savedWorld = localStorage.getItem("selectedWorld");
function filterWorld(savedWorld) {
  const sections = document.querySelectorAll("main section[data-world]");

  sections.forEach((section) => {
    if (savedWorld === "compareWorlds") {
      section.hidden = false;
    } else {
      section.hidden = section.dataset.world !== savedWorld;
    }
  });
}
if (savedWorld) filterWorld(savedWorld);

const quotes = [
  {
    text: "Короли - лишь те, кто осмелился воссиять ярче прочих, прежде чем огонь обратит их в пепел",
    author: "Лудлет Курляндский",
  },
  {
    text: "Даже величайшее царство — всего лишь хрупкий костёр на краю неизбежной Тьмы",
    author: "Хранительница огня",
  },
  {
    text: "Царство без справедливости — это не более чем шайка разбойников",
    author: "Августин Блаженный",
  },
  {
    text: "Гораздо лучше, чтобы правителя любили, чем боялись, ибо страх порождает лишь ненависть и скорый мятеж",
    author: "Иоанн Солсберийский",
  },
];

let currentQuote = 0;

const quoteText = document.querySelector(".quote-section__text");
const quoteAuthor = document.querySelector(".quote-section__author");
const quoteElement = document.getElementById("nextQuote");

function showQuote() {
  quoteText.textContent = quotes[currentQuote].text;
  quoteAuthor.textContent = quotes[currentQuote].author;
}

if (quoteElement && quoteText && quoteAuthor) {
  quoteElement.addEventListener("click", () => {
    currentQuote = (currentQuote + 1) % quotes.length;
    showQuote();
  });
  showQuote();
}

const buttons = document.querySelectorAll(".myth-card button");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".myth-card");
    const truthCard = card.querySelector(".truth");
    truthCard.hidden = !truthCard.hidden;
    button.setAttribute("aria-expanded", String(!truthCard.hidden));
    button.textContent = truthCard.hidden ? "Раскрыть истину" : "Скрыть истину";
  });
});

const weaponSearch = document.getElementById("weaponSearch");
const weaponCards = document.querySelectorAll(".weapon-card");
const weaponEmpty = document.getElementById("weaponEmpty");

if (weaponSearch && weaponEmpty) {
  weaponSearch.addEventListener("input", () => {
    const query = weaponSearch.value.trim().toLowerCase();

    let visibleCount = 0;

    weaponCards.forEach((card) => {
      const cardText = card.textContent.toLowerCase();

      const isMatch = cardText.includes(query);

      card.hidden = !isMatch;

      if (isMatch) {
        visibleCount++;
      }
    });

    weaponEmpty.hidden = visibleCount > 0;
  });
}

const armorCards = document.querySelectorAll(".armor-card");

const armorType = document.getElementById("armorType");
const armorEmpty = document.getElementById("armorEmpty");
const resetArmorFilters = document.getElementById("resetArmorFilters");

if (armorCards.length > 0 && armorType && armorEmpty && resetArmorFilters) {
  function filterArmors() {
    const selectedType = armorType.value;

    let visibleCount = 0;

    armorCards.forEach((card) => {
      const isMatch =
        selectedType === "all" || card.dataset.type === selectedType;

      card.hidden = !isMatch;

      if (isMatch) {
        visibleCount++;
      }
    });

    armorEmpty.hidden = visibleCount > 0;
  }

  armorType.addEventListener("change", filterArmors);

  resetArmorFilters.addEventListener("click", () => {
    armorType.value = "all";

    filterArmors();
  });

  filterArmors();
}
