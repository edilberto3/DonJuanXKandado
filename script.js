"use strict";

const PRODUCTS = [
	{
		id: 1,
		name: "Super Mario Sunshine Tee",
		brand: "Don Juan",
		cat: "tee",
		sub: "donjuan",
		price: 799,
		oldPrice: null,
		badge: "new",
		sku: "DJ-TEE-001",
		emoji: "🍄",
		bg: "#f5f5f5",
		color: "White",
		sizes: ["XS", "S", "M", "L", "XL", "XXL"],
		image: "images/products/mario.png",
		desc: 'White graphic tee featuring the Don Juan Super Mario Sunshine design. Pocket print of a mushroom with "El Respeto" — large back print of Mario with "Where it all started." Premium cotton.',
		featured: true,
	},
	{
		id: 2,
		name: "Mr. Bean Tee",
		brand: "Don Juan",
		cat: "tee",
		sub: "donjuan",
		price: 799,
		oldPrice: null,
		badge: null,
		sku: "DJ-TEE-002",
		emoji: "🧸",
		bg: "#d4b896",
		color: "Beige",
		sizes: ["S", "M", "L", "XL", "XXL"],
		image: "images/products/mrbean.png",
		desc: 'Sand/beige tee featuring Mr. Bean and Teddy artwork. Front pocket print, back print of the Mr. Bean bear with "El Respeto." Oversized fit, premium cotton blanks.',
		featured: true,
	},
	{
		id: 3,
		name: "Minions Tee",
		brand: "Don Juan",
		cat: "tee",
		sub: "donjuan",
		price: 799,
		oldPrice: null,
		badge: "new",
		sku: "DJ-TEE-003",
		emoji: "💛",
		bg: "#f5a800",
		color: "Yellow/Orange",
		sizes: ["XS", "S", "M", "L", "XL", "XXL"],
		image: "images/products/minions.png",
		desc: 'Bold yellow/orange tee with the Don Juan Evil Minion graphic. Front pocket print and full back print featuring the purple Minion with "Ba Ba Banana." El Respeto.',
		featured: true,
	},
	{
		id: 4,
		name: "Kandado Snapback",
		brand: "Kandado",
		cat: "cap",
		sub: "kandado",
		price: 999,
		oldPrice: null,
		badge: "limited",
		sku: "KD-CAP-001",
		emoji: "🧢",
		bg: "#1a1a1a",
		color: "Black/Yellow",
		sizes: ["One Size"],
		image: "images/products/cap.png",
		desc: 'Black structured 5-panel snapback with bold "KANDADO" embroidery on a yellow paint-splatter background. Lock logo embroidery on side. Flat brim with paint-splatter detailing. Kandado Streetwear.',
		featured: true,
	},
	{
		id: 5,
		name: "Kandado Hoodie",
		brand: "Kandado",
		cat: "hoodie",
		sub: "kandado",
		price: 1499,
		oldPrice: 1799,
		badge: "limited",
		sku: "KD-HOOD-001",
		emoji: "🖤",
		bg: "#1a1a1a",
		color: "Black",
		sizes: ["S", "M", "L", "XL", "XXL"],
		image: "images/products/hoodie.png",
		desc: 'Heavyweight all-over-print hoodie featuring the Kandado graffiti design. Full-body paint-splatter treatment, large "KANDADO" chest graphic with yellow drips, lock logo at hem. Oversized fit.',
		featured: true,
	},
	{
		id: 6,
		name: "Good Luck or Good Lock Tee",
		brand: "Kandado",
		cat: "tee",
		sub: "kandado",
		price: 899,
		oldPrice: null,
		badge: null,
		sku: "KD-TEE-001",
		emoji: "🍀",
		bg: "#f5f5f5",
		color: "White",
		sizes: ["S", "M", "L", "XL", "XXL"],
		image: "images/products/goodluck.png",
		desc: 'White oversized tee with "Kandado" script front print and the "Good Luck or Good Lock" graphic on the back — featuring a clover vs. a padlock. Statement streetwear.',
		featured: false,
	},
];

let ORDERS_DATA = [
	{
		id: "DJ-20240001",
		status: "Shipped",
		eta: "March 20, 2024",
		step: 3,
		customer: "John R.",
		items: [{ name: "Mario Sunshine Tee", qty: 1, price: 799 }],
		total: 799,
	},
	{
		id: "DJ-20240002",
		status: "Processing",
		eta: "March 22, 2024",
		step: 2,
		customer: "Mike K.",
		items: [{ name: "Kandado Hoodie", qty: 1, price: 1499 }],
		total: 1499,
	},
	{
		id: "DJ-20240003",
		status: "Delivered",
		eta: "March 15, 2024",
		step: 4,
		customer: "Ana L.",
		items: [{ name: "Minions Tee", qty: 1, price: 799 }],
		total: 799,
	},
];

let USERS = [
	{
		email: "admin@donjuan.ph",
		password: "admin123",
		name: "Admin",
		role: "admin",
		firstName: "Admin",
		lastName: "User",
		phone: "09171234567",
		address: "Admin St., Cebu City",
		zip: "6000",
		orders: [],
	},
	{
		email: "user@example.com",
		password: "user123",
		name: "Juan dela Cruz",
		role: "user",
		firstName: "Juan",
		lastName: "dela Cruz",
		phone: "09171234567",
		address: "123 Main St., Cebu City",
		zip: "6000",
		orders: [
			{
				id: "DJ-20240001",
				date: "Mar 14, 2024",
				items: [{ name: "Mario Sunshine Tee", qty: 1, price: 799 }],
				total: 799,
				status: "Shipped",
				step: 3,
				eta: "March 20, 2024",
			},
			{
				id: "DJ-20240003",
				date: "Mar 10, 2024",
				items: [{ name: "Kandado Hoodie", qty: 1, price: 1499 }],
				total: 1499,
				status: "Delivered",
				step: 4,
				eta: "March 15, 2024",
			},
		],
	},
];

const INIT_REVIEWS = [
	{
		name: "John R.",
		stars: 5,
		text: '"The Super Mario tee is fire. Quality is solid, fits perfectly oversized. Got compliments everywhere."',
		date: "Mar 2, 2024",
	},
	{
		name: "Mike K.",
		stars: 5,
		text: '"Kandado hoodie is the heaviest, most premium hoodie I own. The graffiti print is crazy detailed."',
		date: "Mar 5, 2024",
	},
	{
		name: "Ana L.",
		stars: 5,
		text: '"Don Juan Minions tee is the most unique shirt I have. The color pops hard. Will be buying more drops."',
		date: "Mar 8, 2024",
	},
];

let cart = [];
let reviews = [...INIT_REVIEWS];
let currentUser = null;
let modalProd = null;
let modalQty = 1;
let modalSize = "";
let revRating = 0;

const ptOverlay = document.getElementById("ptOverlay");

function navigate(page) {
	const current = document.querySelector(".page.active");
	const target = document.getElementById("page-" + page);
	if (!target || (current && current.id === "page-" + page)) return;

	if (page === "admin" && (!currentUser || currentUser.role !== "admin")) {
		showToast("⚠ Admin access required.");
		openAuth("login");
		return;
	}
	if (page === "orders" && !currentUser) {
		showToast("⚠ Please sign in to view orders.");
		openAuth("login");
		return;
	}

	ptOverlay.classList.remove("in", "out");
	void ptOverlay.offsetWidth;
	ptOverlay.classList.add("in");

	setTimeout(() => {
		if (current) current.classList.remove("active");
		target.classList.add("active");
		window.scrollTo({ top: 0 });
		document
			.querySelectorAll(".nl")
			.forEach((a) => a.classList.toggle("active", a.dataset.page === page));
		ptOverlay.classList.remove("in");
		void ptOverlay.offsetWidth;
		ptOverlay.classList.add("out");
		observeReveals();
		closeHamburger();
		closeAccountDropdown();
	}, 220);
}

document.addEventListener("click", (e) => {
	const el = e.target.closest("[data-page]");
	if (!el) return;
	if (el.closest(".admin-nav") || el.dataset.tab) return;
	navigate(el.dataset.page);
});

document.querySelectorAll(".an-item[data-tab]").forEach((btn) => {
	btn.addEventListener("click", () => {
		document
			.querySelectorAll(".an-item")
			.forEach((b) => b.classList.remove("active"));
		btn.classList.add("active");
		document
			.querySelectorAll(".admin-tab")
			.forEach((t) => t.classList.remove("active"));
		document.getElementById("tab-" + btn.dataset.tab)?.classList.add("active");
	});
});
document
	.querySelectorAll(".an-item[data-page]")
	.forEach((btn) =>
		btn.addEventListener("click", () => navigate(btn.dataset.page)),
	);
document
	.querySelectorAll(".footer-col a[data-page]")
	.forEach((a) => a.addEventListener("click", () => navigate(a.dataset.page)));

window.addEventListener(
	"scroll",
	() => {
		document
			.getElementById("navbar")
			.classList.toggle("scrolled", window.scrollY > 20);
	},
	{ passive: true },
);

const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
function closeHamburger() {
	hamburger.classList.remove("open");
	navLinks.classList.remove("mopen");
}
hamburger.addEventListener("click", () => {
	hamburger.classList.toggle("open");
	navLinks.classList.toggle("mopen");
});

let ro;
function observeReveals() {
	if (ro) ro.disconnect();
	ro = new IntersectionObserver(
		(entries) => {
			entries.forEach((e) => {
				if (e.isIntersecting) {
					e.target.classList.add("in");
					ro.unobserve(e.target);
				}
			});
		},
		{ threshold: 0.08, rootMargin: "0px 0px -30px 0px" },
	);
	document
		.querySelectorAll(".page.active .reveal")
		.forEach((el) => ro.observe(el));
}
window.addEventListener("load", observeReveals);

const searchToggle = document.getElementById("searchToggle");
const searchBarWrap = document.getElementById("searchBarWrap");
const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");
const searchCloseBtn = document.getElementById("searchCloseBtn");

searchToggle.addEventListener("click", () => {
	searchBarWrap.classList.toggle("open");
	if (searchBarWrap.classList.contains("open"))
		setTimeout(() => searchInput.focus(), 200);
	else {
		searchInput.value = "";
		searchResults.innerHTML = "";
	}
});
searchCloseBtn.addEventListener("click", () => {
	searchBarWrap.classList.remove("open");
	searchInput.value = "";
	searchResults.innerHTML = "";
});

searchInput.addEventListener("input", () => {
	const q = searchInput.value.trim().toLowerCase();
	if (!q) {
		searchResults.innerHTML = "";
		return;
	}
	const hits = PRODUCTS.filter(
		(p) =>
			p.name.toLowerCase().includes(q) ||
			p.brand.toLowerCase().includes(q) ||
			p.cat.toLowerCase().includes(q),
	).slice(0, 5);
	searchResults.innerHTML = hits.length
		? hits
				.map(
					(p) =>
						`<div class="sri" data-id="${p.id}"><span>${p.brand}: ${p.name}</span><span class="sri-price">₱${p.price.toLocaleString()}</span></div>`,
				)
				.join("")
		: '<div class="sri" style="pointer-events:none;color:var(--grey-3)">No drops found</div>';
});
searchResults.addEventListener("click", (e) => {
	const item = e.target.closest("[data-id]");
	if (!item) return;
	searchBarWrap.classList.remove("open");
	searchInput.value = "";
	searchResults.innerHTML = "";
	navigate("products");
	setTimeout(() => openModal(+item.dataset.id), 350);
});

const accountToggle = document.getElementById("accountToggle");
const accountDropdown = document.getElementById("accountDropdown");
function closeAccountDropdown() {
	accountDropdown.classList.remove("open");
}
accountToggle.addEventListener("click", (e) => {
	e.stopPropagation();
	accountDropdown.classList.toggle("open");
});
document.addEventListener("click", (e) => {
	if (!accountDropdown.contains(e.target) && e.target !== accountToggle)
		closeAccountDropdown();
});

document.getElementById("showLoginBtn").addEventListener("click", () => {
	closeAccountDropdown();
	openAuth("login");
});
document.getElementById("showRegisterBtn").addEventListener("click", () => {
	closeAccountDropdown();
	openAuth("register");
});
document.getElementById("goDashBtn").addEventListener("click", () => {
	closeAccountDropdown();
	navigate("admin");
});
document.getElementById("goOrdersBtn").addEventListener("click", () => {
	closeAccountDropdown();
	navigate("orders");
	renderOrders();
});
document.getElementById("logoutBtn").addEventListener("click", logout);
document.getElementById("adminLogoutBtn").addEventListener("click", () => {
	logout();
	navigate("home");
});

const authOverlay = document.getElementById("authOverlay");
const loginPanel = document.getElementById("loginPanel");
const registerPanel = document.getElementById("registerPanel");

function openAuth(panel = "login") {
	loginPanel.style.display = panel === "login" ? "block" : "none";
	registerPanel.style.display = panel === "register" ? "block" : "none";
	authOverlay.classList.add("open");
	document.body.style.overflow = "hidden";
}
function closeAuth() {
	authOverlay.classList.remove("open");
	document.body.style.overflow = "";
}
document.getElementById("authClose").addEventListener("click", closeAuth);
authOverlay.addEventListener("click", (e) => {
	if (e.target === authOverlay) closeAuth();
});
document.getElementById("toRegister").addEventListener("click", () => {
	loginPanel.style.display = "none";
	registerPanel.style.display = "block";
});
document.getElementById("toLogin").addEventListener("click", () => {
	registerPanel.style.display = "none";
	loginPanel.style.display = "block";
});

document.getElementById("loginBtn").addEventListener("click", () => {
	const email = document.getElementById("loginEmail").value.trim();
	const pass = document.getElementById("loginPass").value;
	const user = USERS.find((u) => u.email === email && u.password === pass);
	if (!user) {
		showToast("⚠ Invalid email or password.");
		return;
	}
	currentUser = user;
	updateAccountUI();
	closeAuth();
	showToast(`⚡ Welcome back, ${user.name.split(" ")[0]}!`);
});

document.getElementById("registerBtn").addEventListener("click", () => {
	const fname = document.getElementById("regFname").value.trim();
	const lname = document.getElementById("regLname").value.trim();
	const email = document.getElementById("regEmail").value.trim();
	const pass = document.getElementById("regPass").value;
	if (!fname || !lname || !email || !pass) {
		showToast("⚠ Fill in all fields.");
		return;
	}
	if (pass.length < 6) {
		showToast("⚠ Password needs at least 6 characters.");
		return;
	}
	if (USERS.find((u) => u.email === email)) {
		showToast("⚠ Email already registered.");
		return;
	}
	const newUser = {
		email,
		password: pass,
		name: `${fname} ${lname}`,
		firstName: fname,
		lastName: lname,
		role: "user",
		phone: "",
		address: "",
		zip: "",
		orders: [],
	};
	USERS.push(newUser);
	currentUser = newUser;
	updateAccountUI();
	closeAuth();
	showToast(`⚡ Welcome to the crew, ${fname}!`);
});

function logout() {
	currentUser = null;
	updateAccountUI();
	showToast("Signed out.");

	navigate("home");

	closeAuth();
	closeDrawer();
	closeAccountDropdown();

	const searchBarWrap = document.getElementById("searchBarWrap");
	if (searchBarWrap && searchBarWrap.classList.contains("open")) {
		searchBarWrap.classList.remove("open");
	}

	const searchInput = document.getElementById("searchInput");
	if (searchInput) {
		searchInput.value = "";
	}

	const activeFilter = document.querySelector(".fp.active");
	if (activeFilter && activeFilter.dataset.cat !== "all") {
		const allFilter = document.querySelector('.fp[data-cat="all"]');
		if (allFilter) {
			allFilter.classList.add("active");
			if (activeFilter) activeFilter.classList.remove("active");
			renderProducts("all");
		}
	}
}

function updateAccountUI() {
	const out = document.getElementById("aOut"),
		inn = document.getElementById("aIn");
	if (currentUser) {
		out.style.display = "none";
		inn.style.display = "block";
		document.getElementById("adAv").textContent = currentUser.name
			.charAt(0)
			.toUpperCase();
		document.getElementById("adName").textContent = currentUser.name;
		document.getElementById("adRole").textContent =
			currentUser.role === "admin" ? "⚡ Admin" : "Member";
		document.getElementById("goDashBtn").style.display =
			currentUser.role === "admin" ? "flex" : "none";
	} else {
		out.style.display = "block";
		inn.style.display = "none";
	}
}

function buildCard(p, delay = 0) {
	const hasImg = typeof p.image !== "undefined";
	const brandBg = p.brand === "Kandado" ? "#1a1a1a" : p.bg;

	const media = hasImg
		? `<img src="${p.image}" alt="${p.name}" loading="lazy"/>`
		: `<div class="pc-placeholder" style="background:${brandBg}">
        <span>${p.emoji}</span>
        <small>images/products/${p.sku.toLowerCase()}.jpg</small>
       </div>`;

	const badge = p.badge
		? `<span class="pc-pill ${p.badge === "limited" ? "limited" : "new"}">${p.badge === "limited" ? "Limited" : "New"}</span>`
		: "";
	const brandTag = `<span class="pc-brand-tag">${p.brand.toUpperCase()}</span>`;

	const card = document.createElement("div");
	card.className = "product-card";
	card.style.animationDelay = delay + "ms";
	card.innerHTML = `
    <div class="pc-media">${badge}${brandTag}${media}</div>
    <div class="pc-body">
      <div class="pc-brand">${p.brand} · ${p.color}</div>
      <div class="pc-name">${p.name}</div>
      <div class="pc-desc">${p.desc.substring(0, 80)}…</div>
      <div class="pc-footer">
        <div class="pc-price">₱${p.price.toLocaleString()}${p.oldPrice ? `<span class="old"> ₱${p.oldPrice.toLocaleString()}</span>` : ""}</div>
        <button class="pc-cart" data-cid="${p.id}" title="Add to cart">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
            <line x1="3" y1="6" x2="21" y2="6"/>
            <path d="M16 10a4 4 0 0 1-8 0"/>
          </svg>
        </button>
      </div>
    </div>`;
	card.addEventListener("click", (e) => {
		if (e.target.closest("[data-cid]")) {
			e.stopPropagation();
			openModal(p.id);
		} else openModal(p.id);
	});
	return card;
}

function renderGrid(list, el) {
	el.innerHTML = "";
	if (!list.length) {
		el.innerHTML =
			'<p style="color:var(--grey-3);font-size:.87rem;padding:2rem 0;grid-column:1/-1">No drops found.</p>';
		return;
	}
	list.forEach((p, i) => el.appendChild(buildCard(p, i * 50)));
}

function renderFeatured() {
	const g = document.getElementById("featuredGrid");
	if (g)
		renderGrid(
			PRODUCTS.filter((p) => p.featured),
			g,
		);
}

function renderProducts(cat = "all") {
	const g = document.getElementById("productsGrid");
	if (!g) return;
	const list =
		cat === "all"
			? PRODUCTS
			: cat === "donjuan"
				? PRODUCTS.filter((p) => p.sub === "donjuan")
				: cat === "kandado"
					? PRODUCTS.filter((p) => p.sub === "kandado")
					: PRODUCTS.filter((p) => p.cat === cat);
	renderGrid(list, g);
}

document.getElementById("filterRow")?.addEventListener("click", (e) => {
	const btn = e.target.closest(".fp");
	if (!btn) return;
	document.querySelectorAll(".fp").forEach((b) => b.classList.remove("active"));
	btn.classList.add("active");
	renderProducts(btn.dataset.cat);
});

const STOCKS = [65, 42, 55, 18, 12, 38];
const SSTATS = ["in", "in", "in", "low", "low", "in"];
const SLABELS = [
	"In Stock",
	"In Stock",
	"In Stock",
	"Low Stock",
	"Low Stock",
	"In Stock",
];

function renderInventory(bodyId) {
	const b = document.getElementById(bodyId);
	if (!b) return;
	b.innerHTML = PRODUCTS.map(
		(p, i) => `
     <tr>
       <td>${p.name}</td>
       <td><code>${p.sku}</code></td>
       <td>${p.brand}</td>
      ${bodyId === "adminInvBody" ? `<td>₱${p.price.toLocaleString()}</td>` : ""}
       <td>${STOCKS[i]}</td>
       <td><span class="sp-${SSTATS[i]}">${SLABELS[i]}</span></td>
     </tr>`,
	).join("");
}

function renderReviews() {
	const el = document.getElementById("reviewList");
	if (!el) return;
	el.innerHTML = reviews
		.map(
			(r) => `
    <div class="rev-item">
      <div class="rev-header">
        <div class="rev-reviewer">
          <div class="rev-av">${r.name.charAt(0)}</div>
          <div><div class="rev-name">${r.name}</div><div class="rev-stars">${"★".repeat(r.stars)}${"☆".repeat(5 - r.stars)}</div></div>
        </div>
        <div class="rev-date">${r.date}</div>
      </div>
      <div class="rev-text">${r.text}</div>
    </div>`,
		)
		.join("");
}

const starRow = document.getElementById("starRow");
if (starRow) {
	starRow.querySelectorAll("span").forEach((s) => {
		s.addEventListener("click", () => {
			revRating = +s.dataset.v;
			starRow
				.querySelectorAll("span")
				.forEach((x, i) => x.classList.toggle("lit", i < revRating));
		});
		s.addEventListener("mouseenter", () =>
			starRow
				.querySelectorAll("span")
				.forEach((x, i) => x.classList.toggle("lit", i < +s.dataset.v)),
		);
		s.addEventListener("mouseleave", () =>
			starRow
				.querySelectorAll("span")
				.forEach((x, i) => x.classList.toggle("lit", i < revRating)),
		);
	});
}
document.getElementById("submitRevBtn")?.addEventListener("click", () => {
	const name = document.getElementById("revName")?.value.trim();
	const text = document.getElementById("revText")?.value.trim();
	if (!name || !text || !revRating) {
		showToast("⚠ Fill in name, review, and rating.");
		return;
	}
	reviews.unshift({
		name,
		stars: revRating,
		text: `"${text}"`,
		date: "Just now",
	});
	document.getElementById("revName").value = "";
	document.getElementById("revText").value = "";
	revRating = 0;
	starRow?.querySelectorAll("span").forEach((s) => s.classList.remove("lit"));
	renderReviews();
	showToast("⚡ Review dropped — thanks!");
});

const productOverlay = document.getElementById("productOverlay");

function openModal(id) {
	const p = PRODUCTS.find((x) => x.id === id);
	if (!p) return;
	modalProd = p;
	modalQty = 1;
	modalSize = "";

	const hasImg = typeof p.image !== "undefined";
	document.getElementById("pmMedia").innerHTML = hasImg
		? `<img src="${p.image}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover"/>`
		: `<div class="pm-placeholder" style="background:${p.brand === "Kandado" ? "#1a1a1a" : p.bg}"><span>${p.emoji}</span><small>images/products/${p.sku.toLowerCase()}.jpg</small></div>`;

	document.getElementById("pmBrand").textContent = `${p.brand} · ${p.color}`;
	document.getElementById("pmTitle").textContent = p.name;
	document.getElementById("pmPrice").textContent =
		"₱" + p.price.toLocaleString();
	document.getElementById("pmDesc").textContent = p.desc;
	document.getElementById("pmNum").textContent = "1";

	const sizesEl = document.getElementById("pmSizes");
	sizesEl.innerHTML = p.sizes
		.map(
			(sz) =>
				`<button class="pm-size-btn${sz === "One Size" ? " active" : ""}" data-size="${sz}">${sz}</button>`,
		)
		.join("");
	if (p.sizes.includes("One Size")) modalSize = "One Size";
	sizesEl.querySelectorAll(".pm-size-btn").forEach((btn) => {
		btn.addEventListener("click", () => {
			sizesEl
				.querySelectorAll(".pm-size-btn")
				.forEach((b) => b.classList.remove("active"));
			btn.classList.add("active");
			modalSize = btn.dataset.size;
		});
	});

	productOverlay.classList.add("open");
	document.body.style.overflow = "hidden";
}
function closeModal() {
	productOverlay.classList.remove("open");
	document.body.style.overflow = "";
}
productOverlay.addEventListener("click", (e) => {
	if (e.target === productOverlay) closeModal();
});
document
	.getElementById("productModalClose")
	.addEventListener("click", closeModal);
document.getElementById("pmMinus").addEventListener("click", () => {
	if (modalQty > 1) {
		modalQty--;
		document.getElementById("pmNum").textContent = modalQty;
	}
});
document.getElementById("pmPlus").addEventListener("click", () => {
	modalQty++;
	document.getElementById("pmNum").textContent = modalQty;
});
document.getElementById("pmAddBtn").addEventListener("click", () => {
	if (!modalProd) return;
	if (!modalSize) {
		showToast("⚠ Please select a size first.");
		return;
	}
	addToCart(modalProd.id, modalQty, modalSize);
	closeModal();
});

function addToCart(id, qty = 1, size = "M") {
	const p = PRODUCTS.find((x) => x.id === id);
	if (!p) return;

	const key = `${id}-${size}`;
	const ex = cart.find((x) => x.key === key);
	if (ex) ex.qty += qty;
	else cart.push({ ...p, qty, size, key });
	updateCartBadge();
	renderDrawer();
	showToast(`⚡ ${p.name} (${size}) added!`);
}

function updateCartBadge() {
	const total = cart.reduce((s, i) => s + i.qty, 0);
	const badge = document.getElementById("cartBadge");
	badge.textContent = total;
	badge.classList.add("bump");
	setTimeout(() => badge.classList.remove("bump"), 300);
}

function renderDrawer() {
	const el = document.getElementById("drawerItems");
	if (!cart.length) {
		el.innerHTML = `<div class="drawer-empty"><svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" opacity=".3"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg><p>Your cart is empty.<br>Go cop something.</p></div>`;
		document.getElementById("drawerTotal").textContent = "₱0";
		return;
	}
	el.innerHTML = cart
		.map(
			(item) => `
    <div class="drawer-item">
      <div class="di-media" style="background:${item.brand === "Kandado" ? "#1a1a1a" : item.bg}">${typeof item.image !== "undefined" ? `<img src="${item.image}" alt="${item.name}">` : item.emoji}</div>
      <div class="di-info">
        <div class="di-name">${item.name}</div>
        <div class="di-size">${item.brand} · Size: ${item.size}</div>
        <div class="di-price">₱${(item.price * item.qty).toLocaleString()}</div>
        <div class="di-controls">
          <button class="di-qbtn" onclick="chQty('${item.key}',-1)">−</button>
          <span class="di-qnum">${item.qty}</span>
          <button class="di-qbtn" onclick="chQty('${item.key}',1)">+</button>
        </div>
      </div>
      <button class="di-rm" onclick="rmCart('${item.key}')" title="Remove">✕</button>
    </div>`,
		)
		.join("");
	document.getElementById("drawerTotal").textContent =
		"₱" + cart.reduce((s, i) => s + i.price * i.qty, 0).toLocaleString();
}

window.chQty = (key, d) => {
	const it = cart.find((x) => x.key === key);
	if (!it) return;
	it.qty += d;
	if (it.qty <= 0) cart = cart.filter((x) => x.key !== key);
	updateCartBadge();
	renderDrawer();
};
window.rmCart = (key) => {
	cart = cart.filter((x) => x.key !== key);
	updateCartBadge();
	renderDrawer();
};

const drawerBg = document.getElementById("drawerBg");
const cartDrawer = document.getElementById("cartDrawer");
function openDrawer() {
	cartDrawer.classList.add("open");
	drawerBg.classList.add("open");
	document.body.style.overflow = "hidden";
}
function closeDrawer() {
	cartDrawer.classList.remove("open");
	drawerBg.classList.remove("open");
	document.body.style.overflow = "";
}
document.getElementById("cartToggleBtn").addEventListener("click", openDrawer);
document.getElementById("drawerClose").addEventListener("click", closeDrawer);
drawerBg.addEventListener("click", closeDrawer);

const checkoutOverlay = document.getElementById("checkoutOverlay");

document.getElementById("checkoutOpenBtn").addEventListener("click", () => {
	if (!cart.length) {
		showToast("⚠ Your cart is empty.");
		return;
	}

	if (!currentUser) {
		showToast("⚠ Please log in or register first to checkout.");
		closeDrawer();
		openAuth("login");
		return;
	}

	closeDrawer();

	if (currentUser) {
		document.getElementById("coFname").value = currentUser.firstName || "";
		document.getElementById("coLname").value = currentUser.lastName || "";
		document.getElementById("coEmail").value = currentUser.email || "";
		if (currentUser.phone)
			document.getElementById("coPhone").value = currentUser.phone;
		if (currentUser.address)
			document.getElementById("coAddr").value = currentUser.address;
		if (currentUser.zip)
			document.getElementById("coZip").value = currentUser.zip;
	}

	const items = document.getElementById("coItems");
	const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
	items.innerHTML = cart
		.map(
			(i) => `
    <div class="co-item">
      <span>${i.name} (${i.size}) × ${i.qty}</span>
      <span>₱${(i.price * i.qty).toLocaleString()}</span>
    </div>`,
		)
		.join("");
	document.getElementById("coTotal").textContent = "₱" + total.toLocaleString();

	clearValidationErrors();
	checkoutOverlay.classList.add("open");
	document.body.style.overflow = "hidden";
});

function closeCheckout() {
	checkoutOverlay.classList.remove("open");
	document.body.style.overflow = "";
}
document
	.getElementById("checkoutClose")
	.addEventListener("click", closeCheckout);
checkoutOverlay.addEventListener("click", (e) => {
	if (e.target === checkoutOverlay) closeCheckout();
});

document.querySelectorAll(".pay-opt").forEach((opt) => {
	opt.addEventListener("click", () => {
		document
			.querySelectorAll(".pay-opt")
			.forEach((o) => o.classList.remove("active"));
		opt.classList.add("active");
	});
});

function setError(inputId, errId, message) {
	const input = document.getElementById(inputId);
	const err = document.getElementById(errId);
	if (input) input.classList.add("error");
	if (err) err.textContent = message;
}
function clearError(inputId, errId) {
	const input = document.getElementById(inputId);
	const err = document.getElementById(errId);
	if (input) input.classList.remove("error");
	if (err) err.textContent = "";
}
function clearValidationErrors() {
	[
		["coFname", "errFname"],
		["coLname", "errLname"],
		["coEmail", "errEmail"],
		["coPhone", "errPhone"],
		["coAddr", "errAddr"],
		["coZip", "errZip"],
	].forEach(([inp, err]) => clearError(inp, err));
}

function isValidEmail(email) {
	return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
function isValidPhone(phone) {
	const cleaned = phone.replace(/[\s\-\(\)]/g, "");
	return /^(\+63|0)?9\d{9}$/.test(cleaned);
}
function isValidZip(zip) {
	return /^\d{4}$/.test(zip.trim());
}

document.getElementById("placeOrderBtn").addEventListener("click", () => {
	clearValidationErrors();

	const fname = document.getElementById("coFname").value.trim();
	const lname = document.getElementById("coLname").value.trim();
	const email = document.getElementById("coEmail").value.trim();
	const phone = document.getElementById("coPhone").value.trim();
	const addr = document.getElementById("coAddr").value.trim();
	const zip = document.getElementById("coZip").value.trim();

	let hasError = false;

	if (!fname) {
		setError("coFname", "errFname", "First name is required.");
		hasError = true;
	} else if (fname.length < 2) {
		setError("coFname", "errFname", "Enter a valid first name.");
		hasError = true;
	}

	if (!lname) {
		setError("coLname", "errLname", "Last name is required.");
		hasError = true;
	} else if (lname.length < 2) {
		setError("coLname", "errLname", "Enter a valid last name.");
		hasError = true;
	}

	if (!email) {
		setError("coEmail", "errEmail", "Email address is required.");
		hasError = true;
	} else if (!isValidEmail(email)) {
		setError("coEmail", "errEmail", "Enter a valid email address.");
		hasError = true;
	}

	if (!phone) {
		setError("coPhone", "errPhone", "Phone number is required.");
		hasError = true;
	} else if (!isValidPhone(phone)) {
		setError(
			"coPhone",
			"errPhone",
			"Enter a valid PH phone number (e.g. 09171234567).",
		);
		hasError = true;
	}

	if (!addr) {
		setError("coAddr", "errAddr", "Complete address is required.");
		hasError = true;
	} else if (addr.length < 10) {
		setError(
			"coAddr",
			"errAddr",
			"Please enter your full address (street, barangay, city).",
		);
		hasError = true;
	}

	if (!zip) {
		setError("coZip", "errZip", "Zip code is required.");
		hasError = true;
	} else if (!isValidZip(zip)) {
		setError("coZip", "errZip", "Enter a valid 4-digit zip code.");
		hasError = true;
	}

	if (hasError) {
		showToast("⚠ Please fill in all required fields correctly.");
		const firstErr = document.querySelector(".field-err:not(:empty)");
		if (firstErr)
			firstErr.scrollIntoView({ behavior: "smooth", block: "center" });
		return;
	}

	const orderId = "DJ-" + Date.now().toString().slice(-8);
	const orderDate = new Date().toLocaleDateString("en-PH", {
		month: "short",
		day: "numeric",
		year: "numeric",
	});

	const orderItems = cart.map((item) => ({
		name: item.name,
		qty: item.qty,
		price: item.price,
		size: item.size,
		brand: item.brand,
	}));

	const totalAmount = cart.reduce((s, i) => s + i.price * i.qty, 0);

	const newOrder = {
		id: orderId,
		date: orderDate,
		items: orderItems,
		total: totalAmount,
		status: "Processing",
		step: 2,
		eta: getETA(),
		customer: `${fname} ${lname}`,
		email: email,
		phone: phone,
		address: addr,
		zip: zip,
	};

	ORDERS_DATA.unshift({
		id: orderId,
		status: "Processing",
		eta: newOrder.eta,
		step: 2,
		customer: newOrder.customer,
		items: orderItems,
		total: totalAmount,
	});

	if (currentUser) {
		currentUser.orders.unshift({
			id: orderId,
			date: orderDate,
			items: orderItems,
			total: totalAmount,
			status: "Processing",
			step: 2,
			eta: newOrder.eta,
		});

		currentUser.firstName = fname;
		currentUser.lastName = lname;
		currentUser.email = email;
		currentUser.phone = phone;
		currentUser.address = addr;
		currentUser.zip = zip;
		currentUser.name = `${fname} ${lname}`;
	}

	updateAdminOrdersTable();

	cart = [];
	updateCartBadge();
	renderDrawer();
	closeCheckout();

	showToast(`🔒 Order ${orderId} placed! Track it in My Orders.`);

	if (currentUser) {
		renderOrders();
	}
});

function getETA() {
	const date = new Date();
	date.setDate(date.getDate() + 5);
	return date.toLocaleDateString("en-PH", {
		month: "long",
		day: "numeric",
		year: "numeric",
	});
}

function updateAdminOrdersTable() {
	const tbody = document.getElementById("adminOrdersTable");
	if (!tbody) return;

	tbody.innerHTML = ORDERS_DATA.slice(0, 10)
		.map(
			(order) => `
		<tr>
			<td>${order.id}</td>
			<td>${order.customer}</td>
			<td>${order.items.map((i) => `${i.name} (${i.qty})`).join(", ")}</td>
			<td>₱${order.total.toLocaleString()}</td>
			<td>${order.date || "Just now"}</td>
			<td><span class="pill ${order.status === "Delivered" ? "green" : order.status === "Shipped" ? "yellow" : "blue"}">${order.status}</span></td>
			<td><span class="ts-link" onclick="trackFromAdmin('${order.id}')">Track →</span></td>
		</tr>
	`,
		)
		.join("");

	if (ORDERS_DATA.length === 0) {
		tbody.innerHTML =
			'<tr><td colspan="7" style="text-align:center;color:var(--grey-3);padding:2rem">No orders yet.</td></tr>';
	}
}

function addAdminOrdersTable() {
	const tabOrders = document.getElementById("tab-orders");
	if (tabOrders && !document.getElementById("adminOrdersTable")) {
		const existingTable = tabOrders.querySelector(".table-wrap");
		if (existingTable) {
			const tableHtml = `
				<div class="admin-card-hd" style="margin-top: 1.5rem;"><h3>All Customer Orders</h3></div>
				<div class="table-wrap">
					<table class="data-table">
						<thead>
							<tr>
								<th>Order #</th>
								<th>Customer</th>
								<th>Items</th>
								<th>Total</th>
								<th>Date</th>
								<th>Status</th>
								<th>Action</th>
							</tr>
						</thead>
						<tbody id="adminOrdersTable"></tbody>
					</table>
				</div>
			`;
			existingTable.insertAdjacentHTML("afterend", tableHtml);
			updateAdminOrdersTable();
		}
	}
}

window.trackFromAdmin = (orderId) => {
	closeCheckout();
	navigate("track");
	setTimeout(() => {
		document.getElementById("trackInput").value = orderId;
		trackOrder();
	}, 100);
};

["coFname", "coLname", "coEmail", "coPhone", "coAddr", "coZip"].forEach(
	(id, i) => {
		const errIds = [
			"errFname",
			"errLname",
			"errEmail",
			"errPhone",
			"errAddr",
			"errZip",
		];
		document
			.getElementById(id)
			?.addEventListener("input", () => clearError(id, errIds[i]));
	},
);

window.setTrack = (val) => {
	document.getElementById("trackInput").value = val;
	trackOrder();
};
document.getElementById("trackBtn").addEventListener("click", trackOrder);
document.getElementById("trackInput").addEventListener("keydown", (e) => {
	if (e.key === "Enter") trackOrder();
});

function trackOrder() {
	const val = document.getElementById("trackInput").value.trim().toUpperCase();
	const order = ORDERS_DATA.find((o) => o.id === val);
	if (!order) {
		showToast("⚠ Order not found. Try DJ-20240001");
		return;
	}
	document.getElementById("trNum").textContent = val;
	document.getElementById("trEta").textContent = order.eta;
	document.getElementById("trStatus").textContent = order.status;
	for (let i = 1; i <= 4; i++)
		document
			.getElementById("tst" + i)
			?.classList.toggle("done", i <= order.step);
	const fills = { 1: "0%", 2: "33%", 3: "66%", 4: "100%" };
	const fill = document.getElementById("tpFill");
	if (fill) {
		fill.style.width = "0%";
		setTimeout(() => (fill.style.width = fills[order.step] || "0%"), 100);
	}
	document.getElementById("trackResult").classList.add("show");
}

function renderOrders() {
	const tbody = document.getElementById("ordersBody");
	const noOrdersMsg = document.getElementById("noOrdersMsg");
	const ordersTable = document.getElementById("ordersTable");

	if (!tbody) return;

	const orders = currentUser?.orders || [];

	if (orders.length === 0) {
		if (noOrdersMsg) noOrdersMsg.style.display = "block";
		if (ordersTable) ordersTable.style.display = "none";
		return;
	}

	if (noOrdersMsg) noOrdersMsg.style.display = "none";
	if (ordersTable) ordersTable.style.display = "block";

	tbody.innerHTML = orders
		.map(
			(o) => `
         <tr>
           <td><strong>${o.id}</strong></td>
           <td>${o.date}</td>
           <td>${o.items.map((i) => `${i.name} (${i.qty})`).join(", ")}</td>
           <td>₱${o.total.toLocaleString()}</td>
           <td><span class="pill ${o.status === "Delivered" ? "green" : o.status === "Shipped" ? "yellow" : "blue"}">${o.status}</span></td>
           <td><span class="ts-link" onclick="trackFromOrder('${o.id}')" style="font-size:.8rem;cursor:pointer">Track →</span></td>
         </tr>`,
		)
		.join("");
}

window.trackFromOrder = (orderId) => {
	navigate("track");
	setTimeout(() => {
		document.getElementById("trackInput").value = orderId;
		trackOrder();
	}, 100);
};

document.getElementById("contactSubmitBtn")?.addEventListener("click", () => {
	const fields = ["cfFname", "cfLname", "cfEmail", "cfMsg"];
	if (fields.some((f) => !document.getElementById(f)?.value.trim())) {
		showToast("⚠ Fill in all fields.");
		return;
	}
	const s = document.getElementById("contactSuccess");
	if (s) {
		s.style.display = "block";
		setTimeout(() => (s.style.display = "none"), 5000);
	}
	fields.forEach((f) => {
		const el = document.getElementById(f);
		if (el) el.value = "";
	});
	showToast("⚡ Message sent! We'll get back to you.");
});

function renderSalesChart() {
	const months = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
	const values = [
		8200, 11400, 9800, 14200, 12600, 17800, 15400, 21000, 18600, 26400, 30180,
		38420,
	];
	const maxVal = Math.max(...values);
	const barsEl = document.getElementById("scBars");
	const labsEl = document.getElementById("scLabels");
	if (!barsEl) return;
	barsEl.innerHTML = values
		.map(
			(v, i) => `
    <div class="sc-bar${i === 11 ? " highlight" : ""}" style="height:${Math.round((v / maxVal) * 100)}%;background:${i === 11 ? "var(--lime)" : "var(--dark-4)"}">
      <div class="sc-bar-tip">₱${(v / 1000).toFixed(0)}K</div>
    </div>`,
		)
		.join("");
	labsEl.innerHTML = months.map((m) => `<span>${m}</span>`).join("");
}

function setAdminDate() {
	const el = document.getElementById("adminDate");
	if (el)
		el.textContent = new Date().toLocaleDateString("en-PH", {
			weekday: "long",
			year: "numeric",
			month: "long",
			day: "numeric",
		});
}

function showToast(msg) {
	const wrap = document.getElementById("toastWrap");
	const t = document.createElement("div");
	t.className = "toast";
	t.textContent = msg;
	wrap.appendChild(t);
	setTimeout(() => {
		t.classList.add("out");
		setTimeout(() => t.remove(), 300);
	}, 3500);
}

document.addEventListener("DOMContentLoaded", () => {
	renderFeatured();
	renderProducts("all");
	renderInventory("inventoryBody");
	renderInventory("adminInvBody");
	renderReviews();
	renderSalesChart();
	setAdminDate();
	observeReveals();
	addAdminOrdersTable();
});
