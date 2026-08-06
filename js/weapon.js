class Weapon {
  constructor(x, y, imageSource) {
    this.node = document.createElement("img");
    this.node.src = imageSource;

    if (imageSource.includes("faranak")) {
      this.node.classList.add("faranakWeapon");
    }
    if (imageSource.includes("gord")) {
      this.node.classList.add("gordWeapon");
    }

    if (imageSource.includes("rostam")) {
      this.node.classList.add("rostamWeapon");
    }

    if (imageSource.includes("arash")) {
      this.node.classList.add("arashWeapon");
      console.log(this.node);
    }
    //console.log(this.node);
    this.x = x;
    this.y = y;

    this.width = 70;
    this.height = 70;
    this.speed = 8;

    this.node.style.position = "absolute";
    this.node.style.left = `${this.x}px`;
    this.node.style.top = `${this.y}px`;
    this.node.style.width = `${this.width}px`;
    this.node.style.height = `${this.height}px`;

    gameBoxNode.append(this.node);
  }

  move() {
    this.x += this.speed;
    this.node.style.left = `${this.x}px`;
  }
}
