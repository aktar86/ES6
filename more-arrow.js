// 01
const discount = 5000 * 5 / 100;
console.log(discount);

//02
let amount = 5000;
let percent = 5;
let result = (amount * percent) / 100;
console.log(`${percent}% of ${amount} is ${result}`);

// 20% discount 
let totalAmount = 100;
let taxRate = 20;
let result2 = (totalAmount * taxRate) / 100;
console.log(result2);


const getTax = (totalAmount, taxRate) => totalAmount * taxRate / 100;
const fResult = getTax(100, 40);
console.log(fResult)
