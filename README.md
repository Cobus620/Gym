# RISE

RISE is a lightweight gym-session tracker that runs in your browser without a build step and can be installed as a Progressive Web App from its **Install app** button. Its futuristic wordmark sits over an original red wolf silhouette. Rank-ups change the app's color palette, emblem, and rank-card effects. Choose a mythic avatar during setup or change yours from your profile. Search the exercise list while logging workouts, choose the number of sets and adjust each set's weight and reps, and choose bodyweight or added weight for bodyweight movements. Recent exercises are starred in the workout picker. The cardio group includes running and sprinting by time, distance, or both, plus timed bag work, sparring, kickboxing, and boxing. Flutter kicks, planks, and dead hangs record duration in seconds. Save reusable workout templates from the Saved sessions tab or load them while logging; loaded workouts can be edited before they are recorded. Record one-rep or rep maxes from the Level Up tab. Use Nutrition to log small, medium, or large general meals and snacks without entering food details, undo entries, and select a calendar day to review its workouts, weight check-ins, and nutrition entries. Set dated goals with overview countdowns, plan rest days up to three days ahead, and queue changes made offline to sync when the connection returns.

The installed app icons use transparent safe-area padding around `Wolf2UP.ico` so phone launcher masks do not crop the circular wolf badge. The installed app label is **RISE**.

## Run it

Visit the HTTPS website, or serve this folder from `localhost` while developing (for example, with VS Code Live Server). Do not open `index.html` directly as a `file://` URL: browsers block Firebase module imports from local files. Use **Install app** on the HTTPS website to install RISE. Create an account with an email address and password, then use those same credentials on your computer, phone, or other devices. RISE keeps a cloud copy of the encrypted account data in Firebase. Enable **Keep me logged in on this device** to remember the login on that browser; the non-extractable encryption key is stored locally, not the password. Anyone using that browser profile can reopen the account until you choose **Sign out and lock** in your profile.

The password derives a key used to encrypt training data with AES-GCM before it is sent to Firestore; Firebase stores only the encrypted vault, while Firebase Authentication stores the sign-in email. The password itself is never saved. There is no password reset: if a password is forgotten, the encrypted training data cannot be recovered, even if the Firebase account password is reset. Existing unencrypted RISE data can still be secured from the login screen.

RISE uses Firebase Authentication and Cloud Firestore on the Firebase Spark plan. The Firestore database is in Johannesburg (`africa-south1`) and is eligible for the free tier. Firebase quotas and pricing limits still apply. The Firestore rules are kept in [`firestore.rules`](./firestore.rules) and allow each signed-in user to access only their own document. Saves use a revision check to prevent a device from silently overwriting newer changes from another device; if that happens, sign out and log in again before trying the change again.

## How ranks work

Pull-up, push-up, and dip rep bests are compared with the starting numbers in your profile. Bench press, bicep curl, and squat one-rep maxes are compared with their starting profile values. The Level Up tab records weighted one-rep maxes and bodyweight rep maxes; workout sessions also update strength markers. For other exercises, the app compares results with the first recorded session or max. The progress score is the average percentage improvement across available markers.

Ranks unlock at these progress scores:

| Rank | Score |
| --- | ---: |
| Novice | 0% |
| Contender | 10% |
| Challenger | 25% |
| Expert | 45% |
| Master | 70% |
| Grandmaster | 100% |
| Champion | 140% |
| Legend | 180% |
| Mythic | 230% |
| Overlord | 300% |

Body-weight check-ins are tracked separately and do not affect the strength score.
