// Heartwise WhatsApp replies. One source for the dashboard "Replies" tab and marketing/whatsapp-playbook.md.
// Keep every fact in line with marketing/funnel.md.
(function (root) {
  const SITE = 'https://www.heartwise.workers.dev';
  const R = {
    site: SITE,
    greeting:
`Welcome to Heartwise. Thank you for your message.

Your free Heart-Smart Nigerian Food Guide: ${SITE}/guides/heart-smart-food-guide.pdf

We sell one thing: the Heartwise Daily Pack. It is three original Forever Living supplements for daily heart support: Aloe Vera Gel, CardioHealth with CoQ10 and Arctic Sea omega-3.

₦152,000. Free delivery and pay on delivery in Lagos, Abuja, Port Harcourt and Warri.

See how it works, or order in one minute: ${SITE}

Send your question here. We reply within a few hours.`,
    away:
`Thank you for your message to Heartwise. We are away now and will reply first thing. You can read about the Daily Pack and order any time here: ${SITE}`,
    quick: [
      { key: 'what', when: 'What is it? / STATUS ad', text:
`The Heartwise Daily Pack is three original Forever Living food supplements in one daily routine:

1. Aloe Vera Gel (1 litre): the drink you mix into.
2. CardioHealth with CoQ10 (30 packets): CoQ10 with vitamins B6, B12 and folic acid.
3. Arctic Sea (120 softgels): omega-3 EPA and DHA.

CoQ10 gives heart cells energy, and our CoQ10 levels fall as we age. EPA and DHA contribute to the normal function of the heart. B6, B12 and folic acid contribute to normal homocysteine metabolism.

It is daily support for your heart. It is not a medicine. Full details: ${SITE}` },
      { key: 'how', when: 'How do I take it?', text:
`One simple routine each day:
1. Pour the Aloe Vera Gel into a glass.
2. Stir in one CardioHealth packet and drink it.
3. Take your Arctic Sea softgels with food.

Follow each label for the exact amount. Every pack comes with our free Daily Routine and BP Log card.` },
      { key: 'price', when: 'Price / why so much?', text:
`The full pack is ₦152,000. It holds three full-size original products: 1 litre of Aloe Vera Gel, 30 CardioHealth packets and 120 Arctic Sea softgels.

You also get free delivery in Lagos, Abuja, Port Harcourt and Warri, the Daily Routine and BP Log card, the Food Guide and a reorder reminder.

You pay only after you see the sealed pack.` },
      { key: 'pod', when: 'Pay on delivery?', text:
`Yes. In Lagos, Abuja, Port Harcourt and Warri you pay on delivery.

The rider brings your pack. You check the seals. Then you pay by transfer, and we send your receipt here on WhatsApp.

If a seal is broken or an item is wrong, do not pay. The rider takes it back.` },
      { key: 'other', when: 'Outside the four cities', text:
`We deliver to every state. Outside Lagos, Abuja, Port Harcourt and Warri, delivery is ₦5,000 and you pay by transfer before we dispatch. Total for one pack: ₦157,000.

We confirm your order here, then send our account details. You get a receipt and your delivery day.` },
      { key: 'original', when: 'Is it original?', text:
`Yes. These are original Forever Living products. Forever Living is a US company founded in 1978 that sells in over 160 countries.

Every item reaches you factory-sealed with its batch number and expiry date. Check the seals in front of the rider before you pay.` },
      { key: 'drug', when: 'Is it a drug? / I take BP medicine', text:
`No, it is not a drug. It is a pack of food supplements.

Please keep taking your medicine exactly as your doctor says. Ask your doctor before you start, especially if you take blood thinners. CoQ10 and omega-3 can interact with some medicines.` },
      { key: 'cure', when: 'Will it cure / lower my BP?', text:
`We will be honest with you: we do not promise that, and please be careful of anyone who does.

The pack gives your heart daily nutritional support. Keep your medicine, keep checking your BP and use the pack alongside your doctor's advice.` },
      { key: 'parent', when: 'Buying for a parent', text:
`Many of our buyers order for a parent. Fill in their name, phone and address here: ${SITE}/#order

We call them before the rider leaves. You can pay from anywhere by transfer, or they can pay on delivery. We send you both the receipt.` },
      { key: 'order', when: 'Ready to order', text:
`Great. Order here in one minute: ${SITE}/#order

Or send me these and I will place it for you:
Name:
Phone:
Full address and landmark:
City:
Number of packs:` },
      { key: 'guide', when: 'Send the Food Guide', text:
`Here is your free Heart-Smart Nigerian Food Guide: ${SITE}/guides/heart-smart-food-guide.pdf

Start with page 3: the seasoning cubes. One small change this week makes a difference.` },
      { key: 'check', when: 'Reply to a CHECK message', text:
`Thank you for doing the Heart Check. Here is your free Food Guide: ${SITE}/guides/heart-smart-food-guide.pdf

Your first step is free: get a BP reading this week. Most pharmacies do it in minutes.

If you want daily support for the heart, this is what we offer: ${SITE}/#science

Any questions? Ask me here.` },
      { key: 'follow1', when: 'Warm lead, next day', text:
`Good morning. Did you get a chance to read the Food Guide?

If you want to start the daily routine, remember: in our four cities you pay only after you see the sealed pack. Order here: ${SITE}/#order` },
      { key: 'follow3', when: 'Cool lead, day 3, last message', text:
`Hello. This is my last message so I do not disturb you. If you ever want the Heartwise Daily Pack for yourself or a parent, the link is here: ${SITE}

Stay well, and do check the BP.` },
    ],
  };
  if (typeof module !== 'undefined') module.exports = R; else root.HW_REPLIES = R;
})(this);
