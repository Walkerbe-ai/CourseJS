let numberOne = Number(prompt("Введите первое число:"));  
let numberTwo = Number(prompt("Введите второе число:"));  
let operation = prompt("Введите оператор:");

let summ = (a,b) => a+b;
let substract = (a,b) => a-b;
let multiply = (a,b) => a*b;
let divide = (a,b) => a/b;

let result = 0;

switch(operation){
    case "+":
        result = summ(numberOne,numberTwo)
        break;
    case "-":
        result =substract(numberOne,numberTwo)
        break;
    case "*":
        result =multiply(numberOne,numberTwo)
        break;
    case "/":
        result = divide(numberOne,numberTwo)
        break;
    default: alert("Неверный оператор");
}
alert(`Результат: ${result}`);