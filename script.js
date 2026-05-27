const templates = [
  {
    id: "nova-portfolio",
    name: "Nova Portfolio",
    category: "Portfolio",
    price: "$29",
    image: "assets/templates/nova-portfolio.png",
    description: "A refined personal portfolio for designers, photographers, and creative professionals.",
    features: ["Project gallery", "About and services sections", "Inquiry-focused contact area", "Responsive case study layout"],
    included: ["Home page", "Portfolio page", "Project detail page", "Contact page", "Setup guide"],
    compatibility: ["HTML, CSS, and JavaScript", "Works with modern browsers", "Easy to adapt for CMS platforms"]
  },
  {
    id: "orbit-business",
    name: "Orbit Business",
    category: "Business",
    price: "$39",
    image: "assets/templates/orbit-business.png",
    description: "A trustworthy business site with service blocks, proof points, and clear conversion paths.",
    features: ["Service overview sections", "Trust metrics", "Lead generation layout", "Polished pricing preview"],
    included: ["Home page", "Services page", "About page", "Contact page", "Documentation"],
    compatibility: ["HTML, CSS, and JavaScript", "Optimized for desktop and mobile", "Compatible with popular hosting"]
  },
  {
    id: "cartwave-ecommerce",
    name: "CartWave Store",
    category: "E-commerce",
    price: "$59",
    image: "assets/templates/cartwave-ecommerce.png",
    description: "A clean store template for product launches, boutique catalogs, and modern retail brands.",
    features: ["Product grid", "Promo banner", "Category highlights", "Checkout-ready page structure"],
    included: ["Home page", "Collection page", "Product detail page", "Cart page", "Setup notes"],
    compatibility: ["HTML, CSS, and JavaScript", "Shopify adaptation friendly", "Mobile-first product browsing"]
  },
  {
    id: "launchpad-landing",
    name: "LaunchPad SaaS",
    category: "Landing Page",
    price: "$29",
    image: "assets/templates/launchpad-landing.png",
    description: "A conversion-focused landing page for apps, digital products, and early-stage launches.",
    features: ["Hero with CTA", "Feature blocks", "Pricing section", "FAQ and testimonial areas"],
    included: ["Landing page", "Thank-you page", "Reusable sections", "Customization guide"],
    compatibility: ["HTML, CSS, and JavaScript", "Works with analytics snippets", "Easy form integration"]
  },
  {
    id: "storyline-blog",
    name: "Storyline Journal",
    category: "Blog",
    price: "$24",
    image: "assets/templates/storyline-blog.png",
    description: "An editorial blog template for writers, founders, educators, and content-first brands.",
    features: ["Featured article hero", "Category feeds", "Newsletter block", "Readable post layout"],
    included: ["Home page", "Article page", "Category page", "Archive page", "Style guide"],
    compatibility: ["HTML, CSS, and JavaScript", "CMS migration friendly", "Readable on all screen sizes"]
  },
  {
    id: "atlas-agency",
    name: "Atlas Agency",
    category: "Agency",
    price: "$49",
    image: "assets/templates/atlas-agency.png",
    description: "A premium agency website with case studies, capabilities, process, and strong inquiry flows.",
    features: ["Case study previews", "Capability sections", "Client proof", "Consultation CTA"],
    included: ["Home page", "Work page", "Case study page", "About page", "Contact page"],
    compatibility: ["HTML, CSS, and JavaScript", "Works with modern browsers", "Ready for agency hosting stacks"]
  },
  {
    id: "studiofolio-portfolio",
    name: "StudioFolio",
    category: "Portfolio",
    price: "$34",
    image: "assets/templates/studiofolio-portfolio.png",
    description: "A bold creative portfolio with immersive visuals, project filters, and a strong bio section.",
    features: ["Large visual grid", "Project filtering", "Resume section", "Direct booking CTA"],
    included: ["Home page", "Work page", "Project page", "About page", "Contact page"],
    compatibility: ["HTML, CSS, and JavaScript", "Image-heavy portfolio ready", "Responsive galleries"]
  },
  {
    id: "ledger-business",
    name: "Ledger Consulting",
    category: "Business",
    price: "$44",
    image: "assets/templates/ledger-business.png",
    description: "A confident consulting template for advisors, financial firms, and professional services.",
    features: ["Service packages", "Client logos", "Insight cards", "Consultation booking CTA"],
    included: ["Home page", "Services page", "Insights page", "About page", "Contact page"],
    compatibility: ["HTML, CSS, and JavaScript", "Works with CRM forms", "Professional service ready"]
  },
  {
    id: "marketly-ecommerce",
    name: "Marketly Shop",
    category: "E-commerce",
    price: "$64",
    image: "assets/templates/marketly-ecommerce.png",
    description: "A high-converting marketplace design for collections, promotions, and product storytelling.",
    features: ["Collection blocks", "Product spotlight", "Customer proof", "Offer-focused CTAs"],
    included: ["Home page", "Collection page", "Product page", "FAQ page", "Setup guide"],
    compatibility: ["HTML, CSS, and JavaScript", "E-commerce platform adaptation friendly", "Mobile shopping optimized"]
  },
  {
    id: "spark-landing",
    name: "Spark Launch",
    category: "Landing Page",
    price: "$27",
    image: "assets/templates/spark-landing.png",
    description: "A crisp campaign page for lead magnets, webinars, product waitlists, and digital launches.",
    features: ["Signup-focused hero", "Benefit blocks", "Timeline section", "Social proof"],
    included: ["Landing page", "Signup page", "Reusable components", "Copy prompts"],
    compatibility: ["HTML, CSS, and JavaScript", "Form provider friendly", "Campaign tracking ready"]
  },
  {
    id: "inkwell-blog",
    name: "Inkwell Notes",
    category: "Blog",
    price: "$22",
    image: "assets/templates/inkwell-blog.png",
    description: "A calm publishing template with strong typography, topic hubs, and newsletter conversion.",
    features: ["Topic navigation", "Article cards", "Author profile", "Newsletter CTA"],
    included: ["Home page", "Post page", "Topic page", "Author page", "Style guide"],
    compatibility: ["HTML, CSS, and JavaScript", "Static site generator friendly", "Optimized reading rhythm"]
  },
  {
    id: "northstar-agency",
    name: "Northstar Studio",
    category: "Agency",
    price: "$54",
    image: "assets/templates/northstar-agency.png",
    description: "A clean studio template for branding teams, product studios, and design-led agencies.",
    features: ["Work showcase", "Process timeline", "Team section", "Proposal CTA"],
    included: ["Home page", "Services page", "Work page", "Studio page", "Contact page"],
    compatibility: ["HTML, CSS, and JavaScript", "CMS-ready structure", "Responsive case study layouts"]
  }
];

const sellers = [
  {
    id: "pixel-forge",
    name: "PixelForge Studio",
    avatar: "PF",
    specialty: "Agency, SaaS, and launch templates",
    rating: "4.9",
    sales: "2,480",
    joined: "2024",
    response: "Usually replies within 1 business day",
    bio: "PixelForge Studio creates polished conversion-focused templates for agencies, startups, and service businesses."
  },
  {
    id: "brightframe",
    name: "BrightFrame Labs",
    avatar: "BF",
    specialty: "Portfolio and creator websites",
    rating: "4.8",
    sales: "1,260",
    joined: "2025",
    response: "Usually replies within 2 business days",
    bio: "BrightFrame Labs designs visual-first portfolios and editorial websites for creators who want a sharp online presence."
  },
  {
    id: "commerce-craft",
    name: "CommerceCraft",
    avatar: "CC",
    specialty: "E-commerce and retail storefronts",
    rating: "4.9",
    sales: "1,930",
    joined: "2024",
    response: "Usually replies within 1 business day",
    bio: "CommerceCraft focuses on clean product storytelling, shopping flows, and responsive storefront templates."
  },
  {
    id: "north-ui",
    name: "North UI Works",
    avatar: "NU",
    specialty: "Business, consulting, and content templates",
    rating: "4.7",
    sales: "980",
    joined: "2025",
    response: "Usually replies within 2 business days",
    bio: "North UI Works builds practical website systems for consultants, service providers, bloggers, and lean teams."
  }
];

const sellerByTemplate = {
  "nova-portfolio": "brightframe",
  "orbit-business": "north-ui",
  "cartwave-ecommerce": "commerce-craft",
  "launchpad-landing": "pixel-forge",
  "storyline-blog": "brightframe",
  "atlas-agency": "pixel-forge",
  "studiofolio-portfolio": "brightframe",
  "ledger-business": "north-ui",
  "marketly-ecommerce": "commerce-craft",
  "spark-landing": "pixel-forge",
  "inkwell-blog": "north-ui",
  "northstar-agency": "pixel-forge"
};

const templateStats = {
  "nova-portfolio": { rating: "4.8", sales: "312" },
  "orbit-business": { rating: "4.7", sales: "280" },
  "cartwave-ecommerce": { rating: "4.9", sales: "421" },
  "launchpad-landing": { rating: "4.9", sales: "518" },
  "storyline-blog": { rating: "4.8", sales: "146" },
  "atlas-agency": { rating: "5.0", sales: "392" },
  "studiofolio-portfolio": { rating: "4.7", sales: "205" },
  "ledger-business": { rating: "4.8", sales: "178" },
  "marketly-ecommerce": { rating: "4.9", sales: "337" },
  "spark-landing": { rating: "4.8", sales: "294" },
  "inkwell-blog": { rating: "4.7", sales: "129" },
  "northstar-agency": { rating: "4.9", sales: "244" }
};

const page = document.body.dataset.page;
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));
let backendOnline = false;

async function apiRequest(path, options = {}) {
  const headers = options.body instanceof FormData
    ? {}
    : { "Content-Type": "application/json" };
  const response = await fetch(path, {
    credentials: "same-origin",
    ...options,
    headers: {
      ...headers,
      ...(options.headers || {})
    }
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || "Request failed");
  }
  return data;
}

function initNavigation() {
  const toggle = $(".nav-toggle");
  const nav = $(".site-nav");
  const currentFile = window.location.pathname.split("/").pop() || "index.html";
  const sellerPages = ["seller-dashboard.html", "submit-template.html", "seller-store.html"];

  $$(".nav-link").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === currentFile || (sellerPages.includes(currentFile) && href === "start-selling.html")) {
      link.classList.add("is-active");
    }
  });

  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
}

function getSeller(template) {
  if (template.seller) return template.seller;
  const sellerId = sellerByTemplate[template.id] || sellers[0].id;
  return sellers.find((seller) => seller.id === sellerId) || sellers[0];
}

function getSellerById(id) {
  return sellers.find((seller) => seller.id === id) || sellers[0];
}

async function loadMarketplaceData() {
  try {
    const data = await apiRequest("/api/catalog");
    backendOnline = true;
    templates.splice(0, templates.length, ...data.templates);
    sellers.splice(0, sellers.length, ...data.sellers);
    Object.keys(sellerByTemplate).forEach((key) => delete sellerByTemplate[key]);
    Object.keys(templateStats).forEach((key) => delete templateStats[key]);
    data.templates.forEach((template) => {
      if (template.seller?.id) sellerByTemplate[template.id] = template.seller.id;
      templateStats[template.id] = {
        rating: template.rating,
        sales: template.sales
      };
    });
  } catch {
    backendOnline = false;
  }
}

function templateCard(template, variant = "market") {
  const isFeatured = variant === "featured";
  const seller = getSeller(template);
  const stats = templateStats[template.id] || { rating: seller.rating, sales: "New" };
  return `
    <article class="template-card">
      <a class="template-image" href="template-detail.html?id=${template.id}" aria-label="View ${template.name}">
        <img src="${template.image}" alt="${template.name} website template preview">
      </a>
      <div class="template-body">
        <div class="template-meta">
          <span class="tag">${template.category}</span>
          <span class="template-price">${template.price}</span>
        </div>
        <h3>${template.name}</h3>
        <div class="seller-mini">
          <a href="seller-store.html?seller=${seller.id}">by ${seller.name}</a>
          <span>${stats.rating} rating</span>
          <span>${stats.sales} sales</span>
        </div>
        <p>${template.description}</p>
        <div class="template-actions ${isFeatured ? "single" : ""}">
          <a class="btn btn-secondary" href="template-detail.html?id=${template.id}">${isFeatured ? "View Template" : "Live Preview"}</a>
          ${isFeatured ? "" : `<a class="btn btn-primary buy-button" href="pricing.html" data-template-id="${template.id}">Buy Now</a>`}
        </div>
      </div>
    </article>
  `;
}

function renderFeaturedTemplates() {
  const target = $("#featuredTemplates");
  if (!target) return;

  const categories = ["Portfolio", "Business", "E-commerce", "Landing Page", "Blog", "Agency"];
  const featured = categories.map((category) => templates.find((template) => template.category === category));
  target.innerHTML = featured.map((template) => templateCard(template, "featured")).join("");
}

function renderMarketplace() {
  const grid = $("#templatesGrid");
  if (!grid) return;

  const searchInput = $("#templateSearch");
  const count = $("#templateResultsCount");
  const buttons = $$(".filter-btn");
  let activeFilter = "All";

  const render = () => {
    const query = searchInput.value.trim().toLowerCase();
    const results = templates.filter((template) => {
      const seller = getSeller(template);
      const matchesFilter = activeFilter === "All" || template.category === activeFilter;
      const haystack = `${template.name} ${template.category} ${template.description} ${seller.name} ${seller.specialty}`.toLowerCase();
      return matchesFilter && haystack.includes(query);
    });

    grid.innerHTML = results.length
      ? results.map((template) => templateCard(template)).join("")
      : `<div class="empty-state">No templates found. Try a different search or category.</div>`;
    count.textContent = `${results.length} template${results.length === 1 ? "" : "s"} found`;
  };

  searchInput.addEventListener("input", render);
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((item) => item.classList.remove("is-active"));
      button.classList.add("is-active");
      activeFilter = button.dataset.filter;
      render();
    });
  });

  render();
}

function renderList(target, items) {
  target.innerHTML = items.map((item) => `<li>${item}</li>`).join("");
}

function renderTemplateDetail() {
  if (page !== "detail") return;

  const params = new URLSearchParams(window.location.search);
  const selected = templates.find((template) => template.id === params.get("id")) || templates[0];
  const related = templates
    .filter((template) => template.category === selected.category && template.id !== selected.id)
    .concat(templates.filter((template) => template.category !== selected.category))
    .slice(0, 3);

  document.title = `${selected.name} | TemplateCraft`;
  $("#detailImage").src = selected.image;
  $("#detailImage").alt = `${selected.name} website template preview`;
  $("#detailCategory").textContent = selected.category;
  $("#detailName").textContent = selected.name;
  $("#detailPrice").textContent = selected.price;
  $("#detailDescription").textContent = selected.description;
  $("#detailPreviewButton").href = selected.image;
  const buyButton = $("#detailBuyButton");
  if (buyButton) {
    buyButton.href = "pricing.html";
    buyButton.dataset.templateId = selected.id;
  }
  const seller = getSeller(selected);
  const stats = templateStats[selected.id] || { rating: seller.rating, sales: "New" };
  $("#detailSeller").innerHTML = `
    <div class="seller-avatar">${seller.avatar}</div>
    <div>
      <span>Sold by</span>
      <a href="seller-store.html?seller=${seller.id}">${seller.name}</a>
      <p>${seller.specialty} &bull; ${stats.rating} rating &bull; ${stats.sales} sales</p>
    </div>
  `;
  renderList($("#detailFeatures"), selected.features);
  renderList($("#detailIncluded"), selected.included);
  renderList($("#detailCompatibility"), selected.compatibility);
  $("#relatedTemplates").innerHTML = related.map((template) => templateCard(template, "featured")).join("");
}

function renderSellerStore() {
  if (page !== "store") return;

  const params = new URLSearchParams(window.location.search);
  const seller = getSellerById(params.get("seller"));
  const storeTemplates = templates.filter((template) => getSeller(template).id === seller.id);
  const visibleTemplates = storeTemplates.length ? storeTemplates : templates.slice(0, 3);

  document.title = `${seller.name} Store | TemplateCraft`;
  $("#storeAvatar").textContent = seller.avatar;
  $("#storeName").textContent = seller.name;
  $("#storeSpecialty").textContent = seller.specialty;
  $("#storeBio").textContent = seller.bio;
  $("#storeRating").textContent = seller.rating;
  $("#storeSales").textContent = seller.sales;
  $("#storeJoined").textContent = seller.joined;
  $("#storeResponse").textContent = seller.response;
  $("#storeTemplates").innerHTML = visibleTemplates.map((template) => templateCard(template)).join("");
}

async function renderDashboardItems() {
  const target = $("#dashboardItems");
  if (!target) return;

  let seller = sellers[0];
  let sellerTemplates = templates.filter((template) => getSeller(template).id === seller.id).slice(0, 4);
  let metrics = null;

  if (backendOnline) {
    try {
      const data = await apiRequest("/api/seller/dashboard");
      seller = data.seller;
      sellerTemplates = data.listings;
      metrics = data.metrics;
    } catch {
      target.dataset.authRequired = "true";
    }
  }

  if ($("#dashboardSellerName")) $("#dashboardSellerName").textContent = seller.name;
  if ($("#dashboardSellerSpecialty")) $("#dashboardSellerSpecialty").textContent = seller.specialty;
  if ($("#dashboardSellerAvatar")) $("#dashboardSellerAvatar").textContent = seller.avatar;
  if (metrics) {
    if ($("#metricTotalSales")) $("#metricTotalSales").textContent = `$${Math.round(metrics.totalSales / 100).toLocaleString("en-US")}`;
    if ($("#metricLiveTemplates")) $("#metricLiveTemplates").textContent = metrics.liveTemplates;
    if ($("#metricAverageRating")) $("#metricAverageRating").textContent = metrics.averageRating;
    if ($("#metricPendingReview")) $("#metricPendingReview").textContent = metrics.pendingReview;
  }

  if (target.dataset.authRequired === "true") {
    target.innerHTML = `
      <tr>
        <td colspan="5">
          <strong>Sign in as a seller to load your dashboard.</strong>
          <span>Use seller@templatecraft.local with password templatecraft123.</span>
        </td>
      </tr>
    `;
    return;
  }

  target.innerHTML = sellerTemplates.map((template) => {
    const stats = templateStats[template.id] || { rating: template.rating || seller.rating, sales: template.sales || "New" };
    return `
      <tr>
        <td>
          <strong>${template.name}</strong>
          <span>${template.category}</span>
        </td>
        <td>${template.price}</td>
        <td>${stats.sales}</td>
        <td>${stats.rating}</td>
        <td><span class="status-pill">${template.status === "pending" ? "Review" : "Live"}</span></td>
      </tr>
    `;
  }).join("");
}

function initContactForm() {
  const form = $("#contactForm");
  const status = $("#formStatus");
  if (!form || !status) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    status.textContent = "Thanks. Your message is ready for the TemplateCraft support team.";
    form.reset();
  });
}

function initSubmissionForm() {
  const form = $("#submissionForm");
  const status = $("#submissionStatus");
  if (!form || !status) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    status.textContent = "Saving submission...";

    if (!backendOnline) {
      status.textContent = "Template draft saved for marketplace review. Run the Node server to store submissions in the backend.";
      form.reset();
      return;
    }

    try {
      await apiRequest("/api/templates", {
        method: "POST",
        body: new FormData(form)
      });
      status.textContent = "Template submitted for admin review.";
      form.reset();
    } catch (error) {
      status.textContent = error.message;
    }
  });
}

function initAuthForms() {
  const loginForm = $("#loginForm");
  const registerForm = $("#registerForm");

  if (loginForm) {
    loginForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const status = $("#loginStatus");
      status.textContent = "Signing in...";
      try {
        const form = Object.fromEntries(new FormData(loginForm));
        const data = await apiRequest("/api/auth/login", {
          method: "POST",
          body: JSON.stringify(form)
        });
        status.textContent = `Signed in as ${data.user.name}.`;
        window.location.href = data.user.role === "admin" ? "admin.html" : data.user.role === "seller" ? "seller-dashboard.html" : "templates.html";
      } catch (error) {
        status.textContent = error.message;
      }
    });
  }

  if (registerForm) {
    registerForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const status = $("#registerStatus");
      status.textContent = "Creating account...";
      try {
        const form = Object.fromEntries(new FormData(registerForm));
        const data = await apiRequest("/api/auth/register", {
          method: "POST",
          body: JSON.stringify(form)
        });
        status.textContent = `Account created for ${data.user.name}.`;
        window.location.href = data.user.role === "seller" ? "seller-dashboard.html" : "templates.html";
      } catch (error) {
        status.textContent = error.message;
      }
    });
  }
}

async function initAuthBadge() {
  if (!backendOnline) return;
  try {
    const data = await apiRequest("/api/me");
    const nav = $(".site-nav");
    if (!nav) return;
    const existing = $(".auth-nav-item");
    if (existing) existing.remove();

    if (!data.user) {
      nav.insertAdjacentHTML("beforeend", `<a class="nav-link auth-nav-item" href="auth.html">Sign In</a>`);
      return;
    }

    const destination = data.user.role === "admin" ? "admin.html" : data.user.role === "seller" ? "seller-dashboard.html" : "templates.html";
    nav.insertAdjacentHTML("beforeend", `
      <span class="auth-nav-item auth-pill">
        <a href="${destination}">${data.user.name}</a>
        <button type="button" id="logoutButton">Logout</button>
      </span>
    `);
    $("#logoutButton").addEventListener("click", async () => {
      await apiRequest("/api/auth/logout", { method: "POST", body: "{}" });
      window.location.href = "index.html";
    });
  } catch {
    // Static hosting still works without the backend.
  }
}

function initCheckoutButtons() {
  document.addEventListener("click", async (event) => {
    const button = event.target.closest(".buy-button");
    if (!button) return;

    event.preventDefault();
    const templateId = button.dataset.templateId;
    if (!templateId || !backendOnline) {
      window.location.href = "pricing.html";
      return;
    }

    const originalText = button.textContent;
    button.textContent = "Starting checkout...";
    try {
      const data = await apiRequest("/api/checkout/create", {
        method: "POST",
        body: JSON.stringify({ templateId })
      });
      window.location.href = data.url;
    } catch (error) {
      button.textContent = originalText;
      alert(error.message);
    }
  });
}

async function renderAdminSubmissions() {
  const target = $("#adminSubmissions");
  if (!target) return;

  if (!backendOnline) {
    target.innerHTML = `<p class="panel-copy">Run the Node server to use the admin review queue.</p>`;
    return;
  }

  try {
    const data = await apiRequest("/api/admin/submissions");
    if (!data.submissions.length) {
      target.innerHTML = `<p class="panel-copy">No pending submissions right now.</p>`;
      return;
    }

    target.innerHTML = data.submissions.map((template) => `
      <article class="admin-submission" data-template-id="${template.id}">
        <div>
          <span class="tag">${template.category}</span>
          <h3>${template.name}</h3>
          <p>${template.description}</p>
          <small>${template.price} &bull; ${template.seller?.name || "Unknown seller"}</small>
        </div>
        <div class="panel-actions">
          <button class="btn btn-primary admin-action" type="button" data-action="approve" data-template-id="${template.id}">Approve</button>
          <button class="btn btn-secondary admin-action" type="button" data-action="reject" data-template-id="${template.id}">Reject</button>
        </div>
      </article>
    `).join("");
  } catch (error) {
    target.innerHTML = `<p class="panel-copy">${error.message}. Sign in as admin@templatecraft.local.</p>`;
  }
}

function initAdminActions() {
  const target = $("#adminSubmissions");
  if (!target) return;

  target.addEventListener("click", async (event) => {
    const button = event.target.closest(".admin-action");
    if (!button) return;

    const action = button.dataset.action;
    const templateId = button.dataset.templateId;
    button.textContent = action === "approve" ? "Approving..." : "Rejecting...";
    try {
      await apiRequest(`/api/admin/templates/${templateId}/${action}`, {
        method: "POST",
        body: "{}"
      });
      await renderAdminSubmissions();
    } catch (error) {
      button.textContent = action === "approve" ? "Approve" : "Reject";
      alert(error.message);
    }
  });
}

function renderPurchaseSuccess() {
  const message = $("#purchaseMessage");
  if (!message) return;
  const params = new URLSearchParams(window.location.search);
  const order = params.get("order");
  const session = params.get("session_id");
  message.textContent = session
    ? "Stripe returned successfully. Add webhook handling before production fulfillment."
    : order
      ? `Demo order ${order.slice(0, 8)} was saved locally.`
      : "Thanks for buying from TemplateCraft.";
}

async function initApp() {
  initNavigation();
  await loadMarketplaceData();
  await initAuthBadge();
  renderFeaturedTemplates();
  renderMarketplace();
  renderTemplateDetail();
  renderSellerStore();
  await renderDashboardItems();
  await renderAdminSubmissions();
  initAdminActions();
  initContactForm();
  initSubmissionForm();
  initAuthForms();
  initCheckoutButtons();
  renderPurchaseSuccess();
}

initApp();
