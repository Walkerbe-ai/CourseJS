const generateBinaryDigit = () => Math.round(Math.random());
function findMaxLengthOfOnesSequence(N, binaryList) {
  let maxLength = 0;
  let currentLength = 0;
  for (let i = 0; i < N; i++) {
    if (binaryList[i] === 1) {
      currentLength++;
      maxLength = Math.max(maxLength, currentLength);
    } else {
      currentLength = 0;
    }
  }
  return maxLength;
}
const N = parseInt(prompt("Введите длину списка (число N):"));
const binaryList = Array.from({ length: N }, generateBinaryDigit);
alert(`Сгенерированный список: ${binaryList}`);
const maxLengthOfOnesSequence = findMaxLengthOfOnesSequence(N, binaryList);
alert(`Максимальная длина непрерывной последовательности единиц: ${maxLengthOfOnesSequence}`);