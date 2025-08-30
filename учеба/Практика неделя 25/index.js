document.addEventListener('DOMContentLoaded', function() {
    const display = document.querySelector('input[type="text"]');
    let operand1 = '0';
    let operator = ''; 
    let operand2 = '0'; 
    let isResultDisplayed = false;

    function handleClick(event) {
        console.log("Button clicked");
        const buttonValue = event.target.textContent;
        if (buttonValue === 'C') {
            operand1 = '0';
            operator = '';
            operand2 = '';
            display.value = operand1;
            isResultDisplayed = false;
            document.querySelector('.point').disabled = false;
        } else if (buttonValue === '=') {
            if (operator && operand2) {
                const result = eval(operand2 + operator + operand1);
                display.value = result;
                operand1 = result.toString();
                operator = '';
                operand2 = '';
                isResultDisplayed = true;
                document.querySelector('.point').disabled = false;
            }
        } else if (buttonValue === '+' || buttonValue === '-' || buttonValue === '*' || buttonValue === '/') {
            if (!operator && !isResultDisplayed) {
                if (operand1 === '0') {
                    display.value = operand1 + buttonValue;
                } else {
                    operand2 = operand1; 
                    operator = buttonValue;
                    operand1 = '';
                    display.value = operator; 
                    isResultDisplayed = false;
                }
                document.querySelector('.point').disabled = true;
            }
        } else if (buttonValue === '.') {
            if (!operand1.includes('.')) { 
                operand1 += '.';
                display.value = operand1;
            }
            isResultDisplayed = false;
        } else {
            if (isResultDisplayed) {
                operand1 = '';
                display.value = operand1;
                isResultDisplayed = false;
            }
            if (operand1 === '0') {
                operand1 = buttonValue;
            } else {
                operand1 += buttonValue;
            }
            display.value = operand1;
            document.querySelector('.point').disabled = false;
        }
    }
    

    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('click', handleClick);
    });
});
