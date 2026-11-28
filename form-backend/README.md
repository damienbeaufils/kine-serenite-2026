# Request form backend

`Code.gs` is a Google Apps Script web app. It receives a request from the form, checks the Cloudflare Turnstile captcha, validates the fields and emails Virginie. It keeps nothing: no data is stored or logged.

Setup takes about 15 minutes. You need the Google account that will receive the requests and a free Cloudflare account. The menu names below are the ones in the English interfaces of Cloudflare and Google.

## 1. Create the Turnstile widget

1. On <https://dash.cloudflare.com>, open "Turnstile", then "Add widget".
2. Name: `kine-serenite`. Hostname: `kine-serenite.ca`. Mode: Managed.
3. Write down the Site Key and the Secret Key.

## 2. Create the script

1. Go to <https://script.google.com>, signed in to Virginie's Google account, and click "New project".
2. Rename the project `kine-serenite-form`.
3. Replace the contents of `Code.gs` with the contents of `form-backend/Code.gs`. Save.
4. Open "Project Settings" (the gear icon). Under "Script Properties", click "Add script property" three times:

   | Property | Value |
   | --- | --- |
   | `RECIPIENT` | the address that receives the requests |
   | `TURNSTILE_SECRET` | the Turnstile secret key |
   | `ALLOWED_HOSTNAMES` | `kine-serenite.ca` |

## 3. Deploy

1. Click "Deploy", then "New deployment", the gear icon and "Web app".
2. "Execute as": Me. "Who has access": Anyone.
3. Click "Deploy", then "Authorize access". Google shows "Google hasn't verified this app": click "Advanced", then "Go to kine-serenite-form (unsafe)", then "Allow". The script only sends emails from this account, which is the permission Google is asking for.
4. Copy the web app URL (it ends in `/exec`).

## 4. Connect the site

In `shared/utils/site.ts`, set `APPS_SCRIPT_URL` to the `/exec` URL from step 3. Then run `pnpm lint && pnpm typecheck && pnpm generate && pnpm test`.

## 5. Test locally

All three script properties are required. If `TURNSTILE_SECRET` is missing, every request with a token gets `captcha`. If `ALLOWED_HOSTNAMES` is missing, every request with a token gets `server`. If `RECIPIENT` is missing, valid requests get `server`.

The real Turnstile keys only work on `kine-serenite.ca`, so local tests use Cloudflare's test keys. Set `TURNSTILE_SITE_KEY` in `site.ts` to the test site key `1x00000000000000000000AA` and `TURNSTILE_SECRET` to the test secret `1x0000000000000000000000000000000AA` (the captcha always passes). With a test key, Cloudflare always reports `example.com` as the hostname (see <https://developers.cloudflare.com/turnstile/troubleshooting/testing/>). Add `example.com` to `ALLOWED_HOSTNAMES` for the first four rows, then remove it for the last one. The secret `2x0000000000000000000000000000000AA` always fails the captcha. To keep test emails out of Virginie's inbox, set `RECIPIENT` to your own address while you test.

Run the tests on the site served locally (`pnpm generate && pnpm preview`, then <http://localhost:3001/demande-de-massage/>) and read the JSON response in the browser's Network tab. The page itself never sends a request with a missing field or a filled-in honeypot, so send those two by bypassing the form.

| Case | Expected |
| --- | --- |
| Complete request, secret `1x…AA`, `example.com` allowed | `{"ok":true}`, one email received |
| Required field missing (sent by bypassing the form) | `{"ok":false,"error":"validation"}`, no email |
| `site_web` field filled in (the bot trap, sent by bypassing the form) | `{"ok":true}`, no email |
| Secret `2x…AA` | `{"ok":false,"error":"captcha"}`, no email |
| Secret `1x…AA`, `example.com` not in `ALLOWED_HOSTNAMES` | `{"ok":false,"error":"captcha"}`, no email |

The automated tests of `Code.gs` run with `pnpm vitest run test/form-backend.test.ts`.

## 6. Go live

1. In the script properties, set `TURNSTILE_SECRET` to the real secret key from step 1, `ALLOWED_HOSTNAMES` to `kine-serenite.ca` only, and `RECIPIENT` to Virginie's address. Property changes don't need a redeploy. If the test secret stays in place with `example.com` allowed, the captcha lets every bot through.
2. In `shared/utils/site.ts`, set `TURNSTILE_SITE_KEY` to the real site key from step 1, and commit it with `APPS_SCRIPT_URL`. Both values are public: they ship in the page. The secret key never goes in the repo. On `main`, a test in `test/content.test.ts` fails while either value is still a placeholder.
3. Once the site is live, send a request on <https://kine-serenite.ca/demande-de-massage/> and check in the inbox (not the spam folder) that:

   - the subject is « Nouvelle demande de massage adapté »
   - "Reply" goes to the email address typed in the form (Reply-To), and a request without an email address has no Reply-To
   - the body has one line per field: Pour, Nom, Courriel, Téléphone, Lieu du soin, Municipalité, Message

Once the real keys are in, the form fails locally: Cloudflare only accepts the real site key on `kine-serenite.ca`. To test locally again, go back to the test values from step 5.

## Publish a new version

After changing `Code.gs`, paste the new code and save. Then click "Deploy", "Manage deployments", the pencil icon, set "Version" to "New version" and click "Deploy". The `/exec` URL stays the same. A "New deployment" would create a different URL, which you would then have to copy into `site.ts`.

Changing a script property (recipient, secret key, hostnames) doesn't need a redeploy.

## Limits

- Emails go out from Virginie's Google account. Google caps a free account at about 100 emails a day, far more than the form needs.
- If the script crashes or the email fails to send, the form shows its error message, and the visitor can try again or call.
