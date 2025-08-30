let login = prompt(('Введите вашу фамилию'), '');
let password = prompt(('Введите ваш имя'), '');
let loginre = prompt(('Введите заново ваш отчество'), '');
let passwordre = prompt(('Введите заново ваш возраст'), '');

let condition2 = confirm(`Ваша фамилия: ${login}\n
Ваше имя:${password}\n
Ваше отчество: ${loginre}\n
Ваш возраст: ${passwordre}\nДанные верны?`);

if (condition2) alert(`"Данные сохранены"`);
else alert(`"Повторите ввод"`);