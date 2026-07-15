// ======================================
// windows98-popup.js
// Универсальный модуль ретро-попапов
// ======================================

class RetroPopup {

    constructor(options = {}) {

        this.messages = options.messages || [
            {
                title: "Система",
                text: "Добро пожаловать!"
            },
            {
                title: "Внимание",
                text: "Это демонстрационное окно."
            },
            {
                title: "Подсказка",
                text: "Нажмите OK, чтобы продолжить."
            }
        ];

        this.interval = options.interval || 25000;
        this.enabled = true;

        this.start();
    }

    start() {

        setInterval(() => {

            if (!this.enabled) return;

            if (Math.random() < 0.35) {

                this.spawn();

            }

        }, this.interval);

    }

    spawn() {

        const msg =
            this.messages[
                Math.floor(Math.random() * this.messages.length)
            ];

        const popup = document.createElement("div");

        popup.className = "retro-popup";

        popup.style.left =
            Math.random() * (window.innerWidth - 320) + "px";

        popup.style.top =
            Math.random() * (window.innerHeight - 180) + "px";

        popup.innerHTML = `
            <div class="retro-title">
                <span>${msg.title}</span>
                <button class="retro-close">✕</button>
            </div>

            <div class="retro-body">

                <div class="retro-icon">
                    💾
                </div>

                <div class="retro-text">
                    ${msg.text}
                </div>

            </div>

            <div class="retro-footer">
                <button class="retro-ok">
                    OK
                </button>
            </div>
        `;

        document.body.appendChild(popup);

        popup.querySelector(".retro-close")
            .onclick = () => popup.remove();

        popup.querySelector(".retro-ok")
            .onclick = () => popup.remove();

    }

}