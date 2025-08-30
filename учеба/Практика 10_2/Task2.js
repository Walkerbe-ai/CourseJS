let massiv = [1,2,3,4,5,6,7,8,9,10];
let randomRange = (min, max) => Math.floor(Math.random()*(max+1-min)+min);
let random = list => {
    for(let i = 0;i < list.length;i++){
        let place = randomRange(0,list.length-1);
        let place2 = list[i];
        list[i] = list[place];
        list[place] = place2;
    }
return list;
}
let n = random(structuredClone(massiv));
console.log(n);