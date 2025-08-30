const img = document.getElementsByClassName('img');
const div = document.getElementsByClassName('div');
let golemAmount = 1;
function btn(button) {
    if (golemAmount<5){
        let newGolem = img[0].cloneNode(true);
        golemAmount++;
        div[0].appendChild(newGolem); 
    }
    else button.style.backgroundColor = "red";
}


