//* GLOBAL DOM ELEMENTS
const startScreenNode = document.querySelector("#start-screen");
const characterScreenNode = document.querySelector("#character-screen");
const gameScreenNode = document.querySelector("#game-screen");
const gameOverScreenNode = document.querySelector("#game-over-screen");
const gameWinScreenNode = document.querySelector("#win-screen");
const chooseCharacterBtnNode = document.querySelector("#choose-character-btn");
const howToPlayBtnNode = document.querySelector("#howToPlay");
const startBtnNode = document.querySelector("#start-btn");
const pauseBtnNode = document.querySelector("#pause-btn");
const exitBtnNode = document.querySelector("#exit-btn");
const winResumeBtnNode = document.querySelector("#win-resume-btn");
const resumeBtnNode = document.querySelector("#resume-btn");
const gameBoxNode = document.querySelector(".GameBox");
const cards = document.querySelectorAll(".card");
const homeNode = document.querySelector("#homebtn");
let userNode = document.querySelector("#mySubmit");
let nameNode = document.querySelector("#username");
let labelNode = document.querySelector("#label");
let lostNode = document.querySelector("#lostLand");
let firstScreenText = document.querySelector(".first-screen-text");

//const theVideo = document.querySelector("#game-video");

//* Game functionality
const scoreNode = document.querySelector("#score-display");
const livesNode = document.querySelector("#lives-display");
const timeNode = document.querySelector("#time-display");
const heartNode = document.querySelectorAll(".heart");

const audioNode = document.querySelector("#gameAudio");
//console.log(audioNode);
const musicbtnNode = document.querySelector("#pauseMusic");

//* EVENT LISTENERS
let selectedCharacter = cards[0].dataset.hero;
let selectedWeapon = cards[0].dataset.weapon;

cards.forEach((card) => {
  card.addEventListener("click", () => {
    cards.forEach((card) => {
      card.classList.remove("selected");
    });
    card.classList.add("selected");
    selectedCharacter = card.dataset.hero;
    selectedWeapon = card.dataset.weapon;

    // console.log(selectedCharacter);
    // console.log(selectedWeapon);
  });
});
let username;
userNode.addEventListener("click", () => {
  username = nameNode.value;

  if (username === "") {
    username = "Random Hero";
  }

  startBtnNode.innerText = `Let's Rise The Sun ${username}`;

  nameNode.style.display = "none";
  userNode.style.display = "none";
  labelNode.style.display = "none";

  let backBtn = document.createElement("button");
  backBtn.innerText = "Back";
  firstScreenText.appendChild(backBtn);
  backBtn.addEventListener("click", () => {
    nameNode.style.display = "block";
    userNode.style.display = "block";
    labelNode.style.display = "block";
    nameNode.value = "";
    username = "";
    startBtnNode.innerText = "Let's Rise The Sun";

    backBtn.remove();
  });
});

//console.log(username)

chooseCharacterBtnNode.addEventListener("click", () => {
  startScreenNode.style.display = "none";
  characterScreenNode.style.display = "flex";
});

startBtnNode.addEventListener("click", startGame);
homeNode.addEventListener("click", () => {
  characterScreenNode.style.display = "none";
  startScreenNode.style.display = "flex";
});

exitBtnNode.addEventListener("click", () => {
  stopGame();
  gameScreenNode.style.display = "none";
  startScreenNode.style.display = "flex";
});

resumeBtnNode.addEventListener("click", () => {
  gameOverScreenNode.style.display = "none";
  characterScreenNode.style.display = "flex";
});

winResumeBtnNode.addEventListener("click", () => {
  gameWinScreenNode.style.display = "none";
  characterScreenNode.style.display = "flex";
});

musicbtnNode.addEventListener("click", () => {
  console.log("clicked");

  if (audioNode.paused) {
    audioNode.play();
    musicbtnNode.innerText = "Stop 🎶 ";
  } else {
    audioNode.pause();
    musicbtnNode.innerText = "Start 🎶";
  }
});

let isPaused = false;
pauseBtnNode.addEventListener("click", () => {
  if (!isPaused) {
    isPaused = true;
    pauseBtnNode.innerText = "Resume";
    theVideo.play();
  } else {
    isPaused = false;
    pauseBtnNode.innerText = "Pause";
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
    } else if (event.code === "Space") {
      shoot();
    }
  }
});

//* GLOBAL GAME VARIABLES
let playerObj = null;
let enemiesArr = [];
let gameIntervalId = null;
let enemySpawnIntervalId = null;
let enemyWSpawnIntervalId = null;
let weaponsArr = [];
let difficultyIntervalId = null;
let timeIntervalId = null;

let score = 0;
let lives = 4;
let enemySpeed = 3.3;
let spawnRate = 2000;

//* GLOBAL GAME FUNCTIONS
function startGame() {
  characterScreenNode.style.display = "none";
  gameScreenNode.style.display = "flex";
  stopGame();
  score = 0;
  lives = 4;
  enemySpeed = 3;
  spawnRate = 2000;
  isPaused = false;
  pauseBtnNode.innerText = "Pause";
  reset();

  playerObj = new Player(selectedCharacter);
  playerObj.createPlayer();

  gameIntervalId = setInterval(gameLoop, Math.floor(1000 / 60));
  enemySpawnIntervalId = setInterval(addNewEnemy, spawnRate);
  enemyWSpawnIntervalId = setInterval(addNewEnemyW, 10000);
  difficultyIntervalId = setInterval(() => {
    if (isPaused) return;
    increaseDifficulty();
  }, 10000);
  timeIntervalId = setInterval(() => {
    if (isPaused) return;
    timeRemaining--;
    timerDisplay();
    if (timeRemaining === 0) {
      gameWin();
    }
  }, 1000);
}
function gameWin() {
  stopGame();
  const winMessage = document.querySelector("#winMessage");
  winMessage.innerHTML = `
    <h2 style="font-size:60px;">🏆 Well Done, ${username}!</h2>
    <p style="font-size:40px;">Your Score: ${score}</p>
  `;
  gameScreenNode.style.display = "none";
  gameWinScreenNode.style.display = "flex";
}
function stopGame() {
  clearInterval(gameIntervalId);
  clearInterval(enemySpawnIntervalId);
  clearInterval(difficultyIntervalId);
  clearInterval(timeIntervalId);
  clearInterval(enemyWSpawnIntervalId);

  enemiesArr.forEach((enemy) => {
    if (enemy.node) enemy.node.remove();
  });
  enemiesArr = [];
  if (playerObj && playerObj.node) {
    playerObj.node.remove();
    playerObj = null;
  }

  weaponsArr.forEach((weapon) => {
    if (weapon.node) weapon.node.remove();
  });
  weaponsArr = [];
}

function gameOver() {
  stopGame();
  gameScreenNode.style.display = "none";
  gameOverScreenNode.style.display = "flex";
  lostNode.innerText = `You Lost Your Land ${username}`;
}
function reset() {
  score = 0;
  lives = 4;
  timeRemaining = 120;
  enemySpeed = 3;
  spawnRate = 2000;
  isPaused = false;
  pauseBtnNode.innerText = "Pause";
  timerDisplay();
  scoreDisplay();
  livesDisplay();
}
function scoreDisplay() {
  scoreNode.innerText = `Score: ${score}`;
}

function livesDisplay() {
  heartNode.forEach((heart, index) => {
    if (index < lives) {
      heart.style.display = "flex";
    } else {
      heart.style.display = "none";
    }
  });
}
function timerDisplay() {
  const minutes = Math.floor(timeRemaining / 60)
    .toString()
    .padStart(2, "0");

  const seconds = (timeRemaining % 60).toString().padStart(2, "0");

  timeNode.innerText = `Time: ${minutes}:${seconds}`;
}

function shoot() {
  //console.log(selectedWeapon);

  let weapon = new Weapon(
    playerObj.x + playerObj.width - 60,
    playerObj.y + playerObj.height / 2 - 70,
    selectedWeapon,
  );

  weaponsArr.push(weapon);
}

function addNewEnemy() {
  if (isPaused) return;
  let randomPosY = Math.random() * (gameBoxNode.offsetHeight - 200);
  let randomImage = enemyImages[Math.floor(Math.random() * enemyImages.length)];
  let enemyObj = new Enemy(randomImage, randomPosY);
  enemyObj.speed = enemySpeed;
  enemiesArr.push(enemyObj);
}
function addNewEnemyW() {
  //console.log("Wave enemy!");

  if (isPaused) return;
  let randomPosY = Math.random() * (gameBoxNode.offsetHeight - 200);
  let enemyWObj = new EnemyW(randomPosY);
  enemyWObj.speed = enemySpeed;
  enemiesArr.push(enemyWObj);
}
function checkDespawn() {
  if (enemiesArr.length === 0) {
    return;
  }
  if (enemiesArr[0].x <= 0 - enemiesArr[0].width) {
    enemiesArr[0].node.remove();
    enemiesArr.splice(0, 1);
  }
  if (weaponsArr.length === 0) {
    return;
  }
  if (weaponsArr.length > 0 && weaponsArr[0].x >= gameBoxNode.offsetWidth) {
    weaponsArr[0].node.remove();
    weaponsArr.splice(0, 1);
  }
}

function checkCollisionPlayerEnemy() {
  for (let i = 0; i < enemiesArr.length; i++) {
    if (checkCollision(playerObj, enemiesArr[i])) {
      lives--;
      livesDisplay();
      enemiesArr[i].node.remove();
      enemiesArr.splice(i, 1);
      i--;
      if (lives === 0) {
        gameOver();
        break;
      }
    }
  }
}
function checkCollisionWeaponEnemy() {
  for (let j = 0; j < weaponsArr.length; j++) {
    for (let m = 0; m < enemiesArr.length; m++) {
      if (checkCollision(weaponsArr[j], enemiesArr[m])) {
        //if (checkCollision(weaponsArr[j], enemiesArr[m])) {
        //console.log("HIT!");}
        enemiesArr[m].node.remove();
        enemiesArr.splice(m, 1);
        weaponsArr[j].node.remove();
        weaponsArr.splice(j, 1);
        score += 10;
        scoreDisplay();
        j--;
        break;
      }
    }
  }
}
function increaseDifficulty() {
  enemySpeed += 0.5;
  if (spawnRate > 600) {
    spawnRate -= 200;
    clearInterval(enemySpawnIntervalId);
    enemySpawnIntervalId = setInterval(addNewEnemy, spawnRate);
  }
}

function checkCollision(element1, element2) {
  // Adding buffers to reduce the bounding boxes (hitboxes) since the images
  // have transparent areas and use object-fit: contain.
  const pBufferX = element1.width * 0.45;
  const pBufferY = element1.height * 0.5;
  const eBufferX = element2.width * 0.23;
  const eBufferY = element2.height * 0.2;

  const rect1 = {
    left: element1.x + pBufferX,
    right: element1.x + element1.width - pBufferX,
    top: element1.y + pBufferY,
    bottom: element1.y + element1.height - pBufferY,
  };

  const rect2 = {
    left: element2.x + eBufferX,
    right: element2.x + element2.width - eBufferX,
    top: element2.y + eBufferY,
    bottom: element2.y + element2.height - eBufferY,
  };

  return (
    rect1.left < rect2.right &&
    rect1.right > rect2.left &&
    rect1.top < rect2.bottom &&
    rect1.bottom > rect2.top
  );
}

function gameLoop() {
  if (isPaused) return;
  enemiesArr.forEach((enemyObj) => {
    enemyObj.automaticMovementLeft();
  });

  weaponsArr.forEach((weapon) => {
    weapon.move();
  });

  checkCollisionWeaponEnemy();
  checkDespawn();
  checkCollisionPlayerEnemy();
}
