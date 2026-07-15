// ===============================
// KAL.JPG
// script.js (часть 3.1)
// ===============================
document.body.classList.add("loading");
// -------------------------------
// Случайные цитаты
// -------------------------------
const app = document.getElementById("app");

if (app) {
    app.classList.toggle("party-mode");
}
const quotes = [
    "Уровень качества: подозрительно низкий.",
    "Сегодня хороший день для странных мемов.",
    "Иногда плохой юмор становится хорошим.",
    "Сервер проверил вкус. Результат: неоднозначно.",
    "Предупреждение было не шуткой.",
    "Добро пожаловать в цифровой хаос.",
    "Архив пополняется быстрее здравого смысла.",
    "Если улыбнулся — миссия выполнена.",
    "Контент не претендует на серьёзность."
];

const quoteElement = document.getElementById("randomQuote");

if (quoteElement) {
    quoteElement.textContent =
        quotes[Math.floor(Math.random() * quotes.length)];
}

// -------------------------------
// Анимированные счётчики
// -------------------------------

const counters = [
    {
        id: "brainCounter",
        value: 834291,
        step: () => Math.floor(Math.random() * 4) + 1
    },
    {
        id: "lifeCounter",
        value: 12894,
        step: () => 1
    },
    {
        id: "memeCounter",
        value: 215687,
        step: () => Math.floor(Math.random() * 6)
    },
    {
        id: "bayanCounter",
        value: 94876,
        step: () => Math.floor(Math.random() * 3)
    }
];

function updateCounters() {

    counters.forEach(counter => {

        counter.value += counter.step();

        const el = document.getElementById(counter.id);

        if (el) {

            el.textContent =
                counter.value.toLocaleString("ru-RU");

        }

    });

}

updateCounters();

setInterval(updateCounters, 1000);

// -------------------------------
// Дождь из эмодзи
// -------------------------------

const floatingContainer =
    document.getElementById("floating-container");

const emojis = [
    "💩",
    "🪰",
    "📁",
    "📷",
    "📼",
    "💾",
    "🗑️",
    "📺"
];

function spawnFloating() {

    if (!floatingContainer) return;

    const div = document.createElement("div");

    div.className = "floating";

    div.textContent =
        emojis[Math.floor(Math.random() * emojis.length)];

    div.style.left =
        Math.random() * window.innerWidth + "px";
    
    div.style.top = "-60px";

    div.style.animationDuration =
        (5 + Math.random() * 6) + "s";

    div.style.fontSize =
        (18 + Math.random() * 28) + "px";

    floatingContainer.appendChild(div);

    setTimeout(() => {

        div.remove();

    }, 12000);

}

setInterval(spawnFloating, 450);

// -------------------------------
// Убегающая кнопка
// -------------------------------

const telegramButton =
    document.getElementById("telegramButton");

if (telegramButton) {

    telegramButton.addEventListener("mouseenter", () => {

        if (window.innerWidth < 700)
            return;

        const x =
            (Math.random() * 120) - 60;

        const y =
            (Math.random() * 80) - 40;

        telegramButton.style.transform =
            `translate(${x}px, ${y}px) scale(1.05)`;

    });

    telegramButton.addEventListener("mouseleave", () => {

        telegramButton.style.transform =
            "";

    });

}

// -------------------------------
// Глитч логотипа
// -------------------------------

const logo =
    document.querySelector(".logo");

function randomGlitch() {

    if (!logo) return;

    logo.style.transform =
        `translate(${Math.random()*6-3}px,
                   ${Math.random()*6-3}px)`;

    logo.style.filter =
        `hue-rotate(${Math.random()*40-20}deg)`;

    setTimeout(() => {

        logo.style.transform = "";
        logo.style.filter = "";

    }, 120);

}

setInterval(() => {

    if (Math.random() < 0.35) {

        randomGlitch();

    }

}, 1800);

// -------------------------------
// Мерцание предупреждения
// -------------------------------

const warning =
    document.querySelector(".warning");

if (warning) {

    setInterval(() => {

        warning.style.opacity =
            Math.random() > .5 ? "1" : ".6";

    }, 250);

}


// new KonamiCode(() => {

 //   alert("🎉 Konami!");

 //   document.body.classList.toggle("party-mode");

    // сюда можно добавить другие эффекты

// });
// ==========================================================!


// =============================
// Desktop
// =============================





const icons = document.querySelectorAll(".desktop-icon");



icons.forEach(icon=>{

    icon.addEventListener("click",()=>{

        icons.forEach(i=>i.classList.remove("selected"));

        icon.classList.add("selected");

    });

});

function updateClock(){

    const now = new Date();

    const h =
        String(now.getHours()).padStart(2,"0");

    const m =
        String(now.getMinutes()).padStart(2,"0");

    document.getElementById("clock").textContent =
        h + ":" + m;

}

updateClock();

setInterval(updateClock,1000);
// ===================================
// Launch Kal.jpg
// ===================================


const desktop = document.getElementById("desktop");
const launchWindow = document.getElementById("launch-window");
const progressFill = document.getElementById("progress-fill");
const kalIcon = document.getElementById("icon-kal");
console.log(kalIcon);

let lastClick = 0;

if (kalIcon) {

    let lastClick = 0;

    kalIcon.addEventListener("click", () => {

        const now = Date.now();

        if (now - lastClick < 350) {
            startKal();
        }

        lastClick = now;

    });

}

function startKal(){

    launchWindow.style.display="block";

    let progress = 0;

    const timer = setInterval(()=>{

        progress += Math.random()*12+4;

        progressFill.style.width =
            progress + "%";

        if(progress>=100){

            clearInterval(timer);

            launchWindow.style.display="none";

            desktop.style.transition="opacity .7s";

            desktop.style.opacity="0";

            setTimeout(()=>{

                desktop.style.display="none";

                showSite();

            },700);

        }

    },120);

}
function showSite(){

    const elements=[
        document.querySelector("header"),
        ...document.querySelectorAll("section"),
        document.querySelector("footer")
    ];

    elements.forEach(el=>{

        el.style.display="block";

        requestAnimationFrame(()=>{

            el.style.opacity="1";

        });

    });

}


// =========================
// Start Menu
// =========================

const startButton =
    document.getElementById("start-button");

const startMenu =
    document.getElementById("start-menu");

if(startButton && startMenu){

    startButton.addEventListener("click",()=>{

        startMenu.style.display =
            startMenu.style.display==="block"
            ? "none"
            : "block";

    });

    document.addEventListener("click",(e)=>{

        if(
            !startMenu.contains(e.target) &&
            e.target!==startButton
        ){

            startMenu.style.display="none";

        }

    });

}
// -------------------------------
// Console Easter Egg
// -------------------------------

console.log(`
██████╗  █████╗ ██╗
██╔══██╗██╔══██╗██║
██████╔╝███████║██║
██╔═══╝ ██╔══██║██║
██║     ██║  ██║███████╗
╚═╝     ╚═╝  ╚═╝╚══════╝

KAL.JPG v6.66

Добро пожаловать в консоль.
Ничего секретного здесь нет :)
`);