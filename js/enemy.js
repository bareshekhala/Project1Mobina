class Enemy {
  constructor(randomImage, randomY) {
    this.node = document.createElement("img");
    this.node.src = randomImage;
    gameBoxNode.append(this.node);

    this.x = gameBoxNode.offsetWidth;
    this.y = randomY;
    this.height = 200;
    this.width = 200;
    this.speed = 3;

    this.node.style.position = "absolute";
    this.node.style.left = `${this.x}px`;
    this.node.style.top = `${this.y}px`;
    this.node.style.height = `${this.height}px`;
    this.node.style.width = `${this.width}px`;
    this.node.style.zIndex = "5";
    this.node.style.objectFit = "contain";
  }
  //* all enemy methods will go here
  automaticMovementLeft() {
    this.x -= this.speed;
    this.node.style.left = `${this.x}px`;
  }
}

const enemyImages = [
  "./images/Archive/div.png",
  "./images/Archive/black.png",
  "./images/Archive/sepid.png",
];

class EnemyW extends Enemy {
  constructor(randomY) {
    super("./images/Archive/zahak.png", randomY);
    this.startY = this.y;
    this.angle = 0;
  }
  automaticMovementLeft() {
    this.angle += 0.1;
    this.y = this.startY + Math.sin(this.angle) * 60;
    this.x -= this.speed;
    this.node.style.left = `${this.x}px`;
    this.node.style.top = `${this.y}px`;
  }
}
