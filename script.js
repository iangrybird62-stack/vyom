const flowersContainer = document.getElementById("flowers");
const butterfliesContainer = document.getElementById("butterflies");
const birdsContainer = document.getElementById("birds");
const creaturesContainer = document.getElementById("creatures");
const firefliesContainer = document.getElementById("fireflies");
const starsContainer = document.getElementById("stars");
const particlesContainer = document.getElementById("particles");

const message = document.getElementById("magicMessage");
const bloomButton = document.getElementById("bloomButton");

// FLOWER COLORS
const flowerColors = [
    { petal: "#ff65a3", light: "#ffd2e5", glow: "#ff70b5" },
    { petal: "#e98bff", light: "#f9d5ff", glow: "#d878ff" },
    { petal: "#ff8fbd", light: "#ffe0ed", glow: "#ff82b9" },
    { petal: "#f5a0df", light: "#ffe2f7", glow: "#f18bdc" },
    { petal: "#ffb5d5", light: "#fff0f7", glow: "#ff9fca" }
];

// FLOWER POSITIONS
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

// CREATE STARS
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

// CREATE FLOWER
function createFlower(position, index) {
    const flower = document.createElement("div");
    flower.className = "flower";

    flower.style.left = position.x + "%";
    flower.style.animationDelay = position.delay + "s";

    const color = flowerColors[index % flowerColors.length];

    const stem = document.createElement("div");
    stem.className = "stem";
    stem.style.setProperty("--stem-height", position.height + "px");
    stem.style.animationDelay = position.delay + "s";

    const leftLeaf = document.createElement("div");
    leftLeaf.className = "leaf left";

    const rightLeaf = document.createElement("div");
    rightLeaf.className = "leaf right";

    const head = document.createElement("div");
    head.className = "flower-head";

    for (let i = 0; i < 8; i++) {
        const petal = document.createElement("div");

        petal.className = "petal";
        petal.style.setProperty("--angle", i * 45 + "deg");
        petal.style.setProperty(
            "--delay",
            (position.delay + 0.5 + i * 0.12) + "s"
        );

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

// GROW FLOWERS
function bloomFlowers() {
    flowersContainer.innerHTML = "";

    flowerPositions.forEach((position, index) => {
        flowersContainer.appendChild(
            createFlower(position, index)
        );
    });
}

// CREATE BUTTERFLIES
function createButterflies() {
    butterfliesContainer.innerHTML = "";

    for (let i = 0; i < 6; i++) {
        const butterfly = document.createElement("div");

        butterfly.className = "butterfly";
        butterfly.textContent = "🦋";

        butterfly.style.left = (5 + i * 16) + "%";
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
            (3 + i * 0.8) + "s"
        );

        butterfliesContainer.appendChild(butterfly);
    }
}

// CREATE FLYING BIRDS
function createBirds() {
    birdsContainer.innerHTML = "";

    const birdTypes = ["🐦", "🕊️", "🐤", "🐦"];

    birdTypes.forEach((type, index) => {
        const bird = document.createElement("div");

        bird.className = "bird";
        bird.textContent = type;

        bird.style.setProperty(
            "--bird-top",
            (12 + index * 11) + "%"
        );

        bird.style.setProperty(
            "--bird-size",
            (22 + Math.random() * 12) + "px"
        );

        bird.style.setProperty(
            "--bird-speed",
            (12 + Math.random() * 9) + "s"
        );

        bird.style.setProperty(
            "--bird-delay",
            (-index * 3) + "s"
        );

        birdsContainer.appendChild(bird);
    });
}

// CREATE ANIMALS
function createAnimals() {
    creaturesContainer.innerHTML = "";

    const animals = [
        { name: "rabbit", emoji: "🐇", left: "12%" },
        { name: "squirrel", emoji: "🐿️", left: "65%" },
        { name: "hedgehog", emoji: "🦔", left: "40%" }
    ];

    animals.forEach(animal => {
        const creature = document.createElement("div");

        creature.className = "animal " + animal.name;
        creature.textContent = animal.emoji;
        creature.style.left = animal.left;

        creaturesContainer.appendChild(creature);
    });
}

// CREATE FIREFLIES
function createFireflies() {
    firefliesContainer.innerHTML = "";

    for (let i = 0; i < 25; i++) {
        const firefly = document.createElement("div");

        firefly.className = "firefly";

        firefly.style.left = Math.random() * 100 + "%";
        firefly.style.top = (35 + Math.random() * 55) + "%";

        firefly.style.setProperty(
            "--speed",
            (2 + Math.random() * 4) + "s"
        );

        firefly.style.setProperty(
            "--delay",
            Math.random() * 4 + "s"
        );

        firefliesContainer.appendChild(firefly);
    }
}

// FLOATING PARTICLES
function createParticle() {
    const particle = document.createElement("div");

    const symbols = ["✨", "💗", "✦", "🌸", "⋆"];

    particle.className = "particle";
    particle.textContent =
        symbols[Math.floor(Math.random() * symbols.length)];

    particle.style.left = Math.random() * 100 + "vw";

    particle.style.fontSize = (10 + Math.random() * 12) + "px";

    particle.style.setProperty(
        "--duration",
        (5 + Math.random() * 6) + "s"
    );

    particle.style.setProperty(
        "--drift",
        (Math.random() * 150 - 75) + "px"
    );

    particlesContainer.appendChild(particle);

    setTimeout(() => particle.remove(), 12000);
}

// COMPLETE MAGICAL GARDEN
function startGarden() {
    bloomFlowers();
    createButterflies();
    createBirds();
    createAnimals();
    createFireflies();

    message.textContent = "Welcome to our magical garden... 🌸";

    setTimeout(() => {
        message.textContent =
            "Birds are singing and flowers are blooming! 💗";
    }, 5000);
}

// PARTICLES AUTOMATICALLY
setInterval(createParticle, 450);

// BLOOM AGAIN BUTTON
bloomButton.addEventListener("click", () => {
    startGarden();

    message.textContent = "A new magical bloom begins! 🌷";
});

// START WEBSITE
createStars();

setTimeout(() => {
    startGarden();
}, 800);