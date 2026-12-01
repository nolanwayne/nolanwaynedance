/* ==========================================================================
   Nolan Wayne Dance, shared interactions. Loaded on every page.
   Everything here is enhancement: the pages work without it.
   ========================================================================== */
(function () {
    const root = document.documentElement;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------- Theme: follows the system until the visitor picks one ---------- */
    const KEY = 'nwd-theme';
    const toggle = document.getElementById('themeToggle');
    if (toggle) {
        toggle.addEventListener('click', () => {
            const dark = root.getAttribute('data-theme') !== 'light';
            const next = dark ? 'light' : 'dark';
            root.setAttribute('data-theme', next);
            try { localStorage.setItem(KEY, next); } catch (e) {}
        });
    }

    /* ---------- Nav: solid after the hero, hides on scroll down ---------- */
    const nav = document.querySelector('.nav');
    const menuBtn = document.getElementById('menuBtn');
    let lastY = 0;
    function onScroll() {
        const y = window.scrollY;
        if (nav && !nav.classList.contains('menu-open')) {
            nav.classList.toggle('is-solid', y > window.innerHeight * 0.6);
            // Hide on a real scroll down, show only on a real scroll up (or near the top).
            // Small deltas, like the tail of a momentum scroll, change nothing.
            if (y <= 300 || y < lastY - 4) nav.classList.remove('is-hidden');
            else if (y > lastY + 4) nav.classList.add('is-hidden');
        }
        if (Math.abs(y - lastY) > 4 || y <= 300) lastY = y;
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    if (menuBtn && nav) {
        menuBtn.addEventListener('click', () => {
            const open = nav.classList.toggle('menu-open');
            menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
            menuBtn.textContent = open ? 'Close' : 'Menu';
            document.body.style.overflow = open ? 'hidden' : '';
        });
        nav.querySelectorAll('.nav-links a').forEach((a) => a.addEventListener('click', () => {
            nav.classList.remove('menu-open');
            menuBtn.setAttribute('aria-expanded', 'false');
            menuBtn.textContent = 'Menu';
            document.body.style.overflow = '';
        }));
    }

    /* ---------- Quiet reveal ---------- */
    const rv = document.querySelectorAll('.rv');
    if ('IntersectionObserver' in window && !reduce) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
        }, { rootMargin: '0px 0px -8% 0px' });
        rv.forEach((el) => io.observe(el));
    } else {
        rv.forEach((el) => el.classList.add('in'));
    }

    /* ---------- Home hero: the photo drifts and the headline fades as you scroll (as on the original) ---------- */
    const drift = document.querySelector('.hero-drift');
    const fade = document.querySelector('.hero-fade');
    if ((drift || fade) && !reduce) {
        let hTick = false;
        const heroFx = () => {
            hTick = false;
            const y = window.scrollY, vh = window.innerHeight;
            if (y > vh * 1.2) return;
            if (drift) drift.style.transform = 'translate3d(0,' + (y * 0.16).toFixed(1) + 'px,0) scale(1.04)';
            if (fade && window.innerWidth > 960) {
                const t = Math.min(1, y / (vh * 0.6));
                fade.style.opacity = String(1 - t);
                fade.style.transform = 'translate3d(0,' + (-48 * t).toFixed(1) + 'px,0)';
            }
        };
        window.addEventListener('scroll', () => { if (!hTick) { hTick = true; requestAnimationFrame(heroFx); } }, { passive: true });
        heroFx();
    }

    /* ---------- The line of dance ----------
       One red line travels the page. It runs down the margin on the side of
       each section's count, and crosses the floor in the open space between
       sections. It draws itself as you move down the page. */
    const sections = Array.from(document.querySelectorAll('[data-count]'));
    if (sections.length) {
        const NS = 'http://www.w3.org/2000/svg';
        const svg = document.createElementNS(NS, 'svg');
        svg.setAttribute('class', 'lod');
        svg.setAttribute('aria-hidden', 'true');
        const path = document.createElementNS(NS, 'path');
        const tip = document.createElementNS(NS, 'circle');
        tip.setAttribute('class', 'lod-tip');
        tip.setAttribute('r', '4');
        svg.appendChild(path);
        const marks = document.createElementNS(NS, 'g');
        svg.appendChild(marks);
        svg.appendChild(tip);
        document.body.prepend(svg);

        let total = 0;
        let samples = [];

        function build() {
            const docH = document.documentElement.scrollHeight;
            const W = document.documentElement.clientWidth;
            const gutter = parseFloat(getComputedStyle(document.querySelector('.wrap') || document.body).paddingLeft) || 24;
            const wrapEl = document.querySelector('.sec .wrap');
            const wrapRect = wrapEl ? wrapEl.getBoundingClientRect() : { left: gutter, right: W - gutter };
            const inset = Math.max(8, Math.min(gutter * 0.45, 48));
            const edge = W < 600 ? 5 : 6;
            const leftX = Math.max(edge, wrapRect.left + gutter - inset - 18);
            const rightX = Math.min(W - edge, wrapRect.right - gutter + inset + 18);
            const sy = window.scrollY;

            svg.setAttribute('width', W);
            svg.setAttribute('height', docH);
            svg.setAttribute('viewBox', '0 0 ' + W + ' ' + docH);
            svg.style.height = docH + 'px';
            while (marks.firstChild) marks.removeChild(marks.firstChild);

            let d = '';
            let prev = null;
            sections.forEach((sec, i) => {
                const r = sec.getBoundingClientRect();
                const head = sec.querySelector('.sec-head, [data-lod-head]') || sec;
                const hr = head.getBoundingClientRect();
                const side = sec.getAttribute('data-side') === 'right' ? rightX : leftX;
                const top = hr.top + sy + Math.min(hr.height * 0.35, 60);
                const bottom = r.bottom + sy - 24;
                if (!prev) {
                    d += 'M' + side + ',' + (r.top + sy + 8);
                    d += ' L' + side + ',' + top;
                } else {
                    const k = Math.max(40, (top - prev.y) * 0.55);
                    d += ' C' + prev.x + ',' + (prev.y + k) + ' ' + side + ',' + (top - k) + ' ' + side + ',' + top;
                }
                const mark = document.createElementNS(NS, 'circle');
                mark.setAttribute('class', 'lod-mark');
                mark.setAttribute('cx', side);
                mark.setAttribute('cy', top);
                mark.setAttribute('r', W < 600 ? '3.5' : '5');
                marks.appendChild(mark);
                const end = i === sections.length - 1 ? bottom : bottom - Math.min(140, (r.height) * 0.12);
                d += ' L' + side + ',' + end;
                prev = { x: side, y: end };
            });
            path.setAttribute('d', d);
            total = path.getTotalLength();
            path.style.strokeDasharray = total + ' ' + total;
            samples = [];
            const N = 600;
            for (let i = 0; i <= N; i++) {
                const len = (total * i) / N;
                samples.push({ len, y: path.getPointAtLength(len).y });
            }
            draw();
        }

        function lengthAtY(y) {
            if (!samples.length) return 0;
            if (y <= samples[0].y) return 0;
            for (let i = 1; i < samples.length; i++) {
                if (samples[i].y >= y) return samples[i].len;
            }
            return total;
        }

        let ticking = false;
        function draw() {
            ticking = false;
            const target = reduce ? Infinity : window.scrollY + window.innerHeight * 0.72;
            const len = Math.min(total, lengthAtY(target));
            path.style.strokeDashoffset = String(total - len);
            const p = path.getPointAtLength(len);
            tip.setAttribute('cx', p.x);
            tip.setAttribute('cy', p.y);
            tip.style.opacity = len >= total ? '0' : '1';
        }
        window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(draw); } }, { passive: true });

        let resizeT;
        const rebuild = () => { clearTimeout(resizeT); resizeT = setTimeout(build, 120); };
        window.addEventListener('resize', rebuild);
        window.addEventListener('load', build);
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(build);
        if ('ResizeObserver' in window) new ResizeObserver(rebuild).observe(document.body);
        document.querySelectorAll('details').forEach((dt) => dt.addEventListener('toggle', rebuild));
        build();
    }

    /* ---------- Black-and-white photos fade to color once they're well into view (works on phones too) ---------- */
    const bw = document.querySelectorAll('.feature-photo, .bio-photo');
    if (bw.length && 'IntersectionObserver' in window) {
        const cio = new IntersectionObserver((entries) => {
            entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in-color'); cio.unobserve(e.target); } });
        }, { threshold: 0.6 });
        bw.forEach((el) => cio.observe(el));
    }

    /* ---------- Autoplaying videos pause while off screen ---------- */
    if ('IntersectionObserver' in window) {
        const vio = new IntersectionObserver((entries) => {
            entries.forEach((e) => {
                if (e.isIntersecting) { const p = e.target.play(); if (p && p.catch) p.catch(() => {}); }
                else e.target.pause();
            });
        });
        document.querySelectorAll('video[autoplay]').forEach((v) => vio.observe(v));
    }

    /* ---------- Forms (Web3Forms) ---------- */
    document.querySelectorAll('form.web3-form').forEach((form) => {
        const result = form.querySelector('.form-result');
        const btn = form.querySelector('button[type="submit"]');
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const label = btn ? btn.innerHTML : '';
            if (result) { result.hidden = false; result.className = 'form-result'; result.textContent = 'Sending...'; }
            if (btn) { btn.disabled = true; btn.textContent = 'Sending...'; }
            try {
                const res = await fetch(form.action, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) });
                const data = await res.json();
                if (!res.ok || !data.success) throw new Error(data.message || 'failed');
                if (result) result.textContent = form.dataset.success || "Got it. I'll be in touch.";
                form.reset();
            } catch (err) {
                if (result) {
                    result.className = 'form-result error';
                    result.innerHTML = 'That didn\'t send. Try again in a minute, or message me on Instagram at <a href="https://instagram.com/n.wayne_" target="_blank" rel="noopener">@n.wayne_</a>.';
                }
            } finally {
                if (btn) { btn.disabled = false; btn.innerHTML = label; }
            }
        });
    });

    /* ---------- Gallery lightbox (weddings) ---------- */
    const albumItems = document.querySelectorAll('.album figure');
    if (albumItems.length) {
        const lb = document.createElement('div');
        lb.className = 'lightbox';
        lb.setAttribute('role', 'dialog');
        lb.setAttribute('aria-modal', 'true');
        lb.innerHTML = '<button class="lightbox-close" type="button">Close</button><div><img alt=""><p class="lightbox-caption"></p></div>';
        document.body.appendChild(lb);
        const img = lb.querySelector('img');
        const cap = lb.querySelector('.lightbox-caption');
        const close = () => { lb.classList.remove('open'); document.body.style.overflow = ''; };
        albumItems.forEach((f) => f.addEventListener('click', () => {
            const i = f.querySelector('img');
            img.src = i.currentSrc || i.src;
            img.alt = i.alt;
            cap.textContent = i.alt;
            lb.classList.add('open');
            document.body.style.overflow = 'hidden';
        }));
        lb.querySelector('.lightbox-close').addEventListener('click', close);
        lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
        document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    }

    /* ---------- First dance planner (weddings) ----------
       Wedding date plus package (4, 8 or 12 lessons) gives the lessons per
       week needed from today: up to 1 is easy, up to 2 is great, more is
       doable. The run sheet counts back from the wedding: final run-through
       a week out, first lesson far enough back to fit the package at that
       pace, consultation a week before the first lesson. */
    const dateIn = document.getElementById('plannerDate');
    if (dateIn) {
        const sheet = document.querySelector('.run-sheet');
        const pace = document.querySelector('.pace');
        const rateEl = pace.querySelector('.pace-rate');
        const msgEl = pace.querySelector('.pace-msg');
        const upEl = pace.querySelector('.pace-up');
        const cta = document.querySelector('.planner-cta');
        const pkgField = document.getElementById('pkgField');
        const radios = Array.from(document.querySelectorAll('input[name="plannerPkg"]'));
        const sizes = radios.map((r) => +r.value);
        const DAY = 86400000;
        const today = new Date(); today.setHours(0, 0, 0, 0);
        const iso = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
        dateIn.min = iso(new Date(today.getTime() + DAY));
        const fmt = (d, y) => d.toLocaleDateString('en-US', y ? { month: 'short', day: 'numeric', year: 'numeric' } : { weekday: 'short', month: 'short', day: 'numeric' });
        const long = (d) => d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
        const set = (k, v) => { sheet.querySelector('[data-step="' + k + '"]').textContent = v; };
        const perWeek = (n, days) => n / (days / 7);
        const MSG = {
            easy: 'Easy! 1x lesson a week until your wedding day!',
            great: 'Great! 2x lessons a week will get you ready in no time!',
            doable: 'Doable! Book today to make sure we can get started ASAP!'
        };
        let chosen = null;
        const pkg = () => { const r = radios.find((x) => x.checked); return r ? +r.value : 8; };
        const show = (state, rate, msg) => { pace.dataset.state = state; rateEl.textContent = rate; msgEl.textContent = msg; };
        const span = (days) => days >= 14 ? Math.floor(days / 7) + ' weeks' : days + (days === 1 ? ' day' : ' days');

        function update() {
            const n = pkg();
            if (pkgField) { pkgField.value = n + ' lessons'; pkgField.disabled = false; }
            if (cta) cta.dataset.package = n + ' lessons';
            upEl.hidden = true;
            upEl.textContent = '';
            const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateIn.value);
            if (!m) {
                chosen = null;
                sheet.classList.remove('ready');
                ['consult', 'start', 'final', 'day'].forEach((k) => set(k, 'TBD'));
                show('idle', 'Pick your date', '');
                return;
            }
            const wed = new Date(+m[1], +m[2] - 1, +m[3]);
            const days = Math.round((wed - today) / DAY);
            sheet.classList.add('ready');
            if (days <= 0) {
                chosen = null;
                ['consult', 'start', 'final', 'day'].forEach((k) => set(k, '-'));
                show('idle', days === 0 ? 'That\'s today' : 'That date has passed', 'Pick an upcoming date.');
                return;
            }
            chosen = wed;
            set('day', fmt(wed, true));
            set('final', days > 10 ? fmt(new Date(wed.getTime() - 7 * DAY)) : 'Day before');

            if (n > days) {
                set('consult', 'Today'); set('start', 'This week');
                show('doable', n + ' lessons in ' + span(days), 'That\'s more lessons than days. Book today to set a plan that fits.');
                return;
            }
            const r = perWeek(n, days);
            const level = r <= 1 ? 'easy' : (r <= 2 ? 'great' : 'doable');
            show(level, n + ' lessons in ' + span(days), MSG[level]);

            if (level === 'doable') {
                set('consult', 'Today'); set('start', 'This week');
            } else {
                const weeks = level === 'easy' ? n : Math.ceil(n / 2);
                const start = new Date(wed.getTime() - weeks * 7 * DAY);
                const consult = new Date(start.getTime() - 7 * DAY);
                if (consult <= today) {
                    set('consult', 'This week');
                    set('start', start.getTime() <= today.getTime() + 7 * DAY ? 'Next week' : fmt(start));
                } else {
                    set('consult', fmt(consult)); set('start', fmt(start));
                }
            }

            /* The upsell: the next package up, if it fits at 2 lessons a week or less */
            const next = sizes.find((s) => s > n);
            if (next && next <= days && perWeek(next, days) <= 2) {
                const b = document.createElement('button');
                b.type = 'button';
                b.innerHTML = next + ' lessons fit too, at ' + (perWeek(next, days) <= 1 ? '1' : '2') + ' a week. <span class="arrow" aria-hidden="true">&rarr;</span>';
                b.addEventListener('click', () => {
                    const t = radios.find((x) => +x.value === next);
                    if (t) { t.checked = true; update(); }
                });
                upEl.appendChild(b);
                upEl.hidden = false;
            }
        }
        dateIn.addEventListener('change', update);
        dateIn.addEventListener('input', update);
        radios.forEach((r) => r.addEventListener('change', update));
        update();
        if (cta) cta.addEventListener('click', () => {
            if (chosen) cta.dataset.weddingDate = long(chosen);
            else delete cta.dataset.weddingDate;
            const f = document.querySelector('#contact input[name="wedding_date"]');
            if (f && chosen && !f.value) f.value = long(chosen);
        });
    }

    /* ---------- Booking: Cal.com scheduler for the free 15-min consult ----------
       Book buttons carry [data-book]. If the scheduler hasn't loaded, the
       button falls back to its href (the contact form). */
    const CAL_LINKS = { consult: 'nolanwaynedance/consult', lesson: 'nolanwaynedance/lesson' };
    const isDark = () => root.getAttribute('data-theme') !== 'light';
    function loadCal() {
        if (window.Cal) return;
        (function (C, A, L) { const p = function (a, ar) { a.q.push(ar); }; const d = C.document; C.Cal = C.Cal || function () { const cal = C.Cal; const ar = arguments; if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement('script')).src = A; cal.loaded = true; } if (ar[0] === L) { const api = function () { p(api, arguments); }; const namespace = ar[1]; api.q = api.q || []; if (typeof namespace === 'string') { cal.ns[namespace] = cal.ns[namespace] || api; p(cal.ns[namespace], ar); p(cal, ['initNamespace', namespace]); } else p(cal, ar); return; } p(cal, ar); }; })(window, 'https://app.cal.com/embed/embed.js', 'init');
        window.Cal('init', 'consult', { origin: 'https://app.cal.com' });
        window.Cal.ns.consult('ui', {
            cssVarsPerTheme: { light: { 'cal-brand': '#8a6a3c' }, dark: { 'cal-brand': '#c9a871' } },
            hideEventTypeDetails: false, layout: 'month_view'
        });
    }
    const bookBtns = document.querySelectorAll('[data-book]');
    if (bookBtns.length) {
        const later = window.requestIdleCallback || ((f) => setTimeout(f, 1500));
        later(loadCal);
        const path = location.pathname;
        const interest = /wedding/.test(path) ? 'Wedding first dance' : '';
        const openCal = (el, e) => {
            if (!window.Cal || !window.Cal.ns || !window.Cal.ns.consult) return false;
            e.preventDefault();
            const config = { layout: 'month_view', theme: isDark() ? 'dark' : 'light' };
            if (interest) config.interest = interest;
            if (el.dataset.weddingDate) config['wedding-date'] = el.dataset.weddingDate;
            if (el.dataset.package) config.package = el.dataset.package;
            window.Cal.ns.consult('modal', { calLink: CAL_LINKS[el.dataset.book] || CAL_LINKS.consult, config });
            return true;
        };

        /* The general Book link (data-book="choose") asks consult or lesson first.
           Each option is a real cal.com link, so it still works if the embed fails. */
        let chooser = null;
        const getChooser = () => {
            if (chooser) return chooser;
            chooser = document.createElement('dialog');
            chooser.className = 'book-chooser';
            chooser.setAttribute('aria-labelledby', 'bookChooserTitle');
            chooser.innerHTML =
                '<button type="button" class="bc-close" aria-label="Close">Close</button>' +
                '<h2 id="bookChooserTitle">Book a time</h2>' +
                '<ul class="sheet">' +
                '<li><a href="https://cal.com/nolanwaynedance/consult" data-book="consult" target="_blank" rel="noopener"><span class="s-main">Free 15-min consult</span><span class="s-side">Free</span></a></li>' +
                '<li><a href="https://cal.com/nolanwaynedance/lesson" data-book="lesson" target="_blank" rel="noopener"><span class="s-main">1-hour lesson</span><span class="s-side">$120</span></a></li>' +
                '</ul>';
            document.body.appendChild(chooser);
            chooser.querySelector('.bc-close').addEventListener('click', () => chooser.close());
            chooser.addEventListener('click', (e) => { if (e.target === chooser) chooser.close(); });
            chooser.querySelectorAll('a[data-book]').forEach((a) => a.addEventListener('click', (e) => {
                chooser.close();
                openCal(a, e);
            }));
            return chooser;
        };

        bookBtns.forEach((el) => el.addEventListener('click', (e) => {
            if (el.dataset.book === 'choose') {
                const d = getChooser();
                if (typeof d.showModal !== 'function') return;
                e.preventDefault();
                d.showModal();
                return;
            }
            openCal(el, e);
        }));
    }

    /* ---------- For the developers who open the console ---------- */
    try {
        console.log('%cNolan Wayne Dance%c\nDesigned and built by hand by Wayne Studios.\nhttps://waynestudios.dev',
            'font: 800 22px "Arial Narrow", Impact, sans-serif; letter-spacing: 1px; color: #c9a871;',
            'font: 12px/1.6 system-ui, sans-serif; color: #57504a;');
    } catch (e) {}

    /* ---------- Easter egg: up up down down left right left right B A ---------- */
    const code = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let pos = 0;
    document.addEventListener('keydown', (e) => {
        const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
        pos = k === code[pos] ? pos + 1 : (k === code[0] ? 1 : 0);
        if (pos < code.length) return;
        pos = 0;
        document.body.classList.remove('two-stepping');
        void document.body.offsetWidth;
        document.body.classList.add('two-stepping');
        let t = document.querySelector('.egg-toast');
        if (!t) {
            t = document.createElement('div');
            t.className = 'egg-toast';
            t.setAttribute('role', 'status');
            t.innerHTML = 'Quick, quick, slow, slow. Built by <a href="https://waynestudios.dev" target="_blank" rel="noopener">Wayne Studios</a>.';
            document.body.appendChild(t);
        }
        requestAnimationFrame(() => t.classList.add('show'));
        clearTimeout(t._h);
        t._h = setTimeout(() => t.classList.remove('show'), 4200);
    });
})();
