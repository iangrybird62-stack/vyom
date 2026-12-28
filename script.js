const flowersContainer = document.getElementById("flowers");
const butterfliesContainer = document.getElementById("butterflies");
const starsContainer = document.getElementById("stars");
const particlesContainer = document.getElementById("particles");
const message = document.getElementById("magicMessage");
const bloomButton = document.getElementById("bloomButton");

const flowerColors = [
    { petal: "#ff65a3", light: "#ffd2e5", glow: "#ff70b5" },
    { petal: "#e98bff", light: "#f9d5ff", glow: "#d878ff" },
    { petal: "#ff8fbd", light: "#ffe0ed", glow: "#ff82b9" },
    { petal: "#f5a0df", light: "#ffe2f7", glow: "#f18bdc" },
    { petal: "#ffb5d5", light: "#fff0f7", glow: "#ff9fca" }
];

const flowerPositions = [
    { x: 8, height: 170, delay: 0 },
    { x: 20, height: 220, delay: 0.4 },
    { x: 33, height: 165, delay: 0.8 },
    { x: 46, height: 255, delay: 1.2 },
    { x: 60, height: 190, delay: 1.6 },
    { x: 73, height: 230, delay: 2 },
    { x: 86, height: 175, delay: 2.4 },
    { x: 96, height: 205, delay: 2.8 }
];

// Create twinkling stars
function createStars() {
    starsContainer.innerHTML = "";

    for (let i = 0; i < 100; i++) {
        const star = document.createElement("div");
        star.className = "star";

        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 65 + "%";
        star.style.animationDelay = Math.random() * 3 + "s";
        star.style.animationDuration = (1 + Math.random() * 3) + "s";

        starsContainer.appendChild(star);
    }
}

// Create one flower
function createFlower(position, index) {
    const flower = document.createElement("div");
    flower.className = "flower";

    flower.style.left = position.x + "%";
    flower.style.animationDelay = position.delay + "s";

    const stemHeight = position.height;

    const stem = document.createElement("div");
    stem.className = "stem";
    stem.style.setProperty("--stem-height", stemHeight + "px");
    stem.style.animationDelay = position.delay + "s";

    const leftLeaf = document.createElement("div");
    leftLeaf.className = "leaf left";

    const rightLeaf = document.createElement("div");
    rightLeaf.className = "leaf right";

    const head = document.createElement("div");
    head.className = "flower-head";

    const color = flowerColors[index % flowerColors.length];

    head.style.setProperty("--petal", color.petal);
    head.style.setProperty("--light", color.light);
    head.style.setProperty("--glow", color.glow);

    // Eight flower petals
    for (let i = 0; i < 8; i++) {
        const petal = document.createElement("div");
        petal.className = "petal";

        petal.style.setProperty("--angle", (i * 45) + "deg");
        petal.style.setProperty("--delay",
            (position.delay + 0.5 + i * 0.12) + "s");

        petal.style.setProperty("--petal", color.petal);
        petal.style.setProperty("--light", color.light);
        petal.style.setProperty("--glow", color.glow);

        head.appendChild(petal);
    }

    const center = document.createElement("div");
    center.className = "flower-center";

    center.style.animationDelay = (position.delay + 1.7) + "s";

    head.appendChild(center);

    flower.appendChild(stem);
    flower.appendChild(leftLeaf);
    flower.appendChild(rightLeaf);
    flower.appendChild(head);

    return flower;
}

// Grow all flowers
function bloomGarden() {
    flowersContainer.innerHTML = "";
    butterfliesContainer.innerHTML = "";
    particlesContainer.innerHTML = "";

    flowerPositions.forEach((position, index) => {
        const flower = createFlower(position, index);
        flowersContainer.appendChild(flower);
    });

    message.textContent = "Magic is blooming all around us... 🌸";

    setTimeout(() => {
        message.textContent = "A beautiful garden full of dreams! 💗";
    }, 5500);

    createButterflies();
}

// Create flying butterflies
function createButterflies() {
    const butterflyTypes = ["🦋", "🦋", "🦋", "🦋", "🦋"];

    butterflyTypes.forEach((type, index) => {
        const butterfly = document.createElement("div");

        butterfly.className = "butterfly";
        butterfly.textContent = type;

        butterfly.style.left = (8 + index * 18) + "%";
        butterfly.style.top = (35 + Math.random() * 30) + "%";

        butterfly.style.setProperty(
            "--move-x",
            (Math.random() * 150 - 75) + "px"
        );

        butterfly.style.setProperty(
            "--move-x2",
            (Math.random() * 200 - 100) + "px"
        );

        butterfly.style.setProperty(
            "--duration",
            (5 + Math.random() * 5) + "s"
        );

        butterfly.style.setProperty(
            "--delay",
            (3 + index * 0.8) + "s"
        );

        butterfliesContainer.appendChild(butterfly);
    });
}

// Floating magical particles
function createParticle() {
    const particle = document.createElement("div");

    const symbols = ["✨", "💗", "✦", "🌸", "⋆"];

    particle.className = "particle";
    particle.textContent = symbols[
        Math.floor(Math.random() * symbols.length)
    ];

    particle.style.left = Math.random() * 100 + "vw";

    particle.style.setProperty(
        "--duration",
        (5 + Math.random() * 6) + "s"
    );

    particle.style.setProperty(
        "--drift",
        (Math.random() * 150 - 75) + "px"
    );

    particlesContainer.appendChild(particle);

    setTimeout(() => {
        particle.remove();
    }, 12000);
}

// Automatically create particles
setInterval(createParticle, 450);

// Bloom again button
bloomButton.addEventListener("click", () => {
    bloomGarden();
});

// Start the magical garden
createStars();

setTimeout(() => {
    bloomGarden();
}, 800);