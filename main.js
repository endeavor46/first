class AccordionSlider {
    constructor() {
        this.slides = document.querySelectorAll(".slide");
        this.prevBtn = document.querySelector(".nav-prev");
        this.nextBtn = document.querySelector(".nav-next");
        this.currentIndex = 0;
        this.timer = null;

        if (!this.slides.length) return;
        this.init();
    }

    init() {
        this.showSlide(this.currentIndex);

        this.slides.forEach((slide, index) => {
            slide.addEventListener("click", () => {
                this.showSlide(index);
                this.restartTimer();
            });
        });

        if (this.prevBtn) {
            this.prevBtn.addEventListener("click", () => {
                this.previousSlide();
                this.restartTimer();
            });
        }

        if (this.nextBtn) {
            this.nextBtn.addEventListener("click", () => {
                this.nextSlide();
                this.restartTimer();
            });
        }

        document.addEventListener("keydown", (e) => {
            if (e.key === "ArrowLeft") {
                this.previousSlide();
                this.restartTimer();
            }
            if (e.key === "ArrowRight") {
                this.nextSlide();
                this.restartTimer();
            }
        });

        this.startTimer();
    }

    showSlide(index) {
        this.slides.forEach(slide => slide.classList.remove("active"));
        this.slides[index].classList.add("active");
        this.currentIndex = index;
    }

    nextSlide() {
        let next = this.currentIndex + 1;
        if (next >= this.slides.length) next = 0;
        this.showSlide(next);
    }

    previousSlide() {
        let prev = this.currentIndex - 1;
        if (prev < 0) prev = this.slides.length - 1;
        this.showSlide(prev);
    }

    startTimer() {
        this.timer = setInterval(() => {
            this.nextSlide();
        }, 5500);
    }

    restartTimer() {
        clearInterval(this.timer);
        this.startTimer();
    }
}

document.addEventListener("DOMContentLoaded", function () {

    new AccordionSlider();

    document.querySelectorAll('.services-tags span, .ar-tags span').forEach(tag => {
        tag.addEventListener('click', function () {
            this.style.background = 'rgba(26, 107, 107, 0.3)';
            setTimeout(() => { this.style.background = ''; }, 200);
        });
    });

    const form = document.getElementById('customerForm');
    const statusDiv = document.getElementById('formStatus');

    if (form) {
        const filesInput = form.querySelector('input[type="file"]');
        const MAX_FILES = 5;
        function prepareFile(file, previewBox) {
            return new Promise(function (resolve) {
                if (!file.type || file.type.indexOf('image/') !== 0 || file.type === 'image/gif') { resolve(file); return; }
                var reader = new FileReader();
                reader.onerror = function () { resolve(file); };
                reader.onload = function (ev) {
                    var img = new Image();
                    img.onerror = function () { resolve(file); };
                    img.onload = function () {
                        var th = document.createElement('img');
                        th.src = ev.target.result;
                        th.style.width = '60px'; th.style.height = '60px';
                        th.style.objectFit = 'cover'; th.style.borderRadius = '8px';
                        previewBox.appendChild(th);
                        var r = Math.min(1, 1600 / Math.max(img.width, img.height));
                        var c = document.createElement('canvas');
                        c.width = Math.round(img.width * r); c.height = Math.round(img.height * r);
                        var ctx = c.getContext('2d');
                        ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
                        ctx.drawImage(img, 0, 0, c.width, c.height);
                        if (!c.toBlob) { resolve(file); return; }
                        c.toBlob(function (b) {
                            if (!b || b.size >= file.size) { resolve(file); return; }
                            resolve(new File([b], file.name.replace(/\.[^.]+$/, '') + '.jpg', { type: 'image/jpeg' }));
                        }, 'image/jpeg', 0.82);
                    };
                    img.src = ev.target.result;
                };
                reader.readAsDataURL(file);
            });
        }

                let filesReadyPromise = Promise.resolve([]);
        let previewBox = null;

        if (filesInput) {
            previewBox = filesInput.parentElement.querySelector('.files-preview');
            if (!previewBox) {
                previewBox = document.createElement('div');
                previewBox.className = 'files-preview';
                previewBox.style.display = 'flex';
                previewBox.style.flexWrap = 'wrap';
                previewBox.style.gap = '10px';
                previewBox.style.marginTop = '10px';
                filesInput.parentElement.appendChild(previewBox);
            }

            filesInput.addEventListener('change', function () {
                previewBox.innerHTML = '';
                const selected = Array.from(filesInput.files || []);

                if (selected.length > MAX_FILES) {
                    alert('حداکثر ' + MAX_FILES + ' عکس می‌توانید ارسال کنید. لطفاً دوباره انتخاب کنید.');
                    filesInput.value = '';
                    filesReadyPromise = Promise.resolve([]);
                    return;
                }

                if (selected.length === 0) {
                    filesReadyPromise = Promise.resolve([]);
                    return;
                }

                filesReadyPromise = Promise.all(selected.map(function (file) { return prepareFile(file, previewBox); }));
            });
        }

        form.addEventListener('submit', async function (e) {
            e.preventDefault();

            const submitBtn = form.querySelector('.submit-btn');
            if (submitBtn) submitBtn.disabled = true;

            const preparedFiles = (await filesReadyPromise) || [];

            if (filesInput && filesInput.files.length > 0 && preparedFiles.length !== filesInput.files.length) {
                statusDiv.style.display = "block";
                statusDiv.className = "error-message";
                statusDiv.innerHTML = "آماده‌سازی عکس‌ها کامل نشد. لطفاً دوباره عکس‌ها را انتخاب کنید.";
                if (submitBtn) submitBtn.disabled = false;
                return;
            }

            let httpStatus = 0;
            const formData = new FormData(form);
            if (filesInput) {
                formData.delete(filesInput.name);
                preparedFiles.forEach(function (f) { formData.append('files[]', f, f.name); });
            }

            try {
                const response = await fetch(form.action, {
                    method: "POST",
                    headers: { "Accept": "application/json" },
                    body: formData
                });
                httpStatus = response.status;

                if (response.ok) {
                    statusDiv.style.display = "block";
                    statusDiv.className = "success-message";
                    statusDiv.innerHTML = "<span class='status-icon'><svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'><polyline points='20 6 9 17 4 12'/></svg></span> درخواست شما با موفقیت ارسال شد. به زودی با شما تماس می‌گیریم.";
                    try {
                        form.reset();
                        if (previewBox) previewBox.innerHTML = '';
                    } catch (x) {}
                    filesReadyPromise = Promise.resolve([]);
                } else {
                    var errMsg = '';
                    try { errMsg = (await response.json()).error || ''; } catch (x) {}
                    var se = new Error(errMsg); se.fromServer = true; throw se;
                }
            } catch (error) {
                statusDiv.style.display = "block";
                statusDiv.className = "error-message";
                statusDiv.innerHTML = "<span class='status-icon'><svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'><line x1='18' y1='6' x2='6' y2='18'/><line x1='6' y1='6' x2='18' y2='18'/></svg></span> " + ((error && error.fromServer && error.message) ? error.message : ("ارسال انجام نشد. لطفاً دوباره تلاش کنید." + (httpStatus ? " (کد " + httpStatus + ")" : " (اتصال به سرور برقرار نشد)")));
            } finally {
                if (submitBtn) submitBtn.disabled = false;
            }
        });
    }

    const hamburger = document.getElementById("hamburgerBtn");
    const nav = document.getElementById("minNav");
    const searchToggle = document.getElementById("searchToggle");
    const searchForm = document.getElementById("searchForm");

    if (hamburger && nav) {

        hamburger.addEventListener("click", function(e) {
            e.stopPropagation();
            const open = nav.classList.toggle("active");
            hamburger.classList.toggle("active", open);
            hamburger.setAttribute("aria-expanded", open);
            if (searchForm) searchForm.classList.remove("active");
            document.body.classList.toggle("menu-open", open);
        });

        if (searchToggle && searchForm) {
            searchToggle.addEventListener("click", function(e) {
                e.stopPropagation();
                const active = searchForm.classList.toggle("active");
                if (active) {
                    nav.classList.remove("active");
                    hamburger.classList.remove("active");
                    document.body.classList.remove("menu-open");
                }
            });
        }

        document.querySelectorAll(".submenu-toggle").forEach(function(button) {
            button.addEventListener("click", function(e) {
                e.preventDefault();
                e.stopPropagation();
                const parent = button.closest(".has-submenu");
                if (parent) {
                    const siblings = parent.parentElement.querySelectorAll(":scope > .has-submenu");
                    siblings.forEach(function(item) {
                        if (item !== parent) {
                            item.classList.remove("open");
                        }
                    });
                    parent.classList.toggle("open");
                }
            });
        });

        document.addEventListener("click", function(e) {
            if (window.innerWidth <= 1024) {
                const insideMenu = nav.contains(e.target) || hamburger.contains(e.target);
                if (!insideMenu && nav.classList.contains("active")) {
                    nav.classList.remove("active");
                    hamburger.classList.remove("active");
                    document.body.classList.remove("menu-open");
                }
                if (searchForm && searchToggle) {
                    const insideSearch = searchForm.contains(e.target) || searchToggle.contains(e.target);
                    if (!insideSearch && searchForm.classList.contains("active")) {
                        searchForm.classList.remove("active");
                    }
                }
            }
        });

        window.addEventListener("resize", function() {
            if (window.innerWidth > 1024) {
                nav.classList.remove("active");
                hamburger.classList.remove("active");
                if (searchForm) searchForm.classList.remove("active");
                document.body.classList.remove("menu-open");
                document.querySelectorAll(".open").forEach(function(item) {
                    item.classList.remove("open");
                });
            }
        });

    }

});
(function ensureFloatingCTA() {
    if (document.getElementById('floating-cta-btn')) return;

    const cta = document.createElement('a');
    cta.id = 'floating-cta-btn';
    
    const isInPages = window.location.pathname.includes('/pages/');
    cta.href = isInPages ? 'contactus.html' : 'pages/contactus.html';
    cta.setAttribute('aria-label', 'مشاوره رایگان');
    
    cta.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>
        </svg>
        <span>مشاوره رایگان</span>
    `;

    Object.assign(cta.style, {
        position: 'fixed',
        bottom: '140px',          // بالاتر از قبل (وسط‌تر)
        left: '30px',
        zIndex: '9999',
        background: '#234d78',
        color: '#fff',
        border: 'none',
        borderRadius: '10px',
        borderBottom: '3px solid #23895a',
        padding: '15px 28px',
        fontSize: '1.05rem',
        fontWeight: '700',
        fontFamily: "'Vazirmatn', 'Segoe UI', sans-serif",
        boxShadow: '0 12px 28px rgba(18, 35, 58, 0.28)',
        cursor: 'pointer',
        transition: 'all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1)',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        textDecoration: 'none',
        letterSpacing: '0.5px',
        whiteSpace: 'nowrap'
    });

    const styleSheet = document.createElement('style');
    styleSheet.textContent = `
        #floating-cta-btn:hover {
            transform: translateY(-3px) !important;
            background: #183a5e !important;
            box-shadow: 0 16px 34px rgba(18, 35, 58, 0.36) !important;
        }
        @media (max-width: 600px) {
            #floating-cta-btn {
                bottom: 90px !important;
                left: 16px !important;
                padding: 14px 18px !important;
                border-radius: 50% !important;
                width: 62px !important;
                height: 62px !important;
                justify-content: center !important;
                border-bottom-width: 3px !important;
            }
            #floating-cta-btn svg {
                width: 30px !important;
                height: 30px !important;
                margin: 0 !important;
            }
            #floating-cta-btn span {
                display: none !important;
            }
        }
    `;
    document.head.appendChild(styleSheet);


    document.body.appendChild(cta);
})();
(function initFadeOnScroll() {
    function init() {
        const els = document.querySelectorAll(
            '.ar-clinic, .ar2-clinic, .contact-form-section, .licenses, .footer-contact, .slider-container'
        );
        if (!els.length) return;

        els.forEach(function (el) { el.classList.add('fade-on-scroll'); });

        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver(function (entries) {
                entries
                    .filter(function (entry) { return entry.isIntersecting; })
                    .sort(function (a, b) {
                        return a.target.getBoundingClientRect().top - b.target.getBoundingClientRect().top;
                    })
                    .forEach(function (entry, i) {
                        entry.target.style.transitionDelay = (i * 0.12) + 's';
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    });
            }, { threshold: 0.1 });

            els.forEach(function (el) { observer.observe(el); });
        } else {
            els.forEach(function (el) { el.classList.add('is-visible'); });
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
(function initPageLoader() {
    const loader = document.getElementById('ar-loading');
    if (!loader) return;

    if (sessionStorage.getItem('ar-loader-shown')) {
        loader.remove();
        return;
    }

    sessionStorage.setItem('ar-loader-shown', '1');

    function hideLoader() {
        const el = document.getElementById('ar-loading');
        if (!el) return;

        const minShowTime = 350;
        const elapsed = performance.now() - (window.__arLoadStart || performance.now());
        const delay = Math.max(0, minShowTime - elapsed);

        setTimeout(function () {
            el.classList.add('ar-hidden');
            setTimeout(function () {
                if (el && el.parentNode) el.parentNode.removeChild(el);
            }, 500);
        }, delay);
    }

    window.__arLoadStart = performance.now();

    if (document.readyState === 'complete') {
        hideLoader();
    } else {
        window.addEventListener('load', hideLoader);
        setTimeout(hideLoader, 1500);
    }
})();

(function () {
    var ENDPOINT = "/includes/track.php";
    var SID_KEY = "arang_sid";
    var VID_KEY = "arang_vid";

    var sid = sessionStorage.getItem(SID_KEY);
    if (!sid) {
        sid = "s" + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
        sessionStorage.setItem(SID_KEY, sid);
    }

    fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            event: "enter",
            session_id: sid,
            page: location.pathname,
            referrer: document.referrer || ""
        })
    })
    .then(function (r) { return r.json(); })
    .then(function (res) {
        if (res && res.id) sessionStorage.setItem(VID_KEY, res.id);
    })
    .catch(function () {});

    function sendExit() {
        var vid = sessionStorage.getItem(VID_KEY);
        if (!vid || !navigator.sendBeacon) return;
        var payload = JSON.stringify({ event: "exit", id: vid, session_id: sid });
        navigator.sendBeacon(ENDPOINT, new Blob([payload], { type: "application/json" }));
        sessionStorage.removeItem(VID_KEY);
    }

    window.addEventListener("pagehide", sendExit);
    document.addEventListener("visibilitychange", function () {
        if (document.visibilityState === "hidden") sendExit();
    });
})();
