const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { DatabaseSync } = require("node:sqlite");
const express = require("express");
const multer = require("multer");
const Stripe = require("stripe");

const app = express();
const rootDir = __dirname;
const dataDir = path.join(rootDir, "data");
const uploadsDir = path.join(rootDir, "uploads");
const previewDir = path.join(uploadsDir, "previews");
const packageDir = path.join(uploadsDir, "packages");
const dbPath = path.join(dataDir, "templatecraft.sqlite");
const port = Number(process.env.PORT || 3000);
const appUrl = process.env.APP_URL || `http://localhost:${port}`;
const seedPassword = process.env.SEED_PASSWORD || "templatecraft123";
const stripe = process.env.STRIPE_SECRET_KEY ? Stripe(process.env.STRIPE_SECRET_KEY) : null;

for (const dir of [dataDir, uploadsDir, previewDir, packageDir]) {
  fs.mkdirSync(dir, { recursive: true });
}

const db = new DatabaseSync(dbPath);
db.exec("PRAGMA foreign_keys = ON");

const upload = multer({
  storage: multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, file.fieldname === "previewImage" ? previewDir : packageDir);
    },
    filename: (req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase();
      cb(null, `${Date.now()}-${crypto.randomBytes(6).toString("hex")}${ext}`);
    }
  }),
  limits: {
    fileSize: 15 * 1024 * 1024
  }
});

const seedSellers = [
  {
    id: "pixel-forge",
    name: "PixelForge Studio",
    avatar: "PF",
    specialty: "Agency, SaaS, and launch templates",
    rating: 4.9,
    sales: 2480,
    joined: "2024",
    response: "Usually replies within 1 business day",
    bio: "PixelForge Studio creates polished conversion-focused templates for agencies, startups, and service businesses."
  },
  {
    id: "brightframe",
    name: "BrightFrame Labs",
    avatar: "BF",
    specialty: "Portfolio and creator websites",
    rating: 4.8,
    sales: 1260,
    joined: "2025",
    response: "Usually replies within 2 business days",
    bio: "BrightFrame Labs designs visual-first portfolios and editorial websites for creators who want a sharp online presence."
  },
  {
    id: "commerce-craft",
    name: "CommerceCraft",
    avatar: "CC",
    specialty: "E-commerce and retail storefronts",
    rating: 4.9,
    sales: 1930,
    joined: "2024",
    response: "Usually replies within 1 business day",
    bio: "CommerceCraft focuses on clean product storytelling, shopping flows, and responsive storefront templates."
  },
  {
    id: "north-ui",
    name: "North UI Works",
    avatar: "NU",
    specialty: "Business, consulting, and content templates",
    rating: 4.7,
    sales: 980,
    joined: "2025",
    response: "Usually replies within 2 business days",
    bio: "North UI Works builds practical website systems for consultants, service providers, bloggers, and lean teams."
  }
];

const seedTemplates = [
  ["nova-portfolio", "brightframe", "Nova Portfolio", "Portfolio", 2900, "assets/templates/nova-portfolio.png", "A refined personal portfolio for designers, photographers, and creative professionals.", ["Project gallery", "About and services sections", "Inquiry-focused contact area", "Responsive case study layout"], ["Home page", "Portfolio page", "Project detail page", "Contact page", "Setup guide"], ["HTML, CSS, and JavaScript", "Works with modern browsers", "Easy to adapt for CMS platforms"], 4.8, 312],
  ["orbit-business", "north-ui", "Orbit Business", "Business", 3900, "assets/templates/orbit-business.png", "A trustworthy business site with service blocks, proof points, and clear conversion paths.", ["Service overview sections", "Trust metrics", "Lead generation layout", "Polished pricing preview"], ["Home page", "Services page", "About page", "Contact page", "Documentation"], ["HTML, CSS, and JavaScript", "Optimized for desktop and mobile", "Compatible with popular hosting"], 4.7, 280],
  ["cartwave-ecommerce", "commerce-craft", "CartWave Store", "E-commerce", 5900, "assets/templates/cartwave-ecommerce.png", "A clean store template for product launches, boutique catalogs, and modern retail brands.", ["Product grid", "Promo banner", "Category highlights", "Checkout-ready page structure"], ["Home page", "Collection page", "Product detail page", "Cart page", "Setup notes"], ["HTML, CSS, and JavaScript", "Shopify adaptation friendly", "Mobile-first product browsing"], 4.9, 421],
  ["launchpad-landing", "pixel-forge", "LaunchPad SaaS", "Landing Page", 2900, "assets/templates/launchpad-landing.png", "A conversion-focused landing page for apps, digital products, and early-stage launches.", ["Hero with CTA", "Feature blocks", "Pricing section", "FAQ and testimonial areas"], ["Landing page", "Thank-you page", "Reusable sections", "Customization guide"], ["HTML, CSS, and JavaScript", "Works with analytics snippets", "Easy form integration"], 4.9, 518],
  ["storyline-blog", "brightframe", "Storyline Journal", "Blog", 2400, "assets/templates/storyline-blog.png", "An editorial blog template for writers, founders, educators, and content-first brands.", ["Featured article hero", "Category feeds", "Newsletter block", "Readable post layout"], ["Home page", "Article page", "Category page", "Archive page", "Style guide"], ["HTML, CSS, and JavaScript", "CMS migration friendly", "Readable on all screen sizes"], 4.8, 146],
  ["atlas-agency", "pixel-forge", "Atlas Agency", "Agency", 4900, "assets/templates/atlas-agency.png", "A premium agency website with case studies, capabilities, process, and strong inquiry flows.", ["Case study previews", "Capability sections", "Client proof", "Consultation CTA"], ["Home page", "Work page", "Case study page", "About page", "Contact page"], ["HTML, CSS, and JavaScript", "Works with modern browsers", "Ready for agency hosting stacks"], 5.0, 392],
  ["studiofolio-portfolio", "brightframe", "StudioFolio", "Portfolio", 3400, "assets/templates/studiofolio-portfolio.png", "A bold creative portfolio with immersive visuals, project filters, and a strong bio section.", ["Large visual grid", "Project filtering", "Resume section", "Direct booking CTA"], ["Home page", "Work page", "Project page", "About page", "Contact page"], ["HTML, CSS, and JavaScript", "Image-heavy portfolio ready", "Responsive galleries"], 4.7, 205],
  ["ledger-business", "north-ui", "Ledger Consulting", "Business", 4400, "assets/templates/ledger-business.png", "A confident consulting template for advisors, financial firms, and professional services.", ["Service packages", "Client logos", "Insight cards", "Consultation booking CTA"], ["Home page", "Services page", "Insights page", "About page", "Contact page"], ["HTML, CSS, and JavaScript", "Works with CRM forms", "Professional service ready"], 4.8, 178],
  ["marketly-ecommerce", "commerce-craft", "Marketly Shop", "E-commerce", 6400, "assets/templates/marketly-ecommerce.png", "A high-converting marketplace design for collections, promotions, and product storytelling.", ["Collection blocks", "Product spotlight", "Customer proof", "Offer-focused CTAs"], ["Home page", "Collection page", "Product page", "FAQ page", "Setup guide"], ["HTML, CSS, and JavaScript", "E-commerce platform adaptation friendly", "Mobile shopping optimized"], 4.9, 337],
  ["spark-landing", "pixel-forge", "Spark Launch", "Landing Page", 2700, "assets/templates/spark-landing.png", "A crisp campaign page for lead magnets, webinars, product waitlists, and digital launches.", ["Signup-focused hero", "Benefit blocks", "Timeline section", "Social proof"], ["Landing page", "Signup page", "Reusable components", "Copy prompts"], ["HTML, CSS, and JavaScript", "Form provider friendly", "Campaign tracking ready"], 4.8, 294],
  ["inkwell-blog", "north-ui", "Inkwell Notes", "Blog", 2200, "assets/templates/inkwell-blog.png", "A calm publishing template with strong typography, topic hubs, and newsletter conversion.", ["Topic navigation", "Article cards", "Author profile", "Newsletter CTA"], ["Home page", "Post page", "Topic page", "Author page", "Style guide"], ["HTML, CSS, and JavaScript", "Static site generator friendly", "Optimized reading rhythm"], 4.7, 129],
  ["northstar-agency", "pixel-forge", "Northstar Studio", "Agency", 5400, "assets/templates/northstar-agency.png", "A clean studio template for branding teams, product studios, and design-led agencies.", ["Work showcase", "Process timeline", "Team section", "Proposal CTA"], ["Home page", "Services page", "Work page", "Studio page", "Contact page"], ["HTML, CSS, and JavaScript", "CMS-ready structure", "Responsive case study layouts"], 4.9, 244]
];

function nowIso() {
  return new Date().toISOString();
}

function slugify(value) {
  return String(value)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 72) || crypto.randomBytes(5).toString("hex");
}

function hashPassword(password, salt = crypto.randomBytes(16).toString("hex")) {
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return { salt, hash };
}

function verifyPassword(password, salt, expectedHash) {
  const actual = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(expectedHash, "hex");
  return expected.length === actual.length && crypto.timingSafeEqual(actual, expected);
}

function parseJson(value, fallback = []) {
  try {
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function dollars(cents) {
  return `$${Math.round(Number(cents || 0) / 100)}`;
}

function publicUser(row) {
  if (!row) return null;
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    role: row.role,
    sellerId: row.seller_id
  };
}

function getUserById(id) {
  return db.prepare("SELECT * FROM users WHERE id = ?").get(id);
}

function getSellerByUser(userId) {
  return db.prepare("SELECT * FROM sellers WHERE user_id = ?").get(userId);
}

function getSessionUser(req) {
  const token = req.cookies.tc_session;
  if (!token) return null;
  const session = db.prepare("SELECT * FROM sessions WHERE token = ? AND expires_at > ?").get(token, nowIso());
  if (!session) return null;
  return getUserById(session.user_id);
}

function setSession(res, userId) {
  const token = crypto.randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 14).toISOString();
  db.prepare("INSERT INTO sessions (token, user_id, expires_at, created_at) VALUES (?, ?, ?, ?)").run(token, userId, expiresAt, nowIso());
  res.cookie("tc_session", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 1000 * 60 * 60 * 24 * 14
  });
}

function clearSession(req, res) {
  if (req.cookies.tc_session) {
    db.prepare("DELETE FROM sessions WHERE token = ?").run(req.cookies.tc_session);
  }
  res.clearCookie("tc_session");
}

function requireAuth(req, res, next) {
  const user = getSessionUser(req);
  if (!user) return res.status(401).json({ error: "Authentication required" });
  req.user = user;
  next();
}

function requireSeller(req, res, next) {
  if (!["seller", "admin"].includes(req.user.role)) {
    return res.status(403).json({ error: "Seller access required" });
  }
  next();
}

function requireAdmin(req, res, next) {
  if (req.user.role !== "admin") {
    return res.status(403).json({ error: "Admin access required" });
  }
  next();
}

function serializeSeller(row) {
  if (!row) return null;
  return {
    id: row.id,
    name: row.name,
    avatar: row.avatar,
    specialty: row.specialty,
    rating: Number(row.rating || 0).toFixed(1),
    sales: Number(row.sales || 0).toLocaleString("en-US"),
    joined: row.joined,
    response: row.response,
    bio: row.bio
  };
}

function serializeTemplate(row) {
  const seller = serializeSeller(db.prepare("SELECT * FROM sellers WHERE id = ?").get(row.seller_id));
  return {
    id: row.id,
    sellerId: row.seller_id,
    name: row.name,
    category: row.category,
    price: dollars(row.price_cents),
    priceCents: row.price_cents,
    image: row.image_path,
    description: row.description,
    features: parseJson(row.features_json),
    included: parseJson(row.included_json),
    compatibility: parseJson(row.compatibility_json),
    status: row.status,
    rating: Number(row.rating || 0).toFixed(1),
    sales: String(row.sales || 0),
    previewUrl: row.preview_url,
    seller
  };
}

function setupDatabase() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      password_salt TEXT NOT NULL,
      role TEXT NOT NULL CHECK (role IN ('buyer', 'seller', 'admin')),
      seller_id TEXT,
      created_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS sessions (
      token TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      expires_at TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS sellers (
      id TEXT PRIMARY KEY,
      user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
      name TEXT NOT NULL,
      avatar TEXT NOT NULL,
      specialty TEXT NOT NULL,
      rating REAL NOT NULL DEFAULT 0,
      sales INTEGER NOT NULL DEFAULT 0,
      joined TEXT NOT NULL,
      response TEXT NOT NULL,
      bio TEXT NOT NULL,
      approved INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS templates (
      id TEXT PRIMARY KEY,
      seller_id TEXT NOT NULL REFERENCES sellers(id) ON DELETE CASCADE,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      price_cents INTEGER NOT NULL,
      image_path TEXT NOT NULL,
      description TEXT NOT NULL,
      features_json TEXT NOT NULL,
      included_json TEXT NOT NULL,
      compatibility_json TEXT NOT NULL,
      status TEXT NOT NULL CHECK (status IN ('pending', 'approved', 'rejected')),
      rating REAL NOT NULL DEFAULT 0,
      sales INTEGER NOT NULL DEFAULT 0,
      preview_url TEXT,
      package_path TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS orders (
      id TEXT PRIMARY KEY,
      user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
      template_id TEXT NOT NULL REFERENCES templates(id) ON DELETE CASCADE,
      amount_cents INTEGER NOT NULL,
      status TEXT NOT NULL,
      stripe_session_id TEXT,
      created_at TEXT NOT NULL
    );
  `);

  for (const seller of seedSellers) {
    db.prepare(`
      INSERT INTO sellers (id, name, avatar, specialty, rating, sales, joined, response, bio, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(id) DO NOTHING
    `).run(seller.id, seller.name, seller.avatar, seller.specialty, seller.rating, seller.sales, seller.joined, seller.response, seller.bio, nowIso());
  }

  for (const template of seedTemplates) {
    db.prepare(`
      INSERT INTO templates (
        id, seller_id, name, category, price_cents, image_path, description,
        features_json, included_json, compatibility_json, status, rating, sales,
        preview_url, package_path, created_at, updated_at
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'approved', ?, ?, ?, ?, ?, ?)
      ON CONFLICT(id) DO NOTHING
    `).run(
      template[0],
      template[1],
      template[2],
      template[3],
      template[4],
      template[5],
      template[6],
      JSON.stringify(template[7]),
      JSON.stringify(template[8]),
      JSON.stringify(template[9]),
      template[10],
      template[11],
      `/template-detail.html?id=${template[0]}`,
      null,
      nowIso(),
      nowIso()
    );
  }

  const demoUsers = [
    ["admin-demo", "TemplateCraft Admin", "admin@templatecraft.local", "admin", null],
    ["seller-demo", "PixelForge Seller", "seller@templatecraft.local", "seller", "pixel-forge"],
    ["buyer-demo", "TemplateCraft Buyer", "buyer@templatecraft.local", "buyer", null]
  ];

  for (const user of demoUsers) {
    const existing = db.prepare("SELECT id FROM users WHERE email = ?").get(user[2]);
    if (!existing) {
      const password = hashPassword(seedPassword);
      db.prepare(`
        INSERT INTO users (id, name, email, password_hash, password_salt, role, seller_id, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `).run(user[0], user[1], user[2], password.hash, password.salt, user[3], user[4], nowIso());
    }
  }

  db.prepare("UPDATE sellers SET user_id = ? WHERE id = ? AND user_id IS NULL").run("seller-demo", "pixel-forge");
}

setupDatabase();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use((req, res, next) => {
  const cookies = {};
  for (const item of (req.headers.cookie || "").split(";")) {
    const [key, ...value] = item.trim().split("=");
    if (key) cookies[key] = decodeURIComponent(value.join("="));
  }
  req.cookies = cookies;
  next();
});
app.use("/uploads", express.static(uploadsDir));
app.use("/assets", express.static(path.join(rootDir, "assets")));

app.get("/api/health", (req, res) => {
  res.json({ ok: true, stripeMode: stripe ? "live-or-test-key-configured" : "demo" });
});

app.get("/api/catalog", (req, res) => {
  const sellers = db.prepare("SELECT * FROM sellers WHERE approved = 1 ORDER BY name").all().map(serializeSeller);
  const templates = db.prepare("SELECT * FROM templates WHERE status = 'approved' ORDER BY created_at DESC, name ASC").all().map(serializeTemplate);
  res.json({ sellers, templates });
});

app.get("/api/templates", (req, res) => {
  const status = req.query.status || "approved";
  const allowedStatus = ["approved", "pending", "rejected"].includes(status) ? status : "approved";
  const rows = db.prepare("SELECT * FROM templates WHERE status = ? ORDER BY created_at DESC, name ASC").all(allowedStatus);
  res.json({ templates: rows.map(serializeTemplate) });
});

app.get("/api/templates/:id", (req, res) => {
  const row = db.prepare("SELECT * FROM templates WHERE id = ?").get(req.params.id);
  if (!row) return res.status(404).json({ error: "Template not found" });
  res.json({ template: serializeTemplate(row) });
});

app.get("/api/sellers", (req, res) => {
  const rows = db.prepare("SELECT * FROM sellers WHERE approved = 1 ORDER BY name").all();
  res.json({ sellers: rows.map(serializeSeller) });
});

app.get("/api/sellers/:id", (req, res) => {
  const seller = db.prepare("SELECT * FROM sellers WHERE id = ?").get(req.params.id);
  if (!seller) return res.status(404).json({ error: "Seller not found" });
  const templates = db.prepare("SELECT * FROM templates WHERE seller_id = ? AND status = 'approved' ORDER BY created_at DESC").all(req.params.id);
  res.json({ seller: serializeSeller(seller), templates: templates.map(serializeTemplate) });
});

app.get("/api/me", (req, res) => {
  res.json({ user: publicUser(getSessionUser(req)) });
});

app.post("/api/auth/register", (req, res) => {
  const { name, email, password, role = "buyer", storeName, specialty = "Website templates" } = req.body;
  if (!name || !email || !password) return res.status(400).json({ error: "Name, email, and password are required" });
  if (password.length < 8) return res.status(400).json({ error: "Password must be at least 8 characters" });
  const cleanRole = role === "seller" ? "seller" : "buyer";
  const id = crypto.randomUUID();
  const passwordParts = hashPassword(password);
  let sellerId = null;

  try {
    if (cleanRole === "seller") {
      sellerId = slugify(storeName || `${name} store`);
      const avatar = (storeName || name).split(/\s+/).map((part) => part[0]).join("").slice(0, 2).toUpperCase() || "TC";
      db.prepare(`
        INSERT INTO sellers (id, user_id, name, avatar, specialty, rating, sales, joined, response, bio, approved, created_at)
        VALUES (?, ?, ?, ?, ?, 0, 0, ?, ?, ?, 1, ?)
      `).run(sellerId, id, storeName || `${name} Store`, avatar, specialty, String(new Date().getFullYear()), "Usually replies within 2 business days", `${storeName || name} sells website templates on TemplateCraft.`, nowIso());
    }

    db.prepare(`
      INSERT INTO users (id, name, email, password_hash, password_salt, role, seller_id, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(id, name, email.toLowerCase(), passwordParts.hash, passwordParts.salt, cleanRole, sellerId, nowIso());
    setSession(res, id);
    res.status(201).json({ user: publicUser(getUserById(id)) });
  } catch (error) {
    if (String(error.message).includes("UNIQUE")) {
      return res.status(409).json({ error: "An account with that email or store name already exists" });
    }
    res.status(500).json({ error: "Could not create account" });
  }
});

app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;
  const user = db.prepare("SELECT * FROM users WHERE email = ?").get(String(email || "").toLowerCase());
  if (!user || !verifyPassword(password || "", user.password_salt, user.password_hash)) {
    return res.status(401).json({ error: "Invalid email or password" });
  }
  setSession(res, user.id);
  res.json({ user: publicUser(user) });
});

app.post("/api/auth/logout", (req, res) => {
  clearSession(req, res);
  res.json({ ok: true });
});

app.get("/api/seller/dashboard", requireAuth, requireSeller, (req, res) => {
  const seller = req.user.role === "admin"
    ? db.prepare("SELECT * FROM sellers ORDER BY created_at LIMIT 1").get()
    : getSellerByUser(req.user.id);
  if (!seller) return res.status(404).json({ error: "Seller profile not found" });

  const listings = db.prepare("SELECT * FROM templates WHERE seller_id = ? ORDER BY created_at DESC").all(seller.id).map(serializeTemplate);
  const totalSales = listings.reduce((sum, item) => sum + (Number(item.sales) || 0) * item.priceCents, 0);
  const pending = listings.filter((item) => item.status === "pending").length;
  const averageRating = listings.length
    ? (listings.reduce((sum, item) => sum + Number(item.rating || 0), 0) / listings.length).toFixed(1)
    : "0.0";

  res.json({
    seller: serializeSeller(seller),
    metrics: {
      totalSales,
      liveTemplates: listings.filter((item) => item.status === "approved").length,
      averageRating,
      pendingReview: pending
    },
    listings
  });
});

app.post(
  "/api/templates",
  requireAuth,
  requireSeller,
  upload.fields([
    { name: "previewImage", maxCount: 1 },
    { name: "templateFile", maxCount: 1 }
  ]),
  (req, res) => {
    const seller = req.user.role === "admin"
      ? db.prepare("SELECT * FROM sellers ORDER BY created_at LIMIT 1").get()
      : getSellerByUser(req.user.id);
    if (!seller) return res.status(404).json({ error: "Seller profile not found" });

    const name = req.body.name || req.body["template-name"];
    const category = req.body.category;
    const priceCents = Math.max(100, Math.round(Number(req.body.price || 0) * 100));
    const description = req.body.description;
    if (!name || !category || !description || !priceCents) {
      return res.status(400).json({ error: "Template name, category, price, and description are required" });
    }

    let id = slugify(name);
    const existing = db.prepare("SELECT id FROM templates WHERE id = ?").get(id);
    if (existing) id = `${id}-${crypto.randomBytes(3).toString("hex")}`;

    const previewImage = req.files?.previewImage?.[0];
    const templateFile = req.files?.templateFile?.[0];
    const imagePath = previewImage ? `/uploads/previews/${previewImage.filename}` : "assets/templates/atlas-agency.png";
    const packagePath = templateFile ? `/uploads/packages/${templateFile.filename}` : null;

    db.prepare(`
      INSERT INTO templates (
        id, seller_id, name, category, price_cents, image_path, description,
        features_json, included_json, compatibility_json, status, rating, sales,
        preview_url, package_path, created_at, updated_at
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', 0, 0, ?, ?, ?, ?)
    `).run(
      id,
      seller.id,
      name,
      category,
      priceCents,
      imagePath,
      description,
      JSON.stringify(String(req.body.features || "Responsive layout, editable sections, documentation").split(/\n|,/).map((item) => item.trim()).filter(Boolean)),
      JSON.stringify(String(req.body.included || req.body.includedNotes || "Template files, preview assets, setup notes").split(/\n|,/).map((item) => item.trim()).filter(Boolean)),
      JSON.stringify(String(req.body.compatibility || "HTML, CSS, JavaScript, modern browsers").split(/\n|,/).map((item) => item.trim()).filter(Boolean)),
      req.body.preview || req.body.previewUrl || "",
      packagePath,
      nowIso(),
      nowIso()
    );

    res.status(201).json({ template: serializeTemplate(db.prepare("SELECT * FROM templates WHERE id = ?").get(id)) });
  }
);

app.get("/api/admin/submissions", requireAuth, requireAdmin, (req, res) => {
  const rows = db.prepare("SELECT * FROM templates WHERE status = 'pending' ORDER BY created_at ASC").all();
  res.json({ submissions: rows.map(serializeTemplate) });
});

app.post("/api/admin/templates/:id/approve", requireAuth, requireAdmin, (req, res) => {
  db.prepare("UPDATE templates SET status = 'approved', updated_at = ? WHERE id = ?").run(nowIso(), req.params.id);
  res.json({ template: serializeTemplate(db.prepare("SELECT * FROM templates WHERE id = ?").get(req.params.id)) });
});

app.post("/api/admin/templates/:id/reject", requireAuth, requireAdmin, (req, res) => {
  db.prepare("UPDATE templates SET status = 'rejected', updated_at = ? WHERE id = ?").run(nowIso(), req.params.id);
  res.json({ template: serializeTemplate(db.prepare("SELECT * FROM templates WHERE id = ?").get(req.params.id)) });
});

app.post("/api/checkout/create", async (req, res) => {
  const template = db.prepare("SELECT * FROM templates WHERE id = ? AND status = 'approved'").get(req.body.templateId);
  if (!template) return res.status(404).json({ error: "Template not found" });
  const user = getSessionUser(req);
  const orderId = crypto.randomUUID();
  db.prepare(`
    INSERT INTO orders (id, user_id, template_id, amount_cents, status, created_at)
    VALUES (?, ?, ?, ?, ?, ?)
  `).run(orderId, user?.id || null, template.id, template.price_cents, stripe ? "checkout_created" : "demo_paid", nowIso());

  if (!stripe) {
    return res.json({ mode: "demo", url: `/purchase-success.html?order=${orderId}` });
  }

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    success_url: `${appUrl}/purchase-success.html?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${appUrl}/template-detail.html?id=${template.id}`,
    line_items: [
      {
        price_data: {
          currency: "usd",
          product_data: {
            name: template.name,
            description: template.description.slice(0, 500)
          },
          unit_amount: template.price_cents
        },
        quantity: 1
      }
    ],
    metadata: {
      orderId,
      templateId: template.id,
      userId: user?.id || ""
    }
  });

  db.prepare("UPDATE orders SET stripe_session_id = ? WHERE id = ?").run(session.id, orderId);
  res.json({ mode: "stripe", url: session.url });
});

app.get("/api/orders/mine", requireAuth, (req, res) => {
  const rows = db.prepare(`
    SELECT orders.*, templates.name AS template_name
    FROM orders
    JOIN templates ON templates.id = orders.template_id
    WHERE orders.user_id = ?
    ORDER BY orders.created_at DESC
  `).all(req.user.id);
  res.json({ orders: rows });
});

const publicFiles = new Set([
  "index.html",
  "templates.html",
  "template-detail.html",
  "pricing.html",
  "about.html",
  "contact.html",
  "start-selling.html",
  "seller-dashboard.html",
  "submit-template.html",
  "seller-store.html",
  "auth.html",
  "admin.html",
  "purchase-success.html",
  "styles.css",
  "script.js"
]);

app.get("/", (req, res) => {
  res.sendFile(path.join(rootDir, "index.html"));
});

app.get("/:file", (req, res, next) => {
  const file = req.params.file;
  if (!publicFiles.has(file)) return next();
  res.sendFile(path.join(rootDir, file));
});

app.use((req, res) => {
  res.sendFile(path.join(rootDir, "index.html"));
});

app.listen(port, () => {
  console.log(`TemplateCraft marketplace running at http://localhost:${port}`);
  console.log(`Demo users: admin@templatecraft.local, seller@templatecraft.local, buyer@templatecraft.local`);
});
