// =======================================
// BIOS Boot Module
// =======================================

document.addEventListener("DOMContentLoaded", () => {

    const biosScreen = document.getElementById("bios-screen");
    const biosText = document.getElementById("bios-text");
    const biosBlink = document.getElementById("bios-blink");

    if (!biosScreen || !biosText || !biosBlink) return;

    document.body.classList.add("loading");

    biosBlink.style.display = "none";

    const lines = [

        "Kal_jpgBIOS 4.0 Release 67.67",
        "Copyright (C) 1985-2001 Kalich Technologies Ltd.",
        "",
        "CPU: Pentium III 1000 MHz......................OK",
        "Memory Test: 131072 KB.........................OK",
        "",
        "Detecting IDE Primary Master...................OK",
        "Detecting IDE Secondary Master.................NONE",
        "",
        "Loading kernel................................OK",
        "Loading meme archive...........................OK",
        "Checking humour.dll............................FAILED",
        "Loading interface..............................OK",
        "",
        "System Ready."

    ];

    let line = 0;
    let char = 0;
    let finished = false;

    function type() {

        if (line >= lines.length) {

            finished = true;
            biosBlink.style.display = "block";

            return;
        }

        const current = lines[line];

        if (char < current.length) {

            biosText.textContent += current[char];

            char++;

            setTimeout(type, 1);

        } else {

            biosText.textContent += "\n";

            line++;
            char = 0;

            setTimeout(type, 12);

        }

    }

    type();

    function closeBoot() {

        if (!finished) return;

        biosScreen.style.opacity = "0";

        document.body.classList.remove("loading");
        document.body.classList.add("loaded");

        setTimeout(() => {

            biosScreen.remove();

        }, 700);

        document.removeEventListener("keydown", closeBoot);
        document.removeEventListener("click", closeBoot);

    }

    document.addEventListener("keydown", closeBoot);
    document.addEventListener("click", closeBoot);

});