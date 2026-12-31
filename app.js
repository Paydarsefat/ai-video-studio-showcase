{
  const $ = id => document.getElementById(id), video = $('video'), tabs = document.querySelector('.cards');
  const el = (tag, text, attrs = {}) => { const e = document.createElement(tag); if (text) e.textContent = text; for (const k in attrs) e.setAttribute(k, attrs[k]); return e; };
  let run, version, lines = [];

  const play = at => {
    if (at !== undefined) video.currentTime = at;
    video.play().catch(() => {});
    const r = video.getBoundingClientRect();
    if (r.top < 72 || r.bottom > innerHeight) video.scrollIntoView({ block: 'center' });
  };

  const showVersion = v => {
    version = v;
    video.pause();
    video.replaceChildren(el('track', '', { kind: 'captions', srclang: 'en', label: 'English', src: `media/${v.file}.vtt`, default: '' }));
    video.poster = `media/${v.file}.jpg`;
    video.src = `media/${v.file}.mp4`;
    video.setAttribute('aria-label', `${run.title}, ${v.length}`);
    [...$('versions').children].forEach((b, i) => b.setAttribute('aria-pressed', run.versions[i] === v));
    $('asks').replaceChildren(...(v.asks ? [el('span', 'Changes requested'), ...v.asks.map(t => el('p', t))] : [el('span', run.versions.length > 1 ? 'Before any feedback.' : 'The first version was kept.')]));
    lines = v.cues.map(([at, text]) => {
      const b = el('button', text, { type: 'button' });
      if (v.new?.includes(text)) b.className = 'new';
      b.onclick = () => play(at + .01);
      return b;
    });
    $('script').replaceChildren(...lines.map(b => { const li = el('li'); li.append(b); return li; }));
    $('details').textContent = v.details;
  };

  const showRun = r => {
    run = r;
    $('question').textContent = r.q;
    $('title').textContent = r.title;
    [...tabs.children].forEach((t, i) => { const on = RUNS[i] === r; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; if (on) $('panel').setAttribute('aria-labelledby', t.id); });
    $('versions').replaceChildren(...(r.versions.length > 1 ? r.versions.map(v => { const b = el('button', v.name, { type: 'button' }); b.onclick = () => showVersion(v); return b; }) : []));
    showVersion(r.versions.at(-1));
  };

  video.ontimeupdate = () => {
    const t = video.currentTime, now = t ? version.cues.findLastIndex(c => c[0] <= t) : -1;
    lines.forEach((b, i) => i === now ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
  };

  RUNS.forEach((r, i) => {
    const t = el('button', '', { type: 'button', role: 'tab', id: `tab-${r.id}`, 'aria-controls': 'panel' });
    const pic = el('span', '', { class: 'pic' });
    pic.append(el('img', '', { src: `media/cover-${r.id}.svg`, alt: '' }), el('i', '', { class: 'playbtn' }), el('small', r.versions.at(-1).length));
    t.append(pic, el('b', r.title));
    t.onclick = () => { showRun(r); play(); };
    t.onkeydown = e => { const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!step) return; e.preventDefault(); const n = (i + step + RUNS.length) % RUNS.length; showRun(RUNS[n]); tabs.children[n].focus(); };
    tabs.append(t);
  });
  showRun(RUNS[0]);

  // Highlight the script line that the silent hero clip is showing.
  const hero = $('hero'), starts = [0, 2.38, 4.94, 7.49], heroLines = [...$('lines').children];
  const mark = () => { const now = starts.findLastIndex(s => s <= hero.currentTime); heroLines.forEach((l, i) => l.classList.toggle('on', i === now)); };
  const pause = $('pause');
  let held = matchMedia('(prefers-reduced-motion: reduce)').matches;
  hero.ontimeupdate = mark;
  hero.onplay = hero.onpause = () => { pause.textContent = hero.paused ? 'Play clip' : 'Pause clip'; };
  pause.onclick = () => { held = !hero.paused; held ? hero.pause() : hero.play(); };
  new IntersectionObserver(([e]) => { e.isIntersecting && !held ? hero.play().catch(() => {}) : hero.pause(); }, { threshold: .2 }).observe(hero);
  mark(); hero.onpause();

  $('peek').onclick = () => { showRun(RUNS[0]); play(); };
  $('open').onclick = () => { video.pause(); $('run').showModal(); $('walk').play().catch(() => {}); };
  $('close').onclick = () => $('run').close();
  $('run').onclick = e => { if (e.target === $('run')) $('run').close(); };
  $('run').onclose = () => $('walk').pause();
}
