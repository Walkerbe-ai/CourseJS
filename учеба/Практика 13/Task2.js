let arguments = function(unsurtedList, orderList){
    let resultList = [];
    for(let i = 0; i < orderList.length;i++ ){
        resultList[orderList[i]] = unsurtedList[i];
    }
    return resultList;
}
let unsurtedList1 = ['A','B','C','D','E','F','G','H','I'];
let orderList1 = [1, 3, 5, 4, 6, 8, 7, 0, 2];
console.log(arguments(unsurtedList1, orderList1));