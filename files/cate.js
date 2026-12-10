const categories = [
    { name: 'Shonen', image: 'images/shounen-post.jpg' },
    { name: 'Shojo', image: 'images/so.jpg' },
    { name: 'Seinen', image: 'images/sei.jpg' },
    { name: 'Drama', image: 'images/drama-post.jpg' },
    { name: 'Isekai', image: 'images/iskeai.jpg' },
    { name: 'Mecha', image: 'images/mecha.jpg' },
    { name: 'Slice of Life', image: 'images/slof.jpg' },
    { name: 'Fantasy', image: 'images/fant.jpg' },
    { name: 'Sci-Fi', image: 'images/skifi-post.webp' },
    { name: 'comedy', image: 'images/comedy-post.jpg' }
];

const grid = document.getElementById('circleGrid');

categories.forEach(cat => {
    const card = document.createElement('div');
    card.className = 'circle-card';

    card.innerHTML = `
        <div class="circle">
            <img src="${cat.image}" alt="${cat.name}" loading="lazy" />
        </div>
        <div class="label">${cat.name}</div>
    `;

    grid.appendChild(card);
});

const cursor = document.getElementById('customCursor');
const cursorImage = document.getElementById('cursorImage');
const cursorImg = cursorImage.querySelector('img');

let cursorImages = categories.map(c => c.image);
let currentCursorIndex = Math.floor(Math.random() * cursorImages.length);
cursorImg.src = cursorImages[currentCursorIndex];

document.addEventListener('mousemove', function(e) {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

document.addEventListener('keydown', function(e) {
    if (e.key.toLowerCase() === 'm') {
        let newIndex;
        do {
            newIndex = Math.floor(Math.random() * cursorImages.length);
        } while (newIndex === currentCursorIndex && cursorImages.length > 1);
        currentCursorIndex = newIndex;
        cursorImg.src = cursorImages[currentCursorIndex];

        cursorImage.style.borderColor = 'rgba(255,255,255,0.8)';
        setTimeout(() => {
            cursorImage.style.borderColor = 'rgba(255,255,255,0.3)';
        }, 200);
    }
});

document.addEventListener('mouseleave', function() {
    cursor.style.display = 'none';
});
document.addEventListener('mouseenter', function() {
    cursor.style.display = 'flex';
});

if ('ontouchstart' in window) {
    cursor.style.display = 'none';
    document.body.style.cursor = 'auto';
}

console.log('🎯 Category circles with custom cursor ready!');