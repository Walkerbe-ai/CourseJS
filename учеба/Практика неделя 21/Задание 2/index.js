const buttons = document.getElementsByClassName('button');
for (let i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener('click',ResetColor); 
}
let baseColor = "gray";
let targetColor = "gray";
let buttonNum = 0;

function ResetColor(){
buttons[buttonNum].style.backgroundColor = baseColor;
console.log(baseColor);}

function getColor(button, num){
buttonNum = num;
button.style.backgroundColor = targetColor;
console.log(targetColor);
}

function saveColor(color){
targetColor = color;
console.log(targetColor);
}