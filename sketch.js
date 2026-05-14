// Preload function to load assets
function preload() {
  zombieMaleImg = loadImage("assets/zombie_Male/Run2.png");
  playerImg = loadImage("assets/player/Survivor_0.png");
}

// Setup function to initialize the game
function setup() {
  createCanvas(window.innerWidth, window.innerHeight);
  imageMode(CENTER);
}

// Main game loop
function draw() {
  background(220);
  // Player
  drawPlayer();
  // Zombie
  drawZombie();
  // Update
  update();
}

// Update function to handle all game logic
function update() {
  // Player
  movePlayer();
  // Zombie
  moveZombie();
  // Collision
  checkCollision();
}

// Collision detection between player and zombie
function checkCollision() {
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
