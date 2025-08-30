let golem = document.getElementById("golem"); 
let timer = 0; 
let currentFrame = 1; 
let frames = { Idle: 7, Running: 8, }; 
let startOfAnimation = function (storage, scale) { 
    console.log(storage, scale); 
    console.log(golem); 
    golem.style.transform = `translateY(200px) scaleX(${scale})`; 
    currentFrame = 1; clearInterval(timer); 
    timer = setInterval(function () { 
        currentFrame = currentFrame == frames[storage] ? 1 : currentFrame+1; 
        golem.src = `res/${storage}/${storage}${currentFrame}.png`; 
    }, 200); 
};