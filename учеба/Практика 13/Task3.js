let numbers = [5, 3, 4, 6, 2, 9, 7];
let sortingOddNumbers = (listOfNumbers) => {
    let sortedNumbers = listOfNumbers
    for(let i = 0; i < listOfNumbers.length; i++){
        for(let j = 0; j < listOfNumbers.length; j++) {
            if(sortedNumbers[i]%2 == 1 && sortedNumbers[j]%2 == 1 && sortedNumbers[i] < sortedNumbers[j]){
                let tempNum = sortedNumbers[i];
                sortedNumbers[i] = sortedNumbers[j];
                sortedNumbers[j] = tempNum;
            }
        }
    }
   return sortedNumbers
}
console.log(numbers);
console.log(sortingOddNumbers(numbers));