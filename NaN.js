/*
isNaN() কী করে?

isNaN() মানে → “is Not a Number” (মানে এটা কি number নয়?)।

এটা একটা ভ্যালু number এ কনভার্ট করার চেষ্টা করে।

যদি কনভার্ট করা যায় = false রিটার্ন করে (মানে এটা number)।

যদি কনভার্ট করা না যায় = true রিটার্ন করে (মানে এটা number না)।
*/

let x = '4';
console.log(isNaN(x)) //false cz x will change into number

console.log(isNaN('hello'));  // true (কারণ 'hello' কে number বানানো যায় না)
console.log(isNaN(100));      // false (কারণ 100 আসলেই number)
console.log(isNaN('100a'));   // true (কারণ '100a' valid number না)
