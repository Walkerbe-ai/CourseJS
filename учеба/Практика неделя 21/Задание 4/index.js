// let body = document.getElementsByTagName('body')[0];
// body.style.backgroundColor = localStorage.getItem("body.style.backgroundColor");
// const buttons = document.getElementsByClassName('btn');
// for (let i = 0; i < buttons.length; i++) {
//     buttons[i].addEventListener('click',function()
//     {
//         body.style.backgroundColor = buttons[i].style.backgroundColor;
//         localStorage.setItem("body.style.backgroundColor", buttons[i].style.backgroundColor)
//     });
// }

const mysql = require('mysql');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '9sQecrJCyhh',
    database: 'manik',
    port: 3306
});

connection.connect((err) => {
    if (err) {
        console.error('Ошибка подключения к базе данных: ' + err.stack);
        return;
    }
    console.log('Успешное подключение к базе данных');
});

// connection.query('SELECT * FROM ваша_таблица', (err, rows) => {
//     if (err) throw err;
//     console.log('Данные из базы данных: ', rows);
// });