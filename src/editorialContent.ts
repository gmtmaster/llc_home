import { contactHref } from "./offers";

type Link = { label: string; href: string };
type Section = { heading: string; paragraphs?: string[]; items?: string[]; link?: Link };
export type EditorialPage = {
  path: string;
  heading: string;
  title: string;
  description: string;
  sections: Section[];
  next: Link;
  service?: Link;
};

const landing = "/services/landing-page-design";
const business = "/services/small-business-web-design";
const seo = "/services/technical-seo";
const care = "/services/website-maintenance";
const formats = "/insights/one-page-vs-multi-page-website";
const cost = "/insights/landing-page-cost";
const effective = "/insights/service-business-landing-page";
const checklist = "/insights/landing-page-seo-checklist";
const maintenance = "/insights/website-maintenance-checklist";
const webApp = "/insights/website-vs-web-app";

const fm = { label: "See the FM Euro Cars project", href: "/#work-fm-euro-cars" };
const bognart = { label: "See the Bognart project", href: "/#work-bognart" };

export const services: EditorialPage[] = [
  {
    path: landing,
    heading: "Landing page design and development",
    title: "Landing Page Design & Development",
    description: "Get a responsive landing page for one offer, campaign, or service. Maestral’s single-page website package starts at $199.",
    sections: [
      {
        heading: "Give visitors one clear thing to do",
        paragraphs: [
          "A dedicated landing page is a good fit when people arrive with a specific goal, such as requesting a repair, joining a product waitlist, or asking for an estimate. We start with where visitors come from, what they already know, and the action your team can follow up on.",
          "Bring the offer, approved copy and imagery, and the details you need to answer an inquiry. We’ll help decide which information belongs near the first call to action and which questions the rest of the page should answer.",
        ],
      },
      {
        heading: "An auto repair landing page in practice",
        paragraphs: [
          "For Mercedes-Benz specialist FM Euro Cars, we put diagnostics and repairs up front, showed the workshop, and gave visitors a clear route to request service. A shop planning a similar page should prepare the makes it works on, the jobs it accepts, and a description of what happens after a customer sends a request.",
        ],
        link: fm,
      },
      {
        heading: "What the starting package covers",
        items: [
          "From $199 for one responsive page with up to five content sections and copy and images you provide.",
          "A contact form, technical SEO basics, and one consolidated round of revisions.",
          "We scope custom copy, extra sections, or booking and CRM integrations separately.",
        ],
        link: { href: cost, label: "See what can change the cost" },
      },
    ],
    next: { href: contactHref("single-page"), label: "Discuss your landing page" },
  },
  {
    path: business,
    heading: "Small business website design",
    title: "Small Business Website Design",
    description: "Choose a single-page or multi-page business website with a clear inquiry path. Maestral designs responsive sites for service businesses and brands.",
    sections: [
      {
        heading: "Choose the structure around your customer’s questions",
        paragraphs: [
          "A single-page site works well when people need a quick introduction, one coherent list of services, a little proof, and a way to contact you. A multi-page site gives each distinct offer room for its own examples, eligibility, and next step.",
          "For a four-page service site, a useful starting point is Home, Services, Work, and Contact. A business with two very different offers may get more value from two dedicated service pages and a contact page alongside the homepage.",
        ],
        link: { href: formats, label: "Compare one-page and multi-page websites" },
      },
      {
        heading: "A portfolio that makes the work easy to explore",
        paragraphs: [
          "Bognart’s interior design website pairs room-by-room photography with design services and a route to request a quote. If you run an interior design studio, start with a small collection of finished projects. For each, gather permission to publish the images and record the room type, brief, and scope so the photos have useful context.",
        ],
        link: bognart,
      },
      {
        heading: "Scope and starting prices",
        items: [
          "Single-page websites start at $199 for up to five content sections with copy and images you provide.",
          "Multi-page websites start at $399 for up to four content pages with a shared visual identity and page-level SEO basics.",
          "Both packages include responsive layouts, a contact form, and one consolidated revision round. We’ll confirm what to prepare and which extras need a separate quote.",
        ],
        link: { href: "/#pricing", label: "Compare all website packages" },
      },
    ],
    next: { href: contactHref("multi-page"), label: "Discuss your business website" },
  },
  {
    path: seo,
    heading: "Technical SEO and website performance",
    title: "Technical SEO & Website Performance Services",
    description: "Get a technical SEO audit and a prioritized plan for crawlability, page structure, and mobile performance. Implementation scope is agreed with you.",
    sections: [
      {
        heading: "Find what is getting in the way",
        paragraphs: [
          "We start with the URLs that matter to the business, such as service pages and inquiry paths. We check what the server returns, what search engines can discover through links and the sitemap, and whether redirects, canonical tags, or indexing directives point to the right pages.",
          "On mobile, we look for issues people actually feel. A large portfolio image can delay the first meaningful render. A form that shifts as fonts or embeds load can make it harder to tap the intended control.",
        ],
      },
      {
        heading: "Leave with a prioritized fix list",
        items: [
          "Record the affected URLs, the issue, and what a successful fix looks like.",
          "Separate fixes that affect discovery from performance work and content gaps.",
          "After implementation, recheck server responses, navigation, and representative mobile pages. Use field data when it is available and lab tests for diagnosis.",
        ],
        link: { href: checklist, label: "Read the landing page SEO checklist" },
      },
      {
        heading: "Set the scope for ongoing work",
        paragraphs: [
          "For a portfolio site such as Bognart, a useful audit starts with image-heavy pages and follows the path to the quote form. If you’re relaunching a site, bring its old URLs so we can check what needs to redirect. SEO & Growth is custom quoted and can cover the technical audit, content planning around search intent, and agreed ongoing optimization.",
        ],
        link: bognart,
      },
    ],
    next: { href: contactHref("seo"), label: "Tell us what you want to improve" },
  },
  {
    path: care,
    heading: "Ongoing website maintenance",
    title: "Ongoing Website Maintenance & Care",
    description: "Keep a small business website working after launch. Website Care is $29 per month and includes monthly form checks and small content edits.",
    sections: [
      {
        heading: "Keep the pages and inquiry path working",
        paragraphs: [
          "Website Care includes a monthly site check, a contact form check, and minor technical updates as needed. We also include up to 30 minutes of small content edits per month. Unused time does not roll over.",
          "For a service business, small edits might mean replacing a phone number, updating hours, or swapping an approved workshop photo. The key path to check on a site like FM Euro Cars is the route from learning what the shop does to requesting service.",
        ],
        link: fm,
      },
      {
        heading: "Know what needs a separate scope",
        paragraphs: [
          "A new service page, a redesign, a new booking integration, and ongoing SEO content are separate projects. Before signing up, share your site URL, which platform runs it, and who manages your hosting and domain. We can then confirm what can be maintained within the plan.",
        ],
        link: { href: maintenance, label: "Read the website maintenance checklist" },
      },
    ],
    next: { href: contactHref("website-care"), label: "Ask about Website Care" },
  },
];

export const articles: EditorialPage[] = [
  {
    path: formats,
    heading: "One-page vs. multi-page websites",
    title: "One-Page vs. Multi-Page Websites for Small Businesses",
    description: "Decide how many pages your business needs by mapping your offers, customer questions, and paths to inquiry.",
    sections: [
      {
        heading: "Write the customer questions first",
        paragraphs: [
          "List the questions people ask before contacting you. Put related questions together. If they all lead to the same service and the same call to action, one page can answer them in order. Start with the offer, then explain the work, show proof, address common questions, and give people a way to get in touch.",
          "Choose separate pages when two groups of visitors need different explanations, examples, or actions. For instance, an interiors studio may want design services easy to find while giving its photography enough space in a portfolio.",
        ],
        link: bognart,
      },
      {
        heading: "Decide what earns its own URL",
        paragraphs: [
          "Sections linked with # fragments share the same page title and canonical URL. A separate page can have its own title and be linked directly when it serves a distinct need. If two proposed pages would say almost the same thing, combine them. Give each important page a link from the rest of the site.",
          "Try drawing a four-page sitemap before you commission a design. If you cannot give each page a different job, start smaller. If most of your copy for a service would otherwise sit under one heading on a crowded homepage, give it room of its own.",
        ],
        link: { href: business, label: "Explore small business website design" },
      },
    ],
    next: { href: contactHref(), label: "Send us your proposed page list" },
  },
  {
    path: cost,
    heading: "How much does a small business landing page cost?",
    title: "Small Business Landing Page Cost & Pricing",
    description: "See what Maestral’s $199 starting price covers, what adds to a landing page quote, and what to send to get a useful estimate.",
    sections: [
      {
        heading: "Start with the work covered by the quote",
        paragraphs: [
          "Maestral’s single-page package starts at $199 for one responsive page with up to five content sections, copy and images supplied by you, a contact form, technical SEO basics, and one consolidated revision round. Ask each provider which of those items their quote includes and who is responsible for each one.",
          "For example, a shop could prepare five sections about its specialty, its repair services, the workshop, common questions, and service requests. If the project also needs someone to write that copy, take photographs, or build a calendar that syncs with shop software, put those tasks in the brief.",
        ],
        link: fm,
      },
      {
        heading: "Separate build costs from recurring bills",
        paragraphs: [
          "Ask for one list of build items and another for recurring costs such as hosting, domain renewal, or a paid booking service. Request an itemized quote for any extra sections, translations, custom copywriting, or integrations you already know you need.",
          "For a useful estimate, send the offer, one desired action, which materials are ready, any deadline, and what the form should do after someone submits it.",
        ],
        link: { href: landing, label: "See Maestral’s landing page service" },
      },
    ],
    next: { href: contactHref("single-page"), label: "Ask for a landing page quote" },
  },
  {
    path: effective,
    heading: "What makes a service-business landing page effective?",
    title: "How to Build an Effective Service-Business Landing Page",
    description: "Plan a service-business landing page around a clear offer, credible proof, and a form your team can follow up on.",
    sections: [
      {
        heading: "Draft the opening screen in plain language",
        paragraphs: [
          "Say what job you do, who it’s for, and what action the visitor can take. An independent repair shop might use a headline about Mercedes-Benz diagnostics and a button that says “Request service.” Below that, explain which jobs the shop handles and where customers can find it.",
          "Show proof that answers a question the customer actually has. FM Euro Cars uses workshop imagery alongside its services. If you sell interior design services, a small set of completed rooms with the type of work called out can make the scope easier to understand.",
        ],
        link: fm,
      },
      {
        heading: "Test the next step on a phone",
        items: [
          "Open the page from the campaign link or referral link you plan to use. Check that the first heading matches the promise there.",
          "Ask only for information your team needs for the first reply. For a shop, a description of the problem and a way to reply may be enough to start.",
          "Submit a clearly marked test inquiry. Check the confirmation and confirm the message appeared where the team handles requests.",
        ],
        link: { href: landing, label: "Explore landing page design and development" },
      },
    ],
    next: { href: contactHref("single-page"), label: "Tell us about your offer" },
  },
  {
    path: checklist,
    heading: "Landing page SEO checklist",
    title: "Landing Page SEO Checklist Before Launch",
    description: "Verify that a landing page can be discovered and crawled, has useful search metadata, and works for mobile visitors.",
    sections: [
      {
        heading: "Decide whether the page belongs in search",
        paragraphs: [
          "An evergreen service page can answer a searcher’s question on its own. Temporary campaign variants with almost identical content deserve a deliberate canonical or indexing decision. If you need Google to see a noindex directive, allow it to crawl the page.",
        ],
        items: [
          "Open the final URL directly and check that the indexable version returns HTTP 200.",
          "Keep the canonical, sitemap URL, and internal links consistent. Check for accidental noindex directives in HTML and response headers.",
          "Write a distinct title, useful meta description, and descriptive main heading. Include the service details and next action in the page content.",
        ],
      },
      {
        heading: "Check the rendered page and mobile inquiry path",
        paragraphs: [
          "Ensure the important copy and links are available to crawlers. For a repair landing page such as FM Euro Cars, service information, workshop images, and the request link should support the same visitor goal. Size images and reserve their layout space so content stays steady while the page loads.",
          "After launch, use Search Console’s URL Inspection live test on the canonical URL and submit the sitemap. Track whether Google selects the same canonical and whether the page enters the index.",
        ],
        link: fm,
      },
    ],
    service: { href: seo, label: "Explore technical SEO and website performance" },
    next: { href: contactHref("seo"), label: "Ask about a technical SEO review" },
  },
  {
    path: maintenance,
    heading: "What does website maintenance include?",
    title: "What Website Maintenance Includes | Monthly Checklist",
    description: "A practical monthly website maintenance checklist for forms, site updates, small edits, and domain ownership.",
    sections: [
      {
        heading: "Check the paths that bring in business",
        paragraphs: [
          "Open key pages and follow the same steps a visitor would take. On a portfolio like Bognart, load representative project photos and follow the route to request a quote. Submit a labeled test, verify the on-page confirmation, and confirm that the message arrived. Repeat after changing a form provider or inbox.",
        ],
        link: bognart,
      },
      {
        heading: "Separate routine checks from new work",
        items: [
          "Check important links, service hours, and contact details. Batch small approved copy and image edits.",
          "Apply technical updates appropriate to the platform and recheck critical pages after changes.",
          "Record who controls hosting and the domain, where renewals are billed, and which team member can restore the site if needed. Backup routines depend on how the site is hosted.",
          "Scope new features, major redesigns, and recurring SEO content separately.",
        ],
        link: { href: care, label: "See what Maestral Website Care includes" },
      },
    ],
    next: { href: contactHref("website-care"), label: "Ask about a maintenance plan" },
  },
  {
    path: webApp,
    heading: "When does a business need a web app?",
    title: "Website vs. Web App | What Does Your Business Need?",
    description: "Learn when a website and contact form are enough, and when accounts, saved data, and repeatable workflows justify a custom web app.",
    sections: [
      {
        heading: "Describe what people need to come back and do",
        paragraphs: [
          "A website can explain an offer and send an inquiry to your team. Bognart, for example, gives prospects a way to see finished work and request a quote. If those clients also need to sign in later, review private design revisions, and approve changes, that separate workflow could justify an app.",
          "Before scoping an app, write down who uses it, what each person can see or change, and what must be saved for later. A dashboard for several clients also needs rules for permissions, exports, and what should happen when an integration fails.",
        ],
        link: bognart,
      },
      {
        heading: "Start with one repeatable workflow",
        paragraphs: [
          "List the steps people take today and identify the handoff where work slows down or gets lost. Write down the smallest version that would solve it. That might be a private approval screen and an email notification, with reporting or billing added once the workflow is in regular use.",
          "We quote custom web applications once we know the workflow, users, and data sources. If a public website covers the current need, a scoped business site gives you a clear starting point.",
        ],
        link: { href: business, label: "See what a business website can cover" },
      },
    ],
    next: { href: contactHref("web-app"), label: "Tell us about your workflow" },
  },
];
