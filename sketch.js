// Global variables

// Animation frames
let playerWalkAnimation = [];
let zombieWalkAnimation = [];

// zombie
let zombies = [];

// Preload function to load assets
function preload() {
  // Load zombie walk animation frames
  for (let i = 0; i < 17; i++) {
    let zombieImg = loadImage(`assets/zombie_male/move/skeleton-move_${i}.png`);
    zombieWalkAnimation.push(zombieImg);
  }

  // Load player walk animation frames
  for (let i = 0; i < 20; i++) {
    let playerImg = loadImage(`assets/player/survivor-move_handgun_${i}.png`);

    playerWalkAnimation.push(playerImg);
  }
}

// Setup function to initialize the game
function setup() {
  createCanvas(window.innerWidth, window.innerHeight);
  imageMode(CENTER);

  // zombies spawn
  for (let i = 0; i < 2; i++) {
    spawnZombie();
  }
}

// Main game loop
function draw() {
  background(220);
  // Player
  drawPlayer();
  // Zombie
  for (let zombie of zombies) {
    zombie.drawZombie();
  }
  // Update
  update();
}

// Update function to handle all game logic
function update() {
  // Player
  movePlayer();

  // Zombie
  let maxZombies = 10;

  // Spawn new zombies every 2 seconds if we haven't reached the max
  if (frameCount % 120 === 0 && zombies.length < maxZombies) {
    spawnZombie();
  }
  for (let zombie of zombies) {
    zombie.moveZombie();
    // Collision
    checkCollision(zombie);
  }
}

// Collision detection between player and zombie
function checkCollision(zombie) {
  if (
    dist(player.x, player.y, zombie.x, zombie.y) <
    player.largeur / 6 + zombie.largeur / 6
  ) {
    player.hp -= 1;

    // Knockback
    let angle = atan2(player.y - zombie.y, player.x - zombie.x);
    player.x += cos(angle) * 10;
    player.y += sin(angle) * 10;
    // Game Over
    if (player.hp <= 0) {
      noLoop();
      alert("Game Over!");
    }
  }
}

//
// Spawn zombie at random position on the edges of the canvas
//

function spawnZombie() {
  // Randomly choose an edge to spawn the zombie
  let edge = floor(random(4));
  let x, y;

  // Spawn the zombie just outside the chosen edge
  if (edge === 0) {
    // Top
    x = random(width);
    y = -50;
  } else if (edge === 1) {
    // Right
    x = width + 50;
    y = random(height);
  } else if (edge === 2) {
    // Bottom
    x = random(width);
    y = height + 50;
  } else {
    // Left
    x = -50;
    y = random(height);
  }
  zombies.push(new Zombie(x, y));
}
