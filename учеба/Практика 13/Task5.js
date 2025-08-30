let massiv = ['****', '*   ', '   *', '*  *', '  **'];
let result = {1: [2, 2, 2, 2, 2], 2: [0, 2, 0, 1, 0], 3: [0, 2, 4, 2, 0], 4: [3, 3, 0, 2, 2], 5: [0, 1, 0, 2, 0], 6: [0, 1, 0, 3, 0], 7: [0, 2, 2, 2, 2], 8: [0, 3, 0, 3, 0], 9: [0, 3, 0, 2, 0], 0: [0, 3, 3, 3, 0]};
let print = () => {
    let number = prompt('Введите число');
    for (let i = 0; i < 5; i++) {
        let line = '';
        for (let digit of number) {
            let num1 = result[digit][i];
            line += massiv[num1] + '  ';
        }
        console.log(line);
    }
}
print();