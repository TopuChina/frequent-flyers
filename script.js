{
  // ---- Settings you may want to change ----
  const WHATSAPP = '8801714418363';                   // receives membership messages; country code, no +
  const GROUP_CODE_ENDS = '2026-12-15T00:00:00+08:00'; // when the WeChat group code stops working
  // To renew: replace assets/group-qr.png with a fresh group code and change the date above.
  // After that date the page shows assets/contact-qr.png (a personal code, which does not expire).

  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
  let lang = store.get('ffa-lang') === 'bn' ? 'bn' : 'en';
  const L = (en, bn) => lang === 'bn' ? bn : en;

  const ref = (new URLSearchParams(location.search).get('ref') || '').trim().slice(0, 40);
  if (ref) { $('#by').hidden = false; $('#by b').textContent = ref; }

  // ---- WeChat code ----
  const code = () => {
    const ends = new Date(GROUP_CODE_ENDS), group = new Date() < ends;
    const src = group ? 'assets/group-qr.png' : 'assets/contact-qr.png';
    if ($('#qr').getAttribute('src') !== src) $('#qr').src = src;
    $('#save').href = src;
    $('#qr').alt = group ? L('WeChat group QR code', 'উইচ্যাট গ্রুপের কিউআর কোড') : L('WeChat contact QR code', 'উইচ্যাট যোগাযোগের কিউআর কোড');
    $('#scan').textContent = group ? L('Scan in WeChat to join the group', 'গ্রুপে যোগ দিতে উইচ্যাটে স্ক্যান করুন') : L('Add us on WeChat and we will invite you to the group', 'উইচ্যাটে আমাদের যুক্ত করুন, আমরা গ্রুপে আমন্ত্রণ জানাব');
    $('#zh').textContent = group ? '微信扫码入群' : '微信扫码添加，邀您入群';
  };

  // ---- Join ----
  $('#joinform').onsubmit = e => {
    e.preventDefault();
    const n = $('#name').value.trim(), t = $('#trade').value.trim();
    const m = [L('Hello, I would like to join the Frequent Flyers Association.', 'আসসালামু আলাইকুম, আমি Frequent Flyers Association-এর সদস্য হতে চাই।')];
    if (n) m.push(L('Name: ', 'নাম: ') + n);
    if (t) m.push(L('Business: ', 'ব্যবসা: ') + t);
    if (ref) m.push(L('Invited by: ', 'আমন্ত্রণ জানিয়েছেন: ') + ref);
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(m.join('\n'))}`, '_blank', 'noopener');
  };

  // ---- Invite ----
  const invite = () => {
    const n = $('#from').value.trim(), url = location.origin + location.pathname + (n ? '?ref=' + encodeURIComponent(n) : '');
    $('#who').textContent = n || L('Your name', 'আপনার নাম');
    $('#link').textContent = url;
    $('#share').href = 'https://wa.me/?text=' + encodeURIComponent(L('Join me in the Frequent Flyers Association, for people who fly between China and Bangladesh for business: ', 'চায়না ও বাংলাদেশের মধ্যে ব্যবসার জন্য যাতায়াতকারীদের সংগঠন Frequent Flyers Association-এ আমার সাথে যোগ দিন: ') + url);
  };
  $('#from').oninput = invite;
  $('#copy').onclick = async () => {
    const b = $('#copy');
    try { await navigator.clipboard.writeText($('#link').textContent); b.textContent = L('Copied', 'কপি হয়েছে'); }
    catch { getSelection().selectAllChildren($('#link')); b.textContent = L('Link selected', 'লিংক সিলেক্ট হয়েছে'); }
    setTimeout(() => { b.textContent = L('Copy link', 'লিংক কপি করুন'); }, 2000);
  };

  // ---- Language ----
  const texts = $$('[data-bn]').map(el => [el, el.textContent, el.dataset.bn]);
  const hints = $$('[data-ph-bn]').map(el => [el, el.placeholder, el.dataset.phBn]);
  const speak = () => {
    document.documentElement.lang = lang;
    texts.forEach(([el, en, bn]) => { el.textContent = L(en, bn); });
    hints.forEach(([el, en, bn]) => { el.placeholder = L(en, bn); });
    $('#lang').textContent = L('বাংলা', 'English'); $('#lang').lang = L('bn', 'en');
    code(); invite();
  };
  $('#lang').onclick = () => { lang = L('bn', 'en'); store.set('ffa-lang', lang); speak(); };
  speak();
}
