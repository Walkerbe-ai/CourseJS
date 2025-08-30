let golem = document.getElementById("golem");

let timer = 0;
let currentFrame = 1;
let frames = {
    Idle: 7,
    Running: 8,
};
let scaleX = 1;
let golemPosition = 0;
let direction = 0;
let startOfAnimation = function (storage, scale) {
    scaleX = scale;
    direction = storage == `Idle` ? 0 : 1;
    currentFrame = 1;
    clearInterval(timer);
    timer = setInterval(function () {        
        currentFrame = currentFrame == frames[storage] ? 1 : currentFrame+1;
        golem.src = `res/${storage}/${storage}${currentFrame}.png`;
    }, 200); 
};
startOfAnimation('Idle', 1);
let maxRightPosition = window.innerWidth-600;
window.addEventListener('resize', ()=>{maxRightPosition = window.innerWidth-600;}, false);
let run = function () {
    if((golemPosition == 0 && direction * scaleX == -1) || (golemPosition == maxRightPosition && direction * scaleX == 1) ){
        direction = 0;
        startOfAnimation('Idle', scaleX);
    }
    golemPosition += direction * scaleX;
    golem.style.transform = `translate(${golemPosition}px,200px) scaleX(${scaleX})`;
};
setInterval(run, 10);
function moveRock() {
    let rocks = document.querySelectorAll(".rock");
    rocks.forEach(function(rock) {
        let posY = parseInt(rock.style.top) || 0; 
        let posX = parseInt(rock.style.left) || Math.random() * (window.innerWidth - 100); 
        let rotation = parseInt(rock.style.transform.replace(/[^\d.]/g, "")) || 0; 
        posY += 2; 
        rotation += 1;
        if (posY > window.innerHeight - 120) {
            posY = -100; 
            posX = Math.random() * (window.innerWidth - 100); 
        }
        rock.style.top = posY + "px";
        rock.style.left = posX + "px";
        rock.style.transform = `rotate(${rotation}deg)`;
    });
}
setInterval(moveRock, 15);