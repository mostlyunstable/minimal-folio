# Guestbook backend

The site is static. The guestbook needs somewhere to store notes, and this folder is a small
reference backend for that: a Cloudflare Worker with a KV store. It's free on the Cloudflare free tier.

**It isn't deployed yet.** Until `PUBLIC_GUESTBOOK_API` is set, the guestbook says it isn't connected
and won't show the form, so nobody's note is silently thrown away.

## API contract

Any backend works as long as it does this:

| Method | Path       | Body                                   | Response                                   |
| ------ | ---------- | -------------------------------------- | ------------------------------------------ |
| GET    | `/entries` | –                                      | `{ entries: [{ id, name, message, createdAt }] }` (newest first) |
| POST   | `/entries` | `{ name, message, website, elapsed }`  | `201 { entry }` or `4xx { error }`         |

`website` is a honeypot (always empty for real people), and `elapsed` is how many milliseconds the form was open.

## Deploy the Worker

```bash
npm i -g wrangler
wrangler login
wrangler kv namespace create GUESTBOOK      # copy the id it prints
```

Create `worker/wrangler.toml`:

```toml
name = "guestbook"
main = "guestbook.js"
compatibility_date = "2026-12-01"

kv_namespaces = [{ binding = "GUESTBOOK", id = "<the id from above>" }]

[vars]
ALLOWED_ORIGIN = "https://your-domain.com"
```

```bash
cd worker
wrangler secret put SALT        # any random string, used to hash IPs for rate limiting
wrangler deploy
```

Then set the Worker URL in the site's `.env` and rebuild:

```
PUBLIC_GUESTBOOK_API=https://guestbook.<your-subdomain>.workers.dev
```

## Spam protection

- Hidden honeypot field and a minimum time-to-submit (bots get a fake success and nothing is stored).
- Links are rejected.
- One note per IP per minute, five per day. Only a salted hash of the IP is kept, and it expires.
- Name max 40 characters, message max 280. Control characters are stripped and everything is
  escaped when it's rendered.
- To delete a note, edit the `entries` key in the KV dashboard.
