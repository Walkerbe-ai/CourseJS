function calculateOptimalChange(amount) {
  const denominations = [50, 10, 5, 1];
  let remainingAmount = amount;
  const change = {};
  for (const denomination of denominations) {
    const numberOfCoins = Math.floor(remainingAmount / denomination);
    if (numberOfCoins > 0) {
      change[denomination] = numberOfCoins;
      remainingAmount -= numberOfCoins * denomination;
    }
  }
  return change;
}
const amountToConvert = parseInt(prompt("Введите число для конвертации:"));
const optimalChange = calculateOptimalChange(amountToConvert);
alert("Оптимальная комбинация монет:");
for (const denomination in optimalChange) {
  alert(`${denomination} рублей: ${optimalChange[denomination]} монет`);
}