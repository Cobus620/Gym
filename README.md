# RISE

RISE is a lightweight gym-session tracker that runs in your browser without a build step and can be installed as a Progressive Web App from its **Install app** button. Its futuristic wordmark sits over an original red wolf silhouette. Rank-ups change the app's color palette, emblem, and rank-card effects. Choose a mythic avatar during setup or change yours from your profile. Search the exercise list while logging workouts, choose the number of sets and adjust each set's weight and reps, and choose bodyweight or added weight for bodyweight movements. Flutter kicks, planks, and dead hangs record duration in seconds. Save reusable workout templates from the Saved sessions tab or load them while logging; loaded workouts can be edited before they are recorded. Record one-rep or rep maxes from the Level Up tab. Use Nutrition to log small, medium, or large general meals and snacks without entering food details, undo entries, and select a calendar day to review its workouts, weight check-ins, and nutrition entries.

## Run it

Open `index.html` in a modern browser, or visit the HTTPS website and use **Install app** to install RISE. Every time RISE opens, choose a saved account to log in or create a new account unless **Keep me logged in on this device** is enabled. Remembered login stores the account's non-extractable encryption key in this browser, not the password; anyone using the same browser profile can reopen that account until you choose **Sign out and lock** in your profile. Remembered logins are device-local. Multiple accounts can be saved in the same browser; each account has its own profile and workout history. To remove an account and its local data, select it on the login screen and choose **Delete selected account**; RISE asks for confirmation before permanently deleting it.

The password derives a key used to encrypt each account's training data in this browser with AES-GCM; the password itself is never saved. Account names are visible on this device to help select the right account. Accounts are device-local and are not synced to other devices. There is no password reset: if a password is forgotten, that account's encrypted data cannot be recovered. Existing unencrypted RISE data can still be secured from the login screen.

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
