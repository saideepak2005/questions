//higher order functions
function operate( a, b , operation){
    return operation(a,b);
}
function add(a,b){
    return a + b;
}
function subtract(a,b){
    return a - b;
}   
console.log(operate(5,3,add));
console.log(operate(5,3,subtract));