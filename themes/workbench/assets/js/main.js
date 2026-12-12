(() => {
  // ---------- drag things around (desk pieces, version photos) ----------
  let topZ = 30;
  document.querySelectorAll('.draggable').forEach((el) => {
    let sx, sy, ox, oy, moved = false, down = false;
    el.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 || e.pointerType === 'touch') return;
      down = true; moved = false;
      sx = e.clientX; sy = e.clientY;
      ox = parseFloat(el.style.getPropertyValue('--dx')) || 0;
      oy = parseFloat(el.style.getPropertyValue('--dy')) || 0;
      el.setPointerCapture(e.pointerId);
      if (el.classList.contains('me')) { held = null; measureZones(); }
    });
    el.addEventListener('pointermove', (e) => {
      if (!down) return;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (!moved && Math.hypot(dx, dy) < 6) return;
      if (!moved) { moved = true; el.classList.add('dragging'); el.style.zIndex = ++topZ; }
      el.style.setProperty('--dx', ox + dx + 'px');
      el.style.setProperty('--dy', oy + dy + 'px');
      if (el.classList.contains('me')) handCheck(el);
    });
    const end = () => {
      if (down && moved && el.classList.contains('me')) {
        if (held) { const href = held.p.href; el.classList.add('opening'); setTimeout(() => { location.href = href; }, 250); }
        else {
          // dropped (almost) off the screen: walk back to her spot
          const r = el.getBoundingClientRect();
          if (r.right < 60 || r.left > innerWidth - 60 || r.bottom < 60 || r.top > innerHeight - 60) {
            el.style.removeProperty('--dx'); el.style.removeProperty('--dy');
          }
          bump(el, 'dropped', 800);
        }
        el.classList.remove('holding');
      }
      down = false; el.classList.remove('dragging');
    };
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
    // a drag should not count as a click (no navigation, no zoom)
    el.addEventListener('click', (e) => {
      if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; }
    }, true);
  });

  // ---------- the little me can pick up a project card with her hand ----------
  // Each card's spot on the desk is its zone. While she is dragged, her hand holds the card
  // whose zone it is in; leaving the zone puts the card back. Letting go opens the held card.
  let held = null;
  let zones = [];
  const page = (r) => ({ l: r.left + scrollX, t: r.top + scrollY, r: r.right + scrollX, b: r.bottom + scrollY });
  function measureZones() {
    zones = [...document.querySelectorAll('.bench > .piece')].map((p) => {
      const dx = parseFloat(p.style.getPropertyValue('--dx')) || 0;
      const dy = parseFloat(p.style.getPropertyValue('--dy')) || 0;
      const box = page(p.getBoundingClientRect());
      return { p, dx, dy, box, cx: (box.l + box.r) / 2, cy: box.t + (box.b - box.t) * 0.2 };
    });
  }
  let carried = null; // a copy of the held card, drawn above everything so it sits in front of her hand
  function putBack(z) {
    z.p.classList.remove('picked');
    if (carried) { carried.remove(); carried = null; }
  }
  function pickUp(z) {
    z.p.classList.add('picked');
    carried = z.p.cloneNode(true);
    carried.classList.remove('draggable', 'picked', 'dragging');
    carried.classList.add('carried');
    carried.removeAttribute('href');
    // all positioning is set inline so it never depends on the stylesheet
    Object.assign(carried.style, {
      position: 'fixed', left: '0px', top: '0px', margin: '0', zIndex: '1000',
      width: z.p.offsetWidth + 'px', pointerEvents: 'none', visibility: 'visible',
      transform: 'rotate(' + (z.p.style.getPropertyValue('--r') || '0deg') + ')',
      boxShadow: '0 6px 6px rgba(40,25,10,.15), 0 26px 40px rgba(40,25,10,.3)',
    });
    carried.style.removeProperty('--dx'); carried.style.removeProperty('--dy');
    document.body.appendChild(carried);
  }
  function handCheck(meEl) {
    const hand = meEl.querySelector('.arm circle');
    if (!hand || !zones.length) return;
    const h = hand.getBoundingClientRect();
    const hxC = h.left + h.width / 2, hyC = h.top + h.height / 2;
    const hx = hxC + scrollX, hy = hyC + scrollY;
    const z = zones.find((q) => hx > q.box.l && hx < q.box.r && hy > q.box.t && hy < q.box.b) || null;
    if (held && held !== z) { putBack(held); held = null; }
    if (z && held !== z) { held = z; pickUp(z); }
    meEl.classList.toggle('holding', !!held);
    const hi = meEl.querySelector('.me-hi');
    if (hi) hi.textContent = held ? 'let go to open!' : 'hi!';
    if (carried) { // the card hangs from her fingers, in front of the hand
      carried.style.left = hxC - carried.offsetWidth / 2 + 'px';
      carried.style.top = hyC - carried.offsetHeight * 0.15 + 'px';
    }
  }
  // coming back with the browser's back button: put everything back in its place
  window.addEventListener('pageshow', (e) => {
    if (!e.persisted) return;
    held = null; zones = [];
    document.querySelectorAll('.carried').forEach((c) => c.remove());
    document.querySelectorAll('.picked').forEach((c) => c.classList.remove('picked'));
    document.querySelectorAll('.draggable').forEach((d) => { d.style.removeProperty('--dx'); d.style.removeProperty('--dy'); d.style.zIndex = ''; });
    document.querySelectorAll('.held, .holding, .opening').forEach((d) => d.classList.remove('held', 'holding', 'opening'));
    const hi = document.querySelector('.me-hi'); if (hi) hi.textContent = 'hi!';
  });

  // ---------- the little me on the home page: click to wave ----------
  function bump(el, cls, ms) {
    el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls);
    clearTimeout(el['_t' + cls]); el['_t' + cls] = setTimeout(() => el.classList.remove(cls), ms);
  }
  const me = document.querySelector('.me');
  if (me) {
    const wave = () => bump(me, 'waving', 2100);
    me.addEventListener('click', wave);
    me.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); wave(); } });
    setTimeout(wave, 1200); // say hi once when the page opens
  }

  // ---------- lightbox ----------
  const lb = document.getElementById('lightbox');
  if (lb) {
    const lbImg = lb.querySelector('img');
    document.addEventListener('click', (e) => {
      const img = e.target.closest('img.zoomable');
      if (!img) return;
      lbImg.src = img.dataset.full || img.src;
      lbImg.alt = img.alt;
      lb.hidden = false;
    });
    const close = () => { lb.hidden = true; lbImg.src = ''; };
    lb.addEventListener('click', close);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  }

  // ---------- contribution: move the section out of the notes ----------
  const notes = document.getElementById('notes');
  const contrib = document.getElementById('contrib');
  if (!notes || !contrib) return;

  const h2s = [...notes.querySelectorAll(':scope > h2')];
  // take a whole "## ..." section (heading + everything until the next h2), unchanged
  const grab = (re) => {
    const h = h2s.find((x) => re.test(x.textContent));
    if (!h) return null;
    const nodes = [];
    let n = h.nextElementSibling;
    while (n && n.tagName !== 'H2') { nodes.push(n); n = n.nextElementSibling; }
    while (nodes.length && nodes[nodes.length - 1].tagName === 'HR') nodes.pop().remove();
    h.remove();
    return { title: h.textContent.trim(), nodes };
  };
  const mine = grab(/contribution/i);
  if (!mine) return;
  const team = grab(/team|acknowledg/i);
  const last = notes.lastElementChild;
  if (last && last.tagName === 'HR') last.remove();

  // the card keeps the original headings and text, nothing is re-sorted or dropped
  const cols = contrib.querySelectorAll('.contrib-col');
  contrib.querySelector('.contrib-title').textContent = mine.title;
  cols[0].querySelector('h3').remove();
  mine.nodes.forEach((n) => contrib.querySelector('.contrib-me').appendChild(n));
  if (team) {
    cols[1].querySelector('h3').textContent = team.title;
    team.nodes.forEach((n) => contrib.querySelector('.contrib-team').appendChild(n));
  } else cols[1].remove();
  contrib.hidden = false;

  // ---------- hands rise when the card scrolls into view ----------
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) { contrib.classList.add('open'); io.disconnect(); } });
    }, { threshold: 0.25 });
    io.observe(contrib);
  } else contrib.classList.add('open');
})();
