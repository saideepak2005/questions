// // Using Prototypes
// function Person(name){
//     this.name = name;
// }
// Person.prototype.greet = function(){
//     console.log("Hello "+this.name);
// }
// function Student(name , course){
//     Person.call(this , name);
//     this.course = course;
// }
// Student.prototype = Object.create(Person.prototype);
// var s = new Student(" Sai", "FSD");
// s.greet();

// Using Classes

class person{
    constructor(name){
        this.name= name;
    }
    greet(){
        console.log("Hello "+this.name);
    }
}
class Student extends person{
    constructor(name , course){
        super(name);
        this.course = course;
    }
    display(){
        console.log("Name: "+this.name + " Course: "+ this.course);
    }
}
var s1 = new Student("sai" , "fsd");
s1.greet();
s1.display();
