/**
 * Feature cards ("bento") and the 4th stat for each module page.
 * Graphics use plain labels only: no sample names, products or prices.
 */

export interface Tile {
  ic: string;
  name: string;
  tier: "Free" | "Pro";
  text: string;
  vis: string;
  w2?: boolean;
}
export interface Bento {
  stat: [big: string, small: string];
  tiles: Tile[];
}

/* ---- graphic building blocks ---- */
const panel = (title: string, ic: string, inner: string, meta = "", cls = "") =>
  `<div class="qb-panel ${cls}"><div class="qb-ph">{i:${ic}} ${title}${meta ? `<em>${meta}</em>` : ""}</div>${inner}</div>`;
const row = (ic: string, label: string, right = "") => `<div class="qb-row"><i class="qb-sq">{i:${ic}}</i><span class="qb-rn">${label}</span>${right}</div>`;
const pill = (t: string, c: string) => `<span class="pill ${c}">${t}</span>`;
const tg = (on: boolean) => `<span class="qb-tg${on ? " on" : ""}"><i></i></span>`;
const btn = (ic: string, t: string, off = false) => `<span class="qb-b${off ? " off" : ""}">{i:${ic}} ${t}</span>`;
const chips = (xs: string[]) => `<div class="qb-chips">${xs.map((x) => `<span>${x}</span>`).join("")}</div>`;
const sk = (w: number) => `<i class="sk w${w}"></i>`;
const qty = `<span class="qb-qty">{i:minus}<b>Qty</b>{i:plus}</span>`;
const prod = (inner: string, img = "Product image") =>
  `<div class="qb-prod"><div class="qb-img">{i:box}<small>${img}</small></div><div class="qb-pi"><b class="qb-pt">Product name</b>${inner}</div></div>`;
const seg = (xs: string[], on = 0) => `<div class="qb-seg">${xs.map((x, k) => `<span${k === on ? ' class="on"' : ""}>${x}</span>`).join("")}</div>`;
const lbl = (t: string) => `<div class="qb-lbl">${t}</div>`;
const fld = (t: string) => `<div class="qb-in">${t}</div>`;

/* ---- module cards ---- */
export const BENTO: Record<string, Bento> = {
  enquiry: {
    stat: ["1 inbox", "for every question"],
    tiles: [
      { w2: true, ic: "msg", name: "Enquiry button", tier: "Free", text: "Add a Send Enquiry button to product pages. Show the form as a popup or right on the page.",
        vis: prod(`<span class="qb-hid">{i:lock} Price hidden or shown</span><div class="qb-swap">${btn("cart", "Add to cart")}<span class="qb-plus">+</span>${btn("msg", "Send Enquiry")}</div>${chips(["Popup form", "Inline form"])}`) },
      { ic: "link", name: "Product link in emails", tier: "Free", text: "Every enquiry email links straight to the product it is about.",
        vis: panel("New enquiry", "mail", row("user", "From the customer") + row("link", "Product page", pill("Linked", "blue")) + row("msg", "Their question")) },
      { ic: "edit", name: "Drag-and-drop form builder", tier: "Pro", text: "Add text, dropdown, checkbox, date and file fields. Make each one required or optional.",
        vis: panel("Enquiry form", "edit", [["type", "Text"], ["list", "Dropdown"], ["checkbox", "Checkbox"], ["calendar", "Date"], ["upload", "File upload"]].map(([i, t], k) => `<div class="qb-row"><i class="qb-sq">{i:grip}</i><span class="qb-rn">{i:${i}} ${t}</span>${pill(k % 2 ? "Optional" : "Required", k % 2 ? "gray" : "blue")}</div>`).join(""), "Drag to reorder") },
      { w2: true, ic: "cart", name: "Enquiry cart for many products", tier: "Pro", text: "Buyers collect several products in an enquiry cart and send one request for all of them.",
        vis: panel("Enquiry cart", "cart", [1, 2, 3].map((n) => row("box", `Product ${n}`, qty)).join("") + `<div class="qb-conv">{i:list}<span>Several products</span>{i:arrow}{i:msg}<span>One enquiry</span></div>`, "3 products", "qb-wide") },
      { ic: "upload", name: "File attachments", tier: "Pro", text: "Customers attach specs, artwork or documents to their enquiry.",
        vis: `<div class="qb-panel"><div class="qb-drop">{i:upload}<b>Attach files</b><small>Specs, artwork or documents</small></div>${chips(["PDF", "Image", "Document"])}</div>` },
      { ic: "shield", name: "Spam protection and roles", tier: "Pro", text: "Protect forms with CAPTCHA and choose which user roles can send enquiries.",
        vis: panel("Who can enquire", "shield", row("shield", "CAPTCHA", tg(true)) + row("user", "Guests", tg(true)) + row("truck", "Wholesale role", tg(true)) + row("users", "Other roles", tg(false))) },
      { ic: "box", name: "Out-of-stock enquiries", tier: "Pro", text: "Capture demand on sold-out items instead of losing the visit.",
        vis: `<div class="qb-panel"><div class="qb-oos"><span class="qb-sq">{i:box}</span><div><b>Product name</b>${pill("Out of stock", "bad")}</div></div>${btn("msg", "Ask when it's back")}</div>` },
    ],
  },
  "product-catalog": {
    stat: ["Per role", "price visibility"],
    tiles: [
      { w2: true, ic: "catalog", name: "Catalog mode", tier: "Free", text: "Hide Add to Cart across the store or on chosen products, and point shoppers to an enquiry or a quote.",
        vis: `<div class="qb-store">${[["msg", "Send Enquiry"], ["quote", "Add to Quote"], ["lock", "Price hidden"]].map(([i, t]) => `<div class="qb-mini"><div class="qb-img">{i:box}</div><b>Product</b>${btn("cart", "Add to cart", true)}${btn(i, t)}</div>`).join("")}</div>` },
      { ic: "lock", name: "Private store mode", tier: "Pro", text: "Hide prices and Add to Cart until shoppers log in. A members-only store in one setting.",
        vis: panel("Your store", "store", row("user", "Guest visitor", pill("Prices hidden", "gray")) + row("check", "Logged-in buyer", pill("Prices shown", "ok")) + `<div class="qb-conv">{i:lock}<span>Log in to see prices</span></div>`) },
      { ic: "eye", name: "Strategic price visibility", tier: "Pro", text: "Show or hide prices by user role, login status, product or category.",
        vis: panel("Show prices to", "eye", row("user", "Guests", tg(false)) + row("users", "Customers", tg(true)) + row("truck", "Wholesale role", tg(true)) + row("layers", "Chosen categories", tg(true))) },
      { w2: true, ic: "cart", name: "Add to Cart and Send Enquiry together", tier: "Pro", text: "Keep Add to Cart and show a Send Enquiry button next to it, store-wide or per product.",
        vis: prod(`<span class="qb-hid">{i:tag} Price shown</span><div class="qb-swap">${btn("cart", "Add to cart")}${btn("msg", "Send Enquiry")}</div>${chips(["Store-wide", "Per product"])}`) },
    ],
  },
  "exclusion-hub": {
    stat: ["1 place", "for every visibility rule"],
    tiles: [
      { w2: true, ic: "eyeoff", name: "Exclusion Hub", tier: "Pro", text: "One list decides which users, roles, products and categories skip catalog mode, enquiries, quotes or special prices.",
        vis: panel("Who sees what", "eyeoff", row("users", "A user role", pill("Allowed", "ok")) + row("user", "A single customer", pill("Excluded", "bad")) + row("box", "A product", pill("Excluded", "bad")) + row("layers", "A category", pill("Allowed", "ok")), "Rules apply everywhere", "qb-wide") },
      { ic: "eye", name: "Strategic price visibility", tier: "Pro", text: "Show or hide prices by user role, login status, product or category.",
        vis: panel("Show prices to", "eye", row("user", "Logged out", tg(false)) + row("check", "Logged in", tg(true)) + row("truck", "Wholesale role", tg(true))) },
      { ic: "lock", name: "Private store mode", tier: "Pro", text: "Hide prices and Add to Cart until shoppers log in.",
        vis: `<div class="qb-panel qb-lockp"><span class="qb-cal">{i:lock}</span><b>Members-only store</b><small>Prices and cart appear after login</small></div>` },
      { w2: true, ic: "users", name: "Product-specific management", tier: "Pro", text: "Set the button, the price and who can see it, product by product or customer by customer.",
        vis: panel("Product settings", "box", `${lbl("Button on this product")}${seg(["Add to cart", "Enquiry", "Quote"], 1)}${lbl("Visible to")}${seg(["Everyone", "Chosen roles", "Chosen customers"], 2)}${lbl("Price")}${seg(["Regular", "Custom"], 1)}`, "", "qb-wide") },
    ],
  },
  wholesale: {
    stat: ["2 prices", "retail and wholesale, one store"],
    tiles: [
      { w2: true, ic: "user", name: "Wholesale role and prices", tier: "Pro", text: "A wholesale customer role with its own prices on simple and variable products. Retail shoppers still see retail.",
        vis: prod(`<div class="qb-pr"><span>{i:user} Retail shopper</span><b>Retail price</b></div><div class="qb-pr on"><span>{i:truck} Wholesale buyer</span><b>Wholesale price</b></div>${chips(["Simple products", "Variable products"])}`) },
      { ic: "eyeoff", name: "Show or hide retail prices", tier: "Pro", text: "Wholesale buyers see only their price, or both side by side.",
        vis: panel("Wholesale buyers see", "eye", row("tag", "Wholesale price", tg(true)) + row("tag", "Retail price", tg(false))) },
      { ic: "box", name: "Minimum quantities", tier: "Pro", text: "Require a minimum cart size, or a minimum for each product.",
        vis: panel("Minimum order", "cart", row("cart", "Whole cart", pill("Min. you set", "blue")) + row("box", "Product 1", pill("Min. you set", "blue")) + row("box", "Product 2", pill("No minimum", "gray"))) },
      { w2: true, ic: "list", name: "Wholesale order form", tier: "Pro", text: "A fast order page where bulk buyers add many products at once.",
        vis: `<div class="qb-panel qb-dash"><div class="qb-th3"><span>Product</span><span>Wholesale price</span><span>Qty</span></div>${[1, 2, 3, 4].map((n) => `<div class="qb-tr3"><span class="qb-rn"><i class="qb-sq">{i:box}</i>Product ${n}</span>${sk(40)}${qty}</div>`).join("")}<div class="qb-conv">{i:cart}<span>Add all to cart</span></div></div>` },
      { ic: "percent", name: "Coupon restriction", tier: "Pro", text: "Block WooCommerce coupons on wholesale orders, so discounts don't stack.",
        vis: `<div class="qb-panel">${lbl("Coupon code")}${fld("Enter coupon")}<div class="qb-note bad">{i:x} Coupons are off for wholesale orders</div></div>` },
      { ic: "eye", name: "Hide unpriced products", tier: "Pro", text: "Wholesale buyers only see products that have a wholesale price.",
        vis: `<div class="qb-store s3">${[1, 2, 3].map((n) => `<div class="qb-mini${n === 3 ? " dim" : ""}"><div class="qb-img">{i:${n === 3 ? "eyeoff" : "box"}}</div><b>${n === 3 ? "No wholesale price" : "Wholesale price set"}</b></div>`).join("")}</div>` },
      { ic: "globe", name: "Global wholesale pricing", tier: "Pro", text: "One rule sets wholesale prices across the whole store.",
        vis: panel("Store-wide rule", "globe", `${lbl("Wholesale price")}${seg(["% off retail", "Fixed amount off"])}${lbl("Applies to")}${seg(["All products"])}`) },
    ],
  },
  "enquiry-portal": {
    stat: ["Files", "shared inside the chat"],
    tiles: [
      { w2: true, ic: "inbox", name: "Every conversation in one inbox", tier: "Pro", text: "Reply to enquiries, pin what matters and see each conversation's status, without email threads.",
        vis: `<div class="qb-panel qb-inbox qb-wide"><div class="qb-il">${[["Unread", "warn"], ["Replied", "ok"], ["Pinned", "blue"]].map(([t, c], k) => `<div class="qb-tr${k === 0 ? " on" : ""}"><i class="qb-av">{i:user}</i><span class="qb-rn">Customer</span>${pill(t, c)}</div>`).join("")}</div><div class="qb-chat"><div class="qb-bub">{i:user} Customer's question</div><div class="qb-bub me">{i:store} Your reply</div><div class="qb-bub">{i:file} Attached file</div></div></div>` },
      { ic: "upload", name: "File attachments", tier: "Pro", text: "Customers and your team share specs, artwork and documents inside the conversation.",
        vis: `<div class="qb-panel"><div class="qb-drop">{i:upload}<b>Add a file</b><small>To this conversation</small></div>${chips(["PDF", "Image", "Document"])}</div>` },
      { ic: "mail", name: "Branded email template", tier: "Pro", text: "Brand and customize the emails sent for every enquiry.",
        vis: `<div class="qb-doc"><div class="qb-dtop"><span class="qb-logo">Your logo</span><span class="qb-sw"><i></i><i></i><i></i></span></div><b class="qb-dt">Enquiry received</b>${sk(80)}${sk(60)}${sk(40)}</div>` },
      { w2: true, ic: "list", name: "Many products, one enquiry", tier: "Pro", text: "Multi-product enquiries and the enquiry cart arrive as a single conversation.",
        vis: panel("Products in this enquiry", "list", [1, 2, 3].map((n) => row("box", `Product ${n}`, `<span class="qb-qty"><b>Qty</b></span>`)).join("") + `<div class="qb-conv">{i:msg}<span>Answer them all in one reply</span></div>`, "3 products", "qb-wide") },
    ],
  },
  "page-builder": {
    stat: ["0", "lines of code"],
    tiles: [
      { w2: true, ic: "brush", name: "Live page builder", tier: "Pro", text: "Style every CatalogX button with a live preview: color, corners and label.",
        vis: `<div class="qb-panel qb-live qb-wide"><div class="qb-ctl">${lbl("Button color")}<span class="qb-sw big"><i></i><i></i><i></i><i></i></span>${lbl("Corner radius")}<span class="qb-sl"><i></i></span>${lbl("Label")}${fld("Your button text")}</div><div class="qb-prev"><span class="qb-lv">{i:eye} Live preview</span>${btn("msg", "Your button")}</div></div>` },
      { ic: "move", name: "Drag-and-drop placement", tier: "Pro", text: "Move buttons around the product page without code.",
        vis: `<div class="qb-panel qb-place">${row("tag", "Price")}<div class="qb-slot">{i:move} Drop button here</div>${row("cart", "Add to cart")}${row("list", "Description")}</div>` },
      { ic: "layers", name: "Ready-made blocks", tier: "Free", text: "Enquiry and Add to Quote button blocks for the WordPress block editor.",
        vis: panel("Add block", "plus", `<div class="qb-search">{i:search}Search blocks</div>` + row("msg", "Enquiry Button", pill("Block", "blue")) + row("quote", "Ask Quote Button", pill("Block", "blue"))) },
      { w2: true, ic: "file", name: "Buttons on any page or post", tier: "Free", text: "Drop an enquiry or quote button into landing pages, posts or anywhere else you build.",
        vis: `<div class="qb-panel qb-editor qb-wide"><div class="qb-ph">{i:file} Any page or post</div>${sk(80)}${sk(60)}<div class="qb-blk"><span class="qb-bt">{i:grip}{i:msg}</span>${btn("msg", "Send Enquiry")}</div>${sk(80)}${sk(40)}</div>` },
    ],
  },
  "dynamic-pricing": {
    stat: ["Any", "role, customer, product or quantity"],
    tiles: [
      { w2: true, ic: "users", name: "Role-based pricing", tier: "Pro", text: "Retail, wholesale, VIP and guest roles each see their own price automatically.",
        vis: prod(`${[["user", "Guest", "Regular price", ""], ["users", "Customer", "Small discount", ""], ["truck", "Wholesale", "Wholesale price", " on"], ["star", "VIP", "Fixed price", ""]].map(([i, r, p, on]) => `<div class="qb-pr${on}"><span>{i:${i}} ${r}</span><b>${p}</b></div>`).join("")}`) },
      { ic: "user", name: "Customer-specific pricing", tier: "Pro", text: "Give individual customers their own special prices.",
        vis: panel("Special price", "user", row("user", "Chosen customer", pill("Own price", "ok")) + row("users", "Everyone else", pill("Regular", "gray"))) },
      { ic: "sliders", name: "Quantity tiers", tier: "Pro", text: "Bigger orders get bigger discounts, in as many tiers as you need.",
        vis: `<div class="qb-panel">${lbl("Discount by quantity")}<div class="qb-bars">${[["Small order", 30], ["Medium order", 60], ["Large order", 95]].map(([t, w]) => `<div><span>${t}</span><i style="width:${w}%"></i></div>`).join("")}</div></div>` },
      { w2: true, ic: "settings", name: "Flexible price rules", tier: "Pro", text: "Discounts, markups or fixed prices for a product, a category or the whole store.",
        vis: panel("New pricing rule", "plus", `${lbl("Applies to")}${seg(["Product", "Category", "User role", "Whole store"], 2)}${lbl("Change")}${seg(["% discount", "Amount off", "Markup", "Fixed price"])}${lbl("Minimum quantity")}${fld("Optional")}`, "", "qb-wide") },
      { ic: "percent", name: "Discounts and markups", tier: "Pro", text: "Lower prices for some buyers, or add a markup for others.",
        vis: `<div class="qb-panel"><div class="qb-pr on"><span>{i:trenddown} Discount</span><b>Lower price</b></div><div class="qb-pr up"><span>{i:trend} Markup</span><b>Higher price</b></div></div>` },
      { ic: "settings", name: "Custom user roles", tier: "Pro", text: "Create new customer roles without code.",
        vis: `<div class="qb-panel">${lbl("Customer roles")}${chips(["Retail", "Wholesale", "VIP", "Guest"])}<span class="qb-add">{i:plus} New role</span></div>` },
      { ic: "move", name: "Rule priority", tier: "Pro", text: "Drag rules into order to decide which one wins.",
        vis: panel("Rules", "list", `<div class="qb-row"><i class="qb-sq">{i:grip}</i><span class="qb-rn">Rule 1</span>${pill("Wins", "ok")}</div><div class="qb-row"><i class="qb-sq">{i:grip}</i><span class="qb-rn">Rule 2</span></div><div class="qb-row"><i class="qb-sq">{i:grip}</i><span class="qb-rn">Rule 3</span></div>`, "Drag to reorder") },
    ],
  },
};
