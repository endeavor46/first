const siteData = [
    {
        url: "index.html",
        title: "صفحه اصلی",
        keywords: ["کلینیک آرنگ", "کلینیک تخصصی آرنگ", "ارتوپدی فنی", "خانه"],
        snippet: "کلینیک ارتوپدی فنی آرنگ با بیش از ۱۵ سال سابقه، ارائه‌دهنده خدمات اسکن کف پا، طراحی و ساخت کفی طبی اختصاصی، کفش و صندل طبی، ارتوز و اسپیلنت در تهران."
    },
    {
        url: "pages/a1.html",
        title: "خدمات و محصولات",
        keywords: ["خدمات", "محصولات", "کفی", "ارتوز", "بریس", "اسکن", "کفش طبی"],
        snippet: "اسکن کف پا، ارتوز، طراحی تخصصی کفی طبی، کفی CNC، کفی ورزشی و کربنی، صندل و کفش طبی و مشاوره انتخاب کفش در کلینیک تخصصی آرنگ."
    },
    {
        url: "pages/scan.html",
        title: "اسکن کف پا",
        keywords: ["اسکن", "اسکن پا", "اسکن کف پا", "اسکن داینامیک", "اسکن استاتیک", "اسکن سه بعدی"],
        snippet: "اسکن کف پا چیست، روند انجام آن در کلینیک آرنگ چگونه است و چه زمانی توصیه می‌شود؟"
    },
    { url: "pages/scan-dynamic.html", title: "اسکن داینامیک", keywords: ["اسکن داینامیک"], snippet: "اسکن داینامیک کف پا در حالت راه رفتن و حرکت انجام می‌شود." },
    { url: "pages/scan-static.html", title: "اسکن استاتیک", keywords: ["اسکن استاتیک"], snippet: "اسکن استاتیک کف پا در حالت ایستاده و بدون حرکت انجام می‌شود." },
    { url: "pages/scan-3d.html", title: "اسکن سه بعدی", keywords: ["اسکن سه بعدی", "3d"], snippet: "اسکن سه‌بعدی کف پا برای طراحی دقیق‌تر کفی و ارتوز اختصاصی." },
    {
        url: "pages/orthose.html",
        title: "ارتوز ها",
        keywords: ["ارتوز", "اسپیلنت", "بریس", "اکسسوری سیلیکونی"],
        snippet: "آشنایی با انواع ارتوز: اسپیلنت، بریس و اکسسوری‌های سیلیکونی و اینکه چه زمانی به هرکدام نیاز دارید."
    },
    { url: "pages/splint.html", title: "اسپیلنت", keywords: ["اسپیلنت", "splint"], snippet: "اسپیلنت چیست و در چه مواردی تجویز می‌شود؟" },
    { url: "pages/brace.html", title: "بریس", keywords: ["بریس", "brace"], snippet: "بریس چیست و برای چه مشکلاتی استفاده می‌شود؟" },
    { url: "pages/silicon-accessory.html", title: "اکسسوری های سیلیکونی", keywords: ["سیلیکونی", "اکسسوری"], snippet: "اکسسوری‌های سیلیکونی برای محافظت و اصلاح مشکلات جزئی پا." },
    {
        url: "pages/medicine-insole.html",
        title: "طراحی تخصصی کفی طبی",
        keywords: ["کفی طبی", "کفی", "کفی اختصاصی", "medical insole"],
        snippet: "کفی طبی اختصاصی چیست، مراحل طراحی و ساخت آن در کلینیک آرنگ چگونه است و چه کسانی به آن نیاز دارند؟"
    },
    { url: "pages/kafi-cnc.html", title: "کفی CNC", keywords: ["کفی cnc", "کفی", "cnc"], snippet: "کفی CNC چیست، چه تفاوتی با کفی دستی دارد و چه زمانی انتخاب مناسبی است؟" },
    { url: "pages/Kafi varzeshi.html", title: "کفی ورزشی", keywords: ["کفی ورزشی", "کفی", "ورزش"], snippet: "کفی ورزشی اختصاصی چیست و برای چه رشته‌هایی مناسب است؟" },
    { url: "pages/Kafi carboni.html", title: "کفی کربنی", keywords: ["کفی کربنی", "کفی", "کربن"], snippet: "کفی کربنی چیست و چه تفاوتی با کفی EVA و نیمه‌سخت دارد؟" },
    { url: "pages/Sandal tabi.html", title: "صندل طبی", keywords: ["صندل طبی", "صندل"], snippet: "صندل طبی اختصاصی چیست و برای چه کاربردهایی مناسب است؟" },
    { url: "pages/Kafsh tabi.html", title: "کفش طبی", keywords: ["کفش طبی", "کفش"], snippet: "کفش طبی چیست و چه فرقی با کفش معمولی دارد؟" },
    { url: "pages/Shoe consult.html", title: "مشاوره انتخاب کفش", keywords: ["مشاوره کفش", "انتخاب کفش", "خرید کفش"], snippet: "نکات کلیدی هنگام خرید کفش و روند مشاوره انتخاب کفش در کلینیک آرنگ." },
    {
        url: "pages/cate.html",
        title: "بیماری‌های پا",
        keywords: ["بیماری های پا", "مشکلات پا", "درد پا"],
        snippet: "دسته‌بندی مشکلات پا شامل زانو، مچ، کف پا و انگشتان؛ علائم خود را انتخاب کنید تا مسیر تشخیص و درمان را ببینید."
    },
    { url: "pages/knee problems.html", title: "مشکلات زانو", keywords: ["زانو", "زانو درد"], snippet: "آشنایی با زانوی ضربدری، زانوی پرانتزی و عقب‌زدگی زانو." },
    { url: "pages/Zanoye zarbdari.html", title: "زانوی ضربدری", keywords: ["زانوی ضربدری", "genu valgum"], snippet: "زانوی ضربدری (Genu Valgum) چیست، علل و علائم آن کدام‌اند؟" },
    { url: "pages/Zanoye-paranteziy.html", title: "زانوی پرانتزی", keywords: ["زانوی پرانتزی", "genu varum"], snippet: "زانوی پرانتزی (Genu Varum) چیست، علل و علائم آن کدام‌اند؟" },
    { url: "pages/aghab-zadegi-zano.html", title: "عقب زدگی زانو", keywords: ["عقب زدگی زانو", "genu recurvatum"], snippet: "عقب زدگی زانو (Genu Recurvatum) چیست و چگونه اصلاح می‌شود؟" },
    { url: "pages/ankle problems.html", title: "مشکلات مچ پا", keywords: ["مچ پا"], snippet: "آشنایی با پرونیشن، سوپینیشن و پیچ‌خوردگی‌های مکرر مچ پا." },
    { url: "pages/pronation.html", title: "پرونیشن", keywords: ["پرونیشن"], snippet: "پرونیشن مچ پا چیست و چه تاثیری بر راستای پا دارد؟" },
    { url: "pages/supination.html", title: "سوپینیشن", keywords: ["سوپینیشن"], snippet: "سوپینیشن مچ پا چیست و چه تاثیری بر راستای پا دارد؟" },
    { url: "pages/ankle-sprain.html", title: "پیچ خوردگی های مکرر مچ پا", keywords: ["پیچ خوردگی مچ پا"], snippet: "علل و راه‌های پیشگیری از پیچ‌خوردگی‌های مکرر مچ پا." },
    { url: "pages/sole problems.html", title: "مشکلات کف پا", keywords: ["کف پا"], snippet: "آشنایی با کف پای صاف، کف پای گود، پلانتار فاشیاتیس، متاتارسالژیا، مورتون نوروما، پینه و میخچه." },
    { url: "pages/flat-foot.html", title: "کف پای صاف", keywords: ["کف پای صاف"], snippet: "کف پای صاف چیست و چگونه اصلاح می‌شود؟" },
    { url: "pages/high-arch.html", title: "کف پای گود", keywords: ["کف پای گود"], snippet: "کف پای گود چیست و چگونه اصلاح می‌شود؟" },
    { url: "pages/tpi.html", title: "TPI", keywords: ["tpi"], snippet: "TPI چیست و چه ارتباطی با کف پا دارد؟" },
    { url: "pages/plantar-fasciitis.html", title: "پلانتار فاشیاتیس", keywords: ["پلانتار فاشیاتیس"], snippet: "پلانتار فاشیاتیس چیست، علل و راه‌های درمان آن کدام‌اند؟" },
    { url: "pages/metatarsalgia.html", title: "متاتارسالژیا", keywords: ["متاتارسالژیا"], snippet: "متاتارسالژیا چیست و چگونه تشخیص داده می‌شود؟" },
    { url: "pages/morton-neuroma.html", title: "مورتون نوروما", keywords: ["مورتون نوروما"], snippet: "مورتون نوروما چیست و چه علائمی دارد؟" },
    { url: "pages/calus.html", title: "پینه", keywords: ["پینه"], snippet: "پینه پا چیست و چگونه درمان و پیشگیری می‌شود؟" },
    { url: "pages/corn.html", title: "میخچه", keywords: ["میخچه"], snippet: "میخچه پا چیست و چگونه درمان و پیشگیری می‌شود؟" },
    { url: "pages/toe problems.html", title: "مشکلات انگشتان پا", keywords: ["انگشت پا"], snippet: "آشنایی با هالوکس والگوس، هالوکس ریجیدوس، انگشت چکشی، انگشت چنگالی و فرورفتگی ناخن." },
    { url: "pages/hallux-valgus.html", title: "هالوکس والگوس", keywords: ["هالوکس والگوس"], snippet: "هالوکس والگوس چیست و چگونه اصلاح می‌شود؟" },
    { url: "pages/hallux-rigidus.html", title: "هالوکس ریجیدوس", keywords: ["هالوکس ریجیدوس"], snippet: "هالوکس ریجیدوس چیست و چگونه اصلاح می‌شود؟" },
    { url: "pages/rheumatoid-arthritis.html", title: "آرتریت روماتوئید", keywords: ["آرتریت روماتوئید"], snippet: "آرتریت روماتوئید چیست و چه تاثیری روی پا دارد؟" },
    { url: "pages/hammer-toe.html", title: "انگشت چکشی", keywords: ["انگشت چکشی"], snippet: "انگشت چکشی چیست و چگونه اصلاح می‌شود؟" },
    { url: "pages/claw-toe.html", title: "انگشت چنگالی", keywords: ["انگشت چنگالی"], snippet: "انگشت چنگالی چیست و چگونه اصلاح می‌شود؟" },
    { url: "pages/nail-ingrown.html", title: "فرورفتگی ناخن", keywords: ["فرورفتگی ناخن", "ناخن فرورفته"], snippet: "فرورفتگی ناخن چیست و چگونه درمان می‌شود؟" },
    { url: "pages/kotahi.html", title: "کوتاهی پا", keywords: ["کوتاهی پا", "اختلاف طول پا"], snippet: "کوتاهی پا چیست، چه انواعی دارد و چگونه اصلاح می‌شود؟" },
    { url: "articles/index.php", title: "مقالات آموزشی", keywords: ["مقالات", "مقالات آموزشی"], snippet: "مقالات آموزشی کلینیک آرنگ درباره سلامت پا و کفی طبی." },
    { url: "pages/videos.html", title: "ویدئوها", keywords: ["ویدئو", "فیلم آموزشی"], snippet: "ویدئوهای آموزشی کلینیک آرنگ." },
    { url: "pages/rehab.html", title: "متخصصین توانبخشی", keywords: ["توانبخشی", "متخصصین توانبخشی"], snippet: "معرفی متخصصین توانبخشی همکار با کلینیک آرنگ." },
    {
        url: "pages/Fag.html",
        title: "سوالات",
        keywords: ["سوالات", "سوالات متداول", "faq", "پرسش و پاسخ", "پاسخ به سوالات"],
        snippet: "پاسخ به پرتکرارترین سوالات درباره اسکن کف پا، ساخت کفی طبی اختصاصی، هزینه‌ها، بیمه، زمان تحویل و نگهداری."
    },
    { url: "pages/aboutus.html", title: "درباره ما", keywords: ["درباره ما", "کلینیک آرنگ", "معرفی"], snippet: "آشنایی با کلینیک تخصصی آرنگ." },
    { url: "pages/contactus.html", title: "تماس با ما", keywords: ["تماس", "تماس با ما", "آدرس", "شماره تلفن"], snippet: "راه‌های تماس با کلینیک تخصصی آرنگ." }
];

const popularSearches = [
    "خدمات و محصولات", "بیماری‌های پا", "کفی طبی", "اسکن کف پا", "سوالات"
];

function normalize(text) {
    return String(text)
        .toLowerCase()
        .replace(/ي/g, "ی")
        .replace(/ك/g, "ک")
        .replace(/[‌\u200c]/g, " ") // نیم‌فاصله
        .replace(/\s+/g, " ")
        .trim();
}

function resolveUrl(rootRelativeUrl) {
    const inPagesFolder = /\/pages\//.test(window.location.pathname);

    if (!inPagesFolder) {
        return rootRelativeUrl;
    }

    if (rootRelativeUrl === "index.html") {
        return "../index.html";
    }
    if (rootRelativeUrl.startsWith("pages/")) {
        return rootRelativeUrl.slice("pages/".length);
    }
    return rootRelativeUrl;
}

function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function highlight(text, query) {
    if (!query) return text;
    const words = query.split(" ").filter(Boolean).map(escapeRegExp);
    if (!words.length) return text;
    const regex = new RegExp("(" + words.join("|") + ")", "gi");
    return text.replace(regex, "<mark>$1</mark>");
}

function isHomePage() {
    const path = window.location.pathname.replace(/\/+$/, "");
    return path === "" || /(^|\/)index\.html$/i.test(path);
}

function performSearch(query) {
    const normalizedQuery = normalize(query);
    if (!normalizedQuery) return [];

    const words = normalizedQuery.split(" ").filter(Boolean);
    const results = [];

    siteData.forEach(page => {
        let score = 0;
        const title = normalize(page.title);
        const keywords = page.keywords.map(normalize);
        const snippet = normalize(page.snippet);

        words.forEach(word => {
            if (title.includes(word)) score += 100;
            keywords.forEach(k => { if (k.includes(word)) score += 55; });
            if (snippet.includes(word)) score += 20;
        });

        if (title.includes(normalizedQuery)) score += 150;
        if (keywords.some(k => k.includes(normalizedQuery))) score += 90;
        if (snippet.includes(normalizedQuery)) score += 30;

        if (score > 0) {
            results.push(Object.assign({}, page, { score: score }));
        }
    });

    results.sort((a, b) => b.score - a.score);
    return results;
}

function getPageSections() {
    const sections = [];
    const seen = new Set();
    const scope = document.querySelector("main") || document.body;

    scope.querySelectorAll("h1, h2, h3").forEach(function (heading) {
        const title = heading.textContent.trim();
        if (!title || seen.has(title)) return;
        seen.add(title);

        const container = heading.closest(
            ".service-card, .faq-item, .category-card, .accordion-item, .card, section"
        ) || heading;

        let snippet = "";
        const p = container.querySelector ? container.querySelector("p") : null;
        if (p) snippet = p.textContent.trim();

        sections.push({ title: title, target: container, snippet: snippet });
    });

    return sections;
}

function performPageSearch(query) {
    const normalizedQuery = normalize(query);
    if (!normalizedQuery) return [];

    const words = normalizedQuery.split(" ").filter(Boolean);
    const sections = getPageSections();
    const results = [];

    sections.forEach(function (sec) {
        let score = 0;
        const title = normalize(sec.title);
        const snippet = normalize(sec.snippet);

        words.forEach(function (word) {
            if (title.includes(word)) score += 100;
            if (snippet.includes(word)) score += 20;
        });

        if (title.includes(normalizedQuery)) score += 150;
        if (snippet.includes(normalizedQuery)) score += 30;

        if (score > 0) {
            results.push(Object.assign({}, sec, { score: score }));
        }
    });

    results.sort(function (a, b) { return b.score - a.score; });
    return results;
}

let activeIndex = -1;
let searchTimer = null;

function getElements() {
    return {
        form: document.getElementById("searchForm"),
        input: document.getElementById("searchInput")
    };
}

function ensureResultsBox(form) {
    let box = form.querySelector(".search-results");
    if (!box) {
        box = document.createElement("div");
        box.className = "search-results";
        form.appendChild(box);
    }
    return box;
}

function closeResults() {
    const els = getElements();
    if (!els.form) return;
    const box = els.form.querySelector(".search-results");
    if (box) box.classList.remove("is-open");
    activeIndex = -1;
}

function renderSuggestions() {
    const els = getElements();
    if (!els.form) return;
    const box = ensureResultsBox(els.form);

    const terms = isHomePage()
        ? popularSearches
        : getPageSections().slice(0, 6).map(function (s) { return s.title; });

    let html = '<div class="search-suggest__label">پیشنهاد جستجو</div>';
    terms.forEach(term => {
        html += '<div class="search-suggest__item" data-term="' + term + '">🔎 ' + term + '</div>';
    });

    box.innerHTML = html;
    box.classList.add("is-open");
    activeIndex = -1;

    box.querySelectorAll(".search-suggest__item").forEach(item => {
        item.addEventListener("click", () => {
            const inner = getElements();
            if (inner.input) {
                inner.input.value = item.dataset.term;
                runSearch(item.dataset.term);
            }
        });
    });
}

function goToLocalSection(target) {
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    target.classList.add("search-highlight");
    setTimeout(function () {
        target.classList.remove("search-highlight");
    }, 2000);
}

function renderResults(results, query) {
    const els = getElements();
    if (!els.form) return;
    const box = ensureResultsBox(els.form);

    if (results.length === 0) {
        box.innerHTML =
            '<div class="search-empty">' +
                '<span class="search-empty__icon">🔍</span>' +
                'برای «' + query + '» نتیجه‌ای پیدا نشد.' +
            '</div>';
        box.classList.add("is-open");
        activeIndex = -1;
        return;
    }

    const home = isHomePage();
    box.innerHTML = '<div class="search-results__header">' + results.length + ' نتیجه پیدا شد</div>';

    results.forEach(result => {
        if (home) {
            const a = document.createElement("a");
            a.className = "search-result-item";
            a.href = resolveUrl(result.url);
            a.innerHTML =
                '<div class="search-result-item__title">' + highlight(result.title, query) + '</div>' +
                '<div class="search-result-item__desc">' + highlight(result.snippet, query) + '</div>';
            box.appendChild(a);
        } else {
            const item = document.createElement("div");
            item.className = "search-result-item";
            item.setAttribute("role", "button");
            item.setAttribute("tabindex", "0");
            item.innerHTML =
                '<div class="search-result-item__title">' + highlight(result.title, query) + '</div>' +
                (result.snippet ? '<div class="search-result-item__desc">' + highlight(result.snippet, query) + '</div>' : '');
            item.addEventListener("click", function () {
                goToLocalSection(result.target);
                closeResults();
                const inner = getElements();
                if (inner.input) inner.input.value = "";
                if (inner.form) inner.form.classList.remove("active");
            });
            box.appendChild(item);
        }
    });

    box.classList.add("is-open");
    activeIndex = -1;
}

function runSearch(query) {
    const trimmed = query.trim();
    if (trimmed === "") {
        renderSuggestions();
        return;
    }
    const results = isHomePage() ? performSearch(trimmed) : performPageSearch(trimmed);
    renderResults(results, trimmed);
}

function moveActive(direction) {
    const els = getElements();
    if (!els.form) return;
    const box = els.form.querySelector(".search-results.is-open");
    if (!box) return;

    const items = box.querySelectorAll(".search-result-item, .search-suggest__item");
    if (!items.length) return;

    items.forEach(i => i.classList.remove("is-active"));
    activeIndex += direction;
    if (activeIndex < 0) activeIndex = items.length - 1;
    if (activeIndex >= items.length) activeIndex = 0;

    const active = items[activeIndex];
    active.classList.add("is-active");
    active.scrollIntoView({ block: "nearest" });
}

function activateSelected() {
    const els = getElements();
    if (!els.form) return;
    const box = els.form.querySelector(".search-results.is-open");
    if (!box || activeIndex < 0) return;
    const items = box.querySelectorAll(".search-result-item, .search-suggest__item");
    const active = items[activeIndex];
    if (active) active.click();
}

function initSearch() {
    const els = getElements();
    if (!els.form || !els.input) return;
    const form = els.form;
    const input = els.input;

    form.addEventListener("submit", function (e) {
        e.preventDefault();
        runSearch(input.value);
    });

    input.addEventListener("input", function () {
        clearTimeout(searchTimer);
        searchTimer = setTimeout(() => runSearch(input.value), 200);
    });

    input.addEventListener("focus", function () {
        runSearch(input.value);
    });

    input.addEventListener("keydown", function (e) {
        if (e.key === "ArrowDown") { e.preventDefault(); moveActive(1); }
        else if (e.key === "ArrowUp") { e.preventDefault(); moveActive(-1); }
        else if (e.key === "Enter" && activeIndex >= 0) { e.preventDefault(); activateSelected(); }
        else if (e.key === "Escape") { closeResults(); input.blur(); }
    });

    document.addEventListener("click", function (e) {
        if (!form.contains(e.target)) closeResults();
    });
}

document.addEventListener("DOMContentLoaded", initSearch);
