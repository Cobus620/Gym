# Optional six-digit password reset

The GitHub Pages build uses Firebase reset links until SIX_DIGIT_RESET in app.js is turned on. Registration verification still uses the Firebase email link. Do not enable the new option until the two server functions are deployed and mail delivery has passed a test. No password, vault key or workout data goes through the new endpoints.

## Activation by the Firebase project administrator

1. Start in a separate Firebase test project with email/password authentication, Firestore, Functions billing and a test sender. Check the Firestore location and update the function region and client endpoint together if necessary. Replace the CORS origin in functions/index.js with the exact test origin and use the test Firebase client configuration. Check quotas and budget alerts before enabling billing. Never put service account credentials or mail secrets in GitHub or the browser.
2. Verify a sending domain with Resend and create a sending-only key for that domain. Set ASCND_RESET_FROM in the local ignored functions/.env.PROJECT_ID file to a verified sender address. From the repository root, run npm ci --prefix functions with Node 22. Use Firebase CLI to sign in to the correct project. Set two separate secrets using the prompts below. Generate a new random secret with at least 32 random bytes for ASCND_RESET_SECRET. Use the sending-only API key for ASCND_RESEND_KEY.

       firebase functions:secrets:set ASCND_RESET_SECRET --project PROJECT_ID
       firebase functions:secrets:set ASCND_RESEND_KEY --project PROJECT_ID

3. Verify all client reads and writes are denied for ascndReset, ascndResetLimits and ascndResetMail. The repository rules already deny unmatched paths. Check deployed rules too. Set a Firestore TTL policy on expiresAt in each of those three collection groups. TTL cleanup can incur costs. Expiry is enforced on the server independently. Restrict administrator access to these collections and logs. Give the request function only Firestore access and access to its bound secret. The mail worker also needs Firebase Auth user lookup and reset link generation, Eventarc delivery and its bound secrets. Review the runtime identities and payment limits before going live.
4. Deploy only the two new functions. Replace PROJECT_ID throughout with the intended project. Leave the existing account cleanup function unchanged.

       firebase deploy --only functions:ascndResetMail,functions:ascndResetCode --project PROJECT_ID

5. In a test build set SIX_DIGIT_RESET to true. Confirm the endpoint points to the same project. Use a disposable account to test inbox delivery, invalid codes, a resend after 60 seconds, expiry, replay, password change, returning login, a remembered vault and a backup recovery code. Check that switching to the Firebase link still works. Rate limits are five messages per address per hour and 30 per network address per hour, with five guesses per challenge and 60 checks per network address per hour. Check client IP handling behind your proxy. CORS alone does not prevent abuse. Configure edge abuse controls and monitor Firestore, mail and Functions usage. Queued requests return the same acknowledgement for unknown addresses and throttled requests. Check function logs and mail delivery status for provider failures.
6. Repeat setup for rise-gym-tracker with the production origin and sender. Only after delivery is confirmed, enable SIX_DIGIT_RESET in app.js, bump the app.js query in index.html and service-worker.js and increment CACHE_NAME. Publish all three together. To roll back, disable the switch and bump the versions again. If retiring the service, remove both deployed endpoints and rotate the secrets. A client switch alone does not disable server traffic.

The PIN is exchanged once for a Firebase password reset action. Firebase still validates the action and performs the password change. A PIN expires in ten minutes and the app gives ten minutes to finish after exchange. Firebase controls the action's own validity. Email cannot decrypt an account vault.
