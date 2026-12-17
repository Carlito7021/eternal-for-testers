const imagens = [
    "background 2.jpg",
    "background 2.jpeg",
    "imagem3.jpg"
];

let atual = 0;

setInterval(() => {
    atual = (atual + 1) % imagens.length;

    document.querySelector(".background").style.backgroundImage =
        `url('${imagens[atual]}')`;

}, 5000);


const button = document.querySelector("#downloadButton");

// MOUSE MOVEMENT
button.addEventListener("mousemove", (event) => {

    const rect = button.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // MAGNETIC EFFECT
    const moveX = (x - centerX) * 0.035;
    const moveY = (y - centerY) * 0.035;

    button.style.transform =
        `translate(${moveX}px, ${moveY - 2}px)`;

    // DYNAMIC SHINE
    const shinePosition = (x / rect.width) * 200 - 100;

    button.style.setProperty(
        "--shine-position",
        `${shinePosition}%`
    );

});

// RESET WHEN MOUSE LEAVES
button.addEventListener("mouseleave", () => {

    button.style.transform = "";

    button.style.setProperty(
        "--shine-position",
        "-120%"
    );

});

// CLICK ANIMATION
button.addEventListener("click", () => {

    button.classList.add("clicked");

    setTimeout(() => {
        button.classList.remove("clicked");
    }, 150);

});
