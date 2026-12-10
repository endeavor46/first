document.addEventListener('DOMContentLoaded', function() {
    const boxes = document.querySelectorAll('.box');
    boxes.forEach(box => {
        const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
        box.style.backgroundColor = randomColor;
    });
});

                (function() {
            "use strict";

            const glow = document.getElementById('glow');
            const toggleWrapper = document.getElementById('toggleWrapper');
            const toggleSwitch = document.getElementById('toggleSwitch');
            const statusText = toggleWrapper.querySelector('.status-text');

            let posX = window.innerWidth / 2;
            let posY = window.innerHeight / 2;
            let targetX = posX;
            let targetY = posY;
            let velY = 0;

            const GRAVITY = 0.6;
            const LERP_SPEED = 0.12;

            const STATE = { IDLE: 'idle', DROPPING: 'dropping' };
            let currentState = STATE.IDLE;

            let size = 80;
            let intensity = 1.0;

            const HUES = [0, 30, 120, 210, 270];
            let lastHue = null;

            function getRandomHue() {
                let available = HUES.filter(h => {
                    if (lastHue === null) return true;
                    let diff = Math.abs(h - lastHue);
                    return diff >= 30 && diff <= 330;
                });
                if (available.length === 0) available = HUES;
                const hue = available[Math.floor(Math.random() * available.length)];
                const jitter = (Math.random() - 0.5) * 15;
                let finalHue = hue + jitter;
                if (finalHue < 0) finalHue += 360;
                if (finalHue >= 360) finalHue -= 360;
                lastHue = finalHue;
                return finalHue;
            }

            function generateColor() {
                const hue = getRandomHue();
                let sat = 60 + Math.random() * 30;
                sat = Math.min(100, sat * intensity);
                let lig = 40 + Math.random() * 30;
                lig = Math.min(80, lig * intensity);
                return { hue, sat, lig };
            }

            let currentColor = null;

            function applyColor(hue, sat, lig) {
                const alpha = Math.min(1, 0.7 * intensity);
                const shadowAlpha = Math.min(0.5, 0.3 * intensity);
                glow.style.background = `
                    radial-gradient(circle at center, 
                        rgba(255,255,255,0.9) 0%, 
                        hsla(${hue}, ${sat}%, ${lig}%, ${alpha}) 40%, 
                        hsla(${hue}, ${sat}%, ${lig}%, 0) 80%
                    )
                `;
                glow.style.boxShadow = `0 0 ${size * 0.8}px ${size * 0.3}px hsla(${hue}, ${sat}%, ${lig}%, ${shadowAlpha})`;
            }

            function changeColor() {
                const newColor = generateColor();
                currentColor = newColor;
                applyColor(newColor.hue, newColor.sat, newColor.lig);
            }

            function updateSize() {
                glow.style.width = size + 'px';
                glow.style.height = size + 'px';
                if (currentColor) {
                    applyColor(currentColor.hue, currentColor.sat, currentColor.lig);
                }
            }

            function showGlow() {
                glow.style.display = 'block';
                toggleSwitch.className = 'toggle-switch on';
                toggleWrapper.className = 'toggle-wrapper on';
                statusText.textContent = 'روشن';
            }

            function hideGlow() {
                glow.style.display = 'none';
                toggleSwitch.className = 'toggle-switch off';
                toggleWrapper.className = 'toggle-wrapper off';
                statusText.textContent = 'خاموش';
            }

            changeColor();
            updateSize();
            showGlow();

            function update() {
                const height = window.innerHeight;

                switch (currentState) {
                    case STATE.IDLE:
                        posX += (targetX - posX) * LERP_SPEED;
                        posY += (targetY - posY) * LERP_SPEED;
                        break;

                    case STATE.DROPPING:
                        velY += GRAVITY;
                        posY += velY;
                        posX += (targetX - posX) * LERP_SPEED;

                        if (posY > height + 60) {
                            changeColor();
                            posY = -80;
                            posX = targetX;
                            velY = 0;
                            currentState = STATE.IDLE;
                        }
                        break;
                }

                glow.style.left = posX + 'px';
                glow.style.top = posY + 'px';

                requestAnimationFrame(update);
            }

            document.addEventListener('mousemove', function(e) {
                targetX = e.clientX;
                targetY = e.clientY;
            });

            document.addEventListener('click', function(e) {
                if (currentState === STATE.IDLE && glow.style.display !== 'none') {
                    posX = targetX;
                    posY = targetY;
                    velY = 1.2;
                    currentState = STATE.DROPPING;
                }
            });

            toggleWrapper.addEventListener('click', function(e) {
                e.stopPropagation();
                if (glow.style.display === 'none') {
                    showGlow();
                } else {
                    hideGlow();
                }
            });

            document.addEventListener('keydown', function(e) {
                const key = e.key.toLowerCase();

                if (key === 'b') {
                    size = Math.min(180, size + 20);
                    intensity = Math.min(1.8, intensity + 0.2);
                    updateSize();
                    e.preventDefault();
                }
                else if (key === 'l') {
                    size = Math.max(30, size - 20);
                    intensity = Math.max(0.4, intensity - 0.2);
                    updateSize();
                    e.preventDefault();
                }
                else if (key === 'c') {
                    changeColor();
                    e.preventDefault();
                }
                else if (key === 'd') {
                    hideGlow();
                    e.preventDefault();
                }
                else if (key === 'w') {
                    showGlow();
                    e.preventDefault();
                }
            });

            if ('ontouchstart' in window) {
                glow.style.display = 'none';
                toggleWrapper.style.display = 'none';
            }

            targetX = window.innerWidth / 2;
            targetY = window.innerHeight / 2;
            posX = targetX;
            posY = targetY;
            glow.style.left = posX + 'px';
            glow.style.top = posY + 'px';

            update();

            console.log('✨ نور با دکمه کشویی و پنل توضیحات فعال شد.');
        })();
const infoPanel = document.querySelector('.info-panel');

toggleWrapper.addEventListener('mouseenter', function() {
    infoPanel.style.display = 'block';
});

toggleWrapper.addEventListener('mouseleave', function() {
    infoPanel.style.display = 'none';
});

const boxContent = {
    "jjk": `
        <h2>Jujutsu Kaisen</h2>
        <img src="images/jjk-post.jpg" alt="Jujutsu" style="max-width:100%; border-radius:8px;">
        <p><strong>
        seasons : 3 <br> 
        episodes: 36
        </strong> <br>
        <strong>
        going : on going 
        </strong></p>
        <p>
        Jujutsu Kaisen (呪術廻戦; rgh. 'Sorcery Battle'[a]) is a Japanese manga series written and illustrated by Gege Akutami. It was serialized in Shueisha's shōnen manga magazine Weekly Shōnen Jump from March 2018 to September 2024, with its chapters collected in 30 tankōbon volumes. The story follows high school student Yuji Itadori as he joins a secret organization of Jujutsu Sorcerers to eliminate a powerful Curse named Ryomen Sukuna, of whom Yuji becomes the host. Jujutsu Kaisen is a sequel to Akutami's previous work, Tokyo Metropolitan Curse Technical School, which was retroactively titled Jujutsu Kaisen 0 following the release of Jujutsu Kaisen.

Jujutsu Kaisen is licensed for English-language release in North America by Viz Media, which has published the manga in print since December 2019. Shueisha has published the series digitally in English on its Manga Plus platform. Two novels, written by Ballad Kitaguni [ja], were published in May 2019 and January 2020, respectively. An anime television series adaptation, produced by MAPPA, aired its first season on MBS from October 2020 to March 2021. A second season aired from July to December 2023. A third season aired from January to March 2026. A fourth season has been announced. A short-term spin-off sequel manga series written by Akutami and illustrated by manga artist Yūji Iwasaki [ja], titled Jujutsu Kaisen Modulo, ran in Weekly Shōnen Jump from September 2025 to March 2026.

By December 2025, the Jujutsu Kaisen manga had over 150 million copies in circulation, including related novels, digital versions, and Jujutsu Kaisen 0, making it one of the best-selling manga series of all time.
        </p>
    `,
    "hxh": `
        <h2>Hunter x Hunter</h2>
        <img src="images/hxh-post.jpg" alt="Hunter x Hunter" style="max-width:100%; border-radius:8px;">
        <p><strong>
        seasons : 1 <br> 
        episodes: 120
        </strong> <br>
        <strong>
        going : on going 
        </strong></p>
        <p>
        Hunter × Hunter (pronounced "hunter hunter"[4]) is a Japanese manga series written and illustrated by Yoshihiro Togashi. It has been serialized in Shueisha's shōnen manga magazine Weekly Shōnen Jump since March 1998, although the manga has frequently gone on extended hiatuses since 2006. Its chapters have been collected in 39 tankōbon volumes as of July 2026. The manga has been licensed for English release in North America by Viz Media.

The story focuses on a young boy named Gon Freecss who discovers that his father, who left him at a young age, is actually a world-renowned Hunter, a licensed professional who specializes in fantastical pursuits such as locating rare or unidentified animal species, treasure hunting, surveying unexplored enclaves, or hunting down lawless individuals. Gon departs on a journey to become a Hunter and eventually find his father. Along the way, Gon meets various other Hunters and encounters the paranormal.

Hunter × Hunter was adapted into a 62-episode anime television series by Nippon Animation and directed by Kazuhiro Furuhashi, which ran on Fuji Television from October 1999 to March 2001. Three separate original video animations (OVAs) totaling 30 episodes were subsequently produced by Nippon Animation and released in Japan from 2002 to 2004. A second anime television series by Madhouse aired on Nippon Television from October 2011 to September 2014, totaling 148 episodes, with two animated theatrical films released in 2013. There are also numerous audio albums, video games, musicals, and other media based on Hunter × Hunter.

Hunter × Hunter has been widely acclaimed and commercially successful, becoming one of the best-selling manga series of all time, with over 100 million copies in circulation worldwide by June 2026.
      </p>
    `,
"bsd": `
        <h2>Bungou Stary Dogs</h2>
        <img src="images/bsd-post.jpg" alt="Bungou Stary Dogs" style="max-width:100%; border-radius:8px;">
        <p><strong>
        seasons : 5 <br> 
        episodes: 72
        </strong> <br>
        <strong>
        going : on going 
        </strong></p>
        <p>
        Bungo Stray Dogs (Japanese: 文豪ストレイドッグス, Hepburn: Bungō Sutorei Doggusu; lit. 'Literary Stray Dogs'), also abbreviated as BSD, is a Japanese manga series written by Kafka Asagiri and illustrated by Sango Harukawa, which has been serialized in Kadokawa Shoten's seinen manga magazine Young Ace since 2012. Each character is named after influential authors and writers of the late 19th century to early 20th century and their powers are based on said author's books. The series follows the members of the Armed Detective Agency as they try to protect Yokohama from organizations such as the Port Mafia. The story mainly focuses on the weretiger Atsushi Nakajima, who joins others gifted with supernatural powers to accomplish different tasks including solving mysteries and carrying out missions assigned by the agency.

As of 2025, ten light novels have been published. An anime television series adaptation produced by Bones aired in 2016 in two parts; the first season aired between April and June 2016, and the second season aired between October and December 2016. An anime film, Bungo Stray Dogs: Dead Apple, was released in March 2018. A third season aired between April and June 2019. A fourth season aired between January and March 2023. A fifth season aired from July to September 2023.

A spin-off television series adaptation of Bungo Stray Dogs Wan! aired from January to March 2021, with a second season set to premiere in July 2026. A live-action film, Bungo Stray Dogs The Movie: Beast, was released in Japan in January 2022.
    </p>
    `,
"blackclover": `
        <h2>Black Clover</h2>
        <img src="images/bb-post.jpg" alt="Black Clover" style="max-width:100%; border-radius:8px;">
        <p><strong>
        seasons : 1 <br> 
        episodes: 170
        </strong> <br>
        <strong>
        going : on going 
        </strong></p>
        <p>
        Black Clover (Japanese: ブラッククローバー, Hepburn: Burakku Kurōbā) is a Japanese manga series written and illustrated by Yūki Tabata. It started in Shueisha's shōnen manga magazine Weekly Shōnen Jump in February 2015. The series ran in the magazine until August 2023, after which it moved to Jump Giga in December of that same year and finished in May 2026. Its chapters have been collected in 37 tankōbon volumes as of September 2025. Set in a world where people are born with the ability to use magic, the story follows Asta, a young boy without any magic power who is given a rare grimoire that grants him anti-magic abilities. With his fellow mages from the Black Bulls, Asta plans to become the next Wizard King.

The manga was first adapted into an original video animation (OVA) by Xebec Zwei, released in 2017. A 170-episode anime television series adaptation produced by Pierrot aired on TV Tokyo from October 2017 to March 2021; a second season is set to premiere in October 2026. An anime film, titled Black Clover: Sword of the Wizard King, premiered simultaneously in Japanese theaters and internationally on Netflix in June 2023.

By June 2026, the manga had over 24.5 million copies in circulation worldwide.
</p>
`,
"naruto": `
    <style> body { direction: ltr; text-align: left; } </style>
    <h2>Naruto</h2>
    <img src="images/n-po.jpg" alt="Naruto" style="max-width:100%; border-radius:8px;">
    <p><strong>
    seasons : 5 <br> 
    episodes: 220 (Naruto) + 500 (Naruto Shippuden)
    </strong> <br>
    <strong>
    going : completed
    </strong></p>
    <p>
    Naruto (Japanese: NARUTO—ナルト—) is a Japanese manga series written and illustrated by Masashi Kishimoto. 
    It was serialized in Shueisha's shōnen manga magazine Weekly Shōnen Jump from September 1999 to November 2014, 
    with its chapters collected in 72 tankōbon volumes. The story follows Naruto Uzumaki, a young ninja who seeks 
    recognition from his peers and dreams of becoming the Hokage, the leader of his village. The series is set in a 
    fictional world where ninjas use various martial arts and magical techniques, and is divided into two parts: 
    Naruto (Part I) and Naruto Shippuden (Part II). The manga was adapted into an anime television series produced 
    by Studio Pierrot, which aired in Japan from 2002 to 2007 for the first series, and from 2007 to 2017 for the 
    sequel. Additionally, several original video animations (OVAs), anime films, and video games have been released. 
    The franchise also includes a sequel series, Boruto: Naruto Next Generations, which follows Naruto's son and 
    his adventures. By 2023, the Naruto manga had sold over 250 million copies worldwide, making it one of the 
    best-selling manga series in history.
    </p>
`,
"tomodachi": `
    <style> body { direction: ltr; text-align: left; } </style>
    <h2>Tomodachi Game</h2>
    <img src="images/t-po.jpg" alt="Tomodachi Game" style="max-width:100%; border-radius:8px;">
    <p><strong>
    seasons : 1 <br> 
    episodes: 12
    </strong> <br>
    <strong>
    going : completed (manga) / anime ongoing?
    </strong></p>
    <p>
    Tomodachi Game (Japanese: トモダチゲーム) is a Japanese manga series written by Mikoto Yamaguchi and illustrated by Yuki Sato. 
    It was serialized in Kodansha's Weekly Shōnen Magazine from December 2013 to November 2023, with its chapters collected 
    in 25 tankōbon volumes. The story follows Yūichi Katagiri and his four friends who are forced to participate in a 
    psychological game called the "Tomodachi Game" after their class funds are stolen. The group must clear various 
    rounds of the game, which tests their trust, friendship, and willingness to betray one another. The manga received 
    an anime television series adaptation produced by Okuruto Noboru, which aired from April to June 2022, consisting 
    of 12 episodes. As of 2024, the manga has sold over 3 million copies in circulation.
    </p>
`,

"classroom": `
    <style> body { direction: ltr; text-align: left; } </style>
    <h2>Classroom of the Elite</h2>
    <img src="images/classroomofelite-po.jpg" alt="Classroom of the Elite" style="max-width:100%; border-radius:8px;">
    <p><strong>
    seasons : 3 <br> 
    episodes: 12 (S1) + 13 (S2) + 13 (S3) = 38 total
    </strong> <br>
    <strong>
    going : ongoing (light novel & anime)
    </strong></p>
    <p>
    Classroom of the Elite (Japanese: ようこそ実力至上主義の教室へ, Hepburn: Yōkoso Jitsuryoku Shijō Shugi no Kyōshitsu e) 
    is a Japanese light novel series written by Shōgo Kinugasa and illustrated by Shunsaku Tomose. It began publication 
    under Media Factory's MF Bunko J imprint in May 2015, and as of 2024, 22 volumes have been released. The story is set 
    in the prestigious Kōdo Ikusei High School, where students are strictly ranked by their academic and physical abilities, 
    and follows Kiyotaka Ayanokōji, a student who hides his true capabilities. The series has been adapted into a manga 
    and an anime television series produced by Lerche, with three seasons airing in 2017, 2022, and 2024. A fourth season 
    has been announced. The franchise has also spawned several spin-off novels, a smartphone game, and a live-action drama.
    </p>
`,

"solo": `
    <style> body { direction: ltr; text-align: left; } </style>
    <h2>Solo Leveling</h2>
    <img src="images/Solo leveling-po.jpg" alt="Solo Leveling" style="max-width:100%; border-radius:8px;">
    <p><strong>
    seasons : 1 (anime) <br> 
    episodes: 12 (S1) + upcoming S2
    </strong> <br>
    <strong>
    going : webtoon completed / anime ongoing
    </strong></p>
    <p>
    Solo Leveling (Korean: 나 혼자만 레벨업, RR: Na Honjaman Rebereop) is a South Korean webtoon written by Chugong and 
    illustrated by Jang Sung-rak (under the pen name Dubu). It was serialized on KakaoPage from July 2018 to December 2021, 
    with its chapters collected in 14 volumes. The story is set in a world where hunters awaken magical powers to fight 
    monsters that emerge from gates, and follows Sung Jin-Woo, the weakest hunter of all, who gains the ability to level up 
    infinitely after a near-death experience. The webtoon was adapted into an anime television series produced by A-1 Pictures, 
    which premiered in January 2024 and concluded its first season with 12 episodes. A second season is scheduled for release 
    in 2025. The franchise also includes a web novel, a mobile game, and an upcoming animated film. As of 2024, the series 
    has sold over 14 million copies digitally.
    </p>
`,

};

document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.box').forEach(box => {
        box.addEventListener('click', function(e) {
            const boxId = this.id;
            if (!boxId) {
                alert("this box doesn't have any window.");
                return;
            }

            const content = boxContent[boxId];
            if (!content) {
                alert(`محتوایی برای باکس با id="${boxId}" تعریف نشده است.`);
                return;
            }

            const win = window.open('', '_blank', 'width=600,height=400,scrollbars=yes');
            if (!win) {
                alert('لطفاً pop-up را فعال کنید.');
                return;
            }
            win.document.write(`
                <!DOCTYPE html>
                <html>
                <head>
                    <title>جزئیات ${boxId}</title>
                    <style>
                        body { font-family: 'Segoe UI', sans-serif; padding: 30px; background: #f8f9fa; direction: ltr; }
                        .container { max-width: 700px; margin: 0 auto; background: white; border-radius: 16px; padding: 30px; box-shadow: 0 8px 24px rgba(0,0,0,0.08); }
                        .close-btn { display: inline-block; margin-top: 20px; background: #0984e3; color: white; border: none; padding: 8px 20px; border-radius: 30px; cursor: pointer; font-size: 0.9rem; }
                        .close-btn:hover { background: #0652DD; }
                        img { max-width: 100%; height: auto; margin: 10px 0; }
                    </style>
                </head>
                <body>
                    <div class="container">
                        ${content}
                        <button class="close-btn" onclick="window.close()">✕ close window</button>
                    </div>
                </body>
                </html>
            `);
            win.document.close();
        });
    });
});