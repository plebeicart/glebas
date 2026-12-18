function init() {
  const el = s => document.querySelector(s);
  const all = s => Array.from(document.querySelectorAll(s));
  const menu = el('#menu');
  menu.onclick = () => menu.setAttribute('aria-expanded', String(el('nav').classList.toggle('open')));
  el('nav').onclick = () => {
    el('nav').classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
  };
  let ctx;
  el('#sound').onclick = async () => {
    if (!ctx) {
      ctx = new AudioContext();
      const gain = ctx.createGain();
      gain.gain.value = .025;
      gain.connect(ctx.destination);
      for (const f of [110, 110.25, 164.81, 220, 261.63, 329.63]) {
        const o = ctx.createOscillator();
        o.frequency.value = f;
        o.connect(gain);
        o.start();
      }
    } else if (ctx.state === 'running') await ctx.suspend();else await ctx.resume();
    el('#sound').setAttribute('aria-pressed', String(ctx.state === 'running'));
  };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Layer positions in percent of the stack width, from the sesame bun down.
  const layers = all('.stack img');
  const closed = [0, 32, 44, 61, 83];
  const open = [0, 46, 75, 107, 144];
  const scroll = () => {
    const y = el('article').getBoundingClientRect().top;
    const t = Math.max(0, Math.min(1, -y / innerHeight));
    layers.forEach((img, i) => {
      const top = (closed[i] - 55) * (1 - t) + (open[i] - 86) * t;
      img.style.top = top + '%';
      img.style.zIndex = String(layers.length - i);
    });
    if (!reduce) el('.photo').style.transform = 'translateY(' + Math.min(scrollY, innerHeight) * .22 + 'px)';
  };
  scroll();
  window.addEventListener('scroll', scroll);
  const observer = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    observer.unobserve(e.target);
    if (reduce) return;
    e.target.animate([{
      opacity: 0,
      translate: '0 45px'
    }, {
      opacity: 1,
      translate: '0 0'
    }], {
      duration: 850,
      easing: 'ease-out'
    });
    if (e.target.id === 's1') all('.stats strong').slice(0, 2).forEach(n => {
      const goal = parseInt(n.innerText),
        start = performance.now();
      function tick() {
        const t = Math.min(1, (performance.now() - start) / 1500);
        n.innerText = Math.round(goal * (1 - (1 - t) ** 3)) + '%';
        if (t < 1) requestAnimationFrame(tick);
      }
      tick();
    });
  }), {
    threshold: .12
  });
  all('section,footer').forEach(s => observer.observe(s));
  all('.actions button').forEach((b, i) => {
    const n = all('.actions strong')[i],
      key = 'glebas-' + i;
    try {
      n.innerText = localStorage.getItem(key) || '0';
    } catch {}
    b.onclick = () => {
      n.innerText = String(Number(n.innerText) + 1);
      try {
        localStorage.setItem(key, n.innerText);
      } catch {}
      const words = ['Планета аплодирует стоя.', 'Харизма вышла на орбиту!', 'Корона сидит идеально.', 'Глебас одобрительно кивнул.'];
      el('[role=status]').innerText = i ? 'Бургер принят. Кунжут пересчитан.' : words[Math.floor(Math.random() * words.length)];
      if (reduce) return;
      const r = b.getBoundingClientRect();
      for (let j = 0; j < (i ? 1 : 72); j++) {
        const p = document.createElement('div');
        p.style.cssText = 'position:fixed;pointer-events:none;z-index:20;left:' + (r.left + r.width / 2) + 'px;top:' + r.top + 'px;' + (i ? 'width:100px;height:100px;background:url(./images/burger.webp) center/contain no-repeat' : 'width:8px;height:13px;background:' + (j % 2 ? '#ffac26' : '#ffe796'));
        document.body.append(p);
        const x = (Math.random() - .5) * 650;
        p.animate(i ? [{
          transform: 'translate(-50%,0) scale(.2)'
        }, {
          transform: 'translate(-50%,-180px) rotate(25deg)'
        }, {
          transform: 'translate(-50%,-350px) scale(0)'
        }] : [{
          transform: 'none'
        }, {
          transform: 'translate(' + x + 'px,-' + Math.random() * 420 + 'px) rotate(330deg)'
        }, {
          transform: 'translate(' + x * 1.4 + 'px,220px) rotate(760deg)',
          opacity: 0
        }], 1100).onfinish = () => p.remove();
      }
    };
  });
};init()