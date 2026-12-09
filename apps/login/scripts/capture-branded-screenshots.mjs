import { chromium } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(__dirname, "../screenshots");
const BASE = process.env.LOGIN_BASE_URL || "https://devzitadel.mamajees.com/ui/v2/login";
const DUMMY_LOGIN = "jane.doe@mamajees.example";
const DUMMY_PASS = "DummyPassw0rd!";
const DUMMY_OTP = "123456";

async function settle(page) {
  await page.waitForTimeout(800);
  await page.evaluate(() => document.fonts?.ready).catch(() => {});
}

async function shot(page, name) {
  const file = path.join(OUT, name);
  await page.screenshot({ path: file, fullPage: false });
  console.log("wrote", name, page.url());
}

async function gotoSafe(page, route) {
  const url = route.startsWith("http") ? route : `${BASE}${route}`;
  try {
    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 45000 });
    await settle(page);
    return true;
  } catch (e) {
    console.warn("goto failed", route, e.message);
    return false;
  }
}

async function fillFirst(page, selectors, value) {
  for (const sel of selectors) {
    const el = page.locator(sel).first();
    if (await el.count()) {
      try {
        await el.fill(value, { timeout: 2000 });
        return true;
      } catch {
        /* try next */
      }
    }
  }
  return false;
}

async function main() {
  await mkdir(OUT, { recursive: true });
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1280, height: 800 },
    colorScheme: "light",
  });
  const page = await context.newPage();

  // Force light via cookie/localStorage if theme switch exists
  await gotoSafe(page, "/loginname");
  await page.evaluate(() => {
    try {
      localStorage.setItem("theme", "light");
    } catch {
      // ignore private-mode / blocked storage
    }
  });
  await gotoSafe(page, "/loginname");
  await fillFirst(page, ['input[name="loginName"]', 'input[name="loginname"]', "input[type=text]"], DUMMY_LOGIN);
  await settle(page);
  await shot(page, "loginname.png");

  // IDP picker (same page often has IdPs; also try /idp)
  if (await gotoSafe(page, "/idp")) {
    await shot(page, "idp.png");
  } else {
    await gotoSafe(page, "/loginname");
    await shot(page, "idp.png");
  }

  // Register
  if (await gotoSafe(page, "/register")) {
    await fillFirst(page, ['input[name="email"]', 'input[type="email"]'], DUMMY_LOGIN);
    await fillFirst(page, ['input[name="firstName"]', 'input[name="firstname"]'], "Jane");
    await fillFirst(page, ['input[name="lastName"]', 'input[name="lastname"]'], "Doe");
    await settle(page);
    await shot(page, "register.png");
  }

  if (await gotoSafe(page, "/register/password")) {
    await fillFirst(page, ['input[name="password"]', 'input[type="password"]'], DUMMY_PASS);
    await settle(page);
    await shot(page, "register_password.png");
  }

  // Password family
  if (await gotoSafe(page, `/password?loginName=${encodeURIComponent(DUMMY_LOGIN)}`)) {
    await fillFirst(page, ['input[name="password"]', 'input[type="password"]'], DUMMY_PASS);
    await settle(page);
    await shot(page, "password.png");
  }

  if (await gotoSafe(page, `/password/change?loginName=${encodeURIComponent(DUMMY_LOGIN)}`)) {
    await fillFirst(page, ['input[name="password"]', 'input[type="password"]'], DUMMY_PASS);
    await settle(page);
    await shot(page, "password_change.png");
  }

  if (await gotoSafe(page, `/password/set?loginName=${encodeURIComponent(DUMMY_LOGIN)}&code=${DUMMY_OTP}`)) {
    await fillFirst(page, ['input[name="code"]', 'input[name="password"]', 'input[type="password"]'], DUMMY_OTP);
    await settle(page);
    await shot(page, "password_set.png");
  }

  // Accounts
  if (await gotoSafe(page, "/accounts")) {
    await settle(page);
    await shot(page, "accounts.png");
  }

  // MFA / OTP / WebAuthn / verify / signedin — best-effort branded pages
  const routes = [
    ["mfa.png", "/mfa"],
    ["mfaset.png", "/mfa/set"],
    ["otp.png", "/otp/time-based"],
    ["otpset.png", "/otp/time-based/set"],
    ["passkey.png", "/passkey"],
    ["u2f.png", "/u2f"],
    ["u2fset.png", "/u2f/set"],
    ["verify.png", `/verify?userId=dummy-user&loginName=${encodeURIComponent(DUMMY_LOGIN)}&code=${DUMMY_OTP}`],
    ["signedin.png", `/signedin?loginName=${encodeURIComponent(DUMMY_LOGIN)}`],
  ];

  for (const [name, route] of routes) {
    if (await gotoSafe(page, route)) {
      await fillFirst(page, ['input[name="code"]', 'input[name="password"]', 'input[type="text"]'], DUMMY_OTP);
      await settle(page);
      await shot(page, name);
    }
  }

  // accounts_jumpto: crop avatar pill if present on a page with UserAvatar
  if (await gotoSafe(page, `/password?loginName=${encodeURIComponent(DUMMY_LOGIN)}`)) {
    const pill = page.locator(".doodle-pill").first();
    if (await pill.count()) {
      await pill.screenshot({ path: path.join(OUT, "accounts_jumpto.png") });
      console.log("wrote accounts_jumpto.png (pill crop)");
    } else {
      await shot(page, "accounts_jumpto.png");
    }
  }

  // collage: 2x2 of register / mfaset / loginname / otpset via in-browser montage
  {
    const { readFileSync } = await import("node:fs");
    const files = ["register.png", "mfaset.png", "loginname.png", "otpset.png"];
    const b64 = files.map((f) => readFileSync(path.join(OUT, f)).toString("base64"));
    const html = `<!doctype html><html><body style="margin:0;background:#f5f2eb"><div style="display:grid;grid-template-columns:1fr 1fr;width:1280px;height:800px;overflow:hidden">${b64
      .map((b) => `<img src="data:image/png;base64,${b}" style="width:640px;height:400px;object-fit:cover;display:block"/>`)
      .join("")}</div></body></html>`;
    const collagePage = await context.newPage();
    await collagePage.setViewportSize({ width: 1280, height: 800 });
    await collagePage.setContent(html, { waitUntil: "load" });
    await collagePage.screenshot({ path: path.join(OUT, "collage.png") });
    await collagePage.close();
    console.log("wrote collage.png");
  }

  await browser.close();

  await writeFile(
    path.join(OUT, "README.md"),
    "Branded doodle-login captures from the live MamaJee’s Login V2 UI (`devzitadel.mamajees.com`). Form values are dummy placeholders for documentation. Session-gated steps may show branded error/empty states when no real session exists.\n",
  );
  console.log("done");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
