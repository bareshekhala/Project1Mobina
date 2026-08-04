class Player {
  constructor(imageSource, weapon) {
    this.imageSource = imageSource;
    this.weapon = weapon;
  }

  createPlayer() {
    this.node = document.createElement("img");
    this.node.src = this.imageSource;
    this.x = 0;
    this.y = 50;
    // this.y = gameBoxNode.offsetHeight / 2
    this.height = 300;
    this.width = 300;
    this.node.style.position = "absolute";
    this.node.style.left = `${this.x}px`;
    this.node.style.top = `${this.y}px`;
    this.node.style.height = `${this.height}px`;
    this.node.style.width = `${this.width}px`;
    this.node.style.zIndex = "5";
    this.node.style.objectFit = "contain";
    gameBoxNode.append(this.node);
  }

  //* all player methods will go here
  moveUp() {
    if (this.y <= 0) {
      return;
    }

    this.y -= 20;
    this.node.style.top = `${this.y}px`; 
  }

  moveDown() {
    console.log(this.y + this.height, gameBoxNode.offsetHeight);
    if (this.y + this.height >= gameBoxNode.offsetHeight + 50) {
      return;
    }

    this.y += 20;
    this.node.style.top = `${this.y}px`;
  }
}
