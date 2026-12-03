
/* =========================================
   ASTHA'S BIRTHDAY WEBSITE
   COMPLETE UPDATED JAVASCRIPT
========================================= */


/* ---------- ELEMENTS ---------- */

const entrance = document.getElementById("entrance");
const mainContent = document.getElementById("mainContent");
const enterBtn = document.getElementById("enterBtn");

const backgroundMusic = document.getElementById("backgroundMusic");
const musicBtn = document.getElementById("musicBtn");

const photoGrid = document.getElementById("photoGrid");
const videoGrid = document.getElementById("videoGrid");

const surpriseBtn = document.getElementById("surpriseBtn");
const finalMessage = document.getElementById("finalMessage");


/* IMPORTANT:
   Declare videoObserver BEFORE the gallery
   is created or setupVideoVisibility runs.
*/

let videoObserver = null;


/* =========================================
   1. CINEMATIC ANIMATION STYLES
========================================= */

const cinematicStyles = document.createElement("style");

cinematicStyles.textContent = `

    .love-envelope.opening-envelope .envelope-flap {
        transform: rotateX(180deg);
        transition: transform 1s ease;
        transform-origin: top center;
        z-index: 1;
    }

    .love-envelope.opening-envelope {
        animation: envelopeFloat 1.5s ease forwards;
    }

    .letter-peek.letter-rising {
        transform: translateY(-100px);
        transition: transform 1.2s ease;
    }

    @keyframes envelopeFloat {
        0% {
            transform: translateY(0) scale(1);
        }
        50% {
            transform: translateY(-15px) scale(1.04);
        }
        100% {
            transform: translateY(-5px) scale(1);
        }
    }

    .cinematic-message {
        position: fixed;
        inset: 0;
        width: 100%;
        height: 100%;
        display: flex;
        justify-content: center;
        align-items: center;
        text-align: center;
        box-sizing: border-box;
        padding: 25px;
        z-index: 999997;

        background: radial-gradient(
            circle at center,
            #321b35 0%,
            #1a1023 55%,
            #090a16 100%
        );

        color: #fff0fa;
        font-family: Georgia, serif;
        font-size: clamp(28px, 5vw, 55px);
        font-style: italic;
        line-height: 1.5;
        letter-spacing: 1px;

        opacity: 0;
        transform: scale(.95);

        transition:
            opacity 1s ease,
            transform 1s ease;

        pointer-events: none;

        text-shadow:
            0 0 15px #e9a7be,
            0 0 30px #e9a7be;
    }

    .cinematic-message.show {
        opacity: 1;
        transform: scale(1);
    }

    .cinematic-flash {
        position: fixed;
        inset: 0;
        background: #fff0fa;
        opacity: 0;
        pointer-events: none;
        z-index: 999999;
    }

    .cinematic-flash.flash {
        animation: romanticFlash 1.2s ease forwards;
    }

    @keyframes romanticFlash {
        0% { opacity: 0; }
        35% { opacity: .85; }
        100% { opacity: 0; }
    }

    .magic-particle {
        position: fixed;
        left: 50%;
        top: 50%;
        z-index: 999998;
        pointer-events: none;
        user-select: none;
        will-change: transform, opacity;
    }

    #mainContent.cinematic-reveal {
        animation: mainReveal 1.8s ease forwards;
    }

    @keyframes mainReveal {
        from {
            opacity: 0;
            transform: scale(1.06);
            filter: blur(12px);
        }

        to {
            opacity: 1;
            transform: scale(1);
            filter: blur(0);
        }
    }

`;

document.head.appendChild(cinematicStyles);


/* =========================================
   2. CINEMATIC ENVELOPE OPENING
========================================= */

let openingStarted = false;

if (enterBtn) {
    enterBtn.addEventListener("click", startRomanticOpening);
}

function startRomanticOpening() {

    if (openingStarted) return;
    if (!entrance || !mainContent) return;

    openingStarted = true;

    enterBtn.disabled = true;
    enterBtn.style.pointerEvents = "none";

    entrance.classList.add("opening");

    const envelope = document.querySelector(".love-envelope");
    const letter = document.querySelector(".letter-peek");


    // STAGE 1: ENVELOPE OPENS

    setTimeout(() => {

        if (envelope) {
            envelope.classList.add("opening-envelope");
        }

    }, 400);


    // STAGE 2: LETTER RISES

    setTimeout(() => {

        if (letter) {
            letter.classList.add("letter-rising");
        }

    }, 1200);


    // STAGE 3: ROMANTIC MESSAGE

    setTimeout(() => {

        const message = document.createElement("div");

        message.className = "cinematic-message";

        message.innerHTML = `
            This little universe<br>
            was made for you,<br>
            my loveeee. ♡
        `;

        document.body.appendChild(message);

        requestAnimationFrame(() => {
            message.classList.add("show");
        });

    }, 2300);


    // STAGE 4: HEART EXPLOSION

    setTimeout(() => {

        createMagicBurst();

        const flash = document.createElement("div");

        flash.className = "cinematic-flash";

        document.body.appendChild(flash);

        requestAnimationFrame(() => {
            flash.classList.add("flash");
        });

        setTimeout(() => {
            flash.remove();
        }, 1500);

    }, 3900);


    // STAGE 5: MAIN WEBSITE REVEAL

    setTimeout(() => {

        entrance.style.transition = "opacity 1.5s ease";
        entrance.style.opacity = "0";

        mainContent.classList.remove("hidden");
        mainContent.style.display = "block";

        mainContent.classList.add("cinematic-reveal");

        setTimeout(() => {
            entrance.style.display = "none";
        }, 1600);


        const message = document.querySelector(".cinematic-message");

        if (message) {
            message.remove();
        }


        // START BACKGROUND MUSIC

        if (backgroundMusic) {

            backgroundMusic.volume = 0.5;

            backgroundMusic.play().catch(() => {
                console.log("Music needs user interaction.");
            });

            updateMusicButton();

        }

    }, 5200);

}


/* =========================================
   3. HEART AND SPARKLE EXPLOSION
========================================= */

function createMagicBurst() {

    const symbols = [
        "♥", "♡", "✦", "✧",
        "✨", "❤", "⋆", "✩"
    ];

    const burstLayer = document.createElement("div");

    burstLayer.className = "magic-burst-layer";

    Object.assign(burstLayer.style, {

        position: "fixed",
        inset: "0",
        width: "100vw",
        height: "100vh",
        zIndex: "999998",
        pointerEvents: "none",
        overflow: "hidden"

    });

    document.body.appendChild(burstLayer);

    const width = window.innerWidth;
    const height = window.innerHeight;

    const maxDistance = Math.sqrt(
        width * width + height * height
    );


    for (let i = 0; i < 130; i++) {

        const particle = document.createElement("span");

        particle.className = "magic-particle";

        particle.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];


        const angle = Math.random() * Math.PI * 2;

        const distance = maxDistance * (
            0.35 + Math.random() * 0.85
        );

        const dx = Math.cos(angle) * distance;
        const dy = Math.sin(angle) * distance;

        const scale = 0.7 + Math.random() * 1.7;

        const rotation = Math.random() * 900 - 450;


        Object.assign(particle.style, {

            color: Math.random() > 0.5
                ? "#ffacd4"
                : "#fff0fa",

            fontSize: `${14 + Math.random() * 27}px`,

            textShadow: `
                0 0 8px #ff77bd,
                0 0 18px #ff77bd,
                0 0 30px #e9a7be
            `,

            opacity: "0"

        });

        burstLayer.appendChild(particle);


        particle.animate(

            [
                {
                    transform:
                        "translate(-50%, -50%) scale(0.1) rotate(0deg)",
                    opacity: 0
                },

                {
                    transform:
                        "translate(-50%, -50%) scale(1) rotate(0deg)",
                    opacity: 1,
                    offset: 0.12
                },

                {
                    transform: `
                        translate(
                            calc(-50% + ${dx}px),
                            calc(-50% + ${dy}px)
                        )
                        scale(${scale})
                        rotate(${rotation}deg)
                    `,
                    opacity: 0
                }

            ],

            {
                duration: 2200 + Math.random() * 1200,
                delay: Math.random() * 350,
                easing: "cubic-bezier(.15,.7,.25,1)",
                fill: "forwards"
            }

        );

    }


    setTimeout(() => {
        burstLayer.remove();
    }, 4000);

}


/* =========================================
   4. BACKGROUND MUSIC CONTROL
========================================= */

function updateMusicButton() {

    if (!musicBtn || !backgroundMusic) return;

    musicBtn.textContent = backgroundMusic.paused
        ? "♫ Music Off"
        : "♫ Music On";

}


if (musicBtn && backgroundMusic) {

    musicBtn.addEventListener("click", () => {

        if (backgroundMusic.paused) {

            backgroundMusic.play().catch(() => {});

        } else {

            backgroundMusic.pause();

        }

        updateMusicButton();

    });

}


/* =========================================
   5. BIRTHDAY COUNTDOWN
========================================= */

function updateCountdown() {

    const countdown = document.getElementById("countdown");

    if (!countdown) return;

    const birthday = new Date(
        "2026-12-21T00:00:00"
    ).getTime();

    const now = Date.now();

    const difference = birthday - now;


    if (difference <= 0) {

        countdown.innerHTML = `
            <h2>It's your special day! ♡</h2>
            <p>Happy Birthday, my loveeee!</p>
        `;

        return;

    }


    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (difference % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (difference % (1000 * 60)) / 1000
    );


    countdown.innerHTML = `

        <div class="countdown-item">
            <span>${days}</span>
            <small>Days</small>
        </div>

        <div class="countdown-item">
            <span>${hours}</span>
            <small>Hours</small>
        </div>

        <div class="countdown-item">
            <span>${minutes}</span>
            <small>Minutes</small>
        </div>

        <div class="countdown-item">
            <span>${seconds}</span>
            <small>Seconds</small>
        </div>

    `;

}

updateCountdown();
setInterval(updateCountdown, 1000);


/* =========================================
   6. BACKGROUND STARS
========================================= */

function createStars() {

    const starContainer = document.querySelector(".stars");

    if (!starContainer) return;

    starContainer.innerHTML = "";


    for (let i = 0; i < 80; i++) {

        const star = document.createElement("span");

        star.className = "star";

        Object.assign(star.style, {

            position: "absolute",

            left: `${Math.random() * 100}%`,

            top: `${Math.random() * 100}%`,

            width: `${1 + Math.random() * 3}px`,

            height: `${1 + Math.random() * 3}px`,

            background: "#ffffff",

            borderRadius: "50%",

            opacity: `${0.2 + Math.random() * 0.7}`,

            animation: `
                twinkle ${2 + Math.random() * 4}s
                infinite alternate
            `

        });

        starContainer.appendChild(star);

    }

}

createStars();


/* =========================================
   7. PHOTO GALLERY
========================================= */

const photos = [

    "p1.jpeg",
    "p2.jpeg",
    "p3.png",
    "p4.jpg",
    "p5.jpg",
    "p6.jpeg",
    "p7.jpg",
    "p8.jpeg",
    "p9.jpg",
    "p10.jpeg",
    "p11.jpeg",
    "p12.jpeg",
    "p13.jpeg",
    "p14.jpeg",
    "p15.jpeg",
    "p16.jpeg",
    "p17.jpeg",
    "p19.JPG"

];


function createPhotoGallery() {

    if (!photoGrid) return;

    photoGrid.innerHTML = "";


    photos.forEach((photo, index) => {

        const card = document.createElement("div");

        card.className = "photo-card";


        const image = document.createElement("img");

        image.src = `assets/photos/${photo}`;

        image.alt = `Our memory ${index + 1}`;

        image.loading = "lazy";


        image.onerror = () => {

            console.warn("Photo could not load:", photo);

            card.style.display = "none";

        };


        card.appendChild(image);


        card.addEventListener("click", () => {

            openPhotoViewer(`assets/photos/${photo}`);

        });


        photoGrid.appendChild(card);

    });

}

createPhotoGallery();


/* =========================================
   8. PHOTO VIEWER
========================================= */

function openPhotoViewer(imageSource) {

    closePhotoViewer();

    const viewer = document.createElement("div");

    viewer.id = "photoViewer";


    Object.assign(viewer.style, {

        position: "fixed",
        inset: "0",
        background: "rgba(5, 4, 12, 0.95)",
        zIndex: "99999",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "25px"

    });


    const image = document.createElement("img");

    image.src = imageSource;


    Object.assign(image.style, {

        maxWidth: "95%",
        maxHeight: "90vh",
        objectFit: "contain",
        borderRadius: "12px",
        boxShadow: "0 0 40px rgba(233,167,190,.25)"

    });


    const close = document.createElement("button");

    close.textContent = "×";


    Object.assign(close.style, {

        position: "absolute",
        top: "20px",
        right: "25px",
        background: "transparent",
        color: "white",
        border: "none",
        fontSize: "42px",
        cursor: "pointer"

    });


    close.addEventListener("click", closePhotoViewer);


    viewer.addEventListener("click", event => {

        if (event.target === viewer) {
            closePhotoViewer();
        }

    });


    viewer.appendChild(image);
    viewer.appendChild(close);

    document.body.appendChild(viewer);

}


function closePhotoViewer() {

    const viewer = document.getElementById("photoViewer");

    if (viewer) viewer.remove();

}


/* =========================================
   9. VIDEO GALLERY
   AUTOPLAY + LOOP + MUTED
========================================= */

const videos = [

    "v1.mov",
    "v2.mov",
    "v3.mp4",
    "v4.mov",
    "v5.mp4",
    "v6.mp4",
    "v7.mov",
    "v8.mov",
    "v9.mp4"

];


function createVideoGallery() {

    if (!videoGrid) return;

    videoGrid.innerHTML = "";


    videos.forEach((video, index) => {

        const card = document.createElement("div");

        card.className = "video-card";


        const videoElement = document.createElement("video");

        videoElement.src = `assets/videos/${video}`;

        videoElement.preload = "metadata";

        videoElement.autoplay = true;

        videoElement.loop = true;

        videoElement.muted = true;

        videoElement.playsInline = true;

        videoElement.controls = false;

        videoElement.setAttribute("muted", "");
        videoElement.setAttribute("autoplay", "");
        videoElement.setAttribute("loop", "");
        videoElement.setAttribute("playsinline", "");


        const title = document.createElement("p");

        title.textContent = `Our Memory ${index + 1} ♡`;


        videoElement.addEventListener("error", () => {

            console.warn(`Could not load video: ${video}`);

            title.textContent = `Video unavailable: ${video}`;

        });


        card.appendChild(videoElement);
        card.appendChild(title);

        videoGrid.appendChild(card);

    });


    setupVideoVisibility();

}


/* =========================================
   10. VIDEO VISIBILITY CONTROL
========================================= */

function setupVideoVisibility() {

    const galleryVideos = document.querySelectorAll(
        "#videoGrid video"
    );


    if (videoObserver) {
        videoObserver.disconnect();
        videoObserver = null;
    }


    if (!("IntersectionObserver" in window)) {

        galleryVideos.forEach(video => {

            video.play().catch(() => {});

        });

        return;

    }


    videoObserver = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                const video = entry.target;

                if (entry.isIntersecting) {

                    video.play().catch(() => {

                        console.log(
                            "Autoplay was blocked:",
                            video.src
                        );

                    });

                } else {

                    video.pause();

                }

            });

        },

        {
            threshold: 0.25
        }

    );


    galleryVideos.forEach(video => {

        videoObserver.observe(video);

    });

}


// Create the gallery AFTER videoObserver has been declared.

createVideoGallery();


/* =========================================
   11. CINEMATIC VIDEO VIEWER
========================================= */

function openVideoViewer(videoSource) {

    closeVideoViewer();

    const viewer = document.createElement("div");

    viewer.id = "videoViewer";


    Object.assign(viewer.style, {

        position: "fixed",
        inset: "0",
        background: "rgba(5, 4, 12, .96)",
        zIndex: "100000",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        padding: "20px"

    });


    const video = document.createElement("video");

    video.src = videoSource;

    video.controls = true;

    video.autoplay = true;

    video.muted = false;

    video.playsInline = true;


    Object.assign(video.style, {

        maxWidth: "95%",
        maxHeight: "80vh",
        borderRadius: "15px",
        boxShadow: "0 0 40px rgba(233,167,190,.3)"

    });


    const close = document.createElement("button");

    close.textContent = "✕ Close";


    Object.assign(close.style, {

        marginTop: "20px",
        padding: "12px 25px",
        borderRadius: "30px",
        border: "1px solid #e9a7be",
        background: "transparent",
        color: "#fff",
        cursor: "pointer",
        fontSize: "15px"

    });


    close.addEventListener("click", closeVideoViewer);


    viewer.addEventListener("click", event => {

        if (event.target === viewer) {
            closeVideoViewer();
        }

    });


    viewer.appendChild(video);
    viewer.appendChild(close);

    document.body.appendChild(viewer);


    video.play().catch(() => {

        console.log("Video playback requires user interaction.");

    });

}


function closeVideoViewer() {

    const viewer = document.getElementById("videoViewer");

    if (viewer) {

        const video = viewer.querySelector("video");

        if (video) {

            video.pause();

            video.removeAttribute("src");

            video.load();

        }

        viewer.remove();

    }

}


/* =========================================
   12. KEYBOARD CONTROLS
========================================= */

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        closePhotoViewer();

        closeVideoViewer();

    }

});




/* =========================================
   13. ASTHA'S INTERACTIVE CAKE CUTTING
========================================= */

(function setupBirthdayCake() {

    if (!surpriseBtn) return;

    let cakeAlreadyCut = false;
    let wishAlreadyMade = false;

    const celebration = document.createElement("div");
    celebration.className = "birthday-celebration";

    celebration.innerHTML = `
        <button class="birthday-close" aria-label="Close">×</button>

        <div class="birthday-content">

            <p class="birthday-eyebrow">
                A LITTLE CELEBRATION FOR MY FAVOURITE GIRL
            </p>

            <h1 class="birthday-heading">
                Happy Birthday,<br>
                <em>Astha ♡</em>
            </h1>

            <p class="birthday-subheading">
                This cake is made with all my love, just for you.
            </p>

            <div class="birthday-cake-scene">

                <div class="cake-glow"></div>

                <div class="cake-candles">
                    <div class="cake-candle"><span class="candle-flame"></span></div>
                    <div class="cake-candle"><span class="candle-flame"></span></div>
                    <div class="cake-candle"><span class="candle-flame"></span></div>
                </div>

                <div class="birthday-cake">

                    <div class="cake-top"></div>

                    <div class="cake-body">
                        <div class="cake-half cake-left">
                            <span>ASTHA</span>
                            <span class="cake-heart">♡</span>
                        </div>

                        <div class="cake-half cake-right">
                            <span>ASTHA</span>
                            <span class="cake-heart">♡</span>
                        </div>
                    </div>

                    <div class="cake-plate"></div>
                </div>

                <div class="cake-knife">
                    <div class="knife-handle"></div>
                    <div class="knife-blade"></div>
                </div>

            </div>

            <p class="cake-instruction">
                Close your eyes and make a wish, my love... ✨
            </p>

            <button class="cake-wish-button">
                Make a Wish ✨
            </button>

            <button class="cake-cut-button">
                Cut Your Cake, My Love ♡
            </button>

            <div class="cake-final-message">

                <p class="cake-message-small">
                    YOUR WISHES DESERVE THE WHOLE UNIVERSE
                </p>

                <h2>Happy Birthday, My Babbbyyy! ❤️</h2>

                <p>
                    I wish I could be right there beside you,
                    holding your hand while we celebrate.
                    You deserve every beautiful thing in this world.
                </p>

                <h3>If I had to choose again, I'd still choose you.</h3>

                <span class="cake-signature">Forever yours ♡</span>

            </div>

        </div>
    `;

    document.body.appendChild(celebration);

    const cakeStyles = document.createElement("style");

    cakeStyles.textContent = `

        .birthday-celebration {
            position: fixed;
            inset: 0;
            z-index: 100001;
            display: flex;
            align-items: flex-start;
            justify-content: center;
            overflow-y: auto;
            padding: 50px 20px;
            box-sizing: border-box;
            background: radial-gradient(
                ellipse at center,
                #32172d 0%,
                #160d20 55%,
                #070610 100%
            );
            opacity: 0;
            visibility: hidden;
            transition: opacity .7s ease, visibility .7s ease;
        }

        .birthday-celebration.active {
            opacity: 1;
            visibility: visible;
        }

        .birthday-content {
            width: 100%;
            max-width: 750px;
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
            margin: auto;
            padding-top: 15px;
        }

        .birthday-close {
            position: fixed;
            top: 22px;
            right: 28px;
            z-index: 10;
            width: 43px;
            height: 43px;
            border-radius: 50%;
            border: 1px solid #e9a7be88;
            background: #ffffff0b;
            color: #ffe8f2;
            font-size: 29px;
            cursor: pointer;
        }

        .birthday-eyebrow {
            color: #e9a7be;
            font-size: 10px;
            letter-spacing: 5px;
            margin: 15px 0;
        }

        .birthday-heading {
            color: #fff0f5;
            font-family: "Cormorant Garamond", Georgia, serif;
            font-size: clamp(43px, 7vw, 72px);
            line-height: 1;
            margin: 15px 0;
        }

        .birthday-heading em {
            color: #e9a7be;
            font-weight: 400;
        }

        .birthday-subheading {
            color: #cbb8c9;
            font-family: "Cormorant Garamond", Georgia, serif;
            font-size: 21px;
        }

        .birthday-cake-scene {
            position: relative;
            width: 340px;
            max-width: 90vw;
            height: 290px;
            margin: 20px auto 0;
        }

        .cake-glow {
            position: absolute;
            width: 280px;
            height: 180px;
            left: 30px;
            top: 90px;
            border-radius: 50%;
            background: #e967a0;
            filter: blur(65px);
            opacity: .23;
        }

        .cake-candles {
            position: absolute;
            z-index: 4;
            left: 50%;
            top: 35px;
            display: flex;
            gap: 32px;
            transform: translateX(-50%);
        }

        .cake-candle {
            position: relative;
            width: 12px;
            height: 53px;
            border-radius: 4px 4px 2px 2px;
            background: repeating-linear-gradient(
                135deg,
                #fff0f5 0px,
                #fff0f5 5px,
                #e98bad 5px,
                #e98bad 10px
            );
            box-shadow: 0 0 10px #ffb6d355;
        }

        .candle-flame {
            position: absolute;
            width: 13px;
            height: 21px;
            top: -22px;
            left: 0;
            border-radius: 50% 50% 45% 45%;
            background: radial-gradient(
                ellipse at 50% 70%,
                #fff8c7,
                #ffb34f 50%,
                #ff628e
            );
            box-shadow: 0 0 15px #ffb34f;
            animation: candleFlicker .7s infinite alternate;
        }

        @keyframes candleFlicker {
            from { transform: rotate(-5deg) scale(.9); }
            to { transform: rotate(5deg) scale(1.1); }
        }

        .birthday-cake {
            position: absolute;
            left: 50%;
            top: 115px;
            width: 250px;
            height: 145px;
            transform: translateX(-50%);
        }

        .cake-top {
            position: absolute;
            z-index: 2;
            top: 0;
            left: 0;
            width: 250px;
            height: 54px;
            border-radius: 50%;
            background: linear-gradient(145deg, #fff1f5, #f4b9d0 70%, #dc8eb2);
            border: 2px solid #ffe3ed;
            box-sizing: border-box;
            transition: transform 1s ease, opacity 1s ease;
        }

        .cake-body {
            position: absolute;
            top: 26px;
            width: 250px;
            height: 105px;
            display: flex;
            overflow: visible;
        }

        .cake-half {
            position: relative;
            width: 50%;
            height: 105px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            box-sizing: border-box;
            background: linear-gradient(90deg, #d778a4, #f2b7d1);
            border-bottom: 7px solid #a94f7b;
            color: #fff6fa;
            font-family: "Cormorant Garamond", serif;
            font-size: 23px;
            font-weight: 600;
            text-shadow: 0 2px 5px #8a315a;
            transition: transform 1.4s cubic-bezier(.2,.8,.2,1);
        }

        .cake-left {
            border-radius: 0 0 0 12px;
            border-right: 2px dashed #fff0f5aa;
        }

        .cake-right {
            border-radius: 0 0 12px 0;
        }

        .cake-heart { font-size: 21px; }

        .cake-plate {
            position: absolute;
            width: 290px;
            height: 22px;
            left: -20px;
            bottom: -12px;
            border-radius: 50%;
            background: linear-gradient(#fff5f9, #c58aa9);
            box-shadow: 0 10px 20px #0005;
        }

        .cake-knife {
            position: absolute;
            z-index: 6;
            top: 65px;
            left: 49%;
            width: 30px;
            height: 145px;
            opacity: 0;
            transform: rotate(25deg) translateY(-70px);
            transform-origin: top center;
            pointer-events: none;
        }

        .knife-handle {
            position: absolute;
            width: 15px;
            height: 65px;
            top: 0;
            left: 7px;
            border-radius: 7px;
            background: linear-gradient(90deg, #8c4a6a, #f2b2d0);
            box-shadow: 0 0 8px #e9a7be88;
        }

        .knife-blade {
            position: absolute;
            width: 12px;
            height: 85px;
            top: 58px;
            left: 9px;
            background: linear-gradient(90deg, #c3b6c8, #ffffff, #8c8296);
            clip-path: polygon(0 0, 100% 0, 100% 78%, 50% 100%, 0 78%);
        }

        .cake-instruction {
            color: #e9a7be;
            font-family: "Cormorant Garamond", serif;
            font-size: 24px;
            font-style: italic;
            margin: 5px 0 18px;
        }

        .cake-wish-button,
        .cake-cut-button {
            padding: 15px 32px;
            border: 1px solid #f1b1ce;
            border-radius: 40px;
            background: linear-gradient(135deg, #d77ba5, #9c426f);
            color: white;
            font-size: 13px;
            letter-spacing: 1px;
            cursor: pointer;
            box-shadow: 0 0 25px #d77ba544;
            transition: .3s;
        }

        .cake-wish-button:hover,
        .cake-cut-button:hover {
            transform: translateY(-4px);
            box-shadow: 0 0 35px #e9a7be88;
        }

        .cake-cut-button {
            display: none;
        }

        .birthday-celebration.cake-wished .cake-wish-button {
            display: none;
        }

        .birthday-celebration.cake-wished .cake-cut-button {
            display: inline-block;
            animation: wishButtonAppear .8s ease both;
        }

        @keyframes wishButtonAppear {
            from { opacity: 0; transform: translateY(15px); }
            to { opacity: 1; transform: translateY(0); }
        }

        .birthday-celebration.cake-wished .candle-flame {
            animation: candleOut .7s ease forwards;
        }

        @keyframes candleOut {
            to {
                opacity: 0;
                transform: scale(0);
            }
        }

        .birthday-celebration.cake-cut .cake-knife {
            opacity: 1;
            animation: knifeCut 1.3s ease-in forwards;
        }

        @keyframes knifeCut {
            0% { transform: rotate(25deg) translateY(-70px); }
            55% { transform: rotate(0deg) translateY(55px); }
            100% {
                transform: rotate(-12deg) translateY(115px);
                opacity: 0;
            }
        }

        .birthday-celebration.cake-cut .cake-top {
            transform: translateY(25px) scaleX(.7);
            opacity: 0;
        }

        .birthday-celebration.cake-cut .cake-left {
            transform: translateX(-17px) rotate(-3deg);
        }

        .birthday-celebration.cake-cut .cake-right {
            transform: translateX(17px) rotate(3deg);
        }

        .cake-final-message {
            width: 100%;
            max-width: 540px;
            margin: 25px auto 20px;
            padding: 25px;
            box-sizing: border-box;
            opacity: 0;
            transform: translateY(25px);
            transition: all 1.2s ease;
            pointer-events: none;
        }

        .birthday-celebration.cake-cut .cake-final-message {
            opacity: 1;
            transform: translateY(0);
        }

        .cake-message-small {
            color: #e9a7be;
            font-size: 10px;
            letter-spacing: 3px;
        }

        .cake-final-message h2 {
            color: #ffe6f0;
            font-family: "Cormorant Garamond", serif;
            font-size: clamp(29px, 5vw, 43px);
        }

        .cake-final-message p:not(.cake-message-small) {
            color: #d6c2d1;
            font-family: "Cormorant Garamond", serif;
            font-size: 22px;
            line-height: 1.6;
        }

        .cake-final-message h3 {
            color: #e9a7be;
            font-family: "Cormorant Garamond", serif;
            font-size: 25px;
            font-style: italic;
        }

        .cake-signature {
            color: #fff0f5;
            font-family: "Cormorant Garamond", serif;
            font-size: 22px;
            font-style: italic;
        }

        .cake-confetti {
            position: fixed;
            z-index: 100002;
            top: -30px;
            pointer-events: none;
            animation: cakeConfettiFall linear forwards;
        }

        @keyframes cakeConfettiFall {
            to {
                transform: translateY(110vh) rotate(800deg);
                opacity: 0;
            }
        }

        @media(max-width: 600px) {
            .birthday-content { min-height: auto; }

            .birthday-eyebrow {
                font-size: 8px;
                letter-spacing: 3px;
            }

            .birthday-cake-scene {
                transform: scale(.9);
                transform-origin: center;
                margin-top: 5px;
            }

            .cake-final-message { padding: 12px; }

            .birthday-celebration {
                padding-top: 55px;
            }
        }
    `;

    document.head.appendChild(cakeStyles);

    const wishButton = celebration.querySelector(".cake-wish-button");
    const cutButton = celebration.querySelector(".cake-cut-button");
    const closeButton = celebration.querySelector(".birthday-close");
    const instruction = celebration.querySelector(".cake-instruction");

    // Open birthday celebration
    surpriseBtn.addEventListener("click", () => {
        celebration.classList.add("active");
        createMagicBurst();
    });

    // Make a wish and blow out candles
    wishButton.addEventListener("click", () => {

        if (wishAlreadyMade) return;
        wishAlreadyMade = true;

        celebration.classList.add("cake-wished");

        instruction.textContent =
            "Your wish is on its way to the stars... ♡";

        createMagicBurst();

        setTimeout(() => {
            instruction.textContent =
                "Now let's cut your birthday cake! 🎂";
        }, 1200);

    });

    // Falling hearts and confetti
    function createCakeConfetti() {

        const symbols = ["♥", "♡", "✦", "✨", "💗", "✧"];

        for (let i = 0; i < 65; i++) {

            const particle = document.createElement("span");

            particle.className = "cake-confetti";
            particle.textContent =
                symbols[Math.floor(Math.random() * symbols.length)];

            particle.style.left = Math.random() * 100 + "vw";
            particle.style.color =
                Math.random() > .5 ? "#ffacd4" : "#fff0fa";

            particle.style.fontSize =
                (14 + Math.random() * 22) + "px";

            particle.style.animationDuration =
                (3 + Math.random() * 4) + "s";

            particle.style.animationDelay =
                Math.random() * 1.5 + "s";

            document.body.appendChild(particle);

            setTimeout(() => particle.remove(), 8500);
        }
    }

    // Cut the cake
    cutButton.addEventListener("click", () => {

        if (!wishAlreadyMade || cakeAlreadyCut) return;

        cakeAlreadyCut = true;

        celebration.classList.add("cake-cut");

        cutButton.textContent = "Made with love for you ♡";

        setTimeout(() => {
            createCakeConfetti();
            createMagicBurst();
        }, 1100);

    });

    // Close celebration
    function closeCelebration() {
        celebration.classList.remove("active");
    }

    closeButton.addEventListener("click", closeCelebration);

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeCelebration();
        }
    });

    console.log("♡ Astha's birthday cake surprise is ready!");

})();



/* =========================================
   14. SMOOTH SCROLLING
========================================= */

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", event => {

        const targetId = link.getAttribute("href");

        const target = document.querySelector(targetId);


        if (target) {

            event.preventDefault();

            target.scrollIntoView({

                behavior: "smooth",
                block: "start"

            });

        }

    });

});


/* =========================================
   15. SCROLL REVEAL
========================================= */

const revealElements = document.querySelectorAll(
    ".message-card, .memory-card"
);


if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    revealObserver.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );


    revealElements.forEach(element => {

        revealObserver.observe(element);

    });

}


console.log("♡ Astha's birthday website is ready!");


/* ==========================================
   ASTHA'S INTERACTIVE CLICK-TO-OPEN LOVE LETTER
========================================== */

(function setupInteractiveLoveLetter() {

    const loveLetter = document.querySelector("#letter .letter-card");

    if (!loveLetter) {
        console.warn("Love letter element was not found.");
        return;
    }

    // Prevent duplicate initialization
    if (loveLetter.dataset.interactiveReady === "true") return;
    loveLetter.dataset.interactiveReady = "true";

    // Create the envelope stage
    const stage = document.createElement("div");
    stage.className = "interactive-letter-stage";

    loveLetter.parentNode.insertBefore(stage, loveLetter);
    stage.appendChild(loveLetter);

    // Create the clickable envelope
    const envelopeButton = document.createElement("button");

    envelopeButton.className = "envelope-trigger";
    envelopeButton.type = "button";
    envelopeButton.setAttribute("aria-label", "Open your love letter");
    envelopeButton.setAttribute("aria-expanded", "false");

    envelopeButton.innerHTML = `
        <span class="envelope-caption">A LITTLE SURPRISE FOR YOU</span>

        <span class="interactive-envelope">

            <span class="envelope-back-layer"></span>

            <span class="envelope-letter-preview">
                <span>For my babbbyyy</span>
                <span class="preview-heart">♡</span>
            </span>

            <span class="envelope-front-layer"></span>

            <span class="envelope-flap-layer"></span>

            <span class="envelope-wax-seal">♥</span>

        </span>

        <span class="envelope-instruction">
            Open your letter, my love ♡
        </span>

        <span class="envelope-small-note">
            Made with all my love, just for you
        </span>
    `;

    stage.insertBefore(envelopeButton, loveLetter);

    // Add a replay button
    const replayButton = document.createElement("button");

    replayButton.className = "letter-replay";
    replayButton.type = "button";
    replayButton.textContent = "♡ Close letter & open again";

    stage.appendChild(replayButton);


    /* ======================================
       ANIMATION STYLES
    ====================================== */

    const style = document.createElement("style");

    style.textContent = `

        /* MAIN STAGE */

        #letter .interactive-letter-stage {
            position: relative;
            width: 100%;
            max-width: 850px;
            margin: 45px auto;
            display: flex;
            flex-direction: column;
            align-items: center;
            perspective: 1400px;
        }

        /* CLICKABLE ENVELOPE */

        #letter .envelope-trigger {
            position: relative;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            width: 100%;
            padding: 20px 15px 30px;
            border: none;
            outline: none;
            background: transparent;
            color: white;
            cursor: pointer;
            font-family: inherit;
            -webkit-tap-highlight-color: transparent;
            transition: opacity .8s ease, transform .8s ease;
        }

        #letter .envelope-caption {
            color: #e9a7be;
            font-size: 10px;
            letter-spacing: 5px;
            margin-bottom: 25px;
        }

        /* ENVELOPE BODY */

        #letter .interactive-envelope {
            position: relative;
            display: block;
            width: min(340px, 78vw);
            height: 220px;
            perspective: 1000px;
            transform-style: preserve-3d;
            animation: envelopeGentleFloat 3s ease-in-out infinite;
            filter: drop-shadow(0 22px 25px rgba(0,0,0,.35));
        }

        @keyframes envelopeGentleFloat {
            0%, 100% {
                transform: translateY(0) rotate(-1deg);
            }

            50% {
                transform: translateY(-12px) rotate(1deg);
            }
        }

        #letter .envelope-back-layer {
            position: absolute;
            inset: 0;
            border-radius: 8px;
            background: linear-gradient(145deg, #ffe9f1, #c78cae);
            box-shadow: 0 15px 35px #0005;
        }

        /* LETTER PEEKING OUT */

        #letter .envelope-letter-preview {
            position: absolute;
            z-index: 2;
            left: 8%;
            bottom: 10px;
            width: 84%;
            height: 85%;
            border-radius: 5px;
            background: linear-gradient(145deg, #fffdf5, #f1dce5);
            color: #a85b7c;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            font-family: "Cormorant Garamond", Georgia, serif;
            font-size: 24px;
            font-style: italic;
            box-shadow: 0 0 15px #0002;
            transition: transform 1.2s cubic-bezier(.2,.8,.2,1);
        }

        #letter .preview-heart {
            color: #d94d87;
            font-size: 29px;
            margin-top: 8px;
        }

        /* ENVELOPE FRONT */

        #letter .envelope-front-layer {
            position: absolute;
            inset: 0;
            z-index: 3;
            background: linear-gradient(145deg, #f6d6e5, #d5a2c1);
            clip-path: polygon(0 0, 50% 57%, 100% 0, 100% 100%, 0 100%);
            border-radius: 7px;
        }

        /* OPENING FLAP */

        #letter .envelope-flap-layer {
            position: absolute;
            inset: 0;
            z-index: 5;
            background: linear-gradient(145deg, #fff0f6, #d8a5c6);
            clip-path: polygon(0 0, 100% 0, 50% 59%);
            transform-origin: top center;
            transform: rotateX(0deg);
            transition: transform 1s cubic-bezier(.2,.7,.3,1);
            backface-visibility: visible;
            filter: drop-shadow(0 4px 4px #75456b44);
        }

        /* WAX SEAL */

        #letter .envelope-wax-seal {
            position: absolute;
            z-index: 7;
            top: 48%;
            left: 50%;
            width: 55px;
            height: 55px;
            display: grid;
            place-items: center;
            transform: translate(-50%, -50%);
            border-radius: 50%;
            border: 3px solid #ffd0e2;
            background: radial-gradient(
                circle at 32% 25%,
                #ffb8d5,
                #df4e8b 60%,
                #962752
            );
            color: #fff4f8;
            font-size: 27px;
            box-shadow: 0 5px 18px #9c285d66;
            transition:
                opacity .35s ease,
                transform .5s cubic-bezier(.2,.8,.3,1.5);
        }

        #letter .envelope-instruction {
            margin-top: 25px;
            color: #f1c0d5;
            font-family: "Cormorant Garamond", Georgia, serif;
            font-size: 27px;
            font-style: italic;
        }

        #letter .envelope-small-note {
            margin-top: 10px;
            color: #a994aa;
            font-size: 10px;
            letter-spacing: 2px;
        }

        /* HOVER EFFECT */

        #letter .envelope-trigger:hover .interactive-envelope {
            filter: drop-shadow(0 20px 35px #e9a7be55);
        }

        #letter .envelope-trigger:hover .envelope-wax-seal {
            transform: translate(-50%, -50%) scale(1.12);
        }

        /* OPENING ANIMATION */

        #letter .interactive-letter-stage.is-opening
        .envelope-flap-layer {
            transform: rotateX(180deg);
        }

        #letter .interactive-letter-stage.is-opening
        .envelope-wax-seal {
            opacity: 0;
            transform: translate(-50%, -50%) scale(2) rotate(35deg);
        }

        #letter .interactive-letter-stage.is-opening
        .envelope-letter-preview {
            transform: translateY(-105px);
        }

        #letter .interactive-letter-stage.is-opening
        .envelope-trigger {
            pointer-events: none;
        }

        /* ENVELOPE FADES AWAY */

        #letter .interactive-letter-stage.letter-open
        .envelope-trigger {
            opacity: 0;
            transform: translateY(-60px) scale(.8);
            pointer-events: none;
        }

        /* ACTUAL LETTER — HIDDEN INITIALLY */

        #letter .interactive-letter-stage:not(.letter-open)
        .letter-card {
            opacity: 0 !important;
            visibility: hidden !important;
            pointer-events: none;
            transform: translateY(100px) scale(.88);
            clip-path: none !important;
            animation: none !important;
        }

        /* FULL LETTER REVEAL */

        #letter .interactive-letter-stage.letter-open
        .letter-card {
            visibility: visible !important;
            pointer-events: auto;
            animation: actualLetterReveal 1.8s
                cubic-bezier(.2,.8,.25,1) .1s both !important;
        }

        @keyframes actualLetterReveal {
            0% {
                opacity: 0;
                transform: translateY(100px) scale(.88) rotateX(-8deg);
                filter: blur(8px);
            }

            60% {
                opacity: 1;
                transform: translateY(-10px) scale(1.015) rotateX(2deg);
                filter: blur(0);
            }

            100% {
                opacity: 1;
                transform: translateY(0) scale(1) rotateX(0);
                filter: blur(0);
            }
        }

        /* REPLAY BUTTON */

        #letter .letter-replay {
            display: none;
            margin: 20px auto 0;
            padding: 12px 24px;
            border: 1px solid #d98cac;
            border-radius: 30px;
            background: rgba(168,91,124,.15);
            color: #e9a7be;
            font-size: 12px;
            cursor: pointer;
            transition: .3s ease;
        }

        #letter .letter-replay:hover {
            background: #a85b7c;
            color: white;
            transform: translateY(-3px);
        }

        #letter .interactive-letter-stage.letter-open
        .letter-replay {
            display: inline-block;
            animation: replayAppear .7s ease 2s both;
        }

        @keyframes replayAppear {
            from {
                opacity: 0;
                transform: translateY(10px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        /* MOBILE */

        @media (max-width: 600px) {

            #letter .interactive-envelope {
                height: 180px;
            }

            #letter .envelope-instruction {
                font-size: 23px;
            }

            #letter .envelope-caption {
                font-size: 8px;
                letter-spacing: 3px;
            }

            #letter .envelope-wax-seal {
                width: 47px;
                height: 47px;
                font-size: 23px;
            }
        }

        /* ACCESSIBILITY */

        @media (prefers-reduced-motion: reduce) {
            #letter .interactive-envelope {
                animation: none;
            }

            #letter .letter-card,
            #letter .envelope-flap-layer,
            #letter .envelope-letter-preview {
                transition-duration: .01ms !important;
            }
        }

    `;

    document.head.appendChild(style);


    /* ======================================
       CLICK TO OPEN
    ====================================== */

    let isOpening = false;

    envelopeButton.addEventListener("click", () => {

        if (isOpening || stage.classList.contains("letter-open")) return;

        isOpening = true;

        envelopeButton.setAttribute("aria-expanded", "true");

        // Stage 1: Break seal and open flap
        stage.classList.add("is-opening");

        // Stage 2: Envelope fades and actual letter appears
        setTimeout(() => {

            stage.classList.add("letter-open");

            loveLetter.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        }, 1250);

        // Stage 3: Allow replay
        setTimeout(() => {
            isOpening = false;
        }, 3200);

    });


    /* ======================================
       REPLAY THE EXPERIENCE
    ====================================== */

    replayButton.addEventListener("click", () => {

        if (isOpening) return;

        isOpening = false;

        stage.classList.remove("letter-open");
        stage.classList.remove("is-opening");

        envelopeButton.setAttribute("aria-expanded", "false");

        // Scroll back to the envelope
        envelopeButton.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });


    console.log("♡ Astha's interactive love letter is ready!");

})();


/* =========================================
   ROMANTIC PHOTO LIGHTBOX FOR ASTHA
========================================= */

(function setupPhotoLightbox() {
    const photoGrid = document.getElementById("photoGrid");

    if (!photoGrid) return;

    // Create lightbox
    const lightbox = document.createElement("div");
    lightbox.className = "romantic-lightbox";

    lightbox.innerHTML = `
        <button class="lightbox-close" aria-label="Close">&times;</button>

        <button class="lightbox-arrow lightbox-prev" aria-label="Previous photo">
            &#10094;
        </button>

        <div class="lightbox-content">
            <div class="lightbox-counter"></div>
            <img class="lightbox-image" src="" alt="Our memory">
            <p class="lightbox-caption">A little memory, a lot of love ♡</p>
        </div>

        <button class="lightbox-arrow lightbox-next" aria-label="Next photo">
            &#10095;
        </button>

        <div class="lightbox-hint">USE ← → TO EXPLORE · ESC TO CLOSE</div>
    `;

    document.body.appendChild(lightbox);

    // Add lightbox styling
    const style = document.createElement("style");

    style.textContent = `
        .romantic-lightbox {
            position: fixed;
            inset: 0;
            z-index: 99999;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 25px;
            padding: 70px 35px 65px;
            background: rgba(5, 4, 13, 0.96);
            backdrop-filter: blur(18px);
            opacity: 0;
            visibility: hidden;
            transition: opacity .35s ease, visibility .35s ease;
        }

        .romantic-lightbox.active {
            opacity: 1;
            visibility: visible;
        }

        .lightbox-content {
            display: flex;
            flex-direction: column;
            align-items: center;
            max-width: 82vw;
            max-height: 82vh;
        }

        .lightbox-image {
            display: block;
            max-width: 100%;
            max-height: 72vh;
            width: auto;
            height: auto;
            object-fit: contain;
            border: 1px solid rgba(233, 167, 190, .65);
            border-radius: 12px;
            box-shadow:
                0 0 25px rgba(233, 167, 190, .22),
                0 0 80px rgba(168, 91, 124, .16);
            animation: lightboxZoom .4s ease;
        }

        @keyframes lightboxZoom {
            from {
                opacity: 0;
                transform: scale(.94);
            }
            to {
                opacity: 1;
                transform: scale(1);
            }
        }

        .lightbox-counter {
            color: #e9a7be;
            font-family: 'DM Sans', sans-serif;
            font-size: 12px;
            letter-spacing: 4px;
            margin-bottom: 16px;
        }

        .lightbox-caption {
            color: #f4dce7;
            font-family: 'Cormorant Garamond', serif;
            font-size: 25px;
            font-style: italic;
            margin-top: 18px;
            text-align: center;
        }

        .lightbox-close {
            position: absolute;
            top: 25px;
            right: 35px;
            width: 45px;
            height: 45px;
            border: 1px solid rgba(233, 167, 190, .5);
            border-radius: 50%;
            background: rgba(233, 167, 190, .08);
            color: #f4dce7;
            font-size: 30px;
            cursor: pointer;
            transition: .3s;
        }

        .lightbox-close:hover {
            background: #e9a7be;
            color: #090611;
            transform: rotate(90deg);
        }

        .lightbox-arrow {
            flex-shrink: 0;
            width: 48px;
            height: 48px;
            border: 1px solid rgba(233, 167, 190, .5);
            border-radius: 50%;
            background: rgba(233, 167, 190, .08);
            color: #f4dce7;
            font-size: 19px;
            cursor: pointer;
            transition: .3s;
        }

        .lightbox-arrow:hover {
            background: #e9a7be;
            color: #090611;
            transform: scale(1.1);
        }

        .lightbox-hint {
            position: absolute;
            bottom: 22px;
            color: #b8a9bd;
            font-family: 'DM Sans', sans-serif;
            font-size: 10px;
            letter-spacing: 3px;
            text-align: center;
        }

        @media (max-width: 600px) {
            .romantic-lightbox {
                gap: 8px;
                padding: 65px 10px;
            }

            .lightbox-content {
                max-width: calc(100vw - 100px);
            }

            .lightbox-image {
                max-height: 65vh;
            }

            .lightbox-arrow {
                width: 36px;
                height: 36px;
                font-size: 14px;
            }

            .lightbox-close {
                top: 15px;
                right: 15px;
            }

            .lightbox-caption {
                font-size: 21px;
            }

            .lightbox-hint {
                font-size: 8px;
                letter-spacing: 1.5px;
            }
        }
    `;

    document.head.appendChild(style);

    const imageElement = lightbox.querySelector(".lightbox-image");
    const counter = lightbox.querySelector(".lightbox-counter");
    const closeBtn = lightbox.querySelector(".lightbox-close");
    const prevBtn = lightbox.querySelector(".lightbox-prev");
    const nextBtn = lightbox.querySelector(".lightbox-next");

    let photos = [];
    let currentIndex = 0;
    const photoCaptions = [
    "One of my favourite memories with my favourite person. ❤️",
    "Some smiles are worth keeping forever.",
    "My favourite place is right beside you. ♡",
    "A face I could never get tired of seeing.",
    "Too beautiful for just one photograph. ✨",
    "Every little detail makes you special.",
    "A little moment, a lifetime of memories.",
    "That smile will always be my weakness. 💗",
    "Beautiful moments look even better with you.",
    "My favourite girl, in her own little world.",
    "If happiness had a face, it would look like you.",
    "Every picture reminds me how lucky I am.",
    "The prettiest part of every memory is you.",
    "I wish I could pause moments like these.",
    "One picture, a thousand feelings.",
    "You make ordinary days feel magical.",
    "My forever favourite view. ♡",
    "And I'd choose you in every lifetime."
];

    function refreshPhotos() {
        photos = Array.from(photoGrid.querySelectorAll("img"))
            .filter(img => img.getAttribute("src") || img.currentSrc);
    }

    function showPhoto(index) {
        refreshPhotos();

        if (!photos.length) return;

        currentIndex = (index + photos.length) % photos.length;

        const selectedPhoto = photos[currentIndex];

        imageElement.src = selectedPhoto.currentSrc || selectedPhoto.src;
        imageElement.alt = selectedPhoto.alt || "Our memory";
        counter.textContent =
            `MEMORY ${currentIndex + 1} OF ${photos.length}`;
            lightbox.querySelector(".lightbox-caption").textContent =
    photoCaptions[currentIndex] || "A little memory, a lot of love ♡";

        imageElement.style.animation = "none";
        void imageElement.offsetWidth;
        imageElement.style.animation = "lightboxZoom .4s ease";
    }

    function openLightbox(index) {
        showPhoto(index);
        lightbox.classList.add("active");
        document.body.style.overflow = "hidden";
    }

    function closeLightbox() {
        lightbox.classList.remove("active");
        document.body.style.overflow = "";
    }

    function nextPhoto() {
        showPhoto(currentIndex + 1);
    }

    function previousPhoto() {
        showPhoto(currentIndex - 1);
    }

    // Open when a gallery photo is clicked
    photoGrid.addEventListener("click", function(event) {
        const clickedImage = event.target.closest("img");

        if (!clickedImage || !photoGrid.contains(clickedImage)) return;

        refreshPhotos();

        const index = photos.indexOf(clickedImage);

        if (index !== -1) {
            openLightbox(index);
        }
    });

    closeBtn.addEventListener("click", closeLightbox);
    nextBtn.addEventListener("click", nextPhoto);
    prevBtn.addEventListener("click", previousPhoto);

    // Close by clicking the dark background
    lightbox.addEventListener("click", function(event) {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });

    // Keyboard controls
    document.addEventListener("keydown", function(event) {
        if (!lightbox.classList.contains("active")) return;

        if (event.key === "Escape") closeLightbox();
        if (event.key === "ArrowRight") nextPhoto();
        if (event.key === "ArrowLeft") previousPhoto();
    });

    // Swipe support for phones
    let touchStartX = 0;

    lightbox.addEventListener("touchstart", function(event) {
        touchStartX = event.changedTouches[0].screenX;
    }, { passive: true });

    lightbox.addEventListener("touchend", function(event) {
        const touchEndX = event.changedTouches[0].screenX;
        const difference = touchEndX - touchStartX;

        if (Math.abs(difference) < 50) return;

        if (difference < 0) {
            nextPhoto();
        } else {
            previousPhoto();
        }
    }, { passive: true });

    console.log("Astha's romantic photo gallery is ready ❤️");
})();

/* =========================================
   14. A SECRET MESSAGE FOR ASTHA ❤️
========================================= */

(function setupSecretMessage() {

    const secretStyles = document.createElement("style");

    secretStyles.textContent = `
        .secret-heart-button {
            position: fixed;
            bottom: 25px;
            left: 25px;
            z-index: 9990;
            width: 55px;
            height: 55px;
            border-radius: 50%;
            border: 1px solid rgba(233,167,190,.6);
            background: rgba(35,20,40,.9);
            color: #ff9fc7;
            font-size: 27px;
            cursor: pointer;
            box-shadow: 0 0 20px rgba(233,167,190,.3);
            animation: secretHeartPulse 2s infinite;
            transition: .3s ease;
        }

        .secret-heart-button:hover {
            transform: scale(1.15);
            box-shadow: 0 0 30px rgba(233,167,190,.7);
        }

        @keyframes secretHeartPulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.08); }
        }

        .secret-message-overlay {
            position: fixed;
            inset: 0;
            z-index: 1000000;
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 20px;
            background: rgba(5,4,14,.88);
            backdrop-filter: blur(12px);
            opacity: 0;
            visibility: hidden;
            transition: .5s ease;
        }

        .secret-message-overlay.active {
            opacity: 1;
            visibility: visible;
        }

        .secret-message-card {
            position: relative;
            width: min(500px, 100%);
            padding: 45px 30px;
            text-align: center;
            border: 1px solid rgba(233,167,190,.35);
            border-radius: 20px;
            background: linear-gradient(145deg,#211629,#100d1c);
            box-shadow: 0 0 60px rgba(233,167,190,.15);
            transform: translateY(25px) scale(.95);
            transition: .5s ease;
        }

        .secret-message-overlay.active .secret-message-card {
            transform: translateY(0) scale(1);
        }

        .secret-message-heart {
            font-size: 48px;
            color: #f3a2c3;
            margin-bottom: 18px;
            animation: secretHeartPulse 1.5s infinite;
        }

        .secret-message-card h2 {
            color: #f3b1cb;
            font-family: Georgia, serif;
            font-size: clamp(27px,5vw,36px);
            font-weight: normal;
            margin-bottom: 22px;
        }

        .secret-message-card p {
            color: #e8dce9;
            font-size: 15px;
            line-height: 2;
            margin-bottom: 18px;
        }

        .secret-message-signature {
            color: #f3a2c3;
            font-family: Georgia,serif;
            font-size: 23px;
            font-style: italic;
            margin-top: 28px;
        }

        .secret-message-close {
            margin-top: 28px;
            padding: 12px 28px;
            border: 1px solid #e9a7be;
            border-radius: 30px;
            background: transparent;
            color: #f5c5d8;
            cursor: pointer;
            transition: .3s;
        }

        .secret-message-close:hover {
            background: #e9a7be;
            color: #160e1b;
        }

        @media(max-width:600px) {
            .secret-heart-button {
                width: 48px;
                height: 48px;
                bottom: 18px;
                left: 15px;
            }

            .secret-message-card {
                padding: 38px 22px;
            }
        }
    `;

/* MOBILE SECRET MESSAGE FIX */

secretStyles.textContent += `
    .secret-message-overlay {
        box-sizing: border-box !important;
        padding-top: max(12px, env(safe-area-inset-top)) !important;
        padding-bottom: max(12px, env(safe-area-inset-bottom)) !important;
        overflow-y: auto !important;
        align-items: center !important;
    }

    .secret-message-card {
        box-sizing: border-box !important;
        width: min(500px, 100%) !important;
        max-height: calc(100vh - 40px) !important;
        max-height: calc(100dvh - 40px) !important;
        overflow-y: auto !important;
        overscroll-behavior: contain;
        padding: 25px 22px !important;
        margin: auto !important;
    }

    .secret-message-close {
        position: sticky !important;
        bottom: 0 !important;
        z-index: 2 !important;
        background: #211629 !important;
        box-shadow: 0 0 15px #211629;
        margin-top: 18px !important;
        margin-bottom: 0 !important;
    }

    .secret-message-card p {
        line-height: 1.7 !important;
        margin-bottom: 12px !important;
    }

    .secret-message-heart {
        font-size: 38px !important;
        margin-bottom: 10px !important;
    }

    @media (max-width: 600px) {
        .secret-message-card {
            padding: 22px 18px !important;
            max-height: calc(100dvh - 30px) !important;
        }

        .secret-message-card h2 {
            font-size: 27px !important;
            margin-bottom: 15px !important;
        }

        .secret-message-card p {
            font-size: 14px !important;
            line-height: 1.6 !important;
        }

        .secret-message-signature {
            font-size: 21px !important;
            margin-top: 16px !important;
        }

        .secret-message-close {
            width: 100%;
            padding: 12px 14px !important;
        }
    }
`;


    document.head.appendChild(secretStyles);

    // Create the secret heart button
    const secretButton = document.createElement("button");

    secretButton.className = "secret-heart-button";
    secretButton.innerHTML = "♡";
    secretButton.setAttribute("aria-label", "Open a secret message");
    secretButton.title = "A little secret for you ❤️";

    document.body.appendChild(secretButton);

    // Create the secret letter
    const overlay = document.createElement("div");

    overlay.className = "secret-message-overlay";

    overlay.innerHTML = `
        <div class="secret-message-card">

            <div class="secret-message-heart">♥</div>

            <h2>Just Between Us...</h2>

            <p>
                Babbyy, there's something I want you to know.
                You are one of the most beautiful parts of my life.
            </p>

            <p>
                No website, no gift and no words could ever
                completely explain how special you are to me.
                But I hope this little surprise reminds you
                that you are loved, appreciated and cherished.
            </p>

            <p>
               Mujhe nhi pata tha me kisi ko iss chaahat, itni siddhat se pyaar karunga, but now i completely paagal in your loveee and im proud of me that i choose you in my life, i'll choose youu in every lifetimee. i loveeeeeeeeee youuuuuuuu sooooooo muchhhhhh myyyyy babbyyyyy 
            </p>

            <div class="secret-message-signature">
                Forever yours,<br>
                Yagnesh ♡
            </div>

            <button class="secret-message-close">
                Keep Smiling, My Love ♡
            </button>

        </div>
    `;

    document.body.appendChild(overlay);

    const closeButton = overlay.querySelector(
        ".secret-message-close"
    );

    function openSecretMessage() {
        overlay.classList.add("active");
        document.body.style.overflow = "hidden";
    }

    function closeSecretMessage() {
        overlay.classList.remove("active");
        document.body.style.overflow = "";
    }

    secretButton.addEventListener("click", openSecretMessage);

    closeButton.addEventListener("click", closeSecretMessage);

    overlay.addEventListener("click", function(event) {
        if (event.target === overlay) {
            closeSecretMessage();
        }
    });

    document.addEventListener("keydown", function(event) {
        if (
            event.key === "Escape" &&
            overlay.classList.contains("active")
        ) {
            closeSecretMessage();
        }
    });

    console.log("Astha's secret love message is ready ❤️");

})();
