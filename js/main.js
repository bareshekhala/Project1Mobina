//* GLOBAL DOM ELEMENTS
const startScreenNode = document.querySelector("#start-screen");
const characterScreenNode = document.querySelector("#character-screen");
const gameScreenNode = document.querySelector("#game-screen");
const gameOverScreenNode = document.querySelector("#game-over-screen");
const chooseCharacterBtnNode = document.querySelector("#choose-character-btn");
const howToPlayBtnNode = document.querySelector("#howToPlay");
const startBtnNode = document.querySelector("#start-btn");
const pauseBtnNode = document.querySelector("#pause-btn");
const exitBtnNode = document.querySelector("#exit-btn");
const resumeBtnNode = document.querySelector("#resume-btn");
const gameBoxNode = document.querySelector(".GameBox");
const cards = document.querySelectorAll(".card");
const theVideo = document.querySelector("#game-video");

//* EVENT LISTENERS
let selectedHeroImgSrc = "./images/Archive/Faranak.png"; // default


cards.forEach((card) => {
  card.addEventListener("click", () => {
    cards.forEach((card) => {
      card.classList.remove("selected");
    });
    card.classList.add("selected");
  });
});
chooseCharacterBtnNode.addEventListener("click", () => {
  startScreenNode.style.display = "none";
  characterScreenNode.style.display = "flex";
});

startBtnNode.addEventListener("click", startGame);

exitBtnNode.addEventListener("click", () => {
  stopGame();
  gameScreenNode.style.display = "none";
  startScreenNode.style.display = "flex";
});

resumeBtnNode.addEventListener("click", () => {
  gameOverScreenNode.style.display = "none";
  characterScreenNode.style.display = "flex";
});

let isPaused = false;
pauseBtnNode.addEventListener("click", () => {
  if (!isPaused) {
    isPaused = true;
    pauseBtnNode.innerText = "Pause";
    theVideo.play();
  } else {
    isPaused = false;
    pauseBtnNode.innerText = "Resume";
    theVideo.pause();
  }
});

//* Keyboard controls
window.addEventListener("keydown", (event) => {
  if (playerObj && !isPaused) {
    if (event.key === "ArrowUp" || event.key === "w") {
      playerObj.moveUp();
    } else if (event.key === "ArrowDown" || event.key === "s") {
      playerObj.moveDown();
    }
  }
});

//* GLOBAL GAME VARIABLES
let playerObj = null; // the game has not starter, so there is no player
let enemiesArr = [];
let gameIntervalId = null;
let enemySpawnIntervalId = null;

//* GLOBAL GAME FUNCTIONS
function startGame() {
  characterScreenNode.style.display = "none";
  gameScreenNode.style.display = "flex";
stopGame()
  //2. add the initial elements
  playerObj = new Player(selectedHeroImgSrc);
  playerObj.createPlayer();
  //3. start the main interval of the game
  gameIntervalId = setInterval(gameLoop, Math.floor(1000 / 60));

  //4. create all other intervals
  enemySpawnIntervalId = setInterval(addNewEnemy, 2000);
}
function stopGame() {
  clearInterval(gameIntervalId);
  clearInterval(enemySpawnIntervalId);
  enemiesArr.forEach(enemy => {
    if (enemy.node) enemy.node.remove();
  });
    enemiesArr = [];
  if (playerObj && playerObj.node) {
    playerObj.node.remove();
    playerObj = null;
  }
}

function addNewEnemy() {
  if (isPaused) return;
  let randomPosY = Math.random() * (gameBoxNode.offsetHeight - 50);

  let enemyObj = new Enemy(randomPosY);
  enemiesArr.push(enemyObj);
}

function checkEnemyDespawn() {
  if (enemiesArr.length === 0) {
    return; // you don't need to check anything
  }

  if (enemiesArr[0].x <= 0 - enemiesArr[0].width) {
    // the first element arrived to the end of the screen, so, remove it
    //! TO remove an element from game we always remove it from both environments
    //! first, from the DOM
    enemiesArr[0].node.remove();
    //! second, from any JS structure that is checking it
    enemiesArr.splice(0, 1);
  }
}
function checkCollisionPlayerEnemy() {
  enemiesArr.forEach((enemyObj) => {
    if (checkCollision(playerObj, enemyObj)) {
      gameOver();
    }
  });
}

function gameOver() {
  gameScreenNode.style.display = "none";
  gameOverScreenNode.style.display = "flex";
}

function checkCollision(element1, element2) {
  return (
    element1.x < element2.x + element2.width &&
    element1.x + element1.width > element2.x &&
    element1.y < element2.y + element2.height &&
    element1.y + element1.height > element2.y
  ); // true if colliding, false if not colliding
}

function gameLoop() {
// console.log("this is running 60 times per second") // 60 fps

// automatic movements
// enemyObj.automaticMovementLeft()
enemiesArr.forEach((enemyObj) => {
  enemyObj.automaticMovementLeft();
});

// colision checks
checkCollisionPlayerEnemy();
// moment checks for when to delete element
checkEnemyDespawn();
// moment checks for when to add element
}
