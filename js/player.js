class Player {
  constructor(imageSource, weapon) {
    this.imageSource = imageSource;
    this.weapon = weapon;
  }

  createPlayer() {
    this.node = document.createElement("img");
    this.node.src = this.imageSource;
    this.x = 60;
    this.y = 160;
    // this.y = gameBoxNode.offsetHeight / 2
    this.height = 150;
    this.width = 150;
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
    this.node.style.top = `${this.y}px`; // ! every time we adjust a numerical value from the object, we need to adjust the DOM
  }

  moveDown() {
    console.log(this.y + this.height, gameBoxNode.offsetHeight);
    if (this.y + this.height >= gameBoxNode.offsetHeight) {
      return;
    }

    this.y += 20;
    this.node.style.top = `${this.y}px`;
  }
}
