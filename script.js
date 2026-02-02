let canvas = document.getElementById("canvas");
let blockSize = 40;
let row = 20;
let col = 10;
let canvasWidth = blockSize * col;
let canvasHeight = blockSize * row;
canvas.width = canvasWidth;
canvas.height = canvasHeight;
canvas.style.backgroundColor = "gray";

let scoreElement = document.getElementById("scoreElement");


let ctx = canvas.getContext("2d");
let animationId;
let score = 0;
let isGameOver = false;
let isStart = false;

let maps = [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
];

let SHAPES = {
    "I": [
        [1, 1, 1, 1]
    ],
    "L": [
        [1, 0, 0],
        [1, 1, 1],
    ],
    "K": [
        [1, 1],
        [1, 1],
    ]
}

let colors = ["red", "purple", 'cyan', 'green', "yellow", 'orange', 'blue'];
let randomColors = colors[Math.floor(Math.random() * colors.length)]

let keyShapes = Object.keys(SHAPES);
let randomShapes = SHAPES[keyShapes[Math.floor(Math.random() * keyShapes.length)]];





let currentPiece = {
    x: 3,
    y: 0,
    shape: randomShapes,
    color: randomColors
}

window.onload = () => {
    update();

    document.addEventListener("keydown", (e) => {
        if (e.code == "ArrowLeft" || e.code == "KeyA") {
            if (isMove(currentPiece.x - 1, currentPiece.y, currentPiece.shape)) {
                currentPiece.x -= 1;
            }
        }

        if (e.code == "ArrowRight" || e.code == "KeyD") {
            if (isMove(currentPiece.x + 1, currentPiece.y, currentPiece.shape)) {
                currentPiece.x += 1;
            }
        }

        if (e.code == "ArrowDown" || e.code == "KeyS") {
            if (isMove(currentPiece.x, currentPiece.y + 1, currentPiece.shape)) {
                currentPiece.y += 1;
            }
        }

        if (e.code == "ArrowUp" || e.code == "KeyW") {

            let newShape = changeShape(currentPiece.shape);
            if (isMove(currentPiece.x, currentPiece.y, newShape)) {
                currentPiece.shape = newShape;
            }

        }

        if (e.code == "Space") {
            if (isGameOver) {
                score = 0;
                scoreElement.innerHTML = score;
                maps = [
                    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                ];
                isGameOver = false;
                update();
            }
            if(!isGameOver && !isStart) {
                isStart = true;
                update();
            }
        }
    })
}

function update() {
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);

    if(!isStart && !isGameOver) {
        startSection();

    }else if (!isGameOver && isStart) {

        drawMap();
        drawPiece();
    } else {
        gameOver();
    }

    animationId = requestAnimationFrame(update);

    if (!isMove(currentPiece.x, currentPiece.y, currentPiece.shape) && currentPiece.y == 0) {
        isGameOver = true;


    }
}

function gameOver() {

    ctx.font = "40px arial";
    ctx.fillStyle = "white";

    ctx.fillText("Coba aja", 120, 320);
    ctx.font = "16px arial";
    ctx.fillText(`Your Score is: ${score}`, 130, 350)
    ctx.fillText(`Press "Space" button for play again`, 80, 420)
}

function startSection() {
     ctx.font = "30px arial";
    ctx.fillStyle = "white";

    ctx.fillText("Welcome to Tetris Game", 45, 350);
    ctx.font = "16px arial";
    ctx.fillText(`Press "Space" button for play`, 80, 420)
}

function drawMap() {
    ctx.beginPath();

    for (let r = maps.length - 1; r >= 0; r--) {
        for (let c = maps[r].length - 1; c >= 0; c--) {

            let x = c * blockSize;
            let y = r * blockSize;

            if (maps[r][c] !== 0) {
                ctx.fillStyle = maps[r][c];

            } else {
                ctx.fillStyle = "gray";
            }

            ctx.fillRect(x, y, blockSize, blockSize);

            ctx.lineWidth = .5
            ctx.strokeStyle = "black"
            ctx.strokeRect(x, y, blockSize, blockSize);
        }
    }
}


function drawPiece() {
    currentPiece.shape.forEach((rowArr, rowIdx) => {
        rowArr.forEach((value, colIdx) => {
            if (value !== 0) {
                let x = (currentPiece.x + colIdx) * blockSize;
                let y = (currentPiece.y + rowIdx) * blockSize;
                ctx.fillStyle = currentPiece.color;
                ctx.fillRect(x, y, blockSize, blockSize);


                ctx.lineWidth = .5
                ctx.strokeStyle = "black"
                ctx.strokeRect(x, y, blockSize, blockSize);
            }
        })
    })
}

function isMove(x, y, shape) {
    for (let i = 0; i < shape.length; i++) {
        for (let j = 0; j < shape[i].length; j++) {
            if (shape[i][j] !== 0) {
                let newX = x + j;
                let newY = y + i;

                if (newX < 0 || newX >= col || newY >= row) {
                    return false;
                }

                if (newY >= 0 && maps[newY][newX] !== 0) {
                    return false;
                }

            }
        }
    }
    return true;
}

function lockPiece() {
    currentPiece.shape.forEach((rowArr, rowIdx) => {
        rowArr.forEach((value, colIdx) => {
            if (value !== 0) {
                let mapX = currentPiece.x + colIdx;
                let mapY = currentPiece.y + rowIdx;
                maps[mapY][mapX] = currentPiece.color;
            }
        })
    })


    removeRows()
    addPiece();
}

function addPiece() {
    currentPiece.x = 3;
    currentPiece.y = 0;
    currentPiece.shape = SHAPES[keyShapes[Math.floor(Math.random() * keyShapes.length)]];
    currentPiece.color = colors[Math.floor(Math.random() * colors.length)];
}


function changeShape(shape) {
    let newShape = shape[0].map((_, ind) => {
        return shape.map(row => row[ind])
    })

    return newShape.map(rows => rows.reverse());
}

function removeRows() {
    for (let i = maps.length - 1; i >= 0; i--) {
        let checkRow = maps[i].every(value => value !== 0);

        if (checkRow) {
            maps.splice(i, 1);
            maps.unshift(Array(col).fill(0));
            i++;
            score += 10;
            scoreElement.innerHTML = score;
        }
    }
}



setInterval(() => {
    if (isMove(currentPiece.x, currentPiece.y + 1, currentPiece.shape) && !isGameOver) {

        currentPiece.y += 1;
    } else {
        lockPiece();

    }
}, 500);

