const supportedLanguages = ["kk", "ru", "en"];
const storageKey = "nurs-site-language";
const translations = new Map();
let activeMessages = null;
const menuButton = document.querySelector('[data-testid="menu"]');
const navigation = document.querySelector("#primary-nav");

function getSavedLanguage() {
  try {
    const saved = window.localStorage.getItem(storageKey);
    return supportedLanguages.includes(saved) ? saved : "en";
  } catch {
    return "en";
  }
}

async function loadMessages(language) {
  if (translations.has(language)) return translations.get(language);
  const response = await fetch(`./i18n/${language}.json`);
  if (!response.ok) throw new Error(`Could not load ${language} translations`);
  const messages = await response.json();
  translations.set(language, messages);
  return messages;
}

function getValue(messages, path) {
  return path.split(".").reduce((value, part) => value?.[part], messages);
}

function updateMenuLabel() {
  if (!activeMessages) return;
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-label", isOpen
    ? activeMessages.accessibility.menuClose
    : activeMessages.accessibility.menuOpen);
}

function applyMessages(messages, language) {
  activeMessages = messages;
  document.documentElement.lang = language;
  document.title = messages.title;
  document.querySelector('meta[name="description"]').setAttribute("content", messages.description);

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = getValue(messages, element.dataset.i18n);
    if (typeof value === "string") element.textContent = value;
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    const value = getValue(messages, element.dataset.i18nAriaLabel);
    if (typeof value === "string") element.setAttribute("aria-label", value);
  });

  document.querySelectorAll("[data-list]").forEach((list) => {
    const items = getValue(messages, `lists.${list.dataset.list}`);
    if (!Array.isArray(items)) return;
    list.replaceChildren(...items.map((text) => {
      const item = document.createElement("li");
      item.textContent = text;
      return item;
    }));
  });

  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.lang === language));
  });

  const labels = messages.accessibility;
  updateMenuLabel();
  navigation.setAttribute("aria-label", labels.navigation);
  document.querySelector(".language-switch").setAttribute("aria-label", labels.language);
  document.querySelector(".focus-tags").setAttribute("aria-label", labels.focusAreas);
  document.querySelector(".hero-note").setAttribute("aria-label", labels.profileOverview);
}

async function setLanguage(language, persist = true) {
  if (!supportedLanguages.includes(language)) return;
  try {
    const messages = await loadMessages(language);
    applyMessages(messages, language);
    if (persist) {
      try {
        window.localStorage.setItem(storageKey, language);
      } catch {
        // The current language still works if storage is unavailable.
      }
    }
  } catch (error) {
    console.error(error);
  }
}

document.querySelectorAll("[data-lang]").forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.lang));
});

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  navigation.classList.toggle("is-open", !isOpen);
  updateMenuLabel();
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || menuButton.getAttribute("aria-expanded") !== "true") return;
  menuButton.setAttribute("aria-expanded", "false");
  navigation.classList.remove("is-open");
  updateMenuLabel();
  menuButton.focus();
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
    updateMenuLabel();
  });
});

setLanguage(getSavedLanguage(), false);
