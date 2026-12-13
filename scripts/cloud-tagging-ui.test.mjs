// Run against the Vite dev server. This fixture never calls the real classifier.
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const { chromium } = createRequire(import.meta.url)(process.env.SKILLANVIL_PLAYWRIGHT_MODULE || "playwright");
const fixture = `
let settings = JSON.parse(sessionStorage.getItem("settings") || "null") || {
  theme: "dark", shortcut: "Ctrl+Shift+K", minimizeToTray: true, snapshotsEnabled: true,
  customAgents: [{ id: "codex", name: "Codex", enabled: true, builtin: true, categories: [], paths: ["/fixture"] }],
  customTags: [], translation: { protocol: "openai", model: "", apiKey: "", baseUrl: "", targetLang: "zh-CN" }
};
window.calls = 0;
const dev = { id: "tag-dev", name: "开发", color: "#ffb43f" };
if (location.search === "?legacy") {
  settings.cloudClassification = true;
  settings.cloudTagAliases = { coding: dev.id, writing: "tag-pen" };
  settings.customTags = [
    dev, { id: "tag-pen", name: "写作", color: "#86efac" },
    { id: "documents", name: "文档", color: "#ccc" }, { id: "collab", name: "协作", color: "#eee" },
    { id: "team", name: "我的标签", color: "#fff" }
  ];
}
export const api = {
  getSettings: async () => {
    if (location.search === "?legacy") await new Promise(resolve => { window.finishBoot = resolve; });
    return settings;
  },
  updateSettings: async next => {
    sessionStorage.setItem("settings", JSON.stringify(next));
    settings = next;
    return next;
  },
  scanAgents: async () => ({
    agents: [], scanErrors: [], skills: [{
      id: "test", name: "pdf-editor", displayName: "PDF", description: "fixture", version: "",
      dirPath: "/fixture/pdf-editor", agentId: "codex", source: "local", localModified: false,
      starred: false, files: [], tags: [], updatedAt: ""
    }, ...(location.search === "?legacy" ? ["cached", "fresh", "copy", "manual"].map(id => ({
      id, name: id === "copy" ? "cached" : id, displayName: id, description: "fixture", version: "",
      dirPath: "/fixture/" + id, agentId: "codex", source: "local", localModified: false,
      starred: false, files: [], tags: [], updatedAt: "", classificationUnknown: ["cached", "copy"].includes(id)
    })) : [])]
  }),
  classifySkills: async () => {
    window.calls++;
    if (!settings.cloudClassification) throw Error("Called without consent");
    if (location.search === "?legacy") return {
      busy: false, stopped: false, total: 4, pending: 0, judged: 2, skipped: 1, applied: 1,
      updates: [{ id: "test", tags: [dev], classificationUnknown: false },
        { id: "fresh", tags: [], classificationUnknown: true }]
    };
    return { busy: false, stopped: false, total: 1, pending: 0, judged: 0, skipped: 0, applied: 0, updates: [] };
  },
  checkForUpdates: async () => ({ hasUpdate: false }),
  setWindowTheme: async () => {}, getProvenance: async () => [], traceProvenance: async () => []
};`;

const browser = await chromium.launch({ headless: true, channel: process.env.SKILLANVIL_BROWSER_CHANNEL });
try {
  for (const consent of [false, true]) {
    const page = await browser.newPage({ viewport: { width: 1024, height: 720 } });
    page.setDefaultTimeout(6000);
    const errors = [];
    page.on("pageerror", err => errors.push(err.message));
    await page.route("**/src/api.ts*", r => r.fulfill({ contentType: "application/javascript", body: fixture }));
    await page.goto(process.env.SKILLANVIL_UI_URL || "http://127.0.0.1:1420/", { waitUntil: "networkidle" });
    const button = name => page.getByRole("button", { name, exact: true });
    const calls = () => page.evaluate(() => window.calls);
    assert.equal(await calls(), 0);
    await page.getByText(/最多 600 字，缺少简介时取正文首段/).waitFor();
    await button(consent ? "开启并打标" : "暂不开启").click();
    await page.waitForFunction(() => JSON.parse(sessionStorage.getItem("settings"))?.cloudClassificationPrompted);
    assert.equal(await page.evaluate(() => JSON.parse(sessionStorage.getItem("settings")).cloudDetails), consent);
    assert.equal(await calls(), Number(consent));
    await page.reload({ waitUntil: "networkidle" });
    assert.equal(await button("开启并打标").count(), 0);
    assert.equal(await calls(), Number(consent));
    await button("设置").click();
    await page.locator("#settings-general").waitFor();
    assert.equal(await page.locator(".settings-section-head p, .page-settings .page-meta").count(), 0);
    assert.doesNotMatch(await page.locator(".page-settings").innerText(), /DeepSeek、通义、OpenRouter|绝不改原文件/);
    assert.equal(await button("了解溯源逻辑").count(), 1);
    const toggle = page.getByRole("checkbox", { name: "云端 AI 自动打标" });
    assert.equal(await toggle.isChecked(), consent);
    if (!consent) await toggle.check();
    await button("立即打标").click();
    await page.getByText("没有待打标的 Skill", { exact: true }).first().waitFor();
    assert.equal(await calls(), 2);
    await toggle.uncheck();
    await page.waitForFunction(() => JSON.parse(sessionStorage.getItem("settings")).cloudDetails === false);
    await page.reload({ waitUntil: "networkidle" });
    assert.equal(await calls(), 0);
    assert.equal(await button("开启并打标").count(), 0);
    assert.deepEqual(errors, []);
    await page.close();
  }
  const legacy = await browser.newPage();
  legacy.setDefaultTimeout(8000);
  await legacy.route("**/src/api.ts*", r => r.fulfill({ contentType: "application/javascript", body: fixture }));
  await legacy.goto(new URL("?legacy", process.env.SKILLANVIL_UI_URL || "http://127.0.0.1:1420/").href);
  await legacy.waitForFunction(() => Boolean(window.finishBoot));
  const nav = legacy.locator(".tag-nav");
  assert.equal(await nav.locator(".tag-group").count(), 0, "No default tags before settings load");
  await legacy.evaluate(() => window.finishBoot());
  await nav.getByText("工程", { exact: true }).waitFor();
  assert.equal(await nav.locator(".tag-group").count(), 5);
  for (const [group, tag] of [["创作", "写作"], ["工程", "开发"], ["知识", "文档"], ["工作", "协作"], ["其他", "我的标签"]]) {
    const section = nav.locator(".tag-group").filter({ hasText: group });
    assert.equal(await section.getByText(tag, { exact: true }).count(), 1);
    assert.equal(await nav.getByText(tag, { exact: true }).count(), 1);
  }
  await nav.getByText("工程", { exact: true }).click();
  await legacy.locator(".page").getByText("PDF", { exact: true }).first().waitFor();
  const unknown = nav.locator(".tag-group").filter({ hasText: "其他" }).getByRole("button", { name: /未知\s*2/ });
  await unknown.click();
  await legacy.locator(".page h1").filter({ hasText: "未知" }).waitFor();
  assert.deepEqual((await legacy.locator(".skill-card h2").allTextContents()).sort(), ["cached", "fresh"]);
  assert.equal(await legacy.locator(".skill-card .tag-row").getByText("未知", { exact: true }).count(), 2);
  await legacy.reload();
  await legacy.waitForFunction(() => Boolean(window.finishBoot));
  await legacy.evaluate(() => window.finishBoot());
  await nav.getByText("工程", { exact: true }).waitFor();
  await unknown.waitFor();
  assert.equal(await nav.locator(".tag-group").count(), 5);
  await legacy.evaluate(() => document.documentElement.classList.add("is-macos"));
  const row = nav.locator(".sidebar-tag-item").filter({ hasText: "开发" });
  const count = row.locator(".nav-count");
  for (const theme of ["dark", "light"]) {
    await legacy.locator(".app-shell").evaluate((shell, theme) => {
      shell.classList.remove("theme-light", "theme-dark");
      shell.classList.add("theme-" + theme);
    }, theme);
    await count.waitFor();
    await row.hover();
    await row.getByTitle("重命名").hover();
    for (const selector of [".sidebar-item-actions", ".sidebar-confirm"]) {
      if (selector === ".sidebar-confirm") await row.getByTitle("删除", { exact: true }).click();
      const style = await row.locator(selector).evaluate(el => {
        const css = getComputedStyle(el);
        return [css.backgroundColor, css.backgroundImage, el.previousElementSibling.getBoundingClientRect().right <= el.getBoundingClientRect().left];
      });
      assert.deepEqual(style, ["rgba(0, 0, 0, 0)", "none", true]);
      assert.equal(await count.isVisible(), false);
    }
    await row.getByTitle("取消").click();
    await legacy.mouse.move(2, 2);
    await count.waitFor();
  }
  console.log("Cloud tagging consent, restart, retry, opt-out and legacy sidebar passed");
} finally {
  await browser.close();
}
