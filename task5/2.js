const os = require('os');

console.log(os.platform());
console.log(os.arch());
console.log(os.totalmem());
console.log(os.freemem());
console.log(os.cpus());

//path module
const path = require('path');
console.log(path.basename("Path Module "));
console.log(path.basename("./FSD/task5/1.js"));
console.log(path.dirname("./FSD/task5/1.js"));
console.log(path.extname("./FSD/task5/1.js"));
console.log(path.join("FSD", "task5", "1.js"));
console.log(path.resolve("FSD", "task5", "1.js"));

//util modules
const util = require('util');
console.log("Util Module");
let name = "sai";
console.log(util.format("Hello %s", name));

const obj = {
    name: "Sai",
    details: {
        age: 20,
        course: "CSE"
    }
};

console.log(util.inspect(obj, { depth: null ,   colors: true}));

const EventEmitter =  require('events');
const event = new EventEmitter();
event.on('greet', function(name){
    console.log("Hello from on :"+ name);
});
event.once('greet', function(name){
    console.log("Hello from once :"+ name);
});
event.emit('greet', 'sai');
event.emit('greet', 'sai');