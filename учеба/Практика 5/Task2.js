let n = [];
let i = 0;
let ale;
do{
n[i] = prompt("Введите хоть что для добавления в массив");
i++;
}while(confirm("Продолжаем?"))
alert(`Длина: ${n.length}.\nНаш массив:${n}`);