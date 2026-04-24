# Product #9 — Pet Health Photo Checker (Mobile App)
**Priority:** Build FIFTH (30-45 days, $5-50K/mo ceiling)
**Model:** Freemium subscription $9.99/mo or $49.99/yr

---

## The Problem
Pet owners panic when their dog/cat has a skin rash, eye discharge, wound, or lump. Emergency vet visits cost $300-500. Existing apps are terrible — outdated UI, no AI, wrong answers. Owners want a fast, accurate first opinion before deciding to go to the vet.

## The Buyer
Pet owners (dogs + cats = 90M US households). They spend freely on pets — $150B/yr pet industry. $9.99/mo is 3% of one emergency vet visit.

## Greg's 5-Factor Test — This Nails All 5
1. ✅ Niche that spends money (pet owners are famously spendthrift)
2. ✅ Repeating problem (pets get sick repeatedly, not just once)
3. ✅ Photo/video as input (snap a photo of the condition)
4. ✅ Accuracy matters (wrong answer = sick/dead pet = churn + backlash)
5. ✅ Existing apps are terrible (check App Store — all rated 2-3 stars)

---

## Tech Stack
- **Framework:** React Native (Expo) — one codebase for iOS + Android
- **AI:** GPT-4o vision API (best multimodal, $0.00255/image)
- **Backend:** Supabase (auth + database + storage — free tier)
- **Hosting:** Vercel for API routes
- **Payments:** RevenueCat (handles iOS + Android subscriptions — free up to $2.5K MRR)
- **Push notifications:** Expo Push
- **Apple Dev account:** $99/yr (required for App Store)
- **Total cost:** $99 upfront + $30/mo running

---

## Core Features (MVP)
1. **Photo analysis:** Take/upload photo → GPT-4o identifies condition → plain English explanation
2. **Condition categories:** Skin (rashes, hot spots, lumps), Eyes (discharge, redness), Ears (discharge, smell), Wounds, Paws
3. **Triage guide:** "Go to vet now" / "Monitor at home" / "Book appointment this week"
4. **Pet profiles:** Add multiple pets (name, species, breed, age, weight)
5. **History log:** All past checks with photos + results
6. **Symptom checker:** Text-based for non-visual symptoms (vomiting, lethargy)

## What Makes It Accurate
- System prompt includes vet-reviewed condition descriptions for 50+ common conditions
- Confidence score — if GPT-4o isn't sure, it says so and recommends vet
- Disclaimer on every result: "This is not veterinary advice. Always consult a vet for serious concerns."
- Breed-specific context (some conditions are breed-specific)

---

## 30-Day Day-by-Day Plan

### Week 1 — Build Core (Days 1-7)
- **Day 1:** Set up Expo project. Basic navigation (Home, Scan, History, Profile).
- **Day 2:** Build photo capture + upload flow. Send to GPT-4o. Display raw response.
- **Day 3:** Design the result screen — condition name, severity badge, what to do, when to see vet
- **Day 4:** Build pet profile setup (species, breed, age)
- **Day 5:** Build history screen — past scans with thumbnail + date + condition
- **Day 6:** Polish UI — this matters for App Store conversion. Use clean, calming colors (blue/white/green)
- **Day 7:** Internal testing on 20 real pet photos

### Week 2 — Monetization + Polish (Days 8-14)
- **Day 8:** Integrate RevenueCat — free tier: 3 scans/mo. Pro: unlimited.
- **Day 9:** Build paywall screen — show after 3 scans. "Get unlimited scans for $9.99/mo"
- **Day 10:** Add symptom checker (text-based questions → triage recommendation)
- **Day 11:** Add push notifications — "Time for your pet's monthly health check"
- **Day 12:** App Store screenshots (6 required — most important marketing asset)
- **Day 13:** Write App Store listing — title: "PetCheck: AI Vet Symptom Checker", keywords: "pet health", "dog symptom checker", "cat vet app"
- **Day 14:** Submit to App Store + Google Play

### Week 3 — Launch (Days 15-21)
- **Day 15:** App approved (Apple takes ~24-48hrs now)
- **Day 16:** Post TikTok: "I showed my dog's rash to AI — here's what it said" (film it genuinely)
- **Day 17:** Post in r/dogs, r/cats, r/AskVet: "Built a free AI symptom checker for pets — thoughts?"
- **Day 18:** Reach out to pet influencers on Instagram (10K-100K followers) — offer free Pro for an honest review
- **Day 19:** Submit to Product Hunt
- **Day 20:** Post in Facebook groups: "Dog Owners Community" (500K+ members)
- **Day 21:** First organic App Store downloads + purchases

### Week 4 — Scale (Days 22-30)
- Monitor conversion rate (free → paid). If <5% rewrite paywall.
- Add: breed-specific condition database
- Add: vet finder integration (link to nearest vet via Google Maps)
- Target: 500 downloads, 50 paying ($499 MRR)

---

## Distribution Strategy
1. **TikTok:** "Testing AI on my pet's [condition]" content goes viral. Film real tests.
2. **Reddit:** r/dogs (3M), r/cats (5M), r/AskVet (400K) — genuine helpful posts
3. **Instagram pet influencers:** They love free tools that help their audience
4. **App Store SEO:** "dog symptom checker", "cat health app", "pet vet app" — optimize title + subtitle
5. **YouTube:** "I used AI instead of the vet for a week — here's what happened" — long-tail SEO
6. **Facebook pet groups:** Massive, active, free to post in

---

## Revenue Model
| Plan | Price | Conversion target |
|---|---|---|
| Free | $0 | 3 scans/mo — gets them hooked |
| Monthly | $9.99/mo | 5% of downloads |
| Annual | $49.99/yr | Push on paywall (saves 58%) |
| Lifetime | $149 | Launch promo only |

**Revenue targets:**
- Month 1: 500 downloads, 25 paying = $250 MRR
- Month 2: 2K downloads, 100 paying = $1K MRR
- Month 3: 5K downloads, 250 paying = $2.5K MRR
- Month 6: 20K downloads, 1K paying = $10K MRR
- Month 12: 100K downloads, 5K paying = $50K MRR

---

## Costs
| Item | Cost/mo |
|---|---|
| GPT-4o vision | ~$0.003/scan × 10K scans = $30 |
| Supabase | $0 (free tier up to 500MB) |
| RevenueCat | $0 (free up to $2.5K MRR) |
| Vercel API | $0 (free tier) |
| Apple Dev account | $8.25/mo (=$99/yr) |
| **Total** | **~$40/mo** |

---

## Legal / Safety
- Every result includes: "Not a substitute for veterinary advice"
- Emergency disclaimer: If pet is in distress, go to vet immediately
- No diagnostic claims — "possible condition" not "diagnosis"
- Privacy policy required for App Store
