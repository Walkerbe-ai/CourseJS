alert("Игра Чет - нечет\nКомпьютер загадывает число от 1 до 100,\nа игрок должен угадать. Четное оно или нет");

let computerVariant = Math.floor(Math.random() * 100);
let chetnechet;
if(computerVariant%2 == 0) chetnechet = "чет";
else chetnechet ="нечет";
let player = Number(prompt('Теперь можно угадывать'));
alert(`Ваш выбор: ${player}`);
if(player == chetnechet)alert("Вы победили!");
else alert("Вы проиграли");