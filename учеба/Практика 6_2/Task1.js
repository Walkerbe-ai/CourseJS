let numbers = [];
let index=0;
do
{
numbers[index] = Number(prompt(`Введите число`)); 
index++;
}while(confirm(`Продолжить ввод`))

alert(`Не сортированный список: ${numbers}`);

for(let i = 0; i < numbers.length; i++){
    for(let j = 0; j < numbers.length; j++)
    {
        if(numbers[i] > numbers[j])
        {
            var tempNum = numbers[i];
            numbers[i] = numbers[j];
            numbers[j] = tempNum;
        }
    }    
}

alert(`Сортированный список: ${numbers}`);