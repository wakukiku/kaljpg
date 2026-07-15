// =====================================
// Windows 98 BSOD
// =====================================

function showBSOD() {

    const bsod = document.createElement("div");

    bsod.id = "bsod";

    bsod.innerHTML = `

<div class="bsod-content">

Windows

Произошла фатальная ошибка.

Ошибка: 0x000666

KAL OS обнаружила проблему
и была остановлена.

Нажмите любую клавишу
для перезагрузки системы.

</div>

`;

    document.body.appendChild(bsod);

    function reboot() {

        document.removeEventListener("keydown", reboot);
        document.removeEventListener("click", reboot);

        location.reload();

    }

    setTimeout(() => {

        document.addEventListener("keydown", reboot);
        document.addEventListener("click", reboot);

    }, 1000);

}