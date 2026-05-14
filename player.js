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
};

function drawPlayer() {
  fill(player.color);
  image(playerImg, player.x, player.y, player.largeur, player.hauteur);
}

function movePlayer() {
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
