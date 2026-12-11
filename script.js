
const playButton = document.getElementById("playMusic");
const reflectionMusic = document.getElementById("reflectionMusic");

if (playButton && reflectionMusic) {
    playButton.addEventListener("click", async function () {
        try {
            await reflectionMusic.play();
            playButton.textContent = "Now Playing ♫";
        } catch (error) {
            console.log("Unable to play audio:", error);
        }
    });
}



/* ==========================================
   HARITH PORTFOLIO — MULTI PAGE TRANSITIONS
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    // Transition assigned to each destination page
    const pageTransitions = {
        "index.html": "mosaic",
        "biodata.html": "vertical",
        "skills.html": "diagonal",
        "experience.html": "horizontal",
        "education.html": "squares",
        "family.html": "circle",
        "gallery.html": "pixel",
        "contact.html": "light"
    };

    const transitionDurations = {
        mosaic: 1350,
        vertical: 1000,
        diagonal: 1050,
        horizontal: 1000,
        squares: 1100,
        circle: 1050,
        pixel: 1250,
        light: 1050
    };

    // Identify current page
    function getPageName(url) {
        const path = new URL(url, window.location.href).pathname;
        return path.split("/").pop().toLowerCase() || "index.html";
    }

    // Select transition based on destination
    function getTransition(pageName) {
        return pageTransitions[pageName] || "mosaic";
    }

    // Create transition overlay
    function createOverlay(type) {

        const overlay = document.createElement("div");

        overlay.className =
            "page-transition-overlay transition-" + type;

        let tileCount = 0;

        if (type === "mosaic") {
            tileCount = 48;
        }

        if (type === "squares") {
            tileCount = 35;
        }

        if (type === "pixel") {
            tileCount = 70;
        }

        // Create tiles for grid transitions
        for (let i = 0; i < tileCount; i++) {

            const tile = document.createElement("div");
            tile.className = "transition-tile";

            overlay.appendChild(tile);
        }

        // Random order for mosaic and pixel
        if (type === "mosaic" || type === "pixel") {

            const tiles = Array.from(overlay.children);

            tiles.sort(() => Math.random() - 0.5);

            tiles.forEach(function (tile, index) {

                const delay = type === "mosaic"
                    ? index * 0.012
                    : index * 0.008;

                tile.style.setProperty(
                    "--tile-delay",
                    delay + "s"
                );

            });
        }

        // Centre-out order for expanding squares
        if (type === "squares") {

            const tiles = Array.from(overlay.children);

            tiles.forEach(function (tile, index) {

                const columns = 7;
                const row = Math.floor(index / columns);
                const column = index % columns;

                const centerX = 3;
                const centerY = 2;

                const distance = Math.sqrt(
                    Math.pow(column - centerX, 2) +
                    Math.pow(row - centerY, 2)
                );

                const delay = distance * 0.045;

                tile.style.setProperty(
                    "--tile-delay",
                    delay + "s"
                );

            });
        }

        return overlay;
    }

    // Reveal animation when a page first loads
    function revealCurrentPage() {

        const currentPage = getPageName(window.location.href);
        const type = getTransition(currentPage);

        const overlay = createOverlay(type);

        document.body.appendChild(overlay);

        requestAnimationFrame(function () {

            requestAnimationFrame(function () {

                overlay.classList.add("is-revealing");

            });

        });

        setTimeout(function () {

            overlay.remove();

        }, 1700);
    }

    revealCurrentPage();

    // Navigate with the transition assigned to the next page
    document.addEventListener("click", function (event) {

        const link = event.target.closest("a[href]");

        if (!link) return;

        const href = link.getAttribute("href");

        if (
            !href ||
            href.startsWith("#") ||
            href.startsWith("mailto:") ||
            href.startsWith("tel:") ||
            link.hasAttribute("download") ||
            link.target === "_blank"
        ) {
            return;
        }

        if (
            event.ctrlKey ||
            event.shiftKey ||
            event.altKey ||
            event.metaKey ||
            event.button !== 0
        ) {
            return;
        }

        const destination = new URL(
            href,
            window.location.href
        );

        // Only animate links within this website
        if (destination.origin !== window.location.origin) {
            return;
        }

        // Ignore same-page links
        if (
            destination.pathname === window.location.pathname &&
            destination.search === window.location.search
        ) {
            return;
        }

        event.preventDefault();

        // Prevent repeated clicks
        if (document.body.classList.contains("transition-running")) {
            return;
        }

        document.body.classList.add("transition-running");

        const destinationPage = getPageName(destination.href);
        const type = getTransition(destinationPage);

        const overlay = createOverlay(type);

        document.body.appendChild(overlay);

        // Start the selected page transition
        requestAnimationFrame(function () {

            requestAnimationFrame(function () {

                overlay.classList.add("is-covering");

            });

        });

        const duration = transitionDurations[type];

        setTimeout(function () {

            window.location.href = destination.href;

        }, duration);

    });

});

/* ==============================
   LIVE DIGITAL CLOCK
================================= */

function updateDigitalClock() {

    const clock = document.getElementById("digital-clock");
    const date = document.getElementById("digital-date");

    if (!clock || !date) return;

    const now = new Date();

    const time = now.toLocaleTimeString("en-GB", {
        timeZone: "Asia/Kuala_Lumpur",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
    });

    const currentDate = now.toLocaleDateString("en-MY", {
        timeZone: "Asia/Kuala_Lumpur",
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    clock.textContent = time;
    date.textContent = currentDate;
}

updateDigitalClock();

setInterval(updateDigitalClock, 1000);

/* =================================
   GLOBAL MUSIC PLAYER
   UNTITLED, 2014 - G-DRAGON
================================= */

document.addEventListener("DOMContentLoaded", function () {

    const audio = document.getElementById("global-audio");
    const toggle = document.getElementById("music-toggle");
    const musicIcon = document.getElementById("music-icon");
    const seek = document.getElementById("music-seek");
    const currentTimeDisplay = document.getElementById("music-current");
    const durationDisplay = document.getElementById("music-duration");

    if (!audio || !toggle || !musicIcon || !seek) return;

    const STORAGE_TIME = "portfolioMusicTime";
    const STORAGE_PLAYING = "portfolioMusicPlaying";

    let isSeeking = false;

    function formatTime(seconds) {
        if (!Number.isFinite(seconds)) return "0:00";

        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = Math.floor(seconds % 60);

        return minutes + ":" + String(remainingSeconds).padStart(2, "0");
    }

    function updateButton() {
        if (audio.paused) {
            musicIcon.textContent = "▶";
            toggle.setAttribute("aria-label", "Play music");
        } else {
            musicIcon.textContent = "Ⅱ";
            toggle.setAttribute("aria-label", "Pause music");
        }
    }

    function saveMusicState() {
        if (!audio.paused) {
            sessionStorage.setItem(STORAGE_PLAYING, "true");
        }

        sessionStorage.setItem(
            STORAGE_TIME,
            String(audio.currentTime || 0)
        );
    }

    // Restore music position after changing pages
    audio.addEventListener("loadedmetadata", function () {

        const savedTime = Number(
            sessionStorage.getItem(STORAGE_TIME) || 0
        );

        if (
            Number.isFinite(savedTime) &&
            savedTime >= 0 &&
            savedTime < audio.duration
        ) {
            audio.currentTime = savedTime;
        }

        durationDisplay.textContent = formatTime(audio.duration);

        const shouldPlay =
            sessionStorage.getItem(STORAGE_PLAYING) === "true";

        if (shouldPlay) {
            audio.play().catch(function () {
                musicIcon.textContent = "▶";
                toggle.setAttribute("aria-label", "Play music");
            });
        }
    });

    // Play and pause
    toggle.addEventListener("click", function () {

        if (audio.paused) {

            audio.play().then(function () {
                sessionStorage.setItem(STORAGE_PLAYING, "true");
                updateButton();
            }).catch(function (error) {
                console.log("Music playback was blocked:", error);
            });

        } else {

            audio.pause();
            sessionStorage.setItem(STORAGE_PLAYING, "false");
            saveMusicState();
        }
    });

    // Update player interface
    audio.addEventListener("timeupdate", function () {

        if (!isSeeking && Number.isFinite(audio.duration)) {
            seek.value = (audio.currentTime / audio.duration) * 100;
        }

        currentTimeDisplay.textContent =
            formatTime(audio.currentTime);

        saveMusicState();
    });

    audio.addEventListener("play", updateButton);
    audio.addEventListener("pause", updateButton);

    // Seek music
    seek.addEventListener("input", function () {
        isSeeking = true;

        if (Number.isFinite(audio.duration)) {
            const newTime = (seek.value / 100) * audio.duration;
            currentTimeDisplay.textContent = formatTime(newTime);
        }
    });

    seek.addEventListener("change", function () {

        if (Number.isFinite(audio.duration)) {
            audio.currentTime =
                (seek.value / 100) * audio.duration;
        }

        isSeeking = false;
        saveMusicState();
    });

    // Save playback position before leaving page
    window.addEventListener("pagehide", saveMusicState);

    updateButton();

});

/* =====================================
   PREMIUM MUSIC PLAYER INTERACTIONS
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const player = document.getElementById("global-music-player");
    const audio = document.getElementById("global-audio");
    const minimizeButton = document.getElementById("music-minimize");

    if (!player || !audio || !minimizeButton) return;

    // MINIMIZE / EXPAND PLAYER

    minimizeButton.addEventListener("click", function () {

        player.classList.toggle("minimized");

        if (player.classList.contains("minimized")) {
            minimizeButton.textContent = "+";
            minimizeButton.setAttribute("aria-label", "Expand player");
        } else {
            minimizeButton.textContent = "−";
            minimizeButton.setAttribute("aria-label", "Minimize player");
        }

    });

    // PLAYING ANIMATION

    audio.addEventListener("play", function () {
        player.classList.add("is-playing");
    });

    audio.addEventListener("pause", function () {
        player.classList.remove("is-playing");
    });

    audio.addEventListener("ended", function () {
        player.classList.remove("is-playing");
    });

    // RESTORE ANIMATION STATE

    if (!audio.paused) {
        player.classList.add("is-playing");
    }

});

/* ==========================================
   AMBIENT BACKGROUND ANIMATION
   TWINKLING STARS + FLOATING PARTICLES
========================================== */

(function () {

    // Prevent duplicate animation
    if (document.getElementById("ambient-background")) {
        return;
    }

    // Respect reduced motion settings
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    // Create canvas
    const canvas = document.createElement("canvas");
    canvas.id = "ambient-background";

    document.body.prepend(canvas);

    const ctx = canvas.getContext("2d");

    let width;
    let height;
    let stars = [];
    let particles = [];
    let animationId = null;

    // Set canvas size
    function resizeCanvas() {

        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        width = window.innerWidth;
        height = window.innerHeight;

        canvas.width = width * dpr;
        canvas.height = height * dpr;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        createStars();
        createParticles();

    }

    // Create twinkling stars
    function createStars() {

        stars = [];

        const totalStars = Math.min(
            Math.floor((width * height) / 6500),
            180
        );

        for (let i = 0; i < totalStars; i++) {

            stars.push({

                x: Math.random() * width,
                y: Math.random() * height,

                size: Math.random() * 1.5 + 0.5,

                opacity: Math.random() * 0.6 + 0.2,

                speed: Math.random() * 0.025 + 0.008,

                phase: Math.random() * Math.PI * 2

            });

        }
    }

    // Create floating particles
    function createParticles() {

        particles = [];

        const totalParticles = Math.min(
            Math.floor((width * height) / 14000),
            100
        );

        for (let i = 0; i < totalParticles; i++) {

            particles.push({

                x: Math.random() * width,
                y: Math.random() * height,

                size: Math.random() * 2 + 0.7,

                speedY: Math.random() * 0.35 + 0.12,

                speedX: (Math.random() - 0.5) * 0.25,

                opacity: Math.random() * 0.35 + 0.15

            });

        }
    }

    // Draw stars
    function drawStars() {

        stars.forEach(star => {

            star.phase += star.speed;

            const twinkle = (Math.sin(star.phase) + 1) / 2;

            const opacity = star.opacity * (0.35 + twinkle * 0.65);

            ctx.beginPath();

            ctx.arc(
                star.x,
                star.y,
                star.size,
                0,
                Math.PI * 2
            );

            ctx.fillStyle = `rgba(220, 230, 255, ${opacity})`;

            ctx.shadowBlur = 8;
            ctx.shadowColor = "rgba(180, 205, 255, 0.7)";

            ctx.fill();

        });

        ctx.shadowBlur = 0;
    }

    // Draw floating particles
    function drawParticles() {

        particles.forEach(particle => {

            particle.y -= particle.speedY;
            particle.x += particle.speedX;

            // Reset when leaving screen
            if (particle.y < -10) {

                particle.y = height + 10;
                particle.x = Math.random() * width;

            }

            if (particle.x < -10) {
                particle.x = width + 10;
            }

            if (particle.x > width + 10) {
                particle.x = -10;
            }

            ctx.beginPath();

            ctx.arc(
                particle.x,
                particle.y,
                particle.size,
                0,
                Math.PI * 2
            );

            ctx.fillStyle = `rgba(150, 190, 255, ${particle.opacity})`;

            ctx.shadowBlur = 12;
            ctx.shadowColor = "rgba(120, 170, 255, 0.65)";

            ctx.fill();

        });

        ctx.shadowBlur = 0;
    }

    // Animation frame
    function animate() {

        if (document.hidden) {
            animationId = null;
            return;
        }

        ctx.clearRect(0, 0, width, height);

        drawStars();
        drawParticles();

        animationId = requestAnimationFrame(animate);

    }

    // Start animation
    function startAnimation() {

        if (animationId !== null || document.hidden) {
            return;
        }

        animate();

    }

    // Stop animation when tab is hidden
    document.addEventListener("visibilitychange", function () {

        if (document.hidden) {

            if (animationId !== null) {

                cancelAnimationFrame(animationId);
                animationId = null;

            }

        } else {

            startAnimation();

        }

    });

    // Resize screen
    window.addEventListener("resize", resizeCanvas);

    // Initialise
    resizeCanvas();
    startAnimation();

})();

/* =================================
   FAVOURITE SONGS MUSIC PLAYER
================================= */

const favouriteSongs = [
    {
        title: "IF YOU",
        artist: "BIGBANG",
        audio: "music/if-you.mp3",
        cover: "images/song1.jpg"
    },
    {
        title: "A Man Who Can Be Moved",
        artist: "Artist Name",
        audio: "music/song-two.mp3",
        cover: "images/song2.jpg"
    }
];

const favAudio = document.getElementById("fav-audio");
const favPlay = document.getElementById("fav-play");
const favPrev = document.getElementById("fav-prev");
const favNext = document.getElementById("fav-next");
const favTitle = document.getElementById("fav-title");
const favArtist = document.getElementById("fav-artist");
const favCover = document.getElementById("fav-cover");
const favSeek = document.getElementById("fav-seek");
const favCurrent = document.getElementById("fav-current");
const favDuration = document.getElementById("fav-duration");
const favTracks = document.querySelectorAll(".spotify-track");

let currentFavSong = 0;

function formatFavTime(seconds) {
    if (!Number.isFinite(seconds)) return "0:00";

    const minutes = Math.floor(seconds / 60);
    const remaining = Math.floor(seconds % 60);

    return `${minutes}:${String(remaining).padStart(2, "0")}`;
}

function loadFavSong(index) {
    currentFavSong = index;

    const song = favouriteSongs[index];

    favTitle.textContent = song.title;
    favArtist.textContent = song.artist;
    favCover.src = song.cover;
    favAudio.src = song.audio;

    favSeek.value = 0;
    favCurrent.textContent = "0:00";
    favDuration.textContent = "0:00";
    favPlay.textContent = "▶";

    favTracks.forEach((track, i) => {
        track.classList.toggle("active", i === index);
    });
}

function playFavSong() {
    favAudio.play()
        .then(() => {
            favPlay.textContent = "Ⅱ";
        })
        .catch(() => {
            alert("Unable to play this song. Please check your audio file.");
        });
}

favPlay.addEventListener("click", () => {
    if (favAudio.paused) {
        playFavSong();
    } else {
        favAudio.pause();
        favPlay.textContent = "▶";
    }
});

favNext.addEventListener("click", () => {
    const nextIndex = (currentFavSong + 1) % favouriteSongs.length;
    loadFavSong(nextIndex);
    playFavSong();
});

favPrev.addEventListener("click", () => {
    const previousIndex =
        (currentFavSong - 1 + favouriteSongs.length) % favouriteSongs.length;

    loadFavSong(previousIndex);
    playFavSong();
});

favTracks.forEach((track) => {
    track.addEventListener("click", () => {
        const index = Number(track.dataset.track);
        loadFavSong(index);
        playFavSong();
    });
});

favAudio.addEventListener("loadedmetadata", () => {
    favDuration.textContent = formatFavTime(favAudio.duration);
});

favAudio.addEventListener("timeupdate", () => {
    if (Number.isFinite(favAudio.duration) && favAudio.duration > 0) {
        favSeek.value =
            (favAudio.currentTime / favAudio.duration) * 100;
    }

    favCurrent.textContent = formatFavTime(favAudio.currentTime);
});

favSeek.addEventListener("input", () => {
    if (Number.isFinite(favAudio.duration)) {
        favAudio.currentTime =
            (favSeek.value / 100) * favAudio.duration;
    }
});

favAudio.addEventListener("ended", () => {
    const nextIndex = (currentFavSong + 1) % favouriteSongs.length;
    loadFavSong(nextIndex);
    playFavSong();
});

favAudio.addEventListener("pause", () => {
    favPlay.textContent = "▶";
});

favAudio.addEventListener("play", () => {
    favPlay.textContent = "Ⅱ";
});

/* Load first song */
if (favAudio && favPlay) {
    loadFavSong(0);
}


