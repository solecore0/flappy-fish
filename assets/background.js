class Background {
  constructor(game) {
    this.game = game;
    this.image = document.getElementById("background");
    this.x;
    this.width = 2400;
    this.height = this.game.baseHeight;
    this.scaledWidth;
    this.scaledHeight;
  }

  draw() {
    this.game.ctx.drawImage(
      this.image,
      this.x,
      0,
      this.scaledWidth,
      this.scaledHeight
    );
    this.game.ctx.drawImage(
      this.image,
      this.x + this.scaledWidth,
      0,
      this.scaledWidth,
      this.scaledHeight
    );

    if (this.game.canvas.width >= this.scaledWidth) {
      this.game.ctx.drawImage(
        this.image,
        this.x + this.scaledWidth * 2,
        0,
        this.scaledWidth,
        this.scaledHeight
      );
    }
  }
  update() {
    this.x -= this.game.speedX;
    if (this.x <= -this.scaledWidth) this.x = 0;
  }
  resize() {
    this.scaledHeight = this.height * this.game.ratio;
    this.scaledWidth = this.width * this.game.ratio;
    this.x = 0;
  }
}
