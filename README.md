# ASCND

Existing RISE logins, recovery codes and .rise backups remain valid. Keep the original app ID, Firebase project and browser storage keys for continuity.

ASCND is a lightweight gym-session tracker that runs in your browser without a build step and can be installed as a Progressive Web App from its **Install app** button. Its futuristic wordmark sits over an original red wolf silhouette. Rank-ups change the app's color palette, emblem, and rank-card effects. Choose a mythic avatar during setup or change yours from your profile. Search the exercise list while logging workouts, choose the number of sets and adjust each set's weight and reps, and choose bodyweight or added weight for bodyweight movements. Recent exercises are starred in the workout picker. The cardio group includes running and sprinting by time, distance, or both, plus timed bag work, sparring, kickboxing, and boxing. Flutter kicks, planks, and dead hangs record duration in seconds. Save reusable workout templates from the Saved sessions tab or load them while logging; loaded workouts can be edited before they are recorded. Record one-rep or rep maxes from the Level Up tab. Use Nutrition to track food by portion and meal, inspect the daily wheel and review date-specific totals. Set dated goals with overview countdowns, plan tomorrow’s rest or training, and queue changes made offline to sync when the connection returns.

The Obsidian Wolf icon has a padded maskable variant for mobile launchers and a multi-size ICO for desktop browsers. The installed app label is **ASCND**.

## Run it

Visit the HTTPS website, or serve this folder from `localhost` while developing (for example, with VS Code Live Server). Do not open `index.html` directly as a `file://` URL: browsers block Firebase module imports from local files. Use **Install app** on the HTTPS website to install ASCND. Create an account with an email address and password, then use those same credentials on your computer, phone, or other devices. ASCND keeps a cloud copy of the encrypted account data in Firebase. Enable **Keep me logged in for offline access on this device** to remember the login on that browser; the non-extractable encryption key is stored locally, not the password. Anyone using that browser profile can reopen the account until you choose **Sign out and lock** in your profile.

The password derives a key used to encrypt training data with AES-GCM before it is sent to Firestore; Firebase stores only the encrypted vault, while Firebase Authentication stores the sign-in email. The password itself is never saved. Use **Reset password** to request a Firebase email reset. Email alone cannot unlock encrypted history.

Before losing access, open **My profile → Password & recovery** and create a recovery code with your current password. Store the code privately, wait for sync and keep the app updated on all devices. The code protects a wrapped copy of the data key using AES-KW. A replacement code supersedes the previous one after sync.

When six-digit delivery is enabled, use **Reset password → Send six-digit code**, then enter the latest six digits within ten minutes. You can still select **Use an email link instead**. See [activation instructions](functions/RESET.md). For standard recovery, use **Reset password → Send reset email** and copy the reset link into ASCND. You can also paste the one-time code from the link. Firebase verifies the code and ASCND checks that the email matches before you can set a new password. Never share the reset link. If you already changed the password in the browser, return and log in with the new one.

ASCND tries to reconnect encrypted history on a remembered device or during a reset from a signed-in profile. On a new device, unlock existing data once with the previous password or saved ASCND recovery code. The email code only verifies your login. Without a working key, previous password or backup code, encrypted history cannot be restored. After reconnecting your history, generate a new backup code.

Existing unencrypted ASCND data can still be secured from the login screen.

ASCND uses Firebase Authentication and Cloud Firestore on the Firebase Spark plan. The Firestore database is in Johannesburg (`africa-south1`) and is eligible for the free tier. Firebase quotas and pricing limits still apply. The Firestore rules are kept in [`firestore.rules`](./firestore.rules) and allow each signed-in user to access only their own document. Saves use a revision check to prevent a device from silently overwriting newer changes from another device; if that happens, sign out and log in again before trying the change again.

## Working offline

Sign in once online on a trusted device, select **Keep me logged in for offline access on this device** and wait for **My profile** to say the device is ready. Use the same app or browser profile when reopening offline. Anyone using that browser profile can reopen a remembered account. Sign out to lock it.

The service worker stores the app shell. When a new version has downloaded, **Update app** appears on the login screen and in the main header. Finish edits and sync before reloading. When all tabs close, the browser can also activate the waiting version automatically. Existing accounts save changes to an encrypted local queue before uploading. ASCND retries when the network returns, when the app resumes and after temporary network failures. If closed, reopen ASCND to sync. Keep the app open until it confirms that changes synced. Do not clear browser storage with pending changes. Initial login and creating an account need internet access.

## How ranks work

Signup defaults to four steps. Select **Enter my strength maxes now** to enter any known values. Each blank baseline uses the best matching set from the earliest logged session or a first manual max in Level Up. Loaded lifts use the estimated one-rep max and unweighted movements use the best single set. This starting result earns no improvement XP. Editing, backdating or removing workouts recalculates automatic starts. Explicit starting values take priority.

Strength, consistency and other personal records earn Rank XP. The proposed 50/30/20 split is a balance target. Points are paid in full and the actual mix depends on training.

- Earn 50 XP per full 5% above the starting max for each of bench press, deadlift and barbell squat. Each extra pull-up, dip or hanging leg raise above the starting rep count earns 50 XP. Improving all six gives 250 XP once.
- Earn 15 XP on each date with a valid workout and 30 more for three training dates in a Monday–Sunday week. Every four consecutive qualifying weeks gives 150 XP and every twelve also gives 500. Rest days maintain the daily streak without earning XP.
- During setup or in Level Up, optionally save other starting maxes. Progress shows starting values, gains and bests. Hanging leg raises remain in the six and the chart. Each optional exercise earns 20 XP per new record day after registration. Manual and workout bests share a daily maximum. A manual entry alone never counts as training. Weighted pull-ups, dips and chin-ups use added kg separately from unweighted reps.
- For exercises without a saved start, beat an earlier day's best on any other exercise for 20 XP, once per exercise for up to three exercises per week. ASCND compares estimated one-rep max, reps, distance or duration in like units. The first result sets the reference. Workout records outside the six earn up to 5 additional XP based on the muscle-weighted baseline factor. This is a game heuristic, never an estimate of a different lift.
- The app recalculates from workout history through today. Existing accounts retain their earned tier and receive a one-time credit for any difference between their historical XP and the start of that tier. Edits can reduce XP but the highest earned rank and its unlocks persist until account reset.

| Rank | XP |
| --- | ---: |
| Novice | 0 |
| Contender | 300 |
| Challenger | 800 |
| Expert | 1,600 |
| Master | 2,800 |
| Grandmaster | 4,500 |
| Champion | 7,000 |
| Legend | 10,000 |
| Mythic | 15,000 |
| Overlord | 22,000 |

## Nutrition

Returning users can fill in the missing fields under **My profile → Edit profile**. Age is entered in years. Update it on birthdays. A weight check-in never replaces the starting weight. General countdown goals remain independent of the nutrition goal.

Select a date, choose a food and a serving, then set the quantity and meal. The preview shows the combined weight or volume. Tap a ring or a summary row for more information. Choose **Save meal** to reuse a group of foods or **Copy a meal** to bring forward a previous meal. Legacy meals and snacks stay visible with no assumed nutritional content.

### Estimates and calendar

- Adult profiles use the [Mifflin–St Jeor resting energy equation](https://pubmed.ncbi.nlm.nih.gov/2305711/) with the selected activity factor. Automatic estimates use the baseline, with 1.8 g/kg protein for strength training and 28% of energy from fat. See [Morton et al.](https://pubmed.ncbi.nlm.nih.gov/28698222/) for adult resistance training research. These are estimates, not medical advice.
- **Nutrition → Target settings** changes the plan from today. Blank fields use estimates. Protein and carbs supply 4 kcal/g and fat supplies 9 kcal/g. Adjusting carbs sets calories to the sum. The form limits fat to 20–35% of energy and rejects infeasible or extreme overrides. The automatic loss setting uses the smaller of 10% of estimated expenditure or 300 kcal. These are app settings and do not establish individual suitability.
- Under 18, ASCND uses [2023 Dietary Reference Intakes for Energy, Table 5-15](https://www.ncbi.nlm.nih.gov/books/NBK591021/) with a growth allowance. ASCND maps the five activity choices to inactive, low active, active, very active and very active. The equations below age three do not use activity. Estimates are rounded to 50 kcal. The wheel shows meal contributions. Reaching the estimate colours the ring and eating more keeps it coloured. There are no adult weight adjustments or macro requirements for these profiles. Incomplete profiles can log food while awaiting the missing details.
- Rank changes update the wheel, calendar fills, nutrition rings and legends together. Both calendars use the current rank accent for training and a contrasting warm colour for planned rest. Workouts take precedence if both are recorded. Selection underlines the date. A dashed outline means food was logged. With an adult plan, a solid outline requires 90–110% energy, at least 100% protein and 80–120% each for carbohydrate and fat. Water is independent. History stores dated plans, and backfills before the first known plan use the current estimate when first logged.

### Finding exercises

The workout picker has 620 movements. Resistance bands have a separate group. Use DB, BB, KB, RDL, OHP or BJJ in search. The max picker stays limited to strength markers. Movements have primary and supporting muscle assignments in `muscles.js`.

### Food references

The catalogue contains 770 foods. Values in `foods.js` are per 100 g or 100 ml, in the order kcal, protein, carbohydrate and fat. The five-digit ID for each USDA entry is the USDA NDB number from [Standard Reference](https://fdc.nal.usda.gov/download-datasets/) via the [ABBREV data table](https://github.com/mikkelkrogsholm/NutrientData/tree/master/data). Nutrient facts and household weights vary with preparation, brand and size. US household measures use their listed gram equivalents. Cups of milk and other drinks are 250 ml. Bowls, scoops, tins and pieces are example portions. Use custom amounts for measured portions.

- [Clover Maas](https://www.clover.co.za/product/dairy/amasi/clover-maas-medium-cream-2kg/), [KOO Chakalaka](https://www.koo.co.za/products/Chakalaka/KOO-Mild-and-Spicy-Chakalaka) and [KOO baked beans](https://www.koo.co.za/products/Baked-Beans/Koo-Baked-Beans-In-Tomato-Sauce) use the manufacturer's per-100-g figures.
- Entries with IDs starting with `meal-` are example recipes. Each source lists the amounts used. The calculation divides the nutrient totals by the combined ingredient weight and scales to 100 g. It assumes no further cooking losses. Use My recipes to match your ingredients.
- New USDA drink entries convert the published gram weight of a US fluid ounce or cup to millilitres before calculating the per-100-ml values. Examples of local serving sizes are shown separately.
- [Bokomo Weet-Bix Original](https://bokomo.co.za/our-products/weet-bix/products/weet-bix-original/) and [Clover Fresh Full Cream](https://www.clover.co.za/product/dairy/milk/clover-fresh-full-cream-milk-1l-bottle/) use label values, converting kJ to kcal by dividing by 4.184. South African labels may report glycaemic carbohydrate, while USDA reports total carbohydrate. Label energy can differ from 4/4/9 due to fibre, definitions and rounding.
- [Woolworths Classic Beef Boerewors](https://www.fatsecret.co.za/calories-nutrition/woolworths/classic-beef-boerewors/100g) uses a third-party listing. Check your pack.
- Pap assumes 100 g dry maize meal per 400 g final cooked weight. Pilchards use drained Pacific sardines in tomato sauce as a proxy. For a different recipe or product, save a custom food.

### Storage and tests

Food values are captured on each entry. Custom foods, favourites, reusable meals, dated targets and logs stay inside the existing account vault. The app still uses one Firestore document per account, so long histories are subject to [Firestore size limits](https://firebase.google.com/docs/firestore/quotas). Offline writes are queued per account. If cloud and pending revisions diverge, the pending encrypted copy is archived locally under the account's pending key with a conflict timestamp on login. It has no automatic merge or in-app restore. Keep browser data intact if a conflict is reported. Sign-in needs a connection.

Run `node --test tests/*.test.cjs` from the project directory. The browser app itself needs no build step.

## Shop and daily logs

Upper and lower chest progress separately from saved workouts. Flat bench credits both equally. Incline favours upper chest and decline favours lower. Each main muscle earns twice the supporting points. A reference set earns two main points at eight reps with 75% of the starting max, at the starting rep count for bodyweight moves or at the first logged set for other exercises. For other exercises a small adjustment (related effort raised to 0.15) weights the applicable six baselines by muscle involvement. The multiplier is bounded between 0.5 and 1.5. Changes to baselines recalculate the map. The ten-point daily limit applies independently to each region.

The 99 avatars include 10 starters, 70 gem purchases, nine rank rewards and ten achievement rewards. The 40 backgrounds include 34 purchases and six achievement rewards. Equip backgrounds per tab or across the app.

Each logged set earns four gems. A training day earns 12 additional gems once it reaches three sets, even across sessions. History counts and future dates don't. Deleting logs recalculates earnings. Purchases keep their original receipts. Progress through 60 achievements appears in Shop → Achievements. Active weeks start on Monday. A mixed day includes both cardio and strength work, even in separate sessions. The two consistency badges include rest days. Training streaks count distinct workout days only, and the avatar collection milestones count gem purchases only. Unlocks are kept in the encrypted profile, separate from purchases. History qualifies silently on sign-in. New badges are announced after a successful save.

Overview has six actions for exercise, food, rest, bodyweight, PRs and goals. Logs are limited to yesterday through tomorrow. Tomorrow’s workouts appear faded until you select Log on the workout day or the following day. Plans earn no credit until logged. New PRs count as one workout with one set, while optional starting values do not. Rest can only be booked for tomorrow. Rest days count towards streaks once reached. In Overview select a date to manage entries. In Nutrition select a date and expand Manage logs. Removing the last set removes its session. Deleting a check-in leaves the profile baseline intact.

## Friends deployment status

The Friends rules in firestore.rules were published separately from GitHub Pages. Before changing them, test them in the Firebase emulator with two members and a third unrelated account. Verify that only the recipient can accept, only the owner can grant access, a revoked share clears the day map, and blocked or removed members cannot read or write chat. Verify that cross-account vault reads remain denied.

The directory uses opt-in nicknames. Signed-in members can see the nickname, UID, avatar and self-reported rank. Leaving search removes the card. Existing friendships and calendar permissions can be ended separately. Use Refresh for requests and profile changes. Sharing sends training and rest markers for the last 365 days on grant and refreshes after sync. No body measurements, food records, exercise details or presence data are included. Chat displays the last 50 messages and uses Firebase access control, without end-to-end encryption. Removing a link ends access but does not erase the underlying message documents. Configure a retention policy if automatic deletion is needed.

## Account tools and release checklist

Profile → Data & privacy exports private records (excluding Friends), downloads encrypted .ascnd backups and restores them on the same account with the original password. A full profile reset invalidates this account’s earlier backup binding. Recovery codes unlock the current cloud history, not downloaded files. Keep backups and codes separate. Older accounts should generate a recovery code while signed in. Protect the old domain until pending edits and local copies are exported. Browser storage does not move with a domain.

Independent record changes merge relative to a known encrypted common version. Divergent changes to a single record require comparing snapshots and selecting a version. The other remains under Saved copies locally. Do not clear browser data until resolved. Login and private document deletion are separate operations. If interrupted, check both services before retrying.

Before public use add verified operator details, private support contact and retention terms, review POPIA and youth consent with local counsel, and test access controls in a separate Firebase project. The optional Firebase Auth deletion trigger in functions/ needs a trusted Firebase deployment and billing setup. Test first with disposable accounts. Install dependencies under functions, then deploy only functions:cleanupRiseAccount to the intended project. This removes both sides of chat history for deleted accounts and scans link references including orphaned subcollections. Check project location, quotas, costs and execution time before deployment. It does not run retroactively. Never place administrator keys in this repository.

## Round timer

Open Timer (More → Timer on phones). Enter the number of work rounds and durations as seconds or m:ss. Build intervals inserts rest between training rounds. Tap rests only builds independent breaks. Each row can be reordered and set to Train or Rest with an Auto or Tap start. Save by name to keep a layout in the encrypted account. Loading a saved layout replaces the editor. Running the timer does not log a workout or earn gems.

The full-screen clock uses deadlines to catch up after delays, stopping at each Tap round. Keep the app open for cues. Screen wake lock and audio depend on device support. Closing or refreshing ends the current countdown.
