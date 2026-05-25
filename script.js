/** @format */

const startBtn = document.getElementById("startBtn");

const startPage = document.getElementById("startPage");

const dancePage = document.getElementById("dancePage");

const music = document.getElementById("bgMusic");

const couple = document.getElementById("couple");

/* START BUTTON */

startBtn.addEventListener("click", () => {
  startPage.style.display = "none";

  dancePage.style.display = "flex";

  /* PLAY MUSIC */

  music.play();

  /* START AFTER MUSIC REALLY STARTS */

  music.addEventListener(
    "playing",
    () => {
      romanticDance();

      startLyrics();

      setInterval(createHeart, 250);
    },
    { once: true },
  );
});

/* ROMANTIC DANCE */

function romanticDance() {
  gsap.to(couple, {
    duration: 4,

    x: 40,

    rotation: 5,

    scale: 1.03,

    repeat: -1,

    yoyo: true,

    ease: "sine.inOut",
  });

  gsap.to(couple, {
    duration: 3,

    y: -20,

    repeat: -1,

    yoyo: true,

    ease: "power1.inOut",
  });
}

function createHeart() {
  const heart = document.createElement("div");

  heart.classList.add("heart");

  heart.innerHTML = "💖";

  heart.style.left = Math.random() * 100 + "vw";

  heart.style.top = "100vh";

  heart.style.fontSize = Math.random() * 20 + 20 + "px";

  heart.style.animationDuration = Math.random() * 3 + 4 + "s";

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 7000);
}

/* SPOTIFY STYLE LYRICS */

function startLyrics() {
  const lines = document.querySelectorAll(".line");

  const lyricsData = [
    { time: 1.0, line: 0 },
    { time: 9, line: 1 },
    { time: 13, line: 2 },
    { time: 16, line: 3 },
    { time: 20, line: 4 },

    { time: 24, line: 5 },
    { time: 32.0, line: 6 },
    { time: 40.0, line: 7 },
    { time: 47.0, line: 8 },

    { time: 56.0, line: 9 },
    { time: 60.0, line: 10 },
    { time: 71.0, line: 11 },

    { time: 76.0, line: 12 },
    { time: 104.0, line: 13 },
    { time: 108.0, line: 14 },

    { time: 111.0, line: 15 },
    { time: 113.0, line: 16 },

    { time: 117.0, line: 17 },
    { time: 120.0, line: 18 },
    { time: 128.0, line: 19 },

    { time: 136.0, line: 20 },

    { time: 144.0, line: 21 },
    { time: 152.0, line: 22 },
    { time: 160.0, line: 23 },

    { time: 167.0, line: 24 },
    { time: 172.0, line: 25 },
    { time: 177.0, line: 26 },

    { time: 184.0, line: 27 },
    { time: 228.0, line: 28 },
    { time: 236.0, line: 29 },

    { time: 244.0, line: 30 },
    { time: 253.0, line: 31 },

    { time: 260.0, line: 32 },
    { time: 268.0, line: 33 },

    { time: 276.0, line: 34 },
    { time: 280.0, line: 35 },
    { time: 283.0, line: 36 },

    { time: 291.0, line: 37 },
    { time: 301.0, line: 38 },

    { time: 305.0, line: 39 },
    { time: 309.0, line: 40 },

    { time: 313.0, line: 41 },
    { time: 318.0, line: 42 },
  ];

  let currentIndex = -1;

  music.addEventListener("timeupdate", () => {
    console.log(music.currentTime);

    const currentTime = music.currentTime;

    lyricsData.forEach((item, index) => {
      if (currentTime >= item.time && currentIndex !== index) {
        currentIndex = index;

        lines.forEach((line) => {
          line.classList.remove("active");
        });

        lines[item.line].classList.add("active");

        lines[item.line].scrollIntoView({
          behavior: "smooth",

          block: "center",
        });
      }
    });
  });
}

function createFirefly() {
  const firefly = document.createElement("div");

  firefly.className = "firefly";

  firefly.style.left = Math.random() * 100 + "vw";

  firefly.style.animationDuration = Math.random() * 4 + 4 + "s";

  firefly.style.opacity = Math.random();

  firefly.style.width = Math.random() * 5 + 4 + "px";

  firefly.style.height = firefly.style.width;

  document.querySelector(".start-page").appendChild(firefly);

  setTimeout(() => {
    firefly.remove();
  }, 8000);
}

setInterval(createFirefly, 300);
