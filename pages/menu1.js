(function () {
    function init() {
        var revealEls = document.querySelectorAll('.reveal');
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
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();