const button = document.querySelector("button");
  const case1 = document.getElementById('case1');
  const case2 = document.getElementById('case2');
  const case3 = document.getElementById('case3');
  const statusText = document.getElementById('status');
  const scoreText = document.getElementById('score');

  let wins = 0;
  let losses = 0;
  let gameState = "start";
  let openedChests = 0;
  let victoryAchieved = false;

  function startGame(){
    button.textContent = 'Недоступно';
    button.style.color = 'red';
    case1.src = "res/Chest_1.png";
    case2.src = "res/Chest_1.png";
    case3.src = "res/Chest_1.png";
    statusText.textContent = "";
    gameState = "start";
    openedChests = 0;
    victoryAchieved = false;
    updateScore();
  }

  function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min);
  }

  function openChest(chestNumber) {
    if (gameState === "start" && openedChests < 2 && !victoryAchieved) {
      const result = `res/Chest_${getRandomInt(2, 4)}.png`;
      document.getElementById(`case${chestNumber + 1}`).src = result;
      openedChests++;

      if (openedChests === 1 && result === "res/Chest_2.png") {
        losses++;
        gameState = "end";
        button.textContent = 'Начать заново';
        button.style.color = 'green';
        updateScore();
      }

      if (openedChests === 2) {
        setTimeout(function () {
          if (result === "res/Chest_2.png") {
            losses++;
          } else {
            statusText.textContent = "Выиграли!";
            wins++;
            victoryAchieved = true;
          }
          gameState = "end";
          button.textContent = 'Начать заново';
          button.style.color = 'green';
          updateScore();
        }, 2000);
      }
    } else if (gameState === "end") {
      startGame();
    }
  }

  function updateScore() {
    scoreText.textContent = `Побед: ${wins}, Поражений: ${losses}`;
  }