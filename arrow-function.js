// function expresseion 
const add = function (num1 , num2){
    const result = num1 + num2;
    return result;
}

//arrow function single line
const add2 = (n1, n2) => n1 + n2; //return total;

//arrow function multi-line
const add3 = (n1, n2) => {
 return `${n1 + n2}`; //use templete
}  

const result = add3(5, 4)
console.log(result)