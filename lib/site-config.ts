export const siteConfig = {
  siteName: "Torey Hancock Web & Server Builds",
  ownerName: "Torey Hancock",
  shortName: "Torey Builds Digital",
  description:
    "Custom websites, business sites, streamer websites, game server websites, and server setup services.",
  shortDescription:
    "Custom website creation for businesses, streamers, gaming communities, server owners, and online brands.",
  contactEmail: "your-email@example.com",
  discordLink: "",
  githubUsername: "LilToreyFTW",
  incomeGoalYearly: "$10K-$20K",
  incomeGoalMonthly: "$500-$600",
  incomeGoalWeekly: "$25-$45",
  incomeGoalDaily: "$18.50-$25.00",
  hourlyRange: "$12.55-$17.50",
  stripeEnabled: true,
  owner: {
    name: "Torey Hancock",
    githubUsername: "LilToreyFTW"
  },
  paymentConfig: {
    currency: "usd",
    depositAmountCents: 2500,
    hourlyMinCents: 1255,
    hourlyMaxCents: 1750,
    defaultHourlyCents: 1500,
    services: [
      {
        id: "website-deposit",
        name: "Website Project Deposit",
        description: "Start your website project with Torey Hancock.",
        amountCents: 2500,
        mode: "payment",
        type: "fixed"
      },
      {
        id: "starter-website",
        name: "Starter Website Payment",
        description: "Simple landing pages, creator pages, or small starter websites.",
        amountCents: null,
        mode: "payment",
        type: "quote"
      },
      {
        id: "business-website",
        name: "Business Website Payment",
        description:
          "Real business websites, restaurants, hardware stores, PC builders, service businesses, and local brands.",
        amountCents: null,
        mode: "payment",
        type: "quote"
      },
      {
        id: "game-server-website",
        name: "Game Server Website Payment",
        description:
          "FiveM, Minecraft, Rust, ARMA Reforger, Minecraft Forge, and server community websites.",
        amountCents: null,
        mode: "payment",
        type: "quote"
      },
      {
        id: "hourly-work",
        name: "Hourly Website Work",
        description: "Website edits, updates, fixes, page changes, and GitHub push work.",
        amountCents: 1500,
        mode: "payment",
        type: "hourly",
        allowedQuantities: [1, 2, 3, 5, 10]
      },
      {
        id: "monthly-maintenance",
        name: "Monthly Website Maintenance",
        description: "Monthly updates, edits, support, and small changes.",
        amountCents: null,
        mode: "subscription",
        type: "subscription"
      }
    ]
  },
  primaryCTA: "Request a Website",
  url: "https://example.com",
  keywords: [
    "website builder",
    "business websites",
    "game server websites",
    "FiveM website",
    "Minecraft server website",
    "streamer website",
    "domain setup",
    "GitHub website setup",
    "website pricing goals",
    "custom website services",
    "server building",
    "Torey Hancock"
  ],
  brandColors: {
    background: "Deep black / dark navy",
    cards: "Dark graphite and navy panels",
    accents: "Electric blue, chrome silver, neon green, and small purple highlights",
    buttons: "Strong gradient buttons",
    text: "White and soft gray"
  }
};
