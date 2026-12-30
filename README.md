# CoolFix Florida - HVAC Booking Platform

Simple, practical booking tool for AC/HVAC repair in markets where demand outstrips supply.

## The Opportunity

Florida (especially Fort Lauderdale, Miami, Tampa, West Palm) and similar Sunbelt cities have high HVAC demand due to heat, older systems, and population growth. Data shows garage door and AC repair as top gaps in many towns, with high Google search volume and CPC ($40-70+). Labor shortage is real — not enough techs for the volume of jobs. Same-day emergency calls are common and profitable.

This is a lightweight matcher: homeowners submit requests, local independent techs claim jobs. You take a cut.

## Profit Model (Practical)

- Charge 15-20% commission on completed jobs, or flat lead fee ($25-50 per claimed job).
- Average AC repair/service call: $200-600.
- Start with 10-20 local techs in one city. 5 jobs/day = solid side income, scales with more cities.
- Low overhead: Vercel free tier + simple Twilio for SMS later.

## Action Plan to Start (Keep It Simple)

1. **Deploy this repo** (see below) — live in <10 minutes.
2. **Pick one ZIP/city**: Start in Fort Lauderdale (333xx) or similar high-search area. Google "AC repair Fort Lauderdale" yourself to confirm volume.
3. **Recruit 5-10 techs**:
   - Facebook groups for HVAC techs, Craigslist, or drive around and talk to vans.
   - Offer free leads for first week, then 15% after.
   - Verify basic license/insurance (Florida requires).
4. **Get customers**:
   - Google Local Services Ads or simple Facebook ads targeting "AC not working".
   - Nextdoor posts, local Facebook groups.
   - SEO: this app can rank for "book AC repair [city]".
5. **Ops**:
   - You or a VA handles quality (call after job).
   - Add Stripe for deposits later.
   - Expand to garage door, plumbing once HVAC works.
6. **Legal**: Form LLC, get basic insurance. Not medical, low risk.

Goal: First paid job within 2 weeks. Validate then automate more.

## Tech (KISS, Clean, Enterprise-ish)

- Next.js App Router
- Tailwind for UI
- In-memory store for demo (swap for Supabase/Postgres in 30 min)
- No auth for MVP — add Clerk/NextAuth later
- Fully deployable on Vercel

### Deploy

```bash
# Clone
git clone https://github.com/martinuke0/hvac-booking-florida
cd hvac-booking-florida
npm install
npm run dev
```

Or push to Vercel: import this repo, done. Free hosting.

### Next Steps to Production

- Add real DB (Supabase free)
- SMS notifications (Twilio)
- Provider login
- Payments (Stripe)
- Map of open jobs

This solves a real problem: homeowners can't get a tech fast, techs waste time on marketing. You connect them and take a fair cut.

Built practical, not overcomplicated. Fork and adapt for other trades or cities. 
