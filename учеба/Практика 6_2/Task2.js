let numbers = [];
let index=0;
let summ = 0;
let num = 0;
do
{
numbers[index] = Number(prompt(`Введите число`));
index++;
}while(confirm(`Продолжить ввод`))
for(let i = 0; i < numbers.length; i++)
{
    summ = summ + numbers[i];
}
num = summ / numbers.length; // [12, 10, 15, 11]
alert(`Среднее значение: ${num}`);
let resultNum = numbers[0];
alert(`Список чисел: ${numbers}`);
for(let i = 1; i < numbers.length; i++)
{
    if(Math.abs(resultNum-num)>Math.abs(numbers[i]-num))
    {
        resultNum = numbers[i];
    }
}
alert(`Искомо число: ${resultNum}`);