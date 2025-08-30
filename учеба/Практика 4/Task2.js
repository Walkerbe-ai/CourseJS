function month(a) {
  return a * 12;
}
function day(a) {
  return a * 30 * 12;
}
function hour(a) {
  return a * 24 * 30 * 12;
}
function minute(a) {
  return a * 60 * 24 * 30 * 12;
}

let a = parseFloat(prompt("Введите ваш возраст: "));
let conf = confirm("Перевести в месяцы?");
if (conf) {
  alert(`${month(a)} месяцев`);
}
conf = confirm("Перевести в дни?");
if (conf) {
  alert(`${day(a)} дней`);
}
conf = confirm("Перевести в часы?");
if (conf) {
  alert(`${hour(a)} часов`);
}
conf = confirm("Перевести в минуты?");
if (conf) {
  alert(`${minute(a)} минут`);
}
