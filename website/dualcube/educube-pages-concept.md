# Educube solution pages: concept

Three solution pages on the DualCube site, renamed from "DualCube …" to **Educube …**:

| Menu name (new) | Was | Suggested URL | Who it is for |
|---|---|---|---|
| **Educube Campus** | DualCube Campus | `/educube-campus/` | Schools, colleges, universities |
| **Educube Academy** | DualCube Academy | `/educube-academy/` | Course creators, coaching centres, training businesses |
| **Educube Corporate Learning** | DualCube Corporate Learning | `/educube-corporate-learning/` | Companies training staff, partners and customers |

Source: `educube-main.zip` (Educube Core) and `educube-pro-main.zip` (Educube Pro), read on 2026-12-17.

---

## 1. What Educube is (the facts the pages stand on)

- **Educube** is a modern, self-hosted learning platform for one organization: courses, quizzes, assignments, gradebook, certificates, analytics. It runs on the customer's own server or on Educube Cloud, with no outside account.
- **One product, editions as plans.** Every customer gets the same build. The plan (a signed license file) decides which modules are switched on: `Core → Pro → Academy / Campus / Corporate`.
- **DualCube's role:** DualCube sets it up, brands it, moves content in, trains staff and runs it. That matches the homepage promise ("we build it, launch it and run it").

### What is built today vs. planned

This decides what each page may claim. **Only "Built" items can be shown as features; "Planned" items go in a clearly labelled "Coming next" block, or are left out.**

| Layer | Built (shippable) | Planned (not in the code yet) |
|---|---|---|
| **Core (free)** | Courses (text, video with captions and watch-time resume, files, embeds), drip release, free previews, prerequisites · Quizzes (7 question types, banks, random draws, time limits, negative marking) · Assignments with feedback · Weighted gradebook · Certificates with QR verification · Analytics: course health, drop-off per lesson, learners at risk with the reason · Action plans for staff and "Your plan" for learners · Announcements, Q&A, reviews · Groups and group leaders · CSV import, course copy and export · Roles, audit log, 2FA, Google/Microsoft sign-in · SCORM 1.2/2004, H5P, Moodle GIFT/XML import · Learner workspace (notes, bookmarks, calendar, dark mode) · 5 languages incl. Arabic (RTL) · REST API, webhooks | — |
| **Pro (every paid plan)** | SSO (SAML, OIDC, LDAP/AD, SCIM, enforce SSO) · Advanced reports (report builder, role dashboards, Excel/CSV, BI feeds, email digests) · Branding (name, logo, colour, font, sign-in page, emails) · Mobile apps (installable app with offline + push; own-name Android and iOS apps) | AI authoring, AI tutor, AI agents/MCP, automations, audit retention/GDPR, badges, live sessions, priority support/SLA |
| **Academy** | Store: paid courses, Stripe/PayPal/Razorpay, multi-currency, tax and invoices, refunds · Offers: coupons, bundles, order bumps, upsells, trials, gifts · Memberships with dunning, pause/cancel · Affiliates · Sales pages with countdowns and A/B tests · Email marketing (forms, broadcasts, welcome/abandoned-cart/win-back sequences) · Community (spaces, profiles, events, cohorts) · Coaching (1:1 booking, paid packages, Google/Outlook sync) | — |
| **Campus** | *No campus-only module yet.* Today Campus = Core + Pro. | Terms and academic years, full gradebook (rubrics, letter grades, report cards), LTI 1.3, OneRoster/SIS sync, attendance, parent accounts, academic integrity, timetable, outcomes, accessibility toolkit |
| **Corporate** | *No corporate-only module yet.* Today Corporate = Core + Pro. | Required training with due dates, compliance and recertification, manager dashboards, learning paths, xAPI/cmi5, skills matrix, HRIS sync, extended enterprise, instructor-led training, workplace assessments |

> **Important.** The current DualCube homepage advertises an AI assistant and AI-drafted questions. In Educube these are **planned (P4, P5)**, not built. Either DualCube delivers them as custom work, or the copy should say "coming". Same for Campus/Corporate-specific features.

---

## 2. One page pattern for all three

Same skeleton on each page, so a visitor who sees one understands the others. It follows the homepage style: sentence case, small buttons, few boxes, animated graphics that explain themselves.

1. **Hero:** who it's for, one promise, one animated product picture of *their* day. Buttons: "Get a quote" and "Book a free call".
2. **The problem in their words:** three short gaps (not eight). Each with a one-line fix.
3. **A day with Educube:** the main feature showcase. 4–6 features, each one row: short title, two lines, a small live UI graphic (same family as the "How it works" stage on the homepage). Alternate left and right.
4. **Everything included:** a compact checklist grid, grouped (teach, assess, track, run). No icons repeated.
5. **Coming next** (Campus and Corporate only): a light, clearly labelled roadmap strip. Never mixed into the features above.
6. **How DualCube delivers it:** the three steps from the homepage (you share → we build and move → we run it), shortened.
7. **Pricing:** plan cards plus "what DualCube does" (section 6 below).
8. **Comparison:** "Educube vs. what you use today", 5 rows, no long table.
9. **FAQ:** 5–6 questions specific to the audience (data ownership, moving from Moodle, mobile app, pricing).
10. **Final call:** full-width band, same as the homepage.

---

## 3. Educube Campus (schools, colleges, universities)

**Positioning:** "Your school's own learning platform. Every class, mark and certificate in one place, on your name."

**Hero graphic:** a class dashboard: Class 8B, today's lesson video, a quiz due, a "3 students need help" flag with reasons, then a certificate issued with a QR code.

**Problem block (3 gaps):**
- Lessons are lost when a student misses class → recorded lessons with resume.
- Marks are spread across staff and sheets → one weighted gradebook per course.
- Nobody sees who is slipping until results day → learners at risk, with the reason, every week.

**Feature showcase (built today):**

| Feature row | What to show in the graphic | Source |
|---|---|---|
| Lessons that wait for the student | Video lesson with captions, "resumed at 12:40", drip release by week | Core |
| Tests that mark themselves | Timed quiz, 7 question types, random draw from a bank, auto-marked score | Core |
| Homework, handed in and graded | Assignment with late flag and teacher feedback | Core |
| One gradebook per course | Weighted table, CSV export | Core |
| Who needs help, and why | At-risk list with reasons; staff action plan "grade 12 submissions, chase 4 students" | Core |
| Class teachers see their class | Groups with group leaders; class-level reports and dashboards | Core + Pro reports |
| Sign in with the school's account | Google / Microsoft / SAML sign-in; accounts created from the directory | Core + Pro SSO |
| The school's own app | Home-screen app with the school's name and icon; push "New grade posted" | Pro mobile app |
| Certificates anyone can check | Certificate PDF with QR → public verification page | Core |
| Works in the students' language | Language switch incl. Hindi and Arabic | Core |

**Coming next (label clearly):** terms and academic years, report cards and letter grades, attendance, parent accounts, timetable, LTI 1.3 and SIS sync.

**Bring what you have:** Moodle questions (GIFT/XML), SCORM and H5P packages, CSV of students.

---

## 4. Educube Academy (course creators and training businesses)

**Positioning:** "Sell your courses on your own platform. Your brand, your students, your payments."

This is the **most complete** edition. Every feature below is built, so this page can be the strongest of the three.

**Hero graphic:** sales page → checkout (UPI / card) with an order bump → "Paid. You're enrolled." → welcome email → student in the course → cohort starts Monday.

**Problem block (3 gaps):**
- Fees collected by hand → online checkout that enrols instantly.
- Marketplaces take a cut and own the student list → your own store and email list.
- Students drop off alone → community, cohorts and coaching.

**Feature showcase (all built):**

| Feature row | What to show in the graphic |
|---|---|
| Sell any way you like | One-time price, payment plan, membership, bundle; prices in INR and USD; GST/VAT invoices |
| Checkout that earns more | Coupon, order bump, one-click upsell, free trial, gift a course |
| Pages that sell | Sales page builder: hero, testimonials, countdown, A/B test with a funnel naming the winner |
| Email that follows up | Sign-up form → welcome sequence; abandoned-cart email an hour later; broadcast |
| A community, not just videos | Spaces and channels, member profiles, events with RSVP, cohorts that start on a date |
| 1:1 coaching, booked by itself | Coach's hours, learner picks a slot in their time zone, paid package, Google/Outlook sync |
| Partners sell for you | Affiliate links, commission, payouts report |
| Your app in the stores | Own-name Android and iOS apps; push for new lessons |
| Plus all of Core | Video, quizzes, assignments, certificates, analytics, action plans |

**Payments shown:** Stripe, Razorpay, PayPal (built). Money goes straight to the creator's account.

---

## 5. Educube Corporate Learning (companies)

**Positioning:** "Train every employee, partner and customer on one platform you control."

**Hero graphic:** employee signs in with Microsoft Entra → sees "Your plan: Safety induction due Friday" → finishes a SCORM module → certificate issued → manager's report shows team completion 92%.

**Problem block (3 gaps):**
- Training lives in slides, emails and spreadsheets → one place with progress for every person.
- New tools mean new passwords and manual accounts → SSO and automatic accounts from the directory.
- Reports for audits are rebuilt by hand → scheduled reports by email, Excel and BI feeds.

**Feature showcase (built today):**

| Feature row | What to show in the graphic | Source |
|---|---|---|
| Sign in with your work account | Okta / Entra / Google / LDAP; SCIM adds and removes people; SSO enforced | Pro SSO |
| Your existing content just works | SCORM 1.2/2004 and H5P playing with tracking; course copy | Core |
| Teams and team leads | Groups mirrored from the directory; leaders see their team's progress and at-risk staff | Core + Pro SSO |
| Reports that go out by themselves | Report builder → weekly email digest to each manager; Excel/BI feed | Pro reports |
| Proof of completion | Certificates with QR verification; audit log | Core |
| Your brand everywhere | Company name, logo, colour, font on app, sign-in and emails | Pro branding |
| Training on the phone | Installable app with offline lessons and push | Pro mobile app |
| Connect to your systems | REST API, signed webhooks | Core |

**Coming next (label clearly):** required training with due dates and escalations, compliance and recertification with expiry alerts, manager dashboards, learning paths and onboarding plans, skills matrix, HRIS sync (Workday, BambooHR), classroom sessions.

---

## 6. Pricing (proposal: needs the owner's decision)

**There are no prices in the Educube code or docs.** The product plan only says how each plan is sold:

- Core: free, open source.
- Pro and Academy: Cloud plan or self-hosted license; Academy may add a revenue share.
- Campus: annual, per institution or per student.
- Corporate: annual, per employee.
- Recommended unit for Cloud: **per active learner** (staff are never counted; existing learners are never locked out at the limit).

Competitor points in the plan: TalentLMS Core $119/month; 360Learning about $8 per user per month.

### Draft price cards (for discussion, not to publish as is)

| Plan | Who | Draft price | Includes |
|---|---|---|---|
| **Educube Core** | Self-hosters, small teams | **Free** | Everything in Core |
| **Educube Academy** | Creators, coaching centres | **from $99 / month** (up to 1,000 active learners), Growth **$249 / month** (up to 5,000) | Core + Pro + store, offers, memberships, sales pages, email marketing, community, coaching, affiliates |
| **Educube Campus** | Schools, colleges | **from $3 per student per year** (minimum $1,500 / year) | Core + Pro; campus modules added as they ship, at no extra cost |
| **Educube Corporate Learning** | Companies | **from $4 per active employee per month** (minimum $200 / month), billed yearly | Core + Pro; corporate modules added as they ship |

Self-hosted license: same plans billed yearly, priced at roughly ten months of the Cloud price.

### How the price is shown on the page

- Three columns: **Educube Core (free)**, **the page's plan (highlighted)**, **Custom / enterprise ("talk to us")**.
- Under the cards: a slim "What DualCube does for you" row: setup, branding, moving content, staff training, hosting and support. Say whether that is included or quoted separately, in line with the homepage promise "no upfront payment while we build".
- Always show the unit (per month / per year, per active learner) and "staff accounts are free".
- Show the currency switch (INR / USD) only once prices exist in both.

### Decisions needed before pricing goes live

1. Pricing unit: per active learner (recommended in the product plan) or per seat.
2. The actual numbers for each plan, and INR prices.
3. Is DualCube's setup and migration inside the subscription or quoted separately? The homepage currently says "no upfront payment".
4. Academy: subscription only, or subscription plus revenue share?
5. Campus and Corporate: sell now as Core + Pro with a roadmap promise, or wait for their own modules?
6. AI features advertised on the homepage: deliver them as DualCube custom work, or mark them "coming"?
7. Trademark: register "Educube" and the plan names before the pages go public (product plan, decision 6).

---

## 7. Site-wide changes

- Menus and footers: "DualCube Campus / Academy / Corporate Learning" renamed to **Educube Campus / Educube Academy / Educube Corporate Learning** on every DualCube page. The links still point to the old `dualcube.com/dualcube-…/` addresses until the new pages exist.
- After the pages are built, point the links at `/educube-campus/`, `/educube-academy/` and `/educube-corporate-learning/`, and redirect the old addresses.
