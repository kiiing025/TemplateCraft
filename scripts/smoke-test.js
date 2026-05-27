const { spawn } = require("node:child_process");

const port = 3999;
const baseUrl = `http://127.0.0.1:${port}`;

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function request(path, options = {}) {
  const response = await fetch(`${baseUrl}${path}`, options);
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(`${path} failed: ${data.error || response.status}`);
  }
  return { response, data };
}

async function waitForServer() {
  for (let i = 0; i < 40; i += 1) {
    try {
      await request("/api/health");
      return;
    } catch {
      await wait(250);
    }
  }
  throw new Error("Server did not start in time");
}

async function main() {
  const child = spawn(process.execPath, ["--no-warnings", "server.js"], {
    cwd: process.cwd(),
    env: {
      ...process.env,
      PORT: String(port),
      APP_URL: baseUrl
    },
    stdio: ["ignore", "pipe", "pipe"]
  });

  let cookie = "";
  try {
    await waitForServer();

    const catalog = await request("/api/catalog");
    if (catalog.data.templates.length < 12) throw new Error("Seed catalog did not load");

    const login = await request("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "seller@templatecraft.local",
        password: process.env.SEED_PASSWORD || "templatecraft123"
      })
    });
    cookie = login.response.headers.get("set-cookie")?.split(";")[0] || "";

    const dashboard = await request("/api/seller/dashboard", {
      headers: { Cookie: cookie }
    });
    if (!dashboard.data.listings.length) throw new Error("Seller dashboard has no listings");

    const checkout = await request("/api/checkout/create", {
      method: "POST",
      headers: { "Content-Type": "application/json", Cookie: cookie },
      body: JSON.stringify({ templateId: "atlas-agency" })
    });
    if (!checkout.data.url) throw new Error("Checkout did not return a URL");

    console.log("Smoke test passed");
  } finally {
    child.kill();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
