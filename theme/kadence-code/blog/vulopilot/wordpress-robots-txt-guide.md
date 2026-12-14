---
title: WordPress Robots.txt: What to Allow, What to Block and How to Fix Mistakes
slug: wordpress-robots-txt-guide
category: Guides
excerpt: Learn what robots.txt does in WordPress, what to allow and block, how it affects search engines and AI crawlers, and how to fix common mistakes.
focus keyword: wordpress robots.txt
---

::: intro
Your website might have excellent content, useful products, and pages that deserve to appear in Google. **But what if search engine crawlers are being told not to access some of those pages?**
:::

That's where a small file called robots.txt comes into the picture.

It sounds technical, and honestly, it is. But if you run a WordPress website, you should understand what it does. Think of robots.txt as a set of instructions for search engine crawlers. It tells them which parts of your website they can access and which areas they should avoid.

::: matchup
### Too strict
A wrong instruction can prevent crawlers from accessing important resources.

### Too loose
An overly permissive setup can waste their time exploring pages that don't need to be crawled.
:::

The good news is that you don't necessarily have to manage all of this manually. VuloPilot can automate this work, helping take the technical effort out of managing your website. Still, understanding what happens behind the scenes helps you make better decisions about your site's search visibility.

So, let's put the technical jargon aside. I'll explain robots.txt in simple language: what it does, what you should allow, what you should block, and how to fix common mistakes. We'll also look at how robots.txt affects search engines and AI crawlers, so your website is easier for the right systems to discover and access.

## What Is a Robots.txt File in WordPress?

::: example Think of a library
Imagine your website is a large library. It has a section for books (your blog posts), another for products, a section for customer information, and a staff-only area. When visitors arrive, they can explore the public sections. They don't need to enter the staff room or storage area.
:::

Search engine crawlers work in a somewhat similar way. They visit websites to discover pages and understand their content. Robots.txt gives these crawlers instructions about which parts of your website they are allowed to request.

::: define Robots.txt
A small text file that tells automated crawlers which URLs or sections of your website they should or should not access.
:::

::: checklist For a WordPress website, it might tell crawlers to
- Avoid the WordPress admin area.
- Access your blog posts and important website pages.
- Avoid unnecessary internal search results.
- Find your XML sitemap, which lists important website URLs.
:::

You can usually find your robots.txt file by adding `/robots.txt` after your website's domain. For example:

```
https://example.com/robots.txt
```

Open that address in your browser. If a robots.txt file exists and is publicly accessible, you'll see its instructions written as plain text. Don't worry if the content looks unfamiliar. We'll break it down.

## Why Does Robots.txt Matter for Your Website?

Search engines don't automatically understand every page on your website. They use automated programs, commonly called crawlers or bots, to discover and access URLs. When a crawler visits your website, it checks your robots.txt file to understand which areas it should avoid.

This matters because your website may contain hundreds or thousands of URLs, including pages that aren't particularly useful for search visitors.

::: chips
- Product pages
- Product category pages
- Shopping cart pages
- Checkout pages
- Customer account pages
- Internal search results
- Filtered product URLs
:::

A WooCommerce store might have all of these. Not every one of them needs to be crawled in the same way. Robots.txt helps communicate your crawling preferences. It can reduce unnecessary crawling of certain areas and help crawlers focus their requests on the parts of your website you want them to access.

However, there's one important distinction:

::: statement
Robots.txt controls crawling, not guaranteed indexing.
:::

::: versus
### Crawling
A search engine visits a page to access its content.

### Indexing
The search engine considers that page for inclusion in its search index.
:::

Blocking a URL in robots.txt does not automatically remove it from Google. Google may still know that the URL exists through links pointing to it, even if it cannot crawl the page.

::: warning Remember
If you want to prevent a page from appearing in search results, you generally need an appropriate noindex directive or another suitable access-control method. But a crawler must be able to access a page to read its noindex instruction.
:::

## Understanding Robots.txt: Three Terms You Need to Know

Before editing the file, let's understand three simple terms you'll see in almost every robots.txt example.

::: compare
| Term | What it means |
|---|---|
| User-agent | Which crawler the instruction applies to |
| Disallow | Which URL or section the crawler should not access |
| Allow | Which URL or section the crawler may access, including an exception to a broader restriction |
:::

For example:

```
User-agent: *
Disallow: /wp-admin/
Allow: /wp-admin/admin-ajax.php
```

::: chain Here's what each line means
1. **User-agent** — `User-agent: *` means the instructions apply to all crawlers that follow the rules.
2. **Disallow** — `Disallow: /wp-admin/` tells those crawlers not to access URLs inside the WordPress admin area.
3. **Allow** — `Allow: /wp-admin/admin-ajax.php` creates an exception for that particular file.
:::

Think of it as putting a "Staff Only" sign on a door while leaving one specific service entrance accessible. You don't need to memorise these terms. Just remember that robots.txt is a set of instructions, and each line tells a crawler what to do.

## What Should You Allow in Your WordPress Robots.txt?

One of the biggest mistakes website owners make is blocking too much. They assume that if a URL doesn't look important to them, search engines don't need access to it. But some files and pages are essential for understanding how a website works. Here are the areas you should generally allow.

::: numcards
### Important website pages
Your homepage, blog posts, product pages, service pages, and important category pages. These communicate what your website offers.

### CSS and JavaScript files
Search engines may need them to understand how your pages are rendered, the way visitors see them.

### Important images
Product photos, screenshots and illustrations are part of your content. Don't block image folders without a clear reason.

### Your XML sitemap
A list of the important pages on your website that helps search engines discover the URLs you want them to know about.
:::

### 1. Important website pages

For example, if you run a digital marketing agency, you probably want Google to access:

::: checks
- Your homepage.
- Your SEO service page.
- Your case studies.
- Your blog articles.
- Your contact page.
:::

Blocking these URLs can prevent crawlers from accessing the content you want them to discover.

### 2. CSS and JavaScript files

This is something many website owners overlook. CSS controls how your website looks. JavaScript helps it perform interactive functions, such as opening menus, displaying content, and handling certain user actions.

::: danger Don't block what Google needs to see
If you block important CSS or JavaScript files, Google may struggle to see your page as visitors experience it. Unless there's a specific reason, avoid blocking your website's important CSS and JavaScript resources.
:::

### 3. Important images

If you run an online store, product images help visitors understand what you're selling. If you publish tutorials, screenshots and illustrations may explain information that text alone cannot. Blocking your image directories may affect how crawlers access those resources and discover image content.

### 4. Your XML sitemap

Your sitemap doesn't guarantee that every listed page will be indexed, but it provides useful discovery information. You can include its location in robots.txt:

```
Sitemap: https://example.com/sitemap_index.xml
```

::: tip Check the real address
Your sitemap URL may be different depending on your WordPress SEO plugin or website setup. Check the actual sitemap address before adding it.
:::

## What Should You Block in WordPress Robots.txt?

Now that you know what to allow, let's look at what you may want to block.

::: key
The goal isn't to block as much as possible. It's to avoid wasting crawler attention on areas that don't need to be accessed.
:::

### 1. WordPress admin area

The WordPress admin area is where you manage your website: the dashboard, settings, plugin controls, and other administrative functions. These aren't pages you normally want search engines to crawl. A common rule is:

```
Disallow: /wp-admin/
Allow: /wp-admin/admin-ajax.php
```

::: qa
Why allow admin-ajax.php?

Some WordPress themes and plugins use this file to handle background requests and interactive website functions. Blocking it along with the entire admin directory may interfere with how certain pages are rendered or understood.
:::

### 2. Internal search results

Suppose someone visits your website and searches for "WordPress SEO." Your website may generate a URL showing the search results. Different searches can create many URLs with similar or limited content, and these pages usually don't need to appear individually in search results. A possible rule is:

```
Disallow: /?s=
```

URL matching behaviour and search URL formats can vary. Check how your WordPress website generates search URLs before applying this rule.

### 3. Shopping cart and checkout pages

If you run a WooCommerce store, your cart and checkout pages are necessary for customers to complete purchases, but they generally aren't pages you want search engines to show as search results. You may consider rules such as:

```
Disallow: /cart/
Disallow: /checkout/
Disallow: /my-account/
```

::: warning Robots.txt is not security
Use the actual page slugs from your WooCommerce setup. Robots.txt doesn't stop visitors from accessing these URLs or protect customer information. Use proper authentication and access controls for private information.
:::

### 4. Unnecessary URL variations

Some websites generate multiple URLs for what is essentially the same content. An online store may let visitors filter products by colour, size, price, or availability, which can create URLs such as:

```
/products/?colour=blue
/products/?size=large
/products/?sort=price
```

Depending on your website, these variations may create unnecessary crawling. However, don't block every parameter automatically. Some filtered pages may be valuable landing pages that you intentionally want search engines to discover.

Review your URL structure first. Use canonical tags, noindex directives, and other appropriate SEO controls where needed.

## A Simple WordPress Robots.txt Example

Now let's put everything together. Here's an example of a basic robots.txt file for a typical WordPress website:

```
User-agent: *
Disallow: /wp-admin/
Allow: /wp-admin/admin-ajax.php
Disallow: /?s=

Sitemap: https://example.com/sitemap_index.xml
```

::: process What this example does
1. Applies to all crawlers
2. Blocks the admin area
3. Allows admin-ajax.php
4. Blocks internal search URLs
5. Points to the sitemap
:::

::: callout Important
This is a starting example, not a universal configuration. Your website may need different rules depending on its structure, plugins, URL patterns, and content strategy. Never copy a robots.txt file from another website without understanding what each rule does.
:::

## How to Check Your WordPress Robots.txt File

You don't need to install a complicated tool to see your robots.txt file. Follow these simple steps:

::: rail Five steps to check it
### Open your website in a browser
Enter your domain followed by /robots.txt, for example https://example.com/robots.txt.

### Read the instructions
Look for User-agent, Disallow, Allow, and Sitemap.

### Check whether important pages are blocked
Review your homepage, blog posts, products, and other important sections. Make sure you haven't accidentally restricted areas that crawlers need to access.

### Check your sitemap
Confirm that the sitemap address in robots.txt is correct and that the sitemap itself loads successfully.

### Test important URLs
Use URL Inspection in Google Search Console to check whether Google can access important pages and whether any indexing issues are reported.
:::

If you see something like this, pay attention:

```
User-agent: *
Disallow: /
```

::: danger This blocks your whole site
The Disallow: / rule tells matching crawlers not to access any URL on your website. If this is your live website's general robots.txt configuration, it could prevent search engines from crawling your entire site.
:::

Remember: a robots.txt check alone doesn't tell you whether a page is indexed. You need to examine crawling and indexing separately.

## Common Robots.txt Mistakes You Should Avoid

A small mistake in robots.txt can affect how crawlers access your website. Here are some problems worth checking.

::: mistakes Five common mistakes
1. **Blocking the entire website** — `Disallow: /` tells matching crawlers not to access any part of your website. It may suit a private development site, but it is usually not what you want on a live business website.
2. **Blocking CSS and JavaScript** — your site may look fine to visitors, but blocking essential files makes it harder for crawlers to render and interpret your pages.
3. **Thinking robots.txt protects private information** — it is publicly accessible and only gives instructions to crawlers that choose to follow them. Use passwords, permissions, authentication, and server-level security instead.
4. **Blocking a page and expecting it to disappear from Google** — if Google already knows the URL through links or other signals, it may still show it without a description. Use the right indexing controls instead.
5. **Forgetting to update robots.txt after website changes** — a new store, new sections, plugins or URL changes can make a rule from six months ago unsuitable.
:::

## Does Robots.txt Affect AI Crawlers Too?

Yes. Robots.txt isn't only relevant to traditional search engines. AI services and other automated systems may also use crawlers to access website content. Depending on the service and its purpose, these crawlers may use different user-agent names. For example, OpenAI identifies several different crawlers:

::: glossary OpenAI's crawlers
- **OAI-SearchBot** — discovers and retrieves content for search features
- **GPTBot** — crawls content that may be used to improve generative AI models
- **ChatGPT-User** — visits a website when a user asks ChatGPT to retrieve information from it
:::

These have different purposes, so don't assume that allowing or blocking one automatically controls the others. If you want your content to be discoverable through AI-powered search experiences, review the relevant crawler policies and make an informed decision about access. For example, a publisher may want to allow search-related crawling while making a separate decision about model-training crawlers.

::: callout Good to know
Allowing an AI crawler doesn't guarantee that your website will be cited, recommended, or included in an AI-generated answer. It simply addresses one part of technical accessibility.
:::

## Can VuloPilot Manage Robots.txt Automatically?

This is where website management can become much easier. Understanding robots.txt is useful, but manually checking technical settings every time your website changes isn't the best use of your time. You have content to publish, customers to serve, products to manage, and a business to run.

::: duel
### Managing it by hand
Checking every rule yourself each time a plugin, page or URL changes.

### With VuloPilot
Robots.txt management is automated, so the manual work of keeping your WordPress website properly managed is reduced.
:::

::: journey A larger approach to website management
1. **Audit** — understand your website's current condition
2. **Identify** — find technical issues that need attention
3. **Prioritise** — order improvements by importance
4. **Automate** — hand repetitive management work to VuloPilot
5. **Monitor** — keep watching as your website changes
:::

The objective isn't to make website owners learn every technical detail. It's to help them understand what matters while reducing the effort required to manage their websites.

## Your Robots.txt Checklist: What to Do Next

Before you finish, here's a quick checklist you can use to review your WordPress website.

::: checklist Robots.txt checklist
- Open yourdomain.com/robots.txt and check whether the file exists.
- Confirm that your homepage and important content pages aren't blocked.
- Check that /wp-admin/ is restricted appropriately.
- Make sure important CSS and JavaScript files aren't blocked.
- Review your WooCommerce cart, checkout, and account URL rules if applicable.
- Check whether unnecessary search or filter URLs are being restricted appropriately.
- Confirm that your XML sitemap URL is correct.
- Review AI crawler access based on your website's goals.
- Check important URLs in Google Search Console.
- Revisit robots.txt whenever your website structure changes.
:::

You don't have to make every change immediately. Start by understanding your existing configuration and identifying whether any important pages are being blocked.

## Final Thoughts

Robots.txt is a small file, but it plays an important role in communicating how crawlers should access your WordPress website. You don't need to become a technical SEO expert to understand it.

::: takeaways Just remember three things
- Allow crawlers to access the content and resources that matter.
- Restrict unnecessary areas carefully.
- Never treat robots.txt as a security or guaranteed indexing control.
:::

::: spotlight Let VuloPilot handle it
If managing these technical details feels like one more thing on your already-long website to-do list, automation can help. With VuloPilot, you can reduce the manual effort involved in managing your WordPress website and focus more on improving the experience you offer your visitors.

[See what VuloPilot automates](/features/)
:::

::: faq Frequently Asked Questions
### Does WordPress automatically create a robots.txt file?
WordPress can generate a virtual robots.txt file when a physical file isn't present in your website's root directory. Plugins and hosting configurations may also affect what crawlers see. You can check the live version by visiting yourdomain.com/robots.txt.

### Where is the robots.txt file located in WordPress?
A physical robots.txt file is generally placed in your website's root directory, alongside files such as wp-config.php. If no physical file exists, WordPress may serve a virtual version instead.

### Should I block wp-admin in robots.txt?
You can generally block the /wp-admin/ directory from crawlers. However, allow /wp-admin/admin-ajax.php where required, as WordPress themes and plugins may use it for website functionality.

### Does robots.txt improve Google rankings?
Not directly. Robots.txt helps communicate crawling instructions. A correct configuration can prevent important resources from being unnecessarily blocked, but it doesn't guarantee better rankings.

### Can robots.txt prevent a page from being indexed?
Not reliably. Blocking a URL prevents compliant crawlers from accessing it, but the URL may still appear in search results if Google discovers it elsewhere. Use appropriate indexing controls, such as noindex, when you want a page excluded from search results.

### Should I block my WordPress login page?
You may choose to discourage crawling of login-related URLs, but robots.txt doesn't secure your login page. Use strong passwords, appropriate authentication, and security measures to protect access.

### Should WooCommerce websites use a different robots.txt file?
WooCommerce websites may need additional rules because they generate cart, checkout, account, and product-filter URLs. However, don't block product or category pages that you want search engines to discover.

### Does robots.txt affect AI search engines?
Yes. AI-related crawlers may check robots.txt before accessing website content. Different crawlers have different purposes, so review their identities and policies before deciding what to allow or block.

### How often should I check robots.txt?
Check it after major website changes, such as installing SEO plugins, changing URL structures, launching a store, or migrating your website. It's also useful to include it in your regular technical SEO reviews.

### Can VuloPilot automate robots.txt management?
Yes. VuloPilot can automate this work, reducing the need to manually manage robots.txt settings. You can spend less time handling technical website tasks and more time focusing on your website and business.
:::
