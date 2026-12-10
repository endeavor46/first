function getRandomGlassColor() {
    const hue = Math.floor(Math.random() * 360);
    const saturation = 20 + Math.random() * 30;
    const lightness = 60 + Math.random() * 25;
    
    return {
        bgColor: `hsla(${hue}, ${saturation}%, ${lightness}%, 0.25)`,
        borderColor: `hsla(${hue}, ${saturation}%, ${lightness + 10}%, 0.3)`,
        shadowColor: `hsla(${hue}, 60%, 50%, 0.15)`
    };
}
function timeAgo(date) {
    const now = new Date();
    const diffMs = now - date;
    const diffSec = Math.floor(diffMs / 1000);
    const diffMin = Math.floor(diffSec / 60);
    const diffHour = Math.floor(diffMin / 60);
    const diffDay = Math.floor(diffHour / 24);

    if (diffDay > 0) return `${diffDay} day${diffDay > 1 ? 's' : ''} ago`;
    if (diffHour > 0) return `${diffHour} hour${diffHour > 1 ? 's' : ''} ago`;
    if (diffMin > 0) return `${diffMin} minute${diffMin > 1 ? 's' : ''} ago`;
    return 'Just now';
}
const newsData = [{
    id: 'n1',
    title: 'Naruto 20th Anniversary Special',
    img: 'panda/t1.jpg',
    text: 'A new OVA and exhibition are announced to celebrate two decades of the beloved ninja saga. The event will feature exclusive merchandise, a special stage show, and a documentary about the making of the series. Fans around the world are eagerly waiting for this once-in-a-lifetime celebration.',
    likes: 312,
    comments: 48,
    lastUpdated: new Date(),    // ← فیلد جدید: زمان واقعی آخرین تغییر
    pandaImage: "panda/p3.webp"  // مسیر تصویر پاندای مخصوص این خبر
}, {
    id: 'n2',
    title: 'Solo Leveling Season 2 Trailer',
    img: 'panda/t2.jpg',
    text: 'The first full trailer for Solo Leveling Season 2 drops, showing Jin-Woo’s new powers. The trailer reveals intense battles, new characters, and a glimpse of the upcoming story arc. Fans have already started analyzing every frame for hidden clues.',
    likes: 584,
    comments: 92,
    lastUpdated: new Date(),    // ← فیلد جدید: زمان واقعی آخرین تغییر
    pandaImage: 'panda/p4.webp'
}, {
    id: 'n3',
    title: 'Black Clover Manga Finale',
    img: 'panda/t4.jpg',
    text: 'After 11 years, the Black Clover manga concludes with an emotional final chapter. The author has expressed gratitude to the fans and hinted at a possible spin-off. The final volume will include extra pages and a special illustration collection.',
    likes: 420,
    comments: 73,
    lastUpdated: new Date(),    // ← فیلد جدید: زمان واقعی آخرین تغییر
    pandaImage: 'panda/p5.png'
}, {
    id: 'n4',
    title: 'Jujutsu kaisen Goju VS Sukuna',
    img: 'panda/t3.jpg',
    text: 'The psychological thriller returns with a new season covering the second year arc. The production team promises more mind games and character development. Fans are excited to see how the story will unfold after the dramatic events of the previous season.',
    likes: 267,
    comments: 34,
    lastUpdated: new Date(),    // ← فیلد جدید: زمان واقعی آخرین تغییر
    pandaImage: 'panda/p1.webp'
}];

document.addEventListener('DOMContentLoaded', function() {
    const grid = document.getElementById('newsGrid');
    if (!grid) {
        console.error('❌ عنصر با id="newsGrid" پیدا نشد!');
        return;
    }

    let activeCard = null;

    newsData.forEach((item) => {
        const card = document.createElement('div');
        card.className = 'news-card';
        card.dataset.id = item.id;

        const glass = getRandomGlassColor();
    card.style.background = glass.bgColor;
    card.style.borderColor = glass.borderColor;
    card.style.boxShadow = `0 8px 32px ${glass.shadowColor}, inset 0 1px 0 rgba(255,255,255,0.2)`;
    card.style.backdropFilter = 'blur(12px)';
    card.style.webkitBackdropFilter = 'blur(12px)';

        const pandaImage = item.pandaImage || 'images/default-panda.png';

        card.innerHTML = `
            <div class="panda-wrapper">
                <img src="${pandaImage}" alt="Panda" style="width:100%; height:100%; object-fit:contain; display:block;">
            </div>
            <div class="news-title">${item.title}</div>
            <div class="news-body">
                <img src="${item.img}" alt="${item.title}" loading="lazy">
                <div class="text-wrapper">
                    <div class="text">${item.text}</div>
                </div>
            </div>
            <div class="news-footer">
                <div class="stats">
                    <span>❤️ ${item.likes}</span>
                    <span>💬 ${item.comments}</span>
                </div>
                <div class="time">🕒 ${timeAgo(item.lastUpdated)}</div>
            </div>
        `;

        card.addEventListener('click', function() {
            if (this === activeCard) return;

            if (activeCard) {
                activeCard.classList.remove('active');
            }

            this.classList.add('active');
            activeCard = this;
            this.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });

        grid.appendChild(card);
    });

    console.log('🐼 Anime News with personalized pandas and truncated text ready!');
});