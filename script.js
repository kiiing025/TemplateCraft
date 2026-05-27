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

const page = document.body.dataset.page;
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

function initNavigation() {
  const toggle = $(".nav-toggle");
  const nav = $(".site-nav");
  const currentFile = window.location.pathname.split("/").pop() || "index.html";

  $$(".nav-link").forEach((link) => {
    if (link.getAttribute("href") === currentFile) {
      link.classList.add("is-active");
    }
  });

  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
}

function templateCard(template, variant = "market") {
  const isFeatured = variant === "featured";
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
        <p>${template.description}</p>
        <div class="template-actions ${isFeatured ? "single" : ""}">
          <a class="btn btn-secondary" href="template-detail.html?id=${template.id}">${isFeatured ? "View Template" : "Live Preview"}</a>
          ${isFeatured ? "" : `<a class="btn btn-primary" href="pricing.html">Buy Now</a>`}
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
      const matchesFilter = activeFilter === "All" || template.category === activeFilter;
      const haystack = `${template.name} ${template.category} ${template.description}`.toLowerCase();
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
  renderList($("#detailFeatures"), selected.features);
  renderList($("#detailIncluded"), selected.included);
  renderList($("#detailCompatibility"), selected.compatibility);
  $("#relatedTemplates").innerHTML = related.map((template) => templateCard(template, "featured")).join("");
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

initNavigation();
renderFeaturedTemplates();
renderMarketplace();
renderTemplateDetail();
initContactForm();
