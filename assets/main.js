class Game {
  constructor(canvas, context) {
    this.canvas = canvas;
    this.ctx = context;
    this.width = this.canvas.width;
    this.height = this.canvas.height;
    this.baseHeight = 720;
    this.ratio = this.height / this.baseHeight;
    this.background = new Background(this);
    this.player = new Player(this);
    this.obstacles = [];
    this.numOfObstacles = 23;
    this.gravity;
    this.speedX;
    this.score = 0;
    this.minSpeed;
    this.maxSpeed;
    this.gameOver = false;
    this.timer = 0;
    this.message1;
    this.message2;

    this.resize(window.innerWidth, window.innerHeight);

    window.addEventListener("resize", (e) => {
      this.resize(e.currentTarget.innerWidth, e.currentTarget.innerHeight);
    });

    // Keyboard, touch, and mouse input
    window.addEventListener("keydown", (e) => {
      if (e.key === "ArrowUp" || e.key === " " || e.key === "Enter") {
        this.player.fly();
      }
      if (e.key === "Shift") {
        this.player.startDash();
      }
      if (e.key.toLowerCase() === "r") {
        this.resize(window.innerWidth, window.innerHeight);
      }
    });

    window.addEventListener("touchstart", (e) => {
      this.player.fly();
    });

    window.addEventListener("mousedown", (e) => {
      this.player.fly();
    });
  }
  resize(width, height) {
    this.canvas.width = width;
    this.canvas.height = height;

    this.ctx.fillStyle = "red";
    this.ctx.textAlign = "right";
    this.ctx.font = "25px Bungee";
    this.ctx.lineWidth = 3;
    this.ctx.strokeStyle = "white";

    this.width = this.canvas.width;
    this.height = this.canvas.height;
    this.ratio = this.height / this.baseHeight;
    this.gravity = 0.15 * this.ratio;
    this.speedX = 4 * this.ratio;
    this.minSpeed = this.speedX;
    this.maxSpeed = this.minSpeed * 3;
    this.score = 0;
    this.gameOver = false;

    this.background.resize();
    this.player.resize();
    this.createObstacles();
    this.obstacles.forEach((obstacle) => obstacle.resize());
  }
  render(deltaTime) {
    if (!this.gameOver) this.timer += deltaTime;
    this.background.update();
    this.background.draw();
    this.player.update();
    this.player.draw();
    this.drawScore();
    this.obstacles.forEach((obstacle) => {
      obstacle.update();
      obstacle.draw();
    });
  }
  createObstacles() {
    this.obstacles = [];
    let firstX = this.baseHeight * this.ratio;
    let obstaclesSpacing = 600 * this.ratio;
    for (let i = 0; i < this.numOfObstacles; i++) {
      this.obstacles.push(new Obstacle(this, firstX + i * obstaclesSpacing));
    }
  }
  checkCollision(a, b) {
    const dx = a.collisionX - b.collisionX;
    const dy = a.collisionY - b.collisionY;
    const distance = Math.hypot(dx, dy);

    return distance <= a.collisionRadius + b.collisionRadius;
  }
  formatTimer() {
    return (this.timer / 1000).toFixed(1);
  }
  drawScore() {
    this.ctx.save();
    this.ctx.fillText(`Score: ${this.score}`, this.width - 20, 50);
    this.ctx.textAlign = "left";
    this.ctx.fillText(`Time: ${this.formatTimer()}`, 20, 50);
    if (this.gameOver) {
      if (this.player.collided) {
        this.message1 = "Getting Rusty?";
        this.message2 =
          "You Took " + this.formatTimer() + " seconds to collide!!";
      } else if (this.obstacles.length <= 0) {
        this.message1 = "Well Done!";
        this.message2 = "You Completed in " + this.formatTimer() + " seconds!!";
      }

      this.ctx.textAlign = "center";
      this.ctx.font = "50px Bungee";
      this.ctx.fillText(this.message1, this.width * 0.5, this.height * 0.5);
      this.ctx.font = "25px Bungee";
      this.ctx.fillText(
        this.message2,
        this.width * 0.5,
        this.height * 0.5 - 60
      );
      this.ctx.font = "25px Bungee";
      this.ctx.fillText(
        `Press "R" To Play Again!`,
        this.width * 0.5,
        this.height * 0.5 + 40
      );
    }

    if (this.player.energy >= this.player.maxEnergy) {
      this.ctx.fillStyle = "orange";
      this.ctx.strokeStyle = "black";
      this.ctx.lineWidth = 4;
    } else if (this.player.energy <= this.player.minEnergy) {
      this.ctx.fillStyle = "red";
      this.ctx.strokeStyle = "black";
      this.ctx.lineWidth = 2;
    } else {
      this.ctx.fillStyle = "yellow";
      this.ctx.strokeStyle = "black";
      this.ctx.lineWidth = 3;
    }
    for (let i = 0; i < this.player.energy; i++) {
      // Make the Bars Stack in the bottom left corner
      this.ctx.fillRect(
        10,
        this.height - 10 - this.player.barSize * (i * 1.3),
        this.player.barSize * 5,
        this.player.barSize
      );
    }

    this.ctx.restore();
  }
}

window.addEventListener("load", function () {
  const canvas = document.getElementById("canvas1");
  const ctx = canvas.getContext("2d");
  canvas.width = 720;
  canvas.height = 720;

  const game = new Game(canvas, ctx);

  let lastTime = 0;
  function animate(timeStamp) {
    const deltaTime = timeStamp - lastTime;
    lastTime = timeStamp;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    game.render(deltaTime);
    requestAnimationFrame(animate);
  }
  requestAnimationFrame(animate);
});
