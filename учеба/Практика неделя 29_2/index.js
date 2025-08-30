
let player = document.getElementById('player');
//Хранение текущей запущеной анимации
let animation;
//Номер анимации
let animationNum = 0;
//Текущий кадр проигрываемый анимацией
let curFrame = 1;
//Доступные анимации
const animationName = ["Idle/Idle", "Running/Running"];
//Количество кадров в анимации
const lastFrame = [7, 8];

//Проигрывание анимации
function PlayAnimation() {
    player.src = `${animationName[animationNum]}${curFrame}.png`;
    NextFrame();
}

//Переключение следующего кадра
function NextFrame() {
    if (curFrame < lastFrame[0])
        curFrame++;
    else
        curFrame = 1;
}

//Движение персонажа
let scale = 1;
let golemPos = 0;
let direction = 0;
//left move direction = -1 
//right move direction  = 1 
//idle direction  = 0 
function MoveCharacter() {
    //Автоматическая остановка персонажа
    //В зависимости от разрешения экрана изменяем диапазон движения персонажа
    //Для 1920x1080 это значение 0-1400
    if ((direction > 0 && golemPos >= 1400) || (direction < 0 && golemPos <= 0)) {
        direction = 0;
        SetAnimation(0, scale, direction);
    }
    //Движение в выбранном направлении
    else
        golemPos += direction;
    //Двигаем персонажа
    player.style.transform = `translate(${golemPos}px,200px) scale(${scale},1)`;
}
let playerAnimation = setInterval(MoveCharacter, 10);

//Установка анимации
function SetAnimation(number, newScale, newDirection) {
    if(stopBoolean){
        scale = newScale;
        direction = newDirection;
        animationNum = number;
        curFrame = 1;
        clearInterval(animation);
        animation = setInterval(PlayAnimation, 100);
    }
    
}
let stopBoolean = true;

//Первоначальный запуск анимации
SetAnimation(0, 1, 0);

//Камень
let rock;

function CreateNewRock() {
    //Создаём камень
    rock = document.createElement("img");
    //Добавляем камню класс
    rock.className = 'rock';
    //Ссылка на изображение
    rock.src = 'Rocks/Rock.png';
    //Альтернативное отоброжение
    rock.alt = 'Камень';
    //Захватываем лемент body
    let body = document.getElementById('body');
    //Помещаем камень в body
    body.appendChild(rock);
}
//Создаём камень
CreateNewRock()

let rockRotation = 0;
let rockPositionX = 0;
let rockPositionY = 0;

//Двигаем камень
function MoveRock() {
    //Переносим камень вверх если он упал достаточно низко
    if (rockPositionY >= 500) {
        //случайное число от 0 до 1600
        rockPositionX = Math.floor(Math.random() * (1601));
        console.log(rockPositionX);
        rockPositionY = 0;
        currentScore++;
        score();
    }
    //Падение камня
    else {
        //Опускаем камень
        rockPositionY += 2;
        //Вращаем камень
        rockRotation++;
        rock.style.transform = `translate(${rockPositionX}px,${rockPositionY}px) rotate(${rockRotation}deg)`;
    }
}
//Двигаем камень
let rockAnimation = setInterval(MoveRock, 10);
let info = document.getElementById("info");
let currentScore = 0;
let bestScore = 0;

function score(){
    if(currentScore > Number(localStorage.getItem("saveResult"))){
        localStorage.setItem('saveResult', currentScore);
    }
    bestScore = localStorage.getItem("saveResult") || 0;
    info.innerHTML = `Счет: ${currentScore}. Лучший результат: ${bestScore}.`;
}
score();
let checkColosion = setInterval(colosion, 10);
function Stop(){
    clearInterval(animation);
    clearInterval(rockAnimation);
    clearInterval(playerAnimation);
    clearInterval(checkColosion);
    stopBoolean = false;
};
rockPositionX + 50
function colosion(){
    if(Math.abs(((golemPos + 300) - (rockPositionX + 50)) < 150) && rockPositionY < 800 && rockPositionY > 200){
        Stop();
    }
};