
const bouquet = document.getElementById("bouquet");
const garden = document.getElementById("garden");

let isBloomed = false;

bouquet.addEventListener("click", function () {
    isBloomed = !isBloomed;

    bouquet.classList.toggle("bloomed", isBloomed);

    bouquet.setAttribute(
        "aria-label",
        isBloomed
            ? "Tap to close the bouquet"
            : "Tap to bloom the bouquet"
    );

    if (isBloomed) {
        makeFlowerBurst();
    }
});

function makeFlowerBurst() {
    const symbols = ["🌸", "🌷", "🌹", "🍂", "🌺"];

    for (let i = 0; i < 24; i++) {
        const petal = document.createElement("span");

        petal.className = "petal";
        petal.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        petal.style.left = Math.random() * 100 + "vw";
        petal.style.fontSize =
            (16 + Math.random() * 22) + "px";

        petal.style.setProperty(
            "--drift",
            (Math.random() * 180 - 90) + "px"
        );

        petal.style.animationDuration =
            (4 + Math.random() * 5) + "s";

        garden.appendChild(petal);

        petal.addEventListener("animationend", function () {
            petal.remove();
        });
    }
}

// Create the continuous falling flowers and leaves.
function createFallingPetal() {
    const petal = document.createElement("span");
    const symbols = ["🍂", "🍁", "🌸", "🌷", "🌺"];

    petal.className = "petal";
    petal.textContent =
        symbols[Math.floor(Math.random() * symbols.length)];

    petal.style.left = Math.random() * 100 + "vw";
    petal.style.fontSize =
        (14 + Math.random() * 20) + "px";

    petal.style.setProperty(
        "--drift",
        (Math.random() * 180 - 90) + "px"
    );

    petal.style.animationDuration =
        (7 + Math.random() * 7) + "s";

    garden.appendChild(petal);

    petal.addEventListener("animationend", function () {
        petal.remove();
    });
}

setInterval(createFallingPetal, 500);
