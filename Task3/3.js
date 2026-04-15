const XMLHttpRequest = require("xmlhttprequest").XMLHttpRequest;
var xhr = new XMLHttpRequest();
xhr.open("GET","https://jsonplaceholder.typicode.com/users", true);
xhr.onload = function(){
    if(xhr.status == 200){
        var data = JSON.parse(xhr.responseText);
        console.log(data);
    }
    else
    {        console.log("Error: " + xhr.status);
    }
}
xhr.send();