// Writes marketing/whatsapp-playbook.md from public/admin/replies.js, so the doc and the dashboard never differ.
const fs = require('fs'); const path = require('path');
const R = require(path.join(__dirname, '../public/admin/replies.js'));
const q = R.quick.map((r) => `### /${r.key}\n*Use when:* ${r.when}\n\n\`\`\`\n${r.text}\n\`\`\`\n`).join('\n');
const md = `# Heartwise WhatsApp playbook

Generated from \`public/admin/replies.js\`. Edit that file, then run \`node marketing/build-playbook.js\`. The same replies appear in the dashboard under **Replies**, with a Copy button.

## One-time setup in WhatsApp Business (about 15 minutes)
1. **Business profile:** name Heartwise; category Health/Beauty; description "Original Forever Living heart-support pack. Pay on delivery in Lagos, Abuja, Port Harcourt and Warri."; website ${R.site}.
2. **Greeting message** (Business tools → Greeting message → send to everyone, after 14 days): paste the greeting below. It sends the Food Guide automatically, so you never send it by hand.
3. **Away message** (outside 8 pm – 7 am): paste the away message below.
4. **Quick replies** (Business tools → Quick replies): add each reply below with its shortcut name.
5. **Labels:** create Hot, Warm, Cool and Customer (rules in funnel.md).
6. **Catalogue:** add one item, Heartwise Daily Pack, ₦152,000, with the pack photo and the website link.

## Your daily 15 minutes on WhatsApp
1. Read new chats. The first word shows the source: CHECK, STATUS, PACK or ORDER.
2. ORDER → open the dashboard, tap **Confirm** on that order. Label Hot.
3. CHECK → send /check. Label Warm if score is 7 or more or it is for a parent, otherwise Cool.
4. STATUS → send /what. Label Warm.
5. PACK → answer with the matching quick reply below. Label Hot if they asked price, delivery or payment.
6. Questions → use the quick reply that fits. Never type claims from memory.
7. Follow up: Hot in 1 hour; Warm next day with /follow1; Cool on day 3 with /follow3, then stop.

## Golden rules
- Never say cure, treat, heal, reverse or lower BP. Never tell anyone to stop or reduce medicine.
- Never send account details before the order is confirmed in the dashboard.
- Give no dose numbers. Say "follow each label".
- Voice notes are fine for warmth, but send prices and links as text.

## Greeting message
\`\`\`
${R.greeting}
\`\`\`

## Away message
\`\`\`
${R.away}
\`\`\`

## Quick replies
${q}
## Order messages (dashboard buttons)
Confirm (with account details and both free guides) → Send to rider (with seal rule) → On the way → Send receipt → Day-7 check-in → Ask for testimonial → Reorder reminder (day 25+).
`;
fs.writeFileSync(path.join(__dirname, 'whatsapp-playbook.md'), md);
console.log('written', md.length);
