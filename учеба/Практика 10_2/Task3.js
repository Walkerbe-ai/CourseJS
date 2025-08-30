let massiv = [];
let randomRange = (min, max) => Math.floor(Math.random()*(max+1-min)+min);
let info = flight => console.log(`Номер рейса: ${flight[0]} отправится в ${flight[1]}-${flight[2]} время в пути: ${flight[3]}-${flight[4]}.`);
for(let i = 0; i < randomRange(1,30); i++){
    let list = [randomRange(1,30), randomRange(0,24), randomRange(0,59), randomRange(2,48),randomRange(0,59)];
    massiv.push(list);
    info(list);
}
console.log(massiv);