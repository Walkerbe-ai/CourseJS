let shop = {
    'name' : '',
    'profit' : 0,
    'workers' : 0,
    'startWork' : 0,
    'endWork' : 0}
let randomRange = function(min, max){
    let number = Math.floor(Math.random()*(max-min+1)+min);
    return number;}
let shop1 = structuredClone(shop);
let shop2 = structuredClone(shop);
let shop3 = structuredClone(shop);
let shop4 = structuredClone(shop);
let shops = [shop1,shop2,shop3,shop4];
let setParametrs = function(shop){
    shop.name = prompt('Введите название магазина');
    shop.profit = randomRange(10000,50000);
    shop.workers = randomRange(10,50);
    shop.startWork = randomRange(6,10);
    shop.endWork = randomRange(20,24);
    alert(`${shop.name}\nКоличество сотрудников: ${shop.workers}\nРабочее время: ${shop.startWork}-${shop.endWork}\nПрибыль: ${shop.profit}`);}
for(let i = 0; i < shops.length; i++)
{
    setParametrs(shops[i]);
}
let findBestProfit = function(){
    let shopNum = 0;
    for(let i = 1; i < shops.length; i++)
    {
        if(shops[i].profit > shops[shopNum].profit)
        {
            shopNum = i;
        }
    }
    alert(`Магазин с наивысшей прибылью ${shops[shopNum].name} - ${shops[shopNum].profit}`);}
findBestProfit();