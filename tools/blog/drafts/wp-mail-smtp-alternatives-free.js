(() => {
	const c = (name, attrs = {}, kids) => wp.blocks.createBlock(name, name.startsWith("uagb/") && "classMigrate" in (wp.blocks.getBlockType(name).attributes || {}) ? { classMigrate: true, ...attrs } : attrs, kids);
	let n = 0;
	const id = () => "bp" + (Date.now() % 1e6).toString(36) + (++n).toString(36);
	const kh = (t, level = 2) => c("kadence/advancedheading", { uniqueID: id(), content: t, level });
	const p = (t, className) => c("core/paragraph", { content: t, className });
	const yes = '<mark class="b-yes">Yes</mark>', no = '<mark class="b-no">No</mark>';
	const meh = (t) => `<mark class="b-meh">${t}</mark>`;
	const ACC = "var(--ast-global-color-0)", HEAD = "var(--ast-global-color-2)", TEXT = "var(--ast-global-color-3)", WHITE = "var(--ast-global-color-4)";

	const info = (icon, title, desc) => c("uagb/info-box", { block_id: id(), icon, infoBoxTitle: title, headingDesc: desc, headingAlign: "left", headingTag: "h3", iconColor: ACC, headingColor: HEAD, subHeadingColor: TEXT, showCtaIcon: false, ctaText: "", className: "b-reason" });
	const col = { default: "custom", min: { unit: "px", value: 0 }, max: { unit: "fr", value: 1 } };
	const grid = (cols, kids, className) => c("uagb/container", { block_id: id(), layout: "grid", gridColumnDesktop: Array(cols).fill(col), gridColumnTablet: Array(cols > 2 ? 2 : cols).fill(col), gridColumnMobile: [col], className }, kids);
	const box = (kids, className) => c("uagb/container", { block_id: id(), directionDesktop: "column", alignItemsDesktop: "stretch", justifyContentDesktop: "flex-start", className }, kids);

	const counter = (pre, num, label) => c("uagb/counter", { block_id: id(), layout: "number", align: "left", startNumber: 0, endNumber: num, numberPrefix: pre, numberSuffix: "", heading: label, headingTag: "p", showIcon: false, numberColor: WHITE, headingColor: WHITE, className: "b-count" });
	const step = (n2, title, desc) => c("uagb/content-timeline-child", { block_id: id(), time_heading: title, time_desc: desc, t_date: `Step ${n2}`, displayPostDate: false, icon: "check", headingTag: "h3" });
	const steps = [
		["Note your settings", "Note your current sender name, From address and provider credentials."],
		["Install side by side", "Install the new plugin alongside the old one. Do not activate its sending yet."],
		["Add your provider", "Add the same provider account as a new connection and set it as primary."],
		["Send a test", "Send a test email and confirm it arrives in an inbox, not spam."],
		["Add a backup", "Add a backup connection with a different provider."],
		["Retire the old plugin", "Deactivate the old plugin so two plugins do not compete for messages."],
	];
	const pick = (need, name, href, best) => box([p(need, "b-pick-need"), c("uagb/advanced-heading", { block_id: id(), headingTitle: href ? `<a href="${href}">${name}</a>` : name, headingTag: "h3", headingColor: best ? WHITE : HEAD })], best ? "b-pick-card is-best" : "b-pick-card");
	const warn = (label) => c("uagb/icon-list-child", { block_id: id(), label, icon: "triangle-exclamation" });

	const blocks = [
		p("WP Mail SMTP is the most-installed SMTP plugin on WordPress.org, and for good reason. But many site owners start looking elsewhere the first time they want to see which emails failed and discover the log is a Pro feature.", "b-lead"),

		kh("Why people leave WP Mail SMTP"),
		grid(3, [
			info("dollar-sign", "Cost", "Pro is $99 a year for one site at full price, and Elite is $149. Developer ($249) covers 20 sites and Agency ($449) covers 100."),
			info("lock", "Locked basics", "The email log, resend, backup connection, failure alerts, Amazon SES and Microsoft 365 sending are paid features."),
			info("globe", "Outside service in the loop", "Its domain check sends your From address and domain to its own service."),
		], "b-reasons"),
		p("None of that makes it a bad plugin. It makes it a freemium one, and that matters if you manage several sites.", "b-key"),

		kh("The best free alternatives"),
		c("core/table", { className: "b-compare b-compare-pick", head: [{ cells: ["Plugin", "Free log", "Free backup", "Free alerts", "SMS", "Best for"].map((t) => ({ content: t, tag: "th" })) }], body: [
			["<strong>FluentSMTP</strong>", yes, yes, yes, no, "Email only, all free"],
			["<strong>Post SMTP</strong>", yes, yes, meh("Yes (email, Slack)"), meh("Paid (Twilio)"), "A generous free tier"],
			["<strong>SureMail</strong>", yes, yes, meh("Not documented"), no, "Retries and analytics"],
			["<strong>VuloMail</strong>", yes, yes, meh("Yes (by SMS)"), meh("Yes (4 gateways)"), "WooCommerce text alerts"],
		].map((r) => ({ cells: r.map((t) => ({ content: t, tag: "td" })) })) }),
		p("Compare any of them directly", "b-label"),
		c("uagb/buttons", { block_id: id(), align: "left", className: "b-links" }, [
			["VuloMail vs WP Mail SMTP", "/compare-wp-mail-smtp/"], ["VuloMail vs FluentSMTP", "/compare-fluentsmtp/"], ["VuloMail vs Post SMTP", "/compare-post-smtp/"],
		].map(([label, link]) => c("uagb/buttons-child", { block_id: id(), label, link, showIcon: true, icon: "arrow-right", iconPosition: "after", color: ACC, background: "transparent", borderStyle: "solid", borderColor: ACC, hColor: WHITE, hBackground: ACC, borderHColor: ACC }))),

		kh("What you give up by switching"),
		p("Be honest about the trade-offs before you move."),
		c("uagb/icon-list", { block_id: id(), parentIcon: "triangle-exclamation", icon_layout: "vertical", iconColor: "#b54708", labelColor: TEXT, size: 18, gap: 14, className: "b-tradeoffs" }, [
			warn("<strong>Track record.</strong> WP Mail SMTP has 4 million installs and more than 5,000 reviews. VuloMail launched in October 2026 and has no reviews yet."),
			warn("<strong>Google sign-in.</strong> WP Mail SMTP lets you sign in with Google instead of storing an app password. VuloMail’s Gmail preset uses an app password."),
			warn("<strong>Tracking and extras.</strong> Open and click tracking, weekly summaries, rate limiting and multisite network controls are Pro-only features VuloMail does not offer at any price."),
			warn("<strong>Paid support.</strong> WP Mail SMTP sells one-to-one help and a done-for-you setup."),
		]),

		box([
			p("Do the math", "b-label"),
			grid(3, [counter("$", 99, "a year for one site on Pro"), counter("$", 297, "over three years"), counter("$", 0, "with a free plugin that has the same log and backup")], "b-counts"),
			p("One site on WP Mail SMTP Pro costs $99 a year at full price, or $297 over three years. Ten sites on separate Pro licences cost far more. A free plugin with the same log and backup removes that line item."),
		], "b-math"),

		kh("How to switch without losing a single email"),
		c("uagb/content-timeline", { block_id: id(), timelinAlignment: "left", arrowlinAlignment: "center", displayPostDate: false, headingTag: "h3", headingColor: HEAD, subHeadingColor: TEXT, separatorFillColor: ACC, separatorColor: "var(--ast-global-color-7)", separatorBg: WHITE, backgroundColor: "var(--ast-global-color-5)", iconBgFocus: ACC, borderFocus: ACC, icon: "check", timelineItem: 6, className: "b-switch" }, steps.map(([t, d], i) => step(i + 1, t, d))),
		c("uagb/inline-notice", { block_id: id(), c_id: id(), noticeTitle: "Easy to check", headingTag: "h4", noticeColor: ACC, titleColor: WHITE, textColor: TEXT, contentBgColor: "var(--ast-global-color-5)", layout: "modern", className: "b-notice" }, [p("VuloMail’s diagnostics page lists the email plugins it recognises, which makes step six easy to verify. Activating VuloMail alone never changes sending until you set a primary connection.")]),

		kh("Which alternative should you pick?"),
		grid(2, [
			pick("Email only, and you want the biggest free feature set", "FluentSMTP"),
			pick("You want alerts through Slack or a mobile app", "Post SMTP"),
			pick("A WooCommerce store that wants texts about orders, stock and customers", "VuloMail", "/features/", true),
			pick("You need open and click tracking", "Stay on WP Mail SMTP Pro"),
		], "b-pick"),
		p('Not sure which provider to connect behind the plugin? Our <a href="/smtp-vs-email-api-wordpress/">SMTP vs email API guide</a> explains the difference.'),

		kh("Questions to ask before you pick"),
		c("kadence/column", { uniqueID: id(), className: "b-ask" }, [
			p("Ask yourself", "b-label"),
			c("core/list", {}, [
				"<strong>Does it cover every provider I use?</strong> A plugin that lacks your email service forces a second migration later.",
				"<strong>Where do my credentials live?</strong> Look for encryption at rest and masked display after saving.",
				"<strong>Does anything leave my site?</strong> Some features call the vendor’s own servers. Read the privacy notes.",
				"<strong>Is it maintained?</strong> Check the last-updated date and the WordPress version it was tested against.",
			].map((t) => c("core/list-item", { content: t }))),
		]),
		p("A five-minute check on those four points tells you more than a feature checklist."),

		kh("Frequently asked questions"),
		c("vulopilot/faq", { questions: [
			{ question: "What is the best free alternative to WP Mail SMTP?", answer: "<p>For email only, FluentSMTP. For email plus WooCommerce SMS alerts, VuloMail. Both include an email log and backup connection free.</p>" },
			{ question: "Why is the WP Mail SMTP email log not free?", answer: "<p>The log, resend, backup connection and failure alerts are part of the Pro plan. The free version focuses on sending.</p>" },
			{ question: "Will I lose my old email logs when I switch?", answer: "<p>Logs are stored per plugin, so export anything you need from the old plugin before deactivating it.</p>" },
			{ question: "Is VuloMail a drop-in replacement for WP Mail SMTP?", answer: "<p>For sending, logging, backup and alerts, yes. It lacks open and click tracking, rate limiting and Google sign-in.</p>" },
		] }),
	];
	const code = wp.blocks.serialize(blocks);
	const bad = [];
	const walk = (bs) => bs.forEach((x) => { if (!x.isValid || x.name === "core/missing") bad.push(x.name); walk(x.innerBlocks || []); });
	walk(wp.blocks.parse(code));
	return JSON.stringify({ bad, code });
})()
