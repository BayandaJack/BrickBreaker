document.addEventListener("DOMContentLoaded", () => {
    // get canvas
    const canvas = document.getElementById("game");

    // to get intelliSense for canvas ctx
    /** @type {CanvasRenderingContext2D} */
    const ctx = canvas.getContext("2d");

    canvas.width = 800;
    canvas.height = 600;

    // define objects describing different parts of the game
    const paddle = {
        width: 120,
        height: 15,
        x: canvas.width / 2 - 60,
        y: canvas.height - 40,
        speed: 7
    }

    const keys = {
        left: false,
        right: false
    }

    // event listeners for keydown
    document.addEventListener("keydown", (e) => {
        if (e.key == "ArrowLeft") keys.left = true;
        if (e.key == "ArrowRight") keys.right = true;
    });

    // event listeners for keyup
    document.addEventListener("keyup", (e) => {
        if (e.key == "ArrowLeft") keys.left = false;
        if (e.key == "ArrowRight") keys.right = false;
    });

    

    function update(){

    }

    function render(){
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        // tester drawing
        ctx.fillStyle = "black";
        ctx.fillRect(50, 50, 150, 150);
    }

    function loop(){
        update();   // --> for logic
        render();   // --> for drawing
        requestAnimationFrame(loop);
    }

    loop();
});