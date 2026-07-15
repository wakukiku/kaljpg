// ======================================
// Desktop applications
// ======================================

const archiveIcon = document.getElementById("icon-archive");
const trashIcon = document.getElementById("icon-trash");
const readmeIcon = document.getElementById("icon-readme");
const ieIcon = document.getElementById("icon-ie");


// README
if (readmeIcon) {

    readmeIcon.addEventListener("dblclick", () => {

        createWindow({

            title: "README.TXT",

            width: 560,

            height: 520,

            left: 230,

            top: 90,

            content: README_CONTENT

        });

    });

}


// Архив
if (archiveIcon) {

    archiveIcon.addEventListener("dblclick", () => {

        createWindow({

            title: "Архив",

            width: 430,

            height: 320,

            left: 260,

            top: 120,

            content: ARCHIVE_CONTENT

        });

    });

}


// Корзина
if (trashIcon) {

    trashIcon.addEventListener("dblclick", () => {

        createWindow({

            title: "Корзина",

            width: 360,

            height: 230,

            left: 300,

            top: 160,

            content: `

<h3>🗑 Корзина</h3>

<p>Корзина переполнена баянами.</p>

<p>Очистить её невозможно.</p>

`

        });

    });

}


// Internet Explorer
if (ieIcon) {

    ieIcon.addEventListener("dblclick", () => {

        createWindow({

            title: "Internet Explorer",

            width: 420,

            height: 240,

            left: 280,

            top: 150,

            content: `

<h2>Ошибка</h2>

<p>

Internet Explorer
не выдержал такой концентрации кала.

</p>

`

        });

    });

}
// ======================================
// Start Menu
// ======================================

const menuReadme = document.getElementById("menu-readme");
const menuArchive = document.getElementById("menu-archive");
const menuTelegram = document.getElementById("menu-telegram");
const menuShutdown = document.getElementById("menu-shutdown");
const startMenuElement = document.getElementById("start-menu");
function closeStartMenu(){

    function closeStartMenu(){

    if(startMenuElement){

        startMenuElement.style.display = "none";

    }

}

}
if(menuReadme){

    menuReadme.addEventListener("click",()=>{

        closeStartMenu();

        createWindow({

            title:"README.TXT",

            width:560,

            height:520,

            left:220,

            top:90,

            content:README_CONTENT

        });

    });

}
if(menuArchive){

    menuArchive.addEventListener("click",()=>{

        closeStartMenu();

        createWindow({

            title:"Архив",

            width:430,

            height:320,

            left:260,

            top:120,

            content:ARCHIVE_CONTENT

        });

    });

}
if(menuTelegram){

    menuTelegram.addEventListener("click",()=>{

        closeStartMenu();

        window.open(

            "https://t.me/rzakimemaki",

            "_blank"

        );

    });

}
if(menuShutdown){

    menuShutdown.addEventListener("click",()=>{

        closeStartMenu();

        document.body.innerHTML=`

<div class="shutdown-screen">

    <div>

        <h1>

        Теперь питание компьютера
        можно отключить.

        </h1>

    </div>

</div>

`;

    });

}