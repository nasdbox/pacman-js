let blueGhostImg;
let orangeGhostImg;
let pinkGhostImg;
let redGhostImg;
let pacmanUpImg;
let pacmanDownImg;
let pacmanLeftImg;
let pacmanRightImg;
let wallImg;

let tileMap;

let rowCount;
let colCount;
let tileSize;
let boardWidth;
let boardHeight;

let walls;
let foods;
let ghosts;

let directions;
let score;
let lives;
let gameOver;

let pacman;

function print() {
    console.log(...arguments);
}   

function preload() {
    blueGhostImg = loadImage('assets/blueGhost.png');
    orangeGhostImg = loadImage('assets/orangeGhost.png');
    pinkGhostImg = loadImage('assets/pinkGhost.png');
    redGhostImg = loadImage('assets/redGhost.png');

    pacmanUpImg = loadImage('assets/pacmanUp.png');
    pacmanDownImg = loadImage('assets/pacmanDown.png');
    pacmanLeftImg = loadImage('assets/pacmanLeft.png');
    pacmanRightImg = loadImage('assets/pacmanRight.png');

    wallImg = loadImage('assets/wall.png');
}

class Entity {
    constructor(img, x, y) {
        this.img = img;
        this.x = x;
        this.y = y;

        this.velX = 0;
        this.velY = 0;
        this.dir = 'A';
    }
}

function setup() {
    //X = wall, O = skip, P = pac man, ' ' = food
    //Ghosts: b = blue, o = orange, p = pink, r = red
    tileMap = [
        "XXXXXXXXXXXXXXXXXXX",
        "X        X        X",
        "X XX XXX X XXX XX X",
        "X                 X",
        "X XX X XXXXX X XX X",
        "X    X       X    X",
        "XXXX XXXX XXXX XXXX",
        "OOOX X       X XOOO",
        "XXXX X XXrXX X XXXX",
        "O       bpo       O",
        "XXXX X XXXXX X XXXX",
        "OOOX X       X XOOO",
        "XXXX X XXXXX X XXXX",
        "X        X        X",
        "X XX XXX X XXX XX X",
        "X  X     P     X  X",
        "XX X X XXXXX X X XX",
        "X    X   X   X    X",
        "X XXXXXX X XXXXXX X",
        "X                 X",
        "XXXXXXXXXXXXXXXXXXX" 
    ];
    rowCount = 21;
    colCount = 19;
    tileSize = 30;
    boardWidth = colCount * tileSize;
    boardHeight = rowCount * tileSize;
    walls = new Set();
    foods = new Set();
    ghosts = new Set();
    directions = ['U', 'D', 'L', 'R'];
    score = 0;
    lives = 3;
    gameOver = false;

    // drawing the layout
    for (let i = 0; i < rowCount; i++) {
        for (let j = 0; j < colCount; j++) {
            const tile = tileMap[i][j];
            const x = j*tileSize; 
            const y = i*tileSize;
            if (tile == 'X') {
                // wall
                const entity = new Entity(wallImg, x, y);
                walls.add(entity);
            } else if (tile == 'b') {
                // blue ghost
                const entity = new Entity(blueGhostImg, x, y);
                ghosts.add(entity);
            } else if (tile == 'p') {
                // pink ghost
                const entity = new Entity(pinkGhostImg, x, y);
                ghosts.add(entity);
            } else if (tile == 'r') {
                const entity = new Entity(redGhostImg, x, y);
                ghosts.add(entity);
            } else if (tile == 'o') {
                const entity = new Entity(orangeGhostImg, x, y);
                ghosts.add(entity);
            } else if (tile == ' ') {
                const entity = new Entity(null, x, y);
                foods.add(entity);
            } else if (tile == 'P') {
                pacman = new Entity(pacmanRightImg, x, y);
            }
        }
    }
    createCanvas(boardWidth, boardHeight);
    // end layout


}


function draw() {

    background(0);

    // check collision and update the variables
    movePacman();
    moveGhosts();

    for (let ghost of ghosts) {
        image(ghost.img, ghost.x, ghost.y, tileSize, tileSize);
    }
    for (let wall of walls) {
        image(wall.img, wall.x, wall.y, tileSize, tileSize);
    }
    for (let food of foods) {
        // stroke(color(0, 255, 0));
        fill(color(255, 255, 0));
        circle(food.x+tileSize/2-2, food.y+tileSize/2-2, 8);
    }
    image(pacman.img, pacman.x, pacman.y, tileSize, tileSize);
}

function collision(a, b) {
    // might not work for foods
    return a.x < b.x + tileSize &&   //a's top left corner doesn't reach b's top right corner
           a.x + tileSize > b.x &&   //a's top right corner passes b's top left corner
           a.y < b.y + tileSize &&  //a's top left corner doesn't reach b's bottom left corner
           a.y + tileSize > b.y;
}   

function updateVelocity() {

}

function keyPressed() {
    if (key == 'w' || keyIsDown(UP_ARROW)) {
        pacman.img = pacmanUpImg;
    } else if (key == 'a' || keyIsDown(LEFT_ARROW)) {
        pacman.img = pacmanLeftImg;
    } else if (key == 's' || keyIsDown(DOWN_ARROW)) {
        pacman.img = pacmanDownImg;
    } else if (key == 'd' || keyIsDown(RIGHT_ARROW)) {
        pacman.img = pacmanRightImg;
    }
}

function movePacman() {
    
}

// function randomize(d) {
//     d = directions[Math.floor(Math.random()%4)];
// }

function moveGhosts() {
    for (let ghost of ghosts) {
        // randomize(ghost.dir);
        ghost.dir = [Math.floor(Math.random()%4)];
        if (ghost.dir == 'U') {
            ghost.velX = 0;
            ghost.velY = -tileSize/4;
        } else if (ghost.dir == 'D') {
            ghost.velX = 0;
            ghost.velY = tileSize/4;
        } else if (ghost.dir == 'L') {
            ghost.velX = -tileSize/4;
            ghost.velY = 0;
        } else if (ghost.dir == 'R') {
            ghost.velX = tileSize/4;
            ghost.velY = 0;
        }
        // before really moving into that ghost direction we have to check the collision
        for (let wall of walls) {
            if (collision(ghost, wall)) {
                ghost.velX *= -1;
                ghost.velY *= -1;
            }
        }
        ghost.x += ghost.velX;
        ghost.y += ghost.velY;
    }
}


