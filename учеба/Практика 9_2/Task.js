function converterSymbol(symbol) {
    const list = {
      A: 1,
      B: 2,
      C: 3,
      D: 4,
      E: 5,
      F: 6,
      G: 7,
      H: 8,
    };
    return list[symbol];
  }
  
  function converterNumber(number) {
    const list = ["A", "B", "C", "D", "E", "F", "G", "H"];
    return list[number - 1];
  }
  
  function Pawn(X, Y) {
    this.name = "Пешка";
    this.X = X;
    this.Y = Y;
    this.infoNextStep = function () {
      if (this.X !== 8) {
        alert(`Допустимая позиция хода: ${converterNumber(this.X)}${this.Y + 1}.`);
      } else {
        alert("Допустимого хода нет.");
      }
    };
    this.nextStep = function (string) {
      if (string.length !== 2) {
        alert("Значение недопустимо");
        return false;
      }
      alert(`Выполняется ход на позицию: ${string}`);
      const positionX = converterSymbol(string[0]);
      const positionY = Number(string[1]);
      if (positionX === this.X && positionY > this.Y && positionY === this.Y + 1 && positionX <= 8) {
        alert(`Новая позиция фигуры: ${string}`);
        this.X = positionX;
        this.Y = positionY;
        return true;
      } else {
        alert(`Невозможно перейти на ${string}`);
        return false;
      }
    };
  }
  
  Pawn.prototype.currentPosition = function () {
    alert(`Текущая позиция: ${converterNumber(this.X)}${this.Y}`);
  };
  
  function createPawnList() {
    const pawnList = [];
    for (let i = 1; i <= 8; i++) {
      pawnList.push(new Pawn(i, 2));
    }
    return pawnList;
  }
  
  function printAvailablePieces(pawnList) {
    alert("Доступные фигуры на шахматной доске:");
  
    for (let i = 0; i < pawnList.length; i++) {
      const pawn = pawnList[i];
      alert(`${i + 1}. ${pawn.name} на позиции ${converterNumber(pawn.X)}${pawn.Y}`);
    }
  }
  
  function selectPawn(pawnList) {
    while (true) {
      printAvailablePieces(pawnList);
      const userInput = prompt("Выберите фигуру, введя номер пешки или координаты (или exit для выхода):");
  
      if (userInput.toLowerCase() === "exit") {
        return -1; 
      }
      if (userInput.length === 2) {
        const selectedPawn = pawnList.find(pawn => converterNumber(pawn.X) === userInput[0] && pawn.Y === Number(userInput[1]));
        if (selectedPawn) {
          return pawnList.indexOf(selectedPawn);
        } else {
          alert("Фигура с такими координатами не найдена. Пожалуйста, выберите другую фигуру.");
          continue;
        }
      }
      const selectedPawnNumber = parseInt(userInput);
      if (!isNaN(selectedPawnNumber) && selectedPawnNumber >= 1 && selectedPawnNumber <= pawnList.length) {
        return selectedPawnNumber - 1; 
      } else {
        alert("Некорректный выбор. Пожалуйста, введите номер пешки или координаты из списка.");
      }
    }
  }
  
  function playChess() {
    const pawnList = createPawnList();
    while (true) {
      const selectedPawnIndex = selectPawn(pawnList);
  
      if (selectedPawnIndex !== -1) {
        const selectedPawn = pawnList[selectedPawnIndex];
  
        selectedPawn.currentPosition();
        selectedPawn.infoNextStep();
  
        const moveInput = prompt("Введите новую позицию хода (или exit для выбора другой пешки):");
  
        if (moveInput.toLowerCase() === "exit") {
          continue; 
        }
  
        if (selectedPawn.nextStep(moveInput)) {
          alert("Ход выполнен успешно!");
        } else {
          alert("Не удалось выполнить ход.");
        }
      } else {
        alert("Вы выбрали выход или ввели некорректные данные.");
        break;
      }
    }
  }
  playChess();