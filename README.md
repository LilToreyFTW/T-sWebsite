# Torey Hancock Web & Server Builds

A professional Next.js website for Torey Hancock's custom website-building services, business website setup services, streamer websites, game server websites, and game server setup/building services.

The site is built with:

- Next.js App Router
- TypeScript
- Tailwind CSS
- Reusable components
- Responsive mobile-first layout
- Frontend-only request form ready for future backend integration
- Vercel-ready project structure

## Install Dependencies

```bash
npm install
```

## Run Locally

```bash
npm run dev
```

Then open:

```text
http://localhost:3000
```

## Build for Production

```bash
npm run build
```

## Start Production Build

```bash
npm run start
```

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. Log in to Vercel.
3. Choose "Add New Project".
4. Import the repository.
5. Keep the default Next.js build settings.
6. Deploy.

Vercel should detect the project automatically.

## Edit the Site Title and Owner Info

Open:

```text
lib/site-config.ts
```

Update:

- `siteName`
- `ownerName`
- `shortName`
- `description`
- `contactEmail`
- `discordLink`
- `githubUsername`
- `incomeGoalYearly`
- `incomeGoalMonthly`
- `incomeGoalWeekly`
- `incomeGoalDaily`
- `hourlyRange`
- `brandColors`

Most global branding is pulled from this file.

## Edit Services, FAQs, Requirements, and Form Options

Open:

```text
lib/site-data.ts
```

This file contains:

- Navigation links
- Service lists
- Homepage cards
- Process steps
- Service packages
- Pricing goals
- Hourly range guidance
- GitHub setup steps
- GitHub checklist items
- Game server service details
- Requirement groups
- FAQ questions and answers
- Request form dropdown options

## Customer GitHub Workflow

Customers can use GitHub so Torey can build and push the website files into the customer's own project.

1. Customer creates a GitHub account.
2. Customer creates a repository.
3. Customer adds a README file.
4. Customer adds a `.gitignore` file.
5. Customer invites `LilToreyFTW` as collaborator.
6. Torey accepts the request.
7. Torey pushes the website files.
8. Website can be deployed to Vercel.
9. Domain can be connected after customer purchases one.

The customer owns and manages their GitHub account and repository access. They can remove collaborator access later from the repository settings.

## Stripe Payment Setup

This project includes Stripe Checkout routes, quote payment structure, webhook handling, billing portal scaffolding, and an owner-only dashboard.

1. Create a Stripe account.
2. Get the publishable key from Stripe.
3. Get the secret key from Stripe.
4. Add keys to `.env.local`.
5. Create a webhook endpoint in the Stripe Dashboard:

```text
/api/stripe/webhook
```

6. Add the webhook secret to `.env.local`.
7. Test a payment from `/pay`.
8. Check the owner dashboard at `/owner/login`.
9. Deploy to Vercel.
10. Add production Stripe keys to Vercel environment variables.
11. Configure the production webhook URL after deployment.

Required environment variables are listed in `.env.example`.

Do not commit Stripe secret keys to GitHub. Do not share Stripe secret keys. Do not commit `.env` or `.env.local` files.

Stripe handles payment processing, card collection, balances, payout schedules, and withdrawals inside the connected Stripe account. The website owner dashboard is for tracking records only and does not replace the official Stripe Dashboard.

## Owner Dashboard

Owner routes are:

- `/owner/login`
- `/owner/dashboard`
- `/owner/payments`
- `/owner/projects`
- `/owner/settings`

Set these variables before using owner login:

- `OWNER_EMAIL`
- `OWNER_ADMIN_PASSWORD`
- `ADMIN_SESSION_SECRET`

The basic owner password auth is suitable for a small controlled setup, but should be replaced with Clerk, Auth.js, Supabase Auth, or another production auth provider before scaling. Enable 2FA on Stripe and GitHub.

## Payment Records and Database

No fake payment records are shown. Until `DATABASE_URL` and real persistence are connected, owner payment and project pages show an empty state.

For persistent tracking, connect Prisma or another database and store records from the Stripe webhook. Stripe webhooks are the payment source of truth. Do not fulfill work based only on the customer redirect success page.

## Edit GitHub, Pricing, and Form Details

To change the GitHub collaborator username, open:

```text
lib/site-config.ts
```

Update:

- `githubUsername`

To change pricing goals, income goal display values, or hourly range, update:

- `incomeGoalYearly`
- `incomeGoalMonthly`
- `incomeGoalWeekly`
- `incomeGoalDaily`
- `hourlyRange`

To change service packages, GitHub setup steps, checklist items, navbar links, or form dropdown options, open:

```text
lib/site-data.ts
```

To change the request form fields or future backend submission behavior, open:

```text
components/RequestForm.tsx
```

## Edit Colors and Theme

Open:

```text
tailwind.config.ts
app/globals.css
```

The main visual theme uses a dark premium background, dark cards, electric blue, chrome silver, neon green, and small accent colors.

## Connect a Domain Through Vercel

Customers must purchase and own their own domain name from GoDaddy or another trusted domain provider.

After the domain is purchased:

1. Deploy the website to Vercel.
2. In Vercel, open the project settings.
3. Go to Domains.
4. Add the customer's domain.
5. Vercel will show the DNS records needed.
6. Update the DNS records inside the customer's domain provider account.
7. Wait for DNS propagation.

Customers should avoid sharing passwords unless they understand the risk. It is safer to share DNS records, screen share, or invite limited access through the domain provider when possible.

## Request Form Backend

The request form currently stores data in React state and logs the prepared request to the browser console.

To connect it later:

- Add an API route in `app/api/request/route.ts`
- Send form data from `components/RequestForm.tsx`
- Connect email, a database, or a form handling service

No real emails, payments, or database writes are included yet.

## Domain Ownership Reminder

Customers are responsible for purchasing and owning their own domain name. Torey Hancock can help connect the purchased domain to the website after the customer provides the required domain or DNS details.
