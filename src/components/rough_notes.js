const arrNum = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// filtering out even numbers
const evenNum = arrNum.filter((num) => num % 2 === 0);
console.log(evenNum);

// filtering out odd numbers
const oddNum = arrNum.filter((num) => num % 2 !== 0);
console.log(oddNum);