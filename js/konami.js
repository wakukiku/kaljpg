// ==========================================
// konami.js
// Универсальный обработчик Konami Code
// ==========================================

class KonamiCode {

    constructor(callback = () => {}) {

        this.callback = callback;

        this.sequence = [
            "ArrowUp",
            "ArrowUp",
            "ArrowDown",
            "ArrowDown",
            "ArrowLeft",
            "ArrowRight",
            "ArrowLeft",
            "ArrowRight",
            "b",
            "a"
        ];

        this.input = [];

        this.listen();

    }

    listen() {

        document.addEventListener("keydown", (event) => {

            let key = event.key;

            if (key.length === 1)
                key = key.toLowerCase();

            this.input.push(key);

            if (this.input.length > this.sequence.length) {

                this.input.shift();

            }

            if (this.check()) {

                this.callback();

                this.input = [];

            }

        });

    }

    check() {

        return this.sequence.every((value, index) => {

            return value === this.input[index];

        });

    }

}