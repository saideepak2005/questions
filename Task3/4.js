// var promise  = new Promise( function(resolve, reject) {
//     var success = true; // Change this to false to test the reject case
//     setTimeout( function() {
//         if (success) {
//             resolve("Promise resolved");
//         } else {
//             reject("Promise rejected");
//         }
//     }, 1000);   
// });

// promise.then( function(result) {
//     console.log(result);
// }).catch( function(error) {
//     console.error(error);
// });

// function fetchData() {
//     return new Promise(function(resolve , reject)){
//         setTimeout(function(){
//             resolve("Data fetched successfully");
//         }, 1000);
//         }
// }

// fetchData().then(function(result){
//     console.log(result);
// }).catch(function(error){
//     console.error(error);   
//     });

function step1() {
    return new Promise(function(resolve) {
        setTimeout(function() {
            console.log("Step 1 completed");
            resolve();
        }, 1000);
    });
}

function step2() {
    return new Promise(function(resolve) {
        setTimeout(function() {
            console.log("Step 2 completed");
            resolve();
        }, 1000);
    });
}

function step3() {
    return new Promise(function(resolve) {
        setTimeout(function() {
            console.log("Step 3 completed");
            resolve();
        }, 1000);
    });
}

// Using Promises instead of Callback Hell
step1()
    .then(step2)
    .then(step3)
    .then(function() {
        console.log("All steps completed");
    });

