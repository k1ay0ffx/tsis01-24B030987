const { createServer } = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { test, expect } = require("@playwright/test");

const srcDirectory = path.resolve(__dirname, "../src");
const messages = {
  kk: require("../src/i18n/kk.json"),
  ru: require("../src/i18n/ru.json"),
  en: require("../src/i18n/en.json"),
};
const requiredSections = [
  "intro",
  "education",
  "subjects",
  "activities",
  "projects",
  "plans",
  "contact",
  "privacy",
];
const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
};

let server;
let baseURL;

test.beforeAll(async () => {
  server = createServer((request, response) => {
    let pathname;
    try {
      pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
    } catch {
      response.writeHead(400).end("Bad request");
      return;
    }

    const relativePath = pathname === "/" ? "index.html" : pathname.replace(/^\/+/, "");
    let filePath = path.resolve(srcDirectory, relativePath);
    if (filePath !== srcDirectory && !filePath.startsWith(srcDirectory + path.sep)) {
      response.writeHead(403).end("Forbidden");
      return;
    }

    try {
      if (fs.statSync(filePath).isDirectory()) filePath = path.join(filePath, "index.html");
      const contents = fs.readFileSync(filePath);
      response.writeHead(200, {
        "Content-Type": contentTypes[path.extname(filePath)] || "application/octet-stream",
      });
      response.end(request.method === "HEAD" ? undefined : contents);
    } catch {
      response.writeHead(404).end("Not found");
    }
  });

  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });
  baseURL = `http://127.0.0.1:${server.address().port}/`;
});

test.afterAll(async () => {
  if (!server) return;
  await new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
});

test("language buttons update the document language and translated text", async ({ page }) => {
  await page.goto(baseURL);
  const html = page.locator("html");
  const greeting = page.locator('[data-i18n="hero.greeting"]');

  for (const language of ["kk", "ru", "en"]) {
    await page.getByTestId(`lang-${language}`).click();
    await expect(html).toHaveAttribute("lang", language);
    await expect(greeting).toHaveText(messages[language].hero.greeting);
    await expect(page).toHaveTitle(messages[language].title);
  }
});

test("all required data-section blocks exist", async ({ page }) => {
  await page.goto(baseURL);

  for (const section of requiredSections) {
    await expect(page.locator(`[data-section="${section}"]`)).toHaveCount(1);
  }
});

test("there is no horizontal scrolling at 375px in each language", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto(baseURL);

  for (const language of ["kk", "ru", "en"]) {
    await page.getByTestId(`lang-${language}`).click();
    await expect(page.locator("html")).toHaveAttribute("lang", language);

    const dimensions = await page.evaluate(() => ({
      viewportWidth: document.documentElement.clientWidth,
      documentWidth: document.documentElement.scrollWidth,
    }));
    expect(dimensions.documentWidth, `horizontal overflow in ${language}`).toBeLessThanOrEqual(
      dimensions.viewportWidth,
    );
  }
});

test("every image has an alt attribute", async ({ page }) => {
  await page.goto(baseURL);
  await expect(page.locator("img:not([alt])")).toHaveCount(0);
});

test("internal links resolve to existing page targets", async ({ page, request }) => {
  await page.goto(baseURL);
  const hrefs = await page.locator("a[href]").evaluateAll((anchors) =>
    anchors.map((anchor) => anchor.getAttribute("href")),
  );
  const siteOrigin = new URL(baseURL).origin;
  const currentPath = new URL(baseURL).pathname;

  for (const href of hrefs) {
    const destination = new URL(href, baseURL);
    if (destination.origin !== siteOrigin) continue;

    if (destination.hash) {
      const targetId = decodeURIComponent(destination.hash.slice(1));
      const targetExists = await page.evaluate((id) => Boolean(document.getElementById(id)), targetId);
      expect(targetExists, `missing link target for ${href}`).toBe(true);
    }

    if (destination.pathname !== currentPath) {
      const response = await request.get(destination.href.split("#")[0]);
      expect(response.ok(), `broken internal link: ${href}`).toBe(true);
    }
  }
});

test("keyboard navigation reaches and activates header links and language buttons", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto(baseURL);

  const navigationLinks = page.locator("#primary-nav a");
  const languageButtons = ["kk", "ru", "en"].map((language) =>
    page.getByTestId(`lang-${language}`),
  );

  await page.keyboard.press("Tab");
  await expect(page.locator(".skip-link")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.locator(".brand")).toBeFocused();

  const sections = ["intro", "education", "projects", "contact"];
  for (const link of await navigationLinks.all()) {
    await page.keyboard.press("Tab");
    await expect(link).toBeFocused();
  }

  for (const [index, language] of ["kk", "ru", "en"].entries()) {
    await page.keyboard.press("Tab");
    await expect(languageButtons[index]).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.locator("html")).toHaveAttribute("lang", language);
    await expect(page.locator('[data-i18n="hero.greeting"]')).toHaveText(
      messages[language].hero.greeting,
    );
  }

  for (const [index, section] of sections.entries()) {
    await page.goto(baseURL);
    for (let tabCount = 0; tabCount < index + 3; tabCount += 1) {
      await page.keyboard.press("Tab");
    }
    await expect(navigationLinks.nth(index)).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(new RegExp(`#${section}$`));
  }
});

test("mobile menu opens with Enter and Escape closes it and restores focus", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto(baseURL);

  const menuButton = page.getByTestId("menu");
  const firstNavigationLink = page.locator("#primary-nav a").first();

  await page.keyboard.press("Tab");
  await expect(page.locator(".skip-link")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.locator(".brand")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(menuButton).toBeFocused();

  await page.keyboard.press("Enter");
  await expect(menuButton).toHaveAttribute("aria-expanded", "true");
  await expect(firstNavigationLink).toBeVisible();

  await page.keyboard.press("Tab");
  await expect(firstNavigationLink).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(menuButton).toHaveAttribute("aria-expanded", "false");
  await expect(firstNavigationLink).toBeHidden();
  await expect(menuButton).toBeFocused();
});
