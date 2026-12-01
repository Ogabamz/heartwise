# Heartwise – sales and bookkeeping system

This folder holds your complete sales system:

- **Sales site** (`public/index.html`). The buyer reads, orders and gets a WhatsApp confirmation button.
- **Order backend** (`functions/api/order.js`). It saves each order and sends you an alert on WhatsApp and email.
- **Owner dashboard** (`/admin`). Here you see orders, send messages to customers and riders, and track stock, expenses, profit, reorders and the change log.
- **Automatic books.** A sale counts when you tick "Money received". The dashboard then builds the profit-and-loss statement and ledger itself.
- **Meta link.** Every paid order tells Meta "Purchase". Your Status ads then learn to show to real buyers.

Everything runs free on Cloudflare: Pages, Functions and the D1 database.

## Costs

| Item | Cost |
|---|---|
| Cloudflare Pages, Functions and D1 database | Free |
| Domain heartwise.com.ng (Whogohost or similar) | about ₦3,000–₦10,000 a year |
| WhatsApp order alert (CallMeBot) | Free |
| WhatsApp order alert (official Cloud API, optional) | about ₦10–₦15 per alert |
| Email alert (Resend) | Free up to 3,000 a month |

## One-time setup (about 45 minutes)

Do these steps on your laptop. Send me a screenshot if any step fails.

### 1. Install the tools
1. Install Node.js (LTS) from nodejs.org.
2. Open a terminal in this folder.
3. Run `npm install`.

### 2. Create your free Cloudflare account
1. Sign up at dash.cloudflare.com.
2. Run `npx wrangler login`. A browser window opens. Approve it.

### 3. Create the database
1. Run `npx wrangler d1 create heartwise-db`.
2. Copy the `database_id` it shows into `wrangler.toml`.
3. Run `npx wrangler d1 execute heartwise-db --remote --file=schema.sql`.

### 4. Fill in your business details
Open `wrangler.toml`. Fill in these settings:
- `BUSINESS_WHATSAPP`: the number customers chat to, in the form 234XXXXXXXXXX
- `OWNER_WHATSAPP`: the number that receives order alerts
- `OWNER_EMAIL`: the email address that receives order alerts
- `SITE_URL`, for example `https://heartwise.com.ng`

Price, cost and delivery fee are already set: ₦152,000, ₦122,000 and ₦5,000.

### 5. Set the secrets
Run each command. Type the value when the terminal asks for it.

```
npx wrangler pages secret put ADMIN_PASSWORD
npx wrangler pages secret put BANK_DETAILS
npx wrangler pages secret put CALLMEBOT_PHONE
npx wrangler pages secret put CALLMEBOT_KEY
npx wrangler pages secret put RESEND_KEY
```

- **ADMIN_PASSWORD**: choose a long password. It opens your dashboard.
- **BANK_DETAILS**: your bank name, account number and account name on one line. Only the dashboard can read it. It goes into each WhatsApp confirmation, never onto the site.
- **CallMeBot** (free WhatsApp alerts):
  1. Save +34 644 66 32 62 in your phone.
  2. Send it the WhatsApp message `I allow callmebot to send me messages`.
  3. It replies with your API key.
  4. Use your number (234...) as CALLMEBOT_PHONE.
- **Resend** (free email alerts): sign up at resend.com and create an API key.

### 6. Publish the site
1. Run `npx wrangler pages deploy`.
2. Cloudflare gives you a free address such as `heartwise.pages.dev`.
3. Later, add your own domain under Pages > Custom domains.

### 7. Add your photos
Put these four photos in `public/assets/`:
- `pack.jpg`: the full pack together. Use a portrait shot.
- `gel.jpg`: the Aloe Vera Gel.
- `cardio.jpg`: the CardioHealth with CoQ10 box.
- `arctic.jpg`: the Arctic Sea.

Then publish again (step 6). Until the photos are in, the site shows a neat tinted panel.

### 8. Trust details
The site shows no CAC or NAFDAC claims. When your CAC registration is ready, I add it to the trust band and the footer.

### 9. Install the dashboard on your phone
1. Open `https://your-site/admin` in Chrome on your phone.
2. Choose "Add to Home screen".
3. It now opens like an app.

## Your daily routine on the dashboard (15–20 minutes)

1. **New order alert on WhatsApp.** Open the order and tap **Confirm**. WhatsApp opens with the confirmation message already written. Press send.
2. **Choose a rider.** Type the rider's name and set the status to "With rider". Tap **Send to rider** and pick the rider's chat. The delivery details are already written.
3. **Rider delivers and the customer transfers.** Check your bank app. Tick **Money received**. The books update and Meta gets the purchase signal. Tap **Send receipt**.
4. **Five days later**, tap **Ask for testimonial**. Save the voice notes and videos customers send you.
5. **Once a week**, open **Reorders** and send each reminder. Enter your ad spend under **Expenses** (category Ads).
6. **End of month**, open **Books** and choose **Print or save as PDF**. That is your monthly profit-and-loss statement.

## Adding testimonials to the site

Put customer videos or voice notes in `public/assets/voices/`. Add an entry to `public/data/testimonials.json`:

```json
[
  { "name": "Mrs Adebayo", "city": "Abuja", "quote": "Short line in her own words.", "video": "/assets/voices/adebayo.mp4" }
]
```

Use only real customers, and only with their permission. The section stays hidden until the first entry exists.

## Undo

Every change is saved in **Log** with its old value. Tap **Undo** to restore the old value. Expenses are never deleted, only hidden, and the undo brings them back.

## Optional: official WhatsApp Cloud API alerts

Use this instead of CallMeBot if you want Meta's official channel:
1. Create a Meta app with WhatsApp.
2. Get an approved utility template called `new_order_alert` with one body variable.
3. Set the secrets `WA_TOKEN` and `WA_PHONE_NUMBER_ID`.

## Meta Pixel and Conversions API (for Status ads)

1. In Meta Events Manager, create a Pixel.
2. Put its ID in `META_PIXEL_ID` in `wrangler.toml`.
3. Generate a Conversions API token and run `npx wrangler pages secret put META_CAPI_TOKEN`.

The site then sends these events:
- `PageView` and `ViewContent` when someone opens the page
- `InitiateCheckout` when they start the order form
- `Lead` when they place an order
- `Purchase` when you tick Money received

The Purchase event comes from the server, so ad blockers cannot stop it.

The **Buyers list for Meta** export under Books gives you a customer file. Upload it to create a Custom Audience and a Lookalike Audience.
