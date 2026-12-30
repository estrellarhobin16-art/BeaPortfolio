const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!open));
  navLinks.classList.toggle("open", !open);
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const reviewCarousel = document.querySelector(".review-carousel");
if (reviewCarousel) {
  const reviewSlides = [...reviewCarousel.querySelectorAll(".review-slide")];
  const reviewButtons = [...reviewCarousel.querySelectorAll(".review-dot")];
  const previousArrow = reviewCarousel.querySelector(".review-arrow-prev");
  const nextArrow = reviewCarousel.querySelector(".review-arrow-next");
  const reviewSection = document.getElementById("reviews");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let activeReview = 0;
  let reviewTimer;
  let previousReview = 0;

  function showReview(index) {
    previousReview = activeReview;
    activeReview = (index + reviewSlides.length) % reviewSlides.length;
    reviewSlides.forEach((slide, slideIndex) => {
      const active = slideIndex === activeReview;
      const movingForward = activeReview === (previousReview + 1) % reviewSlides.length;
      slide.classList.toggle("active", active);
      slide.classList.toggle("enter-next", active && movingForward);
      slide.classList.toggle("enter-prev", active && !movingForward);
      slide.classList.toggle("leaving-next", !active && slideIndex === previousReview && movingForward);
      slide.classList.toggle("leaving-prev", !active && slideIndex === previousReview && !movingForward);
      slide.setAttribute("aria-hidden", String(!active));
    });
    reviewButtons.forEach((button, buttonIndex) => {
      const active = buttonIndex === activeReview;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }

  function stopReviewRotation() {
    window.clearInterval(reviewTimer);
  }

  function startReviewRotation() {
    stopReviewRotation();
    if (reducedMotion.matches || document.hidden) return;
    reviewTimer = window.setInterval(() => showReview(activeReview + 1), 6000);
  }

  reviewButtons.forEach((button, index) => {
    button.addEventListener("click", () => {
      showReview(index);
      startReviewRotation();
    });
  });
  previousArrow?.addEventListener("click", () => {
    showReview(activeReview - 1);
    startReviewRotation();
  });
  nextArrow?.addEventListener("click", () => {
    showReview(activeReview + 1);
    startReviewRotation();
  });
  reviewCarousel.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      showReview(activeReview - 1);
      startReviewRotation();
    }
    if (event.key === "ArrowRight") {
      showReview(activeReview + 1);
      startReviewRotation();
    }
  });
  reviewCarousel.addEventListener("mouseenter", stopReviewRotation);
  reviewCarousel.addEventListener("mouseleave", startReviewRotation);
  reviewCarousel.addEventListener("focusin", stopReviewRotation);
  reviewCarousel.addEventListener("focusout", (event) => {
    if (!reviewCarousel.contains(event.relatedTarget)) startReviewRotation();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopReviewRotation();
    else startReviewRotation();
  });
  reducedMotion.addEventListener("change", startReviewRotation);

  if (reviewSection) {
    const reviewObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) startReviewRotation();
      else stopReviewRotation();
    }, { threshold: 0.2 });
    reviewObserver.observe(reviewSection);
  }
}

const sections = [...document.querySelectorAll("main section[id]")];
const navItems = [...document.querySelectorAll(".nav-links a[href^='#']")];

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navItems.forEach((item) => item.classList.toggle(
        "active",
        item.getAttribute("href") === `#${entry.target.id}`
      ));
    }
  });
}, { rootMargin: "-40% 0px -55%", threshold: 0 });

sections.forEach((section) => sectionObserver.observe(section));

// Work sample tabs
document.querySelectorAll(".work-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".work-tab").forEach((item) => {
      item.classList.toggle("active", item === tab);
      item.setAttribute("aria-selected", String(item === tab));
    });
    document.querySelectorAll(".work-panel").forEach((panel) => {
      const active = panel.id === tab.dataset.tab;
      panel.classList.toggle("active", active);
      panel.hidden = !active;
    });
  });
});

const agentRows = [
  { agent: "Beatriz Tayag", messages: 123, conversations: 103, closed: 119, csat: "—", oneTouch: 31, replies: "1.8", firstReplies: 62, medianFirstResponse: "6 hrs 9 mins", medianResolution: "6 hrs 9 mins", averageFirstResponse: "6 hrs 32 mins", averageResolution: "7 hrs 15 mins" },
  { agent: "Agent 02", messages: 112, conversations: 74, closed: 101, csat: "—", oneTouch: 46, replies: "2.1", firstReplies: 61, medianFirstResponse: "5 hrs 48 mins", medianResolution: "6 hrs 2 mins", averageFirstResponse: "5 hrs 55 mins", averageResolution: "6 hrs 44 mins" },
  { agent: "Agent 03", messages: 105, conversations: 78, closed: 104, csat: "—", oneTouch: 38, replies: "2.2", firstReplies: 60, medianFirstResponse: "6 hrs 20 mins", medianResolution: "6 hrs 35 mins", averageFirstResponse: "6 hrs 48 mins", averageResolution: "7 hrs 22 mins" },
  { agent: "Agent 04", messages: 132, conversations: 65, closed: 96, csat: "—", oneTouch: 43, replies: "2.1", firstReplies: 58, medianFirstResponse: "6 hrs 45 mins", medianResolution: "7 hrs 2 mins", averageFirstResponse: "7 hrs 10 mins", averageResolution: "7 hrs 39 mins" }
];
const agentColumns = [
  ["agent", "Agent"],
  ["messages", "Messages Sent"],
  ["conversations", "Unique Conversations Messaged"],
  ["closed", "Agent Closed Conversations"],
  ["csat", "CSAT Score"],
  ["oneTouch", "One Touch Resolutions"],
  ["replies", "Average Replies per Resolution"],
  ["firstReplies", "First Replies"],
  ["medianFirstResponse", "Median First Response Time"],
  ["medianResolution", "Median Time to First Resolution"],
  ["averageFirstResponse", "Average First Response Time"],
  ["averageResolution", "Average Time to First Resolution"]
];
function getVisibleAgentRows() {
  const selectedAgent = document.getElementById("agent-filter").value;
  const search = document.getElementById("agent-search").value.trim().toLowerCase();
  return agentRows.filter((row) =>
    (selectedAgent === "all" || row.agent === selectedAgent) &&
    row.agent.toLowerCase().includes(search)
  );
}
function durationToMinutes(value) {
  const hours = Number(value.match(/(\d+) hrs?/)?.[1] || 0);
  const minutes = Number(value.match(/(\d+) mins?/)?.[1] || 0);
  return hours * 60 + minutes;
}
function minutesToDuration(minutes) {
  const rounded = Math.round(minutes);
  return `${Math.floor(rounded / 60)} hrs ${rounded % 60} mins`;
}
function medianDuration(rows, key) {
  if (!rows.length) return "—";
  const values = rows.map((row) => durationToMinutes(row[key])).sort((a, b) => a - b);
  const middle = Math.floor(values.length / 2);
  const median = values.length % 2 ? values[middle] : (values[middle - 1] + values[middle]) / 2;
  return minutesToDuration(median);
}
function averageDuration(rows, key) {
  if (!rows.length) return "—";
  const average = rows.reduce((sum, row) => sum + durationToMinutes(row[key]), 0) / rows.length;
  return minutesToDuration(average);
}
function renderAgentMetrics(rows) {
  const sum = (key) => rows.reduce((total, row) => total + Number(row[key] || 0), 0);
  const averageReplies = rows.length
    ? rows.reduce((total, row) => total + Number(row.replies), 0) / rows.length
    : 0;
  document.getElementById("agent-metric-messages").textContent = rows.length ? sum("messages") : 0;
  document.getElementById("agent-metric-conversations").textContent = rows.length ? sum("conversations") : 0;
  document.getElementById("agent-metric-closed").textContent = rows.length ? sum("closed") : 0;
  document.getElementById("agent-metric-csat").textContent = rows.some((row) => row.csat !== "—") ? "Available" : "0";
  document.getElementById("agent-metric-one-touch").textContent = rows.length ? sum("oneTouch") : 0;
  document.getElementById("agent-metric-replies").textContent = rows.length ? averageReplies.toFixed(2) : "0";
  document.getElementById("agent-metric-first-replies").textContent = rows.length ? sum("firstReplies") : 0;
  document.getElementById("agent-metric-median-first").textContent = medianDuration(rows, "medianFirstResponse");
  document.getElementById("agent-metric-median-resolution").textContent = medianDuration(rows, "medianResolution");
  document.getElementById("agent-metric-average-first").textContent = averageDuration(rows, "averageFirstResponse");
  document.getElementById("agent-metric-average-resolution").textContent = averageDuration(rows, "averageResolution");
}
function renderAgentRows() {
  const rows = getVisibleAgentRows();
  const body = document.getElementById("agent-table-body");
  body.innerHTML = rows.length
    ? rows.map((row) => `<tr>${agentColumns.map(([key]) => `<td>${row[key]}</td>`).join("")}</tr>`).join("")
    : `<tr><td colspan="${agentColumns.length}">No agents match this filter.</td></tr>`;
  document.getElementById("agent-row-count").textContent = `${rows.length} of ${agentRows.length} sample agents`;
  renderAgentMetrics(rows);
}
document.getElementById("agent-filter").addEventListener("change", renderAgentRows);
document.getElementById("agent-search").addEventListener("input", renderAgentRows);
renderAgentRows();

// Animated demo dashboard
const LOCAL_CURRENCY_PER_USD = 64.259;
const usdFormatter = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
function formatConvertedUSD(amount) {
  return usdFormatter.format(amount / LOCAL_CURRENCY_PER_USD);
}

function animateCounters() {
  document.querySelectorAll("[data-counter]").forEach((counter) => {
    const target = Number(counter.dataset.counter);
    const decimals = counter.dataset.convert === "usd" ? 2 : String(target).includes(".") ? 1 : 0;
    const suffix = counter.dataset.suffix || "";
    const duration = 900;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const value = target * (1 - Math.pow(1 - progress, 3));
      counter.textContent = counter.dataset.convert === "usd"
        ? formatConvertedUSD(value)
        : value.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
}

const chartData = {
  7: [38,52,46,64,58,76,82],
  30: [28,35,31,48,42,55,62,57,68,72,64,78,71,84,69,76,88,82,92,86,95,89,102,96,108,114,106,118,122,130],
  90: [18,25,31,29,36,42,39,48,52,58,54,63,67,72,69,76,81,78,86,91,88,96,101,98,106,112,109,118,124,132]
};
function renderChart(range) {
  const chart = document.getElementById("sales-chart");
  if (!chart) return;
  const values = chartData[range] || chartData[30];
  const max = Math.max(...values);
  chart.innerHTML = values.map((value) => `<i style="--h:${Math.max(12, value / max * 100)}%" data-tip="${formatConvertedUSD(value)}${range === 7 ? " this week" : ""}" aria-label="Sales ${formatConvertedUSD(value)}"></i>`).join("");
}
renderChart(30);

const dashboardObserver = new IntersectionObserver((entries) => {
  if (entries.some((entry) => entry.isIntersecting)) {
    animateCounters();
    dashboardObserver.disconnect();
  }
}, { threshold: 0.25 });
const dashboard = document.getElementById("dashboard");
if (dashboard) dashboardObserver.observe(dashboard);

document.getElementById("dashboard-range")?.addEventListener("change", (event) => {
  const range = Number(event.target.value);
  renderChart(range);
  const factors = { 7: 0.24, 30: 1, 90: 2.76 };
  const baseValues = [18420, 286, 64.4, 3.8, 42, 96];
  document.querySelectorAll("[data-counter]").forEach((counter, index) => {
    const isPercentage = counter.dataset.suffix === "%";
    const value = isPercentage ? baseValues[index] : baseValues[index] * factors[range];
    counter.dataset.counter = String(index === 1 ? Math.round(value) : value);
  });
  animateCounters();
});

const orders = [
  { id: "AP-1048", customer: "Mia Santos", total: 1240, status: "Processing" },
  { id: "AP-1047", customer: "Rafael Cruz", total: 899, status: "Shipped" },
  { id: "AP-1046", customer: "Avery Lim", total: 1580, status: "Delivered" },
  { id: "AP-1045", customer: "Nina Gomez", total: 740, status: "Refunded" },
  { id: "AP-1044", customer: "Leo Dela Cruz", total: 1020, status: "Processing" }
];
function renderOrders() {
  const table = document.getElementById("orders-table");
  if (!table) return;
  const search = (document.getElementById("order-search")?.value || "").toLowerCase();
  const status = document.getElementById("order-status-filter")?.value || "All";
  const filtered = orders.filter((order) => (status === "All" || order.status === status) &&
    (`${order.id} ${order.customer} ${order.status}`.toLowerCase().includes(search)));
  table.innerHTML = filtered.length
    ? filtered.map((order) => `<div class="order-row"><b>${order.id}</b><span>${order.customer}<br><small>${order.status}</small></span><strong>${formatConvertedUSD(order.total)}</strong><span class="status-badge ${order.status.toLowerCase()}">${order.status}</span></div>`).join("")
    : `<div class="order-row"><span>No matching orders</span></div>`;
}
document.getElementById("order-search")?.addEventListener("input", renderOrders);
document.getElementById("order-status-filter")?.addEventListener("change", renderOrders);
renderOrders();

// Sales workflow animation
const workflow = document.querySelector(".workflow");
function cycleWorkflow() {
  if (!workflow) return;
  workflow.classList.add("active");
  setTimeout(() => {
    workflow.classList.remove("active");
  }, 5000);
}
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && workflow) {
  const workflowObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      cycleWorkflow();
      setInterval(cycleWorkflow, 6500);
      workflowObserver.disconnect();
    }
  }, { threshold: 0.35 });
  workflowObserver.observe(workflow);
} else if (workflow) {
  workflow.classList.add("active");
}

// Customer support simulator
const tickets = [
  { id: 1, customer: "Mia Santos", subject: "Where is my order?", preview: "Tracking has not updated...", status: "Open", order: "AP-1048", total: 1240, payment: "GCash", delivery: "Standard · 3–5 days", conversation: [["customer", "Hi! I placed order AP-1048 last week. The tracking page has not updated for 3 days."], ["agent", "Hello Mia, thank you for reaching out. I am checking the courier scan and will share the latest movement shortly."]] },
  { id: 2, customer: "Rafael Cruz", subject: "Delayed delivery", preview: "My package was due yesterday.", status: "Pending", order: "AP-1047", total: 899, payment: "Card", delivery: "Express · 2–3 days", conversation: [["customer", "My package was scheduled to arrive yesterday, but I have not received it."], ["agent", "I am sorry for the delay. I am confirming the status with the courier and will update you with an expected delivery window."]] },
  { id: 3, customer: "Avery Lim", subject: "Refund request", preview: "The scent is not for me.", status: "Open", order: "AP-1046", total: 1580, payment: "Card", delivery: "Delivered", conversation: [["customer", "I received the perfume but the scent is too strong for me. Can I request a refund?"], ["agent", "Thank you for letting us know. Fragrance preferences are personal, so I will review the return eligibility and provide the next steps."]] },
  { id: 4, customer: "Nina Gomez", subject: "Return / exchange", preview: "Could I exchange the bottle?", status: "Resolved", order: "AP-1045", total: 740, payment: "GCash", delivery: "Delivered", conversation: [["customer", "Could I exchange my bottle for a different fragrance?"], ["agent", "We can help with an exchange if the bottle is unopened and unused. Please share the replacement fragrance you prefer."]] },
  { id: 5, customer: "Leo Dela Cruz", subject: "Product recommendation", preview: "Looking for a fresh daily scent.", status: "Open", order: "N/A", total: null, payment: "N/A", delivery: "No order", conversation: [["customer", "I need a fresh everyday perfume that is not too sweet. Do you have a recommendation?"], ["agent", "Yes. Citrus Veil is a fresh option with bright citrus notes, while Velvet Bloom offers a softer floral finish. Which profile do you prefer?"]] },
  { id: 6, customer: "Sophia Reyes", subject: "Subscription concern", preview: "Please pause my refills.", status: "Pending", order: "SUB-082", total: 499, payment: "Card", delivery: "Next refill", conversation: [["customer", "Please pause my refill subscription for one month."], ["agent", "I can help pause the upcoming refill. I am checking the next billing date before applying the update."]] },
  { id: 7, customer: "Daniel Ong", subject: "Damaged bottle", preview: "The package arrived damaged.", status: "Open", order: "AP-1043", total: 960, payment: "GCash", delivery: "Delivered", conversation: [["customer", "My bottle arrived damaged and the box has leaked. I have attached a photo."], ["agent", "I am sorry this happened. Please do not use the bottle. I am reviewing the photos and available replacement options."]] },
  { id: 8, customer: "Grace Navarro", subject: "Gift set suggestion", preview: "Need an upsell or gift option.", status: "Resolved", order: "AP-1042", total: 1650, payment: "Card", delivery: "Shipped", conversation: [["customer", "I bought Midnight Oud. Is there a gift set or matching item available?"], ["agent", "A discovery mini set would pair nicely as a gift. We can also add a gift card with a personal message at no additional item cost."]] }
];
let activeTicket = 1;
let ticketFilter = "All";
function renderTickets() {
  const ticketList = document.getElementById("ticket-list");
  if (!ticketList) return;
  const query = (document.getElementById("ticket-search")?.value || "").toLowerCase();
  const filtered = tickets.filter((ticket) => (ticketFilter === "All" || ticket.status === ticketFilter) &&
    `${ticket.customer} ${ticket.subject} ${ticket.preview}`.toLowerCase().includes(query));
  ticketList.innerHTML = filtered.map((ticket) => `<button class="ticket-item ${ticket.id === activeTicket ? "active" : ""}" type="button" data-ticket="${ticket.id}"><small>${ticket.status}</small><strong>${ticket.customer}</strong><span>${ticket.subject}</span><span>${ticket.preview}</span></button>`).join("");
  document.querySelectorAll(".ticket-item").forEach((item) => item.addEventListener("click", () => {
    activeTicket = Number(item.dataset.ticket);
    renderTickets();
    renderConversation();
  }));
}
function renderConversation() {
  const ticket = tickets.find((item) => item.id === activeTicket);
  if (!ticket) return;
  const customer = document.getElementById("ticket-customer");
  const subject = document.getElementById("ticket-subject");
  const status = document.getElementById("ticket-status");
  const body = document.getElementById("conversation-body");
  const details = document.getElementById("support-details");
  if (!customer || !subject || !body) return;
  customer.textContent = ticket.customer;
  subject.textContent = ticket.subject;
  if (status) status.value = ticket.status;
  body.innerHTML = ticket.conversation.map(([role, text]) => `<div class="message ${role}">${text}</div>`).join("");
  const total = ticket.total === null ? "—" : formatConvertedUSD(ticket.total);
  if (details) details.innerHTML = `<h4>Customer</h4><b>${ticket.customer}</b><p>Fictional customer profile</p><h4>Order details</h4><b>${ticket.order}</b><p>Total: ${total}</p><p>Payment: ${ticket.payment}</p><p>${ticket.delivery}</p>`;
}
document.getElementById("ticket-search")?.addEventListener("input", renderTickets);
document.querySelectorAll(".ticket-filters button").forEach((button) => button.addEventListener("click", () => {
  ticketFilter = button.dataset.filter;
  document.querySelectorAll(".ticket-filters button").forEach((item) => item.classList.toggle("active", item === button));
  renderTickets();
}));
document.getElementById("ticket-status")?.addEventListener("change", (event) => {
  const ticket = tickets.find((item) => item.id === activeTicket);
  ticket.status = event.target.value;
  renderTickets();
});
const templates = {
  tracking: "Thank you for your patience. I am checking the latest courier scan for order {ORDER} and will update you with the most accurate delivery information.",
  delay: "I am sorry for the delivery delay. I am contacting the courier now and will share an updated timeline as soon as the status is confirmed.",
  refund: "Thank you for contacting us. I understand your concern and have started the review of your return or refund request according to our store policy.",
  recommendation: "Based on your preferences, I recommend Citrus Veil for a bright, fresh scent or Velvet Bloom for a softer floral profile.",
  resolved: "Thank you for your patience. Your concern has now been reviewed and the next steps have been confirmed. Please reply if you need further assistance."
};
document.getElementById("template-select")?.addEventListener("change", (event) => {
  const ticket = tickets.find((item) => item.id === activeTicket);
  const text = templates[event.target.value] || "";
  document.getElementById("response-text").value = text.replace("{ORDER}", ticket ? ticket.order : "");
});
document.getElementById("send-response")?.addEventListener("click", () => {
  const text = document.getElementById("response-text").value.trim();
  if (!text) return;
  const ticket = tickets.find((item) => item.id === activeTicket);
  ticket.conversation.push(["agent", text]);
  document.getElementById("response-text").value = "";
  renderConversation();
});
renderTickets();
renderConversation();

// Product catalog and cart
const products = [
  { id: 1, name: "Velvet Bloom", category: "Women", price: 499, available: true, description: "Soft petals with a warm, elegant finish.", image: "assets/demo-product-placeholder.svg" },
  { id: 2, name: "Citrus Veil", category: "Men", price: 449, available: true, description: "Bright citrus notes for a clean daily scent.", image: "assets/demo-product-placeholder.svg" },
  { id: 3, name: "Midnight Oud", category: "Men", price: 599, available: true, description: "Deep woods softened by a smooth amber trail.", image: "assets/demo-product-placeholder.svg" },
  { id: 4, name: "Rose Atelier", category: "Women", price: 699, available: false, description: "Modern rose with subtle powder and musk.", image: "assets/demo-product-placeholder.svg" },
  { id: 5, name: "Golden Amber Gift Set", category: "Gift Sets", price: 529, available: true, description: "Warm vanilla and amber in a gift-ready presentation.", image: "assets/demo-product-placeholder.svg" },
  { id: 6, name: "Ocean Linen", category: "Men", price: 469, available: true, description: "Airy marine notes with clean cotton softness.", image: "assets/demo-product-placeholder.svg" },
  { id: 7, name: "Wood Muse", category: "Men", price: 579, available: true, description: "Cedarwood balanced with a quiet herbal touch.", image: "assets/demo-product-placeholder.svg" },
  { id: 8, name: "Vanilla Petal Gift Set", category: "Gift Sets", price: 549, available: true, description: "Creamy vanilla and soft florals in a gift-ready set.", image: "assets/demo-product-placeholder.svg" }
];
let productCategory = "All";
const cart = [];
function renderProducts() {
  const grid = document.getElementById("product-grid");
  if (!grid) return;
  const query = (document.getElementById("product-search")?.value || "").toLowerCase();
  const filtered = products.filter((product) => (productCategory === "All" || product.category === productCategory) &&
    `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(query));
  grid.innerHTML = filtered.map((product) => `<article class="product-card"><div class="product-image"><img src="${product.image}" alt="Neutral demo product placeholder" loading="lazy"></div><div class="product-card-head"><div><span class="category">${product.category}</span><h3>${product.name}</h3></div></div><p>${product.description}</p><div class="product-price"><strong>${formatConvertedUSD(product.price)}</strong><span class="availability-label ${product.available ? "" : "out"}">${product.available ? "In stock" : "Out of stock"}</span></div><div class="product-actions"><button type="button" data-view="${product.id}">Quick View</button><button type="button" data-add="${product.id}" ${product.available ? "" : "disabled"}>Add to Cart</button></div></article>`).join("");
  document.querySelectorAll("[data-view]").forEach((button) => button.addEventListener("click", () => openQuickView(Number(button.dataset.view))));
  document.querySelectorAll("[data-add]").forEach((button) => button.addEventListener("click", () => addToCart(Number(button.dataset.add))));
  document.querySelectorAll(".product-card .product-image").forEach((image, index) => {
    image.style.cursor = "zoom-in";
    image.addEventListener("click", () => openImageLightbox(filtered[index].image, filtered[index].name));
  });
}
document.getElementById("product-search")?.addEventListener("input", renderProducts);
document.querySelectorAll("#category-filters button").forEach((button) => button.addEventListener("click", () => {
  productCategory = button.dataset.category;
  document.querySelectorAll("#category-filters button").forEach((item) => item.classList.toggle("active", item === button));
  renderProducts();
}));
function openQuickView(id) {
  const product = products.find((item) => item.id === id);
  document.getElementById("modal-content").innerHTML = `<div class="modal-product"><img src="${product.image}" alt="Neutral demo product placeholder"><div class="modal-info"><span class="category">${product.category} fragrance · Demo</span><h2>${product.name}</h2><p>${product.description}</p><strong>${formatConvertedUSD(product.price)}</strong><button class="button button-dark" type="button" data-modal-add="${product.id}" ${product.available ? "" : "disabled"}>${product.available ? "Add to Cart" : "Out of Stock"}</button></div></div>`;
  document.getElementById("quick-modal").showModal();
  document.querySelector("[data-modal-add]")?.addEventListener("click", () => {
    addToCart(id);
    document.getElementById("quick-modal").close();
  });
}
function openImageLightbox(image, name) {
  document.getElementById("modal-content").innerHTML = `<div class="lightbox-product"><img src="${image}" alt="${name}"><p>${name}</p></div>`;
  document.getElementById("quick-modal").showModal();
}
document.getElementById("modal-close")?.addEventListener("click", () => document.getElementById("quick-modal").close());
document.getElementById("quick-modal")?.addEventListener("click", (event) => {
  if (event.target.id === "quick-modal") event.target.close();
});
document.querySelectorAll("[data-lightbox]").forEach((button) => {
  button.addEventListener("click", () => openImageLightbox(
    button.dataset.lightbox,
    button.dataset.lightboxName || button.querySelector("img")?.alt || "Ashley Perfumes"
  ));
});
function addToCart(id) {
  const existing = cart.find((item) => item.id === id);
  if (existing) existing.quantity++;
  else cart.push({ id, quantity: 1 });
  renderCart();
  document.getElementById("cart-drawer").classList.add("open");
  document.getElementById("cart-backdrop").classList.add("open");
}
function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartCount = document.getElementById("cart-count");
  const cartSubtotal = document.getElementById("cart-subtotal");
  const cartItems = document.getElementById("cart-items");
  if (!cartCount || !cartSubtotal || !cartItems) return;
  cartCount.textContent = count;
  const total = cart.reduce((sum, item) => {
    const product = products.find((entry) => entry.id === item.id);
    return sum + product.price * item.quantity;
  }, 0);
  document.getElementById("cart-subtotal").textContent = formatConvertedUSD(total);
  document.getElementById("cart-items").innerHTML = cart.length ? cart.map((item) => {
    const product = products.find((entry) => entry.id === item.id);
    return `<div class="cart-item"><img src="${product.image}" alt="" loading="lazy"><div><strong>${product.name}</strong><small>${formatConvertedUSD(product.price)}</small></div><div class="qty-controls"><button type="button" data-minus="${item.id}" aria-label="Decrease quantity">−</button><span>${item.quantity}</span><button type="button" data-plus="${item.id}" aria-label="Increase quantity">+</button></div></div>`;
  }).join("") : `<p>Your cart is empty.</p>`;
  document.querySelectorAll("[data-minus]").forEach((button) => button.addEventListener("click", () => updateCartQuantity(Number(button.dataset.minus), -1)));
  document.querySelectorAll("[data-plus]").forEach((button) => button.addEventListener("click", () => updateCartQuantity(Number(button.dataset.plus), 1)));
}
function updateCartQuantity(id, delta) {
  const item = cart.find((entry) => entry.id === id);
  item.quantity += delta;
  if (item.quantity <= 0) cart.splice(cart.indexOf(item), 1);
  renderCart();
}
function closeCart() {
  document.getElementById("cart-drawer").classList.remove("open");
  document.getElementById("cart-backdrop").classList.remove("open");
}
document.getElementById("cart-open")?.addEventListener("click", () => {
  document.getElementById("cart-drawer").classList.add("open");
  document.getElementById("cart-backdrop").classList.add("open");
});
document.getElementById("cart-close")?.addEventListener("click", closeCart);
document.getElementById("cart-backdrop")?.addEventListener("click", closeCart);
document.getElementById("demo-checkout")?.addEventListener("click", () => {
  alert("This is a demo catalog. No payment or checkout transaction will be processed.");
});
renderProducts();
renderCart();
