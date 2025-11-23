class Obstacle {
  constructor(game, x) {
    this.game = game;
    this.image = document.getElementById("smallGears");
    this.gearNumber = Math.floor(Math.random() * 4);
    this.spriteWidth = 120;
    this.spriteHeight = 120;
    this.scaledWidth = this.spriteWidth * this.game.ratio;
    this.scaledHeight = this.spriteHeight * this.game.ratio;
    this.x = x;
    this.y = Math.random() * (this.game.height - this.scaledHeight);
    this.speedY =
      Math.random() < 0.5 ? -1 * this.game.ratio : 1 * this.game.ratio;
    this.markedForDeletion = false;
    this.collisionX;
    this.collisionY;
    this.collisionRadius = this.scaledWidth * 0.5;
  }

  draw() {
    // Draw Any Random Gear from the Gear Sprite Sheet
    this.game.ctx.drawImage(
      this.image,
      this.gearNumber * this.spriteWidth,
      0,
      this.spriteWidth,
      this.spriteHeight,
      this.x,
      this.y,
      this.scaledWidth,
      this.scaledHeight
    );
    // this.game.ctx.beginPath();
    // this.game.ctx.arc(
    //   this.collisionX,
    //   this.collisionY,
    //   this.collisionRadius,
    //   0,
    //   Math.PI * 2
    // );
    // this.game.ctx.stroke();
  }
  update() {
    this.collisionX = this.x + this.scaledWidth * 0.5;
    this.collisionY = this.y + this.scaledHeight * 0.5;

    this.x -= this.game.speedX;
    this.y += this.speedY;
    if (!this.game.gameOver) {
      if (this.y <= 0 || this.y >= this.game.height - this.scaledHeight) {
        this.speedY *= -1;
      }
    } else {
      this.speedY += 0.2;
    }

    if (this.isOffScreen()) {
      this.markedForDeletion = true;
      this.game.obstacles = this.game.obstacles.filter(
        (obstacle) => !obstacle.markedForDeletion
      );
      this.game.score++;
      if (this.game.obstacles.length <= 0) {
        this.game.gameOver = true;
      }
    }
    if (this.game.checkCollision(this, this.game.player)) {
      this.game.player.collided = true;
      this.game.gameOver = true;
      this.game.player.stopDash();
    }
  }
  resize() {
    this.scaledWidth = this.spriteWidth * this.game.ratio;
    this.scaledHeight = this.spriteHeight * this.game.ratio;
    this.collisionX = this.x + this.scaledWidth * 0.5;
    this.collisionY = this.y + this.scaledHeight * 0.5;
    this.collisionRadius = this.scaledWidth * 0.5;
  }
  isOffScreen() {
    return this.x + this.scaledWidth < 0 || this.y > this.game.height;
  }
}
