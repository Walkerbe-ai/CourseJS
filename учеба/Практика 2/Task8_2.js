let num1 = 10;
let num2 = 20;
let num3 = 30;
let num4 = 40;

let result = 0;

if(num1>num2) result=num1-num2;
else result=num2-num1;
if(result>num2)result-=num3;
else result=num3-result;
if(result%num4==0)console.log("Четное");
else console.log(`Нечетное. Число которое нужное добавить для кратности: ${num4-result%num4}`);