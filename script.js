const intro = document.getElementById("intro");
const main = document.getElementById("main");
const music = document.getElementById("bg-music");
const typewriter = document.getElementById("typewriter");
const timeline = document.getElementById("timeline");
const hearts = document.querySelector(".hearts");
const introText = document.querySelector('.intro-text');

// Setup music to loop and play at reasonable volume
music.volume = 0.5;
music.loop = true;

/* TYPEWRITER */
const nameText = "Happy New Year, BACHHUUUUU Hope ki 2026 me tu hadd SE ZYADAA KHUSHH RHEE YEAHHHHHH✨";
let i = 0;

function typeName() {
  if (i < nameText.length) {
    typewriter.innerHTML += nameText.charAt(i);
    i++;
    setTimeout(typeName, 80);
  }
}

/* TIMELINE DATA */
const moments = [
  {
    text: "Oyiee Nakchadhi, YE DEKH 💫, HEHEHEHEE KI BACHHIIIII", 
    img: "photos/1.jpeg"
  },
  {
    img: "photos/0.jpeg",
    text: "Somehow, even the simplest moments with you feel magical,Tre se baat kr paana hii bohot h my cutuu Chhotii 🌸"
  },
  {
    img: "photos/2.jpeg",
    text: "You made ordinary days feel extraordinary, kitna bhii sad ho din but mostly tune achhaa kra hii h ise ✨"
  },
  {
    img: "photos/3.jpeg",
    text: "I don’t say this often, but you truly mean a lot to me, So isliye thodaa bohot kr detii hoon tre liye 💖"
  },
  {
    img: "photos/5.jpeg",
    text:"Tre saath bohot kuchh dekha bhii h seekhaa bhii h, aur abhii to kaafii kuchh lena bhii h hehehehe, aise hii sunflower jaisii mast mast rhaa kr aaya smjh gadhii"
  },
  {
    img: "photos/6.jpeg",
    text: "Thank you for being my sunshine on cloudy days, mera mood booster, gadhii suar aur bhi kaafii kuchh, aur please itna kabhii gussa mat hoiyo ki block kr ke chalii hii jaayeeee"
  },

  {
    img: "photos/4.jpeg",
    text: "No matter what the future holds… you’ll always be my Bachhuu, Yours EVAA, hehehehehehehe 💞"  },
  {
    text: "LOVE YOU A LOTTTT, FROM EVAA!!",
    isFinal: true  }
];


let step = 0;

/* INTRO CLICK */
intro.addEventListener("click", () => {
  if (!introText) {
    intro.style.display = "none";
    main.classList.remove("hidden");
    music.play();
    typeName();
    return;
  }

  // Start 720° rotation, then a pop/glow, then reveal main
  introText.classList.add('animate-rotate');

  function onRotateEnd(e) {
    if (e.animationName === 'rotate720') {
      introText.removeEventListener('animationend', onRotateEnd);
      introText.classList.add('animate-pop');

      function onPopEnd(e2) {
        if (e2.animationName === 'pop') {
          introText.removeEventListener('animationend', onPopEnd);
          intro.style.display = 'none';
          main.classList.remove('hidden');
          music.play();
          typeName();
        }
      }

      introText.addEventListener('animationend', onPopEnd);
    }
  }

  introText.addEventListener('animationend', onRotateEnd);
});

/* TIMELINE CLICK / TAP */
document.body.addEventListener("click", () => {
  if (step < moments.length && !main.classList.contains("hidden")) {
    const card = document.createElement("div");
    card.className = "card";
    
    // Add final class if this is the last message
    if (moments[step].isFinal) {
      card.classList.add("card-final");
    }

    if (moments[step].img) {
      const img = document.createElement("img");
      img.src = moments[step].img;
      card.appendChild(img);
    }

    const p = document.createElement("p");
    p.innerText = moments[step].text;
    card.appendChild(p);

    timeline.appendChild(card);
    
    // Apply random animation style
    const animations = ['show', 'show-bounce', 'show-fade', 'show-pulse'];
    const randomAnim = animations[Math.floor(Math.random() * animations.length)];
    
    setTimeout(() => card.classList.add(randomAnim), 100);

    step++;

    if (step === moments.length) {
    setTimeout(() => {
        setInterval(() => {
        launchFirework(
            Math.random() * window.innerWidth,
            Math.random() * window.innerHeight / 2
        );
        }, 800);
    }, 1000);
    }

  }
});

/* HEARTS */
function createHeart() {
  const heart = document.createElement("span");
  heart.innerHTML = "💖";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 18 + 14 + "px";
  heart.style.animationDuration = Math.random() * 3 + 4 + "s";
  hearts.appendChild(heart);
  setTimeout(() => heart.remove(), 7000);
}

setInterval(createHeart, 400);

const fireworks = document.getElementById("fireworks");

function launchFirework(x, y) {
  for (let i = 0; i < 30; i++) {
    const spark = document.createElement("span");
    spark.style.left = x + "px";
    spark.style.top = y + "px";
    spark.style.background = `hsl(${Math.random() * 360},100%,70%)`;

    const angle = Math.random() * 2 * Math.PI;
    const distance = Math.random() * 120 + 40;

    spark.style.setProperty("--x", Math.cos(angle) * distance + "px");
    spark.style.setProperty("--y", Math.sin(angle) * distance + "px");

    fireworks.appendChild(spark);
    setTimeout(() => spark.remove(), 1500);
  }
}
