import { siteConfig } from "@/lib/site-config";

export type NavLink = {
  label: string;
  href: string;
};

export type CardItem = {
  title: string;
  description: string;
  items?: string[];
  href?: string;
  eyebrow?: string;
};

export type FAQItem = {
  question: string;
  answer: string;
};

export type IncomeGoal = {
  label: string;
  value: string;
  description: string;
};

export type PricingPackage = {
  title: string;
  bestFor: string;
  includes: string[];
  priceNote: string;
  valueRange?: string;
};

export type GitHubSetupStep = {
  step: number;
  title: string;
  description: string;
  examples?: string[];
};

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Pay", href: "/pay" },
  { label: "Business Websites", href: "/business-websites" },
  { label: "Server Building", href: "/server-building" },
  { label: "Streamer Websites", href: "/streamer-websites" },
  { label: "Pricing & Goals", href: "/pricing-goals" },
  { label: "GitHub Setup", href: "/github-setup" },
  { label: "Domain Setup", href: "/domain-setup" },
  { label: "Requirements", href: "/requirements" },
  { label: "FAQ", href: "/faq" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Request Website", href: "/request" }
];

export const whatIBuild: CardItem[] = [
  {
    title: "Business Websites",
    description:
      "Professional websites for small businesses, local services, online brands, stores, and new business owners.",
    items: ["Home, services, products, contact, FAQ, gallery, booking, and quote request pages."],
    href: "/business-websites"
  },
  {
    title: "Game Server Websites",
    description:
      "Community websites for server owners who need a clean hub for rules, staff, applications, updates, and Discord info.",
    items: ["FiveM, Minecraft, Minecraft Forge, Rust, ARMA Reforger, and custom communities."],
    href: "/server-building"
  },
  {
    title: "Streamer & Creator Websites",
    description:
      "Brand pages for creators who need one place for links, schedules, clips, sponsors, merch, and community info.",
    items: ["Twitch, Kick, YouTube, creator brands, Discord communities, and sponsor contact pages."],
    href: "/streamer-websites"
  },
  {
    title: "PC Builder / Computer Sales Websites",
    description:
      "Websites for real computer builders and computer service businesses with legal permission to sell or service PCs.",
    items: ["Build showcases, repair services, quote forms, warranty/policy info, and product-style pages."],
    href: "/requirements"
  },
  {
    title: "Restaurant Websites",
    description:
      "Simple, polished restaurant pages for menus, hours, location, contact info, photos, specials, and announcements.",
    items: ["Menu pages, location details, catering info, contact forms, and social links."],
    href: "/services"
  },
  {
    title: "Hardware Store Websites",
    description:
      "Local store websites built to explain what you sell, where customers can find you, and how to contact your team.",
    items: ["Departments, brands carried, services, seasonal promos, hours, and contact pages."],
    href: "/services"
  },
  {
    title: "Custom Online Brand Websites",
    description:
      "Starter or full websites for brands that need a professional home base before adding larger systems later.",
    items: ["Brand story, offer pages, contact forms, portfolio areas, and launch-ready content sections."],
    href: "/services"
  },
  {
    title: "Community Websites",
    description:
      "Sites for online groups, clubs, Discord communities, creator communities, and server teams.",
    items: ["Rules, staff, applications, announcements, events, resources, and community guidelines."],
    href: "/services"
  }
];

export const incomeGoals: IncomeGoal[] = [
  {
    label: "Year",
    value: siteConfig.incomeGoalYearly,
    description: "Target yearly service income from affordable website and setup work."
  },
  {
    label: "Month",
    value: siteConfig.incomeGoalMonthly,
    description: "Target monthly service income from quote-based customer projects."
  },
  {
    label: "Week",
    value: siteConfig.incomeGoalWeekly,
    description: "Target weekly service income from smaller builds, edits, or setup work."
  },
  {
    label: "Day",
    value: siteConfig.incomeGoalDaily,
    description: "Target daily service-value goal across active website work."
  },
  {
    label: "Hour Worked",
    value: siteConfig.hourlyRange,
    description: "Estimated hourly work-value range for customer website tasks."
  }
];

export const pricingPackages: PricingPackage[] = [
  {
    title: "Starter Website Setup",
    bestFor: "Best for simple personal, streamer, or small business landing pages.",
    includes: ["Basic layout", "Homepage", "Contact section", "Simple service info"],
    priceNote: "Quote required"
  },
  {
    title: "Small Business Website",
    bestFor: "Best for restaurants, hardware stores, service businesses, PC builders, and local brands.",
    includes: ["Multiple pages", "Business info", "Contact form UI", "FAQ", "Domain setup help"],
    priceNote: "Quote required"
  },
  {
    title: "Game Server Website",
    bestFor:
      "Best for FiveM, Minecraft, Rust, ARMA Reforger, Minecraft Forge, and gaming communities.",
    includes: ["Rules page", "Applications page", "Staff page", "Discord section", "Updates page", "Server info"],
    priceNote: "Quote required"
  },
  {
    title: "Full Custom Website",
    bestFor: "Best for customers who need custom pages, unique layouts, branding, and multiple sections.",
    includes: ["Advanced planning", "Custom UI", "Custom copy layout", "Deployment guidance"],
    priceNote: "Quote required"
  },
  {
    title: "Hourly Work Option",
    bestFor: "Best for edits, fixes, updates, page changes, layout adjustments, and GitHub push updates.",
    includes: ["Small edits", "Fixes", "Layout updates", "Page changes", "Repository push updates"],
    priceNote: "Quote required before work starts",
    valueRange: `${siteConfig.hourlyRange} per hour worked`
  }
];

export const githubSetupSteps: GitHubSetupStep[] = [
  {
    step: 1,
    title: "Create a GitHub Account",
    description:
      "Go to GitHub and create a free account. Use an email address you can access because GitHub may ask you to verify it."
  },
  {
    step: 2,
    title: "Create a New Repository",
    description:
      "After logging in, create a new repository. A repository is the project folder where your website files will go.",
    examples: ["my-business-website", "my-streamer-website", "my-server-website", "my-company-site"]
  },
  {
    step: 3,
    title: "Keep Repository Public or Private",
    description:
      "Private is recommended if you do not want others to see the website files while the site is being built. Public can be used if you do not mind the code being visible."
  },
  {
    step: 4,
    title: "Add an Empty README File",
    description:
      "When creating the repository, check the option to add a README file. This creates the first basic file inside the project."
  },
  {
    step: 5,
    title: "Add a .gitignore File",
    description:
      "Add a .gitignore file so the project can ignore files that should not be uploaded. If GitHub gives you an option for a template, choose Node or Next.js if available."
  },
  {
    step: 6,
    title: "Create the Repository",
    description: "Click Create Repository. Your empty website project is now ready."
  },
  {
    step: 7,
    title: "Invite Torey as a Collaborator",
    description:
      "Go to your repository settings and invite Torey Hancock's GitHub account as a collaborator."
  },
  {
    step: 8,
    title: "Send the Collaborator Invite",
    description: `Enter the username ${siteConfig.githubUsername} in the collaborator invite box and send the invite.`
  },
  {
    step: 9,
    title: "Torey Accepts the Email Request",
    description:
      "Torey will receive the collaborator request by email or GitHub notification. After accepting it, he can build your website and push the completed files back into your GitHub repository."
  },
  {
    step: 10,
    title: "Torey Pushes the Website Files",
    description:
      "Once accepted as a collaborator, Torey can upload/push your completed website files into your repository. After that, the website can be connected to Vercel and your domain."
  }
];

export const githubChecklistItems = [
  "You created a GitHub account",
  "You verified your email",
  "You created a repository",
  "You added a README file",
  "You added a .gitignore file",
  `You invited ${siteConfig.githubUsername} as collaborator`,
  "You sent Torey your project details",
  "You bought your own domain if you want a custom domain connected"
];

export const githubProjectDetails = [
  "GitHub repository link",
  "Website name",
  "Business/server/brand name",
  "Domain name if already purchased",
  "Website type",
  "Desired pages/tabs",
  "Site colors",
  "Logo/images if available",
  "Contact details",
  "Social links",
  "Business license confirmation if business-related",
  "PC business/license confirmation if PC building/sales-related"
];

export const processSteps = [
  {
    title: "Tell Torey What You Want Built",
    description:
      "Share the website purpose, who it is for, what pages you want, and what the finished site should help people do."
  },
  {
    title: "Purchase Your Own Domain",
    description:
      "Buy and keep ownership of your domain through GoDaddy or another trusted provider before domain connection."
  },
  {
    title: "Provide Details, Pages, and Colors",
    description:
      "Send business info, brand colors, page ideas, images, logos, contact details, social links, and any required legal details."
  },
  {
    title: "Torey Builds the Website",
    description:
      "The site is built around the information you provide, with clean layout, mobile-friendly sections, and professional copy."
  },
  {
    title: "Connect the Domain",
    description:
      "After the website is ready, Torey can help point your purchased domain to the completed website using DNS settings."
  }
];

export const servicePackages: CardItem[] = [
  {
    title: "Starter Website",
    eyebrow: "Contact for quote",
    description:
      "A focused website for a new business, brand, creator, or community that needs a clean online presence.",
    items: ["Core pages", "Mobile-friendly layout", "Basic contact flow", "Domain connection support"]
  },
  {
    title: "Business Website",
    eyebrow: "Quote required",
    description:
      "A professional site for restaurants, hardware stores, service businesses, PC builders, or local companies.",
    items: ["Business-focused pages", "Clear services or products", "Contact/quote form UI", "Policy and FAQ sections"]
  },
  {
    title: "Gaming Community Website",
    eyebrow: "Quote required",
    description:
      "A community hub for FiveM, Minecraft, Rust, ARMA Reforger, or other server communities.",
    items: ["Rules and staff pages", "Application pages", "Store/donation info page", "Discord section"]
  },
  {
    title: "Streamer Website",
    eyebrow: "Contact for quote",
    description:
      "A creator brand page with streaming links, schedule sections, sponsor contact info, and community links.",
    items: ["Social links", "Schedule", "Clips or content sections", "Merch/sponsor info if needed"]
  },
  {
    title: "Server Build Consultation",
    eyebrow: "Quote required",
    description:
      "Planning and setup guidance for server owners who need help organizing features, rules, and community structure.",
    items: ["Server scope review", "Feature planning", "Rules and staff structure", "Website needs review"]
  },
  {
    title: "Full Custom Build",
    eyebrow: "Quote required",
    description:
      "A larger custom project for businesses, brands, creators, or communities with more detailed site needs.",
    items: ["Custom sections", "Multiple page types", "Advanced intake planning", "Launch and domain guidance"]
  }
];

export const gameServerPreview: CardItem[] = [
  {
    title: "Server Setup",
    description:
      "Project planning and setup support for FiveM, Minecraft, Minecraft Forge, Rust, and ARMA Reforger communities.",
    items: ["FiveM setup", "Minecraft setup", "Forge server guidance", "Rust setup guidance", "ARMA Reforger info"]
  },
  {
    title: "Community Website Setup",
    description:
      "A public website that helps players understand your server, rules, staff, applications, updates, and community links.",
    items: ["Rules page", "Staff page", "Application pages", "Updates", "Community guidelines"]
  },
  {
    title: "Discord and Store Info",
    description:
      "Sections for Discord invites, store/donation information, and community notices when the customer provides the details.",
    items: ["Discord integration section", "Donation/store information page", "Whitelist and ban appeal pages"]
  }
];

export const detailedServices: CardItem[] = [
  {
    title: "Business Website Builds",
    description:
      "For restaurants, hardware stores, local services, product businesses, PC building businesses, online startups, and small businesses.",
    items: ["Home", "About", "Services", "Products", "Menu", "Contact", "FAQ", "Gallery", "Application form", "Booking/contact form"],
    href: "/business-websites"
  },
  {
    title: "Game Server Website Builds",
    description:
      "For FiveM, Minecraft, Minecraft Forge, Rust, ARMA Reforger, and other gaming communities that need a serious online hub.",
    items: [
      "Home",
      "Server Rules",
      "Staff Team",
      "Applications",
      "Whitelist Application",
      "Ban Appeal",
      "Store Info",
      "Discord Info",
      "Server Status",
      "Updates",
      "Community Guidelines"
    ],
    href: "/server-building"
  },
  {
    title: "Streamer Website Builds",
    description:
      "For Twitch streamers, Kick streamers, YouTubers, and content creators who want a polished brand page.",
    items: [
      "Home",
      "About Creator",
      "Streaming Schedule",
      "Social Links",
      "Clips",
      "Merch Info",
      "Sponsorship Info",
      "Contact",
      "Community Discord"
    ],
    href: "/streamer-websites"
  },
  {
    title: "PC Builder / Computer Sales Websites",
    description:
      "For legitimate PC builders and computer service businesses that can legally sell or service computers, desktops, laptops, parts, and related services.",
    items: [
      "Home",
      "Custom Builds",
      "Gaming PCs",
      "Basic Desktops",
      "Laptops",
      "Repair Services",
      "Contact",
      "Quote Request",
      "Warranty/Policy Info"
    ],
    href: "/requirements"
  },
  {
    title: "Domain Connection Help",
    description:
      "Customers purchase their domain first. Torey can help connect it to a Vercel-deployed website once DNS details or safe registrar access are available.",
    items: [
      "Customer-owned domain",
      "Vercel deployment",
      "DNS guidance",
      "Registrar settings review",
      "Propagation timing explained",
      "Domain ownership stays with customer"
    ],
    href: "/domain-setup"
  }
];

export const serverBuilds: CardItem[] = [
  {
    title: "FiveM",
    description:
      "Server setup planning, resource organization, framework setup, and community website support for FiveM communities.",
    items: [
      "Server setup",
      "Resource organization",
      "QBCore/Qbox-style framework planning",
      "Loading screen setup",
      "Discord links",
      "Rules pages",
      "Staff pages",
      "Application pages"
    ]
  },
  {
    title: "Minecraft",
    description:
      "Vanilla or plugin-based server setup guidance with a community website for rules, applications, and announcements.",
    items: ["Vanilla server setup", "Plugin server setup", "Community website", "Rules/application pages"]
  },
  {
    title: "Minecraft Forge",
    description:
      "Modded server setup guidance with a clear modpack information page, rules, and community hub.",
    items: ["Modded server setup guidance", "Modpack info page", "Server rules", "Community hub"]
  },
  {
    title: "Rust",
    description:
      "Server setup guidance and public pages for wipe schedules, staff, rules, and community information.",
    items: ["Server setup guidance", "Rules page", "Community page", "Wipe schedule page", "Staff page"]
  },
  {
    title: "ARMA Reforger",
    description:
      "Community website and server information pages for ARMA Reforger groups that need rules, mod lists, and applications.",
    items: ["Server page", "Rules", "Mod list", "Community info", "Application forms"]
  }
];

export const businessWebsiteTypes: CardItem[] = [
  {
    title: "Local Business Sites",
    description:
      "Restaurants, hardware stores, local stores, service providers, and businesses that need customers to understand what they offer.",
    items: ["Location and hours", "Services or products", "Contact forms", "Menu or catalog-style pages"]
  },
  {
    title: "Professional Brand Sites",
    description:
      "Online businesses, brand pages, portfolio pages, and startup websites built around clear messaging and easy contact.",
    items: ["Brand story", "Offer sections", "Portfolio or gallery", "FAQ and contact pages"]
  },
  {
    title: "PC Sales and Computer Service Sites",
    description:
      "Websites for real PC builders and computer sales or service businesses that have the required legal authority.",
    items: ["Custom builds", "Gaming desktops", "Laptops", "Repair services", "Quote request forms"]
  }
];

export const streamerFeatures: CardItem[] = [
  {
    title: "Creator Home Base",
    description:
      "A polished website for Twitch, Kick, YouTube, or multi-platform creators who want one professional link for fans and sponsors.",
    items: ["About creator", "Social links", "Stream schedule", "Clips and video sections"]
  },
  {
    title: "Community and Brand Sections",
    description:
      "Make it easier for viewers to find your Discord, follow your platforms, read about your brand, and contact you.",
    items: ["Community Discord", "Sponsor contact", "Merch info if needed", "Brand panels"]
  },
  {
    title: "Growth-Ready Layout",
    description:
      "Start simple, then add sections later as your content, merch, sponsor needs, or community grows.",
    items: ["Flexible pages", "Clear CTAs", "Mobile-friendly design", "Contact forms"]
  }
];

export const domainChecklist = [
  "Domain name purchased",
  "Registrar login available or DNS records ready to share",
  "Business name",
  "Website name",
  "Desired pages/tabs",
  "Brand colors",
  "Logo/images if available",
  "Contact email",
  "Social links",
  "Any required business license details if applicable"
];

export const requirementGroups: CardItem[] = [
  {
    title: "Basic Website Details",
    description: "Customers should know what they want the website to say, show, and help visitors do.",
    items: [
      "Website name",
      "Website purpose",
      "Short business/brand description",
      "Desired pages/tabs",
      "Preferred colors",
      "Logo/images if available",
      "Contact info",
      "Social media links"
    ]
  },
  {
    title: "Domain Requirement",
    description:
      "Customers must purchase and own their own domain name from GoDaddy or another trusted provider before connection.",
    items: ["Domain name", "Domain provider", "DNS access or safe DNS sharing", "Domain ownership remains with the customer"]
  },
  {
    title: "Business License Requirement",
    description:
      "For real business websites, customers should have the correct legal permission for their business type.",
    items: [
      "LLC, business license, permit, or legal approval where required",
      "Accurate business details",
      "Permission to sell products/services listed on the website"
    ]
  },
  {
    title: "PC Builder Requirement",
    description:
      "PC building and computer sales websites are only for real builders or businesses legally allowed to sell or service computers.",
    items: [
      "Actually know how to build computers",
      "Have legal authority to sell computers or services",
      "Have a business license, LLC, or similar approval where required",
      "Provide accurate product/service details"
    ]
  },
  {
    title: "Gaming Server Requirement",
    description:
      "Server owners should provide clear server details so the website and setup match the community.",
    items: [
      "Server name",
      "Game type",
      "Server rules",
      "Staff info",
      "Discord invite",
      "Application forms wanted",
      "Server description",
      "Store/donation info if applicable",
      "Branding colors/logos"
    ]
  }
];

export const faqItems: FAQItem[] = [
  {
    question: "Do I need to buy my own domain?",
    answer:
      "Yes. Customers must purchase and own their own domain from GoDaddy or another trusted domain provider."
  },
  {
    question: "Can Torey connect my domain to the website?",
    answer:
      "Yes. After your website is built, Torey can help connect your domain to the website using the required DNS settings."
  },
  {
    question: "Can I request a website for any type of business?",
    answer:
      "Yes, as long as the business purpose is legitimate and you have the correct license, LLC, permit, or legal approval required for your business type."
  },
  {
    question: "Can I request a PC building or PC selling website?",
    answer:
      "Yes, but you must actually know how to build computers and have legal permission, a license, LLC, or business approval to sell computers, laptops, desktops, gaming PCs, or related services."
  },
  {
    question: "Do you build gaming server websites?",
    answer:
      "Yes. Torey can build websites for FiveM, Minecraft, Minecraft Forge, Rust, ARMA Reforger, and other communities."
  },
  {
    question: "Do you build the actual game server too?",
    answer:
      "Server setup may be available depending on the game, requested features, and project scope. A quote is required."
  },
  {
    question: "Can streamers get websites?",
    answer:
      "Yes. Streamers can request websites with social links, schedule sections, clips, sponsorship contact pages, Discord links, and branding sections."
  },
  {
    question: "Do you provide hosting?",
    answer:
      "The website should be deployable to Vercel. Hosting details can be discussed per project."
  },
  {
    question: "How long does a project take?",
    answer:
      "Project time depends on the size of the website, number of pages, content provided, and domain setup."
  },
  {
    question: "What do I need before requesting?",
    answer:
      "You should know your website name, purpose, colors, pages/tabs, domain status, contact details, and business requirements."
  }
];

export const projectTypes = [
  "Business Website",
  "Game Server Website",
  "Streamer Website",
  "PC Builder Website",
  "Restaurant Website",
  "Hardware Store Website",
  "Online Store Style Website",
  "Portfolio Website",
  "Other Custom Website"
];

export const domainStatuses = ["Yes", "No", "Planning to buy one"];

export const githubAccountStatuses = ["Yes", "No", "I need help setting one up"];

export const githubCollaboratorStatuses = ["Yes", "Not yet", "I need help"];

export const repositoryFileStatuses = ["Yes", "No", "Not sure"];

export const budgetRanges = ["Under $50", "$50-$100", "$100-$250", "$250-$500", "$500+", "Need quote"];

export const preferredPaymentTypes = [
  "Deposit first",
  "Full project payment",
  "Hourly work",
  "Monthly maintenance",
  "Need quote"
];

export const paymentStatuses = ["No", "Yes, deposit", "Yes, full payment", "Waiting for quote"];

export const domainProviders = [
  "GoDaddy",
  "Namecheap",
  "Google Domains/Squarespace Domains",
  "Cloudflare",
  "Other"
];
