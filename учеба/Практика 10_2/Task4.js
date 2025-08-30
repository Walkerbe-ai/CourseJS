let departure = [];
let randomRange = (min, max) => Math.floor(Math.random() * (max + 1 - min) + min);

let info = flight => console.log(`Номер рейса: ${flight[0]} отправится в ${flight[1]}-${flight[2]} время в пути: ${flight[3]}-${flight[4]}.`);

for (let i = 0; i < randomRange(1, 30); i++) {
  let list = [randomRange(1, 30), randomRange(0, 24), randomRange(0, 59), randomRange(2, 48), randomRange(0, 59)];
  departure.push(list);
  info(list);
}

let arrival = [];
let arrivalItem = departure => {
    let arriveOver = departure[1] + departure[3];
    let arriveMinute = departure[2] + departure[4];
    let arriveDays = 0;
  
    if (arriveMinute >= 60) {
      arriveOver += 1;
      arriveMinute -= 60;
    }
  
    while (arriveOver >= 24) {
      arriveDays += 1;
      arriveOver -= 24;
    }
  
    return [departure[0], arriveOver, arriveMinute, arriveDays, departure[3], departure[4]];
  };

let infoArrival = flight => {
  const arriveHour = flight[1] < 0 ? flight[1] + 24 : flight[1];
  const arriveMinute = flight[2] < 0 ? flight[2] + 60 : flight[2];
  console.log(`Номер рейса: ${flight[0]} прибудет в ${arriveHour}-${arriveMinute} время в пути: ${flight[3]}-${flight[4]}.`);
};

console.log();
for (let i = 0; i < randomRange(1, 30); i++) {
  let list = [randomRange(1, 30), randomRange(0, 24), randomRange(0, 59), randomRange(1, 48), randomRange(0, 59)];
  arrival.push(arrivalItem(list));
  infoArrival(list);
}