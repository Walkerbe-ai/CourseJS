function umn(a, b){
return a*b;
}
let conf;
do{
let a = parseFloat(prompt("Введите ширину: "));
let b = parseFloat(prompt("Введите длину: "));
let result = umn(a, b);
alert(`Площадь: ${result}`);
conf= confirm("Повторить?");
}
while(conf);