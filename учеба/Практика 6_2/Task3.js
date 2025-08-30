let names1 = [];
let names2 = [];
let resultNames = [];
let index=0;
alert(`Необходимо заполнить список 1`);
do
{
names1[index] = prompt(`Имя`);
index++;
}while(confirm(`Продолжить ввод`))
index=0;
alert(`Необходимо заполнить список 2`);
do
{
names2[index] = prompt(`Имя`); 
index++;
}while(confirm(`Продолжить ввод`)) 
alert(`Список 1 - ${names1}\nСписок 2 - ${names2}`);
index = 0;
for(let i = 0; i < names1.length; i++){
    for(let j = 0; j < names2.length; j++)
    {
        if(names1[i] == names2[j])
        {
            resultNames[index] = names1[i];
            index++;
        }
    }
}
alert(`Список повторяющихся имён - ${resultNames}`);