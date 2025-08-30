let login2,login,password2,password;
let user = {
    name: 'Аким', 
    surname: 'Мустафаев', 
    lastname: 'Ринатович',
    login: 'Akimichi',
    password: 'akim2004',
    infoname: function(){alert(`${user.name},${user.surname},${user.lastname}`);},
    logpas:function(){alert(`Логин: ${user.login}.\nПароль: ${user.password}`);},
    editlogpas:function(){
        do{
            login = prompt("Новый логин:");
            login2 = prompt("Подтвердите логин");
        }
        while(login!=login2)
        user.login = login;
        do{
            password = prompt("Новый пароль:");
            password2 = prompt("Подтвердите пароль");
        }
        while(password!=password2)
        user.password = password;
        user.logpas();
    }
};
user.editlogpas();
do{
let i = parseInt(prompt("Введите:\n1 - инфо о юзере.\n2 - инфо о логине и пароле.\n3 - сменить логин и пароль."));
if(i == 1){user.infoname();}
else if(i == 2){user.logpas();}
else if(i==3){user.editlogpas();}
else alert("Неверный ввод");
}while(confirm("Еще?"))