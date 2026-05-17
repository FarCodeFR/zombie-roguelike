const player = {
  x: window.innerWidth / 2,
  y: window.innerHeight / 2,
  largeur: 100,
  hauteur: 100,
  color: "blue",
  hp: 100,
  speed: 5,
  boost: false,
  boostSpeed: 7,
  normalSpeed: 5,
  imgIndex: 0,
};

function drawPlayer() {
  // Rotate player towards mouse
  player.angle = atan2(mouseY - player.y, mouseX - player.x);

  // Animate player
  if (keyIsPressed) {
    player.imgIndex = floor(frameCount / 2) % 20;
  } else {
    player.imgIndex = 0;
  }

  push();
  // Translate and rotate the player
  translate(player.x, player.y);
  // Rotate the player to face the mouse
  rotate(player.angle);
  imageMode(CENTER);
  image(
    playerWalkAnimation[player.imgIndex],
    0,
    0,
    player.largeur,
    player.hauteur,
  );

  pop();
}

function movePlayer() {
  // Constrain player within the canvas
  player.x = constrain(
    player.x,
    player.largeur / 2,
    window.innerWidth - player.largeur / 2,
  );
  player.y = constrain(
    player.y,
    player.hauteur / 2,
    window.innerHeight - player.hauteur / 2,
  );

  if (keyIsDown(90)) {
    // Z
    player.y -= player.speed;
  }
  if (keyIsDown(83)) {
    // S
    player.y += player.speed;
  }
  if (keyIsDown(81)) {
    // Q
    player.x -= player.speed;
  }
  if (keyIsDown(68)) {
    // D
    player.x += player.speed;
  }

  if (player.boost === true || keyIsDown(16)) {
    player.speed = player.boostSpeed;
  } else if (player.boost === false || !keyIsDown(16)) {
    player.speed = player.normalSpeed;
  }
}
