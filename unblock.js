/**
 * Facebook Bulk Unblock
 * Paste into the browser console (F12 → Console) on Facebook's blocking settings page.
 * Stop at any time with:  stopUnblock = true
 */
(async () => {
  const MAX = 300;                           // accounts per run
  const MIN_WAIT = 10000, MAX_WAIT = 20000;  // delay between actions (ms)
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const txt = el => (el.textContent || '').trim();
  const waitFor = async (fn, ms = 6000) => {
    for (let t = 0; t < ms; t += 200) { const r = fn(); if (r) return r; await sleep(200); }
    return null;
  };
  const nextUnblock = root =>
    [...root.querySelectorAll('[role="button"]:not([data-done])')].find(b => txt(b) === 'Unblock');
  const confirmBtn = () =>
    [...document.querySelectorAll('[role="dialog"] [role="button"]')].find(b => txt(b) === 'Confirm');
  const limited = () => /temporarily blocked|try again later|can't use this feature|rate limit/i.test(
    [...document.querySelectorAll('[role="dialog"], [role="alert"]')].map(d => d.textContent).join(' '));

  // Find the list container once
  const first = nextUnblock(document);
  if (!first) return console.warn('No Unblock buttons found - make sure the blocked list is visible.');
  let box = first.parentElement;
  while (box && !(box.scrollHeight > box.clientHeight + 50 &&
         /(auto|scroll)/.test(getComputedStyle(box).overflowY))) box = box.parentElement;
  const scroller = box || document.scrollingElement;
  const root = box || document;

  window.stopUnblock = false;
  let done = 0, empty = 0;
  while (done < MAX && !window.stopUnblock) {
    const btn = nextUnblock(root);
    if (!btn) {
      if (++empty > 4) { console.log('✅ Finished the list, or no more names loaded.'); break; }
      scroller.scrollTop = scroller.scrollHeight; await sleep(2000); continue;
    }
    empty = 0;
    btn.dataset.done = '1';
    btn.scrollIntoView({ block: 'center' });
    btn.click();
    const ok = await waitFor(confirmBtn);
    if (!ok) {
      console.warn(limited() ? '⚠️ Facebook is rate limiting - stop for a day.' : '⚠️ Confirm dialog did not appear - stopped for safety.');
      break;
    }
    ok.click();
    await waitFor(() => !confirmBtn(), 8000);
    // Hide the finished row to keep the page light
    const row = btn.closest('[role="listitem"]') || btn.parentElement?.parentElement?.parentElement;
    if (row) row.style.display = 'none';
    done++;
    console.log(`✅ ${done} / ${MAX}`);
    if (done % 25 === 0 && limited()) { console.warn('⚠️ Facebook is rate limiting - stop for a day.'); break; }
    await sleep(MIN_WAIT + Math.random() * (MAX_WAIT - MIN_WAIT));
    if (done % 50 === 0) { console.log('☕ Taking a 1-minute break...'); await sleep(60000); }
  }
  console.log(`Round finished: ${done} accounts.`);
})();
