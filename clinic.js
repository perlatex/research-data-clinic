(() => {
  'use strict';
  // 自定义静态列表没有 .list 元素，Quarto 切换锚点时仍会读取此表。
  window['quarto-listings'] ??= {};

  const pick = selector => document.querySelector(selector);
  const all = selector => Array.from(document.querySelectorAll(selector));
  const menu = pick('#menu');
  const setMenu = open => {
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? '收起导航' : '展开导航');
    menu.querySelector('use').setAttribute('href', open ? '#i-close' : '#i-menu');
  };
  menu.addEventListener('click', event => {
    event.stopPropagation();
    setMenu(menu.getAttribute('aria-expanded') !== 'true');
  });
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menu.focus();
    }
  });
  pick('.header').addEventListener('focusout', event => {
    if (!pick('.header').contains(event.relatedTarget)) setMenu(false);
  });
  const navLinks = all('nav a[href^="#"]');
  const sections = navLinks.map(link => pick(link.hash));
  function highlight() {
    const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
    let current = 0;
    for (let j = 1; j < sections.length; j++) {
      if (sections[j].getBoundingClientRect().top <= Math.max(window.innerHeight * .29, 124)) current = j;
    }
    if (atEnd) current = sections.length - 1;
    navLinks.forEach((item, i) => {
      if(i === current) item.setAttribute('aria-current', 'location');
      else item.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', highlight, {passive:true});
  window.addEventListener('resize', highlight);
  highlight();

  // 视频信息由 Quarto 列表生成，标题、视频地址和播放顺序只在 YAML 中维护。
  const lectures = all('[data-kind="lecture"]');
  const cases = all('[data-kind="case"]');
  const films = [...lectures, ...cases];
  if (lectures.length) {
    all('[data-featured]').forEach(link => link.href = lectures[0].href);
  }
  const player = pick('#player');
  const video = player.querySelector('video');
  const issue = player.querySelector('.video-error');
  const playlist = player.querySelector('.playlist');
  let playing = null;
  let trigger;
  function play(id) {
    if (id === playing) {
      if (video.paused) video.play().catch(() => {});
      return;
    }
    playing = id;
    const list = lectures.includes(id) ? lectures : cases;
    const title = (list === lectures ? '往期讲座 · ' : '案例 ' + (cases.indexOf(id)+1) + ' · ') + id.dataset.name;
    pick('#movieTitle').textContent = title;
    video.setAttribute('aria-label', title);
    const url = id.href;
    issue.hidden = true;
    issue.querySelector('a').href = url;
    if (!player.open) {
      playlist.replaceChildren();
      list.forEach(i => {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = i.dataset.name;
        button.dataset.item = films.indexOf(i);
        button.addEventListener('click', () => play(i));
        playlist.appendChild(button);
      });
      player.showModal();
      document.body.classList.add('playing');
    }
    for (const item of playlist.children) item.setAttribute('aria-pressed', String(+item.dataset.item === films.indexOf(id)));
    video.src = url;
    video.play().catch(() => { /* 支持浏览器限制自动播放时手动点击播放控件 */ });
  }
  [...films, ...all('[data-featured]')].forEach(link => {
    link.addEventListener('click', event => {
      if (!player.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const selected = link.hasAttribute('data-featured') ? lectures[0] : link;
      if (!selected) return;
      event.preventDefault();
      trigger = link;
      play(selected);
    });
  });
  video.addEventListener('error', () => {
    if (playing !== null) issue.hidden = false;
  });
  pick('.close').addEventListener('click', () => player.close());
  player.addEventListener('click', event => {
    if (event.target !== player) return;
    const r = player.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) player.close();
  });
  player.addEventListener('close', () => {
    playing = null;
    video.pause();
    video.removeAttribute('src');
    video.load();
    document.body.classList.remove('playing');
    trigger?.focus({preventScroll:true});
  });

  let revert;
  const copy = pick('.copy');
  const status = pick('.feedback');
  copy.addEventListener('click', async () => {
    const num = pick('#qq');
    clearTimeout(revert);
    let copied = false;
    try {
      await navigator.clipboard.writeText(num.textContent.trim());
      copied = true;
    } catch {
      const range = document.createRange();
      range.selectNodeContents(num);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      try {copied = document.execCommand('copy');} catch {}
      if(copied) sel.removeAllRanges();
    }
    if(copied) {
      copy.querySelector('span').textContent = '已复制';
      copy.querySelector('use').setAttribute('href','#i-check');
      status.textContent = '';
    } else status.textContent = '请长按或选择号码复制';
    revert = setTimeout(() => {
      copy.querySelector('span').textContent = '复制 QQ 号';
      copy.querySelector('use').setAttribute('href','#i-copy');
      status.textContent = '';
    },2600);
  });
})();
