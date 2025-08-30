let list = ["Камень", "ножницы", "бумага"];

let player = {
name: 'Name',
option: 0,
points: 0}
function computerChoice() {
    let randomIndex = Math.floor(Math.random() * 3);
    return list[randomIndex];
    }
let player1 = structuredClone(player);
let player2 = structuredClone(player);

function selectOption(player){
    player.option = parseInt(prompt("0 - Камень/1 - Ножницы/2 - Бумага"));
    alert(`${player.name} выбрал(а) ${list[player.option]}`);
}
function compareResult(player1, player2){
if((player1.option == 0 && player2.option == 1)||
(player1.option == 1 && player2.option == 2)||
(player1.option == 2 && player2.option == 0)){
    player1.points++;
    alert(`Победил ${player1.name} выбрав ${list[player1.option]}, ${player2.name} выбрал(а) ${list[player2.option]}`);
    alert(`Счет\n${player1.name}:${player1.points}\n${player2.name}:${player2.points}`);}
else if((player2.option == 0 && player1.option == 1)||
(player2.option == 1 && player1.option == 2)||
(player2.option == 2 && player1.option == 0)){
    player2.points++;
    alert(`Победил ${player2.name} выбрав ${list[player2.option]}, ${player1.name} выбрал(а) ${list[player1.option]}`);
    alert(`Счет\n${player1.name}:${player1.points}\n${player2.name}:${player2.points}`);}
else{player1.points++;
    player2.points++;
    alert(`Ничья ${player1.name} выбрал(а) ${list[player1.option]}, ${player2.name} выбрал(а) ${list[player2.option]}`);
    alert(`Счет\n${player1.name}:${player1.points}\n${player2.name}:${player2.points}`);} 
}
player1.name = prompt('Введите имя игрока 1');
player2.name = prompt('Введите имя игрока 2');
do{    
    selectOption(player1);
    selectOption(player2);
    compareResult(player1, player2);
}
while(player1.points != 10 || player2.points != 10)