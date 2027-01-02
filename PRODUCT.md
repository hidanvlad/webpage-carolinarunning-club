# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
People in Alba Iulia, mostly checking on a phone a day or two before Saturday, deciding whether to turn up to a group run, often for the first time and often alone. Secondary: regulars checking this week's time and place.

## Product Purpose
Carolina Running Club is a free, all-paces social running club in Alba Iulia, Romania. The site succeeds when someone who has never come shows up on Saturday.

## Positioning
"Connect people, sport & passion." A few laps of the citadel moat that became a community: people wait for each other. The run happens around a star-shaped Vauban citadel, which no neighbouring club has.

## Operating Context
- Instagram (@carolina.running.club) is the primary channel; the week's meeting place is announced there.
- The WhatsApp group is linked from the Instagram bio; the owner has not approved publishing the direct link on the site.

## Capabilities and Constraints
- Seasonal schedule (confirmed by owner 2026-12-31): winter, Saturday 10:00 only. Summer, Saturday 9:00 and Wednesday 20:00 (Framm's Coffee).
- Open decision: exact season boundaries. The site assumes the clock changes (last Sunday of March, last Sunday of October); editable in `data/runs.json`.
- Default meeting place: Obelisc, always with the note that the week's place is confirmed on Instagram.
- Route: 1 or 2 laps of Șanțurile Cetății, about 3 km or 6 km.
- Static site on Netlify, no build step; RSVP uses Netlify Forms (`run-rsvp`).
- Romanian by default, with an English switch.
- RSVP emails are used only for news about runs (confirmed by owner 2027-01-02); the form says so.

## Brand Commitments
- Name: Carolina Running Club. Logo: lowercase "carolina" in a soft retro serif over "RUNNING CLUB" in spaced sans, white on black fading to deep red.
- Voice: warm, plural, informal Romanian, as on Instagram ("hai că poți", "ne vedem sâmbătă").

## Evidence on Hand
- 13 real club photos, March 2026, in `assets/photos/`.
- From Instagram, read 2026-12-31: 2,001 followers; the 19 December 2026 Secret Santa Run was the club's 89th run; Wellness Sunday events (pilates, mobility) with local partners; December runs met at Stadion Cetate, Carolina Mall and Piața Cetății.
- No real member testimonials and no club Strava statistics. Do not fabricate either.
- The homepage shows 89 runs and 2,001 followers as fixed text in `index.html`; refresh them from time to time.

## Product Principles
1. When, where and "can I come?" are answered before anything else.
2. Belonging before performance: no rankings, no paces as status.
3. Show the real people and the real citadel.
4. Never show a claim, quote or number the club has not published.
