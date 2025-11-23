class Player {
  constructor(game) {
    this.game = game;
    this.image = document.getElementById("player");
    this.x = 50;
    this.y;
    this.spriteWidth = 200;
    this.spriteHeight = 200;
    this.width;
    this.height;
    this.speedY;
    this.flapSpeed;
    this.collisionX;
    this.collisionY;
    this.collisionRadius;
    this.collided;
    this.energy = 20;
    this.maxEnergy = 40;
    this.minEnergy = 5;
    this.dashing = false;
    this.barSize = 5;
    this.frameState = 2;
  }
  draw() {
    //Extracting And Rendering The First Frame In the Player Sprite Sheet
    this.game.ctx.drawImage(
      this.image,
      0,
      this.frameState * this.spriteWidth,
      this.spriteWidth,
      this.spriteHeight,
      this.x,
      this.y,
      this.width,
      this.height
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
    this.collisionY = this.y + this.height * 0.5;
    this.y += this.speedY;
    if (!this.isTouchingBottom() && !this.dashing) {
      this.speedY += this.game.gravity;
    } else {
      this.speedY = 0;
    }
    // bottom boundary
    if (this.isTouchingBottom()) {
      this.y = this.game.height - this.height;
    }

    //Increase Energy Over Time Per Animation Frame
    this.handleEnergy();
  }
  resize() {
    this.width = this.spriteWidth * this.game.ratio;
    this.height = this.spriteHeight * this.game.ratio;
    this.y = this.game.height * 0.5 - this.height * 0.5;
    this.speedY = -8 * this.game.ratio;
    this.flapSpeed = 7 * this.game.ratio;
    this.barSize = Math.floor(5 * this.game.ratio);

    this.collisionX = this.x + this.width * 0.5;
    this.collisionRadius = this.width * 0.32;
  }
  handleEnergy() {
    if (this.energy < this.maxEnergy && !this.dashing) {
      this.energy += 0.07;
    } else if (this.dashing) {
      this.energy -= 0.35;
      if (this.energy <= 0) {
        this.energy = 0;
        this.stopDash();
      }
    }
  }
  startDash() {
    if (this.energy >= this.minEnergy) {
      this.dashing = true;
      this.game.speedX = this.game.maxSpeed;
    }
  }
  stopDash() {
    this.dashing = false;
    this.game.speedX = this.game.minSpeed;
  }
  isTouchingBottom() {
    return this.y >= this.game.height - this.height;
  }
  isTouchingTop() {
    return this.y <= 0;
  }
  fly() {
    this.stopDash();
    if (!this.isTouchingTop()) {
      this.speedY = -this.flapSpeed;
    }
    this.wingsDown();
  }
  wingsUp() {
    this.frameState = 1;
  }
  wingsDown() {
    this.frameState = 2;
  }
  wingsDash() {
    this.frameState = 4;
  }
  wingsIdle() {
    this.frameState = 0;
  }
}
