
/* PAGE CHANGING FUNCTION */

function showPage(pageId) {

    const pages = document.querySelectorAll(".page");

    pages.forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* FALLING FLOWERS */

const flowerContainer = document.getElementById("petals");

const flowers = ["🌸", "🌹", "✨", "🌺", "💮"];

function createPetal() {

    const petal = document.createElement("span");

    petal.className = "petal";

    petal.innerHTML =
        flowers[Math.floor(Math.random() * flowers.length)];

    petal.style.left = Math.random() * 100 + "vw";

    petal.style.fontSize =
        (15 + Math.random() * 20) + "px";

    petal.style.animationDuration =
        (5 + Math.random() * 6) + "s";

    flowerContainer.appendChild(petal);

    setTimeout(() => {
        petal.remove();
    }, 11000);

}

setInterval(createPetal, 450);


/* OPEN SPECIAL LETTER */

function openLetter() {

    const letter = document.getElementById("letter");

    letter.classList.toggle("show");

    if (letter.classList.contains("show")) {

        letter.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }

}


/* CELEBRATION EFFECT */

function celebrate() {

    const emojis = [
        "🎉", "✨", "💖", "🌹",
        "🎊", "💐", "🥳", "👑"
    ];

    for (let i = 0; i < 45; i++) {

        const item = document.createElement("div");

        item.innerHTML =
            emojis[Math.floor(Math.random() * emojis.length)];

        item.style.position = "fixed";

        item.style.left = Math.random() * 100 + "vw";

        item.style.top = "-30px";

        item.style.fontSize =
            (20 + Math.random() * 25) + "px";

        item.style.zIndex = "9999";

        item.style.pointerEvents = "none";

        document.body.appendChild(item);

        const animation = item.animate([

            {
                transform: "translateY(0) rotate(0deg)",
                opacity: 1
            },

            {
                transform:
                    `translateY(${window.innerHeight + 100}px) rotate(500deg)`,
                opacity: 0
            }

        ], {

            duration: 2500 + Math.random() * 2000,

            easing: "ease-out"

        });

        animation.onfinish = () => item.remove();

    }

    alert("Congratulations Farwa & Her Groom! ❤️");

}
