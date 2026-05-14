const zombie = {
  x: 50,
  y: 50,
  largeur: 50,
  hauteur: 80,
  color: "red",
  hp: 1,
  speed: 0.5,
};

function drawZombie() {
  fill(zombie.color);
  noStroke();
  image(zombieMaleImg, zombie.x, zombie.y, zombie.largeur, zombie.hauteur);
}

function moveZombie() {
  if (zombie.x < player.x) {
    zombie.x += zombie.speed;
  }
  if (zombie.x > player.x) {
    zombie.x -= zombie.speed;
  }
  if (zombie.y < player.y) {
    zombie.y += zombie.speed;
  }
  if (zombie.y > player.y) {
    zombie.y -= zombie.speed;
  }
}
