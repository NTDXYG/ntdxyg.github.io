(function () {
  'use strict';

  var root = document.documentElement;
  var state = { data: null, lang: 'zh', rank: null, ccf: null, pubBody: null, pubSection: null };

  var UI = {
    zh: {
      lang: { label: '语言' },
      theme: { label: '主题', light: '浅色', dark: '深色', eye: '护眼' },
      nav: {
        label: '章节',
        research: '研究方向',
        experience: '教育与工作经历',
        projects: '科研项目',
        publications: '代表性成果',
        service: '学术服务与荣誉'
      },
      menu: '目录', phone: '手机：',
      cite: { label: '引用导出', copy: '复制引用', done: '已复制', manual: '请手动复制', download: '下载 .bib', close: '关闭' },
      profile: { label: '个人资料', metrics: '主要指标', cv: '简历 PDF', contact: '与我联系', copy: '复制邮箱', copied: '已复制', copyFailed: '无法自动复制，请选中邮箱复制' },
      navigation: { top: '回到顶部' },
      error: { load: '无法加载 data/site.js。请确认它和本页在同一目录。' },
      ccf: { label: '是否使用 CCF', on: '使用 CCF', off: '不使用 CCF' },
      rank: { label: '分区体系', print: '分区体系：{name}' },
      pub: { count: '{label} {n} 篇', countPlural: '{label} {n} 篇', sep: '；', scholar: 'Google Scholar', dblp: 'DBLP', lookup: '搜索论文：{title}（{provider}，新窗口）', impactFactor: '影响因子: {value}', cnkiImpactFactor: '影响因子: {value}（知网复合）' },
      print: { cv: 'CV', noCcf: ' · 不使用CCF' },
      footer: { updated: '最近更新：{date}' },
      newYear: { music: '元旦音乐', error: '音乐暂时无法播放', days: '距离元旦还有 {n} 天', one: '距离元旦还有 1 天', today: '元旦快乐！' }
    },
    en: {
      lang: { label: 'Language' },
      theme: { label: 'Theme', light: 'Light', dark: 'Dark', eye: 'Reading' },
      nav: {
        label: 'Sections',
        research: 'Research',
        experience: 'Experience',
        projects: 'Projects',
        publications: 'Publications',
        service: 'Service'
      },
      menu: 'Menu', phone: 'Phone: ',
      cite: { label: 'Export citation', copy: 'Copy citation', done: 'Copied', manual: 'Copy manually', download: 'Download .bib', close: 'Close' },
      profile: { label: 'Profile', metrics: 'Metrics', cv: 'CV · PDF', contact: 'Contact me', copy: 'Copy email', copied: 'Copied', copyFailed: 'Select the email address to copy it manually' },
      navigation: { top: 'Back to top' },
      error: { load: 'Cannot load data/site.js. Make sure it sits next to this page.' },
      ccf: { label: 'Use CCF', on: 'Use CCF', off: 'Do not use CCF' },
      rank: { label: 'Ranking system', print: 'Ranking: {name}' },
      pub: { count: '{label} · {n} paper', countPlural: '{label} · {n} papers', sep: '; ', scholar: 'Google Scholar', dblp: 'DBLP', lookup: 'Search for {title} ({provider}, new window)', impactFactor: 'Impact Factor: {value}', cnkiImpactFactor: 'Impact Factor: {value} (CNKI composite)' },
      print: { cv: 'CV', noCcf: ' · no CCF' },
      footer: { updated: 'Last updated: {date}' },
      newYear: { music: 'New Year music', error: 'Music unavailable', days: '{n} days until New Year', one: '1 day until New Year', today: 'Happy New Year!' }
    }
  };

  var ICONS = {
    scholar: '<path d="M12 3.5 1.8 8.6 12 13.7l10.2-5.1L12 3.5Z"/><path d="M5.6 11v4.4c0 1.8 2.9 3.2 6.4 3.2s6.4-1.4 6.4-3.2V11"/>',
    github: '<path d="M9 19.5c-3.5 1-3.5-1.8-5-2.2m10 4.2v-3.4c0-1 .1-1.4-.5-2 2.3-.3 4.5-1.2 4.5-5a3.9 3.9 0 0 0-1.1-2.7 3.6 3.6 0 0 0-.1-2.7s-1.1-.3-3.5 1.4a8.6 8.6 0 0 0-4.6 0C6.3 5.4 5.2 5.7 5.2 5.7a3.6 3.6 0 0 0-.1 2.7A3.9 3.9 0 0 0 4 11.1c0 3.8 2.2 4.7 4.5 5-.4.4-.5.9-.5 1.6V21"/>',
    orcid: '<circle cx="12" cy="12" r="9"/><path d="M9.2 8.6v7"/><circle cx="9.2" cy="6.9" r=".7" fill="currentColor" stroke="none"/><path d="M12.4 8.6h2.3a3.5 3.5 0 0 1 0 7h-2.3v-7Z"/>',
    cv: '<path d="M13.5 3H6.8A1.8 1.8 0 0 0 5 4.8v14.4A1.8 1.8 0 0 0 6.8 21h10.4a1.8 1.8 0 0 0 1.8-1.8V8.5L13.5 3Z"/><path d="M13.5 3v5.5H19"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3 2"/>',
    copy: '<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h3"/>',
    mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="1.5"/><path d="m4.5 7 7.5 5.5L19.5 7"/>'
  };

  function icon(name) {
    if (window.HomeUI) return HomeUI.icon(name);
    return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
  }

  function el(tag, attrs) {
    var node = document.createElement(tag);
    if (!attrs) return node;
    Object.keys(attrs).forEach(function (key) {
      var value = attrs[key];
      if (key === 'text') node.textContent = value;
      else if (key === 'html') node.innerHTML = value;
      else if (key === 'class') node.className = value;
      else node.setAttribute(key, value);
    });
    return node;
  }

  layui.use(['i18n', 'layer'], function () {
    var $ = layui.$;
    var i18n = layui.i18n;
    var layer = layui.layer;

    var messages = i18n.config.messages || (i18n.config.messages = {});
    (messages['zh-CN'] = messages['zh-CN'] || {}).ui = UI.zh;
    (messages.en = messages.en || {}).ui = UI.en;

    function $t(key, data) {
      return i18n.$t('ui.' + key, data);
    }

    function T(value) {
      if (value === null || value === undefined) return '';
      if (typeof value === 'string') return value;
      return value[state.lang] || value.en || value.zh || '';
    }

    function read(key) {
      try { return localStorage.getItem(key); } catch (e) { return null; }
    }

    function store(key, value) {
      try { localStorage.setItem(key, value); } catch (e) {}
    }

    var navEl = document.getElementById('nav');
    var menu = document.querySelector('.menu-toggle');
    function closeMenu() { menu.setAttribute('aria-expanded', 'false'); }
    menu.addEventListener('click', function () {
      menu.setAttribute('aria-expanded', String(menu.getAttribute('aria-expanded') !== 'true'));
    });
    document.addEventListener('click', function (event) { if (!menu.contains(event.target)) closeMenu(); });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { closeMenu(); menu.focus(); }
    });
    var sidebarEl = document.getElementById('sidebar');
    var contentEl = document.getElementById('content-body');
    var copyrightEl = document.getElementById('copyright');
    var updatedEl = document.getElementById('updated');
    var errorEl = document.getElementById('load-error');
    var langSelect = document.getElementById('lang-toggle');
    var themeMeta = document.querySelector('meta[name="theme-color"]');
    var themeButtons = document.querySelectorAll('.theme-option');
    var topbar = document.querySelector('.topbar');
    var backToTop = document.getElementById('back-to-top');

    function syncHeaderHeight() {
      root.style.setProperty('--header-height', topbar.getBoundingClientRect().height + 'px');
    }

    function readingPosition() {
      if (!state.data || window.scrollY < 90) return { top: window.scrollY };
      var limit = topbar.getBoundingClientRect().height + 20;
      var candidates = contentEl.querySelectorAll('.section, [data-reading-key]');
      var anchor = candidates[0];
      Array.prototype.forEach.call(candidates, function (node) {
        if (node.getBoundingClientRect().top <= limit) anchor = node;
      });
      return anchor ? { id: anchor.id, key: anchor.getAttribute('data-reading-key'), offset: anchor.getBoundingClientRect().top - limit } : { top: window.scrollY };
    }

    function restoreReading(position) {
      syncHeaderHeight();
      var anchor = position.id ? document.getElementById(position.id) : null;
      if (position.key) {
        Array.prototype.some.call(contentEl.querySelectorAll('[data-reading-key]'), function (node) {
          if (node.getAttribute('data-reading-key') !== position.key) return false;
          anchor = node;
          return true;
        });
      }
      var target = anchor ? window.scrollY + anchor.getBoundingClientRect().top - topbar.getBoundingClientRect().height - 20 - position.offset : position.top;
      window.scrollTo({ top: Math.max(0, target || 0), behavior: 'instant' });
      updateActive();
    }

    if (window.ResizeObserver) new ResizeObserver(function () { syncHeaderHeight(); updateActive(); }).observe(topbar);
    window.addEventListener('resize', syncHeaderHeight);
    syncHeaderHeight();
    if (backToTop) backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    });

    function setTheme(theme) {
      var next = ['light', 'dark', 'eye'].indexOf(theme) !== -1 ? theme : 'light';
      root.dataset.theme = next;
      store('theme', next);

      Array.prototype.forEach.call(themeButtons, function (button) {
        button.setAttribute('aria-pressed', String(button.dataset.themeValue === next));
      });
      if (themeMeta) themeMeta.setAttribute('content', getComputedStyle(root).getPropertyValue('--paper').trim());
    }

    Array.prototype.forEach.call(themeButtons, function (button) {
      button.addEventListener('click', function () {
        setTheme(button.dataset.themeValue);
      });
    });

    setTheme(root.dataset.theme);
    langSelect.parentElement.insertAdjacentHTML('afterbegin', icon('globe'));

    function fillStaticText() {
      $('[data-i18n]').each(function () {
        var label = $t(this.getAttribute('data-i18n'));
        this.textContent = label;
        if (this.dataset.themeValue) {
          this.title = label;
          this.setAttribute('aria-label', label);
          this.innerHTML = icon(this.dataset.themeValue);
        }
      });
      $('[data-i18n-label]').each(function () {
        this.setAttribute('aria-label', $t(this.getAttribute('data-i18n-label')));
      });
    }

    function setLang(lang, persist) {
      var position = readingPosition();
      state.lang = lang === 'en' ? 'en' : 'zh';
      root.dataset.lang = state.lang;
      root.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
      i18n.set({ locale: state.lang === 'zh' ? 'zh-CN' : 'en' });
      if (persist !== false) store('lang', state.lang);
      if (langSelect) langSelect.value = state.lang;

      fillStaticText();
      paintQuip();
      render();
      restoreReading(position);
    }

    if (langSelect) {
      langSelect.addEventListener('change', function () {
        setLang(langSelect.value);
      });
    }

    function roleLine(profile) {
      var parts = [T(profile.org), T(profile.title)].filter(Boolean);
      var node = el('p', { class: 'role' });
      parts.forEach(function (part) {
        node.appendChild(el('span', { class: 'role-line', text: part }));
      });
      return node;
    }

    var metricsShown = false;
    function countMetrics(metrics) {
      if (metricsShown) return;
      metricsShown = true;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      var counters = [];
      metrics.querySelectorAll('dd').forEach(function (dd) {
        var value = dd.textContent;
        var match = value.match(/^(\d+)(\+?)$/);
        if (!match) return;
        var live = el('span', { class: 'metric-live', 'aria-hidden': 'true', text: '0' + match[2] });
        dd.replaceChildren(el('span', { class: 'metric-final', text: value }), live);
        counters.push({ node: live, target: Number(match[1]), suffix: match[2] });
      });
      var start;
      function tick(now) {
        if (!metrics.isConnected) return;
        if (start === undefined) start = now;
        var progress = Math.min(1, (now - start) / 1200);
        var fraction = 1 - Math.pow(1 - progress, 3);
        counters.forEach(function (counter) {
          counter.node.textContent = Math.floor(counter.target * fraction) + counter.suffix;
        });
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }

    var holidayCard, music, track;
    function holiday() {
      if (!holidayCard) {
        holidayCard = el('div', { class: 'side-card new-year-card' });
        holidayCard.innerHTML = '<canvas width="600" height="400" aria-hidden="true"></canvas><div class="holiday-bar"><span class="holiday-countdown"></span><button type="button" aria-pressed="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 17V6l11-3v12M9 10l11-3"/><ellipse cx="6" cy="17" rx="3" ry="2.5"/><ellipse cx="17" cy="15" rx="3" ry="2.5"/><path class="mute" d="M3 3l18 18"/></svg></button></div>';
        var button = holidayCard.querySelector('button');
        button.onclick = async function () {
          if (track) {
            track.stop();
            track = null;
            button.setAttribute('aria-pressed', 'false');
            music.suspend();
            return;
          }
          button.disabled = true;
          try {
            if (!music) music = new AudioContext();
            await music.resume();
            track = music.createBufferSource();
            track.buffer = chimes(music);
            track.loop = true;
            track.connect(music.destination);
            track.start();
            button.setAttribute('aria-pressed', 'true');
          } catch (err) {
            track = null;
            button.title = $t('newYear.error');
            button.setAttribute('aria-label', button.title);
          } finally { button.disabled = false; }
        };
        drawTree(holidayCard.querySelector('canvas'));
        window.setInterval(function () {
          if (!document.hidden) updateNewYear();
        }, 60 * 60 * 1000);
      }
      var toggle = holidayCard.querySelector('button');
      toggle.title = $t('newYear.music');
      toggle.setAttribute('aria-label', toggle.title);
      return holidayCard;
    }

    function updateNewYear() {
      if (!holidayCard) return;
      // 用资料配置的时区计算当地自然日。
      var timezone = state.data && state.data.profile.meta && state.data.profile.meta.timezone || 'Asia/Shanghai';
      var parts = new Intl.DateTimeFormat('en-US', { timeZone: timezone, year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(new Date());
      var date = {};
      parts.forEach(function (part) { date[part.type] = Number(part.value); });
      var year = date.year;
      var day = Date.UTC(date.year, date.month - 1, date.day) / 86400000;

      var target = Date.UTC(year, 0, 1) / 86400000;
      if (target < day) target = Date.UTC(year + 1, 0, 1) / 86400000;
      var n = Math.round(target - day);
      holidayCard.querySelector('.holiday-countdown').textContent = $t('newYear.' + (n === 0 ? 'today' : n === 1 ? 'one' : 'days'), { n: n });
    }

    // 用明亮的钟琴泛音合成短促的元旦旋律，延音折回循环开头。
    function chimes(ctx) {
      // 欢快的上行主题，加入低音和弦，让音乐与烟花的节奏更贴合。
      var rate = 22050, step = 5600;
      var pitch = { C:523.25, D:587.33, E:659.25, F:698.46, G:784, A:880, B:987.77, c:1046.5 };
      var bars = [
        ['CDE-G', 130.81], ['G-GAB', 196], ['cBAG-E', 164.81], ['E-GC--', 130.81],
        ['CDE-G', 130.81], ['G-ABc', 196], ['cBAG-E', 164.81], ['G---C-', 130.81]
      ];
      var buffer = ctx.createBuffer(1, step * 6 * bars.length, rate);
      var samples = buffer.getChannelData(0);
      function bell(hz, start, volume) {
        for (var i = 0; i < rate * 2; i++) {
          var t = i / rate, a = t * hz * 2 * Math.PI;
          samples[(start + i) % samples.length] += volume * Math.min(1, t * 100) * Math.exp(-4 * t) * (Math.sin(a) + .24 * Math.sin(a * 2.01) + .11 * Math.sin(a * 3));
        }
      }
      bars.forEach(function (bar, i) {
        var start = (6 * i + 2) * step;
        Array.from(bar[0]).forEach(function (note, j) {
          if (note !== '-') bell(pitch[note], start + j * step, .12);
        });
        bell(bar[1], start, .065);
        bell(bar[1] * 1.5, start + 2 * step, .04);
        bell(bar[1] * 2, start + 4 * step, .03);
      });
      return buffer;
    }

    // 元旦卡片：金色年份和祝福语居中作主体，烟花只在两侧上空绽放作为陪衬，避免遮挡文字。
    function drawTree(canvas) {
      var ctx = canvas.getContext('2d');
      if (!ctx) return;
      var tau = 2 * Math.PI, random = Math.random, W = 600, H = 400;
      var gold = ['#ffd98a', '#ffc24d', '#fff0bf'], red = ['#ffb3a0', '#ff9a7a', '#ffe0c8'];
      var stars = Array.from({ length: 70 }, function () {
        return { x: random() * W, y: random() * H * .7, r: .3 + random() * .9, p: random() * tau };
      });
      var rockets = [], fireworks = [], nextLaunch = .3, lastTime = 0;
      // 每个字符单独定位以得到均匀的字距，兼容不支持 letterSpacing 的浏览器。
      function tracked(text, x, y, spacing) {
        var widths = Array.prototype.map.call(text, function (ch) { return ctx.measureText(ch).width; });
        var total = widths.reduce(function (sum, w) { return sum + w; }, 0) + spacing * (text.length - 1);
        var cursor = x - total / 2;
        Array.prototype.forEach.call(text, function (ch, i) {
          ctx.fillText(ch, cursor + widths[i] / 2, y);
          cursor += widths[i] + spacing;
        });
      }
      // 近景烟花在两侧低空大面积绽放，远景烟花在顶部小而暗，拉开空间层次。
      function launch(t) {
        var far = random() < .35, left = random() < .5;
        rockets.push({ x: far ? 70 + random() * 460 : left ? 30 + random() * 110 : 460 + random() * 110, y: far ? 190 : H,
          target: far ? 30 + random() * 45 : 60 + random() * 100, speed: 170 + random() * 40, far: far,
          color: gold[Math.floor(random() * gold.length)], trail: [] });
        nextLaunch = t + .25 + random() * .5;
      }
      function explode(rocket) {
        var ring = random() < .2, count = rocket.far ? 36 : ring ? 44 : 90 + Math.floor(random() * 40), palette = random() < .45 ? red : gold;
        var particles = [];
        for (var i = 0; i < count; i++) {
          var angle = i / count * tau + (random() - .5) * .1;
          var speed = (rocket.far ? 30 + random() * 30 : ring ? 110 : 60 + random() * 90) * (.9 + random() * .2);
          particles.push({ x: rocket.x, y: rocket.y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
            life: 1, decay: .3 + random() * .15, size: rocket.far ? .8 + random() * .8 : 1.5 + random() * 1.6, color: palette[i % palette.length] });
        }
        fireworks.push({ particles: particles, x: rocket.x, y: rocket.y, color: rocket.color, ring: 0, far: rocket.far });
      }
      function paint(t) {
        var dt = Math.min(.06, Math.max(0, t - lastTime));
        lastTime = t;
        if (t >= nextLaunch) launch(t);
        ctx.clearRect(0, 0, W, H);
        ctx.globalCompositeOperation = 'lighter';
        stars.forEach(function (s) {
          ctx.globalAlpha = .14 + .14 * Math.sin(t * 1.3 + s.p);
          ctx.fillStyle = '#ffe9b0'; ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, tau); ctx.fill();
        });
        rockets = rockets.filter(function (rocket) {
          rocket.trail.push({ x: rocket.x, y: rocket.y });
          if (rocket.trail.length > 7) rocket.trail.shift();
          rocket.y -= rocket.speed * dt;
          ctx.strokeStyle = rocket.color; ctx.lineWidth = 1.2; ctx.globalAlpha = .4;
          ctx.beginPath(); rocket.trail.forEach(function (point, i) { i ? ctx.lineTo(point.x, point.y) : ctx.moveTo(point.x, point.y); }); ctx.stroke();
          ctx.fillStyle = '#fff6d6'; ctx.globalAlpha = .9; ctx.beginPath(); ctx.arc(rocket.x, rocket.y, 1.6, 0, tau); ctx.fill();
          if (rocket.y <= rocket.target) { explode(rocket); return false; }
          return true;
        });
        fireworks = fireworks.filter(function (firework) {
          firework.ring = Math.min(1, firework.ring + dt * 4);
          var far = firework.far;
          // 绽放瞬间的光晕，随外圈扩散迅速熄灭，代替生硬的描边圆。
          if (firework.ring < 1) {
            var glow = ctx.createRadialGradient(firework.x, firework.y, 0, firework.x, firework.y, 14 + firework.ring * 36);
            glow.addColorStop(0, 'rgba(255,240,200,' + (.6 * (1 - firework.ring)).toFixed(3) + ')');
            glow.addColorStop(1, 'rgba(255,200,120,0)');
            ctx.fillStyle = glow; ctx.globalAlpha = 1;
            ctx.beginPath(); ctx.arc(firework.x, firework.y, 14 + firework.ring * 36, 0, tau); ctx.fill();
          }
          ctx.lineCap = 'round';
          firework.particles = firework.particles.filter(function (p) {
            var px = p.x, py = p.y;
            p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 22 * dt; p.vx *= .955; p.vy *= .955; p.life -= dt * p.decay;
            if (p.life <= 0) return false;
            var fade = p.life * p.life, size = p.size * (.4 + p.life * .6);
            // 主体是拖尾：线段沿着这一帧的位移向后延长，尾端随速度减慢自然收短。
            ctx.strokeStyle = p.color; ctx.lineWidth = size; ctx.globalAlpha = fade * (far ? .65 : 1);
            ctx.beginPath(); ctx.moveTo(px - (p.x - px) * 1.4, py - (p.y - py) * 1.4); ctx.lineTo(p.x, p.y); ctx.stroke();
            if (p.life > .35) {
              ctx.fillStyle = '#fff8e0'; ctx.globalAlpha = fade * (far ? .5 : .9);
              ctx.beginPath(); ctx.arc(p.x, p.y, size * .45, 0, tau); ctx.fill();
            }
            return true;
          });
          return firework.particles.length > 0;
        });
        ctx.globalCompositeOperation = 'source-over';
        // 年份按“浮现—停留—淡出—留白”循环，祝福语常驻，留白时画面仍有主体。
        var cycle = (t + .6) % 6, ease = function (v) { return v * v * (3 - 2 * v); };
        var alpha = cycle < 1 ? ease(cycle) : cycle < 3.4 ? 1 : cycle < 5.5 ? 1 - ease((cycle - 3.4) / 2.1) : 0;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        if (alpha > 0) {
          var rise = 1 - alpha, scale = 1 + rise * .05;
          ctx.save(); ctx.globalAlpha = alpha;
          ctx.translate(300, 150 - rise * 10); ctx.scale(scale, scale);
          ctx.font = '700 104px Georgia, "Times New Roman", serif';
          ctx.shadowColor = 'rgba(255,190,90,.8)'; ctx.shadowBlur = 24;
          var fill = ctx.createLinearGradient(0, -40, 0, 40);
          fill.addColorStop(0, '#fff8dc'); fill.addColorStop(.55, '#f5c553'); fill.addColorStop(1, '#c88a26');
          ctx.fillStyle = fill; tracked('2027', 0, 0, 6); ctx.restore();
        }
        ctx.strokeStyle = '#d9a84a'; ctx.lineWidth = 1; ctx.globalAlpha = .8;
        ctx.beginPath(); ctx.moveTo(222, 234); ctx.lineTo(292, 234); ctx.moveTo(308, 234); ctx.lineTo(378, 234); ctx.stroke();
        ctx.fillStyle = '#f3c85c'; ctx.beginPath(); ctx.moveTo(300, 229); ctx.lineTo(305, 234); ctx.lineTo(300, 239); ctx.lineTo(295, 234); ctx.closePath(); ctx.fill();
        ctx.font = '600 26px "Microsoft YaHei", "PingFang SC", "Hiragino Sans GB", sans-serif';
        ctx.shadowColor = 'rgba(0,0,0,.4)'; ctx.shadowBlur = 6; ctx.fillStyle = '#f8dd9a'; ctx.globalAlpha = .95;
        tracked('元旦快乐', 300, 270, 12);
        ctx.shadowBlur = 0; ctx.globalAlpha = .55; ctx.fillStyle = '#f0c070';
        ctx.font = '11px Georgia, "Times New Roman", serif'; tracked('HAPPY NEW YEAR', 300, 304, 4);
        ctx.globalAlpha = 1;
      }
      var motion = matchMedia('(prefers-reduced-motion: reduce)'), visible = false, timer, frame = 0;
      function sync() {
        clearInterval(timer);
        if (visible && !document.hidden && !motion.matches) timer = setInterval(function () { paint(++frame / 24); }, 1000 / 24);
      }
      paint(0);
      new IntersectionObserver(function (entries) { visible = entries[entries.length - 1].isIntersecting; sync(); }).observe(canvas);
      motion.addEventListener('change', sync);
      document.addEventListener('visibilitychange', sync);
    }

    function renderSidebar() {
      var p = state.data.profile;
      sidebarEl.replaceChildren();
      sidebarEl.appendChild(el('img', {
        class: 'portrait',
        src: p.photo,
        alt: T(p.name),
        width: '600',
        height: '750'
      }));

      var main = el('div', { class: 'side-main' });
      var identity = el('div', { class: 'identity' });
      identity.appendChild(el('h1', { text: T(p.name) }));
      identity.appendChild(roleLine(p));
      main.appendChild(identity);

      var metrics = el('dl', { class: 'metrics', 'aria-label': $t('profile.metrics') });
      (p.metrics || []).forEach(function (metric) {
        var row = el('div');
        row.appendChild(el('dt', { text: T(metric.label) }));
        row.appendChild(el('dd', { text: metric.value }));
        metrics.appendChild(row);
      });
      main.appendChild(metrics);
      countMetrics(metrics);

      var contacts = el('ul', { class: 'side-contact' });
      (p.contacts || []).forEach(function (contact) {
        var node = el('a', { href: contact.href, 'data-brand': contact.icon });
        if (contact.external) {
          node.setAttribute('target', '_blank');
          node.setAttribute('rel', 'noopener');
        }
        node.innerHTML = icon(contact.icon) + '<span></span>';
        var label = T(contact.label);
        node.setAttribute('aria-label', label);
        node.querySelector('span').textContent = label === 'Google Scholar' ? 'Scholar' : label;

        var item = el('li');
        item.appendChild(node);
        contacts.appendChild(item);
      });

      var actions = el('div', { class: 'profile-actions' });
      var rank = state.rank || 'jcr';
      var ccf = state.ccf === false ? 'no-ccf' : 'ccf';
      var printBtn = el('a', { class: 'profile-action action-primary cv-print', href: 'cv/' + rank + '/' + ccf + '/Guang-Yang-A-' + state.lang + '.pdf', target: '_blank', rel: 'noopener' });
      printBtn.innerHTML = icon('cv');
      printBtn.appendChild(el('span', { text: $t('profile.cv') }));
      actions.appendChild(printBtn);

      if (p.collaboration && p.collaboration.email) {
        var contactAction = el('a', { class: 'profile-action action-secondary', href: 'mailto:' + p.collaboration.email });
        contactAction.innerHTML = icon('mail');
        contactAction.appendChild(el('span', { text: $t('profile.contact') }));
        actions.appendChild(contactAction);
      }
      main.appendChild(actions);
      main.appendChild(contacts);
      if (location.protocol === 'file:' && window.localPrintPhone) {
        var phone = el('span', { class: 'print-only print-phone' });
        phone.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/></svg>';
        phone.append(window.localPrintPhone);
        main.appendChild(phone);
      }

      sidebarEl.appendChild(main);

      if (p.meta) {
        sidebarEl.appendChild(holiday());
        var meta = el('div', { class: 'side-meta' });
        var item = el('p', { class: 'meta-item' });
        item.innerHTML = icon('clock') + '<span class="local-time"></span>';
        meta.appendChild(item);
        sidebarEl.appendChild(meta);
        updateNewYear();
        tickClock();
      }
    }

    function bodyWrap() {
      return el('div', { class: 'section-body' });
    }

    function renderInterests(section) {
      var body = bodyWrap();
      var list = el('dl', { class: 'interests' });

      (section.items || []).forEach(function (item) {
        var row = el('div', { class: 'interest' });
        var term = el('dt', { text: T(item.term) });
        term.insertAdjacentHTML('afterbegin', icon(['generate', 'understand', 'security'][list.childElementCount]));
        row.appendChild(term);
        row.appendChild(el('dd', { text: T(item.desc) }));
        list.appendChild(row);
      });

      body.appendChild(list);
      return body;
    }

    function timeValue(text, part) {
      var raw = String(text || '').trim();
      if (!raw) return null;
      var piece = raw.split(/\s*[–—-]\s*/)[part || 0] || '';
      var match = piece.match(/(\d{4})\D*(\d{1,2})?/);
      if (!match) return null;
      return Number(match[1]) * 100 + (match[2] ? Number(match[2]) : 0);
    }

    function byTime(a, b) {
      for (var part = 0; part < 2; part++) {
        var valueA = timeValue(a.date, part);
        var valueB = timeValue(b.date, part);
        if (valueA == null && valueB == null) return 0;
        if (valueA == null) return 1;
        if (valueB == null) return -1;
        if (valueA !== valueB) return valueB - valueA;
      }
      return 0;
    }

    function renderTimeline(section) {
      var body = bodyWrap();
      var list = el('ul', { class: 'rows' });

      (section.items || []).slice().sort(byTime).forEach(function (item) {
        var row = el('li', { class: 'row' });
        row.appendChild(el('div', { class: 'when', text: item.date }));

        var what = el('div', { class: 'what' });
        var primary = el('p', { class: 'primary' });
        primary.appendChild(document.createTextNode(T(item.org)));
        primary.appendChild(el('span', { class: 'duty', text: T(item.duty) }));
        what.appendChild(primary);

        var advisorName = item.advisor ? T(item.advisor.name).trim() : '';
        if (advisorName) {
          var advisor = el('p', { class: 'advisor' });
          var advisorLabel = T(item.advisor.label).trim();
          if (advisorLabel) advisor.appendChild(document.createTextNode(advisorLabel + ' '));
          var advisorUrl = String(item.advisor.url || '').trim();
          if (advisorUrl) {
            advisor.appendChild(el('a', {
              href: advisorUrl,
              target: '_blank',
              rel: 'noopener',
              text: advisorName
            }));
          } else {
            advisor.appendChild(document.createTextNode(advisorName));
          }
          what.appendChild(advisor);
        }

        row.appendChild(what);
        list.appendChild(row);
      });

      body.appendChild(list);
      return body;
    }

    function projectRoleLabel(role) {
      if (role === 'join') return state.lang === 'zh' ? '参与' : 'Participant';
      if (role === 'lead') return state.lang === 'zh' ? '主持' : 'PI';
      return '';
    }

    function renderProjects(section) {
      var body = bodyWrap();
      var list = el('ul', { class: 'rows' });

      (section.items || []).slice().sort(byTime).forEach(function (item) {
        var row = el('li', { class: 'row' });
        row.appendChild(el('div', { class: 'when', text: item.date }));

        var what = el('div', { class: 'what' });
        what.appendChild(el('p', { class: 'primary', text: T(item.title) }));

        var meta = el('p', { class: 'project-meta' });
        meta.appendChild(el('span', { class: 'funder', text: T(item.funder) }));
        var amount = T(item.amount).trim();
        var role = projectRoleLabel(item.role);
        var tail = [amount, role].filter(Boolean).join(' · ');
        if (tail) meta.appendChild(el('span', { class: 'amount', text: tail }));
        what.appendChild(meta);

        row.appendChild(what);
        list.appendChild(row);
      });

      body.appendChild(list);
      return body;
    }

    var titleBeforePrint = '';

    function printTitle() {
      var profile = state.data && state.data.profile;
      var name = profile ? T(profile.name) : '';
      var rankName = state.pubSection ? rankSystemLabel(state.pubSection) : '';
      var title = name ? name + ' - ' + $t('print.cv') : $t('print.cv');
      if (rankName) title += ' - ' + rankName;
      if (state.ccf === false) title += $t('print.noCcf');
      return title;
    }

    window.addEventListener('beforeprint', function () {
      titleBeforePrint = document.title;
      document.title = printTitle();
    });
    window.addEventListener('afterprint', function () {
      if (titleBeforePrint) document.title = titleBeforePrint;
    });

    function rankSystemLabel(section) {
      var found = null;
      ((section.rank || {}).systems || []).forEach(function (system) {
        if (system.key === state.rank) found = system;
      });
      return found ? T(found.label) : '';
    }

    var BUCKETS = {
      1: { zh: 'CCF-A / 一区', en: 'CCF-A / Q1' },
      2: { zh: 'CCF-B / 二区', en: 'CCF-B / Q2' }
    };

    var ZONE_LABELS = {
      1: { zh: '一区', en: 'Q1' },
      2: { zh: '二区', en: 'Q2' }
    };

    function zoneRank(zone) {
      var value = Number(zone);
      return value === 1 || value === 2 ? value : 9;
    }

    function currentZone(item) {
      var rank = item ? item.rank : null;
      if (rank === null || rank === undefined) return { state: 'none' };
      if (typeof rank === 'number') {
        var numeric = zoneRank(rank);
        return numeric < 9 ? { state: 'zone', value: numeric } : { state: 'drop' };
      }
      if (!Object.prototype.hasOwnProperty.call(rank, state.rank) || rank[state.rank] === '' || rank[state.rank] == null) {
        return { state: 'missing' };
      }
      var value = zoneRank(rank[state.rank]);
      return value < 9 ? { state: 'zone', value: value } : { state: 'drop' };
    }

    function ccfRank(item) {
      return item && (item.ccf === 1 || item.ccf === 2) ? item.ccf : 0;
    }

    function itemBucket(item) {
      var zone = currentZone(item);
      if (zone.state === 'drop' || zone.state === 'missing') return 0;
      var ccf = ccfRank(item);
      if (!state.ccf) return zone.state === 'zone' ? zone.value : 0;
      if (zone.state === 'zone') {
        if (!ccf) return zone.value;
        return Math.min(ccf, zone.value) === 1 ? 1 : 2;
      }
      return ccf;
    }

    function bucketLabel(section, bucket) {
      var rank = section && section.rank;
      var configured = state.ccf ? rank && rank.buckets : rank && rank.zones;
      var fallback = state.ccf ? BUCKETS : ZONE_LABELS;

      if (configured) {
        for (var i = 0; i < configured.length; i++) {
          if (configured[i].id === bucket && configured[i].label) return T(configured[i].label);
        }
      }
      return T(fallback[bucket] || '');
    }

    function bucketKeys(buckets) {
      return Object.keys(buckets).map(Number).sort(function (a, b) { return a - b; });
    }

    function noteCounts(section, buckets) {
      var parts = [];
      bucketKeys(buckets).forEach(function (bucket) {
        var count = buckets[bucket].length;
        if (!count) return;
        parts.push($t(count === 1 ? 'pub.count' : 'pub.countPlural', {
          label: bucketLabel(section, bucket),
          n: count
        }));
      });
      return parts.join($t('pub.sep'));
    }

    function selfNames(section) {
      var names = (section && section.self) || [];
      return Array.isArray(names) ? names : [names];
    }

    function escapeHtml(value) {
      return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    function authorTokens(item) {
      return String(item.authors || '').split(',').map(function (name) {
        return name.trim();
      }).filter(Boolean);
    }

    function authorName(token) {
      return token.replace(/\*/g, '').replace(/\.$/, '').trim();
    }

    function selfIndex(section, item) {
      var names = selfNames(section);
      var tokens = authorTokens(item);
      for (var i = 0; i < tokens.length; i++) {
        if (names.indexOf(authorName(tokens[i])) !== -1) return i;
      }
      return -1;
    }

    function renderAuthors(section, item) {
      var index = selfIndex(section, item);

      return authorTokens(item).map(function (token, i) {
        var corresponding = token.indexOf('*') !== -1;
        var name = authorName(token);
        var period = /\.$/.test(token.trim());
        var html = escapeHtml(name);

        if (i === index) {
          html = '<span class="' + (i === 0 ? 'me' : 'me-plain') + '">' + html + '</span>';
        }
        if (corresponding) html += '<sup>*</sup>';
        if (period) html += '.';
        return html;
      }).join(', ');
    }

    function itemOrder(section, item) {
      if (/major\s+revision/i.test(item.venue || '')) return 3;
      var index = selfIndex(section, item);
      if (index === 0) return 0;
      if (index > 0) return 1;
      return 2;
    }

    function pubYear(item) {
      var match = String(item.venue || '').match(/\b(?:19|20)\d{2}\b/);
      return match ? Number(match[0]) : null;
    }

    function sortItems(section, items, useCcf) {
      return (items || []).slice().sort(function (a, b) {
        if (useCcf) {
          var ccfAOrder = Number(ccfRank(b) === 1) - Number(ccfRank(a) === 1);
          if (ccfAOrder) return ccfAOrder;
          var impactA = pubImpactFactor(section, a);
          var impactB = pubImpactFactor(section, b);
          // 知网复合影响因子与 JCR 影响因子采用不同口径。
          var jifA = impactA && impactA.type === 'jcr' ? impactA.value : -1;
          var jifB = impactB && impactB.type === 'jcr' ? impactB.value : -1;
          if (jifA !== jifB) return jifB - jifA;
        }
        var order = itemOrder(section, a) - itemOrder(section, b);
        if (order) return order;
        var yearA = pubYear(a);
        var yearB = pubYear(b);
        if (yearA == null && yearB == null) return 0;
        if (yearA == null) return -1;
        if (yearB == null) return 1;
        return yearB - yearA;
      });
    }

    function buildSeg(className, label, options) {
      var wrap = el('div', { class: 'seg ' + className, role: 'group', 'aria-label': label });
      wrap.style.setProperty('--seg-count', String(options.length));
      wrap.appendChild(el('span', { class: 'seg-thumb', 'aria-hidden': 'true' }));

      var index = 0;
      options.forEach(function (option, i) {
        if (option.active) index = i;
        var button = el('button', {
          class: 'seg-option',
          type: 'button',
          'aria-pressed': String(option.active),
          text: option.text
        });
        Object.keys(option.attrs || {}).forEach(function (key) {
          button.setAttribute(key, option.attrs[key]);
        });
        button.addEventListener('click', option.onClick);
        wrap.appendChild(button);
      });

      wrap.style.setProperty('--seg-index', String(index));
      return wrap;
    }

    function ccfOptions(section) {
      var configured = section.rank && section.rank.ccf && section.rank.ccf.options;
      if (configured && configured.length) return configured;
      return [
        { use: true, label: { zh: '使用 CCF', en: 'Use CCF' } },
        { use: false, label: { zh: '不使用 CCF', en: 'Do not use CCF' } }
      ];
    }

    function buildCcfSelect(section) {
      var cfg = (section.rank || {}).ccf || {};
      var wrap = el('span', { class: 'ccf-select' });
      var select = el('select', { 'aria-label': cfg.label ? T(cfg.label) : $t('ccf.label') });

      ccfOptions(section).forEach(function (option) {
        var use = option.use !== false;
        var node = el('option', { value: use ? '1' : '0', text: T(option.label) });
        if (state.ccf === use) node.selected = true;
        select.appendChild(node);
      });

      select.addEventListener('change', function () { setCcf(select.value === '1'); });
      wrap.appendChild(select);
      wrap.insertAdjacentHTML('beforeend',
        '<svg class="lang-caret" viewBox="0 0 10 6" aria-hidden="true">' +
        '<path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.3" ' +
        'stroke-linecap="round" stroke-linejoin="round"/></svg>');
      return wrap;
    }

    function buildRankSwitch(section) {
      var cfg = section.rank || {};
      var systems = cfg.systems || [];
      if (!systems.length) return null;

      return buildSeg('seg-rank', T(cfg.label) || $t('rank.label'), systems.map(function (system) {
        return {
          active: system.key === state.rank,
          text: T(system.label),
          attrs: { 'data-rank': system.key },
          onClick: function () { setRank(system.key); }
        };
      }));
    }

    function refillPublications(selector) {
      if (!(state.pubBody && state.pubSection)) return;
      fillPublications(state.pubBody, state.pubSection);
      if (!selector) return;
      var again = state.pubBody.querySelector(selector);
      if (again) again.focus({ preventScroll: true });
    }

    function setCcf(use) {
      use = !!use;
      if (state.ccf === use) return;
      state.ccf = use;
      store('ccf', use ? '1' : '0');

      var focused = document.activeElement && document.activeElement.matches
        && document.activeElement.matches('.ccf-select select');
      refillPublications(focused ? '.ccf-select select' : null);
    }

    function setRank(key) {
      if (state.rank === key) return;
      state.rank = key;
      store('rank', key);

      var focused = document.activeElement && document.activeElement.dataset
        ? document.activeElement.dataset.rank
        : null;
      refillPublications(focused ? '.seg-option[data-rank="' + focused + '"]' : null);
    }

    function pubImpactFactor(section, item) {
      var factors = section.journalImpactFactors || {};
      // 期刊名后用逗号接卷期，或用句点接稿件状态。
      var journal = (item.venue || '').split(/,|\.(?=\s|$)/, 1)[0].trim();
      var jcr = factors.jcr && factors.jcr.journals && factors.jcr.journals[journal];
      if (jcr && Number.isFinite(jcr.jif)) return { type: 'jcr', value: jcr.jif };
      var cnki = factors.cnki && factors.cnki.journals && factors.cnki.journals[journal];
      if (cnki && Number.isFinite(cnki.compositeImpactFactor)) {
        return { type: 'cnki', value: cnki.compositeImpactFactor };
      }
      return null;
    }

    function pubImpactFactorText(section, item) {
      var impact = pubImpactFactor(section, item);
      if (!impact) return '';
      var isJcr = impact.type === 'jcr';
      return $t(isJcr ? 'pub.impactFactor' : 'pub.cnkiImpactFactor', {
        value: impact.value.toFixed(isJcr ? 1 : 3)
      });
    }

    function bibtex(item) {
      if (item.bibtex) return item.bibtex;
      var venue = item.venue || '';
      var conference = /\b(?:conference|symposium|workshop|proceedings)\b/i.test(venue);
      var source = venue.split(/[,\.]\s+(?=\d{4}|Just Accepted|Major Revision)/i)[0];
      var year = venue.match(/\b(?:19|20)\d{2}\b/);
      var volume = venue.match(/\d{4},\s*(\d+)(?:\((\d+)\))?/);
      var pages = venue.match(/:\s*(\d+)(?:[–—-]+(\d+))?\.?$/);
      var status = venue.match(/Just Accepted|Major Revision|Available online/i);
      var authors = authorTokens(item).map(function (token) {
        var name = token.replace(/\*/g, '').trim().replace(/\.$/, '');
        if (/^et al$/i.test(name)) return 'others';
        return name.replace(/^(\S+) ([A-Z])$/, '$1, $2.');
      });
      var fields = { title: '{' + item.title + '}', author: authors.join(' and ') };
      fields[conference ? 'booktitle' : 'journal'] = source;
      if (year) fields.year = year[0];
      if (volume) fields.volume = volume[1];
      if (volume && volume[2]) fields.number = volume[2];
      if (pages && pages[2]) fields.pages = pages[1] + '--' + pages[2];
      else if (pages) fields.eid = pages[1];
      if (status) fields.note = status[0];
      var key = authors[0].split(',')[0] + (fields.year || '') + item.title.replace(/[^a-z0-9]/gi, '').slice(0, 24);
      var lines = Object.keys(fields).map(function (field) {
        return '  ' + field + ' = {' + fields[field].replace(/[&%_#$]/g, '\\$&') + '}';
      });
      return (conference ? '@inproceedings' : '@article') + '{' + key + ',\n' + lines.join(',\n') + '\n}';
    }

    function showBibtex(item) {
      var dialog = el('dialog', { class: 'bib-dialog', 'aria-label': 'BibTeX' });
      var source = bibtex(item);
      var bar = el('div', { class: 'bib-bar' });
      var book = el('span', { html: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h14v14H7a2 2 0 0 0 0 4h12V3M5 3v16M9 8h6M9 12h4"/></svg>' });
      var download = el('a', { class: 'bib-download', href: URL.createObjectURL(new Blob([source], { type: 'application/x-bibtex;charset=utf-8' })), download: (item.title || 'citation').replace(/[^\w-]+/g, '-').replace(/^-|-$/g, '') + '.bib', 'aria-label': $t('cite.download') });
      download.insertAdjacentHTML('afterbegin', '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m0 0 4-4m-4 4-4-4M5 17v3h14v-3"/></svg>');
      download.appendChild(document.createTextNode($t('cite.download')));
      var copy = el('button', { type: 'button', class: 'bib-copy', 'aria-live': 'polite' });
      var close = el('button', { type: 'button', class: 'bib-close', text: '×', 'aria-label': $t('cite.close') });
      bar.append(book, el('strong', { text: 'BibTeX' }), el('span', { class: 'bib-label', text: $t('cite.label') }), download, copy, close);

      var code = el('pre', { tabindex: '0', 'aria-label': 'BibTeX' });
      source.split('\n').forEach(function (line, index) {
        var row = el('span', { class: 'bib-line', 'data-line': index + 1 });
        var key = line.match(/^(@\w+|\s*\w+(?=\s*=))/);
        if (key) row.appendChild(el('em', { text: key[0] }));
        row.append(line.slice(key ? key[0].length : 0));
        code.appendChild(row);
      });

      var reset;
      function showCopyState(state) {
        copy.classList.toggle('is-copied', state === 'done');
        copy.innerHTML = icon(state === 'done' ? 'check' : 'copy');
        copy.append($t('cite.' + state));
      }
      showCopyState('copy');
      copy.onclick = async function () {
        clearTimeout(reset);
        try {
          await navigator.clipboard.writeText(source);
          showCopyState('done');
        } catch {
          if (!dialog.open) return;
          code.focus();
          window.getSelection().selectAllChildren(code);
          showCopyState('manual');
        }
        reset = setTimeout(function () { showCopyState('copy'); }, 2000);
      };
      close.onclick = function () { dialog.close(); };
      dialog.onclose = function () { clearTimeout(reset); dialog.remove(); };
      dialog.append(bar, code);
      document.body.appendChild(dialog);
      dialog.showModal();
    }

    function pubList(section, items, useCcf) {
      var list = el('ol', { class: 'pubs' });

      sortItems(section, items, useCcf).forEach(function (item) {
        var entry = el('li', { 'data-reading-key': 'pub:' + item.title });
        var isCcfA = ccfRank(item) === 1;
        var title = el('p', { class: 'pub-title', text: item.title });
        if (isCcfA) {
          title.appendChild(el('span', { class: 'pub-ccf-a pub-ccf-a-suffix', text: ' [CCF-A]' }));
        }
        entry.appendChild(title);
        var authors = el('p', { class: 'pub-authors' });
        var firstAuthor = selfIndex(section, item) === 0;
        if (firstAuthor) {
          var star = authorTokens(item)[0].includes('*') ? '<sup>*</sup>' : '';
          authors.innerHTML = '<span class="me">Yang</span>' + star + ' et al.';
        } else {
          authors.innerHTML = renderAuthors(section, item);
        }
        if (item.venue) authors.appendChild(el('span', { class: 'pub-source', text: ' ' + item.venue }));
        entry.appendChild(authors);
        if (firstAuthor) entry.insertBefore(el('p', { class: 'pub-authors print-only', html: '<span class="me">Yang</span>' + (authorTokens(item)[0].includes('*') ? '<sup>*</sup>' : '') + ' et al.' }), authors);
        if (firstAuthor) authors.classList.add('pub-short');
        var venue = el('p', { class: 'pub-venue' });
        var venueText = el('span', { class: 'pub-venue-text' });
        if (isCcfA) {
          venueText.appendChild(el('span', { class: 'pub-ccf-a pub-ccf-a-prefix', text: 'CCF-A' }));
        }
        venue.appendChild(el('span', { class: 'print-only', text: item.venue || '' }));
        var impactText = pubImpactFactorText(section, item);
        if (impactText) {
          var impact = el('span', { class: 'pub-impact-factor', title: impactText });
          impact.appendChild(el('span', { class: 'lookup-full', text: impactText }));
          impact.appendChild(el('span', { class: 'lookup-short', text: impactText.replace(/^影响因子[:：]\s*/, 'IF ') }));
          venueText.appendChild(impact);
        }
        if (venueText.childElementCount) venue.appendChild(venueText);
        var lookups = el('span', { class: 'pub-lookups' });
        [
          { key: 'scholar', url: 'https://scholar.google.com/scholar?q=' },
          { key: 'dblp', url: 'https://dblp.org/search?q=' }
        ].forEach(function (provider) {
          var lookup = el('a', {
            href: provider.url + encodeURIComponent(item.title || ''),
            target: '_blank', rel: 'noopener noreferrer',
            'aria-label': $t('pub.lookup', { title: item.title, provider: $t('pub.' + provider.key) })
          });
          lookup.appendChild(el('span', { class: provider.key === 'scholar' ? 'lookup-full' : '', text: $t('pub.' + provider.key) + ' ↗' }));
          if (provider.key === 'scholar') lookup.appendChild(el('span', { class: 'lookup-short', 'aria-hidden': 'true', text: 'Scholar ↗' }));
          lookups.appendChild(lookup);
        });
        var cite = el('button', { type: 'button', text: 'BibTeX', 'aria-label': 'BibTeX: ' + item.title, 'aria-haspopup': 'dialog' });
        cite.onclick = function () { showBibtex(item); };
        lookups.appendChild(cite);
        ['doi', 'pdf', 'code', 'dataset'].forEach(function (field) {
          var url = item[field];
          if (!url) return;
          if (field === 'doi' && /^10\./.test(url)) url = 'https://doi.org/' + url;
          if (/^https?:\/\//i.test(url)) lookups.appendChild(el('a', { href: url, text: field.toUpperCase(), target: '_blank', rel: 'noopener noreferrer' }));
        });
        venue.appendChild(lookups);
        entry.appendChild(venue);
        list.appendChild(entry);
      });

      return list;
    }

    function renderPublications(section) {
      var body = bodyWrap();
      state.pubBody = body;
      state.pubSection = section;
      fillPublications(body, section);
      return body;
    }

    function resolveCcf(section) {
      if (state.ccf === true || state.ccf === false) return;
      var cfg = section.rank && section.rank.ccf;
      state.ccf = !(cfg && cfg.default === false);
    }

    function resolveRank(section) {
      var cfg = section.rank || {};
      var systems = cfg.systems || [];
      if (!systems.length) return;

      var keys = systems.map(function (system) { return system.key; });
      if (keys.indexOf(state.rank) !== -1) return;

      state.rank = keys.indexOf(cfg.default) === -1 ? keys[0] : cfg.default;
    }

    function fillPublications(body, section) {
      body.innerHTML = '';

      resolveRank(section);
      resolveCcf(section);

      var buckets = publicationBuckets(section);

      var bar = el('div', { class: 'pub-bar' });
      var note = el('p', { class: 'note', html: T(section.note) });

      var counts = noteCounts(section, buckets);
      if (counts) note.appendChild(el('span', { class: 'note-count', text: counts }));

      var rankName = rankSystemLabel(section);
      if (rankName) {
        var ccfMark = state.ccf ? ' · CCF' : '';
        note.appendChild(el('span', {
          class: 'note-rank print-only',
          text: $t('rank.print', { name: rankName + ccfMark })
        }));
      }

      bar.appendChild(note);

      var switches = el('div', { class: 'pub-switches' });
      switches.appendChild(buildCcfSelect(section));
      var switcher = buildRankSwitch(section);
      if (switcher) switches.appendChild(switcher);
      bar.appendChild(switches);

      body.appendChild(bar);
      var results = el('div', { class: 'pub-results' });
      body.appendChild(results);
      bucketKeys(buckets).forEach(function (bucket) {
        if (!buckets[bucket].length) return;
        var heading = el('h3', { class: 'group' });
        heading.appendChild(document.createTextNode(bucketLabel(section, bucket)));
        heading.appendChild(el('span', { class: 'group-count', text: ' · ' + buckets[bucket].length }));
        results.appendChild(heading);
        results.appendChild(pubList(section, buckets[bucket], state.ccf));
      });
      return body;
    }

    function publicationBuckets(section) {
      var buckets = { 1: [], 2: [] };
      (section.items || []).forEach(function (item) {
        var bucket = itemBucket(item);
        if (bucket) buckets[bucket].push(item);
      });
      return buckets;
    }

    function renderService(section) {
      var body = bodyWrap();
      var cols = el('div', { class: 'service-cols' });

      (section.columns || []).forEach(function (column, columnIndex) {
        var wrap = el('div');
        wrap.appendChild(el('h3', { text: T(column.title) }));

        var list = el('ul');
        (column.items || []).forEach(function (item) {
          var text = T(item);
          var separator = columnIndex === 0 ? text.search(/[:：]/) : -1;
          var entry = el('li');
          if (separator > 0) {
            entry.appendChild(el('span', { class: 'service-review-label', text: text.slice(0, separator + 1) }));
            entry.appendChild(document.createTextNode(text.slice(separator + 1)));
          } else {
            entry.textContent = text;
          }
          list.appendChild(entry);
        });

        wrap.appendChild(list);
        cols.appendChild(wrap);
      });

      body.appendChild(cols);
      return body;
    }

    var RENDERERS = {
      interests: renderInterests,
      timeline: renderTimeline,
      projects: renderProjects,
      publications: renderPublications,
      service: renderService
    };

    function renderContent() {
      contentEl.innerHTML = '';
      var intro = T(window.HOMEPAGE.files['data/site.js'].intro);
      if (intro) contentEl.appendChild(el('p', { class: 'print-only cv-intro', text: intro }));
      (state.data.sections || []).forEach(function (section) {
        var node = el('section', { class: 'section', id: section.id });
        node.appendChild(el('h2', { text: T(section.title) }));

        var renderer = RENDERERS[section.type];
        if (renderer) node.appendChild(renderer(section));

        contentEl.appendChild(node);
      });
    }

    function updatedLine() {
      var raw = state.data.site && state.data.site.updatedAt;
      if (!/^\d{4}-\d{2}-\d{2}$/.test(raw || '')) return '';
      var parts = raw.split('-').map(Number);
      var year = parts[0];
      var month = parts[1] - 1;
      var day = parts[2];
      var check = new Date(Date.UTC(year, month, day));
      if (check.getUTCFullYear() !== year || check.getUTCMonth() !== month || check.getUTCDate() !== day) return '';
      var date = state.lang === 'zh'
        ? year + ' 年 ' + (month + 1) + ' 月 ' + day + ' 日'
        : ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][month] + ' ' + day + ', ' + year;
      return $t('footer.updated', { date: date });
    }

    function renderFooter() {
      var year = String(new Date().getFullYear());
      if (copyrightEl) copyrightEl.textContent = '© ' + year + ' HomePage · CV';
      if (updatedEl) {
        updatedEl.textContent = updatedLine();
        updatedEl.hidden = !updatedEl.textContent;
      }
    }

    function applyHead() {
      var profile = state.data.profile || {};
      var name = profile.name || {};
      var en = typeof name === 'string' ? name : (name.en || '');
      var zh = typeof name === 'string' ? '' : (name.zh || '');
      var configured = state.data.site && state.data.site.title;
      var title = typeof configured === 'string' ? configured.trim() : '';
      if (title) document.title = title;

      var description = document.querySelector('meta[name="description"]');
      if (description && state.data.intro) {
        description.setAttribute('content', T(state.data.intro));
      }

      var author = document.querySelector('meta[name="author"]');
      if (author && (en || zh)) author.setAttribute('content', en || zh);
      ['og:title', 'twitter:title'].forEach(function (key) {
        var meta = document.querySelector('meta[property="' + key + '"], meta[name="' + key + '"]');
        if (meta) meta.setAttribute('content', document.title);
      });
      ['og:description', 'twitter:description'].forEach(function (key) {
        var meta = document.querySelector('meta[property="' + key + '"], meta[name="' + key + '"]');
        if (meta) meta.setAttribute('content', T(state.data.intro));
      });
    }

    function render() {
      if (!state.data) return;
      applyHead();
      renderSidebar();
      renderContent();
      renderFooter();
      updateActive();
    }

    function tickClock() {
      var nodes = document.querySelectorAll('.local-time');
      if (!nodes.length) return;

      var meta = state.data && state.data.profile.meta;
      if (!meta) return;

      var hhmm;
      try {
        hhmm = new Intl.DateTimeFormat('en-GB', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
          timeZone: meta.timezone
        }).format(new Date());
      } catch (e) {
        hhmm = new Date().toTimeString().slice(0, 5);
      }

      Array.prototype.forEach.call(nodes, function (node) {
        node.textContent = meta.location + ' ' + hhmm;
      });
    }

    window.setInterval(tickClock, 30000);

    function updateActive() {
      if (backToTop) backToTop.hidden = window.scrollY < 500;
      if (topbar) topbar.classList.toggle('is-scrolled', window.scrollY >= 24);
      var links = Array.prototype.slice.call(navEl.querySelectorAll('a'));
      var sections = links
        .map(function (link) { return document.getElementById(link.getAttribute('href').slice(1)); })
        .filter(Boolean);

      if (!sections.length) return;

      if (window.scrollY < 90) {
        links.forEach(function (link) { link.classList.remove('active'); link.removeAttribute('aria-current'); });
        return;
      }

      var current = sections[0];
      var threshold = topbar.getBoundingClientRect().height + 32;
      sections.forEach(function (section) {
        if (section.getBoundingClientRect().top <= threshold) current = section;
      });

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8) {
        current = sections[sections.length - 1];
      }

      links.forEach(function (link) {
        var active = link.getAttribute('href') === '#' + current.id;
        var changed = active && !link.classList.contains('active');
        link.classList.toggle('active', active);
        if (changed && navEl.scrollWidth > navEl.clientWidth) {
          var navRect = navEl.getBoundingClientRect();
          var linkRect = link.getBoundingClientRect();
          if (linkRect.left < navRect.left || linkRect.right > navRect.right) {
            navEl.scrollTo({ left: navEl.scrollLeft + linkRect.left - navRect.left - (navRect.width - linkRect.width) / 2, behavior: 'instant' });
          }
        }
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }

    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        updateActive();
        ticking = false;
      });
    }, { passive: true });

    var quipEl = document.getElementById('quip');
    var quipText = '';
    var DEFAULT_QUIP = 'https://v1.hitokoto.cn/?c=d&c=i&c=k&min_length=12&max_length=16&encode=json';

    function paintQuip() {
      if (!quipEl) return;
      var show = !!quipText && state.lang === 'zh';
      quipEl.hidden = !show;
      quipEl.textContent = show ? quipText : '';
    }

    function loadQuip() {
      var quip = state.data && state.data.site && state.data.site.quip;
      if (quip === false || quip === '' || !quipEl) return;
      var localQuotes = ['学而不思则罔，思而不学则殆。', '纸上得来终觉浅，绝知此事要躬行。', '博观而约取，厚积而薄发。'];
      quipText = '「' + localQuotes[Math.floor(Math.random() * localQuotes.length)] + '」';
      paintQuip();
      if (!window.fetch) return;

      var url = typeof quip === 'string' ? quip : DEFAULT_QUIP;

      fetch(url, { cache: 'no-store' })
        .then(function (response) {
          return response.ok ? response.json() : null;
        })
        .then(function (data) {
          if (!data || !data.hitokoto) return;
          quipText = '「' + data.hitokoto + '」';
          paintQuip();
        })
        .catch(function () {});
    }

    function loadJSON(path) {
      var files = window.HOMEPAGE && window.HOMEPAGE.files;
      if (!files || !Object.prototype.hasOwnProperty.call(files, path)) {
        return Promise.reject(new Error(path + ' 未加载'));
      }
      return Promise.resolve(files[path]);
    }

    function loadSite() {
      return loadJSON('data/site.js').then(function (site) {
        var sectionLoads = (site.sections || []).map(function (section) {
          return loadJSON(section.file).then(function (content) {
            return Object.assign({}, section, content);
          });
        });

        return Promise.all([loadJSON(site.profile), Promise.all(sectionLoads)])
          .then(function (results) {
            site.profile = results[0];
            site.sections = results[1];
            return site;
          });
      });
    }

    var savedRank = read('rank');
    if (savedRank) state.rank = savedRank;

    var savedCcf = read('ccf');
    if (savedCcf === '0') state.ccf = false;
    else if (savedCcf === '1') state.ccf = true;

    var savedLang = read('lang');
    var initialLang = savedLang === 'en' || savedLang === 'zh' ? savedLang : 'zh';
    setLang(initialLang, false);

    loadSite()
      .then(function (data) {
        state.data = data;
        var fallback = data.site && data.site.defaultLang;
        if (!savedLang && (fallback === 'zh' || fallback === 'en') && fallback !== state.lang) {
          setLang(fallback);
        } else {
          render();
        }
        loadQuip();
      })
      .catch(function (error) {
        if (errorEl) errorEl.hidden = false;
        if (window.console) window.console.error('Failed to load site data', error);
      });
  });
})();
