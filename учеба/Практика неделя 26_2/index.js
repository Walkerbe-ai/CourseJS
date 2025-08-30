let display1 = document.getElementById('1');
let display2 = document.getElementById('2');
let display3 = document.getElementById('3');
let display4 = document.getElementById('4');

function Result(main, sub){
    if(sub.length !== 2){
       return ['Ошибка длины строки', "Повторите ввод"]; 
    }
    let res = '';
    let number = 0;
    for(let i = 0; i < main.length; i++){
        if(main[i] + main[i+1] === sub){
            res += `[${sub}]`;
            number += 1;
            i += 1;
        }
        else {
            res += main[i];
        }
    }
    return [res, number];
    
}

function Update(){
    let main = display1.value; 
    let sub = display2.value;
    let res = Result(main, sub);
    display3.value = res[0];
    display4.value = res[1];
}