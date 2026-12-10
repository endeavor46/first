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
        }, 5000);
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

(function () {
    var revealEls = document.querySelectorAll('.reveal');
    if (!revealEls.length) return;

    if ('IntersectionObserver' in window) {
        var observer = new IntersectionObserver(function (entries) {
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
        }, { threshold: 0.15 });

        revealEls.forEach(function (el) { observer.observe(el); });
    } else {
        revealEls.forEach(function (el) { el.classList.add('is-visible'); });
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
