

// MOBILE MENU

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("show");
  });
});


// SECRET ROOM PASSWORD

const SECRET_PASSWORD = "Jaan";

const passwordForm = document.getElementById("passwordForm");
const secretPassword = document.getElementById("secretPassword");
const passwordMessage = document.getElementById("passwordMessage");
const secretLock = document.getElementById("secretLock");
const secretContent = document.getElementById("secretContent");
const videoGrid = document.getElementById("videoGrid");
const lockAgain = document.getElementById("lockAgain");

const videoFiles = [
  "1.mp4",
  "2.mp4",
  "3.mp4",
  "4.mp4",
  "5.mp4",
  "6.mp4",
  "8.mp4",
  "9.mp4",
  "10.mp4",
  "11.mp4",
  "12.mp4",
  "15.mp4",
  "16.mp4"
];

videoFiles.forEach((file, index) => {

  const card = document.createElement("div");
  card.className = "video-card";

  const video = document.createElement("video");
  video.src = "videos/" + file;
  video.controls = true;
  video.preload = "metadata";
  video.playsInline = true;

  const caption = document.createElement("p");
  caption.textContent = "Our Special Memory " + (index + 1) + " ♡";

  video.addEventListener("play", () => {
    document.querySelectorAll(".video-card video").forEach(other => {
      if (other !== video) {
        other.pause();
      }
    });
  });

  card.appendChild(video);
  card.appendChild(caption);

  videoGrid.appendChild(card);
});

passwordForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (secretPassword.value === SECRET_PASSWORD) {

    secretLock.hidden = true;
    secretContent.hidden = false;
    passwordMessage.textContent = "";

    secretContent.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

  } else {

    passwordMessage.textContent =
      "Oops! Wrong password. Try again, Jaan! 💗";

    secretPassword.value = "";
    secretPassword.focus();

  }
});

lockAgain.addEventListener("click", () => {

  document.querySelectorAll(".video-card video").forEach(video => {
    video.pause();
    video.currentTime = 0;
  });

  secretContent.hidden = true;
  secretLock.hidden = false;
  secretPassword.value = "";

  secretLock.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });

});


// MUSIC PLAYER

const music = document.getElementById("birthdayMusic");
const musicBtn = document.getElementById("musicBtn");

musicBtn.addEventListener("click", async () => {

  if (music.paused) {

    try {
      await music.play();
      musicBtn.textContent = "Ⅱ Pause Music ♡";
    } catch (error) {
      musicBtn.textContent = "Music could not play";
      console.error(error);
    }

  } else {

    music.pause();
    musicBtn.textContent = "▶ Play Music ♡";

  }

});


// SURPRISE GIFT

const giftBtn = document.getElementById("giftBtn");
const giftMessage = document.getElementById("giftMessage");

giftBtn.addEventListener("click", () => {

  giftMessage.hidden = !giftMessage.hidden;

  giftBtn.textContent = giftMessage.hidden
    ? "Open Your Gift ♡"
    : "Close Your Gift ♡";

});


// FLOATING HEARTS

const heartsContainer = document.createElement("div");

heartsContainer.className = "floating-hearts";
document.body.appendChild(heartsContainer);

const heartStyle = document.createElement("style");

heartStyle.textContent = `
.floating-hearts {
  position: fixed;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  z-index: 5;
}

.floating-heart {
  position: absolute;
  bottom: -30px;
  color: #df80a5;
  opacity: .65;
  animation: heartRise linear forwards;
}

@keyframes heartRise {
  to {
    transform: translateY(-110vh) rotate(40deg);
    opacity: 0;
  }
}
`;

document.head.appendChild(heartStyle);

function createHeart() {

  const heart = document.createElement("span");

  heart.className = "floating-heart";
  heart.textContent = Math.random() > 0.5 ? "♡" : "♥";

  heart.style.left = Math.random() * 100 + "%";
  heart.style.fontSize = (12 + Math.random() * 15) + "px";
  heart.style.animationDuration = (6 + Math.random() * 5) + "s";

  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 11000);

}

setInterval(createHeart, 1400);


// SECTION ANIMATIONS

const revealStyle = document.createElement("style");

revealStyle.textContent = `
.reveal-item {
  opacity: 0;
  transform: translateY(25px);
  transition: opacity .8s ease, transform .8s ease;
}

.reveal-visible {
  opacity: 1;
  transform: translateY(0);
}
`;

document.head.appendChild(revealStyle);

const observer = new IntersectionObserver((entries) => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {
      entry.target.classList.add("reveal-visible");
      observer.unobserve(entry.target);
    }

  });

}, {
  threshold: 0.12
});

document.querySelectorAll(
  ".section-heading, .about-layout, .polaroid, .favourite-card, .nickname-card, .secret-box, .letter-paper, .music-card, .surprise-card"
).forEach(element => {

  element.classList.add("reveal-item");
  observer.observe(element);

});
