// =======================================
// KAL.JPG Window Manager
// =======================================

let topWindowZ = 1000;

// =======================================
// Create Window
// =======================================

function createWindow(options) {

    const win = document.createElement("div");

    win.className = "win98-window";

    win.style.width = (options.width || 420) + "px";
    win.style.height = (options.height || 300) + "px";

    win.style.left = (options.left || 180) + "px";
    win.style.top = (options.top || 120) + "px";

    win.style.zIndex = ++topWindowZ;

    win.innerHTML = `

<div class="win98-titlebar">

    <span>${options.title}</span>

    <button class="win98-close">✕</button>

</div>

<div class="win98-content">

${options.content}

</div>

`;

    document
        .getElementById("desktop")
        .appendChild(win);

    win.addEventListener("mousedown", () => {

        win.style.zIndex = ++topWindowZ;

    });

    win
        .querySelector(".win98-close")
        .addEventListener("click", () => {

            win.remove();

        });

    makeDraggable(win);

    if (options.title === "Архив") {

        initArchive(win);

    }

    return win;

}

// =======================================
// Drag Window
// =======================================

function makeDraggable(win) {

    const title =
        win.querySelector(".win98-titlebar");

    let dragging = false;

    let offsetX = 0;
    let offsetY = 0;

    title.addEventListener("mousedown", e => {

        dragging = true;

        offsetX =
            e.clientX - win.offsetLeft;

        offsetY =
            e.clientY - win.offsetTop;

        win.style.zIndex = ++topWindowZ;

    });

    document.addEventListener("mousemove", e => {

        if (!dragging)
            return;

        win.style.left =
            (e.clientX - offsetX) + "px";

        win.style.top =
            (e.clientY - offsetY) + "px";

    });

    document.addEventListener("mouseup", () => {

        dragging = false;

    });

}

// =======================================
// Archive
// =======================================

function initArchive(win) {

    const folders =
        win.querySelectorAll(".folder");

    folders.forEach(folder => {

        folder.addEventListener("dblclick", () => {

            openFolder(
                folder.dataset.folder
            );

        });

    });

}
// =======================================
// Open Folder
// =======================================

function openFolder(type) {

    const folders = {

        memes: {
            title: "📁 Мемы",
            content: `
<div class="folder-view">

    <div class="file" data-file="doge">
        🖼 doge.jpg
    </div>

    <div class="file" data-file="shrek">
        🖼 shrek.gif
    </div>

    <div class="file" data-file="readme2007">
        📄 README_2007.txt
    </div>

    <div class="file" data-file="virus">
        💾 virus.exe
    </div>

</div>
`
        },
        games: {

    title: "🎮 Игры",

    content: `

<div class="folder-view">

    <div class="file" data-file="catchpoop">

        💩 CatchThePoop.exe

    </div>

</div>

`

},

        video: {
            title: "🎬 Видео",
            content: `
<h2>🎬 Видео</h2>
<p>Пока здесь пусто.</p>
`
        },

        images: {
            title: "🖼 Изображения",
            content: `
<h2>🖼 Изображения</h2>
<p>Коллекция скоро пополнится.</p>
`
        },

        cursed: {
            title: "☣ CURSED",
            content: `
<h2>☣ CURSED</h2>
<p>Лучше бы ты сюда не заходил...</p>
`
        },

        secret: {
            title: "🔒 SECRET",
            content: `
<h2>🔒 SECRET</h2>
<p>Ошибка 0x000666</p>
`
        }

    };

    const folder = folders[type];

    if (!folder) return;

    const win = createWindow({

        title: folder.title,

        width: 430,

        height: 320,

        left: 220 + Math.random() * 120,

        top: 120 + Math.random() * 80,

        content: folder.content

    });

    const files = win.querySelectorAll(".file");

    files.forEach(file => {

        file.addEventListener("dblclick", () => {

            openFile(file.dataset.file);

        });

    });

}

// =======================================
// Open File
// =======================================

function openFile(type) {

    const files = {
        catchpoop: {

    title: "CatchThePoop.exe",

    content: `

<div id="catch-game">

    <canvas
        id="catchCanvas"
        width="420"
        height="320">
    </canvas>

</div>

`

},

        doge: {

            title: "doge.jpg",

            content: `
<div style="padding:20px;text-align:center;">

<h2>🐕 doge.jpg</h2>

<p>Очень мемное изображение.</p>

<p><i>Когда-нибудь здесь появится настоящая картинка.</i></p>

</div>
`

        },

        shrek: {

            title: "shrek.gif",

            content: `
<div style="padding:20px;text-align:center;">

<h2>🟢 shrek.gif</h2>

<p>Shrek is love.</p>

<p>Shrek is life.</p>

</div>
`

        },

        readme2007: {

            title: "README_2007.txt",

            content: `
<pre>

==============================

README 2007

==============================

Архив восстановлен.

Если вы читаете этот файл —

значит добрались до самых старых мемов.

Не запускайте virus.exe.

Серьёзно.

</pre>
`

        },

        virus: {

            title: "virus.exe",

            content: `
<div style="text-align:center;padding:25px;">

<h2>💾 virus.exe</h2>

<p>Запустить программу?</p>

<br>

<button id="run-virus">

Запустить

</button>

</div>
`

        }

    };

    const file = files[type];

    if (!file) return;

    const win = createWindow({

        title: file.title,

        width: 420,

        height: 300,

        left: 250 + Math.random() * 120,

        top: 130 + Math.random() * 80,

        content: file.content

    });

    const runButton = win.querySelector("#run-virus");
    if (type === "catchpoop") {

    initCatchThePoop(win);

}

    if (runButton) {

        runButton.addEventListener("click", runVirus);

    }

}




// =======================================
// BSOD (заготовка)
// =======================================

