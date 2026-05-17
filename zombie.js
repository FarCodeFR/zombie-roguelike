// Zombie usine
class Zombie {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.largeur = 80;
    this.hauteur = 80;
    this.hp = 1;
    this.speed = random(0.3, 0.7);
    this.imgIndex = 0;
  }
  drawZombie() {
    // Rotate zombie towards player
    this.angle = atan2(player.y - this.y, player.x - this.x);

    // Animate zombie
    this.imgIndex = floor(frameCount / 7) % 17;

    push();
    // Translate and rotate the zombie
    translate(this.x, this.y);
    // Rotate the zombie to face the player
    rotate(this.angle);

    // Draw the zombie
    imageMode(CENTER);
    image(zombieWalkAnimation[this.imgIndex], 0, 0, this.largeur, this.hauteur);
    pop();
  }

  moveZombie() {
    if (this.x < player.x) {
      this.x += this.speed;
    }
    if (this.x > player.x) {
      this.x -= this.speed;
    }
    if (this.y < player.y) {
      this.y += this.speed;
    }
    if (this.y > player.y) {
      this.y -= this.speed;
    }
  }
}
