// //generator
// function* gen(){
//     console.log("start of genrator");
//     yield 1;
//     console.log("after first yield");
//     yield 2;
//     console.log("after second yield");
//     yield 3;
//     console.log("end of generator");

//     return "done";
// }
// const g = gen();
// console.log(g.next());
// console.log(g.next());
// console.log(g.next());
// console.log(g.next());

//Symbols
var user  = {}
id1 = Symbol("id");
id2 = Symbol("id");

console.log(id2 === id1);
user[id1] = 101;
user[id2] = 102;

console.log(user[id1]);
console.log(user[id2]);