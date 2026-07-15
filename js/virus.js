// =====================================
// KAL.JPG Virus
// =====================================

function runVirus() {

    const win = createWindow({

        title: "virus.exe",

        width: 430,

        height: 260,

        left: 280,

        top: 140,

        content: `

<div id="virus-window">

    <h3>🦠 KAL Virus 6.66</h3>

    <p id="virus-percent">

        Заражение системы: 0%

    </p>

    <div class="virus-bar">

        <div id="virus-progress"></div>

    </div>

    <br>

    <div id="virus-status">

        Подготовка...

    </div>

</div>

`

    });

    const progress =
        win.querySelector("#virus-progress");

    const status =
        win.querySelector("#virus-status");

    const percentText =
        win.querySelector("#virus-percent");

    const messages = [

        "✔ Поиск здравого смысла...",

        "✔ Удаление хорошего вкуса...",

        "✔ Замена Windows на KAL OS...",

        "✔ Поиск холодильника...",

        "✔ Скачивание мемов...",

        "✔ Подключение к интернету через картошку...",

        "✔ Вызов голубиной полиции...",

        "✔ Взлом чайника...",

        "✔ Переписывание истории браузера...",

        "✔ Обновление калькулятора..."

    ];

    const fakePercents = [

        2,
        17,
        8,
        41,
        36,
        81,
        67,
        128,
        93,
        666,
        100

    ];

    let index = 0;

    const timer = setInterval(() => {

        const percent = fakePercents[index];

        progress.style.width =
            Math.min(percent, 100) + "%";

        percentText.textContent =
            "Заражение системы: " + percent + "%";

        status.textContent =
            messages[Math.floor(Math.random() * messages.length)];

        if (percent === 666) {

            createWindow({

                title: "Критическая ошибка",

                width: 320,

                height: 180,

                left: 320 + Math.random() * 120,

                top: 160 + Math.random() * 80,

                content: `

<div style="padding:20px;text-align:center;">

<h3>⚠</h3>

<p>

Уровень заражения
превысил здравый смысл.

</p>

</div>

`

            });

        }

        index++;

        if (index >= fakePercents.length) {

            clearInterval(timer);

            win.remove();

            startVirusChaos();

        }

    }, 600);

}

// =====================================
// Virus Chaos
// =====================================

function startVirusChaos() {

    const messages = [

        {
            title: "Ошибка",
            text: "Не удалось найти ошибку."
        },

        {
            title: "Windows",
            text: "Ваш компьютер теперь принадлежит голубям."
        },

        {
            title: "Поздравляем!",
            text: "Вы ничего не выиграли."
        },

        {
            title: "System",
            text: "Ошибка 0x000666"
        },

        {
            title: "KAL OS",
            text: "Удаление здравого смысла..."
        },

        {
            title: "Внимание",
            text: "Что-то пошло слишком хорошо."
        }

    ];

    let count = 0;

    const spam = setInterval(() => {

        const msg =
            messages[Math.floor(Math.random() * messages.length)];

        createWindow({

            title: msg.title,

            width: 300,

            height: 170,

            left: Math.random() * (window.innerWidth - 340),

            top: Math.random() * (window.innerHeight - 240),

            content: `

<div style="padding:18px;text-align:center;">

<p>${msg.text}</p>

</div>

`

        });

        shakeDesktop();

        count++;

        if (count >= 10) {

            clearInterval(spam);

            setTimeout(showVirusFinale, 1200);

        }

    }, 600);

}

// =====================================
// Shake Desktop
// =====================================

function shakeDesktop() {

    const desktop =
        document.getElementById("desktop");

    if (!desktop) return;

    desktop.style.transform =
        `translate(${Math.random() * 8 - 4}px, ${Math.random() * 8 - 4}px)`;

    setTimeout(() => {

        desktop.style.transform = "";

    }, 80);

}

// =====================================
// Finale
// =====================================

function showVirusFinale() {

    createWindow({

        title: "virus.exe",

        width: 420,

        height: 220,

        left: 320,

        top: 180,

        content: `

<div style="text-align:center;padding:30px;">

<h2>🦠</h2>

<p>

Это была проверка чувства юмора.

</p>

<br>

<p>

Спасибо :)

</p>

</div>

`

    });

    setTimeout(() => {

        showBSOD();

    }, 3000);

}