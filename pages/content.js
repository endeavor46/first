(function () {
    var C = window.SITE_CONTENT;
    if (!C) return;

    var me = document.currentScript;
    var root = me ? me.src.replace(/pages\/[^\/]*$/, '') : '/';

    function esc(s) {
        return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }
    function html(s) {
        return esc(s).replace(/\r/g, '').replace(/\n/g, '<br>');
    }
    function key(src) {
        if (!src) return '';
        return src.replace(/[?#].*$/, '').replace(/^(\.\.\/|\.\/|\/)+/, '');
    }
    function norm(el) {
        var c = el.cloneNode(true);
        var brs = c.querySelectorAll('br');
        for (var i = 0; i < brs.length; i++) {
            brs[i].parentNode.replaceChild(document.createTextNode('\n'), brs[i]);
        }
        return c.textContent.split('\n').map(function (l) {
            return l.replace(/[ \t\r\f\v ]+/g, ' ').replace(/^ | $/g, '');
        }).filter(function (l) { return l !== ''; }).join('\n');
    }
    function setText(el, v) {
        if (el && typeof v === 'string' && v !== '') el.textContent = v;
    }

    function images() {
        var map = C.images;
        if (!map) return;
        var imgs = document.querySelectorAll('img');
        for (var i = 0; i < imgs.length; i++) {
            var k = key(imgs[i].getAttribute('src'));
            if (map[k]) {
                imgs[i].removeAttribute('srcset');
                imgs[i].src = root + map[k];
            }
        }
        var bg = document.querySelectorAll('[style*="url("]');
        for (var j = 0; j < bg.length; j++) {
            var st = bg[j].getAttribute('style');
            var m = st.match(/url\(\s*['"]?([^'")]+)['"]?\s*\)/);
            if (m && map[key(m[1])]) {
                bg[j].style.backgroundImage = 'url("' + root + map[key(m[1])] + '")';
            }
        }
    }

    function slider() {
        var S = C.slider;
        if (!S) return;
        var slides = document.querySelectorAll('.accordion-slider .slide');
        for (var i = 0; i < slides.length && i < S.length; i++) {
            var s = slides[i], d = S[i];
            setText(s.querySelector('.car-brand'), d.brand);
            setText(s.querySelector('.car-name'), d.name);
            setText(s.querySelector('.car-subtitle'), d.subtitle);
            var b = s.querySelectorAll('.badge span');
            for (var j = 0; j < b.length && d.badges && j < d.badges.length; j++) {
                setText(b[j], d.badges[j]);
            }
        }
    }

    function faq() {
        var F = C.faq;
        var wrap = document.querySelector('.faq-wrap');
        if (!F || !F.length || !wrap) return;
        var cats = wrap.querySelectorAll('.faq-category');
        if (!cats.length) return;
        var tpl = cats[0].cloneNode(true);
        var icons = [];
        for (var i = 0; i < cats.length; i++) {
            var ic = cats[i].querySelector('.cat-icon');
            icons.push(ic ? ic.cloneNode(true) : null);
        }
        var firstItem = tpl.querySelector('.faq-item');
        var itemTpl = firstItem ? firstItem.cloneNode(true) : null;
        if (!itemTpl) return;
        wrap.innerHTML = '';
        F.forEach(function (cat, ci) {
            var node = tpl.cloneNode(true);
            var title = node.querySelector('.faq-category-title');
            var icon = icons[ci] || icons[0];
            title.innerHTML = '';
            if (icon) title.appendChild(icon.cloneNode(true));
            title.appendChild(document.createTextNode(' ' + cat.title));
            var list = node.querySelector('.faq-list');
            list.innerHTML = '';
            cat.items.forEach(function (it, ii) {
                var d = itemTpl.cloneNode(true);
                if (ci === 0 && ii === 0) d.setAttribute('open', ''); else d.removeAttribute('open');
                var sm = d.querySelector('summary');
                var tg = sm.querySelector('.faq-toggle-icon');
                sm.innerHTML = '';
                sm.appendChild(document.createTextNode(it.q));
                if (tg) sm.appendChild(tg);
                d.querySelector('.faq-answer').innerHTML = html(it.a);
                list.appendChild(d);
            });
            wrap.appendChild(node);
        });
    }

    function texts() {
        var path = location.pathname.split('/').pop().replace(/\.html$/, '').toLowerCase();
        var T = C.texts && C.texts[path];
        if (!T) return;
        var els = document.querySelectorAll('h1,h2,h3,h4,p,li,span,a,strong,div,label');
        for (var i = 0; i < els.length; i++) {
            var el = els[i];
            if (el.closest('header,footer,form,nav,script,style,.footer-contact')) continue;
            var leaf = true;
            for (var c = 0; c < el.children.length; c++) {
                if (el.children[c].tagName !== 'BR') { leaf = false; break; }
            }
            if (!leaf) continue;
            var t = norm(el);
            if (t.length >= 2 && Object.prototype.hasOwnProperty.call(T, t)) {
                el.innerHTML = html(T[t]);
            }
        }
    }

    function run() {
        images();
        slider();
        faq();
        texts();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', run);
    } else {
        run();
    }
})();
