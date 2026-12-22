# Heartwise funnel map

This file is the single source of truth. Every ad, page, video and WhatsApp message must match it. If you change a fact here, change it everywhere.

## Fixed facts
| Fact | Value |
|---|---|
| Product | Heart Health Combo: Forever Aloe Vera Gel (1 litre), Forever CardioHealth with CoQ10 (30 packets), Forever Arctic Sea (120 softgels) |
| Price | ₦150,000 a pack |
| Free delivery and pay on delivery | Lagos, Abuja, Port Harcourt and Warri |
| Other states | ₦5,000 delivery, paid by transfer before dispatch |
| Payment | Bank transfer. Account details only in the WhatsApp confirmation. Never on the site or ads. |
| WhatsApp | 0906 348 3741 (wa.me/2349063483741) |
| Website | www.heartwise.workers.dev |
| Dose | "Follow each label." We give no dose numbers until confirmed. |
| Disclaimer | "Food supplements. Not a medicine. If you take medicine, ask your doctor first." |

## The promise chain (what each step says, in order)
1. **Problem.** 1 in 3 Nigerian adults has high blood pressure. Most feel nothing. It is called the silent killer.
2. **First action (free).** Check your BP, or your parent's BP. Most pharmacies do it in minutes.
3. **Why routines fail.** People forget and money runs short. A routine only helps if you keep it.
4. **What helps.** CoQ10 (energy for heart cells; levels fall with age), omega-3 EPA and DHA (normal heart function) and B6, B12 and folic acid (normal homocysteine metabolism).
5. **The pack.** One glass of gel, one CardioHealth packet, your softgels. Follow each label.
6. **Trust.** Original Forever products. Sealed with batch and expiry. Pay when it arrives. Receipt on WhatsApp.
7. **Honesty.** Supports your heart. Works alongside your doctor. Never a cure.
8. **Offer.** ₦150,000. Free delivery in four cities. Free reorder reminder.
9. **Risk reversal.** Check-the-seal promise: broken seal or wrong item, do not pay; the rider takes it back.

## Free gifts
| Gift | Who gets it | When |
|---|---|---|
| Reorder reminder | Every buyer | About 25 days after delivery |

## Paths
```
COLD (does not know us)
  Ad "It gives no warning" / "When last did Mummy check her BP?"
     → sales page → order form → WhatsApp confirm
  Status ad (click-to-WhatsApp)
     → WhatsApp "STATUS" message → what it is + page link → order

WARM (knows the problem, wants a solution)
  Ad "Daily Heart Care Pack" / "For Mummy and Daddy"
     → sales page → order form → WhatsApp confirm

BUYER
  Order → confirm → rider → seals checked → paid → receipt
     → day 7 check-in → testimonial ask → day 25 reorder reminder
```

## WhatsApp start codes
Every pre-filled message starts with a code word, so Bamz knows the source at a glance and can tap the matching quick reply.

| Code | Source | Pre-filled text |
|---|---|---|
| STATUS | Status and click-to-WhatsApp ads | `STATUS – Hello Heartwise. I saw your ad. What is the Heart Health Combo?` (set in Ads Manager) |
| PACK | Sales page | `PACK – Hello Heartwise, I have a question about the Heart Health Combo.` |
| ORDER | After the order form | `ORDER – Hello Heartwise, I just placed order HW-XXXX.` |

## Lead labels (WhatsApp Business labels)
- **Hot:** placed an order, or asked price, delivery or payment.
- **Warm:** is buying for a parent, or asked what the combo is.
- **Cool:** asked a general question only.
- **Customer:** paid at least once.
Follow up Hot within 1 hour, Warm the next day, Cool on day 3 once only.

## Claims (hard rules)
See brand-context.md. Never: cure, treat, heal, reverse, lower BP, stop or replace medicine. Never ask "Do you have high BP?" in an ad.

## Ads and where each one goes
The finished cold ads (C and D) and the 45 s video still show the old quiz. Do not run them until they are remade.

| Ad | File | Audience | Destination | Primary text (first line) |
|---|---|---|---|---|
| C feed "Most of them feel fine" | ads/ad-coldC-feed.jpg | Cold, 35–65, 4 cities | /?utm_campaign=cold-silent | 1 in 3 Nigerian adults has high blood pressure, and most feel nothing. See the Heart Health Combo. |
| D feed "When last did Mummy check her BP?" | ads/ad-coldD-feed.jpg | Cold, 25–45 (carers) | /?utm_campaign=cold-mummy | High blood pressure usually has no signs. Show her you care with the Heart Health Combo. |
| C Status | ads/ad-coldC-status.jpg | Cold | Click-to-WhatsApp, pre-filled `STATUS – Hello Heartwise. I saw your ad. What is the Heart Health Combo?` | Original Forever heart-support products. Tap Send message. |
| D Status | ads/ad-coldD-status.jpg | Cold carers | Click-to-WhatsApp, same pre-filled text | When last did Mummy check her BP? Tap Send message to talk to us. |
| Explainer video 45 s | ads/heartwise-explainer-45s.mp4 | Cold and warm, Reels and Status | /?utm_campaign=video | Watch: why your heart needs more after 40. |
| A feed / Status "Daily Heart Care Pack" | ads/ad-feedA.jpg, ad-statusA.jpg | Warm: page visitors, chatters | /?utm_campaign=warm-pack#order or WhatsApp `STATUS – Hello Heartwise. I saw your ad. What is the Heart Health Combo?` | Original Forever heart-support pack. Pay on delivery. |
| B feed / Status "For Mummy and Daddy" | ads/ad-feedB.jpg, ad-statusB.jpg | Warm carers | /?utm_campaign=warm-parents#order or WhatsApp (same) | Send daily heart care to your parents. They pay when it arrives. |

**Budget split at ₦3,000 a day:** cold ₦2,000 (sales page + Status), warm retargeting ₦1,000 (pixel visitors and WhatsApp chatters). Retargeting audiences need about 2 weeks of cold traffic first; until then run cold only.
