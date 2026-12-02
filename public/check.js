// Heartwise Heart Check: six habit questions, a score of 0–12, tailored tips and a WhatsApp hand-off.
(function () {
  const $ = (s) => document.querySelector(s);
  let cfg = { businessWhatsapp: '2349168524520', pixelId: '' };
  const params = new URLSearchParams(location.search);
  const track = (ev, data, custom) => { try { window.fbq && fbq(custom ? 'trackCustom' : 'track', ev, data || {}); } catch (e) {} };

  // who: 'me' or 'parent'. Text uses {you} / {your} / {are} so one question set serves both.
  const Q = [
    { id: 'who', q: 'Who is this check for?', opts: [['Me', 'me'], ['My parent or a relative', 'parent']] },
    { id: 'age', q: 'How old {are} {you}?', opts: [['Under 40', 0], ['40 to 59', 1], ['60 or older', 2]] },
    { id: 'bp', q: 'When did {you} last check {your} blood pressure?', opts: [['In the last 6 months', 0], ['6 months to a year ago', 1], ['Over a year ago, never or not sure', 2]] },
    { id: 'family', q: 'Has a parent, brother or sister had high BP, a stroke or a heart attack?', opts: [['No', 0], ['Not sure', 1], ['Yes', 2]] },
    { id: 'salt', q: 'How many seasoning cubes go into a pot of soup or stew at home?', opts: [['None or one', 0], ['Two', 1], ['Three or more', 2]] },
    { id: 'move', q: 'How often {do} {you} walk briskly or exercise for 30 minutes?', opts: [['Most days', 0], ['Some days', 1], ['Rarely', 2]] },
    { id: 'sleep', q: 'How {is} {your} sleep and stress most weeks?', opts: [['Good sleep, little stress', 0], ['Sometimes poor', 1], ['Often poor sleep or high stress', 2]] },
  ];
  const A = {};
  let i = 0;

  const words = () => A.who === 'parent'
    ? { you: 'they', your: 'their', are: 'are', do: 'do', is: 'is', You: 'They', Your: 'Their' }
    : { you: 'you', your: 'your', are: 'are', do: 'do', is: 'is', You: 'You', Your: 'Your' };
  const fill = (t) => { const w = words(); return t.replace(/\{(\w+)\}/g, (_, k) => w[k] ?? k); };

  function show() {
    const item = Q[i];
    $('#count').textContent = `Question ${i + 1} of ${Q.length}`;
    $('#bar').style.width = `${(i / Q.length) * 100}%`;
    $('#question').textContent = fill(item.q);
    const box = $('#options');
    box.innerHTML = '';
    item.opts.forEach(([label, val]) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'q-opt'; b.textContent = label;
      if (A[item.id] === val) b.classList.add('on');
      b.addEventListener('click', () => { A[item.id] = val; next(); });
      box.appendChild(b);
    });
    $('#back').hidden = i === 0;
    $('#question').focus?.();
  }
  function next() { i++; if (i < Q.length) show(); else finish(); }

  function finish() {
    const score = Q.slice(1).reduce((s, q) => s + (A[q.id] || 0), 0);
    const w = words();
    const forParent = A.who === 'parent';
    $('#card').hidden = true;
    const r = $('#result'); r.hidden = false;
    $('#score').textContent = score;

    let band, text;
    if (score <= 4) { band = 'Good habits. Keep them.'; text = `${w.Your} answers show mostly healthy habits. Keep them up, and keep checking the BP.`; }
    else if (score <= 7) { band = 'Some habits to watch.'; text = `A few of ${w.your} answers raise heart risk. Small daily changes make a real difference.`; }
    else { band = 'This heart needs attention now.'; text = `Several of ${w.your} answers raise heart risk. Start with a BP check this week, then the tips below.`; }
    $('#band').textContent = band;
    $('#bandText').textContent = text;
    r.classList.toggle('high', score >= 8);

    $('#bpText').textContent = A.bp === 0
      ? `Good. Keep checking every month and write each reading down.`
      : `${forParent ? 'Help them get' : 'Get'} a BP reading this week. Most pharmacies do it in a few minutes. High blood pressure usually has no signs, so a reading is the only way to know.`;

    // Pick the three most useful tips from the answers.
    const pool = [];
    if (A.salt > 0) pool.push(['Cut the cubes.', 'Use half the seasoning cubes this week. Get flavour from onions, garlic, ginger, pepper and scent leaf.']);
    if (A.move > 0) pool.push(['Walk 30 minutes.', 'A brisk 30-minute walk, five days a week, meets the WHO target of 150 minutes.']);
    if (A.sleep > 0) pool.push(['Protect sleep.', 'Aim for 7 to 8 hours. Keep the phone away from the bed.']);
    if (A.family > 0) pool.push(['Know the family history.', 'Tell the doctor about family high BP or stroke. It changes how often the BP should be checked.']);
    pool.push(['Eat oily fish twice a week.', 'Titus, sardines or fresh catfish. Pepper soup or grilled, not fried. Their omega-3s support normal heart function.']);
    pool.push(['Half the plate, vegetables.', 'Ugu, efo, okra and garden egg. Eat a fruit instead of a biscuit.']);
    pool.push(['Swap the drinks.', 'Water or zobo with no added sugar instead of soft drinks and malt.']);
    $('#tips').innerHTML = '';
    pool.slice(0, 3).forEach(([h, t]) => {
      const li = document.createElement('li');
      li.innerHTML = '<b></b> <span></span>';
      li.querySelector('b').textContent = h; li.querySelector('span').textContent = t;
      $('#tips').appendChild(li);
    });
    $('#tipsHead').textContent = forParent ? 'Three tips to share with them' : 'Your three food and habit tips';

    const msg = `CHECK – Hello Heartwise. I did the Heart Check (score ${score} of 12, for ${forParent ? 'a parent' : 'myself'}). Please send my free Food Guide.`;
    $('#waGuide').href = `https://wa.me/${cfg.businessWhatsapp}?text=${encodeURIComponent(msg)}`;
    $('#waGuide').onclick = () => track('Contact', { content_name: 'Heart Check guide', value: score });
    $('#toPack').onclick = () => track('HeartCheckToPage', { score }, true);
    track('CompleteRegistration', { content_name: 'Heart Check', value: score, status: forParent ? 'parent' : 'self' });
    r.focus();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function pixel(id) {
    if (!id) return;
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments) };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0;
      t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s) }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', id); fbq('track', 'PageView');
  }

  $('#start').addEventListener('click', () => { $('#intro').hidden = true; $('#card').hidden = false; i = 0; show(); track('HeartCheckStart', { source: params.get('utm_campaign') || 'direct' }, true); });
  $('#back').addEventListener('click', () => { if (i > 0) { i--; show(); } });

  (async () => {
    try { const r = await fetch('/api/config'); if (r.ok) cfg = { ...cfg, ...(await r.json()) }; } catch (e) {}
    const chat = `https://wa.me/${cfg.businessWhatsapp}?text=${encodeURIComponent('PACK – Hello Heartwise, I have a question about the Daily Pack.')}`;
    document.querySelectorAll('[data-wafoot]').forEach((a) => (a.href = chat));
    pixel(cfg.pixelId);
  })();
})();
