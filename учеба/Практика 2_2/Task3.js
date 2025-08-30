let login = prompt(('Введите ваш логин'), '1');
let password = prompt(('Введите ваш пароль'), '1');
let loginre = prompt(('Введите заново ваш логин'), '2');
let passwordre = prompt(('Введите заново ваш пароль'), '2');
if(login == loginre && password == passwordre) alert(`Данные сохранены`);
else alert(`Повторите ввод данных`);