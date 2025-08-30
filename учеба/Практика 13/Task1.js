function friends(list){
    let result = [];
    for(var i = 0; i < list.length; i++){
        if(list[i].length == 4){
           result.push(list[i]); }
    }
    return result;
}
let massiv  = [];
do{
let name = prompt("Введите имя: ");
massiv.push(name);
}
while(confirm("Продолжить?"))

alert(`Наши имена: ${massiv}`);
alert(`Друзья: ${friends(massiv)}`);