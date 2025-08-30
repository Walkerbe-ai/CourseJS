const persons = document.getElementsByClassName('personaj');
const empty = document.getElementsByClassName('areaAnimation')[0];
const list = ['Goblin', 'Golem', 'Minotaur'];
const list2 = ['Idle', 'Kick', 'Walk'];

let timer = 0;
let characterNum = 0;
function imageClick(array){
    clearInterval(timer)
    characterNum = array;
    for (let i = 0; i < persons.length;i++) {
        if(i == array){
            persons[i].style.width = "500px";
            persons[i].style.height = "500px";
        }
        else{
            persons[i].style.width = "400px";
            persons[i].style.height = "400px";
        }
    }
    empty.src = `res/${list[array]}/Main.png`;
}

let frame = 0;
let startAnimation = function (num) {
    clearInterval(timer);
    timer = setInterval(function() {
        empty.src = `res/${list[characterNum]}/${list2[num]}/${list2[num]}${frame}.png`;
        frame = frame >= 4 ? 0: frame+1;
    }, 100);
}









