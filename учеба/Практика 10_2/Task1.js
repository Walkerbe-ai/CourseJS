​let Footballer = function (name, age) {
    this.name = name;
    this.age = Number(age)
}
let info = player => console.log(`Имя игрока: ${player.name}.Возраст игрока: ${player.age}`)
let list = []
let addition = (list, player) => {
   list.push(player)
}
let player1 = new Footballer("Месси", 40)
let player2 = new Footballer("Никита", 24)
addition(list, player1)
addition(list, player2)
for (let i = 0; i < list.length; i++){
    info(list[i])
}