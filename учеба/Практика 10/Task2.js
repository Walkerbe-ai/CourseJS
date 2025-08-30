let timeOfDay = -1;
do {
  timeOfDay = Number(prompt(`Введите время`));
} while (isNaN(timeOfDay) || timeOfDay < 0 || timeOfDay > 24);

let check = (message) => alert(`Сейчас на улице ${message}`);
let message = (timeOfDay >= 8 && timeOfDay <= 20) ? 'день' : 'ночь';
check(message);