let steps = Number(prompt(`Введите количество ступенек:`))
let count = (variants) => {
let countVariant
    switch(variants){
        case 1:
            countVariant = 1
            break;    
        case 2:
            countVariant = 2
            break;   
        case 0:
            countVariant = 0
            break; 
    }
    if(countVariant != undefined){
    return countVariant
    }
return count(variants - 1) + count(variants - 2)
}
alert(`Подняться по лестнице из ${steps} ступенек можно ${count(steps)} способами`)