const randomInt = (min, max) => Math.floor(Math.random() * (max + 1 - min) + min);

function Map(name) {
    this.player = name,
    this.width = ["А", "Б", "В", "Г", "Д", "Е", "Ж", "З", "И", "К"],
    this.height = [" 1", " 2", " 3", " 4", " 5", " 6", " 7", " 8", " 9", "10"],
    this.enableShips = [4, 3, 2, 1],
    this.setShips = [0, 0, 0, 0],
    this.map = []
    this.init = function () {
        for (var i = 0; i < this.height.length; i++) {
            var line = [];
            for (var j = 0; j < this.width.length; j++) {
                line[j] = "[ ]";
            }
            this.map[i] = line;
        }
    }
    this.checkMap = function () {
        var player = this.player;
        var header = "   ";
        let field = "";
        for (var j = 0; j < this.height.length; j++) {
            var mapLine = "";
            for (var i = 0; i < this.width.length; i++) {
                mapLine += this.map[i][j];
                if (j == 0) {
                    header += ` ${this.width[i]} `;
                }
            }
            field += `${this.height[j]} ${mapLine}\n`;
        }
        console.log(`${player}\n${header}\n${field}`);
    }
    this.checkPos = function (x, y) {
        if (x < 0 || x > this.width.length - 1 || y < 0 || y > this.height.length - 1) {
            return false;
        }
        for (var i = x - 1; i < x + 2; i++) {
            for (var j = y - 1; j < y + 2; j++) {
                if (i >= 0 && i <= this.width.length - 1 && j >= 0 && j <= this.height.length - 1) {
                    if (this.map[i][j] != "[ ]") {
                        return false;
                    }
                }
            }
        }
        return true;
    }
    this.plateShip = function (x, y, size, isHorizontal) {
        var posList = [];
        for (var i = 0; i < size; i++) {
            if (isHorizontal) {
                if (this.checkPos(x + i, y)) {
                    posList[i] = [x + i, y];
                } else {
                    return false;
                }
            } else {
                if (this.checkPos(x, y + i)) {
                    posList[i] = [x, y + i];
                } else {
                    return false;
                }
            }
        }
        for (var i = 0; i < posList.length; i++) {
            this.map[posList[i][0]][posList[i][1]] = "[o]";
        }
        return true;
    }
    this.startSetShips = function () {
        for (var i = 0; i < this.enableShips.length; i++) {
            while (this.enableShips[i] != this.setShips[i]) {
                if (this.plateShip(randomInt(0, this.width.length), randomInt(0, this.height.length), i + 1, randomInt(0, 1) == 0 ? true : false)) {
                    this.setShips[i]++;
                }
            }
        }
        this.checkMap();
    }
}
Map.prototype.convertToNumericCoordinates = function (coords) {
    const letter = coords[0].toUpperCase();
    const number = parseInt(coords.substring(1));

    const x = this.width.indexOf(letter);
    const y = number - 1;

    return { x, y };
};
Map.prototype.shoot = function (stepOfPlayer) {
    let posX;
    let posY;
    if (stepOfPlayer) {
        const input = prompt("Введите координаты в формате 'Б3':");

        if (!input || input.length < 2) {
            alert("Недопустимые координаты");
            return false;
        }

        const { x, y } = this.convertToNumericCoordinates(input);
        posX = x;
        posY = y;
    } else {
        do {
            posX = randomInt(0, this.width.length);
            posY = randomInt(0, this.height.length);
        } while (this.map[posX][posY] == "[x]" || this.map[posX][posY] == "[-]")

        alert(`Компьютер стреляет в ${this.width[posX]}${this.height[posY]}`)
    }

    if (isNaN(posX) || isNaN(posY) || posX < 0 || posX >= this.width.length || posY < 0 || posY >= this.height.length) {
        alert("Недопустимые координаты");
        return `Error`;
    }

    if (this.map[posX][posY] == '[o]') {
        this.map[posX][posY] = '[x]';
        console.clear();
        player.checkMap();
        computer.checkMap();
        alert('Попал');
        return 'Hit';
    }
    this.map[posX][posY] = '[-]';
    console.clear();
    player.checkMap();
    computer.checkMap();
    alert('Промах');
    return 'Miss';
};

Map.prototype.checkShips = function () {
    let playerShips = 0;
    let computerShips = 0;

    for (let i = 0; i < this.width.length; i++) {
        for (let j = 0; j < this.height.length; j++) {
            if (this.map[i][j] == '[o]') {
                if (this.player === "Player") {
                    playerShips++;
                } else {
                    computerShips++;
                }
            }
        }
    }

    if (playerShips === 0 && computerShips === 0) {
        return "Ничья - у обоих игроков нет кораблей.";
    } else if (playerShips === 0) {
        return "Игрок проиграл.";
    } else if (computerShips === 0) {
        return "Компьютер проиграл.";
    } else {
        return `У игрока: ${playerShips} кораблей, у компьютера: ${computerShips} кораблей.`;
    }
};

var player = new Map("Player");
player.init();
player.startSetShips();
var computer = new Map("Computer");
computer.init();
computer.startSetShips();

let checkTurn = true;
function nextTurn(result) {
    if (checkTurn) {
        if (result == "Miss") checkTurn = false;
    } else {
        if (result == "Miss") checkTurn = true;
    }
}

do {
    if (checkTurn) {
        let result = player.shoot(checkTurn);
        alert(result);
        alert(player.checkShips());
        nextTurn(result);
    } else {
        let result = computer.shoot(checkTurn);
        alert(result);
        alert(player.checkShips());
        nextTurn(result);
    }
} while (player.checkShips() !== "Игрок проиграл" && computer.checkShips() !== "Компьютер проиграл" && confirm("Продолжить дальше?"));