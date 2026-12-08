# Color Block Jam (Rollic Games): monetisation and marketing / user acquisition

Research date: 8 December 2026.

**Method caveat for the report writer.** This session's network blocked direct page fetches (play.google.com, apps.apple.com, pocketgamer.biz, mobidictum.com, globalgamesforum.com, appgrowing.net all failed to resolve). Every finding below therefore rests on web-search result extracts of the cited pages, not on a full read of the page. Figures are quoted as the search extracts gave them; wording is paraphrased, not verbatim. Store prices and data-safety entries in particular should be re-checked on the live listings before publication. No GBP price list could be retrieved at all.

Identity: Android package `com.GybeGames.ColorBlockJam`; iOS app ID 6504332779. Developed by Gybe Games (Istanbul), published by Rollic (owned by Zynga, owned by Take-Two Interactive). Released summer 2024.

## 1. Monetisation model and price points (IAP vs ads, coins, remove-ads, bundles, passes)

### Takeaway
Color Block Jam is a hybrid-casual game that earns from both in-app purchases and ads, with Rollic saying IAP is the larger share; it is not ad-free. The US App Store lists coin packs from $1.99 to $54.99, a "No Ads" purchase at $7.99 and a "Fail Offer" at $4.99, and a third-party page puts the overall range at $0.99 to $179.99 per item.

### Cited Findings
- Rollic's VP of gaming Utku Erdinç told PocketGamer.biz that ad revenue sits on top of IAP and that purchases make up the larger share of earnings. No percentage split was given in the extract. — [PocketGamer.biz](https://www.pocketgamer.biz/how-rollic-scored-a-100m-hybridcasual-hit-by-ideating-1000-games-a-month/)
- US App Store IAP list (as surfaced in search, date of capture unknown): Coin Pack 1 $1.99; Coin Pack 2 $7.99; Coin Pack 3 $14.99; Coin Pack 4 $29.99; Coin Pack 5 $54.99; No Ads $7.99; Fail Offer $4.99. — [App Store US](https://apps.apple.com/us/app/color-block-jam/id6504332779)
- A third-party "is it free" page gives the Android IAP range as $0.99 to $179.99 per item for coins and bundles. — [freestuffcrazy.com](https://freestuffcrazy.com/android-apps/com.GybeGames.ColorBlockJam/color-block-jam)
- Gamigion's economy breakdown (about 17 months old at research date, so roughly mid-2025): base price 1,000 coins for $1.99; 100,000 coins for $99.99, described as 199% extra value; implied per-unit booster costs of Time Freeze $0.60, Rocket $0.93, Hammer $2.80, Color Vacuum $3.80; a 5-life refill worth $1.80 ($0.36 per life); the fail offer rated at 219% value. — [Gamigion, Color Block Jam Economy](https://www.gamigion.com/color-block-jam-economy/)
- Gamigion states the game sells infinite lives, coins and boosters, alongside rewarded ads that earn coins. — [Gamigion](https://www.gamigion.com/color-block-jam-is-the-most-successful-new-puzzle-in-2025/)
- Industry coverage summarised in search describes the offer set as ad-free bundles, direct coin purchases, coin-plus-booster bundles and a Battle Pass. — [Gamesforum Intelligence hypercasual report, via InvestGame](https://investgame.net/wp-content/uploads/2025/07/Gamesforum-Intelligence-Hypercasual-Gaming-Report.pdf)
- A Gamigion review of the first 50 levels cites a $1.99 ad-removal purchase priced below the entry coin pack. This conflicts with the $7.99 "No Ads" on the US App Store listing; the difference may be a discounted or regional offer, or a price change over time. — [Gamigion](https://www.gamigion.com/?p=30530); contradicted by [App Store US](https://apps.apple.com/us/app/color-block-jam/id6504332779)
- Balancy's review of the first ~50 levels (13 March 2026) found an ad-removal offer, a Valentine's Day bundle and a watch-an-ad-for-coins reward all on the main screen early on. Balancy sells offer-design tooling, so its critique is not neutral. — [Balancy](https://balancy.co/blog/2026/03/13/color-block-jam-puzzle-ux-monetization-review/)
- Ad formats observed in a player's recorded playthrough (iPhone, Türkiye App Store, 20 to 23 November 2026): rewarded "X2 Coins" button first seen at level 15; banner and first interstitial at level 19; banner present in 98.3% of gameplay frames from levels 20 to 100. — [GitHub, dorukozcan/color-block-jam-first-100](https://github.com/dorukozcan/color-block-jam-first-100)
- A Chinese-language wiki entry claims the Android version shows banner ads but no interstitials while iOS has many interstitials. Unverified and undated. — [Baidu wiki](https://baike.baidu.com/en/item/Color%20Block%20Jam/5147735)
- Google Play UK listing marks the game as having in-game purchases. — [Google Play UK](https://play.google.com/store/apps/details?id=com.GybeGames.ColorBlockJam&hl=en-gb&gl=gb)

### Inferences
- The price ladder ($1.99 entry, $4.99 fail offer, $7.99 no-ads, up to $54.99 to $99.99 coin packs, with a reported ceiling of $179.99) follows the standard casual-puzzle structure rather than the old hypercasual ad-only model.
- Reported ad start points differ (level 14, 15, 19 or 25 depending on source), which is consistent with A/B testing, platform or region differences, or changes across versions.

### Gaps
- No Google Play IAP price list and no GBP prices were retrievable; play.google.com and apps.apple.com were unreachable. The Play "per item" price range in GBP is unknown.
- No evidence found of an auto-renewing subscription. This is absence of evidence, not confirmation that none exists.
- Battle Pass price and structure not found.
- No source gave the IAP/ad revenue percentage split.

## 2. Lives, timer, coin and continue economies

### Takeaway
The timer is the main spending pressure: when it runs out the game offers +20 seconds for 900 coins, while a level win pays about 40 coins, so one continue costs roughly 22 level wins or about $1.80 of coins at the entry rate. A $4.99 real-money "fail offer" sits beside the coin continue and is estimated by Gamigion to have generated about $10M in a year.

### Cited Findings
- First continue after a time-out is +20 seconds for 900 coins. At level 71 a second-chance screen offered +65 seconds in total plus 3 rockets for the same 900 coins. Real-money packs are shown beside these offers. The author recorded six time-outs across the first 100 levels and spent no money. — [GitHub, dorukozcan/color-block-jam-first-100](https://github.com/dorukozcan/color-block-jam-first-100)
- A separate case-study repository describes the fail flow as: Continue buys +20 seconds for 900 coins, rising by 1,000 coins for each further continue in the same attempt, with the button turning red when the wallet cannot pay. This is a developer's reconstruction, not official documentation. — [GitHub, Kutanarcan/ColorBlockJamCaseStudy](https://github.com/Kutanarcan/ColorBlockJamCaseStudy)
- Player reviews report 40 coins for passing a level, or 80 after watching an ad, against a 900-coin continue. — [appsrankings.com review aggregation](https://appsrankings.com/app/6504332779/color-block-jam)
- Other in-game coin prices cited: Color Vacuum power-up 1,900 coins; a reviewer says the Hammer "now costs" 1,400 coins, suggesting prices have been raised. — [freestuffcrazy.com](https://freestuffcrazy.com/android-apps/com.GybeGames.ColorBlockJam/color-block-jam); [appsrankings.com](https://appsrankings.com/app/6504332779/color-block-jam)
- Gamigion reports the $4.99 fail offer (continue with extra time) generated about $10M in a year, 21% of total revenue and 27% of first purchases. These are third-party estimates. — [Gamigion](https://www.gamigion.com/fail-offer-in-color-block-jam-generated-10m-last-year-alone/)
- Global Games Forum describes monetisation as staged: ads are held back early, the "Failed Level Pack" is the first IAP introduced, and it is pushed harder as the player accumulates failures. — [Global Games Forum](https://www.globalgamesforum.com/news/color-block-jam-the-art-of-monetization-in-stages)
- The fail screen combines a bundle upsell, an ad option, a coin-spend option and a life cost if the player declines. Level-complete buttons show prices in a way that a Balancy-linked critique calls confusing. — [Gamigion, What's Wrong with Color Block Jam Puzzle?](https://www.gamigion.com/whats-wrong-with-color-block-jam-puzzle/)
- One reviewer notes the timer does not start until the first block is moved, so the board can be studied for free. Another complains there is no watch-an-ad option to continue, only the 900-coin payment. — [appsrankings.com](https://appsrankings.com/app/6504332779/color-block-jam)
- Gamigion's level deconstruction of levels 1 to 300 argues the timer creates the tension that shapes how wins and fails feel. — [Gamigion Substack](https://gamigion.substack.com/p/color-block-jam-level-deconstruction)
- A free-app review site says timers push players toward spending at harder levels and that several reviewers report billing problems with unresolved support. — [freestuffcrazy.com](https://freestuffcrazy.com/android-apps/com.GybeGames.ColorBlockJam/color-block-jam)
- An automated review-sentiment audit labels user sentiment "frustrated", citing ad frequency and monetisation pressure. Low reliability (AI-generated). — [marlvel.ai](https://marlvel.ai/api/llm/apps/games/color-block-jam)

### Inferences
- At 40 coins per win and 900 per continue, the coin faucet is too small to fund continues from play alone; the continue price is set against bought coins (900 coins is about $1.79 at $1.99 per 1,000).
- The escalating continue price within one attempt (900, then 1,900, and so on, per the case study) and the richer second offer at the same 900 coins both look like tuned conversion levers at the moment of near-success.

### Gaps
- Number of lives, regeneration time and life-refill coin price were not confirmed from a primary source (only Gamigion's $0.36-per-life valuation).
- No verified data on where difficulty spikes fall or on fail rates per level.

## 3. Live-ops and events

### Takeaway
Rollic says it ships new features and events every fortnight on top of 1,000-plus levels (fan sites now list more than 2,700). Named retention features include daily rewards, a reward-streak event ("Pilot's Drop"), a Lava-Quest-style event ("Canyon Chase") and a Battle Pass.

### Cited Findings
- More than 1,000 levels, with new features and events every fortnight, per Rollic's VP of gaming. — [PocketGamer.biz](https://www.pocketgamer.biz/how-rollic-scored-a-100m-hybridcasual-hit-by-ideating-1000-games-a-month/)
- A fan walkthrough site advertises solutions for levels 1 to 2,757, indicating the level count at late 2026. — [colorblockjam.org](https://www.colorblockjam.org/en)
- A Medium analysis lists the main retention features as daily rewards, Pilot's Drop (a reward streak), Canyon Chase (a Lava Quest equivalent) and a Battle Pass. Single opinion piece. — [Medium, Elif Ece Kuşku](https://medium.com/@elifecekusku/color-block-jam-evolution-of-puzzle-genre-e51c517d8a21)
- Daily rewards run on a 24-hour cooldown rather than a fixed daily reset. — [Balancy](https://balancy.co/blog/2026/03/13/color-block-jam-puzzle-ux-monetization-review/)
- A fan site says seasonal events offer themed levels and typically run one to two weeks. Unverified. — [colorblockjam.pro](https://colorblockjam.pro/)
- Seasonal bundles observed: a Valentine's Day bundle on the main screen in early 2026. — [Balancy](https://balancy.co/blog/2026/03/13/color-block-jam-puzzle-ux-monetization-review/)
- Take-Two said on its Q2 FY2026 call (November 2025) that the game continues to engage and grow its audience with new features and levels. — [Motley Fool transcript](https://www.fool.com/earnings/call-transcripts/2025/11/27/take-two-ttwo-q2-2026-earnings-call-transcript/)
- Industry context: Naavik reports live-ops events per game rose from 73 to 89 per month during 2025. Not specific to Color Block Jam. — [Naavik](https://naavik.co/weekly-digest/tis-the-season-holiday-live-ops-in-2026/)

### Inferences
- The feature set (win streak, Lava-Quest clone, pass) copies the Royal Match / Dream Games live-ops template, which fits the "hybrid-casual moving toward casual" description analysts use.

### Gaps
- No confirmation of teams, tournaments or leaderboards. Several similarly named clone games have season passes and were excluded.
- No event calendar, pass price or reward tables found.

## 4. Marketing and user acquisition

### Takeaway
The game was scaled with heavy paid UA built on plain gameplay videos, typically showing an unsolved or failing level, with AppLovin, Mintegral and Facebook named as the top networks. No source gives the paid-versus-organic install split or the UA budget, and no regulator action or verified misleading-ad finding against this specific game was found.

### Cited Findings
- A Gamesforum Intelligence report says Rollic's ads drove more than 17.5 million installs and more than $23 million in revenue within three months, and describes a high-budget UA strategy. — [Gamesforum Intelligence report, via InvestGame](https://investgame.net/wp-content/uploads/2025/07/Gamesforum-Intelligence-Hypercasual-Gaming-Report.pdf)
- Segwise's creative breakdown says the top creatives are 100% gameplay-focused with the level left intentionally unsolved, and repeats the 17.5M downloads / $23M in three months figures. — [Segwise](https://segwise.ai/blog/color-block-jam-creative-strategy-breakdown)
- Other analysis notes side-play ads and influencer-style content exist, but the highest-impression creatives are straightforward gameplay. Later creatives add low-poly animated characters, embellished blocks, camera shakes and zooms, and TikTok-style skits unrelated to the game before the gameplay. — [Foxadvert](https://foxadvert.com/en/digital-marketing-blog/how-color-block-jam-redefined-casual-game-success); [Segwise](https://segwise.ai/blog/color-block-jam-creative-strategy-breakdown)
- AppGrowing counted 1,039 ads across 35 regions and 8 ad platforms, mostly in-feed formats, and more than 490 ads live on 30 January (2025). — [AppGrowing](https://appgrowing.net/blog/en/colorblockjam)
- Insightrackr lists the top ad networks as AppLovin 25.85%, Mintegral 22.58% and Facebook 9.72%. The page does not say whether these are shares of creatives, impressions or spend; data roughly from spring 2026. — [Insightrackr](https://blog.insightrackr.com/en/docs/ColorBlockjamIntelligence)
- Mobbo estimated 1.57M Google Play installs over 30 days (late October 2026 snapshot). Third-party estimate. — [Mobbo](https://mobbo.com/Android/App/com.GybeGames.ColorBlockJam/23128185)
- PocketGamer.biz reports 10% D90 retention for the game and Rollic's view that fewer downloads are now needed to keep a game economy healthy than two years earlier. — [PocketGamer.biz](https://www.pocketgamer.biz/how-rollic-scored-a-100m-hybridcasual-hit-by-ideating-1000-games-a-month/)
- Apple featured the game in its 2025 US top free games list, per Take-Two's Q3 FY2026 call (February 2026). — [Motley Fool transcript](https://www.fool.com/earnings/call-transcripts/2026/02/03/take-two-ttwo-q3-2026-earnings-call-transcript/)
- Misleading-ad complaints found in search attach to clones, not to the Rollic game: Color Block Puzzle: 3D Jam (Dead Pixel Labs) and Smash Block: Color Jam are criticised for advertising "no timers" while including them. — [gamebrain.co](https://gamebrain.co/game/color-block-puzzle-3d-jam); [marlvel.ai](https://marlvel.ai/apps/smash-block-color-jam/reviews)
- UK ASA rulings on misleading mobile-game ads exist for other publishers (for example Playrix, King, Scopely); none found for Color Block Jam. — [ASA rulings](https://www.asa.org.uk/rulings/king-com-ltd.html)
- The "two & a half gamers" podcast has an episode dedicated to the game's UA and monetisation; it puts ad start at after level 14. Contents not otherwise retrievable. — [two & a half gamers](https://creators.spotify.com/pod/profile/two-half-gamers/episodes/Unlocking-the-Secrets-of-Color-Block-Jam-The-New-Puzzle-Sensation-e2tt5qi)

### Inferences
- Creatives that show real gameplay with a failing or unsolved level mean the ads are broadly representative of the product, which may explain why misleading-ad complaints concentrate on clones.
- The heavy clone market (many "Color Block Jam"-named apps on both stores) is itself a marketing fact: clones bid on the same audience and brand terms.

### Gaps
- Paid versus organic install share: no source found.
- UA spend in dollars: no source found. Take-Two does not break out per-title marketing spend.
- No evidence of TV campaigns or named influencer deals. Absence of evidence only.
- Lifetime download total for 2026 from Sensor Tower or AppMagic not found. Google Play shows "10M+" in one extract, which looks low against 17.5M installs in the first three months across both stores and may be a stale or mis-scraped value.

## 5. Scale, analyst views and place in the hybrid-casual puzzle trend

### Takeaway
Color Block Jam is Rollic's highest-grossing game ever: over $100M in bookings in its first year, and AppMagic-derived lifetime IAP revenue above $165M by Q3 2026, with ads on top. Analysts treat it as the reference case for hypercasual publishers moving to IAP-led hybrid-casual puzzle, though by Q3 2026 it ranked fifth in its own category by quarterly IAP revenue.

### Cited Findings
- Appfigures estimated lifetime revenue passed $25M by 21 March 2025. — [Appfigures](https://appfigures.com/resources/insights/20250321/3-color-block-jam-crosses-25m-aims-to-join-the-successful-hybrid-casual-club)
- Gamigion estimated January 2025 revenue at $2.39M, close to four times the nearest competitor. Third-party estimate. — [Gamigion](https://www.gamigion.com/?p=14257)
- Over $100M in bookings, a record for Rollic, per Rollic's VP of gaming. — [PocketGamer.biz](https://www.pocketgamer.biz/how-rollic-scored-a-100m-hybridcasual-hit-by-ideating-1000-games-a-month/)
- Rollic CEO Nihat Albayrak (in role since July 2026) told GamesBeat the game generated $100M in bookings in its first year and is "close to half, but less than half" of Rollic's business. — [GamesBeat](https://gamesbeat.com/the-whole-industry-is-changing-rollic-ceo-nihat-albayrak-on-the-companys-ongoing-evolution-the-impact-of-color-block-jam-and-challenges-facing-the-mobile-market/)
- A PocketGamer.biz 2025 round-up gives gross player spending of $148.2M for 2025. The exact article could not be opened; it is likely the 2025 biggest-releases piece. Treat as an estimate and check against the $100M first-year bookings figure, which measures a different thing (net bookings versus gross spend). — [PocketGamer.biz](https://www.pocketgamer.biz/asia-dominates-2025s-biggest-mobile-releases-as-top-10-new-games-make-22bn/)
- Sensor Tower, Q4 2025: weekly revenue fell from about $1.7M to about $1.3M over the quarter, with active users staying above 9.7M. The extract did not make clear which geography these apply to. — [Sensor Tower](https://sensortower.com/blog/2025-q4-unified-top-5-puzzle-games-revenue-us-64bc1644e1714cfff1e615fc)
- AppMagic data reported by Mobidictum for Q3 2026: Color Block Jam fifth among hybrid-casual puzzle games by IAP revenue at $19.2M for the quarter; lifetime IAP revenue above $165M. Secondary write-up of AppMagic data; ad revenue excluded. — [Mobidictum](https://mobidictum.com/?p=410614)
- Take-Two Q2 FY2026 call (November 2025): the game remains the highest-grossing title in Rollic's history; Rollic passed 3.8 billion lifetime downloads and set a quarterly net bookings record. — [Motley Fool transcript](https://www.fool.com/earnings/call-transcripts/2025/11/27/take-two-ttwo-q2-2026-earnings-call-transcript/)
- Take-Two Q4 FY2026 call (May 2026): Color Block Jam grew 15%, a new record for Rollic. Summaries describe this as year over year. — [Motley Fool transcript](https://www.fool.com/earnings/call-transcripts/2026/05/21/take-two-ttwo-q4-2026-earnings-transcript/)
- Turkey's Competition Authority approved the transfer of all rights in the game from Gybe Games to Take-Two in a decision dated 31 July 2025. — [Mobidictum](https://mobidictum.com/take-two-secures-color-block-jam-rollic-zynga/)
- PocketGamer.biz frames the success as the result of Rollic's shift from hypercasual to hybrid-casual and a pipeline that ideates about 1,000 game concepts a month. — [PocketGamer.biz](https://www.pocketgamer.biz/how-rollic-scored-a-100m-hybridcasual-hit-by-ideating-1000-games-a-month/)
- Gamigion called it the most successful new puzzle game of 2025 and "the new leader of block puzzle games". — [Gamigion](https://www.gamigion.com/color-block-jam-is-the-most-successful-new-puzzle-in-2025/)
- Deconstructor of Fun covered the block-puzzle category in "The Post-Block Blast Playbook" (19 January 2026), and Naavik has a deep dive on the evolution of hybrid-casual. Neither could be opened, so their specific claims about Color Block Jam are not recorded here. — [Deconstructor of Fun](https://deconstructoroffun.com/blog/2026/1/19/from-tetris-to-block-blast-why-block-puzzles-never-stop-printing); [Naavik](https://naavik.co/deep-dives/evolution-of-hybridcasual-deepdive/)
- Gamigion's summary of the new CEO's position: hits alone are no longer enough, and Rollic wants games that stay relevant for years. — [Gamigion](https://www.gamigion.com/rollics-new-ceo-hits-are-not-enough-anymore/)

### Inferences
- $19.2M of IAP in Q3 2026 is about $1.5M a week, in line with Sensor Tower's Q4 2025 weekly range, suggesting revenue has held roughly flat through 2026 rather than collapsing, even as newer rivals overtook it in rank.
- The figures mix bases (net bookings, gross player spend, IAP-only estimates) and should not be added together or compared directly.

### Gaps
- GameRefinery and MobileGamer.biz coverage specific to this game was not found in search.
- Take-Two has not disclosed a per-title ad/IAP mix for Color Block Jam.
- Naavik and Deconstructor of Fun arguments could not be read.

## 6. Privacy, data practices and age rating

### Takeaway
Google Play UK rates the game PEGI 3 while the Apple App Store rates it 13+. Search extracts of the Play data-safety section conflict on whether data is collected, but agree that personal info and app activity may be shared with third parties, that data is encrypted in transit and that deletion can be requested.

### Cited Findings
- Google Play: PEGI 3 content rating, 10M+ downloads label, in-game purchases flag (UK listing). — [Google Play UK](https://play.google.com/store/apps/details?id=com.GybeGames.ColorBlockJam&hl=en-gb&gl=gb)
- Google Play data safety, as extracted: one version shows "No data collected" together with a statement that the app may share personal info and app activity with third parties; another shows the app may share these data types with third parties. Both state data is encrypted in transit and that data deletion can be requested. — [Google Play US](https://play.google.com/store/apps/details?id=com.GybeGames.ColorBlockJam&hl=en_US); [Google Play UK](https://play.google.com/store/apps/details?id=com.GybeGames.ColorBlockJam&hl=en-gb&gl=gb)
- Apple App Store: age rating 13+, in-app purchases yes, and an App Privacy section that includes a "Data Used to Track You" heading. The specific data types were cut off in the extract. — [App Store (Japan, English)](https://apps.apple.com/jp/app/color-block-jam/id6504332779?l=en-US)
- Rollic's California privacy notice (last updated November 2022) says it does not "sell" personal information as most people would understand the term, but that advertisers or advertising intermediaries may collect information through tracking technologies. — [Rollic CA notice](https://rollicgames.com/ca-notice)
- Rollic's help centre has a parents-and-guardians page for the game that recommends monitoring play and managing purchase settings. — [Rollic Helpshift](https://rollic.helpshift.com/hc/en/24-color-block-jam/faq/1241-information-for-parents-and-guardians)

### Inferences
- A PEGI 3 rating alongside banner, interstitial and rewarded ads, third-party data sharing and purchases up to a reported $179.99 is a notable mismatch with Apple's 13+ rating; the two ratings measure different things (PEGI rates content, Apple's newer scheme also reflects in-app controls and ad exposure).

### Gaps
- The exact list of data types shared and collected on Google Play could not be read; the conflicting extracts need checking on the live page.
- Whether the Play listing carries the "Contains ads" label was not confirmed in an extract, though ads are documented in gameplay.
- The current Rollic/Zynga privacy policy text, advertising-ID handling and any under-13 terms were not retrieved.
