// =======================================
// Catch The Poop
// =======================================

function initCatchThePoop(win) {

    const canvas = win.querySelector("#catchCanvas");

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    const WIDTH = canvas.width;
    const HEIGHT = canvas.height;

    //------------------------------------

    let score = 0;
    let missed = 0;

    let speed = 2;

    //------------------------------------

    const basket = {

        x: WIDTH / 2 - 40,

        y: HEIGHT - 25,

        width: 80,

        height: 16,

        moveLeft: false,

        moveRight: false

    };

    //------------------------------------

    const poops = [];

    //------------------------------------

    function spawnPoop() {

        poops.push({

            x: Math.random() * (WIDTH - 30),

            y: -30,

            size: 28

        });

    }

    //------------------------------------

    function update() {

        if (basket.moveLeft)
            basket.x -= 6;

        if (basket.moveRight)
            basket.x += 6;

        basket.x = Math.max(
            0,
            Math.min(WIDTH - basket.width, basket.x)
        );

        for (let i = poops.length - 1; i >= 0; i--) {

            const poop = poops[i];

            poop.y += speed;

            if (
                poop.y + poop.size >= basket.y &&
                poop.x + poop.size >= basket.x &&
                poop.x <= basket.x + basket.width
            ) {

                poops.splice(i, 1);

                score++;

                if (score % 10 === 0)
                    speed += 0.5;

                continue;

            }

            if (poop.y > HEIGHT) {

                poops.splice(i, 1);

                missed++;

            }

        }

    }

    //------------------------------------

    function draw() {

        ctx.clearRect(0, 0, WIDTH, HEIGHT);

        ctx.fillStyle = "#dcdcdc";

        ctx.fillRect(0, 0, WIDTH, HEIGHT);

        //--------------------------------

        ctx.fillStyle = "#008000";

        ctx.fillRect(

            basket.x,

            basket.y,

            basket.width,

            basket.height

        );

        //--------------------------------

        ctx.font = "26px serif";

        poops.forEach(p => {

            ctx.fillText(

                "💩",

                p.x,

                p.y

            );

        });

        //--------------------------------

        ctx.fillStyle = "black";

        ctx.font = "16px Arial";

        ctx.fillText(

            "Очки: " + score,

            10,

            20

        );

        ctx.fillText(

            "Промахи: " + missed + "/5",

            10,

            42

        );

    }

    //------------------------------------

    function loop() {

        update();

        draw();

        if (missed >= 5) {

            gameOver();

            return;

        }

        requestAnimationFrame(loop);

    }

    //------------------------------------

    function gameOver() {

        ctx.fillStyle = "rgba(0,0,0,.65)";

        ctx.fillRect(

            0,

            0,

            WIDTH,

            HEIGHT

        );

        ctx.fillStyle = "white";

        ctx.font = "24px Arial";

        ctx.fillText(

            "Игра окончена",

            110,

            130

        );

        ctx.font = "18px Arial";

        ctx.fillText(

            "Очки: " + score,

            160,

            170

        );

    }

    //------------------------------------

    document.addEventListener("keydown", e => {

        if (e.key === "ArrowLeft")
            basket.moveLeft = true;

        if (e.key === "ArrowRight")
            basket.moveRight = true;

    });

    document.addEventListener("keyup", e => {

        if (e.key === "ArrowLeft")
            basket.moveLeft = false;

        if (e.key === "ArrowRight")
            basket.moveRight = false;

    });

    //------------------------------------

    setInterval(spawnPoop, 900);

    loop();

}