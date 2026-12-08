# Color Block Jam (Rollic Games) - Gameplay and Level Design

> Research date: 8 December 2026.
> METHOD CAVEAT (important for the report writer): in this session direct page fetching was blocked at network level for every host tried (play.google.com, apps.apple.com, rollic.helpshift.com). All findings below therefore come from web-search result extracts of the cited pages, not from reading the full pages. Wording attributed to the official Rollic help centre is as quoted in those extracts. Nothing below was verified in the live game. Where a figure comes only from a fan/SEO site it is labelled "fan site (unverified)". Many "Color Block Jam" fan sites are low-quality SEO pages that also describe browser clones, so their numbers should be treated as weak evidence.

## 1. Core mechanic and exact rules

### Takeaway
Color Block Jam is a timed sliding-block puzzle: the player drags multi-cell coloured blocks around a grid so each one exits through a door of its own colour on the board edge, and the level is won when every block is cleared before the countdown ends. Official sources confirm the goal, the timer, and the fail state; fine-grained rules (door width vs block size, exact timer lengths, when the timer starts) are only described by fan sites or not found at all.

### Cited Findings
- Official goal: "guide each block to the correct door before time runs out"; winning requires clearing all blocks before the timer ends, which earns coins. — [Rollic Help Center: How Do I Play Color Block Jam?](https://rollic.helpshift.com/hc/en/24-color-block-jam/faq/1222-how-do-i-play-color-block-jam/)
- Official: "Blocks and doors might be concealed or stuck under obstacles such as crates, ice, chain or ropes. Clear these challenges to free the blocks or uncover what's hidden underneath." — [Rollic Help Center: How Do I Play](https://rollic.helpshift.com/hc/en/24-color-block-jam/faq/1222-how-do-i-play-color-block-jam/)
- Blocks leave the board only through the exit/door matching their colour, and blocks cannot move through one another; the player slides others aside to make a path (browser-port description, consistent with the mobile game). — [play-games.com](https://www.play-games.com/game/39834/color-block-jam.html)
- Fan guide: blocks move until obstructed by walls, other blocks or obstacles; a move made now can permanently trap another block, so the whole board should be read before moving. — [block-blasts-online strategy guide](https://block-blasts-online.github.io/blog/color-block-jam-strategy-guide.html) (fan site, unverified)
- Some blocks are direction-restricted: arrow-marked blocks can only move along the arrow's axis. — [causalzap Color Block Jam page](https://causalzap.com/en/games/color-block-jam/) (fan site, unverified)
- One (browser) version states that the clock starts counting down once the player makes the first move; other sources only mention a per-level time limit. — [play-games.com](https://www.play-games.com/game/39834/color-block-jam.html) (applies to a browser port; not confirmed for the Rollic mobile app)
- Lose condition: the timer runs out; failing costs a life (heart). When all lives are gone the player waits for regeneration, spends coins to refill up to 5 lives, or watches a rewarded ad for one life. Coins can also buy "additional time". — [Rollic Help Center: How Do I Play](https://rollic.helpshift.com/hc/en/24-color-block-jam/faq/1222-how-do-i-play-color-block-jam/)
- Gamigion's design analysis notes the timer produces "last-second wins" and "brutal last-second fails", narrowing the gap between winning and failing, and that the endgame leaves room for multiple solution paths. — [Gamigion: Color Block Jam Level Deconstruction (1-300)](https://gamigion.substack.com/p/color-block-jam-level-deconstruction) (March 2026, paywalled; preview only)
- A clone developer's write-up describes the genre template as a grid puzzle where multi-cell blocks slide along horizontal or vertical axes toward walls of matching colour. — [Devpost: Block Jam](https://devpost.com/software/block-jam) (clone, not the Rollic game; reference only)

### Inferences
- There is no move limit; time is the only resource pressure, which is why the booster set includes a time-freeze and why "continue for coins" grants extra seconds.
- Blocks are polyomino-like multi-cell shapes that translate without rotating; the puzzle is essentially a "Rush Hour"/Klotski variant with colour-coded edge exits. (Consistent with all sources, but no official text states "no rotation".)
- The matching door "grinds" the block away; the term "grinder" is community usage and was not found in official text.

### Gaps
- No source found states the exact door-size rule (commonly understood: the block's cross-section facing the door must be no wider than the door). Not confirmed.
- No reliable source for per-level timer lengths in seconds, grid dimensions, or the set of block shapes. The Gamigion 1-300 Google Sheet probably contains this but is paywalled.
- Whether the timer starts on first touch in the Rollic mobile app is unconfirmed (only stated for a browser port).
- Store listing description text (Google Play / App Store) could not be read directly.

## 2. Obstacles and special mechanics, and when they appear

### Takeaway
The official help centre names crates, ice, chains and ropes (with colour-matched scissors), colour paths, colour-switcher doors, jumping doors, layered blocks and dynamite blocks; fan sites add arrow (direction-locked) blocks, keys/locks, iced doors and moving door-locks. Level numbers at which each mechanic is introduced are poorly documented and fan sites contradict each other.

### Cited Findings
- Official obstacle list (How-to-play FAQ): crates, ice, chain, ropes, which can conceal or pin blocks and doors. — [Rollic Help Center: How Do I Play](https://rollic.helpshift.com/hc/en/24-color-block-jam/faq/1222-how-do-i-play-color-block-jam/)
- Official: ropes hold blocks in place until scissors of the matching colour are removed; colourful paths can only be used by blocks of the same colour. — [Rollic Help Center: What are the obstacles?](https://rollic.helpshift.com/hc/en/24-color-block-jam/faq/570-what-are-the-obstacles-1737731206)
- Official: colour-switcher doors switch between two colours every time a block passes through any gate; only blocks matching the door's current colour can pass. — [Rollic Help Center: Obstacles in Color Block Jam](https://rollic.helpshift.com/hc/en/24-color-block-jam/faq/1234-obstacles-in-color-block-jam/)
- Official: layered block = a block with two preset colours, outside and inside; clearing the outer layer reveals the inner colour (i.e. it must be sent through two doors in sequence). — [Rollic Help Center: Obstacles in Color Block Jam](https://rollic.helpshift.com/hc/en/24-color-block-jam/faq/1234-obstacles-in-color-block-jam/)
- Official: a "colourful jumping door" moves to a new spot after each block the player clears. — [Rollic Help Center: Obstacles in Color Block Jam](https://rollic.helpshift.com/hc/en/24-color-block-jam/faq/1234-obstacles-in-color-block-jam/)
- Official help centre also describes "doors, color-switcher doors, dynamite blocks, and other block types" (dynamite detail not retrieved). — [Rollic Help Center: Obstacles in Color Block Jam](https://rollic.helpshift.com/hc/en/24-color-block-jam/faq/1234-obstacles-in-color-block-jam/)
- Fan FAQ: iced doors are locked by ice and break after a required number of blocks has been removed; chained blocks cannot move until the required number of key blocks is removed; moving door-locks shift to the next door in a set direction. — [colorblockjam.net Gameplay FAQ](https://colorblockjam.net/faqs/gameplay/) (fan site, old page, unverified)
- Fan guides list further elements: wooden blocks, bombs, locked doors, gates that are blocked or change colour, moving obstacles on patterns, teleporters, colour changers. — [blast-block strategy guide](https://blast-block.github.io/blog/color-block-jam-strategy-guide.html) (fan site; may be mixing in clone mechanics, unverified)
- Introduction levels claimed by fan sites: arrow/direction blocks at Level 6; layered blocks at Level 15. — [color-block-jam.online](https://color-block-jam.online/) (fan site, unverified)
- Level 39 introduces the locked block mechanic. — [blast-block strategy guide](https://blast-block.github.io/blog/color-block-jam-strategy-guide.html) (fan site, unverified)
- Level 47 walkthrough: a chain and an ice block are unlocked by sliding key blocks out. — [causalzap Level 47 guide](https://causalzap.com/en/blogs/color-block-jam-level-47-guide/)
- Level 191 and 355 walkthroughs involve ropes (cut by matching scissors) and ice together; Level 199 has chained blocks, multiple keys and a frozen block; Level 499 has a movable obstacle. — [colorblockjamlevel.io L191](https://colorblockjamlevel.io/color-block-jam-level-191), [L355](https://colorblockjamlevel.io/color-block-jam-level-355), [L199](https://colorblockjamlevel.io/color-block-jam-level-199), [L499](https://colorblockjamlevel.io/color-block-jam-level-499)
- A sister/competing title's Play listing ("Color Jam - Slide Block", com.ColorJamCompany.ColorJam) lists the genre's obstacle vocabulary: locked chains, ice, keys, bombs, ropes, layered blocks, scissors, fixed directions, star goals. — [Google Play: Color Jam - Slide Block](https://play.google.com/store/apps/details?id=com.ColorJamCompany.ColorJam&hl=en_US) (DIFFERENT GAME; shown only to explain where "stars/bombs" terminology comes from)

### Inferences
- Obstacles fall into four design families: (a) movement constraints on blocks (arrow blocks, chains, ropes, ice-on-block); (b) counter-gated unlocks (ice/crate/chain that open after N blocks or N keys leave); (c) multi-step blocks (layered blocks needing two exits); (d) dynamic doors (colour-switcher, jumping, iced/locked doors, moving locks). The Hammer booster text ("reduce an obstacle's requirement by one") confirms that several obstacles are numeric counters.
- By Level ~50 the player has met arrows, layers, locks/keys, chains and ice; ropes+scissors are present by Level ~190. This is inferred from walkthrough content, not from an official unlock table.
- The helpshift URL of the older obstacles FAQ embeds a Unix timestamp (1737731206 = 24 Jan 2025), suggesting ropes/scissors and colour paths already existed in January 2025.

### Gaps
- No authoritative mechanic-by-level introduction table found. Fan claims conflict (e.g. "Level 6" is described by one site as a booster unlock that adds arrows, which is confused).
- "Star" blocks/goals and "bombs" could not be confirmed for the Rollic game; official text mentions "dynamite blocks" but its rule text was not retrieved.
- The official obstacle FAQ's full list (and any newer 2026 obstacles) could not be read in full.

## 3. Level count, difficulty structure, notoriously hard levels

### Takeaway
There is no official level count; walkthrough sites track between roughly 2,100 and 2,757 levels as of late 2026, growing with regular updates. Levels carry difficulty labels (Hard, Very Hard, Super Hard) whose frequency rises after about level 180, on a "roller-coaster" curve; levels 80, 230, 277 and 349 are the most often cited walls.

### Cited Findings
- Walkthrough sites' counts (not official, sites differ by crawl date): "all 1 to 2757 levels" — [colorblockjam.org](https://www.colorblockjam.org/en); 2,611 guides — [colorblockjams.com](https://colorblockjams.com/); 2,120 levels — [playcolorblockjam.org](https://www.playcolorblockjam.org/en); 1,160 levels — [colorblockjam.pro](https://colorblockjam.pro/) (stale); 1,858/1,859 levels — [OzGames](https://ozgames.io/color-block-jam), [pipspuzzle guide](https://pipspuzzle.com/game/guides/color-block-jam-guide) (stale).
- Official: new updates are released every 2 weeks on Mondays. — [Rollic Help Center: Common Questions](https://rollic.helpshift.com/hc/en/24-color-block-jam/section/374-common-questions/)
- Player review: the frequency of Hard, Very Hard and Super Hard levels keeps increasing after about level 180. — [App Store listing reviews](https://apps.apple.com/us/app/color-block-jam/id6504332779) (as surfaced by search; exact review not re-read)
- A 2026 walkthrough video describes Level 99 as a "SUPER HARD" puzzle; a YouTube playlist is dedicated to "Very Hard" levels. — [YouTube: Level 99 Solution](https://www.youtube.com/watch?v=EqLM80vdQPM), [YouTube: Very Hard Levels playlist](https://www.youtube.com/playlist?list=PL5ybSa5BAcE4LkOuVwxQONzRlfVQtXILV)
- Hard levels are shown as "purple hard levels" in at least one description. — [OzGames](https://ozgames.io/color-block-jam) (third-party)
- Difficulty curve characterised as a "Roller Coaster": alternating challenging and easier levels with gradual obstacle introduction. — [Hybrid-casual market research report](https://writingmate.github.io/zeptolab-game-deepresearch/reports/hybrid-casual-market-research/) (secondary, low rigour)
- One fan guide's banding: Easy 1-150, Medium 151-400, Hard 401-600, Expert 601-2600+. — [colorblockjams.com guide](https://colorblockjams.com/blog/color-knitzy-complete-guide) (fan-invented bands, not in-game labels)
- Commonly cited hard levels: 230, 277 and 349 ("by level 349 the difficulty curve peaks for most players"); also 80, 179, 183, 273, 275, 318, 996. — [sand-loop.org guide](https://sand-loop.org/blog/color-block-jam-guide), [colorblockjam.io walkthrough collections](https://colorblockjam.io/walkthrough-collections/), [colorblockjamlevel.io Level 80](https://colorblockjamlevel.io/color-block-jam-level-80)
- Gamigion published a 300-level deconstruction with raw per-level data (Google Sheet) in March 2026. — [Gamigion](https://gamigion.substack.com/p/color-block-jam-level-deconstruction)

### Inferences
- With a fortnightly release cadence and counts moving from ~1,160 to ~2,757 across differently dated fan sites, content is likely added in batches of several dozen levels per update; the live count in December 2026 is probably around 2,700-2,800. This is an estimate.
- "Hard / Very Hard / Super Hard" are in-game labels (three tiers above normal); colour coding beyond "purple = hard" is unconfirmed.
- Hard-level spikes at fixed intervals plus a short timer are the main monetisation pressure points (continue for coins, boosters).

### Gaps
- No official total level count; what happens after the last level (loop/recycled levels/tournament) not found.
- Exact rule for where Hard/Very Hard/Super Hard levels are placed (e.g. every Nth level) and any bonus reward multiplier for them not found.
- No Reddit primary threads were retrievable to corroborate "notorious" levels.

## 4. Boosters, lives, coins and timer economy

### Takeaway
There are four officially documented boosters: Time Freeze (pause plus 10 s), Hammer (destroy one block or reduce an obstacle counter by one), Rocket (single shot at a block) and Color Vacuum (remove every block of a chosen colour). Lives ("Hearts") cap at 5, regenerate over time, and can be refilled with coins or a rewarded ad; coins are earned by winning levels and spent on boosters, extra time and lives.

### Cited Findings
- Time Freeze: "pauses the timer and gives you an extra 10 seconds to plan your next moves." — [Rollic Help Center: What are the Boosters?](https://rollic.helpshift.com/hc/en/24-color-block-jam/faq/568-what-are-the-boosters/?p=all)
- Hammer: "can smash a single block or reduce an obstacle's requirement by one." — [Rollic Help Center: What are the Boosters?](https://rollic.helpshift.com/hc/en/24-color-block-jam/faq/568-what-are-the-boosters/?p=all)
- Rocket: "One shot, one block, one step closer to victory!" — [Rollic Help Center: What are the Boosters?](https://rollic.helpshift.com/hc/en/24-color-block-jam/faq/568-what-are-the-boosters/?p=all). A fan FAQ instead describes the Rocket as destroying only part (one cell) of a block, with the Hammer destroying the entire block. — [colorblockjam.net Gameplay FAQ](https://colorblockjam.net/faqs/gameplay/) (unverified; conflict noted)
- Color Vacuum: once activated it removes all blocks of a single chosen colour from the entire grid. — [Rollic Help Center: What are the Boosters?](https://rollic.helpshift.com/hc/en/24-color-block-jam/faq/568-what-are-the-boosters/?p=all)
- Unlock levels (fan, conflicting): Time Freeze after Level 7, Rocket after Level 9, Hammer after Level 11 — [colorblockjam.net Gameplay FAQ](https://colorblockjam.net/faqs/gameplay/); another site says boosters begin at Levels 8, 12 and 16 — [bubbleshooter.net Color Block Jam](https://www.bubbleshooter.net/game/color-block-jam/) (browser port; may differ).
- Hearts: refill automatically over time; watching a video ad gives one extra Heart instantly; coins can be spent for Hearts. — [Rollic Help Center: How to get Hearts?](https://rollic.helpshift.com/hc/en/24-color-block-jam/faq/1229-how-to-get-hearts/)
- Maximum of 5 lives; coins refill "up to 5 lives"; rewarded ad gives one free life. — [Rollic Help Center: How Do I Play](https://rollic.helpshift.com/hc/en/24-color-block-jam/faq/1222-how-do-i-play-color-block-jam/)
- Coins come from clearing levels and can purchase power-ups or additional time. — [Rollic Help Center: How Do I Play](https://rollic.helpshift.com/hc/en/24-color-block-jam/faq/1222-how-do-i-play-color-block-jam/)
- Prices (unofficial, conflicting): "It cost 900 to refill all lives"; one life regenerates in 20 minutes. — [colorblockjam.net Gameplay FAQ](https://colorblockjam.net/faqs/gameplay/). A player review says 900 coins buys a continue with an extra 20 seconds after time runs out, and describes waiting "half an hour or more" for lives. — [appsrankings.com reviews](https://appsrankings.com/app/6504332779/color-block-jam)
- App Store listing mentions Daily Rewards for logging in every day. — [App Store listing](https://apps.apple.com/us/app/color-block-jam/id6504332779)
- Rainbow Fest (see section 5) acts as a streak-earned pre-level helper: it randomly turns one block on the board into a "passable" one. — [Rollic Help Center: Rainbow Fest](https://rollic.helpshift.com/hc/en/24-color-block-jam/faq/1251-rainbow-fest-1764768441/)

### Inferences
- 900 coins appears to be a standard price point for both "refill lives" and "continue +time"; both claims may be true simultaneously, but neither is officially confirmed and prices may be A/B tested.
- Life regeneration is somewhere between 20 and 30 minutes per heart; unconfirmed.
- The game is hybrid-casual: monetised by both IAP (coin packs, bundles) and rewarded ads (heart for ad), consistent with trackers listing "contains ads: yes, in-app purchases: yes" ([AppBrain](https://www.appbrain.com/app/color-block-jam/com.GybeGames.ColorBlockJam)).

### Gaps
- Coins awarded per level win, booster coin prices, IAP price ladder, and whether "infinite lives" timed rewards exist: not found in retrievable sources.
- Whether additional boosters were added in 2026 beyond the four above: not confirmed.
- Whether forced interstitial ads appear (and from which level): not found.

## 5. Meta features and live events

### Takeaway
The official help centre documents a global Leaderboard, Rainbow Fest (win-streak perk, from Level 200), Canyon Chase (7-step, 100-player elimination race), Block Heist (token collection, from Level 100, running twice weekly) and Block Collection (time-limited, from Level 63). No official evidence was found for teams/clubs or a season pass in Color Block Jam.

### Cited Findings
- Leaderboard: lets players compete worldwide; each completed level earns points that raise the player's rank. — [Rollic Help Center: Events & Competitions](https://rollic.helpshift.com/hc/en/24-color-block-jam/section/378-events-competitions/)
- Rainbow Fest: available from Level 200; requires 10 wins to activate; once active it randomly chooses one block on the board and turns it into a passable one. — [Rollic Help Center: Rainbow Fest](https://rollic.helpshift.com/hc/en/24-color-block-jam/faq/1251-rainbow-fest-1764768441/). Third-party analysis adds that the perk stays alive until the first fail. — [Funconomy: Rainbow Fest from Color Block Jam](https://www.funconomy.com/post/rainbow-fest-from-color-block-jam)
- Canyon Chase: "a thrilling, time-limited event with 7 intense steps where you compete against 100 other players"; winning levels moves the player forward, and players who fail a level "tumble into the clouds" (elimination). — [Rollic Help Center: Canyon Chase](https://rollic.helpshift.com/hc/en/24-color-block-jam/faq/1253-canyon-chase-1764768675/). An older fan page gives the entry requirement as Level 66. — [colorblockjam.net Events FAQ](https://colorblockjam.net/faqs/events/) (unverified, dated)
- Block Heist: limited-time event where tokens are collected by winning levels; available from Level 100; active twice a week, Monday to Friday and Friday to Monday. — [Rollic Help Center: Block Heist](https://rollic.helpshift.com/hc/en/24-color-block-jam/faq/1254-block-heist-1764768607/); video tutorial exists — [YouTube](https://www.youtube.com/watch?v=6E_xNds0qb8)
- Block Collection: a time-limited feature that unlocks at Level 63. — [Rollic Help Center: What is Block Collection?](https://rollic.helpshift.com/hc/en/24-color-block-jam/faq/1258-what-is-block-collection/)
- Daily Rewards (login prizes) are listed on the App Store page. — [App Store listing](https://apps.apple.com/us/app/color-block-jam/id6504332779)
- Google Play has hosted promotional "event" cards for the game (time-limited offers/events). — [Google Play event detail](https://play.google.com/store/apps/eventdetails/4832218285080498786) (content not readable; may relate to a different app)
- For comparison, Rollic's sister game Bus Jam has a "Win Streak" event with 40 steps, requiring Level 37. — [Rollic Help Center (Bus Jam): Win Streak](https://rollic.helpshift.com/hc/en/13-bus-jam/faq/449-win-streak/) (DIFFERENT GAME)
- Cloud save: the game "does not currently support cloud saving through Google or Apple login". — [Rollic Help Center: Common Questions](https://rollic.helpshift.com/hc/en/24-color-block-jam/section/374-common-questions/)

### Inferences
- The event stack follows the Royal Match / Rollic template: a streak perk (Rainbow Fest), a Lava-Quest-style elimination race (Canyon Chase), a token/collection race (Block Heist), a collection album (Block Collection) and a global leaderboard. All are driven by consecutive level wins, which raises the cost of failing and the value of boosters/continues.
- The helpshift article IDs for Rainbow Fest, Canyon Chase and Block Heist embed timestamps of about 3 December 2025, so these help articles were (re)written in December 2025; the events themselves may be older.
- Unlock ladder for meta features (from official pages): Block Collection L63, Block Heist L100, Rainbow Fest L200; Canyon Chase possibly L66 (fan).

### Gaps
- No official source found for teams/clubs, life-gifting, a paid season/battle pass, piggy bank, or seasonal themed events in Color Block Jam. Absence in search results is not proof of absence; the in-game state in December 2026 could include them.
- Reward tables, event durations and leaderboard league structure not found.

## 6. Android technical details and product facts

### Takeaway
The Android package is com.GybeGames.ColorBlockJam (developed by Istanbul-based Gybe Games, published by Rollic, a Zynga/Take-Two subsidiary); it requires Android 7.0+, the latest version tracked is 11.1.2 (27-28 October 2026), and the APK is reported at roughly 120-280 MB depending on source. Updates ship every two weeks per the official help centre; engine and official offline status were not confirmed.

### Cited Findings
- Package ID com.GybeGames.ColorBlockJam; category Puzzle; free; Android release date 18 November 2024; published by Rollic Games. — [AppBrain](https://www.appbrain.com/app/color-block-jam/com.GybeGames.ColorBlockJam), [Google Play listing](https://play.google.com/store/apps/details?id=com.GybeGames.ColorBlockJam&hl=en_US)
- iOS App Store ID 6504332779. — [App Store listing](https://apps.apple.com/us/app/color-block-jam/id6504332779)
- Latest version 11.1.2, last updated 27 October 2026 (AppBrain) / 28 October 2026 (Aptoide). The Google Play search snippet shows a date of 4 December 2026, which may indicate a newer update. — [AppBrain](https://www.appbrain.com/app/color-block-jam/com.GybeGames.ColorBlockJam), [Aptoide versions](https://color-block-jam.en.aptoide.com/versions), [Google Play listing](https://play.google.com/store/apps/details?id=com.GybeGames.ColorBlockJam&hl=en_US)
- Version history points: 4.1.0, 8.1.5, 9.1.0 and 11.1.2 appear on APK mirrors (major version number has climbed from 1.x at launch to 11.x). — [APKPure](https://apkpure.com/color-block-jam/com.GybeGames.ColorBlockJam/download), [Uptodown](https://color-block-jam.en.uptodown.com/android/download), [soft112 (1.36.102)](https://color-block-jam.soft112.com/)
- Requires Android 7.0 or higher (AppBrain); Aptoide lists 7.1+. — [AppBrain](https://www.appbrain.com/app/color-block-jam/com.GybeGames.ColorBlockJam), [Aptoide](https://color-block-jam.en.aptoide.com/versions)
- Size: 279.58 MB APK (AppBrain); 120.5 MB for 11.1.2 (Aptoide); 258.8 MB for 9.1.0 (APKPure). Sources conflict (likely base APK vs full bundle). — same three sources as above
- Contains ads: yes; in-app purchases: yes. — [AppBrain](https://www.appbrain.com/app/color-block-jam/com.GybeGames.ColorBlockJam)
- Installs/ratings on Google Play (trackers disagree): 10,000,000+ install badge; about 24.8 million downloads; "40 million total installs"; rating about 4.07-4.3 with 330,000+ ratings. — [AppBrain](https://www.appbrain.com/app/color-block-jam/com.GybeGames.ColorBlockJam), [gaminganalytics.info](https://gaminganalytics.info/google_play/com.GybeGames.ColorBlockJam), [IndieTower](https://indietower.com/apps/android/com.GybeGames.ColorBlockJam), [grand-screen](https://grand-screen.com/games/color-block-jam/)
- Update cadence: "New updates are released every 2 weeks on Mondays." — [Rollic Help Center: Common Questions](https://rollic.helpshift.com/hc/en/24-color-block-jam/section/374-common-questions/)
- No cloud saving via Google or Apple login (progress is device-bound; reinstalling is covered by a separate help article). — [Rollic Help Center: Common Questions](https://rollic.helpshift.com/hc/en/24-color-block-jam/section/374-common-questions/), [Reinstall/Restart FAQ](https://rollic.helpshift.com/hc/en/24-color-block-jam/faq/1198-how-to-reinstall-restart-the-game-ios-android/)
- Offline: fan sites state the mobile app has an offline mode and can be played without internet. — [colorblockjam.net](https://colorblockjam.net/), [yoplay.io](https://yoplay.io/color-block-jam) (third-party, unverified)
- Developer/publisher: developed by Istanbul-based Gybe Games, published by Rollic; Take-Two completed acquisition of the title in July 2025, transferring full rights to Zynga and Rollic. — [InsightTrackr: Color Block Jam](https://blog.insightrackr.com/en/docs/ColorBlockjamIntelligence), [PocketGamer.biz](https://www.pocketgamer.biz/how-rollic-scored-a-100m-hybridcasual-hit-by-ideating-1000-games-a-month/)
- Commercial scale: revenue rose from $175k in Q4 2024 to $25.5m in Q1 2025 on 18.9m downloads; Q3 2025 $33M revenue and 18.6M downloads, top of AppMagic's hybrid-casual ranking; over $100m lifetime bookings, a Rollic record. — [mobilegamer.biz data digest](https://mobilegamer.biz/data-digest-squad-busters-roblox-fortnite-color-block-jam-superplay-metacore-more/), [AppMagic Q3 2025](https://appmagic.rocks/blog/q3hybrid2025/?hl=en), [PocketGamer.biz](https://www.pocketgamer.biz/how-rollic-scored-a-100m-hybridcasual-hit-by-ideating-1000-games-a-month/)
- Gamigion critique after 50 levels: inconsistent UI and overuse of red action buttons. — [Gamigion: What's Wrong with Color Block Jam Puzzle?](https://www.gamigion.com/whats-wrong-with-color-block-jam-puzzle/)

### Inferences
- "GybeGames" in the package name reflects the original developer; the store publisher account is Rollic. Clones with near-identical names use other package IDs (e.g. com.deadpixel.colorblockjam, com.color.block.jam.puzzle) and must not be confused with it.
- Two major version bumps between 9.1.0 and 11.1.2 over 2026 plus the stated fortnightly cadence imply roughly 25 releases per year.
- Offline play is plausible for core levels (no login, no cloud save), but live events, leaderboards, rewarded ads and IAP necessarily need a connection. Not officially confirmed.

### Gaps
- Game engine: no source found confirming Unity (it is the usual engine for Rollic/Gybe titles, but this is unverified here).
- Exact current Play Store figures (install badge, rating, size on device, "What's new" text, data-safety section, IAP price range) could not be read because play.google.com was unreachable in this session.
- iOS-vs-Android differences (size, minimum OS, version parity) not established; apps.apple.com was unreachable.
- Softonic showed a stale "2.2.0" entry with an implausible date; ignored.
